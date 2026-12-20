/**
 * Sticky-pinned Hero frame-sequence engine.
 * - Uses native scroll (never hijacks wheel/touch).
 * - Progressive stride loading: first frame -> every 6th -> every 3rd -> idle fill + local window.
 * - LRU cache capped at ~40 decoded frames (or ~24 on low-memory devices) to protect iOS Safari.
 * - Focal-point cover scaling with dpr capped at 2.
 * - FPS watchdog drops to static poster mode if FPS < 30 for 2s.
 * - Respects prefers-reduced-motion, Save-Data, slow connections, and tab visibility.
 */

interface SequenceSpec {
  count: number;
  w: number;
  h: number;
  pattern: string;
}

interface FramesManifest {
  desktop: SequenceSpec;
  mobile: SequenceSpec;
}

interface NetworkInfoLike {
  saveData?: boolean;
  effectiveType?: string;
}

const FOCAL_X = 0.5;
const FOCAL_Y = 0.56;
const LERP_FACTOR = 0.14;
const FPS_DROP_THRESHOLD = 30;
const FPS_DROP_DURATION_MS = 2000;
const MAX_PARALLAX_PX = 9; // Strictly under 12 px

function padIndex(n: number): string {
  return String(n).padStart(4, '0');
}

function shouldUseStaticFallback(): boolean {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return true;
  }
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

