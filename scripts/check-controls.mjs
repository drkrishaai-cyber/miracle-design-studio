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
    [1440, 900, false],
    [390, 844, true],
  ]) {
    events.length = 0;
    await send('Runtime.evaluate', { expression: "window.scrollTo({ top: 0, behavior: 'instant' })" });
    await send('Emulation.setDeviceMetricsOverride', {
      width: w,
      height: h,
      deviceScaleFactor: 1,
      mobile,
    });
    await send('Page.reload', { ignoreCache: true });
    await delay(1100);

    // 1. Audit all <a> links and <button> elements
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

        const buttons = Array.from(document.querySelectorAll('button'));
        buttons.forEach((btn) => {
          if (btn.disabled) failures.push('Disabled button: ' + btn.textContent?.trim());
          const beforeTheme = document.documentElement.getAttribute('data-theme');
          const beforePressed = btn.getAttribute('aria-pressed');
          btn.click();
          const afterTheme = document.documentElement.getAttribute('data-theme');
          const afterPressed = btn.getAttribute('aria-pressed');
          const changed = beforeTheme !== afterTheme || beforePressed !== afterPressed || btn.hasAttribute('data-finish-id');
          if (!changed) {
            failures.push('Button click had no observable effect: ' + (btn.getAttribute('aria-label') || btn.textContent?.trim()));
          }
        });

        // Verify Plan My Flat radio changes update title, suggestions, and WhatsApp href
        const villa = document.getElementById('home-villa');
        const wfh = document.getElementById('need-wfh');
        const luxe = document.getElementById('band-luxe');
        villa.checked = true;
        villa.dispatchEvent(new Event('change', { bubbles: true }));
        wfh.checked = true;
        wfh.dispatchEvent(new Event('change', { bubbles: true }));
        luxe.checked = true;
        luxe.dispatchEvent(new Event('change', { bubbles: true }));

        const resultText = document.querySelector('[data-planner-result]')?.textContent || '';
        const plannerHref = document.querySelector('[data-planner-whatsapp]')?.getAttribute('href') || '';
        if (!resultText.includes('Starting point for your Villa')) {
          failures.push('Planner title did not update for Villa');
        }
        if (!plannerHref.includes('Villa') || !plannerHref.includes('Work%20from%20home') || !plannerHref.includes('Luxe')) {
          failures.push('Planner WhatsApp href missing selected values: ' + plannerHref);
        }

        // Verify Finish Switcher arrow key navigation + no ivory dead swatch
        const swatches = Array.from(document.querySelectorAll('[data-finish-swatches] button'));
        if (swatches.some((s) => s.getAttribute('data-finish-id') === 'ivory')) {
          failures.push('Ivory swatch should not render when hasImage is false');
        }
        swatches[0].click();
        swatches[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
        if (swatches[1].getAttribute('aria-pressed') !== 'true') {
          failures.push('ArrowRight did not activate next finish swatch');
        }

        // Scroll to trust strip and process to trigger lazy loading & count-up
        document.querySelector('[data-trust-strip]')?.scrollIntoView({ behavior: 'instant' });
        document.querySelector('#finish-switcher')?.scrollIntoView({ behavior: 'instant' });

        return {
          vw: window.innerWidth,
          sw: document.documentElement.scrollWidth,
          anchorCount: anchors.length,
          buttonCount: buttons.length,
          swatchCount: swatches.length,
          failures
        };
      })()`,
      returnByValue: true,
    });

    await delay(1100);

    const postScroll = await send('Runtime.evaluate', {
      expression: `(() => {
        const trustValues = Array.from(document.querySelectorAll('[data-count-target]')).map((el) => el.textContent?.trim());
        const activeLayer = document.querySelector('.finish-layer[data-active="true"]');
        return {
          trustValues,
          finishImgOk: activeLayer ? (activeLayer.complete && activeLayer.naturalWidth > 0) : false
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
      !post.finishImgOk ||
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
