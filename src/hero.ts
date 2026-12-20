import { HERO_CROP_SCALE } from './content';
import { isReducedMotion, onMotionChange } from './motion';

/**
 * Sticky-pinned Hero frame-sequence engine (Phase 3).
 * - Reads frame counts, sizes, and naming directly from /frames/manifest.json.
 * - Uses native scroll (never hijacks wheel/touch).
 * - Progressive stride loader: frame 0 -> every 6th -> every 3rd -> idle + local window.
 * - LRU cache capped at ~40 decoded frames (~24 on low-memory devices).
 * - Keeps d_0001/m_0001 poster over canvas until frame 0 paints (zero jump).
 * - FPS watchdog drops to static fallback if FPS < 30 for 2 seconds.
 * - Respects Save-Data, slow connections, visibility, offscreen state, and single motion helper (data-motion).
 */

interface SequenceSpec {
  count: number;
  width: number;
  height: number;
  folder: string;
  prefix: string;
  digits: number;
  start: number;
  ext: string;
  cropBaked?: boolean;
}

interface FramesManifest {
  desktop: SequenceSpec;
  mobile: SequenceSpec;
  fps?: number;
}

interface NetworkInfoLike {
  saveData?: boolean;
  effectiveType?: string;
}

const FOCAL_X = 0.5;
const FOCAL_Y = 0.54;
const LERP_SPEED = 14; // Exponential smoothing rate (1/s), frame-rate independent
const FPS_DROP_THRESHOLD = 24;
const FPS_DROP_DURATION_MS = 2000;
const MAX_PARALLAX_PX = 8; // Strictly under 10 px

function shouldUseStaticFallback(): boolean {
  const nav = navigator as Navigator & { connection?: NetworkInfoLike };
  const conn = nav.connection;
  if (conn?.saveData) {
    return true;
  }
  if (conn?.effectiveType === 'slow-2g' || conn?.effectiveType === '2g') {
    return true;
  }
  return false;
}

function getCacheLimit(): number {
  const nav = navigator as Navigator & { deviceMemory?: number };
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2) {
    return 24;
  }
  return 40;
}

function pickSequenceVariant(): 'desktop' | 'mobile' {
  return window.matchMedia('(max-width: 767px) and (orientation: portrait)').matches
    ? 'mobile'
    : 'desktop';
}

