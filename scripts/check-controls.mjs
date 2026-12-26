import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { setTimeout as delay } from 'node:timers/promises';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const PORT = 4192;
const DEBUG_PORT = 9242;

if (!existsSync(EDGE_PATH)) {
  console.error('Microsoft Edge not found at', EDGE_PATH);
  process.exit(1);
}

const preview = spawn(
  'cmd.exe',
  ['/c', 'node_modules\\.bin\\vite.cmd', 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'],
  { cwd: process.cwd(), stdio: 'ignore' },
);

const edge = spawn(
  EDGE_PATH,
  [
    '--headless=new',
    `--remote-debugging-port=${DEBUG_PORT}`,
    '--remote-allow-origins=*',
    '--user-data-dir=' + process.cwd() + '\\node_modules\\.cache-edge-controls',
    '--no-first-run',
    `http://127.0.0.1:${PORT}/`,
  ],
  { stdio: 'ignore' },
);

try {
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/`);
      if (r.ok) break;
    } catch {}
    await delay(150);
  }

  let targets = [];
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/list`);
      targets = await r.json();
      if (targets.find((t) => t.url?.includes(String(PORT)))?.webSocketDebuggerUrl) break;
    } catch {}
    await delay(150);
  }

  const target = targets.find((t) => t.url?.includes(String(PORT)));
  if (!target) throw new Error('Edge target not found');

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r, { once: true }));

  let id = 0;
  const pending = new Map();
  const events = [];
  ws.addEventListener('message', (e) => {
    const m = JSON.parse(e.data.toString());
    if (m.id && pending.has(m.id)) {
      pending.get(m.id)(m);
      pending.delete(m.id);
    } else if (m.method) {
      events.push(m);
    }
  });
  const send = (method, params = {}) =>
    new Promise((res) => {
      const k = ++id;
      pending.set(k, res);
      ws.send(JSON.stringify({ id: k, method, params }));
    });

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Network.enable');
  await send('Log.enable');
  await send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }],
  });

  for (const [w, h, mobile] of [
    [347, 645, true],
    [360, 640, true],
    [390, 844, true],
    [1440, 900, false],
  ]) {
    events.length = 0;
    await send('Runtime.evaluate', { expression: "window.scrollTo({ top: 0, behavior: 'instant' })" });
    await send('Emulation.setDeviceMetricsOverride', {
      width: w,
      height: h,
      deviceScaleFactor: 1,
      mobile,
    });
    await send('Runtime.evaluate', {
      expression: "localStorage.removeItem('miracle-theme'); sessionStorage.removeItem('miracle-motion');",
    });
    await send('Page.reload', { ignoreCache: true });
    await delay(1100);
    await send('Runtime.evaluate', {
      expression: "document.documentElement.setAttribute('data-theme', 'light');",
    });

    const auditRes = await send('Runtime.evaluate', {
      expression: `(() => {
        const failures = [];
        const anchors = Array.from(document.querySelectorAll('a'));
        anchors.forEach((a) => {
          const href = a.getAttribute('href');
          if (!href || href.trim() === '' || href.trim() === '#') {
            failures.push('Anchor missing valid href: ' + a.textContent?.trim());
          } else if (href.startsWith('#')) {
            const target = document.getElementById(href.slice(1));
            if (!target) failures.push('Dead hash link: ' + href);
          }
        });

        // Test interactive controls (theme toggle, 4 finish swatches, 6 material discs, motion toggle, visible callout dots)
        const buttons = Array.from(document.querySelectorAll('button'));
        buttons.forEach((btn) => {
          if (btn.disabled) failures.push('Disabled button: ' + btn.textContent?.trim());
          if (getComputedStyle(btn).display === 'none') {
            return;
          }
          if (btn.classList.contains('timelapse-dot') && btn.getAttribute('data-stage-visible') === 'false') {
            return;
          }
          if (
            btn.hasAttribute('data-process-step-btn') ||
            btn.hasAttribute('data-process-prev') ||
            btn.hasAttribute('data-process-next') ||
            btn.hasAttribute('data-ruler-step') ||
            btn.hasAttribute('data-contact-copy')
          ) {
            return;
          }
          if (btn.hasAttribute('data-planner-step-btn') || btn.hasAttribute('data-planner-back') || btn.hasAttribute('data-planner-next')) {
            return;
          }
          const beforeTheme = document.documentElement.getAttribute('data-theme');
          const beforePressed = btn.getAttribute('aria-pressed');
          const beforeChecked = btn.getAttribute('aria-checked');
          const beforeExpanded = btn.getAttribute('aria-expanded');
          const beforeTitle = document.querySelector('[data-material-title]')?.textContent;
          btn.click();
          const afterTheme = document.documentElement.getAttribute('data-theme');
          const afterPressed = btn.getAttribute('aria-pressed');
          const afterChecked = document.querySelector('[data-material-title]') && btn.getAttribute('aria-checked');
          const afterExpanded = btn.getAttribute('aria-expanded');
          const afterTitle = document.querySelector('[data-material-title]')?.textContent;
          const changed =
            beforeTheme !== afterTheme ||
            beforePressed !== afterPressed ||
            beforeChecked !== afterChecked ||
            beforeExpanded !== afterExpanded ||
            beforeTitle !== afterTitle ||
            btn.hasAttribute('data-finish-id') ||
            btn.hasAttribute('data-material-id') ||
            btn.hasAttribute('data-contact-scope');
          if (!changed) {
            failures.push('Button click had no observable effect: ' + (btn.getAttribute('aria-label') || btn.textContent?.trim()));
          }
          if (btn.hasAttribute('data-motion-toggle') && document.documentElement.getAttribute('data-motion') === 'reduced') {
            btn.click();
            sessionStorage.removeItem('miracle-motion');
          }
        });
        document.body.click();

        // Verify Time of Day dial hides on non-ivory finishes and shows & scrubs on ivory
        document.querySelector('[data-finish-id="camel"]')?.click();
        if (document.querySelector('[data-time-dial-wrap]')?.getAttribute('data-visible') !== 'false') {
          failures.push('Time-of-day dial should be hidden for camel');
        }
        document.querySelector('[data-finish-id="ivory"]')?.click();
        const dialWrap = document.querySelector('[data-time-dial-wrap]');
        const timeRange = document.querySelector('[data-time-range]');
        const timeLabel = document.querySelector('[data-time-label]');
        if (dialWrap?.getAttribute('data-visible') !== 'true') {
          failures.push('Time-of-day dial should be visible for ivory');
        }
        if (timeRange && timeLabel) {
          timeRange.value = '0';
          timeRange.dispatchEvent(new Event('input', { bubbles: true }));
          if (timeLabel.textContent?.trim() !== 'Morning light') {
            failures.push('Time label mismatch at 0: ' + timeLabel.textContent);
          }
          timeRange.value = '50';
          timeRange.dispatchEvent(new Event('input', { bubbles: true }));
          if (timeLabel.textContent?.trim() !== 'Golden hour') {
            failures.push('Time label mismatch at 50: ' + timeLabel.textContent);
          }
          timeRange.value = '100';
          timeRange.dispatchEvent(new Event('input', { bubbles: true }));
          if (timeLabel.textContent?.trim() !== 'Evening') {
            failures.push('Time label mismatch at 100: ' + timeLabel.textContent);
          }
        }

        // Verify wordmark fits inside viewport and never overlaps left controls, Concept render tag, or time dial
        const wordEl = document.querySelector('[data-finish-wordmark]');
        const wordMaskEl = document.querySelector('.redress-wordmark-mask');
        const tagEl = document.querySelector('.finish-frame__tag');
        const leftCol = document.querySelector('.redress-left');
        if (wordEl && wordMaskEl && dialWrap) {
          const wr = wordEl.getBoundingClientRect();
          const mr = wordMaskEl.getBoundingClientRect();
          const dr = dialWrap.getBoundingClientRect();
          const tr = tagEl?.getBoundingClientRect();
          if (wr.left < 0 || wr.right > window.innerWidth) {
            failures.push('Finish wordmark clipped outside viewport: ' + Math.round(wr.left) + '..' + Math.round(wr.right));
          }
          if (dr.top < mr.bottom - 2) {
            failures.push('Time dial (' + Math.round(dr.top) + ') overlaps finish wordmark (' + Math.round(mr.bottom) + ')');
          }
          if (tr && !(tr.right <= mr.left || mr.right <= tr.left || tr.bottom <= mr.top || mr.bottom <= tr.top)) {
            failures.push('Concept render tag overlaps finish wordmark');
          }
          if (leftCol && window.innerWidth >= 1024) {
            const lr = leftCol.getBoundingClientRect();
            if (wr.left < lr.right - 2) {
              failures.push('Finish wordmark (' + Math.round(wr.left) + ') overlaps left column (' + Math.round(lr.right) + ')');
            }
          }
        }

        // Verify Plan My Flat: 3-step stepper navigation, 16 home x need combos, 4 distinct SVGs >= 11px labels, Finish level cards + <details>
        const homeIds = ['home-1bhk', 'home-2bhk', 'home-3bhk', 'home-villa'];
        const needIds = ['need-storage', 'need-wfh', 'need-pooja', 'need-entertaining'];
        const bulletSets = new Set();
        const planSignatures = new Set();
        let minLabelPx = Infinity;

        const stepNavBtns = Array.from(document.querySelectorAll('[data-planner-step-btn]'));
        const nextStepBtn = document.querySelector('[data-planner-next]');
        const backStepBtn = document.querySelector('[data-planner-back]');
        const plannerSection = document.getElementById('plan-my-flat');

        if (stepNavBtns.length !== 3 || stepNavBtns[0].getAttribute('aria-current') !== 'step') {
          failures.push('Planner stepper missing 3 tabs or initial aria-current="step"');
        }
        // Check default right-hand result before interaction
        const initialTitle = document.querySelector('[data-planner-result]')?.textContent || '';
        const initialWa = document.querySelector('[data-planner-whatsapp]')?.getAttribute('href') || '';
        if (!initialTitle.includes('Starting point for your 2BHK') || !initialWa.includes('finish%20level')) {
          failures.push('Planner default result/WhatsApp mismatch: ' + initialTitle + ' | ' + initialWa);
        }

        // Step 1 -> Step 2 (focus moves to heading)
        for (const hid of homeIds) {
          const hEl = document.getElementById(hid);
          hEl.checked = true;
          hEl.dispatchEvent(new Event('change', { bubbles: true }));
          const svg = document.querySelector('[data-plan-svg]');
          const wallSig = Array.from(svg?.querySelectorAll('.plan-wall') || [])
            .map((p) => p.getAttribute('d'))
            .join('|');
          planSignatures.add(wallSig);

          const ctmA = svg?.getScreenCTM()?.a || 1;
          svg?.querySelectorAll('.plan-label').forEach((lbl) => {
            const fs = parseFloat(lbl.getAttribute('font-size') || '12');
            minLabelPx = Math.min(minLabelPx, fs * ctmA);
          });

          nextStepBtn?.click();
          if (document.activeElement?.getAttribute('data-step-heading') === null) {
            failures.push('Clicking Next did not move focus to Step 2 heading');
          }
          for (const nid of needIds) {
            const nEl = document.getElementById(nid);
            nEl.checked = true;
            nEl.dispatchEvent(new Event('change', { bubbles: true }));
            const tips = Array.from(document.querySelectorAll('.planner-output__list li'))
              .map((li) => li.textContent?.trim())
              .join(' || ');
            bulletSets.add(tips);
          }
          backStepBtn?.click();
        }
        if (bulletSets.size !== 16) {
          failures.push('Expected 16 unique bullet combinations, got ' + bulletSets.size);
        }
        if (planSignatures.size !== 4) {
          failures.push('Expected 4 distinct floor plan layouts, got ' + planSignatures.size);
        }
        if (minLabelPx < 11) {
          failures.push('Floor plan SVG label rendered below 11px: ' + minLabelPx.toFixed(2));
        }

        // Test Step 3 Finish level cards, <details> preservation & growth <= 20svh, and Back/Next selection persistence
        const villa = document.getElementById('home-villa');
        const wfh = document.getElementById('need-wfh');
        const luxe = document.getElementById('level-luxe');
        villa.checked = true;
        villa.dispatchEvent(new Event('change', { bubbles: true }));
        nextStepBtn?.click();
        wfh.checked = true;
        wfh.dispatchEvent(new Event('change', { bubbles: true }));
        nextStepBtn?.click();

        if (stepNavBtns[2].getAttribute('aria-current') !== 'step') {
          failures.push('Step 3 not marked aria-current="step" after Next');
        }
        const beforeDetailsHeight = plannerSection?.getBoundingClientRect().height || 0;
        const firstDetails = document.querySelector('.tier-inclusions');
        const firstSummary = firstDetails?.querySelector('summary');
        const beforeLevel = document.querySelector('input[name="finishLevel"]:checked')?.value;
        firstSummary?.click();
        const afterLevel = document.querySelector('input[name="finishLevel"]:checked')?.value;
        if (beforeLevel !== afterLevel) {
          failures.push('Opening What is included changed finish level selection');
        }
        const growSvh = ((plannerSection?.getBoundingClientRect().height || 0) - beforeDetailsHeight) / window.innerHeight * 100;
        if (growSvh > 20.1) {
          failures.push('Opening details grew section by > 20svh: ' + growSvh.toFixed(1));
        }
        firstSummary?.click();
        const restoredHeight = plannerSection?.getBoundingClientRect().height || 0;
        if (Math.abs(restoredHeight - beforeDetailsHeight) > 2) {
          failures.push('Closing details did not restore planner height: ' + restoredHeight + ' vs ' + beforeDetailsHeight);
        }

        luxe.checked = true;
        luxe.dispatchEvent(new Event('change', { bubbles: true }));
        // Verify Back + Next preserves selections
        backStepBtn?.click();
        nextStepBtn?.click();

        const resultText = document.querySelector('[data-planner-result]')?.textContent || '';
        const summaryText = document.querySelector('.planner-output__summary')?.textContent?.trim() || '';
        const plannerHref = document.querySelector('[data-planner-whatsapp]')?.getAttribute('href') || '';
        const selectedCard = document.querySelector('[data-tier-card][data-selected="true"]')?.getAttribute('data-tier-card');

        if (!resultText.includes('Starting point for your Villa')) {
          failures.push('Planner title did not update for Villa');
        }
        if (
          !plannerHref.includes('Villa') ||
          !plannerHref.includes('Work%20from%20home') ||
          !plannerHref.includes('Luxe') ||
          !plannerHref.includes('finish%20level') ||
          plannerHref.includes('Budget') ||
          plannerHref.includes('tier')
        ) {
          failures.push('Planner WhatsApp href mismatch: ' + plannerHref);
        }
        if (plannerHref.includes('multi-level%20villa')) {
          failures.push('Planner WhatsApp href should stay short without home summary');
        }
        if (!summaryText.toLowerCase().includes('villa') || selectedCard !== 'Luxe') {
          failures.push('Missing planner summary/finish-level selection');
        }
        // Reset stepper cleanly back to Step 1
        stepNavBtns[0]?.click();

        // Verify Finish Switcher arrow key navigation across all 4 swatches
        const swatches = Array.from(document.querySelectorAll('[data-finish-swatches] button'));
        if (swatches.length !== 4) {
          failures.push('Expected 4 finish swatches, got ' + swatches.length);
        }
        swatches[0].click();
        swatches[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
        if (swatches[1].getAttribute('aria-pressed') !== 'true') {
          failures.push('ArrowRight did not activate next finish swatch');
        }

        // Contrast check is evaluated asynchronously below after CSS transitions settle
        document.documentElement.setAttribute('data-theme', 'light');
        swatches[0].click();

        // Scroll to trust strip and finishes to trigger lazy loading & count-up
        document.querySelector('[data-trust-strip]')?.scrollIntoView({ behavior: 'instant' });
        document.querySelector('#finish-switcher')?.scrollIntoView({ behavior: 'instant' });

        return {
          vw: window.innerWidth,
          sw: document.documentElement.scrollWidth,
          anchorCount: anchors.length,
          buttonCount: buttons.length,
          swatchCount: swatches.length,
          discCount: document.querySelectorAll('.material-disc').length,
          failures
        };
      })()`,
      returnByValue: true,
    });

    // Verify settled contrast across all 4 palettes after 480-520ms CSS transitions complete
    const contrastRes = await send('Runtime.evaluate', {
      awaitPromise: true,
      expression: `(async () => {
        const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
        const parseRgb = (s) => s.match(/\\d+/g).slice(0, 3).map(Number);
        const relLum = ([r, g, b]) => {
          const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
          return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
        };
        const contrastRatio = (a, b) => {
          const la = relLum(a), lb = relLum(b);
          return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
        };
        const contrastFailures = [];
        const swatches = Array.from(document.querySelectorAll('[data-finish-swatches] button'));
        document.documentElement.setAttribute('data-theme', 'light');
        for (const sw of swatches) {
          sw.click();
          await sleep(600);
          const btnStyle = getComputedStyle(document.querySelector('#plan-my-flat .btn--primary'));
          const trustStyle = getComputedStyle(document.querySelector('[data-trust-strip]'));
          const linkStyle = getComputedStyle(document.querySelector('.trust-item__link'));
          const sectionStyle = getComputedStyle(document.querySelector('[data-finish-section]'));
          if (btnStyle.backgroundColor !== 'rgb(138, 106, 63)') {
            contrastFailures.push({ id: sw.getAttribute('data-finish-id'), expectedBronze: 'rgb(138, 106, 63)', got: btnStyle.backgroundColor });
          }
          const btnContrast = contrastRatio(parseRgb(btnStyle.color), parseRgb(btnStyle.backgroundColor));
          const linkContrast = contrastRatio(parseRgb(linkStyle.color), parseRgb(trustStyle.backgroundColor));
          const secContrast = contrastRatio(parseRgb(sectionStyle.color), parseRgb(sectionStyle.backgroundColor));
          if (btnContrast < 4.5 || linkContrast < 4.5 || secContrast < 4.5) {
            contrastFailures.push({ id: sw.getAttribute('data-finish-id'), btnContrast, linkContrast, secContrast });
          }
        }
        swatches[0].click();
        await sleep(600);
        return contrastFailures;
      })()`,
      returnByValue: true,
    });
    if (!auditRes?.result?.result?.value) {
      throw new Error(`auditRes unexpected at ${w}x${h}: ${JSON.stringify(auditRes)}`);
    }
    auditRes.result.result.value.contrastFailures = contrastRes?.result?.result?.value ?? [{ error: contrastRes }];

    await delay(1100);

        const postScroll = await send('Runtime.evaluate', {
      awaitPromise: true,
      expression: `(async () => {
        const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
        const trustValues = Array.from(document.querySelectorAll('[data-count-target]')).map((el) => el.textContent?.trim());
        const activeLayer = document.querySelector('.finish-layer[data-active="true"]');
        const discImgs = Array.from(document.querySelectorAll('.material-disc img')).filter((i) => getComputedStyle(i.closest('.disc-parallax')).display !== 'none');

        const procFailures = [];
        const procSec = document.querySelector('#process');
        const stickyEl = procSec?.querySelector('.process-sticky');
        const procImgs = Array.from(document.querySelectorAll('[data-timelapse-layer]'));
        const weeksSeen = [];
        const stagesSeen = [];
        if (procSec && stickyEl) {
          const rectTop = procSec.getBoundingClientRect().top + window.scrollY;
          const maxTravel = Math.max(1, procSec.offsetHeight - stickyEl.offsetHeight);
          for (const frac of [0, 0.36, 0.62, 1]) {
            window.scrollTo({ top: Math.round(rectTop + maxTravel * frac), behavior: 'instant' });
            await sleep(220);
            const wk = document.querySelector('[data-timelapse-week]')?.textContent?.trim();
            const st = document.querySelector('[data-timelapse-stage-label]')?.textContent?.trim();
            weeksSeen.push(wk);
            stagesSeen.push(st);
            if (frac === 0.62) {
              const dot = document.querySelector('.timelapse-dot[data-stage-visible="true"]');
              if (!dot) {
                procFailures.push('No visible callout dot at carpentry stage');
              } else {
                dot.click();
                if (dot.getAttribute('aria-expanded') !== 'true') procFailures.push('Dot click did not expand');
                document.body.click();
                if (dot.getAttribute('aria-expanded') !== 'false') procFailures.push('Outside click did not close dot');
                dot.focus();
                if (dot.getAttribute('aria-expanded') !== 'true') procFailures.push('Dot focus did not expand');
                dot.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
                if (dot.getAttribute('aria-expanded') !== 'false') procFailures.push('Escape key did not close dot');
              }
            }
          }
          if (weeksSeen[0] !== '1' || weeksSeen[weeksSeen.length - 1] !== '16') {
            procFailures.push('Week counter did not span 1..16: ' + JSON.stringify(weeksSeen));
          }
          if (new Set(stagesSeen).size < 4) {
            procFailures.push('Process timelapse did not hit all 4 stages: ' + JSON.stringify(stagesSeen));
          }

          // Check inactive descriptions accessible to screen readers & focus expansion & step click & Skip to finished
          window.scrollTo({ top: Math.round(rectTop), behavior: 'instant' });
          await sleep(160);
          const active0 = procSec.querySelector('[data-process-card][aria-current="step"]');
          if (!active0 || active0.getAttribute('data-step-index') !== '0') {
            procFailures.push('Initial aria-current="step" not on step 0');
          }
          const step4Btn = procSec.querySelector('[data-process-step-btn="3"]');
          const step4Detail = step4Btn?.closest('.process-card')?.querySelector('.process-card__detail');
          if (!step4Btn || !step4Detail) {
            procFailures.push('Missing step 4 button or detail');
          } else {
            const detStyle = getComputedStyle(step4Detail);
            if (detStyle.display === 'none' || detStyle.visibility === 'hidden') {
              procFailures.push('Inactive step description hidden from screen readers');
            }
            step4Btn.focus();
            if (step4Btn.getAttribute('aria-expanded') !== 'true') {
              procFailures.push('Focusing inactive step row did not expand aria-expanded');
            }
            step4Btn.click();
            await sleep(750);
            const curActive = procSec.querySelector('[data-process-card][aria-current="step"]')?.getAttribute('data-step-index');
            if (curActive !== '3') {
              procFailures.push('Clicking step 4 did not scroll to step 4 (got ' + curActive + ')');
            }
          }
          const skipBtn = procSec.querySelector('[data-process-skip]');
          if (!skipBtn) {
            procFailures.push('Missing Skip to finished link');
          } else {
            skipBtn.click();
            await sleep(950);
            const endWk = document.querySelector('[data-timelapse-week]')?.textContent?.trim();
            const focusedStep = document.activeElement?.getAttribute('data-process-step-btn');
            if (endWk !== '16' || focusedStep !== '5') {
              procFailures.push('Skip to finished did not reach Week 16 + focus step 6 (wk=' + endWk + ', focus=' + focusedStep + ')');
            }
          }

          // Test Process Prev/Next buttons and ruler milestone jump buttons
          const prevProcBtn = procSec.querySelector('[data-process-prev]');
          const nextProcBtn = procSec.querySelector('[data-process-next]');
          const tickW4Btn = procSec.querySelector('[data-ruler-step="1"]');
          if (!prevProcBtn || !nextProcBtn || !tickW4Btn) {
            procFailures.push('Missing process prev/next or ruler milestone controls');
          } else {
            prevProcBtn.click();
            await sleep(950);
            const afterPrevStep = Number(
              procSec.querySelector('[data-process-card][aria-current="step"]')?.getAttribute('data-step-index'),
            );
            if (afterPrevStep > 4) {
              procFailures.push('Process prev button did not move backward from step 5 (got ' + afterPrevStep + ')');
            }
            nextProcBtn.click();
            await sleep(950);
            tickW4Btn.click();
            await sleep(950);
            const afterTickStep = procSec.querySelector('[data-process-card][aria-current="step"]')?.getAttribute('data-step-index');
            if (afterTickStep !== '1') {
              procFailures.push('Ruler W4 jump did not land on step 1 (got ' + afterTickStep + ')');
            }
          }

          // Confirm all live WhatsApp and tel links use the official number
          const phoneBad = Array.from(document.querySelectorAll('[data-whatsapp-cta], [data-call-cta]')).some((el) => {
            const href = el.getAttribute('href') || '';
            return href.includes('910000000000') || !href.includes('919820093746');
          });
          if (phoneBad) {
            procFailures.push('Found non-official phone href');
          }
        }

        // Test interactive Contact showcase (scope buttons, name input, preview & WhatsApp href sync, copy button)
        const residentialBtn = document.querySelector('[data-contact-scope="Residential"]');
        const commercialBtn = document.querySelector('[data-contact-scope="Commercial"]');
        const nameInput = document.querySelector('[data-contact-name]');
        const contactWa = document.querySelector('[data-contact-whatsapp]');
        const copyBtn = document.querySelector('[data-contact-copy]');
        if (residentialBtn && commercialBtn && nameInput && contactWa && copyBtn) {
          commercialBtn.click();
          if (commercialBtn.getAttribute('aria-pressed') !== 'true') {
            procFailures.push('Commercial scope button did not activate');
          }
          nameInput.value = 'Meera';
          nameInput.dispatchEvent(new Event('input', { bubbles: true }));
          const href = contactWa.getAttribute('href') || '';
          if (!href.includes('Meera') || !href.includes('Commercial')) {
            procFailures.push('Contact WhatsApp href did not update with scope & name: ' + href);
          }
          residentialBtn.click();
          if (residentialBtn.getAttribute('aria-pressed') !== 'true') {
            procFailures.push('Residential scope button did not reactivate');
          }
          copyBtn.click();
          await sleep(100);
          if (copyBtn.getAttribute('data-copied') !== 'true') {
            procFailures.push('Copy number button did not update copied state');
          }
        } else {
          procFailures.push('Missing interactive contact controls');
        }

        return {
          trustValues,
          finishImgOk: activeLayer ? (activeLayer.complete && activeLayer.naturalWidth > 0) : false,
          discImgsOk: discImgs.every((i) => i.complete && i.naturalWidth > 0),
          visibleDiscs: discImgs.length,
          procImgsOk: procImgs.every((i) => i.complete && i.naturalWidth > 0),
          weeksSeen,
          stagesSeen,
          procFailures
        };
      })()`,
      returnByValue: true,
    });

    const netFailures = events.filter(
      (e) => e.method === 'Network.responseReceived' && e.params?.response?.status >= 400,
    );
    const consoleErrors = events.filter(
      (e) =>
        e.method === 'Runtime.exceptionThrown' ||
        (e.method === 'Log.entryAdded' && e.params?.entry?.level === 'error'),
    );

    const data = auditRes.result.result.value;
    const post = postScroll.result.result.value;
    console.log(`${w}x${h}:`, { ...data, ...post, netFailures: netFailures.length, consoleErrors: consoleErrors.length });

    if (
      data.sw > data.vw ||
      data.failures.length > 0 ||
      data.contrastFailures.length > 0 ||
      !post.finishImgOk ||
      !post.discImgsOk ||
      !post.procImgsOk ||
      (post.procFailures && post.procFailures.length > 0) ||
      netFailures.length > 0 ||
      consoleErrors.length > 0
    ) {
      throw new Error(`Verification failed at ${w}x${h}: ${JSON.stringify({ data, post, netFailures, consoleErrors })}`);
    }
  }

  ws.close();
} finally {
  edge.kill();
  preview.kill();
}
