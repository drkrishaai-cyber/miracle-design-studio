/**
 * Single source of truth for site-wide motion preference (`Full` vs `Reduced`).
 * Mirrors `<html data-motion="full|reduced">` across CSS and JS, defaulting to the
 * OS `prefers-reduced-motion` setting with visitor session override in sessionStorage.
 */

export type MotionMode = 'full' | 'reduced';

const MOTION_STORAGE_KEY = 'miracle-motion';
const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const listeners = new Set<(reduced: boolean) => void>();

function readStoredMotion(): MotionMode | null {
  try {
    const val = sessionStorage.getItem(MOTION_STORAGE_KEY);
    if (val === 'full' || val === 'reduced') return val;
  } catch {
    // Ignore storage access errors in restricted modes.
  }
  return null;
}

export function getOsMotionMode(): MotionMode {
  return reducedQuery.matches ? 'reduced' : 'full';
}

export function getMotionMode(): MotionMode {
  const attr = document.documentElement.getAttribute('data-motion');
  if (attr === 'full' || attr === 'reduced') return attr;
  const stored = readStoredMotion();
  return stored ?? getOsMotionMode();
}

export function isReducedMotion(): boolean {
  return getMotionMode() === 'reduced';
}

function applyMotionMode(mode: MotionMode, persist: boolean): void {
  const prev = document.documentElement.getAttribute('data-motion');
  document.documentElement.setAttribute('data-motion', mode);

  if (persist) {
    try {
      sessionStorage.setItem(MOTION_STORAGE_KEY, mode);
    } catch {
      // Ignore storage access errors.
    }
  }

  if (prev !== mode) {
    const reduced = mode === 'reduced';
    listeners.forEach((cb) => cb(reduced));
  }
}

export function onMotionChange(cb: (reduced: boolean) => void): () => void {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function syncToggleButton(btn: HTMLButtonElement | null): void {
  if (!btn) return;
  const mode = getMotionMode();
  const isReduced = mode === 'reduced';
  const next: MotionMode = isReduced ? 'full' : 'reduced';
  const stateEl = btn.querySelector<HTMLElement>('[data-motion-state]');
  if (stateEl) {
    stateEl.textContent = isReduced ? 'Reduced' : 'Full';
  } else {
    btn.textContent = `Motion: ${isReduced ? 'Reduced' : 'Full'}`;
  }
  btn.setAttribute('aria-pressed', String(isReduced));
  btn.setAttribute('aria-label', `Motion is ${mode}. Switch to ${next} motion`);
}

export function initMotionToggle(): void {
  const initial = getMotionMode();
  if (document.documentElement.getAttribute('data-motion') !== initial) {
    document.documentElement.setAttribute('data-motion', initial);
  }

  const toggleBtn = document.querySelector<HTMLButtonElement>('[data-motion-toggle]');
  syncToggleButton(toggleBtn);

  toggleBtn?.addEventListener('click', () => {
    const next: MotionMode = isReducedMotion() ? 'full' : 'reduced';
    applyMotionMode(next, true);
    syncToggleButton(toggleBtn);
  });

  const handleOsChange = () => {
    if (readStoredMotion() === null) {
      applyMotionMode(getOsMotionMode(), false);
      syncToggleButton(toggleBtn);
    }
  };

  if (typeof reducedQuery.addEventListener === 'function') {
    reducedQuery.addEventListener('change', handleOsChange);
  }
}
