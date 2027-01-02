// Shared by the scripts here: finds a Chromium, starts it with an empty profile, opens pages, takes pictures.
// Importing this file starts the browser; call stop(code) at the end.
import {spawn} from 'node:child_process';
import {existsSync, globSync, mkdtempSync, readFileSync, rmSync} from 'node:fs';
import {homedir, tmpdir} from 'node:os';
import {join} from 'node:path';
import {HOME} from './pool.mjs';

const onFail = () => globalThis.onFail?.() ?? '';
const H = homedir(), app = n => `/Applications/${n}.app/Contents/MacOS/${n}`;
const saved = [join(HOME, 'browser.txt')].filter(existsSync).map(f => readFileSync(f, 'utf8').trim().replace(/^~/, H));
const bin = [process.env.DESIGN_BROWSER, ...saved, app('Google Chrome'), app('Chromium'), app('Microsoft Edge'), app('Brave Browser'),
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  ...globSync([join(H, 'Library/Caches/ms-playwright/chromium*/*/{headless_shell,chrome-headless-shell}'), join(H, '.cache/ms-playwright/chromium*/*/{headless_shell,chrome-headless-shell}')])].find(x => x && existsSync(x));
if (!bin) { console.log('no browser for pictures. ' + onFail()); process.exit(3); }

const home = mkdtempSync(join(tmpdir(), 'fresh-'));
const p = spawn(bin, ['--headless', '--use-mock-keychain', '--hide-scrollbars', '--mute-audio', ...(process.platform === 'darwin' ? ['--use-angle=metal'] : []), '--remote-debugging-port=0', '--user-data-dir=' + home, 'about:blank']);
let log = '', up = false;
export const stop = code => { p.once('exit', () => { try { rmSync(home, {recursive: true, force: true, maxRetries: 8, retryDelay: 150}); } catch { /* the system clears its temporary folder */ } process.exit(code); }); p.kill('SIGKILL'); setTimeout(() => process.exit(code), 1500); };
p.on('exit', () => { if (!up) { console.log('the browser did not start; inside an agent sandbox repeat the command outside it. ' + onFail()); process.exit(4); } });
const ws = await new Promise(r => p.stderr.on('data', d => { log += d; const m = log.match(/ws:\/\/\S+/); if (m) r(m[0]); }));
up = true;
const port = new URL(ws).port;
export const sleep = ms => new Promise(r => setTimeout(r, ms));
setTimeout(() => { console.log('stopped after ' + (process.env.DESIGN_SECONDS ?? 110) + ' s: heavy sites or a busy computer. ' + onFail()); stop(1); }, (process.env.DESIGN_SECONDS ?? 110) * 1000).unref();


