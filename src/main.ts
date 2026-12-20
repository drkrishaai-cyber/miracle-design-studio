import './styles/tokens.css';
import './styles/base.css';
import './styles/chrome.css';
import './styles/hero.css';
import { buildCallHref, buildWhatsAppUrl, content, HERO_CROP_SCALE } from './content';
import { initFinishSwitcher } from './finishes';
import { initHeroSequence } from './hero';
import { initPlanner } from './planner';
import { initTrustCounters } from './trust';

type ThemeMode = 'light' | 'dark';
const THEME_STORAGE_KEY = 'miracle-theme';

function getSystemTheme(): ThemeMode {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getActiveTheme(): ThemeMode {
  const explicit = document.documentElement.getAttribute('data-theme');
  if (explicit === 'light' || explicit === 'dark') {
    return explicit;
  }
  return getSystemTheme();
}

function syncThemeControl(button: HTMLButtonElement | null): void {
  if (!button) return;
  const active = getActiveTheme();
  const next: ThemeMode = active === 'dark' ? 'light' : 'dark';
  button.setAttribute('aria-pressed', String(active === 'dark'));
  button.setAttribute('aria-label', `Switch to ${next} theme`);
}

function initThemeToggle(): void {
  const toggleBtn = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  if (!toggleBtn) return;

  syncThemeControl(toggleBtn);

  toggleBtn.addEventListener('click', () => {
    const next: ThemeMode = getActiveTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage may be unavailable in private browsing modes.
    }
    syncThemeControl(toggleBtn);
  });

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (!document.documentElement.hasAttribute('data-theme')) {
      syncThemeControl(toggleBtn);
    }
  });
}

function initCompactHeader(): void {
  const header = document.querySelector<HTMLElement>('[data-header]');
  const sentinel = document.querySelector<HTMLElement>('[data-scroll-sentinel]');
  if (!header || !sentinel) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry) return;
      header.setAttribute('data-scrolled', String(!entry.isIntersecting));
    },
    { threshold: 0 },
  );

  observer.observe(sentinel);
}

function hydrateContactLinks(): void {
  const waHref = buildWhatsAppUrl(content.contact.defaultWhatsAppGreeting);
  const callHref = buildCallHref();

  document.documentElement.style.setProperty('--hero-crop-scale', String(HERO_CROP_SCALE));

  document.querySelectorAll<HTMLAnchorElement>('[data-whatsapp-cta]').forEach((anchor) => {
    anchor.href = waHref;
  });

  document.querySelectorAll<HTMLAnchorElement>('[data-call-cta]').forEach((anchor) => {
    anchor.href = callHref;
  });
}

function init(): void {
  hydrateContactLinks();
  initCompactHeader();
  initThemeToggle();
  initHeroSequence();
  initTrustCounters();
  initPlanner();
  initFinishSwitcher();
}

init();
