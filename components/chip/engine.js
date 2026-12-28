/* eslint-disable */
// Draws the chip and runs all of its motion. The words come from data/chip.ts.
// The chip itself is a WebGL shader; the traces, labels and click areas are SVG on top.
import { slug as titleSlug } from '@/data/chip';

/** Starts the chip on the markup in Chip.tsx. Returns a function that stops it. */
export function startChip({ PROJECTS, WORK, ABOUT, CONTACT, LINKS, ETCH }) {
  const ac = new AbortController(),
    on = (el, type, f, o) => el.addEventListener(type, f, { ...o, signal: ac.signal });
  const $ = (s) => document.querySelector(s),
    $$ = (s) => [...document.querySelectorAll(s)],
    ext = (h) => (/^(http|\/)/.test(h) ? 'target="_blank" rel="noopener"' : '');
  const key = (el, f) => {
    el.addEventListener('click', f);
    el.addEventListener('keydown', (e) => {
      if (e.key == 'Enter' || e.key == ' ') {
        e.preventDefault();
        f(e);
      }
    });
  };
  const TH = 0.56,
    C = Math.cos(TH),
    SN = Math.sin(TH),
    S = $('#stage'),
    calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  // blocks on each layer, in die units (x, y down, w, h)
  const RECTS = [
    [
      [-72, -72, 84, 62],
      [15, -72, 57, 40],
      [15, -29, 57, 60],
      [-72, -7, 50, 79],
      [-19, -7, 31, 79],
      [15, 34, 57, 38],
    ],
    [
      [-72, -72, 84, 78],
      [15, -72, 57, 78],
      [-72, 9, 70, 63],
      [1, 9, 71, 63],
    ],
  ];
  const LAYERS = [PROJECTS, WORK],
    NAMES = ['projects', 'experiences'],
    SUBS = ['things I’ve made', 'places I’ve worked'];
  // view: -1 closed, 2 both layers floating apart, 0 projects, 1 experience
  let view = -1,
    cur = 0,
    portrait,
    KO,
    REST,
    REST2,
    LIFT,
    carded = -1,
    isOpen = false,
    sel = -1,
    act = -1,
    hot = -1;
  const slug = (p) => titleSlug(p.title),
    items = () => LAYERS[cur];
  const route = () => {
    const h = location.hash.slice(1);
    for (let l = 0; l < 2; l++) {
      if (h == NAMES[l]) return [l, -1];
      const i = LAYERS[l].findIndex((p) => slug(p) == h);
      if (i >= 0) return [l, i];
    }
    return h == 'layers' ? [2, -1] : [-1, -1];
  };

  /* ---------- traces: start on a real pin, end at a word ---------- */
  const side = (d, k, py, xa, yE, xE) => {
    const y0 = py * k * C,
      b = Math.abs(yE - y0);
    return `M${d * 111 * k} ${y0.toFixed(1)}H${d * xa}L${d * (xa + b)} ${yE}H${d * xE}`;
  };
  const vert = (d, k, px, ya, xE, yE) => {
    const x0 = px * k,
      b = Math.abs(xE - x0);
    return `M${x0} ${(d < 0 && k == 1 ? -99 : d * 111 * k * C).toFixed(1)}V${d * ya}L${xE} ${d * (ya + b)}V${d * yE}`;
  };
  const NETS = [
    {
      w: 'projects',
      go: 0,
      l: [side(1, 1, -50, 180, -120, 322), 340, -113.5, 'start'],
      p: [vert(-1, 1, 30, 140, 85, 214), 85, -232, 'middle'],
    },
    {
      w: 'about',
      l: [side(-1, 1, -30, 170, -120, 312), -330, -113.5, 'end'],
      p: [vert(-1, 1, -50, 140, -90, 214), -90, -232, 'middle'],
      sub: ABOUT,
    },
    {
      w: 'experiences',
      go: 1,
      l: [side(1, 1, 50, 170, 118, 298), 316, 124.5, 'start'],
      p: [vert(1, 1, 50, 140, 95, 214), 95, 243, 'middle'],
    },
    {
      w: 'résumé',
      l: [side(-1, 1, 50, 180, 118, 306), -324, 124.5, 'end'],
      p: [vert(1, 1, -50, 140, -95, 214), -95, 243, 'middle'],
    },
    {
      w: 'contact me',
      l: [vert(1, 1, 10, 150, 40, 206), 40, 235, 'middle'],
      p: [vert(1, 1, -10, 170, 0, 262), 0, 291, 'middle'],
      sub: CONTACT,
    },
  ];
  const PU = (x) => [vert(-1, 1.24, x, 165, 0, 250), 0, -318, 'middle'],
    PD = (x) => [vert(1, 1.24, x, 165, 0, 226), 0, 256, 'middle'];
  const k = 1.36,
    PN = [
      [
        { l: [side(-1, k, -50, 200, -130, 292), -310, -123.5, 'end'], p: PU(-50) },
        { l: [side(1, k, -70, 200, -150, 292), 310, -143.5, 'start'], p: PU(50) },
        { l: [side(1, k, 10, 200, 11.5, 292).replace(/L.*? .*?H/, 'H'), 310, 18, 'start'], p: PD(50) },
        { l: [side(-1, k, 30, 200, 70, 292), -310, 76.5, 'end'], p: PD(-50) },
        { l: [vert(1, k, -10, 190, -14, 222), -14, 251, 'middle'], p: PD(-10) },
        { l: [side(1, k, 70, 200, 104, 292), 310, 110.5, 'start'], p: PD(50) },
      ],
      [
        { l: [side(-1, k, -50, 200, -130, 292), -310, -123.5, 'end'], p: PU(-50) },
        { l: [side(1, k, -50, 200, -130, 292), 310, -123.5, 'start'], p: PU(50) },
        { l: [side(-1, k, 50, 200, 100, 292), -310, 106.5, 'end'], p: PD(-50) },
        { l: [side(1, k, 50, 200, 100, 292), 310, 106.5, 'start'], p: PD(50) },
      ],
    ];
  const txt = (x, y, a, t, c) => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
  const net = (cls, i, [d, x, y, a], color, inner) => {
    const m = [...d.matchAll(/([MLHV])\s*(-?[\d.]+)(?: (-?[\d.]+))?/g)];
    let X, Y;
    for (const [, c, p, q] of m) {
      if (c == 'H') X = +p;
      else if (c == 'V') Y = +p;
      else {
        X = +p;
        Y = +q;
      }
    }
    return `<g class="net ${cls}" data-i="${i}" ${color ? `style="--c:${color}"` : ''}>${'abz'
      .split('')
      .map((c) => `<path class="${c}" pathLength="1" d="${d}"/>`)
      .join('')}<circle cx="${X}" cy="${Y}" r="6"/><g class="t">${inner(x, y, a)}</g></g>`;
  };
  // the floating view: camera tips over, chip turns a little
  const TS = 1,
    YS = 0.5,
    CS = Math.cos(TS),
    SS = Math.sin(TS);
  const at = (x, y, z) =>
    [x * Math.cos(YS) - y * Math.sin(YS), -((x * Math.sin(YS) + y * Math.cos(YS)) * CS + z * SS) + LIFT * SS + 24].map(
      (v) => +v.toFixed(1),
    );
  const plate = (h, z) =>
    [
      [-h, -h],
      [h, -h],
      [h, h],
      [-h, h],
    ]
      .map(([x, y]) => at(x * KO, y * KO, z))
      .join(' ');
  function draw() {
    portrait = innerWidth < innerHeight;
    const q = portrait ? 'p' : 'l';
    KO = portrait ? 1.24 : k;
    LIFT = portrait ? 195 : 172;
    REST = portrait ? { x: -128, y: 335, s: 0.42 } : { x: -395, y: 232, s: 0.74 };
    REST2 = portrait ? { x: -24, y: 330, s: 0.48 } : { x: 395, y: 222, s: 0.72 };
    S.setAttribute('viewBox', portrait ? '-205 -400 410 800' : '-520 -340 1040 680');
    const LX = portrait ? -165 : -205,
      LY = portrait ? -165 : -205;
    S.dataset.led = LX + ',' + LY;
    const tag = (l) => {
      const [x, y] = at((l ? 96 : 76) * KO, -(l ? 96 : 76) * KO, l ? 16 : LIFT + 20);
      return net(
        'tier',
        l,
        portrait
          ? l
            ? [`M${x - 6} ${y + 6}V${y + 62}`, 150, y + 90, 'middle']
            : [`M${x - 3} ${y - 4}V${y - 46}`, x + 18, y - 60, 'middle']
          : [`M${x} ${y}H262`, 282, y + 6.5, 'start'],
        l ? '#ad6335' : '#6b56c4',
        (x, y, a) => txt(x, y, a, NAMES[l], 'w') + (portrait ? '' : txt(x, y + 23, a, SUBS[l], 'sub')),
      );
    };
    S.innerHTML =
      NETS.map((n, i) =>
        net('link', i, n[q], '', (x, y, a) => {
          const w = txt(x, y, a, n.w, 'w');
          if (LINKS[n.w]) return `<a href="${LINKS[n.w]}" ${ext(LINKS[n.w])}>${w}</a>`;
          return `<g class="tog" role="button" tabindex="0" aria-label="${n.w}${n.sub == ABOUT ? ': ' + ABOUT.join(', ') : ''}">${w}</g>${(n.sub || []).map((s, j) => (typeof s == 'string' ? txt(x, y + (portrait ? -(n.sub.length - j) * 20 - 4 : 23 + j * 20), a, s, 'sub') : `<a class="way" href="${s[1]}" ${ext(s[1])}>${txt(x, y + 25 + j * 23, a, s[0], 'sub')}</a>`)).join('')}`;
        }),
      ).join('') +
      `<g id="lay"></g><g class="net" id="ct"></g><g class="led" transform="translate(${LX} ${LY - 4})" pointer-events="none"><circle r="20" opacity=".55" filter="url(#bs)"/><rect x="-5.500" y="-5" width="11" height="8.500" rx="2"/><rect x="-3" y="-3" width="6" height="4.500" rx="2" fill="#fff" filter="url(#b2)"/></g>
 <text class="boot" x="${portrait ? LX : LX + 24}" y="${portrait ? LY + 28 : LY + 1}" text-anchor="${portrait ? 'middle' : 'start'}">boot ${String(boots).padStart(3, '0')}<title>times you’ve been here</title></text><g id="blks"></g>
 <rect class="hit" id="lid" role="button" tabindex="0" aria-label="Open the chip" aria-expanded="false" x="-100" y="-104" width="200" height="206"/>
 <g id="side" role="button" tabindex="-1"><text x="${REST2.x}" y="${REST2.y + (portrait ? 56 : 74)}" text-anchor="middle"></text><rect class="hit" x="-80" y="-80" width="160" height="160" transform="translate(${REST2.x} ${REST2.y}) rotate(9) scale(${REST2.s} ${REST2.s * C})"/></g>
 <g id="tiers">${tag(0)}${tag(1)}<polygon class="hit" id="lid2" points="${plate(95, 2 * LIFT + 86)}"/>${[1, 0].map((l) => `<polygon class="hit plate" data-l="${l}" role="button" tabindex="-1" aria-label="${NAMES[l]}: ${SUBS[l]}" points="${plate(l ? 104 : 78, l ? 14 : LIFT + 18)}"/>`).join('')}</g>`;
    key($('#lid'), (e) => {
      e.stopPropagation();
      go(isOpen ? -1 : 2, e.type == 'keydown');
    });
    $('#lid2').onclick = (e) => {
      e.stopPropagation();
      go(-1);
    };
    const sd = $('#side');
    key(sd, (e) => {
      e.stopPropagation();
      go(1 - view, e.type == 'keydown');
    });
    sd.addEventListener('pointerenter', (e) => {
      if (e.pointerType != 'touch') {
        hot = 1 - cur;
        wake();
      }
    });
    sd.addEventListener('pointerleave', () => {
      hot = -1;
      wake();
    });
    $('#lid').addEventListener('pointerenter', (e) => {
      if (e.pointerType != 'touch') {
        G.hov = 1;
        wake();
      }
    });
    $('#lid').addEventListener('pointerleave', () => {
      G.hov = 0;
      wake();
    });
    $$('.link').forEach((g, i) => {
      g.addEventListener('focusin', () => view < 0 && light(i));
      const t = g.querySelector('.tog');
      if (t)
        key(t, (e) => {
          e.stopPropagation();
          NETS[i].sub ? light(i) : go(NETS[i].go, e.type == 'keydown');
        });
    });
    [...$$('.plate'), ...$$('.tier')].forEach((g) => {
      const l = +(g.dataset.l ?? g.dataset.i);
      g.addEventListener('pointerenter', (e) => e.pointerType != 'touch' && heat(l));
      g.addEventListener('pointerleave', () => heat(-1));
      g.addEventListener('focus', () => heat(l));
      key(g, (e) => {
        e.stopPropagation();
        go(l, e.type == 'keydown');
      });
    });
    $$('.link').forEach((g) => g.style.setProperty('--f', (20 / g.querySelector('path').getTotalLength()).toFixed(3)));
    const c = carded;
    carded = -1;
    document.body.classList.remove('carded');
    G.off = 0;
    const v = view;
    view = -9;
    if (v == -9) {
      const [l, i] = route();
      go(l, false, true);
      if (l < 0) hello();
      G.t = l < 0 ? 0 : 1;
      if (i >= 0) card(i, true);
    } else {
      go(v, false, true);
      if (c >= 0) card(c, true);
    }
    size();
  }
  function heat(l) {
    hot = l;
    $$('.tier').forEach((g, j) => g.classList.toggle('act', l == j));
    wake();
  }
  // labels and click areas for whichever layer is on show
  function lay() {
    const q = portrait ? 'p' : 'l',
      R = RECTS[cur];
    $('#lay').innerHTML = items()
      .map((p, i) =>
        net(
          'proj',
          i,
          PN[cur][i][q],
          p.color,
          (x, y, a) =>
            `<a href="#${slug(p)}">${txt(x, y, a, p.title, 'w')}</a>${p.text.map((s, j) => txt(x, y + 23 + j * 20, a, s, 'sub')).join('')}`,
        ),
      )
      .join('');
    $('#blks').innerHTML = items()
      .map((p, i) => {
        const r = R[i];
        return `<rect class="hit blk" data-i="${i}" role="button" tabindex="0" aria-label="${p.title}. ${p.text.join(' ')}" x="${r[0] - 1}" y="${r[1] - 1}" width="${r[2] + 2}" height="${r[3] + 2}"/>`;
      })
      .join('');
    $$('.proj').forEach((g, i) => {
      g.querySelector('a').addEventListener('click', (e) => {
        if (e.metaKey || e.ctrlKey) return;
        e.preventDefault();
        e.stopPropagation();
        card(i);
      });
      g.addEventListener('pointerenter', () => pick(i));
      g.addEventListener('focusin', () => pick(i));
    });
    $$('.blk').forEach((b, i) => {
      b.addEventListener('pointerenter', (e) => e.pointerType != 'touch' && carded < 0 && pick(i));
      b.addEventListener('focus', () => carded < 0 && b.matches(':focus-visible') && pick(i));
      key(b, (e) => {
        e.stopPropagation();
        card(i);
      });
    });
  }

  /* ---------- the card: slide the chip aside, describe one block ---------- */
  const push = (h) => {
    try {
      history.pushState(null, '', h);
    } catch {}
  };
  function card(i, quiet) {
    const p = items()[i],
      B = $('#card');
    carded = i;
    pick(i);
    B.style.setProperty('--cu', p.color);
    const row = (a, b) => (b ? `<dt>${a}</dt><dd>${b}</dd>` : '');
    B.innerHTML = `<h2>${p.title}</h2>${p.about ? `<p>${p.about}</p>` : ''}<dl>${row('role', p.role)}${row('when', p.when)}${row('stack', p.stack)}${row('numbers', p.numbers)}${row(
      'links',
      p.links &&
        Object.entries(p.links)
          .map(([a, h]) => `<a href="${h}" ${ext(h)}>${a}</a>`)
          .join(' '),
    )}</dl>`;
    B.setAttribute('aria-label', p.title);
    document.body.classList.add('carded');
    $('#listBtn').textContent = 'back';
    if (!quiet) push('#' + slug(p));
    aim();
    B.focus({ preventScroll: true });
  }
  function uncard(quiet) {
    if (carded < 0) return;
    carded = -1;
    document.body.classList.remove('carded');
    $('#listBtn').textContent = 'datasheet';
    G.tx = G.ty = 0;
    G.tz = 1;
    $('#ct').classList.remove('on', 'act');
    place();
    if (!quiet) push('#' + NAMES[cur]);
    wake();
  }
  // work out where the card, the chip and the trace between them go
  function aim() {
    const B = $('#card'),
      W = innerWidth,
      H = innerHeight,
      r = RECTS[cur][carded],
      bx = r[0] + r[2] / 2,
      by = r[1] + r[3] / 2,
      sc = portrait ? Math.min(W / 410, H / 800) : Math.min(W / 1040, H / 680),
      pin = (v) => Math.max(-70, Math.min(70, Math.round((v - 10) / 20) * 20 + 10));
    let z, cx, cy, d, rx, ry;
    const X = (v) => (v - W / 2) / sc,
      Y = (v) => (v - H / 2) / sc,
      T = $('#card h2');
    if (portrait) {
      z = 1.35;
      const l = 54;
      B.style.left = l + 'px';
      B.style.width = W - l - 22 + 'px';
      const top = Math.max(H * 0.36, Math.min(H / 2 + 22 * sc, H - 62 - B.offsetHeight));
      B.style.top = top + 'px';
      rx = X(l - 24);
      ry = Y(top + 21);
      const b = ry - 62;
      cx = 0;
      cy = b - 111 * KO * C * z;
      const px = pin(bx) * KO * z,
        s = Math.sign(rx - px),
        m = b + 26,
        c = 10;
      d = `M${px} ${b}V${m - c}L${px + s * c} ${m}H${rx - s * c}L${rx} ${m + c}V${ry}`;
    } else {
      z = 1.8;
      const s = bx < 0 ? -1 : 1,
        w = Math.min(400, W * 0.36),
        l = s < 0 ? Math.max(30, W / 2 - 455 * sc) : Math.min(W - 30 - w, W / 2 + 455 * sc - w);
      B.style.left = l + 'px';
      B.style.width = w + 'px';
      const top = Math.max(16, (H - B.offsetHeight) / 2 - 10);
      B.style.top = top + 'px';
      ry = Y(top + 21);
      rx = X(s < 0 ? l + T.offsetWidth + 20 : l - 24);
      const e = X(s < 0 ? l + w : l - 24) - s * 62;
      cx = e - s * 111 * KO * z;
      cy = -(by * KO * C - 16.5 * KO * SN) * z * 0.55;
      const y0 = pin(by) * KO * C * z + cy,
        m = e + s * 30,
        v = Math.sign(ry - y0) || 1,
        c = Math.min(11, Math.abs(ry - y0) / 2);
      d = `M${e} ${y0}H${m - s * c}L${m} ${y0 + v * c}V${ry - v * c}L${m + s * c} ${ry}H${rx}`;
    }
    G.tx = -cx / z;
    G.ty = cy / z;
    G.tz = 1 / z;
    $('#blks').setAttribute('transform', `matrix(${KO * z} 0 0 ${KO * C * z} ${cx} ${cy - 16.5 * KO * SN * z})`);
    const g = $('#ct');
    g.classList.remove('on', 'act');
    g.style.setProperty('--c', items()[carded].color);
    g.innerHTML =
      'abz'
        .split('')
        .map((c) => `<path class="${c}" pathLength="1" d="${d}"/>`)
        .join('') + `<circle cx="${rx}" cy="${ry}" r="6"/>`;
    clearTimeout(aim.t);
    aim.t = setTimeout(() => carded >= 0 && g.classList.add('on', 'act'), calm ? 0 : 420);
    wake();
  }
  on(window, 'popstate', () => {
    const [l, i] = route();
    if (i < 0) uncard(true);
    if (l != view) go(l, false, true);
    if (i >= 0) card(i, true);
  });
  let timers = [];
  const later = (f, t) => timers.push(setTimeout(f, t)),
    clearT = () => {
      timers.forEach(clearTimeout);
      timers = [];
    };
  const grow = (c, wait) => $$(c).forEach((g, i) => later(() => g.classList.add('on'), wait + i * 110));
  /* Closed, on a computer: only short stubs of copper show. Links appear
   1) once when the page loads, 2) one at a time, whichever the cursor is nearest,
   3) all together when the cursor is on the chip. Touch screens always show them. */
  let intro = false;
  const ALL = 9,
    touchy = () => portrait || matchMedia('(hover:none)').matches;
  function light(i) {
    act = i;
    if (view >= 0) return;
    const all = intro || i == ALL || touchy();
    $$('.link').forEach((g, j) => {
      g.classList.add('stub');
      if (!intro || i == j) g.classList.toggle('on', all || i == j);
      g.classList.toggle('act', i == j);
    });
  }
  // Once per page load, if nobody has touched anything for a moment, the chip opens to show both layers, then closes again.
  let moved = -1e4,
    shown = false,
    demo = false;
  function show() {
    if (calm || shown || view >= 0) return;
    if (document.hidden || $('#list').open || performance.now() - moved < 1800) return later(show, 900);
    shown = demo = true;
    S.classList.add('demo');
    G.vt = 1;
    G.ty = LIFT * SS + 24;
    wake();
    grow('.tier', 950);
    later(() => {
      demo = false;
      $$('.tier').forEach((g) => g.classList.remove('on'));
      G.vt = G.ty = 0;
      wake();
    }, 4000);
    later(() => S.classList.remove('demo'), 4900);
  }
  for (const e of ['pointermove', 'pointerdown', 'keydown']) on(window, e, () => (moved = performance.now()), { passive: true });
  // how many times this visitor has been here; kept only in their own browser
  let boots = 1;
  try {
    boots = +localStorage.boots || 0;
    if (!sessionStorage.boot || !boots) {
      localStorage.boots = ++boots;
      sessionStorage.boot = 1;
    }
  } catch {
    boots = boots || 1;
  }
  function hello() {
    intro = true;
    grow('.link', 500);
    later(() => {
      intro = false;
      light(act);
    }, 3600);
  }
  function pick(i) {
    if (!isOpen || (sel == i && carded < 0)) return;
    if (carded >= 0 && carded != i) return;
    sel = i;
    $$('.proj').forEach((g, j) => {
      g.classList.toggle('act', i == j);
      if (portrait) g.classList.toggle('on', i == j);
    });
    document.documentElement.style.setProperty('--led', items()[i].color);
    wake();
  }
  function place() {
    $('#blks').setAttribute('transform', `matrix(${KO} 0 0 ${KO * C} 0 ${-16.5 * KO * SN})`);
    $('#lid').setAttribute(
      'transform',
      isOpen ? `translate(${REST.x} ${REST.y}) rotate(-11) scale(${REST.s} ${REST.s * C})` : `translate(0 -8) scale(1 ${C})`,
    );
  }
  function go(v, kb, quiet) {
    if (v == view) return;
    clearT();
    uncard(true);
    const was = view;
    view = v;
    isOpen = v == 0 || v == 1;
    sel = act = hot = -1;
    demo = false;
    S.classList.remove('demo');
    intro = false;
    if (v < 0) later(show, 5000);
    G.hov = 0;
    if (isOpen) {
      cur = v;
      lay();
    }
    S.classList.toggle('opened', isOpen);
    S.classList.toggle('stacked', v == 2);
    if (isOpen) {
      $('#side text').textContent = NAMES[1 - v];
      $('#side').setAttribute('aria-label', 'switch to ' + NAMES[1 - v]);
    }
    $('#side').setAttribute('tabindex', isOpen ? 0 : -1);
    $('#lid').style.display = v == 2 ? 'none' : '';
    $$('.net').forEach((g) => g.classList.remove('on', 'act', 'stub'));
    place();
    const L = $('#lid');
    L.setAttribute('aria-expanded', v >= 0);
    L.setAttribute('aria-label', v >= 0 ? 'Put the lid back' : 'Open the chip');
    $$('.plate').forEach((b) => b.setAttribute('tabindex', v == 2 ? 0 : -1));
    G.vt = v == 2 ? 1 : 0;
    G.at = v == 1 ? 1 : 0;
    G.bt = v == 0 ? 1 : 0;
    G.tx = 0;
    G.ty = v == 2 ? LIFT * SS + 24 : 0;
    G.tz = 1;
    if (was == -9) {
      G.v = G.vt;
      G.a = G.at;
      G.bb = G.bt;
      G.zy = G.ty;
    }
    if (isOpen) {
      if (!portrait) grow('.proj', was == 2 ? 750 : 650);
      else later(() => sel < 0 && pick(0), 900);
      if (kb) $('.blk').focus();
    } else if (v == 2) {
      grow('.tier', 950);
      if (kb) $$('.plate')[1].focus();
    } else {
      if (was != -9) later(() => light(act), 650);
      document.documentElement.style.removeProperty('--led');
      if (kb) L.focus();
    }
    if (!kb && was != -9) document.activeElement?.blur?.();
    if (!quiet) push(v < 0 ? location.pathname + location.search : '#' + (NAMES[v] || 'layers'));
    wake();
  }
  on(S, 'click', (e) => {
    if (demo) return go(2);
    if (carded >= 0) return uncard();
    if (view >= 0 && !e.target.closest('.net,.hit')) go(isOpen ? 2 : -1);
  });
  on(window, 'keydown', (e) => {
    if ($('#list').open) return;
    if (e.key == 'Escape' && view >= 0) {
      if (carded >= 0) {
        const i = carded;
        uncard();
        $$('.blk')[i].focus();
      } else go(isOpen ? 2 : -1, true);
    }
    if (carded >= 0 && (e.key == 'ArrowRight' || e.key == 'ArrowLeft')) {
      const n = items().length;
      card((carded + (e.key == 'ArrowRight' ? 1 : n - 1)) % n);
    }
  });
  on(S, 'pointermove', (e) => {
    if (e.pointerType == 'touch') return;
    const m = S.getScreenCTM().inverse(),
      x = m.a * e.clientX + m.e,
      y = m.d * e.clientY + m.f;
    G.lx = Math.max(-1, Math.min(1, x / 450));
    G.ly = Math.max(-1, Math.min(1, -y / 320));
    wake();
    if (view >= 0 || portrait) return;
    let b = -1,
      bd = 9;
    if (Math.abs(x) < 118 && Math.abs(y + 4) < 106) return act != ALL && light(ALL);
    NETS.forEach((n, i) => {
      let d = Math.abs(Math.atan2(n.l[2], n.l[1]) - Math.atan2(y, x));
      d = Math.min(d, 2 * Math.PI - d);
      if (d < bd) {
        bd = d;
        b = i;
      }
    });
    if (act != b) light(b);
  });
  on(document.documentElement, 'pointerleave', () => {
    if (view < 0) light(-1);
  });

  /* ---------- textures ---------- */
  let seed = 9;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const shade = (h, t) => {
    const q = t > 0 ? 255 : 0,
      a = Math.abs(t);
    return (
      'rgb(' +
      [1, 3, 5]
        .map((i) => {
          const c = parseInt(h.substr(i, 2), 16);
          return Math.round(c + (q - c) * a);
        })
        .join() +
      ')'
    );
  };
  function dieCanvas(l) {
    const N = 1536,
      c = document.createElement('canvas');
    c.width = c.height = N;
    const g = c.getContext('2d'),
      u = N / 152;
    g.scale(u, u);
    g.translate(76, 76);
    const R = (x, y, w, h, f) => {
      g.fillStyle = f;
      g.fillRect(x, y, w, h);
    };
    seed = 9 + l * 4;
    R(-76, -76, 152, 152, l ? '#2a1c13' : '#1a1822');
    // routing between blocks
    for (let i = 0; i < (l ? 260 : 150); i++) {
      const v = rnd() < 0.5,
        p = (rnd() - 0.5) * 146,
        a = (rnd() - 0.5) * 146,
        q = 20 + rnd() * 70;
      R(
        v ? p : a,
        v ? a : p,
        v ? 0.22 : q,
        v ? q : 0.22,
        l ? (rnd() < 0.5 ? '#a8683a' : '#7a5230') : rnd() < 0.5 ? '#5b5a78' : '#7a6a5a',
      );
    }
    // bond pads
    for (let i = 0; i < 18; i++)
      for (const s of [-1, 1]) {
        const o = (i - 8.5) * 8 - 1.1;
        R(o, s * 74.4 - 0.9, 2.2, 1.8, '#e2c27a');
        R(s * 74.4 - 0.9, o, 1.8, 2.2, '#e2c27a');
      }
    RECTS[l].forEach(([x, y, w, h], n) => {
      const p = LAYERS[l][n];
      if (!p) return;
      const k = p.color;
      g.save();
      g.beginPath();
      g.rect(x, y, w, h);
      g.clip();
      R(x, y, w, h, shade(k, l ? -0.68 : -0.55));
      const sram = (X, Y, W, H) => {
        R(X, Y, W, H, shade(k, -0.12));
        for (let j = Y + 0.5; j < Y + H - 0.3; j += 1.05)
          for (let i = X + 0.5; i < X + W - 0.4; i += 1.7) R(i, j, 1.3, 0.62, shade(k, rnd() * 0.5));
        R(X + W / 2 - 0.5, Y, 1, H, shade(k, -0.5));
      };
      const logic = (X, Y, W, H) => {
        for (let j = Y; j < Y + H - 0.8; j += 1.5) {
          let i = X;
          while (i < X + W) {
            const q = 0.5 + rnd() * 2.6;
            if (rnd() < 0.9) R(i, j, Math.min(q, X + W - i) - 0.18, 1.15, shade(k, -0.35 + rnd() * rnd() * 1.05));
            i += q;
          }
        }
      };
      const wires = (X, Y, W, H, m) => {
        for (let i = 0; i < m; i++) {
          const v = rnd() < 0.5;
          R(
            v ? X + rnd() * W : X + rnd() * W * 0.6,
            v ? Y + rnd() * H * 0.6 : Y + rnd() * H,
            v ? 0.28 : W * 0.4,
            v ? H * 0.4 : 0.28,
            shade(k, 0.55),
          );
        }
      };
      n += l * 10;
      if (n == 0) {
        for (let a = 0; a < 4; a++) for (let b = 0; b < 2; b++) sram(x + 3 + a * 14.5, y + 3 + b * 28.6, 12.6, 26.6);
        logic(x + 62, y + 3, 19, 56);
        wires(x + 61, y + 2, 20, 56, 16);
      }
      if (n == 1) {
        logic(x + 2, y + 2, 34, 36);
        for (let a = 0; a < 3; a++) sram(x + 39, y + 3 + a * 11.8, 15.5, 10.2);
        wires(x + 2, y + 2, 34, 36, 14);
      }
      if (n == 2) {
        for (let a = 0; a < 2; a++) {
          const X = x + 15 + a * 27,
            Y = y + 15;
          for (let r = 11; r > 2; r -= 1.7) {
            g.strokeStyle = shade(k, 0.5 - r * 0.03);
            g.lineWidth = 0.8;
            g.beginPath();
            for (let q = 0; q <= 8; q++) {
              const t = (q * Math.PI) / 4 + Math.PI / 8;
              g[q ? 'lineTo' : 'moveTo'](X + r * Math.cos(t), Y + r * Math.sin(t));
            }
            g.stroke();
          }
        }
        for (let i = 0; i < 10; i++) R(x + 3 + i * 5.2, y + 30, 4.2, 7, shade(k, -0.2 + rnd() * 0.5));
        logic(x + 3, y + 40, 51, 17);
      }
      if (n == 3) {
        for (let a = 0; a < 3; a++)
          for (let b = 0; b < 5; b++) {
            const X = x + 3 + a * 15,
              Y = y + 3 + b * 14.9;
            R(X, Y, 13.6, 13.4, shade(k, -0.25));
            logic(X + 0.8, Y + 0.8, 12, 8);
            sram(X + 0.8, Y + 9.4, 12, 3.4);
          }
      }
      if (n == 4) {
        for (let b = 0; b < 8; b++) sram(x + 3, y + 3 + b * 7.2, 25, 6.2);
        logic(x + 3, y + 62, 25, 14);
        wires(x + 3, y + 60, 25, 16, 8);
      }
      if (n == 5) {
        for (let a = 0; a < 4; a++) {
          sram(x + 3 + a * 13, y + 3, 11.4, 13);
        }
        logic(x + 3, y + 19, 51, 16);
        wires(x + 3, y + 18, 51, 17, 12);
      }
      // Cisco: laid out but still empty, with a small switch fabric already in
      if (n == 10) {
        for (let i = x + 4; i < x + w - 3; i += 3)
          for (let j = y + 4; j < y + h - 3; j += 3) R(i - 0.3, j - 0.3, 0.6, 0.6, shade(k, -0.2));
        g.strokeStyle = shade(k, 0.45);
        g.lineWidth = 0.5;
        g.setLineDash([2.4, 1.8]);
        g.strokeRect(x + 2.2, y + 2.2, w - 4.4, h - 4.4);
        g.setLineDash([]);
        const X = x + 24,
          Y = y + 21,
          q = 36;
        R(X, Y, q, q, shade(k, -0.6));
        for (let i = 0; i < 10; i++) {
          R(X + 1.6 + i * 3.6, Y, 0.7, q, shade(k, 0.15));
          R(X, Y + 1.6 + i * 3.6, q, 0.7, shade(k, 0.4));
          for (let j = 0; j < 10; j++) if (rnd() < 0.5) R(X + 1.1 + i * 3.6, Y + 1.1 + j * 3.6, 1.7, 1.7, shade(k, 0.7));
        }
      }
      // Kyrah: voice, drawn as rows of sound waves
      if (n == 11) {
        for (let r = 0; r < 5; r++) {
          const Y = y + 9.5 + r * 11;
          for (let i = 0; i < 33; i++) {
            const a = 0.8 + 4.2 * Math.abs(Math.sin(i * 0.42 + r * 1.7) * Math.sin(i * 0.13 + r)) + rnd();
            R(x + 3.5 + i * 1.52, Y - a, 0.95, a * 2, shade(k, -0.05 + rnd() * 0.6));
          }
        }
        logic(x + 3, y + 61, 51, 14);
      }
      // NeuroLeap: big tables
      if (n == 12) {
        for (let a = 0; a < 5; a++) sram(x + 3 + a * 13, y + 3, 12, a == 2 ? 57 : a % 2 ? 40 : 48);
        for (let a = 0; a < 5; a++) if (a != 2) logic(x + 3 + a * 13, y + (a % 2 ? 45 : 53), 12, a % 2 ? 15 : 7);
      }
      // Amplify: a bar chart
      if (n == 13) {
        for (let a = 0; a < 13; a++) {
          const H = 12 + a * 2.6 + rnd() * 9;
          sram(x + 3 + a * 5.1, y + h - 3 - H, 4.3, H);
        }
        logic(x + 3, y + 3, 40, 9);
      }
      g.restore();
      g.strokeStyle = shade(k, 0.25);
      g.lineWidth = 0.35;
      g.strokeRect(x + 0.2, y + 0.2, w - 0.4, h - 0.4);
    });
    return c;
  }
  function etchCanvas() {
    const N = 1024,
      c = document.createElement('canvas');
    c.width = c.height = N;
    const g = c.getContext('2d'),
      u = N / 190;
    g.scale(u, u);
    g.translate(95, 95);
    g.fillStyle = '#fff';
    g.textAlign = 'center';
    g.font = '19.5px "DM Mono",monospace';
    g.fillText(ETCH[0], 0, ETCH[1] ? -2 : 6);
    g.font = '13px "DM Mono",monospace';
    g.fillText(ETCH[1] || '', 0, 20);
    if (ETCH[2]) g.fillText(ETCH[2], 0, 38);
    seed = 31;
    for (let i = 0; i < 10; i++)
      for (let j = 0; j < 10; j++) if (i == 0 || j == 9 || rnd() < 0.45) g.fillRect(63 + i * 1.7, 63 + j * 1.7, 1.5, 1.5);
    return c;
  }

  /* ---------- the chip itself, ray-marched ---------- */
  const FS = `#version 300 es
precision highp float;out vec4 o;
uniform float C,S,uFlat,uTop,uW,uPr,uPz,uAS,uBS,uLodF;uniform mat2 uY,uAY,uBY;uniform vec3 uAP,uBP,uSide;uniform vec2 uR;uniform float uU,uK,uT,uLS,uAA,uLodD,uLodE;uniform vec3 uLP;uniform mat3 uLR;uniform vec2 uM,uPan;uniform vec2 uLed;uniform float uB[10];uniform vec4 uQ[10];uniform sampler2D uD,uE,uF;
float rb(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float sg(vec2 p,vec2 a,vec2 b){vec2 d=b-a;return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.));}
float pins(vec3 p){vec2 q=abs(p.x)>abs(p.y)?vec2(p.y,abs(p.x)):vec2(p.x,abs(p.y));q.x-=10.+20.*clamp(floor((q.x)/20.),-4.,3.);
 vec2 w=vec2(q.y-95.,p.z);float d=min(min(sg(w,vec2(-4,11),vec2(4,11)),sg(w,vec2(4,11),vec2(8.5,1.9))),sg(w,vec2(8.5,1.9),vec2(16,1.9)))-1.05;
 vec2 e=vec2(d,abs(q.x)-4.2);return min(max(e.x,e.y),0.)+length(max(e,0.))-.45;}
float wires(vec3 p){vec2 q=abs(p.x)>abs(p.y)?vec2(p.y,abs(p.x)):vec2(p.x,abs(p.y));q.x-=4.+8.*clamp(floor(q.x/8.),-9.,8.);
 float a=sg(vec2(q.y,p.z),vec2(74.4,uW),vec2(77.5,uW+2.9)),b=sg(vec2(q.y,p.z),vec2(77.5,uW+2.9),vec2(84.5,13.2));return length(vec2(min(a,b),q.x))-.42;}
vec2 un(vec2 a,vec2 b){return a.x<b.x?a:b;}
float lidD(vec3 p){vec3 q=transpose(uLR)*(p-uLP)/uLS;float d=rb(q-vec3(0,0,6),vec3(95,95,6),2.6);d=max(d,5.5-length(q-vec3(-77,77,15.)));return d*uLS;}
float FB=12.;
vec3 loc(vec3 p){return vec3(uY*p.xy,p.z)/uK;}vec3 locB(vec3 p){return vec3(uBY*(p.xy-uBP.xy),p.z-uBP.z)/uBS;}vec3 locA(vec3 p){return vec3(uAY*(p.xy-uAP.xy),p.z-uAP.z)/uAS;}
vec2 map(vec3 p){vec3 q=loc(p);vec2 r=vec2(1e5,0);
 float bb=rb(q-vec3(0,0,10),vec3(113,113,12),0.);
 if(bb>FB)r=vec2(bb*uK,1);else{float b=rb(q-vec3(0,0,11),vec3(95,95,7),2.4);
  if(uT>0.){b=max(b,-rb(q-vec3(0,0,20),vec3(87.5,87.5,7),1.));r=vec2(b,1);r=un(r,vec2(wires(q),4));}else r=vec2(b,1);
  r=un(r,vec2(pins(q),2));r.x*=uK;}
 if(uT>0.){vec3 a=locA(p);r=un(r,vec2(rb(a-vec3(0,0,15.3),vec3(76,76,1.2),.3)*uAS,3));r=un(r,vec2(rb(locB(p)-vec3(0,0,12.7),vec3(76,76,1.3),.3)*uBS,8));
  if(uPr>0.){vec2 v=abs(q.xy);v=v.x>v.y?v:v.yx;v.y-=22.667+45.333*clamp(floor(v.y/45.333),0.,1.);vec2 e=vec2(length(v-vec2(68,0))-uPr,abs(q.z-14.-uPz*.5)-uPz*.5);r=un(r,vec2((min(max(e.x,e.y),0.)+length(max(e,0.)))*uK,7));}}
 r=un(r,vec2(lidD(p),5));
 vec3 l=p-vec3(uLed,0);r=un(r,vec2(rb(l-vec3(0,0,3.4),vec3(6.5,5.6,3.4),1.),6));r=un(r,vec2(rb(vec3(abs(l.x)-9.,l.y,l.z-3.4),vec3(2.7,6.2,3.6),1.),2));
 return un(r,vec2(p.z,0));}
vec3 nor(vec3 p){vec2 e=vec2(.12,-.12);return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);}
float sh(vec3 p,vec3 l){FB=60.;float r=1.,t=1.5;for(int i=0;i<34;i++){float h=map(p+l*t).x;r=min(r,.5+.5*h/(.30*t));if(r<0.)break;t+=clamp(h,2.,16.);if(t>330.)break;}r=max(r,0.);return r*r*(3.-2.*r);}
float ao(vec3 p,vec3 n){FB=1e4;float a=0.,w=1.;for(int i=1;i<6;i++){float h=float(i*i)*1.1;a+=w*max(0.,h-map(p+n*h).x)/h;w*=.72;}return clamp(1.-a*.3,0.,1.);}
float hs(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
// a small photo studio: one big softbox that follows the cursor, a strip light, bright room
vec3 env(vec3 p,vec3 r,float g){vec3 c=mix(vec3(.10,.105,.115),vec3(.62,.64,.67),smoothstep(-.35,1.,r.z));
 if(r.z>.02){vec2 h=p.xy+r.xy*(max(420.,p.z+160.)-p.z)/r.z;vec2 a=abs(h-vec2(-105.+uM.x*110.,385.+uM.y*50.))-vec2(110,60);float e=18.+g*230.;float k=(1.-smoothstep(-e*.5,e,a.x))*(1.-smoothstep(-e*.5,e,a.y));c+=vec3(2.1,2.06,2.)*k*mix(1.,1.25,g);
  vec2 b=abs(h-vec2(430.,60.))-vec2(40,330);c+=vec3(.8,.87,1.)*(1.-smoothstep(-e*.3,e*.8,b.x))*(1.-smoothstep(-e,e,b.y));}
 return c;}
vec3 bgc(){return pow(vec3(${[0xec, 0xee, 0xef].map((v) => (v / 255).toFixed(4)).join()}),vec3(2.2));}
vec3 shadePix(vec2 f){FB=12.;vec2 s=(f-.5*uR)*uU+uPan;
 vec2 ls=vec2(uLP.x,uLP.y*C+uLP.z*S);
 if(uFlat>.5&&max(abs(s.x),abs(s.y))>112.*uK+95.&&length(s-uSide.xy)>uSide.z&&length(s-ls)>135.*uLS+70.+uLP.z&&length(s-vec2(uLed.x,uLed.y*C))>50.)return bgc();
 vec3 d=vec3(0,S,-C),ro=vec3(s.x,0,0)+s.y*vec3(0,C,S);ro-=d*((uTop-ro.z)/C);
 float t=0.,tg=ro.z/C;vec2 h=vec2(0);bool hit=false;
 for(int i=0;i<130;i++){h=map(ro+d*t);if(h.x<.04){hit=true;break;}t+=h.x*.92;if(t>tg)break;}
 vec3 p=ro+d*t;float m=h.y;if(!hit||m<.5){t=tg;p=ro+d*t;m=0.;}
 vec3 L=normalize(vec3(-.5+uM.x*.22,.6+uM.y*.15,1.));
 if(m<.5){float a=ao(p,vec3(0,0,1)),q=sh(p+vec3(0,0,.1),L);return bgc()*mix(vec3(.42,.445,.49),vec3(1),q)*mix(vec3(.6,.62,.66),vec3(1),a);}
 vec3 n=nor(p),alb=vec3(.012),f0=vec3(.05);float g=.42;vec3 em=vec3(0);float film=0.;
 if(m>7.5||m>2.5&&m<3.5){bool A=m<4.;vec3 q=A?locA(p):locB(p);if(n.z>.8){vec2 z=vec2(q.x,-q.y);alb=pow((A?textureLod(uD,z/152.+.5,uLodD):textureLod(uF,z/152.+.5,uLodF)).rgb,vec3(2.2));float b=A?.62:.75;int o0=A?0:6;for(int i=0;i<6;i++){if(i+o0>9)break;vec4 w=uQ[i+o0];vec2 a=z-w.xy;if(a.x>0.&&a.y>0.&&a.x<w.z&&a.y<w.w)b=uB[i+o0];}
   em=alb*max(0.,b-1.)*(A?1.1:1.5);alb*=min(b,1.)*1.15;if(A){f0=vec3(.10);film=1.;}else{f0=mix(vec3(.10),vec3(.5,.31,.17),.35);film=.3;}g=.05;}else alb=A?vec3(.12,.12,.14):vec3(.16,.10,.07);}
 else if(m>6.5){f0=vec3(.95,.60,.38);alb=vec3(0);g=.25;em=vec3(.10,.05,.02);}
 else if(m<1.5){vec3 q=loc(p);float r=max(abs(q.x),abs(q.y));if(uT>0.&&n.z>.8){if(q.z>17.6&&r>88.6&&r<93.6){f0=vec3(.93,.70,.36);alb=vec3(0);g=.2;}else if(q.z<14.){alb=vec3(.045,.04,.045);float a=abs(q.x)>abs(q.y)?q.y:q.x;if(abs(fract(a/8.)-.5)<.27&&r>79.){f0=vec3(.93,.70,.36);alb=vec3(0);g=.25;}}}
  else n=normalize(n+.05*(vec3(ns(q.xy*3.+q.z*5.),ns(q.xy*3.+40.+q.z*5.),.5)-.5));}
 else if(m<2.5){f0=vec3(.70,.71,.72);alb=vec3(0);g=.22;n=normalize(n+.02*(vec3(ns(p.xy*.5),ns(p.xy*.5+9.),.5)-.5));}
 else if(m<4.5){f0=vec3(1.,.76,.38);alb=vec3(0);g=.2;em=vec3(.12,.08,.02);}
 else if(m<5.5){vec3 q=transpose(uLR)*(p-uLP)/uLS;vec3 b=vec3(ns(q.xy*2.6),ns(q.xy*2.6+31.),.5)-.5;n=normalize(n+uLR*b*.075);alb=vec3(.006,.0063,.0072);
  if(q.z>11.5){float e=textureLod(uE,vec2(q.x,-q.y)/190.+.5,uLodE+.3).r;alb=mix(alb,vec3(.24,.245,.25),e*.9);f0=mix(f0,vec3(.02),e);g=mix(g,.8,e);}}
 else{alb=vec3(.86,.87,.84);g=.3;}
 float a=ao(p,n),q=sh(p+n*.25,L),nl=max(dot(n,L),0.),nv=max(dot(n,-d),0.);vec3 r=reflect(d,n),F=f0+(max(vec3(1.-g),f0)-f0)*pow(1.-nv,5.);
 vec3 e=env(p,r,g);if(film>0.){float ph=dot(p.xy,vec2(.012,.017))/uK+uM.x*1.2+uM.y*.7;e*=mix(vec3(1),.55+.75*cos(6.283*(ph*.35+vec3(0.,.33,.67))),film);}
 vec3 col=alb*(nl*q*1.75+(.42+.3*n.z)*a)+e*F*mix(.35,1.,a)*mix(.55,1.,q)+em;
 return col;}
void main(){vec2 f=gl_FragCoord.xy;vec3 c=vec3(0);if(uAA>.5){for(int i=0;i<4;i++)c+=min(shadePix(f+vec2(i&1,i>>1)*.5-.25+vec2(.12,-.12)*(i==0||i==3?1.:-1.)),1.6);c/=4.;}else c=shadePix(f);
 c=mix(c,1.-exp(-c*1.6),smoothstep(.87,1.6,max(c.r,max(c.g,c.b))));o=vec4(pow(clamp(c,0.,1.),vec3(1./2.2)),1);}`;
  const cv = $('#gl'),
    gl = cv.getContext('webgl2', { antialias: false, alpha: false, preserveDrawingBuffer: false });
  const G = {
    v: 0,
    vt: 0,
    a: 0,
    at: 0,
    bb: 0,
    bt: 0,
    off: 0,
    zx: 0,
    zy: 0,
    zz: 1,
    tx: 0,
    ty: 0,
    tz: 1,
    t: 0,
    h: 0,
    hov: 0,
    lx: 0,
    ly: 0,
    mx: 0,
    my: 0,
    b: Array(10).fill(1),
  };
  let U = {},
    ready = false,
    run = 0,
    last = 0;
  function setup() {
    if (ac.signal.aborted) return;
    if (!gl) {
      $('#back').hidden = true;
      $('#list').showModal();
      return;
    }
    const sh = (t, s) => {
        const x = gl.createShader(t);
        gl.shaderSource(x, s);
        gl.compileShader(x);
        if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x));
        return x;
      },
      P = gl.createProgram();
    gl.attachShader(
      P,
      sh(
        gl.VERTEX_SHADER,
        '#version 300 es\nvoid main(){gl_Position=vec4(vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.),0,1);}',
      ),
    );
    gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(P);
    if (!gl.getProgramParameter(P, gl.LINK_STATUS)) console.error(gl.getProgramInfoLog(P));
    gl.useProgram(P);
    U = new Proxy({}, { get: (o, n) => (o[n] ??= gl.getUniformLocation(P, n)) });
    const af = gl.getExtension('EXT_texture_filter_anisotropic');
    [dieCanvas(0), etchCanvas(), dieCanvas(1)].forEach((c, i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
      gl.generateMipmap(gl.TEXTURE_2D);
      if (af) gl.texParameterf(gl.TEXTURE_2D, af.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    });
    gl.uniform1i(U.uD, 0);
    gl.uniform1i(U.uE, 1);
    gl.uniform1i(U.uF, 2);
    gl.uniform4fv(U['uQ[0]'], [...RECTS[0], ...RECTS[1]].flat());
    ready = true;
    size();
  }
  let px = 1,
    unit0 = 1;
  // slower computers: drop resolution while things move, back to full when they stop
  let rf = 1,
    late = 0;
  function size() {
    if (!ready) return;
    res();
    wake();
  }
  function res() {
    const w = innerWidth,
      h = innerHeight,
      vb = portrait ? [410, 800] : [1040, 680],
      sc = Math.min(w / vb[0], h / vb[1]);
    px = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3.2e6 / (w * h))) * rf;
    cv.width = Math.round(w * px);
    cv.height = Math.round(h * px);
    unit0 = 1 / ((sc * cv.width) / w);
  }
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    mix = (a, b, t) => a + (b - a) * t;
  function paint(aa) {
    const unit = unit0 * G.zz,
      e = ease(G.t),
      K = mix(1, KO, e),
      up = Math.sin(Math.PI * e) * (1 - G.v),
      v = G.v,
      th = mix(TH, TS, v),
      c = Math.cos(th),
      s = Math.sin(th),
      yaw = YS * v,
      lf = LIFT * v * e,
      E = (x) => ease(Math.max(0, Math.min(1, x))) * Math.min(1, e * 1.4),
      A = E(G.a),
      B = E(G.bb),
      hop = (x) => Math.pow(Math.max(0, Math.sin(Math.PI * x)), 0.6),
      sx = REST2.x + G.off * 340,
      z0 = 18 * K + G.h * 9,
      ls = mix(K, mix(REST.s, KO, v), e),
      z1 = 18 * KO + 2 * LIFT + 45,
      P = [mix(0, (REST.x - G.off * 340) * (1 - v), e), mix(0, (-REST.y / C) * (1 - v), e), mix(z0, z1 * v, e) + up * 120],
      a = mix(0.192 * (1 - v), YS, v) * e,
      b = -0.45 * up,
      ca = Math.cos(a),
      sa = Math.sin(a),
      cb = Math.cos(b),
      sb = Math.sin(b),
      as = mix(K, REST2.s, A),
      ay = mix(yaw, -0.16, A),
      AP = [sx * A, (-REST2.y / C) * A, mix(lf, -14 * REST2.s, A) + hop(A) * 130],
      bs = mix(K, REST2.s, B),
      BP = [sx * B, (-REST2.y / C) * B, mix(0, -11.3 * REST2.s, B) + hop(B) * 46],
      rot = (y) => [Math.cos(y), -Math.sin(y), Math.sin(y), Math.cos(y)];
    gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform2f(U.uR, cv.width, cv.height);
    gl.uniform1f(U.uU, unit);
    gl.uniform2f(U.uPan, G.zx, G.zy);
    gl.uniform1f(U.uK, K);
    gl.uniform1f(U.uT, G.t + G.h > 0.001 ? 1 : 0);
    gl.uniform1f(U.uLS, ls);
    gl.uniform3fv(U.uLP, P);
    gl.uniform1f(U.C, c);
    gl.uniform1f(U.S, s);
    gl.uniform1f(U.uFlat, v < 0.001 && (A < 0.001 || A > 0.999) && (B < 0.001 || B > 0.999) ? 1 : 0);
    gl.uniform1f(U.uTop, Math.max(330, P[2] + 60, AP[2] + 60));
    gl.uniformMatrix2fv(U.uY, false, rot(yaw));
    gl.uniformMatrix2fv(U.uAY, false, rot(ay));
    gl.uniform3fv(U.uAP, AP);
    gl.uniform1f(U.uAS, as);
    gl.uniform3fv(U.uBP, BP);
    gl.uniform1f(U.uBS, bs);
    gl.uniformMatrix2fv(U.uBY, false, rot(mix(yaw, -0.16, B)));
    gl.uniform3f(U.uSide, sx, -REST2.y, A + B > 0.5 ? 110 * REST2.s + 50 : -1);
    const away = Math.min(1, lf / 8 + A * 30);
    gl.uniform1f(U.uW, mix(16.6, 14.1, away));
    gl.uniform1f(U.uPr, A < 0.01 && lf > 2 ? 0.6 * Math.min(1, v * 1.5) : 0);
    gl.uniform1f(U.uPz, lf / K);
    gl.uniformMatrix3fv(U.uLR, false, [ca, sa, 0, -sa * cb, ca * cb, sb, sa * sb, -ca * sb, cb]);
    gl.uniform2f(U.uM, G.mx, G.my);
    const L = S.dataset.led.split(',');
    gl.uniform2f(U.uLed, +L[0] - Math.max(G.off, v * 1.6) * 340, -L[1] / C);
    gl.uniform1fv(U['uB[0]'], G.b);
    gl.uniform1f(U.uAA, aa ? 1 : 0);
    const lod = (n, w) => Math.max(0, Math.log2((n / w) * unit) - (aa ? 0.8 : 0.2));
    gl.uniform1f(U.uLodD, lod(1536, 152 * as));
    gl.uniform1f(U.uLodF, lod(1536, 152 * bs));
    gl.uniform1f(U.uLodE, lod(1024, 190 * ls));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function frame(now) {
    const dt = Math.min(0.12, (now - last) / 1000 || 0.016);
    last = now;
    let mv = false;
    const to = (k, v, s, o = G) => {
      const d = v - o[k];
      if (Math.abs(d) < 0.002) {
        o[k] = v;
        return;
      }
      o[k] += calm ? d : d * (1 - Math.exp(-dt * s));
      mv = true;
    };
    const g = view >= 0 || demo ? 1 : 0;
    if (G.t != g) {
      G.t = calm ? g : Math.max(0, Math.min(1, G.t + (g ? dt : -dt) / 1.05));
      mv = true;
    }
    to('off', carded >= 0 ? 1 : 0, 6);
    to('zz', G.tz, 6);
    to('zx', G.tx, 6);
    to('zy', G.ty, 6);
    to('v', G.vt, 4.2);
    to('a', G.at, 4.2);
    to('bb', G.bt, 4.2);
    to('h', view < 0 && G.t == 0 ? G.hov : 0, 9);
    to('mx', G.lx, 5);
    to('my', G.ly, 5);
    for (let i = 0; i < 10; i++) {
      const l = i > 5 ? 1 : 0,
        j = i - l * 6;
      to(
        i,
        view == 2 ? (hot < 0 ? 1 : hot == l ? 1.25 : 0.55) : l != cur ? (hot == l ? 1.4 : 1) : sel < 0 ? 1 : sel == j ? 1.5 : 0.5,
        9,
        G.b,
      );
    }
    late = dt > 0.034 ? Math.min(9, late + 1) : Math.max(0, late - 0.2);
    const f = mv && (late > 4 || rf < 1) ? 0.6 : 1;
    if (f != rf) {
      rf = f;
      res();
    }
    paint(!mv);
    if (mv) run = requestAnimationFrame(frame);
    else run = 0;
  }
  function wake() {
    if (ready && !run) {
      last = performance.now();
      run = requestAnimationFrame(frame);
    }
  }
  view = -9;
  draw();
  Promise.race([document.fonts.load('20px "DM Mono"', 'NAVYA EE+CS'), new Promise((r) => setTimeout(r, 1500))]).then(setup);
  on(window, 'resize', () => {
    if (innerWidth < innerHeight != portrait) draw();
    else {
      size();
      if (carded >= 0) aim();
    }
  });

  $$('#list a[href^="#"]').forEach(
    (a) =>
      (a.onclick = (e) => {
        e.preventDefault();
        $('#list').close();
        const h = a.getAttribute('href');
        LAYERS.forEach((L, l) =>
          L.forEach((p, i) => {
            if ('#' + slug(p) == h) {
              go(l, false, true);
              card(i);
            }
          }),
        );
      }),
  );
  $('#listBtn').onclick = () => {
    if (carded >= 0) return uncard();
    $('#list').showModal();
    $('#list').focus();
    $('#list').scrollTop = 0;
  };
  $('#back').onclick = () => $('#list').close();

  return () => {
    ac.abort();
    clearT();
    clearTimeout(aim.t);
    cancelAnimationFrame(run);
    ready = false;
    S.innerHTML = '';
    S.removeAttribute('class');
    document.body.classList.remove('carded');
  };
}