export async function tab(width, height) {
  const t = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, {method: 'PUT'})).json();
  const s = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => { s.onopen = r; });
  let id = 0; const wait = {};
  s.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { wait[m.id]?.(m.result ?? {}); delete wait[m.id]; } };
  const go = (method, params = {}) => Promise.race([new Promise(r => { wait[++id] = r; s.send(JSON.stringify({id, method, params})); }), sleep(12000).then(() => ({}))]);
  await go('Emulation.setDeviceMetricsOverride', {width, height, deviceScaleFactor: 1, mobile: false});
  await go('Browser.setDownloadBehavior', {behavior: 'deny'});
  return {go, run: async c => (await go('Runtime.evaluate', {expression: c, returnByValue: true, awaitPromise: true})).result?.value,
    shot: async (format = 'jpeg') => (await go('Page.captureScreenshot', {format, ...(format === 'jpeg' ? {quality: 72} : {})})).data,
    close: () => fetch(`http://127.0.0.1:${port}/json/close/${t.id}`).catch(() => {})};
}
const FACTS = `(() => {
  const big = [...document.querySelectorAll('h1,h2,p,a,span,div')].filter(e => e.innerText && e.offsetWidth).slice(0, 400);
  const fam = {}, sizes = []; for (const e of big) { const c = getComputedStyle(e); const f = c.fontFamily.split(',')[0].replace(/["']/g, ''); fam[f] = (fam[f] ?? 0) + 1; sizes.push(parseFloat(c.fontSize)); }
  const src = [...document.scripts].map(s => s.src).join(' ') + ' ' + Object.keys(window).join(' ');
  return JSON.stringify({title: document.title.slice(0, 70), text: document.body?.innerText.length ?? 0, gate: /legal (drinking )?age|(over|at least) (18|21)\b|old enough|age verification|date of birth/i.test((document.body?.innerText ?? '').slice(0, 3000)) && innerHeight * 1.5 > document.body.scrollHeight, parked: /is parked|get this domain|domain (name )?(is |may be )?for sale/i.test(document.body?.innerText ?? ''), fonts: Object.entries(fam).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]), largest: Math.round(Math.max(0, ...sizes)),
    background: getComputedStyle(document.body).backgroundColor, tools: ['gsap', 'ScrollTrigger', 'lenis', 'three', 'barba', 'framer', 'webflow', 'shopify'].filter(k => src.toLowerCase().includes(k.toLowerCase())), canvas: document.querySelectorAll('canvas').length, video: document.querySelectorAll('video').length});
})()`;
const STATE = `(() => { const S = () => [...document.querySelectorAll('body *')].slice(0, 1500).map(e => { const c = getComputedStyle(e); return c.transform + c.translate + c.scale + c.clipPath + c.opacity; }); const a = S(); window.__changed = () => S().filter((v, i) => v !== a[i]).length; })()`;
export const look = async url => {
  const t = await tab(1280, 800);
  try {
    await t.go('Page.navigate', {url}); await sleep(url.startsWith('file:') ? 2500 : 6000);
    for (let i = 0; i < 3 && !url.startsWith('file:') && ((await t.shot())?.length ?? 0) < 45000; i++) await sleep(2500);  // still a loading screen
    // no consent is given: overlays are only hidden for the picture
    await t.run(`for (const e of document.querySelectorAll('[id*=cookie i],[class*=cookie i],[id*=consent i],[class*=consent i],[id*=onetrust i]')) if (!['HTML','BODY','MAIN'].includes(e.tagName)) e.style.display = 'none'`);
    for (const type of ['keyDown', 'keyUp']) await t.go('Input.dispatchKeyEvent', {type, key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27});
    await sleep(400);
    const facts = JSON.parse(await t.run(FACTS) ?? '{}'), first = await t.shot(), more = [];
    await t.run(STATE); await t.go('Input.dispatchMouseEvent', {type: 'mouseMoved', x: 500, y: 300}); await sleep(350); await t.go('Input.dispatchMouseEvent', {type: 'mouseMoved', x: 820, y: 470}); await sleep(350);
    facts.pointer = await t.run('window.__changed()') ?? 0; await t.run(STATE);
    for (let i = 0; i < 2; i++) { for (let k = 0; k < 6; k++) { await t.go('Input.dispatchMouseEvent', {type: 'mouseWheel', x: 640, y: 400, deltaX: 0, deltaY: 220}); await sleep(120); } await sleep(900); more.push(await t.shot()); }
    facts.scroll = await t.run('window.__changed()') ?? 0;
    // a question about age may come after the loading screen, with its letters set apart
    facts.asks = await t.run(`scrollY < 50 && /legal(drinking)?age|areyou(over|atleast)?(18|21)|oldenough|ageverification|dateofbirth/i.test((document.body?.innerText ?? '').replace(/\\s+/g, '').slice(0, 3000))`) ?? false;
    return {url, ...facts, shots: [first, ...more]};
  } catch (e) { return {url, error: e.message}; } finally { t.close(); }
};
const esc = s => String(s).replace(/[<&]/g, c => ({'<': '&lt;', '&': '&amp;'}[c]));
// rows: [{label, shots: [base64, ...]}] -> one jpeg, a row for each page
export async function sheet(rows) {
  const t = await tab(1584, 16 + rows.length * 358), {frameTree} = await t.go('Page.getFrameTree');
  await t.go('Page.setDocumentContent', {frameId: frameTree.frame.id, html: `<body style="margin:0;padding:16px;background:#777;font:600 17px system-ui;color:#fff">${rows.map(r => `<div style="margin-bottom:12px">${esc(r.label)}<div style="display:flex;gap:8px;margin-top:4px">${r.shots.map(x => `<img width=512 height=320 src="data:image/jpeg;base64,${x}">`).join('')}</div></div>`).join('')}`});
  await sleep(700);
  return Buffer.from(await t.shot(), 'base64');
}
export const refused = r => !r?.shots?.[2] || r.parked || r.asks || (r.gate && Math.abs(r.shots[1].length - r.shots[2].length) < 1500) || /just a moment|access denied|attention required|403|404/i.test(r.title) || r.shots[0].length < 9000 || (r.shots[0] === r.shots[2] && r.text < 400);
