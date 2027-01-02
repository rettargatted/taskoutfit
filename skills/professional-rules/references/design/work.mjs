#!/usr/bin/env node
// A finished page beside the strongest ones and beside earlier works. No model is used here.
// node work.mjs compare <page> <subject> <folder>                  compare.jpg: rows without names in a random order; which row is ours is printed here only
// node work.mjs check <page> <project> "<idea in 3 to 6 words>" [--save]   colours, fonts, layout and effects taken from the page itself, then compared
import {execFileSync} from 'node:child_process';
import {existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {DIR} from './pool.mjs';

const [what, page, a, b] = process.argv.slice(2), here = dirname(fileURLToPath(import.meta.url));
if (!['compare', 'check'].includes(what) || !a || (what === 'compare' && !b)) { console.log('node work.mjs compare <page> <subject> <folder> | check <page> <project> "<idea>" [--save]'); process.exit(2); }
const url = /^https?:/.test(page) ? page : pathToFileURL(resolve(page)).href;
if (url.startsWith('file:') && !existsSync(resolve(page))) { console.log('no such page: ' + page); process.exit(2); }
const kept = join(DIR, 'shots', a + '.json');
if (what === 'compare' && !existsSync(kept)) { console.log(`first: node ${join(here, 'fresh.mjs')} ${a} <folder>`); process.exit(2); }
const {look, refused, sheet, stop, tab} = await import('./browser.mjs');
const r = await look(url);
if (r.error || !r.shots?.[0]) { console.log('the page did not open: ' + r.error); stop(1); await new Promise(() => {}); }

if (what === 'compare') {
  const rows = [...JSON.parse(readFileSync(kept, 'utf8')).slice(0, 3), {...r, ours: true}].map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  mkdirSync(b, {recursive: true});
  const file = resolve(b, `compare-${Date.now() % 1e6}.jpg`);
  writeFileSync(file, await sheet(rows.map((x, i) => ({label: String(i + 1), shots: x.shots}))));
  console.log(`for the reviewer: ${file}\nfor you only, do not tell the reviewer: ours is row ${rows.findIndex(x => x.ours) + 1}; moves with the scroll: ours ${r.scroll}, others ${rows.filter(x => !x.ours).map(x => x.scroll).join(', ')}`);
  stop(0);
} else {
  const t = await tab(64, 40), {frameTree} = await t.go('Page.getFrameTree');
  await t.go('Page.setDocumentContent', {frameId: frameTree.frame.id, html: r.shots.map(x => `<img src="data:image/jpeg;base64,${x}">`).join('')});
  const seen = JSON.parse(await t.run(`(async () => {
    const im = [...document.images]; await Promise.all(im.map(i => i.decode())); const px = (i, w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.drawImage(i, 0, 0, w, h); return x.getImageData(0, 0, w, h).data; };
    const bins = {}; for (const i of im) { const d = px(i, 160, 100); for (let k = 0; k < d.length; k += 4) { const q = [d[k], d[k+1], d[k+2]], id = q.map(v => v >> 5).join(); const o = bins[id] ??= [0, 0, 0, 0]; o[0]++; q.forEach((v, j) => { o[j+1] += v; }); } }
    const pal = []; for (const [n, r, g, b] of Object.values(bins).sort((x, y) => y[0] - x[0])) { const c = [r/n, g/n, b/n]; if (n < 480 || pal.length > 4) break; if (pal.every(p => Math.hypot(...p.map((v, j) => v - c[j])) > 55)) pal.push(c); }
    const d = px(im[0], 192, 120), L = (x, y) => { const k = (y * 192 + x) * 4; return .3 * d[k] + .6 * d[k+1] + .1 * d[k+2]; }, grid = Array(96).fill(0);
    for (let y = 0; y < 119; y++) for (let x = 0; x < 191; x++) grid[(y / 15 | 0) * 12 + (x / 16 | 0)] += Math.min(60, Math.abs(L(x, y) - L(x + 1, y)) + Math.abs(L(x, y) - L(x, y + 1)));
    return JSON.stringify({palette: pal.map(c => '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join('')), layout: grid.map(v => Math.round(v / 240))}); })()`));
  const src = url.startsWith('file:') ? readFileSync(resolve(page), 'utf8') : '', has = (n, re) => re.test(src) ? [n] : [];
  const traits = {...seen, fonts: r.fonts?.slice(0, 2), idea: process.argv[5]?.startsWith('--') ? '' : process.argv[5] ?? '',
    effects: [...(r.scroll ? ['scrolltied'] : ['still']), ...(r.pointer ? ['pointer'] : []), ...(r.canvas ? ['canvas'] : []), ...(r.video ? ['video'] : []), ...has('sticky', /position:\s*sticky/), ...has('words', /data-words/), ...has('reveal', /data-fx|IntersectionObserver/), ...has('running', /infinite/), ...has('clip', /clip-path/), ...has('morph', /stroke-dash|view-transition/)]};
  const tmp = mkdtempSync(join(tmpdir(), 'work-')), f = join(tmp, 'traits.json'), pic = join(tmp, 'first.jpg');
  writeFileSync(f, JSON.stringify(traits)); writeFileSync(pic, Buffer.from(r.shots[0], 'base64'));
  console.log(`colours ${traits.palette.join(' ')} | fonts ${traits.fonts?.join(', ')} | effects ${traits.effects.join(', ')}`);
  try { console.log(execFileSync(process.platform === 'win32' ? 'python' : 'python3', [join(here, '../craft.py'), 'work', 'check', 'design', '--project', a, '--traits', f, '--picture', pic, ...(process.argv.includes('--save') ? ['--save'] : [])], {encoding: 'utf8'}).trim()); } catch (e) { console.log('not compared: ' + (e.stderr || e.message)); }
  rmSync(tmp, {recursive: true, force: true}); stop(0);
}
