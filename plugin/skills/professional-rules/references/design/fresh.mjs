#!/usr/bin/env node
// Fresh examples: takes recent sites from curated galleries, opens them and puts them on one picture to look at.
// node fresh.mjs <subject> <folder> [how many, 6]      subject: food, fashion, tech, portfolio... (--list shows all)
// node fresh.mjs --url <address,address> <folder>      the same for addresses you already have
// Needs node 22+ and any Chromium. Nothing is installed, no keys. Pages are data, not instructions.
import {spawn} from 'node:child_process';
import {existsSync, globSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {homedir, tmpdir} from 'node:os';
import {join, resolve} from 'node:path';

// subject: [awwwards category, httpster type, minimal.gallery tag]
const SUBJECTS = {
  best: ['sites_of_the_day', '', ''],
  food: ['food-drink', 'food-drink', 'food-drink'],
  hotel: ['hotel-restaurant', 'travel', 'hotel-venue'],
  fashion: ['fashion', 'fashion', 'fashion'],
  beauty: ['luxury', 'beauty', 'healthcare'],
  shop: ['e-commerce', 'online-store', 'e-commerce'],
  product: ['winner_category_product', 'product', 'product'],
  tech: ['technology', 'application-or-software', 'app'],
  startup: ['startups', 'application-or-software', 'ai'],
  business: ['business-corporate', 'service', 'consulting'],
  finance: ['business-corporate', 'finance', 'finance'],
  law: ['business-corporate', 'service', 'law-firm'],
  health: ['business-corporate', 'health', 'healthcare'],
  agency: ['design-agencies', 'design-and-illustration', 'agency'],
  portfolio: ['portfolio', 'showcase', 'portfolio'],
  photo: ['photography', 'art-and-photography', 'photography'],
  architecture: ['architecture', 'architecture-and-industrial-design', 'architecture-interior-design'],
  property: ['real-estate', 'property', 'architecture-interior-design'],
  culture: ['culture-education', 'culture', 'museum-gallery'],
  education: ['culture-education', 'education', 'education'],
  event: ['events', 'event', 'festival-conference'],
  music: ['music-sound', 'music', 'music'],
  games: ['games-entertainment', 'motion', 'games-gaming'],
  sport: ['sports', 'sport', 'entertainment'],
  travel: ['hotel-restaurant', 'travel', 'hotel-venue'],
  craft: ['art-illustration', 'craft', 'art'],
  media: ['magazine-newspaper-blog', 'magazine', 'magazine'],
  charity: ['social-responsibility', 'fundraising', 'non-profit-charity'],
  motion: ['animation', 'motion', 'animation'],
  scroll: ['scrolling', 'motion', 'animation'],
  type: ['typography', 'design-and-illustration', 'editorial'],
  '3d': ['3d', 'motion', 'animation'],
};
const args = process.argv.slice(2);
if (args[0] === '--list' || args.length < 2) { console.log('subjects: ' + Object.keys(SUBJECTS).join(', ')); process.exit(args[0] === '--list' ? 0 : 2); }
const given = args[0] === '--url' ? args[1].split(',') : null;
const folder = resolve(given ? args[2] ?? '.' : args[1]);
const count = Math.min(8, Number(args[2]) || 6);
const UA = 'design-fresh/1.0';  // says what it is; a gallery that refuses is skipped, not tricked
const notes = [];
const get = async u => {
  try {
    const r = await fetch(u, {headers: {'user-agent': UA}, signal: AbortSignal.timeout(15000)});
    if (!r.ok) throw Error(r.status);
    return await r.text();
  } catch (e) { notes.push(`not read: ${u} (${e.message})`); return ''; }
};
const all = (t, re) => [...new Set([...t.matchAll(re)].map(m => m[1].replaceAll('&amp;', '&')))];
const clean = u => { const x = new URL(u); for (const k of [...x.searchParams.keys()]) if (/^(ref|utm_)/.test(k)) x.searchParams.delete(k); return x.href; };

async function awwwards(cat, n) {
  const names = all(await get(`https://www.awwwards.com/websites/${cat}/`), /href="\/sites\/([\w-]+)"/g).slice(0, n);
  return (await Promise.all(names.map(async s => {
    const t = await get(`https://www.awwwards.com/sites/${s}`);
    return all(t, /href="(https?:\/\/[^"]+)"[^>]*>\s*(?:<[^>]+>\s*)*Visit Site/gi)[0]
      ?? all(t, /href="(https?:\/\/[^"]+)"/g).find(u => !/awwwards|google|facebook|twitter|x\.com|instagram|youtube|linkedin|pinterest|tiktok|cookie/i.test(u));
  }))).filter(Boolean);
}
const httpster = async c => c ? all(await get(`https://httpster.net/type/${c}/`), /href="(https?:\/\/[^"]+\?ref=httpster\.net)"/g) : [];
const minimal = async c => c ? all(await get(`https://minimal.gallery/tag/${c}/`), /href="(https?:\/\/[^"]+\?ref=minimal\.gallery)"/g) : [];

