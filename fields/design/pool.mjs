#!/usr/bin/env node
// The strongest recent sites, chosen by rule and kept on this computer until the next run.
// node pool.mjs            collect again: awards, jury scores, a second independent award, age; drop what no longer opens
// node pool.mjs <subject>  show the best for a subject
// Score, 100 at most: award 35 + second award from another jury 15 + jury score 20 + age 20 + subject 10. No award: not taken.
import {existsSync, mkdirSync, readFileSync, renameSync, writeFileSync} from 'node:fs';
import {homedir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {SUBJECTS} from './subjects.mjs';

const CONFIG = process.env.CLAUDE_CONFIG_DIR || join(homedir(), '.claude'), ALONE = join(homedir(), '.taskoutfit/data');  // the same rule as in scripts/home.py
const alone = !process.env.CLAUDE_CONFIG_DIR && !existsSync(join(CONFIG, 'taskoutfit/setup.json')) && (existsSync(join(ALONE, 'setup.json')) || !existsSync(CONFIG));
export const HOME = process.env.TASKOUTFIT_HOME || (alone ? ALONE : join(CONFIG, 'taskoutfit'));
export const DIR = join(HOME, 'samples'), FILE = join(DIR, 'design.json');
const UA = 'design-fresh/1.0', DAY = 86400000;
export const load = () => { try { return JSON.parse(readFileSync(FILE, 'utf8')); } catch { return {date: '', sites: []}; } };
const AWARD = {SOTY: 35, SOTM: 30, SOTD: 20};
const ageDays = s => (Date.now() - Date.parse(s.date)) / DAY;
const score = s => (AWARD[s.award] ?? 0) + (s.also ? 15 : 0) + Math.max(0, Math.min(20, Math.round(((s.jury || 7.4) - 7) * 20))) + (ageDays(s) < 365 ? 20 : ageDays(s) < 730 ? 12 : ageDays(s) < 1095 ? 5 : 0);
export function best(subject, n = 6, pool = load()) {
  const cat = SUBJECTS[subject]?.[0];
  return pool.sites.filter(s => !s.misses && (subject === 'best' || s.cats.includes(cat))).map(s => ({...s, score: score(s) + 10})).sort((a, b) => b.score - a.score).slice(0, n);
}
export const why = s => `${s.score}/100: ${{SOTY: 'site of the year', SOTM: 'site of the month', SOTD: 'site of the day'}[s.award]}${s.also ? ' + ' + s.also : ''}, jury ${s.jury || '?'}, ${s.date.slice(0, 7)}`;

const notes = [];
async function get(u, head) {
  for (let i = 0; i < 2; i++) try {
    const r = await fetch(u, {headers: {'user-agent': UA}, signal: AbortSignal.timeout(20000)});
    if (head) { r.body?.cancel(); return r.status; }
    if (!r.ok) throw Error(r.status);
    return await r.text();
  } catch (e) { if (i) { notes.push(`not read: ${u} (${e.message})`); return head ? 0 : ''; } await new Promise(r => setTimeout(r, 1500)); }
}
async function many(list, f, width = 4) { const out = []; let i = 0; await Promise.all(Array.from({length: width}, async () => { while (i < list.length) { const k = i++; out[k] = await f(list[k]); } })); return out; }
const un = s => s.replaceAll('&quot;', '"').replaceAll('&#039;', "'").replaceAll('&amp;', '&');
const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const host = u => { try { return new URL(u).host.replace(/^www\./, ''); } catch { return ''; } };

async function collect() {
  const old = load(), known = new Map(old.sites.map(s => [s.slug, s]));
  const cats = [...new Set(Object.values(SUBJECTS).map(s => s[0]))].filter(c => !/^(sites_|winner_)/.test(c));
  // only real winners: lists by category also hold nominees. The first run goes a year back, later ones take the newest.
  const first = old.sites.length < 100, upTo = (p, n) => Array.from({length: n}, (_, i) => `${p}/${i ? '?page=' + (i + 1) : ''}`);
  const pages = [...upTo('sites_of_the_year', 1), ...upTo('sites_of_the_month', first ? 2 : 1), ...upTo('sites_of_the_day', first ? 13 : 2)];
  const found = new Map();
  (await many(pages, p => get(`https://www.awwwards.com/websites/${p}`).then(async t => { await new Promise(r => setTimeout(r, 1500)); return t; }), 2)).forEach((t, k) => {
    for (const x of t.split(/(?=<li class="[^"]*js-collectable)/).slice(1)) try {
      const m = JSON.parse(un(x.match(/data-collectable-model-value="([^"]+)"/)[1])), names = x.toLowerCase(), url = un(x.match(/href="(https?:\/\/[^"]+)"/)?.[1] ?? '').replace(/[?&](ref|utm_\w+)=[^&]*/g, '');
      const award = names.includes('site of the year') || pages[k].includes('year') ? 'SOTY' : names.includes('site of the month') || pages[k].includes('month') ? 'SOTM' : 'SOTD';
      const was = found.get(m.slug), c = m.tags.map(slug);
      if (!url || /awwwards\.com|readymag|streamlinehq/.test(host(url))) continue;
      found.set(m.slug, {slug: m.slug, name: un(m.title), url, date: new Date(m.createdAt * 1000).toISOString().slice(0, 10), cats: [...new Set([...(was?.cats ?? []), ...c])], award: was && AWARD[was.award] > AWARD[award] ? was.award : award});
    } catch { /* an advertisement card */ }
  });
  if (!found.size) { console.log('FAILED: the gallery gave nothing; the old list stays\n' + notes.join('\n')); process.exit(1); }
  const second = new Map();  // another jury, by address
  for (const [p, n] of [['woty', 'CSSDA website of the year'], ['wotm', 'CSSDA website of the month']]) for (const t of await many([1, 2, 3], i => get(`https://www.cssdesignawards.com/${p}-award-winners?page=${i}`), 2))
    for (const m of t.matchAll(/href="(https?:\/\/[^"]+)"/g)) if (!/cssdesignawards|facebook|twitter|instagram|linkedin|pinterest|google/.test(m[1]) && !second.has(host(m[1]))) second.set(host(m[1]), n);
  // only the likely best of each subject are opened one by one
  const want = new Set();
  for (const c of [...cats, '']) [...found.values()].filter(s => !c || s.cats.includes(c)).sort((a, b) => score({...b, jury: 7.4}) - score({...a, jury: 7.4})).slice(0, 9).forEach(s => want.add(s.slug));
  for (const s of old.sites) if (!found.has(s.slug)) found.set(s.slug, s);
  const sites = (await many([...found.keys()], async k => {
    const s = {...known.get(k), ...found.get(k)};
    s.also = second.get(host(s.url)) ?? s.also ?? '';
    if (!want.has(k)) return s;
    const code = await get(s.url, true);
    s.misses = code && code !== 404 && code !== 410 && code < 500 ? 0 : (s.misses ?? 0) + 1;
    return s;
  }, 5)).filter(s => s && s.misses < 3 && ageDays(s) < 1460);
  // jury scores: strongest first, one page at a time, and stop as soon as the gallery asks to slow down; the rest wait for next week
  for (const s of sites.filter(s => !s.jury && want.has(s.slug)).sort((a, b) => score(b) - score(a)).slice(0, Number(process.env.POOL_SCORES ?? 40))) {
    const r = await fetch(`https://www.awwwards.com/sites/${s.slug}`, {headers: {'user-agent': UA}, signal: AbortSignal.timeout(20000)}).catch(() => null);
    if (r?.status === 429) { notes.push('the gallery asked to slow down: some jury scores are left for next time'); break; }
    if (r?.ok) s.jury = Number((await r.text()).replace(/<script[\s\S]*?<\/script>|<[^>]+>/g, ' ').replace(/\s+/g, ' ').match(/SCORE\s*→\s*([\d.]+)/i)?.[1] ?? 0);
    await new Promise(r => setTimeout(r, 2500));
  }
  const fresh = sites.filter(s => !known.has(s.slug)), gone = old.sites.filter(s => !sites.some(x => x.slug === s.slug));
  mkdirSync(DIR, {recursive: true}); writeFileSync(FILE + '.new', JSON.stringify({date: new Date().toISOString().slice(0, 10), sites}, null, 1)); renameSync(FILE + '.new', FILE);
  const thin = Object.keys(SUBJECTS).filter(k => best(k, 4).length < 4);
  console.log(`samples: ${sites.length}, new ${fresh.length}, dropped ${gone.length}${thin.length ? ', fewer than 4 for: ' + thin.join(', ') : ''}`);
  writeFileSync(join(DIR, 'new.json'), JSON.stringify(fresh.map(s => ({...s, score: score(s)})).sort((a, b) => b.score - a.score).slice(0, 6)));
  if (notes.length) console.log(notes.slice(0, 12).join('\n'));
}
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  if (process.argv[2]) best(process.argv[2]).forEach(s => console.log(`${s.url} | ${s.name} | ${why(s)}`)); else await collect();
}
