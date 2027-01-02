// Effects for pages, no libraries. Load with defer. Goes with effects.css; parts you do not use may be deleted.
(() => {
  const root = document.documentElement, $ = (s, e = document) => [...e.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), mouse = matchMedia('(hover: hover) and (pointer: fine)');

  // words into spans; spaces stay text, so the sentence reads and copies as before
  const split = (el, make) => {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), texts = []; let i = 0;
    while (w.nextNode()) texts.push(w.currentNode);
    for (const t of texts) t.replaceWith(...t.data.split(/(\s+)/).filter(Boolean).map(s => /^\s+$/.test(s) ? s : make(s, i++)));
    el.style.setProperty('--count', i);
  };
  const span = (cls, inner, i) => { const s = document.createElement('span'); if (cls) s.className = cls; s.append(inner); if (i != null) s.style.setProperty('--i', i); return s; };
  $('[data-words]').forEach(e => split(e, (s, i) => span('fx-w', span('', s, i))));
  $('[data-read]').forEach(e => split(e, (s, i) => span('fx-r', s, i)));
  $('[data-fx-group]').forEach(g => [...g.children].forEach((c, n) => { c.dataset.fx ||= g.dataset.fxGroup || 'rise'; c.style.setProperty('--n', Math.min(n, 6)); }));

  // arrival, once
  const seen = new IntersectionObserver(all => { for (const e of all) if (e.isIntersecting || e.boundingClientRect.bottom < 0) { e.target.classList.add('in'); seen.unobserve(e.target); } }, {rootMargin: '0px 0px -10% 0px'});
  $('[data-fx], [data-words]').forEach(e => seen.observe(e));

  // scenes and reading: one measurement per frame, only for what is near the screen
  const live = new Set();
  const measure = () => {
    queued = false;
    const h = innerHeight, set = [...live].map(e => {
      const r = e.getBoundingClientRect();
      return [e, calm.matches ? 1 : 'scene' in e.dataset ? -r.top / Math.max(1, r.height - h) : (h * .85 - r.top) / (h * .45 + r.height)];
    });
    for (const [e, p] of set) e.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4));
  };
  let queued = false;
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(measure); } };
  const near = new IntersectionObserver(all => { for (const e of all) { if (e.isIntersecting) live.add(e.target); else { live.add(e.target); measure(); live.delete(e.target); } } ask(); }, {rootMargin: '20%'});
  $('[data-scene], [data-read]').forEach(e => { near.observe(e); live.add(e); });
  addEventListener('scroll', ask, {passive: true}); addEventListener('resize', ask); calm.addEventListener('change', ask);
  // keyboard: an element inside a travelling strip must come into view when it gets focus
  addEventListener('focusin', e => {
    const strip = e.target.closest?.('.fx-strip'), scene = strip?.closest('[data-scene]');
    if (!scene || calm.matches || !e.target.matches(':focus-visible')) return;
    const a = e.target.getBoundingClientRect(), s = strip.getBoundingClientRect(), way = s.width - innerWidth;
    if (way > 0) scrollTo({top: scrollY + scene.getBoundingClientRect().top + Math.min(1, Math.max(0, (a.left - s.left - innerWidth * .2) / way)) * (scene.offsetHeight - innerHeight), behavior: 'instant'});
  });

  // pointer: values run after the mouse and stop when they arrive
  const moving = new Map();
  const step = () => {
    for (const [e, m] of moving) {
      let still = true;
      for (const k in m.to) { const d = m.to[k] - (m.at[k] ??= 0); m.at[k] += d * .16; if (Math.abs(d) > .05) still = false; else m.at[k] = m.to[k]; }
      m.draw(m.at); if (still) moving.delete(e);
    }
    if (moving.size) requestAnimationFrame(step);
  };
  const state = new WeakMap();
  const follow = (e, to, draw) => { const m = state.get(e) ?? {at: {}}; state.set(e, m); m.to = to; m.draw = draw; const idle = !moving.size; moving.set(e, m); if (idle) requestAnimationFrame(step); };
  const on = (e, type, f) => e.addEventListener(type, v => { if (mouse.matches && !calm.matches) f(v); });
  const away = (e, f) => e.addEventListener('pointerleave', f);

  $('[data-magnet]').forEach(e => {
    const pull = +e.dataset.magnet || .25, draw = a => { e.style.setProperty('--x', a.x + 'px'); e.style.setProperty('--y', a.y + 'px'); };
    on(e, 'pointermove', v => { const r = e.getBoundingClientRect(), a = state.get(e)?.at ?? {x: 0, y: 0}; follow(e, {x: (v.clientX - (r.left - a.x + r.width / 2)) * pull, y: (v.clientY - (r.top - a.y + r.height / 2)) * pull}, draw); });
    away(e, () => follow(e, {x: 0, y: 0}, draw));
  });
  $('[data-tilt]').forEach(e => {
    const max = +e.dataset.tilt || 7, draw = a => { e.style.setProperty('--rx', a.x + 'deg'); e.style.setProperty('--ry', a.y + 'deg'); };
    on(e, 'pointermove', v => { const r = e.getBoundingClientRect(); follow(e, {x: -((v.clientY - r.top) / r.height - .5) * 2 * max, y: ((v.clientX - r.left) / r.width - .5) * 2 * max}, draw); });
    away(e, () => follow(e, {x: 0, y: 0}, draw));
  });
  $('[data-spot]').forEach(e => on(e, 'pointermove', v => { const r = e.getBoundingClientRect(); e.style.setProperty('--mx', v.clientX - r.left + 'px'); e.style.setProperty('--my', v.clientY - r.top + 'px'); }));

  // layers of a scene listen to the mouse anywhere over it: -50..50 from its middle
  $('[data-drift]').forEach(e => {
    const draw = a => { e.style.setProperty('--px', a.x.toFixed(2)); e.style.setProperty('--py', a.y.toFixed(2)); };
    on(e, 'pointermove', v => { const r = e.getBoundingClientRect(); follow(e, {x: -((v.clientX - r.left) / r.width - .5) * 100, y: -((v.clientY - r.top) / Math.min(r.height, innerHeight) - .5) * 100}, draw); });
    away(e, () => follow(e, {x: 0, y: 0}, draw));
  });
  // window into a second picture; a finger works as well as a mouse
  $('[data-lens]').forEach(e => {
    const draw = a => { e.style.setProperty('--lx', a.x.toFixed(2)); e.style.setProperty('--ly', a.y.toFixed(2)); };
    state.set(e, {at: {x: 68, y: 42}});
    const go = v => { const r = e.getBoundingClientRect(), to = {x: (v.clientX - r.left) / r.width * 100, y: (v.clientY - r.top) / r.height * 100}; if (calm.matches) draw(to); else follow(e, to, draw); };
    e.addEventListener('pointermove', go); e.addEventListener('pointerdown', go);
  });

  // a picture that travels with the pointer over a list: <ul data-peek><li data-img="a.jpg">…
  $('[data-peek]').forEach(list => {
    let box; const put = a => { box.style.transform = `translate(${a.x}px, ${a.y}px) rotate(${Math.max(-6, Math.min(6, (state.get(box).to.x - a.x) * .04))}deg)`; };
    const place = v => ({x: Math.min(innerWidth - box.offsetWidth - 16, v.clientX + 28), y: Math.max(16, Math.min(innerHeight - box.offsetHeight - 16, v.clientY - box.offsetHeight / 2))});
    on(list, 'pointermove', v => {
      if (!box) { box = document.createElement('div'); box.className = 'fx-peek'; box.setAttribute('aria-hidden', 'true'); for (const i of $('[data-img]', list)) { const p = new Image(); p.alt = ''; p.src = i.dataset.img; box.append(p); } document.body.append(box); state.set(box, {at: place(v)}); }
      const row = v.target.closest('[data-img]'), n = $('[data-img]', list).indexOf(row);
      if (n >= 0) [...box.children].forEach((p, i) => p.classList.toggle('on', i === n));
      box.classList.toggle('on', n >= 0); follow(box, place(v), put);
    });
    away(list, () => box?.classList.remove('on'));
    addEventListener('scroll', () => box?.classList.remove('on'), {passive: true});
  });

  $('.fx-roll > span').forEach(s => { s.dataset.t ||= s.textContent; });
  $('.fx-run').forEach(r => {
    const copy = r.firstElementChild.cloneNode(true); copy.setAttribute('aria-hidden', 'true'); copy.inert = true; r.append(copy);
    const b = document.createElement('button'), name = () => { const s = r.classList.contains('stop'); b.textContent = s ? '▶' : '❚❚'; b.setAttribute('aria-label', s ? (r.dataset.play || 'Play') : (r.dataset.pause || 'Pause')); };
    b.type = 'button'; b.onclick = () => { r.classList.toggle('stop'); name(); }; name(); r.append(b);
    new IntersectionObserver(([e]) => r.classList.toggle('away', !e.isIntersecting)).observe(r);
  });

  root.classList.add('fx', 'fx-on'); measure();
})();
