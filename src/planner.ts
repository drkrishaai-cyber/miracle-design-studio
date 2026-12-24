import {
  buildWhatsAppUrl,
  content,
  type FinishLevel,
  type HomeType,
  type PrimaryNeed,
} from './content';
import { isReducedMotion, onMotionChange } from './motion';

const SVG_NS = 'http://www.w3.org/2000/svg';

interface RoomLabelSpec {
  text: string;
  x: number;
  y: number;
}

interface ZoneRectSpec {
  x: number;
  y: number;
  w: number;
  h: number;
  rx?: number;
}

interface FloorPlanSpec {
  wallPaths: readonly string[];
  detailPaths: readonly string[];
  dashedPaths?: readonly string[];
  labels: readonly RoomLabelSpec[];
  zones: Record<PrimaryNeed, ZoneRectSpec>;
  summaryAria: string;
}

const FLOOR_PLANS: Record<HomeType, FloorPlanSpec> = {
  '1BHK': {
    summaryAria: 'compact 1BHK layout with living and dining room, kitchen, bath, and master bedroom',
    wallPaths: [
      'M 16 20 H 344 V 230 H 16 Z',
      'M 206 20 V 230',
      'M 16 146 H 206',
      'M 132 146 V 230',
    ],
    detailPaths: [
      // Curved sofa + coffee table in Living (above label)
      'M 36 68 Q 36 52 64 52 H 124',
      'M 78 86 A 14 10 0 1 0 78 85.9 Z',
      // Master bed outline + wardrobe edge (below Master Bed label)
      'M 224 94 H 294 V 182 H 224 Z',
      'M 322 28 V 222',
      // Compact desk nook top-left
      'M 24 28 H 84 V 48 H 24 Z',
    ],
    labels: [
      { text: 'Living & Dining', x: 110, y: 122 },
      { text: 'Kitchen', x: 74, y: 193 },
      { text: 'Bath', x: 169, y: 193 },
      { text: 'Master Bed', x: 264, y: 54 },
    ],
    zones: {
      Storage: { x: 318, y: 26, w: 22, h: 198, rx: 3 },
      'Work from home': { x: 22, y: 25, w: 66, h: 26, rx: 4 },
      'Pooja unit': { x: 162, y: 102, w: 40, h: 40, rx: 4 },
      Entertaining: { x: 28, y: 50, w: 146, h: 88, rx: 8 },
    },
  },
  '2BHK': {
    summaryAria: '2BHK layout with entry foyer, living and dining room, kitchen, common bath, second bedroom, and master bedroom',
    wallPaths: [
      'M 16 20 H 344 V 230 H 16 Z',
      'M 196 20 V 230',
      'M 16 58 H 88 V 20',
      'M 16 164 H 196',
      'M 118 164 V 230',
      'M 196 118 H 344',
      'M 284 190 H 344 M 284 190 V 230',
    ],
    detailPaths: [
      // Living sofa + table
      'M 34 86 Q 34 70 60 70 H 124',
      'M 80 108 A 14 10 0 1 0 80 107.9 Z',
      // Bedroom 2 bed + desk
      'M 282 32 H 334 V 84 H 282 Z',
      'M 204 26 H 264 V 48 H 204 Z',
      // Master Bed (below label) + Wardrobe wall
      'M 212 162 H 268 V 220 H 212 Z',
      'M 322 124 V 184',
    ],
    labels: [
      { text: 'Foyer', x: 52, y: 44 },
      { text: 'Living & Dining', x: 106, y: 142 },
      { text: 'Kitchen', x: 67, y: 202 },
      { text: 'Bath', x: 157, y: 202 },
      { text: 'Bed 2', x: 238, y: 92 },
      { text: 'Master Bed', x: 244, y: 142 },
    ],
    zones: {
      Storage: { x: 318, y: 122, w: 22, h: 64, rx: 3 },
      'Work from home': { x: 201, y: 24, w: 66, h: 28, rx: 4 },
      'Pooja unit': { x: 148, y: 25, w: 42, h: 34, rx: 4 },
      Entertaining: { x: 26, y: 68, w: 156, h: 88, rx: 8 },
    },
  },
  '3BHK': {
    summaryAria: '3BHK layout with entry foyer, separate living and dining zones, kitchen, study or third bedroom, second bedroom, and master suite',
    wallPaths: [
      'M 16 20 H 344 V 230 H 16 Z',
      'M 226 20 V 230',
      'M 136 20 V 112',
      'M 16 112 H 226',
      'M 86 112 V 230',
      'M 86 168 H 226',
      'M 226 118 H 344',
    ],
    detailPaths: [
      // Living + round dining table (above labels)
      'M 30 42 H 98 V 56',
      'M 180 50 A 16 12 0 1 0 180 49.9 Z',
      // Master wardrobe + bed (below label)
      'M 238 164 H 294 V 220 H 238 Z',
      'M 322 124 V 224',
      // Bed 3 study desk
      'M 94 176 H 154 V 196 H 94 Z',
    ],
    labels: [
      { text: 'Living', x: 76, y: 88 },
      { text: 'Dining', x: 181, y: 92 },
      { text: 'Foyer', x: 51, y: 178 },
      { text: 'Kitchen', x: 156, y: 145 },
      { text: 'Bed 3', x: 178, y: 214 },
      { text: 'Bed 2', x: 285, y: 74 },
      { text: 'Master', x: 268, y: 144 },
    ],
    zones: {
      Storage: { x: 318, y: 122, w: 22, h: 102, rx: 3 },
      'Work from home': { x: 92, y: 174, w: 66, h: 28, rx: 4 },
      'Pooja unit': { x: 22, y: 118, w: 48, h: 36, rx: 4 },
      Entertaining: { x: 24, y: 26, w: 194, h: 80, rx: 8 },
    },
  },
  Villa: {
    summaryAria: 'Villa layout with ground floor living and dining, kitchen, internal staircase, upper bedroom suite, and terrace garden',
    wallPaths: [
      'M 16 20 H 344 V 140 H 204 V 230 H 16 Z',
      'M 204 20 V 230',
      'M 16 154 H 204',
      'M 118 154 V 230',
    ],
    detailPaths: [
      // Staircase steps (top portion of stair core, clear of label)
      'M 128 164 H 194 M 128 175 H 194 M 128 186 H 194 M 128 197 H 194',
      // Upper suite bed + walk-in wardrobe
      'M 222 68 H 290 V 126 H 222 Z',
      'M 322 28 V 132',
      // Garden shrubs top-right of patio
      'M 320 164 A 13 13 0 1 0 320 163.9 Z',
      'M 328 190 A 9 9 0 1 0 328 189.9 Z',
    ],
    dashedPaths: [
      'M 204 230 H 344 V 140',
      'M 216 158 H 296',
      'M 216 178 H 296',
    ],
    labels: [
      { text: 'Living & Dining', x: 110, y: 92 },
      { text: 'Kitchen', x: 67, y: 196 },
      { text: 'Stairs', x: 161, y: 215 },
      { text: 'Upper Suite', x: 258, y: 48 },
      { text: 'Terrace & Garden', x: 268, y: 214 },
    ],
    zones: {
      Storage: { x: 318, y: 26, w: 22, h: 108, rx: 3 },
      'Work from home': { x: 22, y: 25, w: 66, h: 28, rx: 4 },
      'Pooja unit': { x: 160, y: 25, w: 38, h: 34, rx: 4 },
      Entertaining: { x: 26, y: 56, w: 170, h: 90, rx: 8 },
    },
  },
};

