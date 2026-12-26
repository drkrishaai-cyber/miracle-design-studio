import './styles/tokens.css';
import './styles/base.css';
import './styles/chrome.css';
import './styles/hero.css';
import { buildCallHref, buildWhatsAppUrl, content, HERO_CROP_SCALE } from './content';
import { initContactSection } from './contact';
import { initFinishSwitcher } from './finishes';
import { initHeroSequence } from './hero';
import { initMotionToggle, isReducedMotion } from './motion';
import { initPlanner } from './planner';
import { initProcessTimelapse } from './process';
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

function initActiveNav(): void {
  const navLinks = Array.from(
    document.querySelectorAll<HTMLAnchorElement>('.site-nav a[href^="#"], .mobile-nav-panel a[href^="#"]'),
  );
  if (navLinks.length === 0) return;

  const targetIds = Array.from(
    new Set(
      navLinks
        .map((a) => a.getAttribute('href')?.slice(1) ?? '')
        .filter((id) => id.length > 0 && document.getElementById(id)),
    ),
  );
  if (targetIds.length === 0) return;

  const ratios = new Map<string, number>();

  const setActive = (activeId: string) => {
    navLinks.forEach((link) => {
      const hrefId = link.getAttribute('href')?.slice(1);
      if (hrefId === activeId) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const syncFromObservations = () => {
    if (window.scrollY < 40 && targetIds.includes('top')) {
      setActive('top');
      return;
    }

    const nearBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
    if (nearBottom && targetIds.includes('contact')) {
      setActive('contact');
      return;
    }

    let bestId = targetIds[0];
    let bestScore = -1;
    for (const id of targetIds) {
      const ratio = ratios.get(id) ?? 0;
      if (ratio > bestScore) {
        bestScore = ratio;
        bestId = id;
      }
    }
    if (bestScore > 0) {
      setActive(bestId);
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const id = entry.target.getAttribute('id');
        if (id) {
          ratios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
      });
      syncFromObservations();
    },
    {
      rootMargin: '-22% 0px -35% 0px',
      threshold: [0, 0.15, 0.35, 0.6],
    },
  );

  targetIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });

  // Top-of-page & logo links guarantee scrolling smoothly back to frame 0
  document
    .querySelectorAll<HTMLAnchorElement>(
      '.brand-link[href="#top"], .site-nav a[href="#top"], .mobile-nav-panel a[href="#top"]',
    )
    .forEach((anchor) => {
      anchor.addEventListener('click', (ev) => {
        ev.preventDefault();
        window.scrollTo({ top: 0, behavior: isReducedMotion() ? 'auto' : 'smooth' });
        setActive('top');
      });
    });

  syncFromObservations();
}

function initMobileMenu(): void {
  const menuBtn = document.querySelector<HTMLButtonElement>('[data-mobile-menu-toggle]');
  const panel = document.querySelector<HTMLElement>('[data-mobile-nav-panel]');
  if (!menuBtn || !panel) return;

  const links = Array.from(panel.querySelectorAll<HTMLAnchorElement>('a'));

  const setOpen = (nextOpen: boolean, restoreFocus = false) => {
    if (nextOpen) {
      panel.hidden = false;
      menuBtn.setAttribute('aria-expanded', 'true');
      menuBtn.setAttribute('aria-label', 'Close menu');
      requestAnimationFrame(() => {
        links[0]?.focus({ preventScroll: true });
      });
    } else {
      panel.hidden = true;
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.setAttribute('aria-label', 'Open menu');
      if (restoreFocus) {
        menuBtn.focus({ preventScroll: true });
      }
    }
  };

  menuBtn.addEventListener('click', () => {
    const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen, isOpen);
  });

  links.forEach((link) => {
    link.addEventListener('click', () => {
      setOpen(false, true);
    });
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && !panel.hidden) {
      ev.preventDefault();
      setOpen(false, true);
    }
  });

  document.addEventListener('click', (ev) => {
    if (panel.hidden) return;
    const target = ev.target as Node | null;
    if (!target) return;
    if (!panel.contains(target) && !menuBtn.contains(target)) {
      setOpen(false, true);
    }
  });

  window.matchMedia('(min-width: 640px)').addEventListener('change', (ev) => {
    if (ev.matches && !panel.hidden) {
      setOpen(false, false);
    }
  });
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
  initMotionToggle();
  hydrateContactLinks();
  initCompactHeader();
  initActiveNav();
  initMobileMenu();
  initThemeToggle();
  initHeroSequence();
  initTrustCounters();
  initPlanner();
  initFinishSwitcher();
  initProcessTimelapse();
  initContactSection();
}

init();
