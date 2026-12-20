/**
 * Trust strip one-time count-up animation when scrolled into view.
 * Under prefers-reduced-motion: reduce, keeps final values immediately.
 */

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

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    counters.forEach(({ el, target, decimals, suffix }) => {
      el.textContent = formatCounter(target, decimals, suffix);
    });
    return;
  }

  let hasRun = false;

  const runAnimation = () => {
    if (hasRun) return;
    hasRun = true;

    const start = performance.now();
    const step = (now: number) => {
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
        counters.forEach(({ el, target, decimals, suffix }) => {
          el.textContent = formatCounter(target, decimals, suffix);
        });
      }
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      runAnimation();
    },
    { threshold: 0.25 },
  );

  observer.observe(strip);
}