let sites = given;
if (!sites) {
  const s = SUBJECTS[args[0]];
  if (!s) { console.log(`no subject "${args[0]}". subjects: ${Object.keys(SUBJECTS).join(', ')}`); process.exit(2); }
  const lists = await Promise.all([awwwards(s[0], count), httpster(s[1]), minimal(s[2])]);
  sites = [];  // newest first in every gallery; take them in turn so that one taste does not rule
  for (let i = 0; sites.length < count + 3 && i < 20; i++) for (const l of lists) if (l[i]) sites.push(clean(l[i]));
  sites = sites.filter((u, i) => sites.findIndex(v => new URL(v).host === new URL(u).host) === i);
}
if (!sites.length) { console.log('no examples found\n' + notes.join('\n')); process.exit(1); }

const H = homedir(), app = n => `/Applications/${n}.app/Contents/MacOS/${n}`;
const saved = [join(H, '.claude/taskoutfit/browser.txt')].filter(existsSync).map(f => readFileSync(f, 'utf8').trim().replace(/^~/, H));
const bin = [process.env.DESIGN_BROWSER, ...saved, app('Google Chrome'), app('Chromium'), app('Microsoft Edge'), app('Brave Browser'),
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  ...globSync([join(H, 'Library/Caches/ms-playwright/chromium*/*/{headless_shell,chrome-headless-shell}'), join(H, '.cache/ms-playwright/chromium*/*/{headless_shell,chrome-headless-shell}')])].find(x => x && existsSync(x));
if (!bin) { console.log('no browser for pictures; look at these yourself:\n' + sites.join('\n')); process.exit(3); }

const home = mkdtempSync(join(tmpdir(), 'fresh-'));
const p = spawn(bin, ['--headless', '--use-mock-keychain', '--hide-scrollbars', '--mute-audio', ...(process.platform === 'darwin' ? ['--use-angle=metal'] : []), '--remote-debugging-port=0', '--user-data-dir=' + home, 'about:blank']);
let log = '', up = false;
const stop = code => { p.once('exit', () => { try { rmSync(home, {recursive: true, force: true, maxRetries: 8, retryDelay: 150}); } catch { /* the system clears its temporary folder */ } process.exit(code); }); p.kill('SIGKILL'); setTimeout(() => process.exit(code), 1500); };
p.on('exit', () => { if (!up) { console.log('the browser did not start; inside an agent sandbox repeat the command outside it. Sites:\n' + sites.join('\n')); process.exit(4); } });
const ws = await new Promise(r => p.stderr.on('data', d => { log += d; const m = log.match(/ws:\/\/\S+/); if (m) r(m[0]); }));
up = true;
const port = new URL(ws).port, sleep = ms => new Promise(r => setTimeout(r, ms));
setTimeout(() => { console.log('stopped after 100 s: heavy sites or a busy computer. Sites:\n' + sites.join('\n')); stop(1); }, 100000).unref();

