import {
  buildWhatsAppUrl,
  content,
  type BudgetBand,
  type HomeType,
  type PrimaryNeed,
} from './content';

export function initPlanner(): void {
  const form = document.querySelector<HTMLFormElement>('[data-planner-form]');
  const resultBox = document.querySelector<HTMLElement>('[data-planner-result]');
  const budgetNoteEl = document.querySelector<HTMLElement>('[data-budget-note]');
  const waButton = document.querySelector<HTMLAnchorElement>('[data-planner-whatsapp]');

  if (!form || !resultBox || !waButton) return;

  function readSelection(): {
    homeType: HomeType;
    primaryNeed: PrimaryNeed;
    budgetBand: BudgetBand;
  } {
    const data = new FormData(form!);
    const homeType = (data.get('homeType') as HomeType) || '2BHK';
    const primaryNeed = (data.get('primaryNeed') as PrimaryNeed) || 'Storage';
    const budgetBand = (data.get('budgetBand') as BudgetBand) || 'Signature';
    return { homeType, primaryNeed, budgetBand };
  }

  function render(): void {
    const { homeType, primaryNeed, budgetBand } = readSelection();
    const title = content.planner.titleTemplate.replace('{homeType}', homeType);
    const suggestions = content.planner.needSuggestions[primaryNeed];
    const band =
      content.planner.budgetBands.find((b) => b.id === budgetBand) ??
      content.planner.budgetBands[0];

    const headingEl = document.createElement('h3');
    headingEl.className = 'planner-output__title';
    headingEl.textContent = title;

    const listEl = document.createElement('ul');
    listEl.className = 'planner-output__list';
    suggestions.forEach((tip) => {
      const li = document.createElement('li');
      li.textContent = tip;
      listEl.appendChild(li);
    });

    const bandEl = document.createElement('p');
    bandEl.className = 'planner-output__band';
    bandEl.textContent = band.typicalIncludes;

    const timelineEl = document.createElement('p');
    timelineEl.className = 'planner-output__timeline';
    timelineEl.textContent = content.planner.typicalTimeline;

    resultBox!.replaceChildren(headingEl, listEl, bandEl, timelineEl);

    if (budgetNoteEl) {
      budgetNoteEl.textContent = `${band.id}: ${band.scope}`;
    }

    const waText = content.planner.whatsappTemplate
      .replace('{homeType}', homeType)
      .replace('{primaryNeed}', primaryNeed)
      .replace('{budgetBand}', budgetBand);
    waButton!.href = buildWhatsAppUrl(waText);
  }

  form.addEventListener('change', render);
  render();
}
