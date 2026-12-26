/**
 * Trust strip one-time count-up animation when scrolled into view.
 * Under reduced motion (`isReducedMotion()`), keeps final values immediately.
 */
import { isReducedMotion, onMotionChange } from './motion';

interface CounterTarget {
  el: HTMLElement;
  target: number;
  decimals: number;
  suffix: string;
}

const DURATION_MS = 900;

function parseCounter(el: HTMLElement): CounterTarget | null {
  const raw = el.getAttribute('data-count-target')?.trim();
  if (!raw) return null;

  const match = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;

  const numStr = match[1];
  const suffix = match[2] ?? '';
  const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;
  const target = Number(numStr);
  if (!Number.isFinite(target)) return null;

  return { el, target, decimals, suffix };
}

function formatCounter(value: number, decimals: number, suffix: string): string {
  return `${value.toFixed(decimals)}${suffix}`;
}

export function initTrustCounters(): void {
  const strip = document.querySelector<HTMLElement>('[data-trust-strip]');
  if (!strip) return;

  const counters = Array.from(strip.querySelectorAll<HTMLElement>('[data-count-target]'))
    .map(parseCounter)
    .filter((item): item is CounterTarget => item !== null);

  if (counters.length === 0) return;

  const setFinalValues = () => {
    counters.forEach(({ el, target, decimals, suffix }) => {
      el.textContent = formatCounter(target, decimals, suffix);
    });
  };

  const initialRect = strip.getBoundingClientRect();
  // Already scrolled past on initial load: lock final values cleanly without animation
  if (isReducedMotion() || initialRect.bottom <= 0) {
    setFinalValues();
    return;
  }

  let hasRun = false;

  onMotionChange((reduced) => {
    if (reduced) {
      hasRun = true;
      observer.disconnect();
      window.removeEventListener('scroll', checkPastOrVisible);
      setFinalValues();
    }
  });

  const runAnimation = () => {
    if (hasRun) return;
    hasRun = true;
    observer.disconnect();
    window.removeEventListener('scroll', checkPastOrVisible);
    if (isReducedMotion()) {
      setFinalValues();
      return;
    }

    const start = performance.now();
    const step = (now: number) => {
      if (isReducedMotion()) {
        setFinalValues();
        return;
      }
      const elapsed = now - start;
      const t = Math.min(1, elapsed / DURATION_MS);
      const eased = 1 - Math.pow(1 - t, 3);

      counters.forEach(({ el, target, decimals, suffix }) => {
        const current = target * eased;
        el.textContent = formatCounter(current, decimals, suffix);
      });

      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        setFinalValues();
      }
    };

    requestAnimationFrame(step);
  };

  const checkPastOrVisible = () => {
    if (hasRun) return;
    const rect = strip.getBoundingClientRect();
    if (rect.bottom <= 0) {
      hasRun = true;
      observer.disconnect();
      window.removeEventListener('scroll', checkPastOrVisible);
      setFinalValues();
    } else if (rect.top < window.innerHeight && rect.bottom > 0) {
      runAnimation();
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry) return;
      if (entry.isIntersecting) {
        runAnimation();
      } else if (entry.boundingClientRect.bottom <= 0) {
        hasRun = true;
        observer.disconnect();
        window.removeEventListener('scroll', checkPastOrVisible);
        setFinalValues();
      }
    },
    { threshold: 0.2 },
  );

  observer.observe(strip);
  window.addEventListener('scroll', checkPastOrVisible, { passive: true });
}
