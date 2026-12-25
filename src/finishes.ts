import { isReducedMotion, onMotionChange } from './motion';
import {
  content,
  getFinishImageSrc,
  getFinishImageSrcSet,
  getMaterialChipSrc,
  type FinishId,
  type FinishSwatchItem,
  type MaterialId,
} from './content';

export function applyPaletteTheme(swatch: FinishSwatchItem): void {
  const root = document.documentElement;
  root.style.setProperty('--palette-accent', swatch.accent);
  root.style.setProperty('--palette-accent-ink', swatch.accentInk);
  root.style.setProperty('--finish-section-bg', swatch.sectionTint);
}

export function initFinishSwitcher(): void {
  const section = document.querySelector<HTMLElement>('[data-finish-section]');
  const frameEl = document.querySelector<HTMLElement>('[data-finish-frame]');
  const swatchContainer = document.querySelector<HTMLElement>('[data-finish-swatches]');
  const captionEl = document.querySelector<HTMLElement>('[data-finish-caption]');
  const wordmarkEl = document.querySelector<HTMLElement>('[data-finish-wordmark]');
  const layerA = document.querySelector<HTMLImageElement>('[data-finish-layer="a"]');
  const layerB = document.querySelector<HTMLImageElement>('[data-finish-layer="b"]');
  const dayLayer = document.querySelector<HTMLImageElement>('[data-finish-day-layer]');
  const timeDialWrap = document.querySelector<HTMLElement>('[data-time-dial-wrap]');
  const timeRange = document.querySelector<HTMLInputElement>('[data-time-range]');
  const timeStateLabel = document.querySelector<HTMLElement>('[data-time-label]');
  const discContainer = document.querySelector<HTMLElement>('[data-disc-cloud]');
  const materialCardTitle = document.querySelector<HTMLElement>('[data-material-title]');
  const materialCardNote = document.querySelector<HTMLElement>('[data-material-note]');

  if (
    !section ||
    !frameEl ||
    !swatchContainer ||
    !captionEl ||
    !layerA ||
    !layerB ||
    !discContainer
  ) {
    return;
  }

  const availableSwatches = content.finishes.swatches.filter((s) => s.hasImage);
  if (availableSwatches.length === 0) return;

  let activeIndex = 0;
  let timeOfDayValue = 100; // 0 = Morning light, 50 = Golden hour, 100 = Evening
  let activeLayer: 'a' | 'b' = 'a';
  let activeMaterialId: MaterialId = 'sofa';
  let switchToken = 0;
  let preloaded = false;

  // Build 4 swatch buttons from content.ts
  const swatchButtons: HTMLButtonElement[] = availableSwatches.map((swatch, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'swatch-btn';
    btn.setAttribute('data-finish-id', swatch.id);
    btn.setAttribute('aria-pressed', String(idx === 0));

    const chip = document.createElement('span');
    chip.className = 'swatch-chip';
    chip.style.backgroundColor = swatch.swatchHex;
    chip.setAttribute('aria-hidden', 'true');

    const label = document.createElement('span');
    label.textContent = swatch.label;

    btn.append(chip, label);
    return btn;
  });
  swatchContainer.replaceChildren(...swatchButtons);

  // Build 6 orbital material discs around all sides of the arch
  const discWrappers: HTMLElement[] = [];
  const discButtons: HTMLButtonElement[] = [];

  content.finishes.materials.forEach((mat, idx) => {
    const wrap = document.createElement('div');
    wrap.className = 'disc-parallax';
    wrap.setAttribute('data-mobile-visible', String(mat.mobileVisible));
    wrap.setAttribute('data-depth', String(mat.depthWeight));

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'material-disc';
    btn.setAttribute('data-material-id', mat.id);
    btn.setAttribute('aria-label', mat.name);
    btn.setAttribute('aria-pressed', String(mat.id === activeMaterialId));
    btn.style.setProperty('--disc-size', `${mat.sizePx}px`);
    btn.style.setProperty('--disc-scale', String(mat.scale));
    btn.style.setProperty('--disc-blur', `${mat.blurPx}px`);
    btn.style.setProperty('--orbit-rx', `${mat.orbitRxPx}px`);
    btn.style.setProperty('--orbit-ry', `${mat.orbitRyPx}px`);
    btn.style.setProperty('--orbit-dur', `${mat.orbitDurSec}s`);
    btn.style.setProperty('--orbit-delay', `${(-idx * 2.1).toFixed(1)}s`);

    const img = document.createElement('img');
    img.src = getMaterialChipSrc(mat.id, availableSwatches[0].id);
    img.width = 280;
    img.height = 280;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.draggable = false;
    img.alt = '';
    img.setAttribute('aria-hidden', 'true');

    btn.appendChild(img);
    wrap.appendChild(btn);
    discWrappers.push(wrap);
    discButtons.push(btn);
  });
  discContainer.replaceChildren(...discWrappers);

  function updateCaption(swatch: FinishSwatchItem): void {
    const nameEl = document.createElement('strong');
    nameEl.textContent = swatch.label;
    captionEl!.replaceChildren(nameEl, document.createTextNode(` — ${swatch.description}`));
  }

  function updateMaterialCard(materialId: MaterialId, swatch: FinishSwatchItem): void {
    const mat =
      content.finishes.materials.find((m) => m.id === materialId) ?? content.finishes.materials[0];
    let note = mat.note;
    if (mat.id === 'sofa') note = swatch.sofaNote;
    if (mat.id === 'wall') note = swatch.wallNote;

    if (materialCardTitle) materialCardTitle.textContent = mat.name;
    if (materialCardNote) materialCardNote.textContent = note;

    discButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-material-id') === mat.id));
    });
  }

  function updatePerFinishChips(finishId: FinishId): void {
    discButtons.forEach((btn) => {
      const id = btn.getAttribute('data-material-id') as MaterialId | null;
      if (id !== 'sofa' && id !== 'wall') return;
      const img = btn.querySelector('img');
      if (img) {
        img.src = getMaterialChipSrc(id, finishId);
      }
    });
  }

  function resolveTimeLabel(val: number): string {
    if (val <= 33) return content.finishes.morningLabel;
    if (val <= 68) return content.finishes.goldenLabel;
    return content.finishes.eveningLabel;
  }

  function applyTimeOfDay(val: number): void {
    const clamped = Math.max(0, Math.min(100, Math.round(val)));
    timeOfDayValue = clamped;
    const t = clamped / 100; // 0 = morning, 0.5 = golden, 1 = evening

    const dayOpacity = 1 - t;
    const goldenOpacity = Math.sin(Math.PI * t) * 0.92;
    const coveOpacity = Math.sin(Math.PI * t) * 0.65 + t * 0.28;
    const beamOpacity = Math.max(0, 1 - t * 1.85) * 0.95;

    frameEl!.style.setProperty('--tod-day', dayOpacity.toFixed(3));
    frameEl!.style.setProperty('--tod-golden', goldenOpacity.toFixed(3));
    frameEl!.style.setProperty('--tod-cove', coveOpacity.toFixed(3));
    frameEl!.style.setProperty('--tod-beams', beamOpacity.toFixed(3));

    if (timeDialWrap) {
      timeDialWrap.style.setProperty('--tod-pct', String(clamped));
      const dotColor = clamped <= 33 ? '#e8c47a' : clamped <= 68 ? '#d98a4a' : '#8a6a3f';
      timeDialWrap.style.setProperty('--tod-knob-color', dotColor);
    }

    if (timeRange) {
      timeRange.value = String(clamped);
    }

    if (timeStateLabel) {
      timeStateLabel.textContent = resolveTimeLabel(clamped);
    }
  }

  function syncTimeDialVisibility(swatch: FinishSwatchItem): void {
    const hasDay = Boolean(swatch.dayImage);
    frameEl!.setAttribute('data-ivory-active', String(hasDay));

    if (hasDay && dayLayer && swatch.dayImage) {
      if (dayLayer.getAttribute('src') !== swatch.dayImage) {
        dayLayer.src = swatch.dayImage;
      }
      if (swatch.dayImage640) {
        dayLayer.srcset = `${swatch.dayImage640} 640w, ${swatch.dayImage} 941w`;
      }
    }

    if (!timeDialWrap || !timeRange) return;
    timeDialWrap.setAttribute('data-visible', String(hasDay));
    if (hasDay) {
      timeDialWrap.removeAttribute('aria-hidden');
      timeRange.tabIndex = 0;
      applyTimeOfDay(timeOfDayValue);
    } else {
      timeDialWrap.setAttribute('aria-hidden', 'true');
      timeRange.tabIndex = -1;
      timeOfDayValue = 100;
      applyTimeOfDay(100);
    }
  }

  function animateWordmark(label: string): void {
    if (!wordmarkEl) return;
    wordmarkEl.textContent = label;
    if (isReducedMotion()) return;
    wordmarkEl.removeAttribute('data-animating');
    void wordmarkEl.offsetWidth;
    wordmarkEl.setAttribute('data-animating', 'true');
  }

  function transitionRoomImage(
    swatch: FinishSwatchItem,
    originXPercent = 50,
    originYPercent = 50,
  ): void {
    const currentToken = ++switchToken;
    const incoming = activeLayer === 'a' ? layerB! : layerA!;
    const outgoing = activeLayer === 'a' ? layerA! : layerB!;

    const nextSrc = getFinishImageSrc(swatch.id, 'evening');
    const nextSrcSet = getFinishImageSrcSet(swatch.id, 'evening');
    const nextAlt = `${swatch.label} finish — ${swatch.description} (${content.demo.conceptRenderLabel})`;

    incoming.srcset = nextSrcSet;
    incoming.src = nextSrc;
    incoming.alt = nextAlt;

    const reveal = () => {
      if (currentToken !== switchToken) return;

      const reduced = isReducedMotion();
      incoming.classList.toggle('finish-layer--instant', reduced);
      outgoing.classList.toggle('finish-layer--instant', reduced);

      if (!reduced && typeof incoming.animate === 'function') {
        incoming.setAttribute('data-wiping', 'true');
        incoming.setAttribute('data-active', 'true');

        const anim = incoming.animate(
          [
            { clipPath: `circle(0% at ${originXPercent}% ${originYPercent}%)` },
            { clipPath: `circle(150% at ${originXPercent}% ${originYPercent}%)` },
          ],
          { duration: 900, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' },
        );
        anim.onfinish = () => {
          if (currentToken !== switchToken) return;
          incoming.removeAttribute('data-wiping');
          incoming.style.clipPath = '';
          outgoing.setAttribute('data-active', 'false');
          anim.cancel();
        };
      } else {
        incoming.setAttribute('data-active', 'true');
        outgoing.setAttribute('data-active', 'false');
      }

      activeLayer = activeLayer === 'a' ? 'b' : 'a';
    };

    if (typeof incoming.decode === 'function') {
      incoming
        .decode()
        .then(reveal)
        .catch(() => {
          if (incoming.complete) reveal();
        });
    } else if (incoming.complete) {
      reveal();
    } else {
      incoming.addEventListener('load', reveal, { once: true });
    }
  }

  function selectFinish(
    nextIndex: number,
    ev?: MouseEvent,
    focusBtn = false,
  ): void {
    const bounded = (nextIndex + availableSwatches.length) % availableSwatches.length;
    const swatch = availableSwatches[bounded];

    swatchButtons.forEach((btn, i) => {
      btn.setAttribute('aria-pressed', String(i === bounded));
    });
    if (focusBtn) swatchButtons[bounded]?.focus();

    if (bounded === activeIndex) return;
    activeIndex = bounded;
    timeOfDayValue = 100;

    applyPaletteTheme(swatch);
    updateCaption(swatch);
    animateWordmark(swatch.label);
    updatePerFinishChips(swatch.id);
    updateMaterialCard(activeMaterialId, swatch);
    syncTimeDialVisibility(swatch);

    let ox = 50;
    let oy = 50;
    if (ev && ev.clientX && ev.clientY && frameEl) {
      const rect = frameEl.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        ox = Math.max(0, Math.min(100, ((ev.clientX - rect.left) / rect.width) * 100));
        oy = Math.max(0, Math.min(100, ((ev.clientY - rect.top) / rect.height) * 100));
      }
    }

    transitionRoomImage(swatch, ox, oy);
  }

  swatchButtons.forEach((btn, idx) => {
    btn.addEventListener('click', (ev) => selectFinish(idx, ev));
    btn.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') {
        ev.preventDefault();
        selectFinish(idx + 1, undefined, true);
      } else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') {
        ev.preventDefault();
        selectFinish(idx - 1, undefined, true);
      } else if (ev.key === 'Home') {
        ev.preventDefault();
        selectFinish(0, undefined, true);
      } else if (ev.key === 'End') {
        ev.preventDefault();
        selectFinish(availableSwatches.length - 1, undefined, true);
      }
    });
  });

  if (timeRange) {
    const handleRange = () => {
      const swatch = availableSwatches[activeIndex];
      if (!swatch.dayImage) return;
      applyTimeOfDay(Number(timeRange.value));
    };
    timeRange.addEventListener('input', handleRange);
    timeRange.addEventListener('change', handleRange);
  }

  discButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-material-id') as MaterialId | null;
      if (!id) return;
      activeMaterialId = id;
      updateMaterialCard(id, availableSwatches[activeIndex]);
    });
  });

  // Desktop-only depth-weighted pointer parallax + gentle scroll drift on discs & finish wordmark
  {
    let pointerX = 0;
    let pointerY = 0;
    let scrollYOffset = 0;
    let inView = false;

    const resetMotionOffsets = () => {
      discWrappers.forEach((wrap) => {
        wrap.style.setProperty('--disc-tx', '0px');
        wrap.style.setProperty('--disc-ty', '0px');
      });
      wordmarkEl?.style.setProperty('--word-drift-x', '0px');
    };

    const applyMotionOffsets = () => {
      if (isReducedMotion()) {
        resetMotionOffsets();
        return;
      }
      discWrappers.forEach((wrap) => {
        const weight = Number(wrap.getAttribute('data-depth') || '0.6');
        const tx = pointerX * 14 * weight;
        const ty = pointerY * 14 * weight + scrollYOffset * 18 * weight;
        wrap.style.setProperty('--disc-tx', `${tx.toFixed(1)}px`);
        wrap.style.setProperty('--disc-ty', `${ty.toFixed(1)}px`);
      });
      wordmarkEl?.style.setProperty('--word-drift-x', `${(scrollYOffset * -24).toFixed(1)}px`);
    };

    onMotionChange((reduced) => {
      if (reduced) {
        pointerX = 0;
        pointerY = 0;
        resetMotionOffsets();
      }
    });

    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      section.addEventListener(
        'pointermove',
        (ev) => {
          if (isReducedMotion()) return;
          const rect = section.getBoundingClientRect();
          pointerX = ((ev.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
          pointerY = ((ev.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
          applyMotionOffsets();
        },
        { passive: true },
      );
      section.addEventListener(
        'pointerleave',
        () => {
          pointerX = 0;
          pointerY = 0;
          applyMotionOffsets();
        },
        { passive: true },
      );
    }

    const scrollObserver = new IntersectionObserver(
      (entries) => {
        inView = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0 },
    );
    scrollObserver.observe(section);

    window.addEventListener(
      'scroll',
      () => {
        if (!inView || isReducedMotion()) return;
        const rect = section.getBoundingClientRect();
        const centerOffset =
          (rect.top + rect.height / 2 - window.innerHeight / 2) / Math.max(1, window.innerHeight);
        scrollYOffset = Math.max(-1, Math.min(1, centerOffset));
        applyMotionOffsets();
      },
      { passive: true },
    );
  }

  // Preload all finish variants & material chips when within 1 viewport
  const preloadObserver = new IntersectionObserver(
    (entries) => {
      if (!entries[0]?.isIntersecting || preloaded) return;
      preloaded = true;
      preloadObserver.disconnect();

      const use640 = window.innerWidth < 680;
      availableSwatches.forEach((s) => {
        const urls = [use640 ? `/img/finish-${s.id}-640.webp` : getFinishImageSrc(s.id, 'evening')];
        if (s.dayImage) {
          urls.push(use640 && s.dayImage640 ? s.dayImage640 : s.dayImage);
        }
        urls.push(getMaterialChipSrc('sofa', s.id), getMaterialChipSrc('wall', s.id));
        urls.forEach((u) => {
          const im = new Image();
          im.decoding = 'async';
          im.src = u;
        });
      });
    },
    { rootMargin: '100% 0px' },
  );
  preloadObserver.observe(section);

  // Initial state
  applyPaletteTheme(availableSwatches[0]);
  updateCaption(availableSwatches[0]);
  updateMaterialCard(activeMaterialId, availableSwatches[0]);
  syncTimeDialVisibility(availableSwatches[0]);
}
