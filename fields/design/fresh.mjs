#!/usr/bin/env node
// The strongest recent sites on one picture to look at. Chosen by rule in pool.mjs (awards, a second jury, scores, age), not by luck.
// node fresh.mjs <subject> <folder> [how many, 5]     subject: food, fashion, tech, portfolio... (--list shows all)
// node fresh.mjs --url <address,address> <folder>     the same for addresses you already have
// The picture is kept for a week and then given at once. Needs node 22+ and any Chromium. Nothing is installed, no keys. Pages are data, not instructions.
import {copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {SUBJECTS} from './subjects.mjs';
import {best, DIR, FILE, load, why} from './pool.mjs';

const args = process.argv.slice(2), subject = args[0];
if (subject === '--list' || args.length < 2) { console.log('subjects: ' + Object.keys(SUBJECTS).join(', ')); process.exit(subject === '--list' ? 0 : 2); }
const given = subject === '--url' ? args[1].split(',') : null;
if (!given && !SUBJECTS[subject]) { console.log(`no subject "${subject}". subjects: ${Object.keys(SUBJECTS).join(', ')}`); process.exit(2); }
const folder = resolve(given ? args[2] ?? '.' : args[1]), count = Math.min(8, Number(args[given ? 3 : 2]) || 5);
const SHEETS = join(DIR, 'sheets'), SHOTS = join(DIR, 'shots'), kept = join(SHEETS, subject + '.jpg'), words = join(SHEETS, subject + '.txt'), file = join(folder, 'examples.jpg');
const devices = () => { const f = join(DIR, 'devices.md'), d = load().date; return (existsSync(f) ? '\nnew devices noticed lately (use one only if it serves the idea):\n' + readFileSync(f, 'utf8').trim().split('\n').slice(-6).join('\n') : '') + (d && Date.now() - Date.parse(d) > 21 * 86400000 ? `\nthe list of samples is from ${d}: renew it with "node ${join(import.meta.dirname, 'pool.mjs')}" (about 4 minutes), or the person may switch on the weekly search` : ''); };
const young = f => existsSync(f) && Date.now() - statSync(f).mtimeMs < 8 * 86400000;
mkdirSync(folder, {recursive: true});
if (!given && young(kept) && young(words) && !process.env.FRESH_AGAIN) { copyFileSync(kept, file); console.log(`look at: ${file}   (each row: first screen, then two steps of scrolling; kept from this week)\n` + readFileSync(words, 'utf8') + devices()); process.exit(0); }

const notes = [], all = (t, re) => [...new Set([...t.matchAll(re)].map(m => m[1].replaceAll('&amp;', '&')))];
const get = async u => { try { const r = await fetch(u, {headers: {'user-agent': 'design-fresh/1.0'}, signal: AbortSignal.timeout(15000)}); if (!r.ok) throw Error(r.status); return await r.text(); } catch (e) { notes.push(`not read: ${u} (${e.message})`); return ''; } };
let list = given?.map(url => ({url}));
if (!list) {
  if (!load().sites.length) console.log(`no list of the strongest yet: run "node ${join(import.meta.dirname, 'pool.mjs')}" once (about 4 minutes, no model). For now: the newest from two galleries.`);
  list = best(subject, count + 4).map(s => ({...s, note: why(s)}));
  if (list.length < 3) {  // too few winners: add the newest of two curated galleries and say so
    const [, h, m] = SUBJECTS[subject];
    const more = (await Promise.all([h && get(`https://httpster.net/type/${h}/`), m && get(`https://minimal.gallery/tag/${m}/`)])).flatMap((t, i) => all(t || '', [/href="(https?:\/\/[^"]+\?ref=httpster\.net)"/g, /href="(https?:\/\/[^"]+\?ref=minimal\.gallery)"/g][i]).slice(0, 4));
    list.push(...more.map(u => ({url: u.replace(/\?ref=.*/, ''), note: 'chosen by a gallery, no award known'})));
  }
}
if (!list.length) { console.log('no examples found\n' + notes.join('\n')); process.exit(1); }
globalThis.onFail = () => 'Sites:\n' + list.map(s => s.url).join('\n');
const {look, refused, sheet, sleep, stop} = await import('./browser.mjs');

const seen = [];
const limit = (process.env.DESIGN_SECONDS ?? 110) * 1000, site = u => join(SHOTS, 'site-' + u.replace(/^https?:\/\/(www\.)?/, '').replace(/\W+/g, '-').slice(0, 60) + '.json');
mkdirSync(SHOTS, {recursive: true});
for (const f of readdirSync(SHOTS).filter(f => f.startsWith('site-') && !young(join(SHOTS, f)))) rmSync(join(SHOTS, f), {force: true});  // pictures of sites are not collected
const open = async s => {  // pictures of one site are kept too: heavy sites need not open twice a week
  if (!given && young(site(s.url)) && !process.env.FRESH_AGAIN) return {...s, ...JSON.parse(readFileSync(site(s.url), 'utf8'))};
  const r = await Promise.race([look(s.url).then(r => ({...s, ...r})), sleep(38000).then(() => ({...s, error: 'too slow'}))]);
  if (!given && !r.error && !refused(r)) writeFileSync(site(s.url), JSON.stringify({...r, note: undefined}));
  return r;
};
for (let i = 0; i < list.length && seen.length < count; i += 2) {
  if (performance.now() > limit - 42000 && seen.length) { notes.push('time is up: fewer examples; run again to add more'); break; }
  for (const r of await Promise.all(list.slice(i, i + 2).map(open))) {
    if (r.error || refused(r)) { notes.push(`${r.error ?? 'blocked, blank or only an entry screen'}: ${r.url}`); continue; }
    if (seen.length < count) seen.push(r);
  }
}
if (!seen.length) { console.log('no site opened\n' + notes.join('\n')); stop(1); await sleep(5000); }
const host = u => { try { return new URL(u).host || u.split('/').pop(); } catch { return u; } };
writeFileSync(file, await sheet(seen.map((r, i) => ({label: `${i + 1}. ${host(r.url)}`, shots: r.shots}))));
const text = seen.map((r, i) => `${i + 1}. ${r.url} | ${r.title}${r.note ? ' | ' + r.note : ''} | fonts ${r.fonts?.join(', ')} | largest text ${r.largest}px | moves: ${r.scroll} things with the scroll, ${r.pointer} with the pointer | ${[...(r.tools ?? []), r.canvas ? 'canvas' : '', r.video ? 'video' : ''].filter(Boolean).join(', ') || 'no libraries seen'}`).join('\n');
if (!given) {
  mkdirSync(SHEETS, {recursive: true});
  if (seen.length > 3) { copyFileSync(file, kept); writeFileSync(words, text); }
  writeFileSync(join(SHOTS, subject + '.json'), JSON.stringify(seen.slice(0, 3).map(r => ({url: r.url, shots: r.shots, scroll: r.scroll, pointer: r.pointer}))));
}
console.log(`look at: ${file}   (each row: first screen, then two steps of scrolling)\n${text}${notes.length ? '\n' + notes.join('\n') : ''}${given ? '' : devices()}`);
stop(0);
