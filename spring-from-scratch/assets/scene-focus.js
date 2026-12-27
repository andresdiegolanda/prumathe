/* What a beat of a scene asks the reader to look at. The same file in every course that tells its
   scenes in beats; scripts/check.mjs, at the root, compares the copies.

   SceneFocus.show(svg, layer, m, place, still) plays, over what the page already draws:
   - the light: the objects of the beat (mark, look, the ends of its tokens and at) keep their color,
     with what they hold, what holds them, their label and the arrows between them; the rest fades;
   - m.also: more tokens, each { label, from, to, color, after }. after counts turns: 0 leaves with the
     first token, 1 when it arrives. A token leaves once another one starts from where it arrived;
   - m.show: drawings of this beat alone, which come up when the tokens have arrived;
   - the pointer: in a beat with no token it goes over the objects it marks, in their order; m.look
     says others, and in a beat with tokens it goes there when they have arrived.
   place(p) gives the point of an object or of a pair [x, y]. With still (reduced motion) nothing
   moves: the light and the drawings are there from the start and the pointer rests on the last object.
   SceneFocus.clear(svg) gives the drawing back. */
window.SceneFocus = (() => {
  const NS = 'http://www.w3.org/2000/svg';
  const DIM = 0.3; // Enough to step back, and still readable.
  const TRAVEL = 1100, TURN = 1300; // The time of a token, as in the style of .anim-token, and of a turn.
  const REACH = 650, REST = 750; // The pointer: the time it takes to an object, and what it stays there.
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  // A color with no meaning of its own in the drawings, where red is a failure.
  const pointerColor = () => (document.documentElement.dataset.theme === 'dark' ? '#ff86d0' : '#c2188f');
  const node = (svg, id) => (typeof id === 'string' ? svg.querySelector(`[data-node="${id}"]`) : null);
  const boxOf = (el) => {
    try {
      const b = el.getBBox();
      return { l: b.x, t: b.y, r: b.x + b.width, b: b.y + b.height };
    } catch {
      return { l: 0, t: 0, r: 0, b: 0 };
    }
  };
  // The two ends of a path of the drawing, or null when it is not an arrow.
  const endsOf = (el) => {
    if (el.tagName !== 'path' || !el.hasAttribute('marker-end')) return null;
    const n = (el.getAttribute('d').match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
    return n.length < 4 ? null : [[n[0], n[1]], [n[n.length - 2], n[n.length - 1]]];
  };
  const near = (p, b, by) => p[0] > b.l - by && p[0] < b.r + by && p[1] > b.t - by && p[1] < b.b + by;
  const idsOf = (m) => [...(m.mark || []), ...(m.look || []), ...[m.token, ...(m.also || [])].filter(Boolean).flatMap((k) => [k.from, k.to]), m.at].filter((x) => typeof x === 'string');

  function light(svg, layer, m, still) {
    const lit = [...new Set(idsOf(m))].map((id) => node(svg, id)).filter(Boolean);
    // A place given as a point stands for the smallest object that is there, if there is one.
    for (const p of [m.at, ...[m.token, ...(m.also || [])].filter(Boolean).map((k) => k.to)].filter(Array.isArray)) {
      const there = [...svg.querySelectorAll('[data-node]')].map((n) => [n, boxOf(n)]).filter(([, b]) => near(p, b, 1));
      there.sort(([, a], [, b]) => (a.r - a.l) * (a.b - a.t) - (b.r - b.l) * (b.b - b.t));
      if (there.length && !lit.includes(there[0][0])) lit.push(there[0][0]);
    }
    const all = [...svg.children].filter((el) => el !== layer && el.tagName !== 'defs');
    if (!lit.length) return all.forEach((el) => (el.style.opacity = ''));
    const boxes = lit.map(boxOf);
    const extra = [m.token, ...(m.also || [])].filter(Boolean).flatMap((k) => [k.from, k.to]).filter(Array.isArray);
    for (const el of all) {
      const b = boxOf(el), ends = endsOf(el), c = [(b.l + b.r) / 2, (b.t + b.b) / 2];
      const on =
        lit.some((n) => n === el || el.contains(n)) ||
        // The title of the drawing.
        (el.tagName === 'text' && b.b < 82) ||
        (ends
          ? ends.every((p) => boxes.some((x) => near(p, x, 14)) || extra.some((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 20)) && !boxes.some((x) => ends.every((p) => near(p, x, 0)) && x.r - x.l > 600)
          : boxes.some((x) => (c[0] > x.l - 6 && c[0] < x.r + 6 && c[1] > x.t - 20 && c[1] < x.b + 8) || (b.l <= x.l + 1 && b.t <= x.t + 1 && b.r >= x.r - 1 && b.b >= x.b - 1)));
      el.style.transition = still ? '' : 'opacity 0.35s ease';
      el.style.opacity = on ? '' : DIM;
    }
  }

  function token(svg, layer, k, place, still, leaves) {
    const go = () => {
      if (!layer.isConnected) return;
      const [x1, y1] = place(k.from), [x2, y2] = place(k.to), w = 16 + k.label.length * 7.2;
      const g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'anim-token');
      g.innerHTML = `<rect x="${-w / 2}" y="-12" width="${w}" height="24" rx="12" fill="${k.color}"/><text y="4.5" text-anchor="middle">${esc(k.label)}</text>`;
      g.style.transform = `translate(${still ? x2 : x1}px, ${still ? y2 : y1}px)`;
      layer.appendChild(g);
      if (still) return;
      g.getBoundingClientRect();
      g.style.transform = `translate(${x2}px, ${y2}px)`;
      if (leaves) timers(svg).push(setTimeout(() => g.classList.add('arrived'), TURN - 60));
    };
    if (still || !k.after) go();
    else timers(svg).push(setTimeout(go, k.after * TURN));
  }

  // Where the pointer rests on an object: its upper right corner, which no text uses.
  const spot = (svg, id, place) => {
    if (Array.isArray(id)) return id;
    const r = node(svg, id)?.querySelector('rect, ellipse');
    if (!r) return place(id);
    const b = boxOf(r);
    return [b.r - 7, b.t + 6];
  };
  function pointer(svg, layer, points, delay, still) {
    const g = document.createElementNS(NS, 'g'), color = pointerColor(), last = points[points.length - 1];
    g.setAttribute('class', 'anim-pointer');
    g.style.pointerEvents = 'none';
    g.innerHTML = `<circle r="15" fill="${color}" opacity="0.18"/><circle r="9" fill="${color}" opacity="0.32"/><circle r="5" fill="${color}"/>`;
    g.style.transform = `translate(${last[0]}px, ${last[1]}px)`;
    layer.appendChild(g);
    const from = svg.pointerWas || [380, 430];
    svg.pointerWas = last;
    if (still || !g.animate) return;
    const total = points.length * REACH + (points.length - 1) * REST, at = (p) => `translate(${p[0]}px, ${p[1]}px)`;
    const steps = [{ transform: at(from), offset: 0, easing: 'ease-in-out' }];
    points.forEach((p, i) => {
      steps.push({ transform: at(p), offset: (REACH * (i + 1) + REST * i) / total });
      if (i < points.length - 1) steps.push({ transform: at(p), offset: ((REACH + REST) * (i + 1)) / total, easing: 'ease-in-out' });
    });
    g.animate(steps, { duration: total, delay, fill: 'backwards' });
    if (delay) g.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, delay, fill: 'backwards' });
    // A few beats of the halo, so the eye finds it, and then it stays still.
    g.firstChild.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.7)' }, { transform: 'scale(1)' }], { duration: 1200, delay, iterations: Math.ceil(total / 1200) + 2 });
  }

  const timers = (svg) => (svg.focusTimers = svg.focusTimers || []);
  function stop(svg) {
    timers(svg).forEach(clearTimeout);
    svg.focusTimers = [];
  }
  function show(svg, layer, m, place, still) {
    stop(svg);
    light(svg, layer, m, still);
    const also = m.also || [], all = [m.token, ...also].filter(Boolean);
    const end = all.length ? Math.max(...all.map((k) => k.after || 0)) * TURN + TRAVEL : 0;
    // The page draws the first token: it leaves here when another one goes on from its place.
    const first = layer.querySelector(':scope > .anim-token');
    if (first && !still && also.some((k) => k.after && String(k.from) === String(m.token.to))) timers(svg).push(setTimeout(() => first.classList.add('arrived'), TURN - 60));
    also.forEach((k) => token(svg, layer, k, place, still, also.some((n) => (n.after || 0) > (k.after || 0) && String(n.from) === String(k.to))));
    if (m.show) {
      const g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'anim-show');
      g.innerHTML = m.show;
      layer.insertBefore(g, layer.querySelector('.anim-token'));
      if (!still && g.animate) g.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350, delay: end, fill: 'backwards' });
    }
    const targets = m.look && m.look.length ? m.look : all.length ? [] : (m.mark && m.mark.length ? m.mark : [m.at]).filter((x) => x !== undefined);
    if (targets.length) pointer(svg, layer, targets.map((id) => spot(svg, id, place)), end && end + 150, still);
  }
  function clear(svg) {
    stop(svg);
    delete svg.pointerWas;
    [...svg.children].forEach((el) => {
      el.style.opacity = '';
      el.style.transition = '';
    });
  }
  return { show, clear };
})();
