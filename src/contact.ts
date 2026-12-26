import { buildWhatsAppUrl, content } from './content';
import { isReducedMotion, onMotionChange } from './motion';

function getMumbaiStudioOpenState(): { open: boolean; label: string } {
  try {
    const parts = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    }).formatToParts(new Date());

    const day = parts.find((p) => p.type === 'weekday')?.value ?? '';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '12');
    const isSunday = day.toLowerCase().startsWith('sun');
    const isOpen = !isSunday && hour >= 10 && hour < 19;

    return {
      open: isOpen,
      label: isOpen
        ? `Open now · ${content.contact.hours}`
        : `Closed now · ${content.contact.hours}`,
    };
  } catch {
    return { open: true, label: content.contact.hours };
  }
}

export function initContactSection(): void {
  const scopeButtons = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-contact-scope]'),
  );
  const nameInput = document.querySelector<HTMLInputElement>('[data-contact-name]');
  const previewEl = document.querySelector<HTMLElement>('[data-contact-preview]');
  const waBtn = document.querySelector<HTMLAnchorElement>('[data-contact-whatsapp]');
  const copyBtn = document.querySelector<HTMLButtonElement>('[data-contact-copy]');
  const statusBadge = document.querySelector<HTMLElement>('[data-studio-status]');
  const statusText = document.querySelector<HTMLElement>('[data-studio-status-text]');
  const mapCard = document.querySelector<HTMLElement>('[data-contact-map-card]');

  let selectedScope = 'Residential';

  const buildMessage = () => {
    const trimmedName = nameInput?.value.trim() ?? '';
    if (trimmedName) {
      return `Hello Bhavisha and Paresh, I'm ${trimmedName} — I'd like to discuss a ${selectedScope} interior project in Mumbai.`;
    }
    return `Hello Bhavisha and Paresh, I would like to discuss a ${selectedScope} interior project in Mumbai.`;
  };

  const syncContactBrief = () => {
    const msg = buildMessage();
    if (previewEl) previewEl.textContent = msg;
    if (waBtn) waBtn.href = buildWhatsAppUrl(msg);
  };

  scopeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedScope = btn.getAttribute('data-contact-scope') || 'Residential';
      scopeButtons.forEach((other) => {
        other.setAttribute('aria-pressed', String(other === btn));
      });
      syncContactBrief();
    });
  });

  nameInput?.addEventListener('input', syncContactBrief);

  if (copyBtn) {
    let resetTimer = 0;
    copyBtn.addEventListener('click', async () => {
      const labelEl = copyBtn.querySelector<HTMLElement>('[data-copy-label]') ?? copyBtn;
      let copied = false;
      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          await navigator.clipboard.writeText(content.contact.phoneDisplay);
          copied = true;
        }
      } catch {
        copied = false;
      }
      labelEl.textContent = copied ? 'Copied' : content.contact.phoneDisplay;
      copyBtn.setAttribute('data-copied', 'true');
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        labelEl.textContent = 'Copy number';
        copyBtn.removeAttribute('data-copied');
      }, 2200);
    });
  }

  if (statusBadge && statusText) {
    const state = getMumbaiStudioOpenState();
    statusBadge.setAttribute('data-open', String(state.open));
    statusText.textContent = state.label;
  }

  if (mapCard && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const resetTilt = () => {
      mapCard.style.setProperty('--map-rx', '0deg');
      mapCard.style.setProperty('--map-ry', '0deg');
      mapCard.style.removeProperty('--spot-active');
    };

    mapCard.addEventListener(
      'pointermove',
      (ev) => {
        if (isReducedMotion()) return;
        const r = mapCard.getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0) return;
        const nx = (ev.clientX - r.left) / r.width;
        const ny = (ev.clientY - r.top) / r.height;
        const ry = Math.max(-4, Math.min(4, (nx - 0.5) * 7));
        const rx = Math.max(-4, Math.min(4, (0.5 - ny) * 7));
        mapCard.style.setProperty('--map-rx', `${rx.toFixed(2)}deg`);
        mapCard.style.setProperty('--map-ry', `${ry.toFixed(2)}deg`);
        mapCard.style.setProperty('--spot-x', `${(nx * 100).toFixed(1)}%`);
        mapCard.style.setProperty('--spot-y', `${(ny * 100).toFixed(1)}%`);
        mapCard.style.setProperty('--spot-active', '1');
      },
      { passive: true },
    );

    mapCard.addEventListener('pointerleave', resetTilt, { passive: true });
    onMotionChange((reduced) => {
      if (reduced) resetTilt();
    });
  }

  syncContactBrief();
}