export function initHeroSequence(): void {
  const stage = document.querySelector<HTMLElement>('[data-hero-stage]');
  const canvas = document.querySelector<HTMLCanvasElement>('[data-hero-canvas]');
  const canvasWrap = document.querySelector<HTMLElement>('[data-hero-canvas-wrap]');
  const momentNodes = Array.from(document.querySelectorAll<HTMLElement>('[data-hero-moment]'));

  if (!stage || !canvas) return;

  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) {
    stage.setAttribute('data-hero-mode', 'static');
    return;
  }

  let activeMode: 'sequence' | 'static' = shouldUseStaticFallback() ? 'static' : 'sequence';
  let manifest: FramesManifest | null = null;
  let currentVariant: 'desktop' | 'mobile' = pickSequenceVariant();
  let activeSpec: SequenceSpec | null = null;

  const cacheLimit = getCacheLimit();
  const frameCache = new Map<number, ImageBitmap | HTMLImageElement>();
  const loadingSet = new Set<number>();
  let failedFrames = 0;
  let isDestroyed = false;

  let targetProgress = 0;
  let smoothProgress = 0;
  let lastDrawnFrame = -1;
  let rafId: number | null = null;
  let isVisibleInViewport = true;
  let isTabVisible = !document.hidden;

  let lowFpsStart: number | null = null;
  let lowFpsFrames = 0;
  let lastRafTime = 0;

  function setProgressVisuals(progress: number): void {
    stage?.style.setProperty('--hero-progress', progress.toFixed(4));

    if (progress > 0.006 || window.scrollY > 12) {
      stage?.setAttribute('data-has-scrolled', 'true');
    } else {
      stage?.removeAttribute('data-has-scrolled');
    }

    // Three scroll moments: 0%, ~40%, ~75%
    let activeIdx = 0;
    if (progress >= 0.62) {
      activeIdx = 2;
    } else if (progress >= 0.25) {
      activeIdx = 1;
    }

    momentNodes.forEach((node, idx) => {
      const isActive = idx === activeIdx;
      node.setAttribute('data-active', String(isActive));
      node.setAttribute('aria-hidden', String(!isActive));
    });
  }

  function releaseFrame(asset: ImageBitmap | HTMLImageElement): void {
    if ('close' in asset && typeof asset.close === 'function') {
      asset.close();
    } else if (asset instanceof HTMLImageElement) {
      asset.src = '';
    }
  }

  function clearCache(): void {
    frameCache.forEach((asset) => releaseFrame(asset));
    frameCache.clear();
    loadingSet.clear();
  }

  function switchToStaticMode(): void {
    if (activeMode === 'static') return;
    activeMode = 'static';
    stage?.setAttribute('data-hero-mode', 'static');
    stage?.removeAttribute('data-hero-ready');
    setProgressVisuals(0);
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    clearCache();
  }

  function touchCache(index: number, asset: ImageBitmap | HTMLImageElement): void {
    if (frameCache.has(index)) {
      frameCache.delete(index);
    }
    frameCache.set(index, asset);

    while (frameCache.size > cacheLimit) {
      const oldestKey = frameCache.keys().next().value;
      if (oldestKey === undefined) break;
      const oldAsset = frameCache.get(oldestKey);
      frameCache.delete(oldestKey);
      if (oldAsset) releaseFrame(oldAsset);
    }
  }

  function findNearestCached(
    targetIdx: number,
    totalCount: number,
  ): { idx: number; asset: ImageBitmap | HTMLImageElement } | null {
    const exact = frameCache.get(targetIdx);
    if (exact) {
      touchCache(targetIdx, exact);
      return { idx: targetIdx, asset: exact };
    }
    for (let offset = 1; offset < totalCount; offset++) {
      const forward = targetIdx + offset;
      if (forward < totalCount) {
        const fAsset = frameCache.get(forward);
        if (fAsset) {
          touchCache(forward, fAsset);
          return { idx: forward, asset: fAsset };
        }
      }
      const backward = targetIdx - offset;
      if (backward >= 0) {
        const bAsset = frameCache.get(backward);
        if (bAsset) {
          touchCache(backward, bAsset);
          return { idx: backward, asset: bAsset };
        }
      }
    }
    return null;
  }

  function resizeCanvas(): void {
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(rect.width * dpr);
    const targetH = Math.round(rect.height * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
      lastDrawnFrame = -1;
      scheduleRender();
    }
  }

  function drawCover(asset: ImageBitmap | HTMLImageElement): void {
    if (!canvas || !ctx || !activeSpec) return;
    const cw = canvas.width;
    const ch = canvas.height;
    if (cw === 0 || ch === 0) return;

    const iw =
      (asset instanceof HTMLImageElement ? asset.naturalWidth : asset.width) || activeSpec.width;
    const ih =
      (asset instanceof HTMLImageElement ? asset.naturalHeight : asset.height) || activeSpec.height;
    if (!iw || !ih) return;

    const cropScale = activeSpec.cropBaked ? 1 : HERO_CROP_SCALE;
    const scale = Math.max(cw / iw, ch / ih) * cropScale;
    const drawW = iw * scale;
    const drawH = ih * scale;
    const offsetX = (cw - drawW) * FOCAL_X;
    const offsetY = (ch - drawH) * FOCAL_Y;

    ctx.drawImage(asset, offsetX, offsetY, drawW, drawH);
  }

  function frameUrl(index: number): string {
    if (!activeSpec) return '';
    const num = String(activeSpec.start + index).padStart(activeSpec.digits, '0');
    return `${activeSpec.folder}${activeSpec.prefix}${num}.${activeSpec.ext}`;
  }

  function loadFrame(index: number): void {
    if (
      isDestroyed ||
      activeMode !== 'sequence' ||
      !activeSpec ||
      index < 0 ||
      index >= activeSpec.count ||
      frameCache.has(index) ||
      loadingSet.has(index)
    ) {
      return;
    }

    const url = frameUrl(index);
    if (!url) return;

    loadingSet.add(index);
    const img = new Image();
    img.decoding = 'async';
    img.onload = async () => {
      loadingSet.delete(index);
      if (isDestroyed || activeMode !== 'sequence' || !activeSpec) return;

      try {
        const asset: ImageBitmap | HTMLImageElement =
          'createImageBitmap' in window ? await createImageBitmap(img) : img;
        touchCache(index, asset);

        if (index === 0 && stage?.getAttribute('data-hero-ready') !== 'true') {
          drawCover(asset);
          lastDrawnFrame = 0;
          stage?.setAttribute('data-hero-frame', '0');
          stage?.setAttribute('data-hero-ready', 'true');
        }

        const currentTarget = Math.round(smoothProgress * Math.max(0, activeSpec.count - 1));
        if (Math.abs(index - currentTarget) <= 4) {
          lastDrawnFrame = -1;
          scheduleRender();
        }
      } catch {
        failedFrames++;
        if (failedFrames >= 8) {
          switchToStaticMode();
        }
      }
    };
    img.onerror = () => {
      loadingSet.delete(index);
      failedFrames++;
      if (failedFrames >= 8) {
        switchToStaticMode();
      }
    };
    img.src = url;
  }

  function loadStridePass(): void {
    if (isDestroyed || activeMode !== 'sequence' || !activeSpec || activeSpec.count === 0) return;

    const total = activeSpec.count;

    // 1. Frame 0 first (matches overlying poster)
    loadFrame(0);

    // 2. Every 6th frame
    for (let i = 6; i < total; i += 6) {
      loadFrame(i);
    }

    const scheduleIdle =
      'requestIdleCallback' in window
        ? window.requestIdleCallback
        : (cb: () => void) => window.setTimeout(cb, 80);

    // 3. Every 3rd frame + idle fill
    scheduleIdle(() => {
      if (isDestroyed || activeMode !== 'sequence' || !activeSpec) return;
      for (let i = 3; i < total; i += 6) {
        loadFrame(i);
      }

      let cursor = 1;
      const fillNextBatch = () => {
        if (isDestroyed || activeMode !== 'sequence' || !activeSpec) return;
        let loaded = 0;
        while (cursor < total && loaded < 6) {
          if (!frameCache.has(cursor) && !loadingSet.has(cursor)) {
            loadFrame(cursor);
            loaded++;
          }
          cursor++;
        }
        if (cursor < total) {
          scheduleIdle(fillNextBatch);
        }
      };
      scheduleIdle(fillNextBatch);
    });
  }

  function preloadWindowAround(centerIdx: number): void {
    if (!activeSpec) return;
    for (let offset = -3; offset <= 3; offset++) {
      const idx = centerIdx + offset;
      if (idx >= 0 && idx < activeSpec.count) {
        loadFrame(idx);
      }
    }
  }

  function computeScrollProgress(): number {
    if (!stage) return 0;
    const rect = stage.getBoundingClientRect();
    const scrollable = rect.height - window.innerHeight;
    if (scrollable <= 1) return 0;
    const raw = -rect.top / scrollable;
    return Math.min(1, Math.max(0, raw));
  }

  function tick(now: number): void {
    rafId = null;
    if (isDestroyed || activeMode !== 'sequence' || !isVisibleInViewport || !isTabVisible) {
      lastRafTime = 0;
      return;
    }

    let dt = 16.67;
    if (lastRafTime > 0) {
      dt = now - lastRafTime;
      // Ignore single long pauses (e.g. tab wake / GC) and require sustained low fps
      if (dt > 0 && dt < 500) {
        const fps = 1000 / dt;
        if (fps < FPS_DROP_THRESHOLD) {
          if (lowFpsStart === null) lowFpsStart = now;
          lowFpsFrames++;
          if (lowFpsFrames >= 15 && now - lowFpsStart >= FPS_DROP_DURATION_MS) {
            switchToStaticMode();
            return;
          }
        } else {
          lowFpsStart = null;
          lowFpsFrames = 0;
        }
      }
    }
    lastRafTime = now;

    const clampedDt = Math.min(Math.max(dt, 1), 64);
    const diff = targetProgress - smoothProgress;
    if (isReducedMotion()) {
      // Direct 1:1 scroll-to-frame step with zero lerp inertia
      smoothProgress = targetProgress;
    } else {
      const alpha = 1 - Math.exp(-LERP_SPEED * (clampedDt / 1000));
      if (Math.abs(diff) > 0.001) {
        smoothProgress += diff * alpha;
      } else {
        smoothProgress = targetProgress;
      }
    }

    setProgressVisuals(smoothProgress);

    if (activeSpec && activeSpec.count > 0) {
      const targetFrame = Math.min(
        activeSpec.count - 1,
        Math.max(0, Math.round(smoothProgress * (activeSpec.count - 1))),
      );

      preloadWindowAround(targetFrame);

      if (targetFrame !== lastDrawnFrame) {
        const nearest = findNearestCached(targetFrame, activeSpec.count);
        if (nearest) {
          drawCover(nearest.asset);
          lastDrawnFrame = nearest.idx;
          stage?.setAttribute('data-hero-frame', String(nearest.idx));
          if (stage?.getAttribute('data-hero-ready') !== 'true') {
            stage?.setAttribute('data-hero-ready', 'true');
          }
        }
      }
    }

    if (Math.abs(targetProgress - smoothProgress) > 0.001) {
      rafId = requestAnimationFrame(tick);
    } else {
      lastRafTime = 0;
      lowFpsStart = null;
      lowFpsFrames = 0;
    }
  }

  function scheduleRender(): void {
    if (activeMode !== 'sequence' || !isVisibleInViewport || !isTabVisible) return;
    if (rafId === null) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function onScroll(): void {
    if (activeMode !== 'sequence') return;
    targetProgress = computeScrollProgress();
    scheduleRender();
  }

  function initDesktopParallax(): void {
    if (!canvasWrap) return;

    const resetParallax = () => {
      canvasWrap.style.setProperty('--hero-px', '0px');
      canvasWrap.style.setProperty('--hero-py', '0px');
    };

    onMotionChange((reduced) => {
      if (reduced) resetParallax();
    });

    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }

    stage?.addEventListener(
      'pointermove',
      (ev) => {
        if (isReducedMotion()) {
          resetParallax();
          return;
        }
        const rect = stage.getBoundingClientRect();
        const nx = ((ev.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
        const ny = ((ev.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
        const px = Math.max(-MAX_PARALLAX_PX, Math.min(MAX_PARALLAX_PX, -nx * MAX_PARALLAX_PX));
        const py = Math.max(-MAX_PARALLAX_PX, Math.min(MAX_PARALLAX_PX, -ny * MAX_PARALLAX_PX));
        canvasWrap.style.setProperty('--hero-px', `${px.toFixed(1)}px`);
        canvasWrap.style.setProperty('--hero-py', `${py.toFixed(1)}px`);
      },
      { passive: true },
    );

    stage?.addEventListener('pointerleave', resetParallax, { passive: true });
  }

  initDesktopParallax();

  if (activeMode === 'static') {
    stage.setAttribute('data-hero-mode', 'static');
    setProgressVisuals(0);
    return;
  }

  stage.setAttribute('data-hero-mode', 'sequence');
  setProgressVisuals(0);

  document.addEventListener('visibilitychange', () => {
    isTabVisible = !document.hidden;
    if (isTabVisible) {
      lastRafTime = 0;
      scheduleRender();
    } else if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  });

  const visibilityObserver = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry) return;
      isVisibleInViewport = entry.isIntersecting;
      if (isVisibleInViewport) {
        lastRafTime = 0;
        scheduleRender();
      } else if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    },
    { threshold: 0 },
  );
  visibilityObserver.observe(stage);

  let resizeTimer: number | undefined;
  const handleResize = () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      const nextVariant = pickSequenceVariant();
      if (manifest && nextVariant !== currentVariant) {
        currentVariant = nextVariant;
        activeSpec = manifest[currentVariant];
        clearCache();
        stage.removeAttribute('data-hero-ready');
        lastDrawnFrame = -1;
        loadStridePass();
      }
      resizeCanvas();
    }, 140);
  };

  window.addEventListener('resize', handleResize, { passive: true });
  window.addEventListener('orientationchange', handleResize, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });

  fetch('/frames/manifest.json')
    .then((res) => {
      if (!res.ok) throw new Error('Failed to load frames manifest');
      return res.json() as Promise<FramesManifest>;
    })
    .then((data) => {
      if (isDestroyed || activeMode !== 'sequence') return;
      const spec = data?.[currentVariant];
      if (!spec || !spec.count || spec.count < 2) {
        switchToStaticMode();
        return;
      }
      manifest = data;
      activeSpec = spec;
      resizeCanvas();
      targetProgress = computeScrollProgress();
      smoothProgress = targetProgress;
      setProgressVisuals(smoothProgress);
      loadStridePass();
      scheduleRender();
    })
    .catch(() => {
      switchToStaticMode();
    });

  window.addEventListener('pagehide', () => {
    isDestroyed = true;
    clearCache();
  });
}