export function initHeroSequence(): void {
  const stage = document.querySelector<HTMLElement>('[data-hero-stage]');
  const canvas = document.querySelector<HTMLCanvasElement>('[data-hero-canvas]');
  const mediaLayer = document.querySelector<HTMLElement>('[data-hero-media]');
  const progressFill = document.querySelector<HTMLElement>('[data-hero-progress-fill]');
  const stateNodes = Array.from(document.querySelectorAll<HTMLElement>('[data-hero-state]'));

  if (!stage || !canvas) return;

  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) {
    stage.setAttribute('data-hero-mode', 'static');
    return;
  }

  let activeMode: 'sequence' | 'static' = shouldUseStaticFallback() ? 'static' : 'sequence';
  let manifest: FramesManifest | null = null;
  let currentVariant: 'desktop' | 'mobile' = window.innerWidth < 768 ? 'mobile' : 'desktop';
  let totalFrames = 0;

  // LRU map: most recently used entry sits at the end.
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

  // Watchdog state
  let lowFpsStart: number | null = null;
  let lastRafTime = 0;

  function setHeroStateText(progress: number): void {
    let activeIdx = 0;
    if (progress >= 0.68) {
      activeIdx = 2;
    } else if (progress >= 0.28) {
      activeIdx = 1;
    }

    stateNodes.forEach((node, idx) => {
      const isActive = idx === activeIdx;
      node.setAttribute('data-active', String(isActive));
      node.setAttribute('aria-hidden', String(!isActive));
    });

    if (progressFill) {
      progressFill.style.setProperty('--hero-progress', progress.toFixed(4));
    }
  }

  function releaseFrame(img: ImageBitmap | HTMLImageElement): void {
    if ('close' in img && typeof img.close === 'function') {
      img.close();
    } else if (img instanceof HTMLImageElement) {
      img.src = '';
    }
  }

  function clearCache(): void {
    frameCache.forEach((img) => releaseFrame(img));
    frameCache.clear();
    loadingSet.clear();
  }

  function switchToStaticMode(): void {
    if (activeMode === 'static') return;
    activeMode = 'static';
    stage?.setAttribute('data-hero-mode', 'static');
    stage?.removeAttribute('data-hero-ready');
    setHeroStateText(0);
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

  function findNearestCached(targetIdx: number): { idx: number; img: ImageBitmap | HTMLImageElement } | null {
    const exact = frameCache.get(targetIdx);
    if (exact) {
      touchCache(targetIdx, exact);
      return { idx: targetIdx, img: exact };
    }
    for (let offset = 1; offset < totalFrames; offset++) {
      const forward = targetIdx + offset;
      if (forward < totalFrames) {
        const fImg = frameCache.get(forward);
        if (fImg) {
          touchCache(forward, fImg);
          return { idx: forward, img: fImg };
        }
      }
      const backward = targetIdx - offset;
      if (backward >= 0) {
        const bImg = frameCache.get(backward);
        if (bImg) {
          touchCache(backward, bImg);
          return { idx: backward, img: bImg };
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

  function drawCover(img: ImageBitmap | HTMLImageElement): void {
    if (!canvas || !ctx) return;
    const cw = canvas.width;
    const ch = canvas.height;
    if (cw === 0 || ch === 0) return;

    const iw = img instanceof HTMLImageElement ? img.naturalWidth : img.width;
    const ih = img instanceof HTMLImageElement ? img.naturalHeight : img.height;
    if (!iw || !ih) return;

    const scale = Math.max(cw / iw, ch / ih);
    const drawW = iw * scale;
    const drawH = ih * scale;
    const offsetX = (cw - drawW) * FOCAL_X;
    const offsetY = (ch - drawH) * FOCAL_Y;

    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  }

  function frameUrl(index: number): string {
    if (!manifest) return '';
    const spec = manifest[currentVariant];
    return spec.pattern.replace('%04d', padIndex(index + 1));
  }

  function loadFrame(index: number): void {
    if (
      isDestroyed ||
      activeMode !== 'sequence' ||
      index < 0 ||
      index >= totalFrames ||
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
      if (isDestroyed || activeMode !== 'sequence') return;

      try {
        if ('createImageBitmap' in window) {
          const bitmap = await createImageBitmap(img);
          touchCache(index, bitmap);
        } else {
          touchCache(index, img);
        }
        stage?.setAttribute('data-hero-ready', 'true');
        if (Math.abs(index - Math.round(smoothProgress * Math.max(0, totalFrames - 1))) <= 4) {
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
    if (isDestroyed || activeMode !== 'sequence' || totalFrames === 0) return;

    // 1. First frame immediately
    loadFrame(0);

    // 2. Every 6th frame
    for (let i = 6; i < totalFrames; i += 6) {
      loadFrame(i);
    }

    // 3. Every 3rd frame
    const scheduleIdle =
      'requestIdleCallback' in window
        ? window.requestIdleCallback
        : (cb: () => void) => window.setTimeout(cb, 80);

    scheduleIdle(() => {
      if (isDestroyed || activeMode !== 'sequence') return;
      for (let i = 3; i < totalFrames; i += 6) {
        loadFrame(i);
      }

      // 4. Fill remaining frames gently in idle slices
      let cursor = 1;
      const fillNextBatch = () => {
        if (isDestroyed || activeMode !== 'sequence') return;
        let loadedInSlice = 0;
        while (cursor < totalFrames && loadedInSlice < 6) {
          if (!frameCache.has(cursor) && !loadingSet.has(cursor)) {
            loadFrame(cursor);
            loadedInSlice++;
          }
          cursor++;
        }
        if (cursor < totalFrames) {
          scheduleIdle(fillNextBatch);
        }
      };
      scheduleIdle(fillNextBatch);
    });
  }

  function preloadWindowAround(centerIdx: number): void {
    for (let offset = -3; offset <= 3; offset++) {
      const idx = centerIdx + offset;
      if (idx >= 0 && idx < totalFrames) {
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

    if (lastRafTime > 0) {
      const dt = now - lastRafTime;
      const fps = dt > 0 ? 1000 / dt : 60;
      if (fps < FPS_DROP_THRESHOLD) {
        if (lowFpsStart === null) lowFpsStart = now;
        if (now - lowFpsStart >= FPS_DROP_DURATION_MS) {
          switchToStaticMode();
          return;
        }
      } else {
        lowFpsStart = null;
      }
    }
    lastRafTime = now;

    const diff = targetProgress - smoothProgress;
    if (Math.abs(diff) > 0.0005) {
      smoothProgress += diff * LERP_FACTOR;
    } else {
      smoothProgress = targetProgress;
    }

    setHeroStateText(smoothProgress);

    if (totalFrames > 0) {
      const targetFrame = Math.min(
        totalFrames - 1,
        Math.max(0, Math.round(smoothProgress * (totalFrames - 1))),
      );

      preloadWindowAround(targetFrame);

      if (targetFrame !== lastDrawnFrame) {
        const nearest = findNearestCached(targetFrame);
        if (nearest) {
          drawCover(nearest.img);
          lastDrawnFrame = targetFrame;
        }
      }
    }

    if (Math.abs(targetProgress - smoothProgress) > 0.0005) {
      rafId = requestAnimationFrame(tick);
    } else {
      lastRafTime = 0;
      lowFpsStart = null;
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

  function initParallax(): void {
    if (!mediaLayer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    if (window.matchMedia('(pointer: fine)').matches) {
      stage?.addEventListener(
        'pointermove',
        (ev) => {
          const rect = stage.getBoundingClientRect();
          const nx = ((ev.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
          const ny = ((ev.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
          const px = Math.max(-MAX_PARALLAX_PX, Math.min(MAX_PARALLAX_PX, -nx * MAX_PARALLAX_PX));
          const py = Math.max(-MAX_PARALLAX_PX, Math.min(MAX_PARALLAX_PX, -ny * MAX_PARALLAX_PX));
          mediaLayer.style.setProperty('--hero-px', `${px.toFixed(1)}px`);
          mediaLayer.style.setProperty('--hero-py', `${py.toFixed(1)}px`);
        },
        { passive: true },
      );

      stage?.addEventListener(
        'pointerleave',
        () => {
          mediaLayer.style.setProperty('--hero-px', '0px');
          mediaLayer.style.setProperty('--hero-py', '0px');
        },
        { passive: true },
      );
    }

    // Permission-free mobile tilt parallax only (never triggers iOS permission prompt)
    const orientationApi = window.DeviceOrientationEvent as
      | (typeof DeviceOrientationEvent & { requestPermission?: () => Promise<string> })
      | undefined;
    if (orientationApi && typeof orientationApi.requestPermission !== 'function') {
      window.addEventListener(
        'deviceorientation',
        (ev) => {
          if (ev.gamma === null || ev.beta === null) return;
          const nx = Math.max(-1, Math.min(1, ev.gamma / 30));
          const ny = Math.max(-1, Math.min(1, (ev.beta - 45) / 30));
          mediaLayer.style.setProperty('--hero-px', `${(-nx * 6).toFixed(1)}px`);
          mediaLayer.style.setProperty('--hero-py', `${(-ny * 6).toFixed(1)}px`);
        },
        { passive: true },
      );
    }
  }

  initParallax();

  if (activeMode === 'static') {
    stage.setAttribute('data-hero-mode', 'static');
    setHeroStateText(0);
    return;
  }

  stage.setAttribute('data-hero-mode', 'sequence');
  setHeroStateText(0);

  // Pause rendering when tab is hidden or hero leaves viewport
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

  // Debounced resize and orientation handling
  let resizeTimer: number | undefined;
  const handleResize = () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      const nextVariant: 'desktop' | 'mobile' = window.innerWidth < 768 ? 'mobile' : 'desktop';
      if (manifest && nextVariant !== currentVariant) {
        currentVariant = nextVariant;
        totalFrames = manifest[currentVariant].count;
        clearCache();
        lastDrawnFrame = -1;
        loadStridePass();
      }
      resizeCanvas();
    }, 140);
  };

  window.addEventListener('resize', handleResize, { passive: true });
  window.addEventListener('orientationchange', handleResize, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });

  // Load sequence manifest from /frames/manifest.json
  fetch('/frames/manifest.json')
    .then((res) => {
      if (!res.ok) throw new Error('Manifest unavailable');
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
      totalFrames = spec.count;
      resizeCanvas();
      targetProgress = computeScrollProgress();
      smoothProgress = targetProgress;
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
