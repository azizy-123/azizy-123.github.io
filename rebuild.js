/* rebuild.js: pixel designers reassemble the page.
   Public API: window.rebuild = { start, stop }. Never starts by itself.
   Animates transform and opacity only, through the Web Animations API, so
   cancelling always returns every element to its own untouched styles. */
(() => {
  'use strict';

  // The speed selector gives a playback multiplier. Jobs store its reciprocal.
  const DURATION = 1250;
  const HERO_GAP = 210;
  const COVER_GAP = 150;
  const PAD = 6;
  const CURSOR_W = 22;
  const HERO = ['.identity', 'h1', 'p.lead', 'p:not(.lead)', '.cta', '.pdfs']
    .map((s) => '.intro ' + s).join(',');
  const COVERS = '#work .case .cover';
  const INKS = ['green', 'copper', 'ink'];
  const SVG = 'http://www.w3.org/2000/svg';
  const ARROW = 'M1 1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1H6v1h1v2h1v2H6v-2H5v-2H4v1H3v1H2v1H1z';

  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const held = new Map();   // element -> paused opacity:0 animation
  const jobs = new Map();   // element -> running job
  const seen = new WeakSet(); // covers that already had their first appearance
  let order = new Map();    // element -> { index, cover, style }
  let layer = null;
  let watcher = null;
  let rate = 1;
  let locale = '';
  let width = root.clientWidth;
  let turn = 0;

  const quiet = () => calm.matches || root.classList.contains('still');
  const localeNow = () => root.lang + '|' + root.dir;
  const isRtl = () => getComputedStyle(root).direction === 'rtl';

  /* ---------- geometry ---------- */

  // Layout position, ignoring transforms, so a card in mid-lift measures right.
  function measure(el) {
    if (el.offsetWidth === undefined) {
      const r = el.getBoundingClientRect();
      return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height };
    }
    let x = 0;
    let y = 0;
    for (let n = el; n; n = n.offsetParent) {
      x += n.offsetLeft + (n === el ? 0 : n.clientLeft);
      y += n.offsetTop + (n === el ? 0 : n.clientTop);
    }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  }

  function place(job) {
    const m = measure(job.el);
    const o = measure(layer);
    const left = Math.max(2, m.x - o.x - PAD);
    const right = Math.min(root.clientWidth - 2, m.x - o.x + m.w + PAD);
    const box = {
      left,
      top: m.y - o.y - PAD,
      width: Math.max(0, right - left),
      height: m.h + PAD * 2
    };
    for (const key in box) job.rig.style[key] = box[key] + 'px';
    return { ...box, w: m.w, h: m.h };
  }

  /* ---------- entrances ---------- */

  const move = (x = 0, y = 0, r = 0, sx = 1, sy = 1) =>
    `translate(${x}px,${y}px) rotate(${r}deg) scale(${sx},${sy})`;

  // Scale from an edge without touching transform-origin.
  // ox / oy: -1 left or top, 0 centre, 1 right or bottom.
  const grow = (g, sx, sy, ox, oy) =>
    move(ox * g.w / 2 * (1 - sx), oy * g.h / 2 * (1 - sy), 0, sx, sy);

  // side is the reading-start side (-1 left, 1 right). Coming in from there
  // can never create horizontal scrolling, in either direction.
  const ENTRANCES = {
    drop: () => [[.34, move(0, -48)], [.58, move()], [.66, move(0, -8)], [.76, move()]],
    stretch: (g, side) => [
      [.34, grow(g, .12, .18, side, -1)],
      [.54, grow(g, 1, .18, side, -1)],
      [.76, move()]
    ],
    slide: (g, side) => [
      [.34, move(side * 56)], [.62, move()], [.69, move(side * 6)], [.76, move()]
    ],
    blind: (g) => [[.34, grow(g, 1, .06, 0, -1)], [.76, move()]],
    pop: (g) => [
      [.34, grow(g, .4, .4, 0, 0)], [.56, move()],
      [.66, grow(g, .92, .92, 0, 0)], [.76, move()]
    ],
    toss: (g, side) => [
      [.34, move(side * 24, -40, side * 3)], [.6, move()],
      [.68, move(0, -5, side * -.6)], [.76, move()]
    ]
  };
  const COVER_STYLES = ['stretch', 'drop', 'blind', 'slide', 'pop'];

  function heroStyle(el) {
    if (el.matches('h1')) return 'stretch';
    if (el.matches('.identity')) return 'drop';
    if (el.matches('.cta')) return 'pop';
    if (el.matches('.pdfs')) return 'toss';
    return el.matches('.lead') ? 'slide' : 'blind';
  }

  function elementFrames(el, style, g, side) {
    const own = getComputedStyle(el);
    const base = own.transform === 'none' ? '' : ' ' + own.transform;
    const steps = ENTRANCES[style](g, side);
    const first = steps[0][1] + base;
    return [
      { offset: 0, opacity: 0, transform: first },
      ...steps.map(([offset, t], i) => ({
        offset,
        transform: t + base,
        easing: 'steps(6,end)',
        ...(i === 0 && { opacity: 0 })
      })),
      { offset: .42, opacity: own.opacity },
      { offset: 1, opacity: own.opacity, transform: move() + base }
    ].sort((a, b) => a.offset - b.offset);
  }

  /* ---------- cursors and selection box ---------- */

  function div(name, parent) {
    const node = document.createElement('div');
    node.className = name;
    parent.append(node);
    return node;
  }

  function arrow(parent, ink) {
    const node = div('rb-cursor rb-' + ink, parent);
    const svg = document.createElementNS(SVG, 'svg');
    const path = document.createElementNS(SVG, 'path');
    svg.setAttribute('viewBox', '0 0 10 15');
    path.setAttribute('d', ARROW);
    svg.append(path);
    node.append(svg);
    return node;
  }

  function ensureLayer() {
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 'rb-layer';
      layer.setAttribute('aria-hidden', 'true');
    }
    if (!layer.isConnected) document.body.append(layer);
  }

  function launch(el, delay) {
    const info = order.get(el);
    const hold = held.get(el);
    if (!info || !hold) return;
    if (info.cover) seen.add(el);

    ensureLayer();
    const ink = turn % INKS.length;
    const rig = div('rb-rig rb-' + INKS[ink], layer);
    const box = div('rb-box', rig);
    const grips = div('rb-grips', rig);
    for (let i = 0; i < 4; i++) div('rb-grip', grips);
    const job = { el, rig, anims: [], rate };
    const g = place(job);
    if (!g.w || !g.h) {
      rig.remove();
      release(el);
      dropLayer();
      return;
    }

    const side = isRtl() ? 1 : -1;
    const start = side === 1 ? 1 : 0;
    const from = [[start, 0], [1 - start, 1], [start, 1], [1 - start, 0]][turn % 4];
    const to = [1 - from[0], 1 - from[1]];
    turn++;

    // Cursor positions stay inside the viewport horizontally.
    const at = (corner, dx = 0, dy = 0) => {
      const x = Math.min(Math.max(corner[0] * g.width + dx, 2 - g.left),
        root.clientWidth - CURSOR_W - g.left);
      return `translate(${Math.round(x)}px,${Math.round(corner[1] * g.height + dy)}px)`;
    };
    const out = (corner) => [corner[0] ? 44 : -44, corner[1] ? 30 : -30];
    const timing = { duration: DURATION * rate, delay: delay * rate, fill: 'both' };
    const play = (node, frames) => {
      const a = node.animate(frames, timing);
      job.anims.push(a);
      return a;
    };
    const tiny = `translate(${(from[0] - .5) * g.width * .98}px,` +
      `${(from[1] - .5) * g.height * .96}px) scale(.02,.04)`;
    const full = 'translate(0px,0px) scale(1,1)';

    // 1. The designer drags out a selection, holds it, then lets it blink off.
    play(box, [
      { offset: 0, opacity: 0, transform: tiny },
      { offset: .1, opacity: 1, transform: tiny, easing: 'steps(7,end)' },
      { offset: .34, opacity: 1, transform: full },
      { offset: .78, opacity: 1, transform: full, easing: 'steps(2,end)' },
      { offset: .9, opacity: 0, transform: full },
      { offset: 1, opacity: 0, transform: full }
    ]);
    play(grips, [
      { offset: 0, opacity: 0 },
      { offset: .34, opacity: 0, easing: 'steps(1,end)' },
      { offset: .36, opacity: 1 },
      { offset: .78, opacity: 1, easing: 'steps(2,end)' },
      { offset: .88, opacity: 0 },
      { offset: 1, opacity: 0 }
    ]);
    play(arrow(rig, INKS[ink]), [
      { offset: 0, opacity: 0, transform: at(from, ...out(from)), easing: 'steps(4,end)' },
      { offset: .1, opacity: 1, transform: at(from), easing: 'steps(7,end)' },
      { offset: .34, opacity: 1, transform: at(to), easing: 'steps(3,end)' },
      { offset: .5, opacity: 1, transform: at(to, 0, -8), easing: 'steps(3,end)' },
      { offset: .72, opacity: 1, transform: at(to) },
      { offset: .82, opacity: 1, transform: at(to), easing: 'steps(5,end)' },
      { offset: 1, opacity: 0, transform: at(to, ...out(to)) }
    ]);

    // 2. A teammate grabs the opposite corner of the larger pieces.
    if (info.cover || el.matches('h1')) {
      play(arrow(rig, INKS[(ink + 1) % INKS.length]), [
        { offset: 0, opacity: 0, transform: at(from, ...out(from)) },
        { offset: .3, opacity: 0, transform: at(from, ...out(from)), easing: 'steps(5,end)' },
        { offset: .44, opacity: 1, transform: at(from), easing: 'steps(3,end)' },
        { offset: .58, opacity: 1, transform: at(from, 0, 8), easing: 'steps(3,end)' },
        { offset: .72, opacity: 1, transform: at(from), easing: 'steps(5,end)' },
        { offset: .94, opacity: 0, transform: at(from, ...out(from)) },
        { offset: 1, opacity: 0, transform: at(from, ...out(from)) }
      ]);
    }

    // 3. The real element arrives as one piece; its text is never split.
    // Drop the hold first so the element's own opacity can be read.
    hold.cancel();
    held.delete(el);
    const main = play(el, elementFrames(el, info.style, g, side));
    main.onfinish = () => settle(job);
    jobs.set(el, job);
    if (resizer) resizer.observe(el);
  }

  /* ---------- lifecycle ---------- */

  function release(el) {
    const hold = held.get(el);
    if (hold) hold.cancel();
    held.delete(el);
    if (watcher) watcher.unobserve(el);
  }

  function dropLayer() {
    if (layer && !jobs.size) layer.remove();
  }

  function settle(job) {
    if (jobs.get(job.el) !== job) return;
    jobs.delete(job.el);
    if (resizer) resizer.unobserve(job.el);
    for (const a of job.anims) {
      a.onfinish = null;
      a.cancel();
    }
    job.rig.remove();
    dropLayer();
  }

  const settleAll = () => [...jobs.values()].forEach(settle);

  function stop() {
    document.getElementById('studio')?.classList.remove('playing');
    if (watcher) watcher.disconnect();
    watcher = null;
    [...held.keys()].forEach(release);
    settleAll();
    order = new Map();
  }

  function collect() {
    const hero = [...document.querySelectorAll(HERO)].filter((el) => !el.closest('#studio')
      && !el.querySelector('#studio'));
    const pick = new Set(hero);
    // If one target sits inside another, only the outer one moves.
    const outer = hero.filter((el) => {
      for (let p = el.parentElement; p; p = p.parentElement) if (pick.has(p)) return false;
      return true;
    });
    const list = outer.map((el) => ({ el, cover: false, style: heroStyle(el) }));
    document.querySelectorAll(COVERS).forEach((el, i) => {
      if (!seen.has(el)) list.push({ el, cover: true, style: COVER_STYLES[i % COVER_STYLES.length] });
    });
    return list;
  }

  function onVisible(entries) {
    if (quiet()) return stop();
    let delay = 0;
    entries
      .filter((e) => e.isIntersecting && held.has(e.target))
      .sort((a, b) => order.get(a.target).index - order.get(b.target).index)
      .forEach(({ target }) => {
        watcher.unobserve(target);
        const gap = order.get(target).cover ? COVER_GAP : HERO_GAP;
        launch(target, delay);
        delay += gap;
      });
  }

  function restartRoom() {
    const studio = document.getElementById('studio');
    if (!studio) return;
    studio.classList.remove('playing');
    studio.getBoundingClientRect(); // reflow, so the CSS animations begin again
    studio.classList.add('playing');
  }

  function run(again) {
    stop();
    if (quiet()) return;
    readSpeed();
    locale = localeNow();
    width = root.clientWidth;
    turn = 0;
    if (again) document.querySelectorAll(COVERS).forEach((el) => seen.delete(el));
    restartRoom();
    if (!Element.prototype.animate || !window.IntersectionObserver) return;

    watcher = new IntersectionObserver(onVisible, { threshold: .1 });
    collect().forEach((item, index) => {
      const { el } = item;
      // Anything already scrolled past stays exactly as it is.
      if (el.getBoundingClientRect().bottom < 0) return;
      order.set(el, { index, cover: item.cover, style: item.style });
      const hold = el.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 1, fill: 'both' });
      hold.pause();
      held.set(el, hold);
      watcher.observe(el);
    });
  }

  /* ---------- page wiring ---------- */

  function readSpeed() {
    const select = document.getElementById('speed');
    const value = select ? parseFloat(select.value) : 1;
    rate = value > 0 ? 1 / value : 1;
    root.style.setProperty('--rate', String(1 / rate));
    // Work in flight changes pace without jumping.
    for (const job of jobs.values()) {
      for (const a of job.anims) a.updatePlaybackRate(job.rate / rate);
    }
  }

  const resizer = window.ResizeObserver ? new ResizeObserver(() => {
    for (const job of jobs.values()) place(job);
  }) : null;

  document.addEventListener('click', (e) => {
    if (e.target.closest && e.target.closest('#replay')) run(true);
  });
  // Project filters replace the card nodes. Retire their overlay and observers.
  document.getElementById('filters')?.addEventListener('click', () => {
    for (const [el, info] of order) {
      if (!info.cover) continue;
      release(el);
      if (jobs.has(el)) settle(jobs.get(el));
      order.delete(el);
    }
  });
  document.addEventListener('change', (e) => {
    if (e.target.id === 'speed') readSpeed();
  });
  // Keyboard focus must never land on something still hidden or moving.
  document.addEventListener('focusin', (e) => {
    for (const el of [...held.keys()]) if (el.contains(e.target)) release(el);
    for (const job of [...jobs.values()]) if (job.el.contains(e.target)) settle(job);
  });
  addEventListener('resize', () => {
    // Mobile toolbars change height only; that is not a new layout.
    if (root.clientWidth === width) return;
    width = root.clientWidth;
    settleAll();
  });
  addEventListener('beforeprint', stop);
  calm.addEventListener('change', () => { if (calm.matches) stop(); });
  new MutationObserver(() => {
    if (quiet()) return stop();
    if (localeNow() === locale) return;
    locale = localeNow();
    settleAll(); // pieces still waiting below measure themselves on arrival
  }).observe(root, { attributes: true, attributeFilter: ['class', 'lang', 'dir'] });

  window.rebuild = { start: () => run(false), stop };
})();