function createSvgEl<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | number>,
): SVGElementTagNameMap[K] {
  const el = document.createElementNS(SVG_NS, tag);
  Object.entries(attrs).forEach(([key, value]) => {
    el.setAttribute(key, String(value));
  });
  return el;
}

export function initPlanner(): void {
  const form = document.querySelector<HTMLFormElement>('[data-planner-form]');
  const resultBox = document.querySelector<HTMLElement>('[data-planner-result]');
  const planSvg = document.querySelector<SVGSVGElement>('[data-plan-svg]');
  const planLegendLabel = document.querySelector<HTMLElement>('[data-plan-legend-label]');
  const waButton = document.querySelector<HTMLAnchorElement>('[data-planner-whatsapp]');
  const stepButtons = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-planner-step-btn]'),
  );
  const stepPanels = Array.from(document.querySelectorAll<HTMLElement>('[data-planner-step]'));
  const backBtn = document.querySelector<HTMLButtonElement>('[data-planner-back]');
  const nextBtn = document.querySelector<HTMLButtonElement>('[data-planner-next]');
  const tierOptions = Array.from(document.querySelectorAll<HTMLElement>('[data-tier-option]'));
  const tierCards = Array.from(document.querySelectorAll<HTMLElement>('[data-tier-card]'));
  const tierRadios = Array.from(
    document.querySelectorAll<HTMLInputElement>('input[name="finishLevel"]'),
  );

  if (!form || !resultBox || !waButton) return;

  let prevHomeType: HomeType | null = null;
  let currentStep = 0;

  function goToStep(nextStep: number, moveFocus: boolean): void {
    const maxIdx = Math.max(0, stepPanels.length - 1);
    currentStep = Math.max(0, Math.min(maxIdx, nextStep));

    stepPanels.forEach((panel, idx) => {
      panel.hidden = idx !== currentStep;
    });

    stepButtons.forEach((btn, idx) => {
      const isCurrent = idx === currentStep;
      btn.setAttribute('data-active', String(isCurrent));
      if (isCurrent) {
        btn.setAttribute('aria-current', 'step');
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    if (backBtn) {
      backBtn.hidden = currentStep === 0;
    }
    if (nextBtn) {
      nextBtn.hidden = currentStep === maxIdx;
    }

    if (moveFocus) {
      const heading = stepPanels[currentStep]?.querySelector<HTMLElement>('[data-step-heading]');
      heading?.focus({ preventScroll: true });
    }
  }

  stepButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => goToStep(idx, true));
  });

  backBtn?.addEventListener('click', () => goToStep(currentStep - 1, true));
  nextBtn?.addEventListener('click', () => goToStep(currentStep + 1, true));

  tierRadios.forEach((radio) => {
    const scrollCardIntoView = () => {
      if (window.innerWidth >= 1024) return;
      const optionEl = radio.closest<HTMLElement>('[data-tier-option]');
      optionEl?.scrollIntoView({
        behavior: isReducedMotion() ? 'auto' : 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    };
    radio.addEventListener('focus', scrollCardIntoView);
    radio.addEventListener('change', scrollCardIntoView);
  });

  function readSelection(): {
    homeType: HomeType;
    primaryNeed: PrimaryNeed;
    finishLevel: FinishLevel;
  } {
    const data = new FormData(form!);
    const homeType = (data.get('homeType') as HomeType) || '2BHK';
    const primaryNeed = (data.get('primaryNeed') as PrimaryNeed) || 'Storage';
    const finishLevel = (data.get('finishLevel') as FinishLevel) || 'Signature';
    return { homeType, primaryNeed, finishLevel };
  }

  function renderFloorPlan(homeType: HomeType, primaryNeed: PrimaryNeed, animateDraw: boolean): void {
    if (!planSvg) return;
    const spec = FLOOR_PLANS[homeType];
    const zone = spec.zones[primaryNeed];
    const zoneMeaning = content.planner.needZoneLabels[primaryNeed];
    const reduced = isReducedMotion();

    planSvg.setAttribute(
      'aria-label',
      `${homeType} architectural floor plan: ${spec.summaryAria}. Highlighted focus: ${primaryNeed} (${zoneMeaning}).`,
    );

    const bgGroup = createSvgEl('g', { class: 'plan-zones' });
    const zoneRect = createSvgEl('rect', {
      class: 'plan-zone',
      'data-plan-zone': 'true',
      x: zone.x,
      y: zone.y,
      width: zone.w,
      height: zone.h,
      rx: zone.rx ?? 4,
    });
    bgGroup.appendChild(zoneRect);

    const wallsGroup = createSvgEl('g', { class: 'plan-walls' });
    spec.wallPaths.forEach((d) => {
      wallsGroup.appendChild(createSvgEl('path', { class: 'plan-wall', d }));
    });
    spec.detailPaths.forEach((d) => {
      wallsGroup.appendChild(createSvgEl('path', { class: 'plan-detail', d }));
    });
    spec.dashedPaths?.forEach((d) => {
      wallsGroup.appendChild(createSvgEl('path', { class: 'plan-dashed', d }));
    });

    const labelsGroup = createSvgEl('g', {
      class: animateDraw && !reduced ? 'plan-labels' : 'plan-labels plan-labels--visible',
    });
    spec.labels.forEach((item) => {
      const t = createSvgEl('text', {
        class: 'plan-label',
        x: item.x,
        y: item.y,
        'text-anchor': 'middle',
        'dominant-baseline': 'middle',
        'font-size': 17.5,
      });
      t.textContent = item.text;
      labelsGroup.appendChild(t);
    });

    planSvg.replaceChildren(bgGroup, wallsGroup, labelsGroup);

    if (planLegendLabel) {
      planLegendLabel.textContent = `${primaryNeed}: ${zoneMeaning}`;
    }

    if (animateDraw && !reduced) {
      const wallEls = Array.from(wallsGroup.querySelectorAll<SVGPathElement>('.plan-wall, .plan-detail'));
      wallEls.forEach((pathEl) => {
        const len = Math.ceil(pathEl.getTotalLength());
        pathEl.style.strokeDasharray = String(len);
        pathEl.style.strokeDashoffset = String(len);
        if (typeof pathEl.animate === 'function') {
          pathEl.animate(
            [{ strokeDashoffset: len }, { strokeDashoffset: 0 }],
            {
              duration: 1200,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              fill: 'forwards',
            },
          );
        } else {
          pathEl.style.strokeDashoffset = '0';
        }
      });

      window.setTimeout(() => {
        labelsGroup.classList.add('plan-labels--visible');
      }, 900);
    }
  }

  function syncTierCards(selectedLevel: FinishLevel): void {
    tierCards.forEach((card) => {
      const levelId = card.getAttribute('data-tier-card') as FinishLevel | null;
      const isSelected = levelId === selectedLevel;
      card.setAttribute('data-selected', String(isSelected));
    });
    tierOptions.forEach((opt) => {
      const levelId = opt.getAttribute('data-tier-option') as FinishLevel | null;
      opt.setAttribute('data-selected', String(levelId === selectedLevel));
    });
  }

  function render(triggerReason: 'init' | 'change' = 'change'): void {
    const { homeType, primaryNeed, finishLevel } = readSelection();
    const homeChanged = prevHomeType !== null && prevHomeType !== homeType;
    prevHomeType = homeType;

    const reduced = isReducedMotion();
    const homePlan = content.planner.byHome[homeType];
    const title = content.planner.titleTemplate.replace('{homeType}', homeType);
    const suggestions = homePlan.needAdvice[primaryNeed];
    const level =
      content.planner.finishLevels.find((b) => b.id === finishLevel) ??
      content.planner.finishLevels[0];

    renderFloorPlan(homeType, primaryNeed, homeChanged || (triggerReason === 'init' && !reduced));
    syncTierCards(finishLevel);

    // Result heading with per-word mask slide-up
    const headingEl = document.createElement('h3');
    headingEl.className = 'planner-output__title';
    title.split(' ').forEach((word, idx) => {
      const mask = document.createElement('span');
      mask.className = 'planner-word-mask';
      const inner = document.createElement('span');
      inner.className =
        triggerReason === 'change' && !reduced
          ? 'planner-word planner-word--animate'
          : 'planner-word';
      inner.style.setProperty('--word-delay', `${idx * 45}ms`);
      inner.textContent = word;
      mask.appendChild(inner);
      headingEl.append(mask, document.createTextNode(' '));
    });

    const summaryEl = document.createElement('p');
    summaryEl.className = 'planner-output__summary';
    summaryEl.textContent = homePlan.summary;

    const listEl = document.createElement('ul');
    listEl.className = 'planner-output__list';
    suggestions.forEach((tip, idx) => {
      const li = document.createElement('li');
      if (triggerReason === 'change' && !reduced) {
        li.className = 'planner-bullet planner-bullet--animate';
        li.style.setProperty('--bullet-delay', `${120 + idx * 80}ms`);
      }
      li.textContent = tip;
      listEl.appendChild(li);
    });

    const levelEl = document.createElement('p');
    levelEl.className = 'planner-output__band';
    levelEl.textContent = level.typicalIncludes;

    resultBox!.replaceChildren(headingEl, summaryEl, listEl, levelEl);

    // Short WhatsApp pre-fill: homeType, primaryNeed, finishLevel only
    const waText = content.planner.whatsappTemplate
      .replace('{homeType}', homeType)
      .replace('{primaryNeed}', primaryNeed)
      .replace('{finishLevel}', finishLevel);
    waButton!.href = buildWhatsAppUrl(waText);
  }

  // Desktop-only subtle card tilt (<= 6deg) + cursor spotlight
  const supportsFineHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const resetCardTilt = (card: HTMLElement) => {
    card.style.setProperty('--tilt-x', '0deg');
    card.style.setProperty('--tilt-y', '0deg');
    card.style.removeProperty('--spot-active');
  };

  if (supportsFineHover) {
    tierCards.forEach((card) => {
      card.addEventListener(
        'pointermove',
        (ev) => {
          if (isReducedMotion()) {
            resetCardTilt(card);
            return;
          }
          const rect = card.getBoundingClientRect();
          if (rect.width <= 0 || rect.height <= 0) return;
          const relX = (ev.clientX - rect.left) / rect.width;
          const relY = (ev.clientY - rect.top) / rect.height;
          const rotY = Math.max(-6, Math.min(6, (relX - 0.5) * 10));
          const rotX = Math.max(-6, Math.min(6, (0.5 - relY) * 10));
          card.style.setProperty('--tilt-x', `${rotX.toFixed(2)}deg`);
          card.style.setProperty('--tilt-y', `${rotY.toFixed(2)}deg`);
          card.style.setProperty('--spot-x', `${(relX * 100).toFixed(1)}%`);
          card.style.setProperty('--spot-y', `${(relY * 100).toFixed(1)}%`);
          card.style.setProperty('--spot-active', '1');
        },
        { passive: true },
      );

      card.addEventListener('pointerleave', () => resetCardTilt(card), { passive: true });
    });
  }

  onMotionChange((reduced) => {
    if (reduced) {
      tierCards.forEach(resetCardTilt);
      planSvg?.querySelectorAll<HTMLElement>('.plan-labels').forEach((el) => {
        el.classList.add('plan-labels--visible');
      });
    }
  });

  form.addEventListener('change', () => render('change'));
  goToStep(0, false);
  render('init');
}