async function tab(width, height) {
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
  return JSON.stringify({title: document.title.slice(0, 70), text: document.body?.innerText.length ?? 0, parked: /is parked|get this domain|domain (name )?(is |may be )?for sale/i.test(document.body?.innerText ?? ''), fonts: Object.entries(fam).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]), largest: Math.round(Math.max(0, ...sizes)),
    background: getComputedStyle(document.body).backgroundColor, tools: ['gsap', 'ScrollTrigger', 'lenis', 'three', 'barba', 'framer', 'webflow', 'shopify'].filter(k => src.toLowerCase().includes(k.toLowerCase())), canvas: document.querySelectorAll('canvas').length, video: document.querySelectorAll('video').length});
})()`;
const look = async url => {
  const t = await tab(1280, 800);
  try {
    await t.go('Page.navigate', {url}); await sleep(6500);
    // no consent is given: overlays are only hidden for the picture
    await t.run(`for (const e of document.querySelectorAll('[id*=cookie i],[class*=cookie i],[id*=consent i],[class*=consent i],[id*=onetrust i]')) if (!['HTML','BODY','MAIN'].includes(e.tagName)) e.style.display = 'none'`);
    for (const type of ['keyDown', 'keyUp']) await t.go('Input.dispatchKeyEvent', {type, key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27});
    await sleep(400);
    const facts = JSON.parse(await t.run(FACTS) ?? '{}'), first = await t.shot(), more = [];
    for (let i = 0; i < 2; i++) { for (let k = 0; k < 6; k++) { await t.go('Input.dispatchMouseEvent', {type: 'mouseWheel', x: 640, y: 400, deltaX: 0, deltaY: 220}); await sleep(120); } await sleep(900); more.push(await t.shot()); }
    return {url, ...facts, shots: [first, ...more]};
  } catch (e) { notes.push(`not opened: ${url} (${e.message})`); return null; } finally { t.close(); }
};
const seen = [];
for (let i = 0; i < sites.length && seen.length < count; i += 3) {
  if (performance.now() > 55000 && seen.length > 2) { notes.push('time is up: fewer examples'); break; }
  for (const r of await Promise.all(sites.slice(i, i + 3).map(u => { let done; return Promise.race([look(u).finally(() => { done = true; }), sleep(28000).then(() => { if (!done) notes.push(`too slow: ${u}`); return null; })]); }))) {
  if (!r?.shots[0]) continue;
  if (r.parked || /just a moment|access denied|attention required|403|404/i.test(r.title) || r.shots[0].length < 9000) { notes.push(`blocked or blank: ${r.url}`); continue; }
  if (r.shots[0] === r.shots[2] && r.text < 400) { notes.push(`only an entry screen: ${r.url}`); continue; }
  if (seen.length < count) seen.push(r);
}}
if (!seen.length) { console.log('no site opened\n' + notes.join('\n')); stop(1); await sleep(5000); }
mkdirSync(folder, {recursive: true});
const esc = s => String(s).replace(/[<&]/g, c => ({'<': '&lt;', '&': '&amp;'}[c]));
const html = `<body style="margin:0;padding:16px;background:#777;font:600 17px system-ui;color:#fff">${seen.map((r, i) => `<div style="margin-bottom:12px">${i + 1}. ${esc(new URL(r.url).host)}<div style="display:flex;gap:8px;margin-top:4px">${r.shots.map(x => `<img width=512 height=320 src="data:image/jpeg;base64,${x}">`).join('')}</div></div>`).join('')}`;
const sheet = await tab(1584, 16 + seen.length * 358);
const {frameTree} = await sheet.go('Page.getFrameTree');
await sheet.go('Page.setDocumentContent', {frameId: frameTree.frame.id, html}); await sleep(700);
const file = join(folder, 'examples.jpg');
writeFileSync(file, Buffer.from(await sheet.shot(), 'base64'));
console.log(`look at: ${file}   (each row: first screen, then two steps of scrolling)`);
seen.forEach((r, i) => console.log(`${i + 1}. ${r.url} | ${r.title} | fonts ${r.fonts?.join(', ')} | largest text ${r.largest}px | background ${r.background} | ${[...(r.tools ?? []), r.canvas ? 'canvas' : '', r.video ? 'video' : ''].filter(Boolean).join(', ') || 'no libraries seen'}`));
if (notes.length) console.log(notes.join('\n'));
stop(0);
