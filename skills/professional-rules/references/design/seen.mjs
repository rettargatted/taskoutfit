#!/usr/bin/env node
// What a visitor really sees. No model is used here; look at the picture it makes.
// node seen.mjs page <page> <folder> [--main "text of the main button"]   phone and desktop, screen by screen: main action in sight, cut text, small targets, errors, answer to the pointer
// node seen.mjs slides <page> <folder>                 every slide of an HTML deck on one picture; text outside, smallest type, words
// node seen.mjs pictures <folder> <file...>            ready pictures: at full size, as in a list, tiny, blurred. Several: also side by side
// node seen.mjs covers "<words people search for>" <folder> [ours.png]     most watched covers of the same subject; with ours among them without names. Needs yt-dlp
import {execFileSync} from 'node:child_process';
import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {extname, join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

const args = process.argv.slice(2), flag = n => { const i = args.indexOf(n); return i < 0 ? '' : args.splice(i, 2)[1] ?? ''; };
const main = flag('--main'), [what, a, b, ...rest] = args;
if (!['page', 'slides', 'pictures', 'covers'].includes(what) || !a || !b) { console.log(readFileSync(new URL(import.meta.url), 'utf8').split('\n').slice(1, 6).join('\n').replaceAll('// ', '')); process.exit(2); }
const folder = resolve(what === 'pictures' ? a : b), file = n => join(folder, n);
const address = p => /^https?:/.test(p) ? p : pathToFileURL(resolve(p)).href;
for (const f of what === 'pictures' ? [b, ...rest] : what === 'covers' ? rest : /^https?:/.test(a) ? [] : [a]) if (!existsSync(resolve(f))) { console.log('no such file: ' + f); process.exit(2); }
mkdirSync(folder, {recursive: true});

let found = [];
if (what === 'covers') {
  let list = [];
  try { list = JSON.parse(execFileSync('yt-dlp', ['--flat-playlist', '-J', '--no-warnings', 'ytsearch40:' + a], {encoding: 'utf8', maxBuffer: 5e7, timeout: 90000})).entries; } catch (e) { console.log('covers not read (inside an agent sandbox repeat outside it): ' + String(e.stderr || e.message).slice(0, 200)); process.exit(1); }
  const per = {};
  list = list.filter(v => v?.view_count && (v.duration ?? 999) > 75).sort((x, y) => y.view_count - x.view_count).filter(v => (per[v.channel] = (per[v.channel] ?? 0) + 1) <= 2).slice(0, rest[0] ? 8 : 9);
  found = (await Promise.all(list.map(async v => { try { const r = await fetch(`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`, {signal: AbortSignal.timeout(15000)}); return r.ok && {...v, src: 'data:image/jpeg;base64,' + Buffer.from(await r.arrayBuffer()).toString('base64')}; } catch { return false; } }))).filter(Boolean);
  if (found.length < 3) { console.log('fewer than three covers found: try other words'); process.exit(1); }
}

const {sleep, stop, tab} = await import('./browser.mjs');
const esc = s => String(s).replace(/[<&]/g, c => ({'<': '&lt;', '&': '&amp;'}[c]));
async function picture(name, width, height, html) {
  const t = await tab(width, height), {frameTree} = await t.go('Page.getFrameTree');
  await t.go('Page.setDocumentContent', {frameId: frameTree.frame.id, html: `<meta charset=utf-8><style>body{margin:0;padding:16px;background:#777;color:#fff;font:600 15px system-ui}img{display:block}.r{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-start}.b{outline:5px solid #e11}</style>` + html});
  await t.run('Promise.all([...document.images].map(i => i.decode().catch(() => {})))'); await sleep(300);
  writeFileSync(file(name), Buffer.from(await t.shot(), 'base64')); t.close(); return file(name);
}
const jpg = x => 'data:image/jpeg;base64,' + x;
const SPY = `window.__err = []; addEventListener('error', e => __err.push(String(e.message || 'not loaded: ' + (e.target?.src || e.target?.href)).slice(0, 140)), true); addEventListener('unhandledrejection', e => __err.push(String(e.reason).slice(0, 140)));`;
async function visit(url, width, height, phone) {
  const t = await tab(width, height);
  if (phone) { await t.go('Emulation.setDeviceMetricsOverride', {width, height, deviceScaleFactor: 1, mobile: true}); await t.go('Emulation.setTouchEmulationEnabled', {enabled: true}); }
  await t.go('Page.enable'); await t.go('Page.addScriptToEvaluateOnNewDocument', {source: SPY});
  await t.go('Page.navigate', {url}); await sleep(url.startsWith('file:') ? 2200 : 6000);
  return t;
}
const json = async (t, code) => JSON.parse(await t.run(code) ?? 'null');

// the main action: named by --main or data-main, otherwise the filled button that repeats most and stands on the first screen
const FIND = `(() => {
  const want = ${JSON.stringify(main.toLowerCase())}, text = e => (e.innerText || e.value || e.ariaLabel || '').trim().replace(/\\s+/g, ' ').toLowerCase();
  const all = [...document.querySelectorAll('a,button,input[type=submit]')].filter(e => e.getBoundingClientRect().width > 30 && text(e));
  const page = getComputedStyle(document.body).backgroundColor, filled = e => { for (const x of [e, ...e.children]) { const c = getComputedStyle(x).backgroundColor; if (!/rgba.*, 0\\)|transparent/.test(c) && c !== page) return true; } return false; };
  const key = e => { const h = e.getAttribute('href'); return h && h !== '#' ? h : text(e); }, groups = {};
  for (const e of all) { const hit = want ? text(e).includes(want) : e.hasAttribute('data-main'); const g = groups[key(e)] ??= {n: 0, score: 0, text: text(e)}; g.n++; if (filled(e) && !g.named) { g.text = text(e); g.named = true; } g.score += hit ? 100 : filled(e) ? 1 + (e.getBoundingClientRect().top < innerHeight ? 2 : 0) : 0; }
  const best = Object.entries(groups).sort((x, y) => y[1].score - x[1].score)[0]; if (!best || best[1].score < 3) return 'null';
  window.__main = () => [...document.querySelectorAll('a,button,input[type=submit]')].filter(e => key(e) === best[0] || text(e) === best[1].text);  // asked anew: a floating copy may appear later
  const t = best[0][0] === '#' && best[0].length > 1 ? document.getElementById(decodeURIComponent(best[0].slice(1))) : null; window.__goal = t; return JSON.stringify(best[1].text.slice(0, 40)); })()`;
const INSIGHT = `(() => { const ok = e => { const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; if (y < 0 || y > innerHeight || x < 0 || x > innerWidth) return false; if (!e.checkVisibility({opacityProperty: true, visibilityProperty: true})) return false; const at = document.elementFromPoint(x, y); return !!at && (e.contains(at) || at.contains(e)); };
  const g = window.__goal?.getBoundingClientRect(); return (window.__main?.() ?? []).some(ok) || !!(g && g.height && g.top < innerHeight * .75 && g.bottom > innerHeight * .15); })()`;
const FAULTS = `(() => {
  const name = e => '"' + (e.innerText || e.alt || e.className || e.tagName).toString().trim().replace(/\\s+/g, ' ').slice(0, 32) + '"', seen = e => e.checkVisibility({opacityProperty: true, visibilityProperty: true}) && e.getBoundingClientRect().width > 1;
  const held = e => { for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) if (getComputedStyle(p).overflowX !== 'visible') return true; return false; };
  const all = [...document.querySelectorAll('body *')].filter(seen), own = e => [...e.childNodes].some(n => n.nodeType === 3 && n.data.trim()), o = {};
  o.sideways = Math.max(0, document.documentElement.scrollWidth - innerWidth);
  o.out = all.filter(e => { const r = e.getBoundingClientRect(); return (own(e) || e.matches('button,input,img')) && (r.right > innerWidth + 2 || r.left < -2) && r.right > 0 && r.left < innerWidth * 1.5 && !held(e) && !e.closest('[aria-hidden=true]'); }).map(name).slice(0, 3);
  o.cut = all.filter(e => own(e) && /hidden|clip/.test(getComputedStyle(e).overflowX) && e.scrollWidth > e.clientWidth + 3 && getComputedStyle(e).position !== 'absolute' && !e.closest('[aria-hidden=true]')).map(name).slice(0, 3);
  o.small = all.filter(e => e.matches('a,button,select,input:not([type=hidden]),summary') && getComputedStyle(e).display !== 'inline').filter(e => { const r = e.getBoundingClientRect(); return (r.height < 24 || r.width < 24) && !(e.labels?.[0]?.getBoundingClientRect().height >= 24); }).map(name).slice(0, 3);
  const tiny = all.filter(e => own(e) && parseFloat(getComputedStyle(e).fontSize) < 12 && !e.closest('svg,[aria-hidden=true]')); o.tiny = tiny.length ? tiny.length + ', like ' + name(tiny[0]) : '';
  o.zoom = all.filter(e => e.matches('input:not([type=checkbox],[type=radio],[type=range],[type=submit],[type=button]),select,textarea') && parseFloat(getComputedStyle(e).fontSize) < 16).length;
  o.errors = [...new Set(window.__err ?? [])].slice(0, 3); return JSON.stringify(o); })()`;
// share of the screen that differs between pictures
async function differ(pairs) {
  const t = await tab(64, 40), r = await t.run(`(async () => { const px = async s => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const c = document.createElement('canvas'); c.width = 320; c.height = 200; const x = c.getContext('2d'); x.drawImage(i, 0, 0, 320, 200); return x.getImageData(0, 0, 320, 200).data; };
    const out = []; for (const [a, b] of ${JSON.stringify(pairs)}) { const p = await px(a), q = await px(b); let n = 0; for (let k = 0; k < p.length; k += 4) if (Math.abs(p[k] - q[k]) + Math.abs(p[k+1] - q[k+1]) + Math.abs(p[k+2] - q[k+2]) > 18) n++; out.push(n / 640); } return out; })()`);
  t.close(); return r ?? pairs.map(() => 0);
}
// Does the page itself answer the mouse, away from links and buttons?
async function pointer(t, w, h) {
  const spots = await json(t, `JSON.stringify([[.3,.4],[.7,.6],[.55,.3],[.2,.7],[.8,.35],[.5,.55]].map(([x, y]) => [x * innerWidth | 0, y * innerHeight | 0]).filter(([x, y]) => !document.elementFromPoint(x, y)?.closest('a,button,input,select,textarea,label,summary')))`) ?? [];
  if (spots.length < 2) return 0;
  const go = (x, y) => t.go('Input.dispatchMouseEvent', {type: 'mouseMoved', x, y});
  await go(...spots[0]); await sleep(900);
  const p = []; for (let i = 0; i < 2; i++) { p.push(await t.shot('png')); await sleep(700); }
  for (const s of spots.slice(1)) { await go(...s); await sleep(120); }
  await sleep(500); p.push(await t.shot('png'));
  const [still, moved] = await differ([[p[0], p[1]], [p[1], p[2]]]);
  return moved > still * 1.6 + .3 ? moved : 0;
}

if (what === 'page') {
  const url = address(a), rows = [], talk = [];
  for (const [label, w, h, phone] of [['phone', 375, 720, true], ['desktop', 1280, 800, false]]) {
    const t = await visit(url, w, h, phone), action = await json(t, FIND), long = await t.run('document.documentElement.scrollHeight'), shots = [], lost = [];
    const answers = phone ? null : [await pointer(t, w, h)];
    const steps = Math.min(40, Math.max(1, Math.ceil((long - h) / (h * .85)) + 1)), keep = phone ? 14 : 8;
    for (let i = 0; i < steps; i++) {
      await t.run(`scrollTo({top: ${Math.round(Math.min(long - h, i * h * .85))}, behavior: 'instant'})`); await sleep(i ? 750 : 300);
      const ok = !action || await t.run(INSIGHT); if (!ok) lost.push(i + 1);
      if (steps <= keep || i % Math.ceil(steps / keep) === 0 || i === steps - 1) shots.push({i: i + 1, ok, src: await t.shot()});
      if (!phone && i === Math.floor(steps / 2) && steps > 2) answers.push(await pointer(t, w, h));
    }
    const f = await json(t, FAULTS) ?? {}, bad = [];
    if (!action) bad.push('no main action found: mark it with data-main or pass --main');
    if (lost.length) bad.push(`MAIN ACTION "${action}" is out of sight on screens ${lost.reduce((s, n, i) => n === lost[i - 1] + 1 ? s.replace(/(-\d+)?$/, '-' + n) : s + (s && ', ') + n, '')} of ${steps}`);
    if (f.sideways) bad.push(`SIDEWAYS scroll by ${f.sideways}px`);
    if (f.out?.length) bad.push('outside the screen: ' + f.out.join(', '));
    if (f.cut?.length) bad.push('text cut off: ' + f.cut.join(', '));
    if (phone && f.small?.length) bad.push('smaller than 24px to press: ' + f.small.join(', '));
    if (f.tiny) bad.push('type under 12px: ' + f.tiny);
    if (phone && f.zoom) bad.push(`${f.zoom} fields with type under 16px: an iPhone zooms in on them`);
    if (f.errors?.length) bad.push('ERRORS: ' + f.errors.join(' | '));
    talk.push(`${label} ${w}x${h}, ${steps} screens${action ? `, main action "${action}"` : ''}: ${bad.length ? '\n  ' + bad.join('\n  ') : 'no faults found'}`);
    if (answers) talk.push(`answer to the pointer away from buttons: first screen ${answers[0] ? `yes (${answers[0].toFixed(1)}% of the picture)` : 'NONE'}${answers.length > 1 ? `, middle ${answers[1] ? 'yes' : 'none'}` : ''}`);
    rows.push([label, w, h, shots]); t.close();
  }
  const cell = ([label, w, h, shots], size) => `<p>${label}; red frame: the main action is not in sight</p><div class=r>${shots.map(s => `<div>${s.i}<img class="${s.ok ? '' : 'b'}" width=${size} height=${Math.round(size * h / w)} src="${jpg(s.src)}"></div>`).join('')}</div>`;
  console.log(talk.join('\n'));
  console.log(`look at: ${await picture('phone.jpg', 1680, 60 + Math.ceil(rows[0][3].length / 7) * 480, cell(rows[0], 224))}\nlook at: ${await picture('desktop.jpg', 1680, 60 + Math.ceil(rows[1][3].length / 4) * 290, cell(rows[1], 400))}`);
  stop(0);
} else if (what === 'slides') {
  const t = await visit(address(a), 1600, 900), shots = [], notes = [];
  const SLIDE = `(() => { const on = e => e.checkVisibility({opacityProperty: true, visibilityProperty: true}), list = [...document.querySelectorAll('body *')].filter(e => on(e) && [...e.childNodes].some(n => n.nodeType === 3 && n.data.trim())).map(e => { const g = document.createRange(); g.selectNodeContents(e); return [e, g.getBoundingClientRect()]; }).filter(([e, r]) => r.width && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth);
    const sizes = list.filter(([e]) => !(/\\d/.test(e.innerText) && e.innerText.trim().length < 9) && !e.closest('button')).map(([e, r]) => parseFloat(getComputedStyle(e).fontSize) * (e.offsetWidth ? e.getBoundingClientRect().width / e.offsetWidth : 1)), out = list.filter(([e, r]) => r.right > innerWidth + 2 || r.left < -2 || r.bottom > innerHeight + 2 || r.top < -2);
    return JSON.stringify({sign: location.hash + list.map(([e]) => e.innerText).join('|'), words: list.map(([e]) => [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.data).join(' ')).join(' ').split(/\\s+/).filter(Boolean).length, least: Math.round(Math.min(...sizes)), out: out.map(([e]) => e.innerText.trim().slice(0, 30)).slice(0, 2)}); })()`;
  const note = (s, n) => { if (s.out?.length) notes.push(`slide ${n}: OUTSIDE: ${s.out.join(' | ')}`); if (s.least < 20) notes.push(`slide ${n}: smallest type ${s.least}px of 900 high (reading from a screen: 20 or more; a hall: 40)`); if (s.words > 90) notes.push(`slide ${n}: ${s.words} words`); };
  const take = async () => { const s = await json(t, SLIDE) ?? {}; note(s, shots.push(await t.shot())); return [s.sign, await t.shot('png')]; };
  const key = async () => { for (const type of ['keyDown', 'keyUp']) await t.go('Input.dispatchKeyEvent', {type, key: 'ArrowRight', code: 'ArrowRight', windowsVirtualKeyCode: 39}); await sleep(1300); };
  let [sign, last] = await take();
  for (let i = 0; i < 60; i++) {  // a press may also open one more line of the same slide: then the slide is taken again in its fuller state
    await key(); const s = await json(t, SLIDE) ?? {}, now = await t.shot('png'), far = (await differ([[last, now]]))[0];
    if (s.sign === sign && far < 3) break;
    await take(); sign = s.sign; last = now;
  }
  if (shots.length === 1) { const n = await t.run(`(window.__s = [...document.querySelectorAll('.slide,[data-slide],section')].filter((e, i, l) => e.offsetHeight > innerHeight * .6 && !l.some(x => x !== e && x.contains(e)))).length`); for (let i = 1; i < Math.min(40, n); i++) { await t.run(`__s[${i}].scrollIntoView({behavior: 'instant'})`); await sleep(700); await take(); } }
  const errors = await json(t, 'JSON.stringify(window.__err ?? [])'); if (errors?.length) notes.push('ERRORS: ' + errors.slice(0, 3).join(' | '));
  console.log(`${shots.length} slide views\n${notes.join('\n') || 'nothing outside, type large enough'}\nlook at: ${await picture('slides.jpg', 1680, 40 + Math.ceil(shots.length / 3) * 336, `<div class=r>${shots.map((s, i) => `<div>${i + 1}<img width=536 src="${jpg(s)}"></div>`).join('')}</div>`)}`);
  stop(0);
} else if (what === 'pictures') {
  const type = {'.png': 'png', '.jpg': 'jpeg', '.jpeg': 'jpeg', '.webp': 'webp', '.svg': 'svg+xml', '.gif': 'gif'}, files = [b, ...rest], src = f => `data:image/${type[extname(f).toLowerCase()] ?? 'png'};base64,${readFileSync(resolve(f)).toString('base64')}`;
  const t = await tab(64, 40), list = [];
  for (const f of files) { const s = src(f), [w, h] = await json(t, `(async () => { const i = new Image(); i.src = ${JSON.stringify(s)}; await i.decode(); return JSON.stringify([i.naturalWidth, i.naturalHeight]); })()`) ?? [0, 0]; list.push({f, s, w, h}); }
  t.close();
  const box = ({s, w, h}, size, more = '', over = '') => { const k = size / Math.max(w, h); return `<div style="position:relative;width:${w * k | 0}px;height:${h * k | 0}px;overflow:hidden;${over}"><img width=${w * k | 0} height=${h * k | 0} src="${s}" style="${more}">${over === 'stamp' ? '<i style="position:absolute;right:1.5%;bottom:2.5%;background:#000c;font:600 .8em system-ui;padding:2px 6px;border-radius:4px">12:34</i>' : ''}</div>`; };
  for (const [i, x] of list.entries()) {
    if (!x.w) { console.log('not a picture: ' + x.f); continue; }
    const wide = Math.abs(x.w / x.h - 16 / 9) < .02, round = x.w === x.h;
    console.log(`${x.f}: ${x.w}x${x.h}, ${Math.round(readFileSync(resolve(x.f)).length / 1024)} KB\nlook at: ${await picture(`look-${i + 1}.jpg`, 1500, 940, `<div class=r>${box(x, 880, '', wide ? 'stamp' : '')}<div>in a list<br>${box(x, 320, '', round ? 'border-radius:50%' : wide ? 'stamp' : '')}<br>tiny<br>${box(x, 128, '', round ? 'border-radius:50%' : '')}<br>blurred: one spot must win${box(x, 320, 'filter:blur(9px) grayscale(1)')}</div></div>`)}`);
  }
  if (list.length > 1) console.log('side by side: ' + await picture('all.jpg', 1680, 60 + Math.ceil(list.length / 4) * 420, `<div class=r>${list.map((x, i) => `<div>${i + 1}${box(x, 398)}</div>`).join('')}</div>`));
  stop(0);
} else {
  const ours = rest[0] && {ours: true, src: `data:image/${/jpe?g$/i.test(rest[0]) ? 'jpeg' : 'png'};base64,${readFileSync(resolve(rest[0])).toString('base64')}`};
  const all = [...found, ...(ours ? [ours] : [])].map(x => [ours ? Math.random() : 0, x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const name = ours ? `covers-with-ours-${Date.now() % 1e6}.jpg` : 'covers.jpg';
  console.log(`look at: ${await picture(name, 1500, 40 + Math.ceil(all.length / 3) * 310, `<div class=r>${all.map((x, i) => `<div>${i + 1}<div style="width:480px;height:270px;overflow:hidden;position:relative"><img src="${x.src}" style="width:100%;height:100%;object-fit:cover"><i style="position:absolute;right:7px;bottom:7px;background:#000c;padding:2px 6px;border-radius:4px;font:600 13px system-ui">12:34</i></div></div>`).join('')}</div>`)}`);
  console.log(ours ? `for the reviewer: only the picture. For you only: ours is ${all.findIndex(x => x.ours) + 1}` : all.map((x, i) => `${i + 1}. ${Math.round(x.view_count / 1000)}K views | ${x.channel} | ${x.title}`).join('\n'));
  stop(0);
}
