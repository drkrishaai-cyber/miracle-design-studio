import {
  content,
  getFinishImageSrc,
  getFinishImageSrcSet,
  type FinishSwatchItem,
} from './content';

export function initFinishSwitcher(): void {
  const swatchContainer = document.querySelector<HTMLElement>('[data-finish-swatches]');
  const captionEl = document.querySelector<HTMLElement>('[data-finish-caption]');
  const layerA = document.querySelector<HTMLImageElement>('[data-finish-layer="a"]');
  const layerB = document.querySelector<HTMLImageElement>('[data-finish-layer="b"]');

  if (!swatchContainer || !captionEl || !layerA || !layerB) return;

  const availableSwatches = content.finishes.swatches.filter((s) => s.hasImage);
  if (availableSwatches.length === 0) return;

  let activeIndex = 0;
  let activeLayer: 'a' | 'b' = 'a';
  let switchToken = 0;

  // Render buttons strictly from content.ts (omitting any item with hasImage: false)
  const buttons: HTMLButtonElement[] = availableSwatches.map((swatch, idx) => {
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
    swatchContainer.appendChild(btn);
    return btn;
  });

  swatchContainer.replaceChildren(...buttons);

  function updateCaption(swatch: FinishSwatchItem): void {
    const nameEl = document.createElement('strong');
    nameEl.textContent = swatch.label;
    captionEl!.replaceChildren(nameEl, document.createTextNode(` — ${swatch.description}`));
  }

  function selectFinish(nextIndex: number, focusBtn = false): void {
    const bounded = (nextIndex + availableSwatches.length) % availableSwatches.length;
    const swatch = availableSwatches[bounded];

    buttons.forEach((btn, i) => {
      btn.setAttribute('aria-pressed', String(i === bounded));
    });
    if (focusBtn) {
      buttons[bounded]?.focus();
    }

    updateCaption(swatch);

    if (bounded === activeIndex) return;
    activeIndex = bounded;

    const currentToken = ++switchToken;
    const incoming = activeLayer === 'a' ? layerB! : layerA!;
    const outgoing = activeLayer === 'a' ? layerA! : layerB!;

    const nextSrc = getFinishImageSrc(swatch.id);
    const nextSrcSet = getFinishImageSrcSet(swatch.id);
    const nextAlt = `${swatch.label} finish — ${swatch.description} (${content.demo.conceptRenderLabel})`;

    incoming.srcset = nextSrcSet;
    incoming.src = nextSrc;
    incoming.alt = nextAlt;

    const reveal = () => {
      if (currentToken !== switchToken) return;
      incoming.setAttribute('data-active', 'true');
      outgoing.setAttribute('data-active', 'false');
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

  buttons.forEach((btn, idx) => {
    btn.addEventListener('click', () => selectFinish(idx));
    btn.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') {
        ev.preventDefault();
        selectFinish(idx + 1, true);
      } else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') {
        ev.preventDefault();
        selectFinish(idx - 1, true);
      } else if (ev.key === 'Home') {
        ev.preventDefault();
        selectFinish(0, true);
      } else if (ev.key === 'End') {
        ev.preventDefault();
        selectFinish(availableSwatches.length - 1, true);
      }
    });
  });

  updateCaption(availableSwatches[0]);
}
