import { content, type BuildStageItem } from './content';
import { isReducedMotion, onMotionChange } from './motion';

function stageSrc(stage: BuildStageItem): string {
  return window.innerWidth < 680 ? stage.img640 : stage.img941;
}

export function initProcessTimelapse(): void {
  const section = document.querySelector<HTMLElement>('[data-process-section]');
  const cardNodes = Array.from(document.querySelectorAll<HTMLElement>('[data-process-card]'));
  const stepButtons = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-process-step-btn]'),
  );
  const skipLink = document.querySelector<HTMLAnchorElement>('[data-process-skip]');
  const stackBlocks = Array.from(document.querySelectorAll<HTMLElement>('.process-stage-block'));
  const archWrap = document.querySelector<HTMLElement>('[data-timelapse-arch-wrap]');
  const archEl = document.querySelector<HTMLElement>('[data-timelapse-arch]');
  const stageImgs = Array.from(document.querySelectorAll<HTMLImageElement>('[data-timelapse-layer]'));
  const beamEl = document.querySelector<HTMLElement>('[data-timelapse-beam]');
  const dotsWrap = document.querySelector<HTMLElement>('[data-timelapse-dots]');
  const weekNumEl = document.querySelector<HTMLElement>('[data-timelapse-week]');
  const stageLabelEl = document.querySelector<HTMLElement>('[data-timelapse-stage-label]');
  const rulerEl = document.querySelector<HTMLElement>('[data-timelapse-ruler]');
  const captionStripEl = document.querySelector<HTMLElement>('[data-timelapse-callout-caption]');
  const legendListEl = document.querySelector<HTMLElement>('[data-process-legend-list]');
  const legendEmptyEl = document.querySelector<HTMLElement>('[data-process-legend-empty]');

  if (!section || !archEl || stageImgs.length === 0) return;

  const { steps, stages } = content.process;
  let currentStageIdx = 0;
  let currentStepIdx = 0;
  let currentWeek = 1;
  let wipeToken = 0;
  let inView = false;
  let preloaded = false;
  let rafPending = false;
  const decodedCache = new Map<number, Promise<void>>();

  // Build interactive callout dots for each stage inside .timelapse-dots
  const dotButtons: HTMLButtonElement[] = [];
  const legendButtons: HTMLButtonElement[] = [];

  function defaultCaptionForStage(stageIdx: number): string {
    const st = stages[stageIdx];
    if (!st) return '';
    return st.callouts.length > 0
      ? `${st.label}: tap a marker on the room`
      : `${st.label} · ${st.stepRangeText}`;
  }

  function setCaptionText(text: string): void {
    if (captionStripEl) captionStripEl.textContent = text;
  }

  function syncLegendForStage(stageIdx: number): void {
    const hasVisible = legendButtons.some(
      (b) => Number(b.getAttribute('data-dot-stage')) === stageIdx,
    );
    legendButtons.forEach((btn) => {
      const belongs = Number(btn.getAttribute('data-dot-stage')) === stageIdx;
      btn.hidden = !belongs;
      btn.setAttribute('aria-pressed', 'false');
    });
    if (legendEmptyEl) {
      legendEmptyEl.hidden = hasVisible;
    }
  }

  function syncLegendSelection(calloutId: string | null): void {
    legendButtons.forEach((btn) => {
      const isMatch = Boolean(calloutId) && btn.getAttribute('data-callout-id') === calloutId;
      btn.setAttribute('aria-pressed', String(isMatch));
    });
  }

  function openDot(targetBtn: HTMLButtonElement, toggleIfOpen: boolean): void {
    const wasOpen = targetBtn.getAttribute('data-open') === 'true';
    closeAllDots(targetBtn);
    const nextOpen = toggleIfOpen ? !wasOpen : true;
    targetBtn.setAttribute('aria-expanded', String(nextOpen));
    const calloutId = targetBtn.getAttribute('data-callout-id');
    const calloutLabel = targetBtn.getAttribute('data-callout-label') || '';
    if (nextOpen) {
      targetBtn.setAttribute('data-open', 'true');
      setCaptionText(calloutLabel);
      syncLegendSelection(calloutId);
    } else {
      targetBtn.removeAttribute('data-open');
      setCaptionText(defaultCaptionForStage(currentStageIdx));
      syncLegendSelection(null);
    }
  }

  if (dotsWrap) {
    stages.forEach((st, sIdx) => {
      st.callouts.forEach((callout) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'timelapse-dot';
        btn.draggable = false;
        btn.setAttribute('data-dot-stage', String(sIdx));
        btn.setAttribute('data-callout-id', callout.id);
        btn.setAttribute('data-callout-label', callout.label);
        btn.setAttribute('data-stage-visible', String(sIdx === 0));
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-label', `${callout.label} (${st.label})`);
        btn.tabIndex = sIdx === 0 ? 0 : -1;
        if (sIdx !== 0) btn.setAttribute('aria-hidden', 'true');
        btn.style.left = `${callout.xPct}%`;
        btn.style.top = `${callout.yPct}%`;
        // Keep label aligned cleanly inside arch bounds when near left or right edges
        if (callout.xPct > 60) {
          btn.setAttribute('data-align', 'left');
        } else if (callout.xPct < 32) {
          btn.setAttribute('data-align', 'right');
        }
        if (callout.yPct < 28) {
          btn.setAttribute('data-vpos', 'below');
        }

        const core = document.createElement('span');
        core.className = 'timelapse-dot__core';
        core.setAttribute('aria-hidden', 'true');

        const lbl = document.createElement('span');
        lbl.className = 'timelapse-dot__label';
        lbl.textContent = callout.label;

        btn.append(core, lbl);
        dotButtons.push(btn);

        if (legendListEl) {
          const legendBtn = document.createElement('button');
          legendBtn.type = 'button';
          legendBtn.className = 'process-legend__item';
          legendBtn.setAttribute('data-dot-stage', String(sIdx));
          legendBtn.setAttribute('data-callout-id', callout.id);
          legendBtn.setAttribute('aria-pressed', 'false');
          legendBtn.hidden = sIdx !== 0;

          const marker = document.createElement('span');
          marker.className = 'process-legend__dot';
          marker.setAttribute('aria-hidden', 'true');

          const txt = document.createElement('span');
          txt.textContent = callout.label;

          legendBtn.append(marker, txt);
          legendBtn.addEventListener('click', (ev) => {
            ev.stopPropagation();
            openDot(btn, true);
          });
          legendButtons.push(legendBtn);
        }
      });
    });
    dotsWrap.replaceChildren(...dotButtons);
    if (legendListEl) legendListEl.replaceChildren(...legendButtons);
  }

  function closeAllDots(except?: HTMLButtonElement): void {
    dotButtons.forEach((btn) => {
      if (btn !== except) {
        btn.setAttribute('aria-expanded', 'false');
        btn.removeAttribute('data-open');
      }
    });
    if (!except) {
      setCaptionText(defaultCaptionForStage(currentStageIdx));
      syncLegendSelection(null);
    }
  }

  dotButtons.forEach((btn) => {
    btn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      openDot(btn, true);
    });

    btn.addEventListener('focus', () => {
      openDot(btn, false);
    });

    btn.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') {
        btn.setAttribute('aria-expanded', 'false');
        btn.removeAttribute('data-open');
        setCaptionText(defaultCaptionForStage(currentStageIdx));
        syncLegendSelection(null);
        btn.blur();
      }
    });
  });

  document.addEventListener('click', (ev) => {
    const target = ev.target as Element | null;
    if (!target || (!target.closest('.timelapse-dot') && !target.closest('.process-legend__item'))) {
      closeAllDots();
    }
  });

  function preloadStage(idx: number): Promise<void> {
    if (idx < 0 || idx >= stages.length) return Promise.resolve();
    const cached = decodedCache.get(idx);
    if (cached) return cached;

    const imgEl = stageImgs[idx];
    const p = new Promise<void>((resolve) => {
      if (!imgEl) {
        resolve();
        return;
      }
      if (!imgEl.getAttribute('src')) {
        imgEl.src = stageSrc(stages[idx]);
      }
      if (typeof imgEl.decode === 'function') {
        imgEl
          .decode()
          .then(() => resolve())
          .catch(() => resolve());
      } else if (imgEl.complete) {
        resolve();
      } else {
        imgEl.addEventListener('load', () => resolve(), { once: true });
        imgEl.addEventListener('error', () => resolve(), { once: true });
      }
    });
    decodedCache.set(idx, p);
    return p;
  }

  function syncDotsForStage(stageIdx: number): void {
    dotButtons.forEach((btn) => {
      const belongs = Number(btn.getAttribute('data-dot-stage')) === stageIdx;
      btn.setAttribute('data-stage-visible', String(belongs));
      if (belongs) {
        btn.tabIndex = 0;
        btn.removeAttribute('aria-hidden');
      } else {
        btn.tabIndex = -1;
        btn.setAttribute('aria-hidden', 'true');
        btn.setAttribute('aria-expanded', 'false');
        btn.removeAttribute('data-open');
      }
    });
    syncLegendForStage(stageIdx);
    setCaptionText(defaultCaptionForStage(stageIdx));
  }

  function activateStage(nextIdx: number): void {
    if (nextIdx === currentStageIdx) return;
    const prevIdx = currentStageIdx;
    currentStageIdx = nextIdx;
    const token = ++wipeToken;

    if (stageLabelEl && stages[nextIdx]) {
      stageLabelEl.textContent = stages[nextIdx].label;
    }
    syncDotsForStage(nextIdx);
    // Warm up the stage after next too
    preloadStage(nextIdx + 1);

    preloadStage(nextIdx).then(() => {
      if (token !== wipeToken) return;
      const incoming = stageImgs[nextIdx];
      const outgoing = stageImgs[prevIdx];
      if (!incoming) return;

      stageImgs.forEach((el, idx) => {
        if (idx !== nextIdx && idx !== prevIdx) {
          el.setAttribute('data-active', 'false');
          el.removeAttribute('data-wiping');
          el.style.clipPath = '';
        }
      });

      const reduced = isReducedMotion() || typeof incoming.animate !== 'function';
      if (reduced) {
        if (outgoing) {
          outgoing.setAttribute('data-active', 'false');
          outgoing.removeAttribute('data-wiping');
          outgoing.style.clipPath = '';
        }
        incoming.setAttribute('data-active', 'true');
        incoming.removeAttribute('data-wiping');
        incoming.style.clipPath = '';
        return;
      }

      incoming.setAttribute('data-wiping', 'true');
      incoming.setAttribute('data-active', 'true');

      const wipeAnim = incoming.animate(
        [{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)' }],
        { duration: 640, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' },
      );

      if (beamEl && typeof beamEl.animate === 'function') {
        const h = archEl!.clientHeight || 480;
        beamEl.setAttribute('data-sweeping', 'true');
        beamEl.animate(
          [
            { opacity: 0.95, transform: `translate3d(0, ${h}px, 0)` },
            { opacity: 0.95, transform: 'translate3d(0, 0px, 0)' },
            { opacity: 0, transform: 'translate3d(0, -4px, 0)' },
          ],
          { duration: 640, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
        ).onfinish = () => {
          beamEl.removeAttribute('data-sweeping');
        };
      }

      wipeAnim.onfinish = () => {
        if (token !== wipeToken) return;
        incoming.removeAttribute('data-wiping');
        incoming.style.clipPath = '';
        if (outgoing) outgoing.setAttribute('data-active', 'false');
        wipeAnim.cancel();
      };
    });
  }

  const STEP_SCROLL_FRACTIONS = [0.04, 0.22, 0.4, 0.6, 0.8, 0.98];

  function resolveStepAndWeek(progress: number): { stepIdx: number; week: number } {
    let stepIdx = 0;
    if (progress >= 0.9) stepIdx = 5;
    else if (progress >= 0.72) stepIdx = 4;
    else if (progress >= 0.52) stepIdx = 3;
    else if (progress >= 0.34) stepIdx = 2;
    else if (progress >= 0.16) stepIdx = 1;

    const week = Math.max(1, Math.min(16, Math.round(1 + progress * 15)));
    return { stepIdx, week };
  }

  function applyActiveStep(stepIdx: number): void {
    cardNodes.forEach((card, idx) => {
      const isActive = idx === stepIdx;
      card.setAttribute('data-active', String(isActive));
      if (isActive) {
        card.setAttribute('aria-current', 'step');
      } else {
        card.removeAttribute('aria-current');
      }
    });
    stepButtons.forEach((btn, idx) => {
      const isActive = idx === stepIdx;
      const isFocused = document.activeElement === btn;
      btn.setAttribute('aria-expanded', String(isActive || isFocused));
    });
  }

  function isStackedLayout(): boolean {
    return (
      isReducedMotion() ||
      window.matchMedia('(max-height: 500px) and (orientation: landscape)').matches
    );
  }

  function scrollToFraction(frac: number): void {
    const rect = section!.getBoundingClientRect();
    const scrollable = rect.height - window.innerHeight;
    if (scrollable <= 1) return;
    const rectTop = rect.top + window.scrollY;
    const targetY = Math.round(rectTop + scrollable * Math.max(0, Math.min(1, frac)));
    window.scrollTo({ top: targetY, behavior: isReducedMotion() ? 'auto' : 'smooth' });
  }

  stepButtons.forEach((btn, idx) => {
    btn.addEventListener('focus', () => {
      btn.setAttribute('aria-expanded', 'true');
    });

    btn.addEventListener('blur', () => {
      btn.setAttribute('aria-expanded', String(idx === currentStepIdx));
    });

    btn.addEventListener('click', () => {
      if (isStackedLayout()) {
        const stIdx = steps[idx]?.stageIndex ?? 0;
        const block = stackBlocks[stIdx];
        block?.scrollIntoView({ behavior: isReducedMotion() ? 'auto' : 'smooth', block: 'start' });
        return;
      }
      const frac = STEP_SCROLL_FRACTIONS[idx] ?? 0;
      scrollToFraction(frac);
    });
  });

  skipLink?.addEventListener('click', (ev) => {
    ev.preventDefault();
    if (isStackedLayout()) {
      const lastBlock = stackBlocks[stackBlocks.length - 1];
      if (lastBlock) {
        lastBlock.scrollIntoView({ behavior: isReducedMotion() ? 'auto' : 'smooth', block: 'start' });
        const focusTarget = lastBlock.querySelector<HTMLElement>('h3') ?? lastBlock;
        focusTarget.setAttribute('tabindex', '-1');
        focusTarget.focus({ preventScroll: true });
      }
      return;
    }
    scrollToFraction(1);
    const finalStepBtn = stepButtons[stepButtons.length - 1];
    finalStepBtn?.focus({ preventScroll: true });
  });

  function updateFromScroll(): void {
    rafPending = false;
    if (isStackedLayout()) {
      return;
    }

    const rect = section!.getBoundingClientRect();
    const scrollable = rect.height - window.innerHeight;
    if (scrollable <= 1) return;

    const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
    const { stepIdx, week } = resolveStepAndWeek(progress);

    if (stepIdx !== currentStepIdx) {
      currentStepIdx = stepIdx;
      applyActiveStep(stepIdx);
    }

    if (week !== currentWeek) {
      currentWeek = week;
      if (weekNumEl) weekNumEl.textContent = String(week);
    }

    if (rulerEl) {
      const markerPct = ((week - 1) / 15) * 100;
      rulerEl.style.setProperty('--ruler-pct', markerPct.toFixed(2));
    }

    const nextStageIdx = steps[stepIdx]?.stageIndex ?? 0;
    if (nextStageIdx !== currentStageIdx) {
      activateStage(nextStageIdx);
    }
  }

  function scheduleScrollUpdate(): void {
    if (!inView || rafPending) return;
    rafPending = true;
    requestAnimationFrame(updateFromScroll);
  }

  // Preload all 4 stages cleanly when approaching #process
  const preloadObserver = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry) return;
      inView = entry.isIntersecting;
      if (entry.isIntersecting && !preloaded) {
        preloaded = true;
        stages.forEach((_, i) => {
          preloadStage(i);
        });
      }
      if (entry.isIntersecting) {
        updateFromScroll();
      }
    },
    { rootMargin: '120% 0px' },
  );
  preloadObserver.observe(section);

  window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
  window.addEventListener('resize', updateFromScroll, { passive: true });

  // Desktop-only pointer tilt (<= 5deg) on step cards + <= 8px arch shift
  const supportsFineHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const resetPointerReactions = () => {
    cardNodes.forEach((card) => {
      card.style.setProperty('--card-rx', '0deg');
      card.style.setProperty('--card-ry', '0deg');
      card.style.removeProperty('--spot-active');
    });
    archEl.style.setProperty('--arch-px', '0px');
    archEl.style.setProperty('--arch-py', '0px');
  };

  if (supportsFineHover) {
    cardNodes.forEach((card) => {
      card.addEventListener(
        'pointermove',
        (ev) => {
          if (isReducedMotion()) return;
          const r = card.getBoundingClientRect();
          if (r.width <= 0 || r.height <= 0) return;
          const nx = (ev.clientX - r.left) / r.width;
          const ny = (ev.clientY - r.top) / r.height;
          const ry = Math.max(-5, Math.min(5, (nx - 0.5) * 9));
          const rx = Math.max(-5, Math.min(5, (0.5 - ny) * 9));
          card.style.setProperty('--card-rx', `${rx.toFixed(2)}deg`);
          card.style.setProperty('--card-ry', `${ry.toFixed(2)}deg`);
          card.style.setProperty('--spot-x', `${(nx * 100).toFixed(1)}%`);
          card.style.setProperty('--spot-y', `${(ny * 100).toFixed(1)}%`);
          card.style.setProperty('--spot-active', '1');
        },
        { passive: true },
      );
      card.addEventListener(
        'pointerleave',
        () => {
          card.style.setProperty('--card-rx', '0deg');
          card.style.setProperty('--card-ry', '0deg');
          card.style.removeProperty('--spot-active');
        },
        { passive: true },
      );
    });

    if (archWrap) {
      archWrap.addEventListener(
        'pointermove',
        (ev) => {
          if (isReducedMotion()) return;
          const r = archWrap.getBoundingClientRect();
          if (r.width <= 0 || r.height <= 0) return;
          const nx = ((ev.clientX - r.left) / r.width - 0.5) * 2;
          const ny = ((ev.clientY - r.top) / r.height - 0.5) * 2;
          const px = Math.max(-8, Math.min(8, nx * 8));
          const py = Math.max(-8, Math.min(8, ny * 8));
          archEl.style.setProperty('--arch-px', `${px.toFixed(1)}px`);
          archEl.style.setProperty('--arch-py', `${py.toFixed(1)}px`);
        },
        { passive: true },
      );
      archWrap.addEventListener(
        'pointerleave',
        () => {
          archEl.style.setProperty('--arch-px', '0px');
          archEl.style.setProperty('--arch-py', '0px');
        },
        { passive: true },
      );
    }
  }

  onMotionChange((reduced) => {
    if (reduced) {
      resetPointerReactions();
      closeAllDots();
    } else {
      updateFromScroll();
    }
  });

  applyActiveStep(0);
  syncDotsForStage(0);
  updateFromScroll();
}
