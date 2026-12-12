/* The learning history of a learner, on the published site: historial.html, at /historial for the
   learner who is signed in and at /u/<login> for a history made public. It reads the history from
   /api/history (or /api/history/u/<login>) and the lessons of every course from assets/courses.json,
   which site/scripts/build.mjs writes from each course's curriculum.

   What it draws: five numbers (complete lessons, labs, checkpoints, days with activity, the current
   streak), the progress of each course in time, the activity of each day, the last events, and
   every course lesson by lesson, with the same data as a table. A lesson is complete when its lab
   and its checkpoint are done. A mark kept before the history started has no date: it counts in the
   progress from the start of the history and is not an event. Colors: one per course, in the order
   of the home page; the activity and the lessons, one green from faint to full. */
(() => {
  const B = (en, es) => ({ en, es });
  const T = {
    eyebrow: B('Courses for learning complex technologies', 'Cursos para aprender tecnologías complejas'),
    languageLabel: B('Language', 'Idioma'),
    themeLabel: B('Appearance', 'Apariencia'),
    themeNames: { light: B('Light', 'Claro'), dark: B('Dark', 'Oscuro') },
    home: B('Home', 'Portada'),
    title: B('Learning history', 'Historial de aprendizaje'),
    since: B('since', 'desde el'),
    onGithub: B('on GitHub', 'en GitHub'),
    running: (n) => (n === 1 ? B('1 course under way', '1 curso en marcha') : B(`${n} courses under way`, `${n} cursos en marcha`)),
    who: B('Who sees it', 'Quién lo ve'),
    private: B('Private', 'Privado'),
    public: B('Public', 'Público'),
    copy: B('Copy', 'Copiar'),
    copied: B('Copied', 'Copiado'),
    shareOn: B('Public: anyone with the link sees this same page.', 'Público: cualquiera con el enlace ve esta misma página.'),
    shareOff: B('Private: only you see it, signed in. Make it public to share the link.', 'Privado: solo vos lo ves, con tu sesión. Hacelo público para compartir el enlace.'),
    lessons: B('complete lessons, in the courses under way', 'lecciones completas, en los cursos en marcha'),
    labs: B('labs done', 'laboratorios hechos'),
    quizzes: B('checkpoints passed', 'controles aprobados'),
    days: B('days with activity', 'días con actividad'),
    streak: B('current streak', 'racha actual'),
    of: B('of', 'de'),
    day: B('day', 'día'),
    daysUnit: B('days', 'días'),
    progressTitle: B('Progress by course', 'Avance por curso'),
    progressSub: B('Share of complete lessons, with their lab and their checkpoint, over time.', 'Porcentaje de lecciones completas, con su laboratorio y su control, en el tiempo.'),
    activityTitle: B('Activity by day', 'Actividad por día'),
    activitySub: B('Labs done and checkpoints passed each day, in the last twelve weeks.', 'Laboratorios hechos y controles aprobados cada día, en las últimas doce semanas.'),
    less: B('less', 'menos'),
    more: B('more', 'más'),
    noActivity: B('no activity', 'sin actividad'),
    event: B('event', 'evento'),
    eventsUnit: B('events', 'eventos'),
    lastTitle: B('Latest', 'Lo último'),
    lastSub: B('Each event, with its date.', 'Cada evento, con su fecha.'),
    noEvents: B('No events yet: the history starts with the next lab or checkpoint you complete.', 'Todavía no hay eventos: el historial empieza con el próximo laboratorio o control que completes.'),
    lab: B('lab', 'laboratorio'),
    quiz: B('checkpoint', 'control'),
    lessonTitle: B('Each course, lesson by lesson', 'Cada curso, lección por lección'),
    lessonSub: B('One square per lesson, grouped by unit: faint when it has its lab or its checkpoint, full when it has both.', 'Un cuadrado por lección, agrupadas por unidad: tenue si tiene el laboratorio o el control, intenso si tiene los dos.'),
    none: B('not started', 'sin empezar'),
    one: B('lab or checkpoint', 'laboratorio o control'),
    both: B('both', 'los dos'),
    table: B('See the data as a table', 'Ver los datos como tabla'),
    course: B('Course', 'Curso'),
    noCourses: B('No course under way yet.', 'Todavía no hay cursos en marcha.'),
    footer: B('This page shows the labs marked as done and the checkpoints passed in each course, with the date they happened. Nothing else.', 'Esta página muestra los laboratorios marcados como hechos y los controles aprobados en cada curso, con la fecha en que pasó. Nada más.'),
    signedOut: B('Sign in with GitHub, from the home page, to keep your history.', 'Entrá con GitHub, desde la portada, para llevar tu historial.'),
    signIn: B('Sign in with GitHub', 'Entrá con GitHub'),
    notFound: B('This history does not exist or is not public.', 'Este historial no existe o no es público.'),
    unavailable: B('The history is not available on this site.', 'El historial no está disponible en este sitio.'),
  };
  let lang = 'en';
  try {
    const asked = new URLSearchParams(location.search).get('lang');
    const saved = localStorage.getItem('prumathe-site-language');
    const browser = (navigator.language || '').toLowerCase().startsWith('es') ? 'es' : 'en';
    lang = ['en', 'es'].includes(asked) ? asked : ['en', 'es'].includes(saved) ? saved : browser;
  } catch {}
  const L = (v) => v[lang];
  const e = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const mark =
    '<svg viewBox="99 21 142 298" aria-hidden="true"><path d="M131 313V133C176 133 217 159 217 199" fill="none" stroke="var(--green)" stroke-width="36" stroke-linecap="butt" stroke-linejoin="round"/><path d="M131 27C103 59 105 91 131 117C157 91 159 59 131 27Z" fill="var(--orange)"/></svg>';
  const DAY = 86400000;
  const local = (ms) => {
    const d = new Date(ms);
    return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  };
  const fmt = (ms, opt = { day: 'numeric', month: 'short' }) => new Date(ms).toLocaleDateString(lang === 'es' ? 'es-AR' : 'en-GB', opt);
  const pub = location.pathname.match(/^\/u\/([A-Za-z0-9-]{1,39})\/?$/)?.[1];
  let data = null, meta = null, failure = null;

  function header() {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light', other = theme === 'light' ? 'dark' : 'light';
    return `<header class="top"><a class="brand" href="/?lang=${lang}">${mark}<span><strong>Prumathe</strong><small>${e(L(T.eyebrow))}</small></span></a><div class="controls"><div class="switch" role="group" aria-label="${e(L(T.languageLabel))}"><button type="button" data-lang="en" class="${lang === 'en' ? 'on' : ''}" aria-pressed="${lang === 'en'}">EN</button><button type="button" data-lang="es" class="${lang === 'es' ? 'on' : ''}" aria-pressed="${lang === 'es'}">ES</button></div><button type="button" class="ghost" data-theme-toggle aria-label="${e(L(T.themeLabel))}: ${e(L(T.themeNames[other]))}">${e(L(T.themeNames[other]))}</button></div></header>`;
  }

  // What the history says, computed once per drawing.
  function facts() {
    const courses = meta.courses.map((c, i) => ({ ...c, color: `var(--c${i + 1})`, progress: data.progress[c.slug] || {} }));
    const now = Date.now(), since = data.since || (data.events[0]?.at ?? now);
    const at = {};
    for (const ev of data.events) at[`${ev.course}:${ev.lesson}:${ev.mark}`] = ev.at;
    // When a lesson became complete: the later of its two marks; a mark of unknown date counts from the start.
    const doneAt = (c, slug) => {
      const m = c.progress[slug] || {};
      if (!m.lab || !m.quiz) return null;
      return Math.max(at[`${c.slug}:${slug}:lab`] ?? since, at[`${c.slug}:${slug}:quiz`] ?? since);
    };
    for (const c of courses) {
      c.complete = c.lessons.filter((l) => doneAt(c, l.slug) !== null).length;
      c.started = Object.keys(c.progress).length > 0;
      c.doneTimes = c.lessons.map((l) => doneAt(c, l.slug)).filter((t) => t !== null);
    }
    const perDay = {};
    for (const ev of data.events) perDay[local(ev.at)] = (perDay[local(ev.at)] || 0) + 1;
    let streak = 0;
    for (let d = local(now) - (perDay[local(now)] ? 0 : DAY); perDay[d]; d -= DAY) streak++;
    const count = (k) => courses.reduce((n, c) => n + Object.values(c.progress).filter((m) => m[k]).length, 0);
    return {
      courses, now, since, perDay, streak,
      // Out of the lessons of the courses under way: a course not started says nothing about the learner.
      total: courses.filter((c) => c.started).reduce((n, c) => n + c.lessons.length, 0),
      complete: courses.reduce((n, c) => n + c.complete, 0),
      labs: count('lab'),
      quizzes: count('quiz'),
      activeDays: Object.keys(perDay).length,
      spanDays: Math.max(1, Math.round((local(now) - local(since)) / DAY) + 1),
    };
  }

  function tiles(f) {
    const t = [
      [f.complete, f.total ? `${L(T.of)} ${f.total}` : '', L(T.lessons)],
      [f.labs, '', L(T.labs)],
      [f.quizzes, '', L(T.quizzes)],
      [f.activeDays, `${L(T.of)} ${f.spanDays}`, L(T.days)],
      [f.streak, f.streak === 1 ? L(T.day) : L(T.daysUnit), L(T.streak)],
    ];
    return `<div class="hist-tiles">${t.map(([n, of, lab]) => `<div class="hist-tile"><span class="n">${n}</span> <span class="of">${e(of)}</span><span class="lab">${e(lab)}</span></div>`).join('')}</div>`;
  }

  // Progress in time: one line per course under way, named at its end when there is room.
  function lines(f, width) {
    const started = f.courses.filter((c) => c.started);
    if (!started.length) return `<p class="hist-empty">${e(L(T.noCourses))}</p>`;
    const end = f.now, begin = Math.min(local(f.since), local(end) - 6 * DAY);
    const span = end - begin, step = span > 60 * DAY ? 7 * DAY : DAY;
    const times = [];
    for (let t = begin; t < end; t += step) times.push(t);
    times.push(end);
    const W = Math.max(320, width), H = W < 600 ? 220 : 300, Lm = 44, R = W < 600 ? 16 : 180, Tm = 14, Bm = 30;
    const x = (t) => Lm + ((t - begin) / span) * (W - Lm - R), y = (p) => Tm + (1 - p / 100) * (H - Tm - Bm);
    const series = started.map((c) => ({ c, pts: times.map((t) => [t, (c.doneTimes.filter((d) => d <= t).length / c.lessons.length) * 100]) }));
    let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${e(L(T.progressTitle))}">`;
    for (const p of [0, 25, 50, 75, 100]) s += `<line x1="${Lm}" x2="${W - R}" y1="${y(p)}" y2="${y(p)}" stroke="var(--grid)"/><text class="axis" x="${Lm - 8}" y="${y(p) + 4}" text-anchor="end">${p}%</text>`;
    const ticks = W < 600 ? 3 : 6;
    for (let i = 0; i <= ticks; i++) {
      const t = begin + (span * i) / ticks;
      s += `<text class="axis" x="${x(t)}" y="${H - 8}" text-anchor="${i === 0 ? 'start' : i === ticks ? 'end' : 'middle'}">${e(fmt(t))}</text>`;
    }
    for (const se of series) {
      s += `<polyline fill="none" stroke="${se.c.color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" points="${se.pts.map(([t, p]) => `${x(t).toFixed(1)},${y(p).toFixed(1)}`).join(' ')}"/>`;
      const [lt, lp] = se.pts[se.pts.length - 1];
      s += `<circle cx="${x(lt)}" cy="${y(lp)}" r="5" fill="${se.c.color}" stroke="var(--white)" stroke-width="2"/>`;
      if (R > 100) s += `<text x="${x(lt) + 12}" y="${y(lp) + 4}" font-size="13"><tspan font-weight="600">${e(L(se.c.title))}</tspan> <tspan fill="var(--muted)">${Math.round(lp)}%</tspan></text>`;
    }
    s += `<line class="hist-cross" x1="0" x2="0" y1="${Tm}" y2="${H - Bm}" stroke="var(--muted)" stroke-dasharray="3 3" visibility="hidden"/><rect class="hist-hit" x="${Lm}" y="${Tm}" width="${W - Lm - R}" height="${H - Tm - Bm}" fill="transparent"/></svg>`;
    lines.state = { series, times, x, W, Lm, R };
    return `<div class="hist-plot">${s}<div class="hist-tip" hidden></div></div><div class="hist-legend">${series.map((se) => `<span><i style="background:${se.c.color}"></i>${e(L(se.c.title))}</span>`).join('')}</div>`;
  }
  function bindLines(root) {
    const plot = root.querySelector('.hist-plot');
    if (!plot || !lines.state) return;
    const { series, times, x, W } = lines.state;
    const hit = plot.querySelector('.hist-hit'), cross = plot.querySelector('.hist-cross'), tip = plot.querySelector('.hist-tip');
    hit.addEventListener('pointermove', (ev) => {
      const svg = plot.querySelector('svg').getBoundingClientRect(), px = ((ev.clientX - svg.left) / svg.width) * W;
      let k = 0;
      times.forEach((t, i) => Math.abs(x(t) - px) < Math.abs(x(times[k]) - px) && (k = i));
      cross.setAttribute('x1', x(times[k]));
      cross.setAttribute('x2', x(times[k]));
      cross.setAttribute('visibility', 'visible');
      tip.innerHTML = `<strong>${e(fmt(times[k]))}</strong>` + series.map((se) => `<br><span style="color:${se.c.color}">●</span> ${e(L(se.c.title))}: ${Math.round(se.pts[k][1])}%`).join('');
      tip.hidden = false;
      const box = plot.getBoundingClientRect();
      tip.style.left = Math.max(0, Math.min(box.width - tip.offsetWidth, ev.clientX - box.left + 14)) + 'px';
      tip.style.top = ev.clientY - box.top - 10 + 'px';
    });
    hit.addEventListener('pointerleave', () => {
      tip.hidden = true;
      cross.setAttribute('visibility', 'hidden');
    });
  }

  // Activity by day: the last twelve weeks, a column per week, Monday on top.
  function activity(f) {
    const today = local(f.now), monday = today - ((new Date(today).getDay() + 6) % 7) * DAY, first = monday - 11 * 7 * DAY;
    const cell = 26, gap = 5, left = 34, top = 22;
    const names = lang === 'es' ? ['lun', '', 'mié', '', 'vie', '', 'dom'] : ['Mon', '', 'Wed', '', 'Fri', '', 'Sun'];
    const W = left + 12 * (cell + gap), H = top + 7 * (cell + gap);
    let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" style="max-width:100%" role="img" aria-label="${e(L(T.activityTitle))}">`;
    names.forEach((d, i) => (s += `<text class="axis" x="0" y="${top + i * (cell + gap) + 17}">${d}</text>`));
    let lastMonth = -1;
    for (let w = 0; w < 12; w++) {
      const colStart = first + w * 7 * DAY, month = new Date(colStart).getMonth();
      if (month !== lastMonth) {
        s += `<text class="axis" x="${left + w * (cell + gap)}" y="12">${e(fmt(colStart, { month: 'short' }))}</text>`;
        lastMonth = month;
      }
      for (let d = 0; d < 7; d++) {
        const t = colStart + d * DAY;
        if (t > today) continue;
        const n = f.perDay[t] || 0, step = n === 0 ? 0 : n === 1 ? 2 : n === 2 ? 3 : n <= 4 ? 4 : 5;
        const tip = `${fmt(t)}: ${n ? `${n} ${n === 1 ? L(T.event) : L(T.eventsUnit)}` : L(T.noActivity)}`;
        s += `<rect x="${left + w * (cell + gap)}" y="${top + d * (cell + gap)}" width="${cell}" height="${cell}" rx="5" fill="var(--h${step})"${t === today ? ' stroke="var(--ink)" stroke-width="1.5"' : ''} data-tip="${e(tip)}"/>`;
      }
    }
    s += '</svg>';
    return `<div class="hist-heat">${s}<div class="hist-tip" hidden></div></div><div class="hist-key">${e(L(T.less))} <span style="background:var(--h0)"></span><span style="background:var(--h2)"></span><span style="background:var(--h3)"></span><span style="background:var(--h4)"></span><span style="background:var(--h5)"></span> ${e(L(T.more))}</div>`;
  }
  function bindActivity(root) {
    const heat = root.querySelector('.hist-heat');
    if (!heat) return;
    const tip = heat.querySelector('.hist-tip');
    heat.addEventListener('pointerover', (ev) => {
      const t = ev.target.dataset?.tip;
      if (!t) return void (tip.hidden = true);
      tip.textContent = t;
      tip.hidden = false;
      const r = ev.target.getBoundingClientRect(), b = heat.getBoundingClientRect();
      tip.style.left = Math.max(0, Math.min(b.width - tip.offsetWidth, r.left - b.left)) + 'px';
      tip.style.top = r.top - b.top - 34 + 'px';
    });
    heat.addEventListener('pointerleave', () => (tip.hidden = true));
  }

  function latest(f) {
    const byCourse = Object.fromEntries(f.courses.map((c) => [c.slug, c]));
    const evs = data.events.filter((ev) => byCourse[ev.course]).slice(-8).reverse();
    if (!evs.length) return `<p class="hist-empty">${e(L(T.noEvents))}</p>`;
    return `<ul class="hist-events">${evs
      .map((ev) => {
        const c = byCourse[ev.course], i = c.lessons.findIndex((l) => l.slug === ev.lesson), l = c.lessons[i];
        const name = l ? `${String(i).padStart(2, '0')} ${L(l.title)}` : ev.lesson;
        return `<li><time datetime="${new Date(ev.at).toISOString()}">${e(fmt(ev.at))}</time><span><i style="background:${c.color}"></i>${e(name)}<small>${e(L(c.title))}</small></span><span class="what ${ev.mark === 'lab' ? 'lab' : ''}">${e(ev.mark === 'lab' ? L(T.lab) : L(T.quiz))}</span></li>`;
      })
      .join('')}</ul>`;
  }

  function byLesson(f) {
    const rows = f.courses
      .map((c) => {
        let cells = '', xx = 0, prev = 0;
        const s = 12, g = 3, ug = 9;
        c.lessons.forEach((l, i) => {
          if (i && l.unit !== prev) xx += ug - g;
          prev = l.unit;
          const m = c.progress[l.slug] || {}, st = (m.lab ? 1 : 0) + (m.quiz ? 1 : 0);
          const what = st === 2 ? L(T.both) : st === 1 ? L(T.one) : L(T.none);
          cells += `<rect x="${xx}" y="0" width="${s}" height="${s}" rx="2.5" fill="var(--${st === 2 ? 'h5' : st === 1 ? 'h2' : 'h0'})"><title>${e(`${String(i).padStart(2, '0')} ${L(l.title)}: ${what}`)}</title></rect>`;
          xx += s + g;
        });
        return `<div class="hist-row${c.started ? '' : ' idle'}"><span class="name"><i style="background:${c.color}"></i>${e(L(c.title))}</span><svg class="cells" viewBox="0 0 ${xx} 12" width="${xx}" height="12" role="img" aria-label="${e(L(c.title))}: ${c.complete} ${e(L(T.of))} ${c.lessons.length}">${cells}</svg><span class="count">${c.complete} / ${c.lessons.length}</span></div>`;
      })
      .join('');
    const table = `<table><tr><th>${e(L(T.course))}</th><th>${e(L(T.lessons))}</th><th>${e(L(T.labs))}</th><th>${e(L(T.quizzes))}</th></tr>${f.courses
      .map((c) => `<tr><td>${e(L(c.title))}</td><td>${c.complete} ${e(L(T.of))} ${c.lessons.length}</td><td>${Object.values(c.progress).filter((m) => m.lab).length}</td><td>${Object.values(c.progress).filter((m) => m.quiz).length}</td></tr>`)
      .join('')}</table>`;
    return `<div class="hist-rows">${rows}</div><div class="hist-key"><span style="background:var(--h0)"></span> ${e(L(T.none))} &nbsp; <span style="background:var(--h2)"></span> ${e(L(T.one))} &nbsp; <span style="background:var(--h5)"></span> ${e(L(T.both))}</div><details class="hist-table"><summary>${e(L(T.table))}</summary>${table}</details>`;
  }

  function share() {
    const link = `https://prumathe.com/u/${data.login}`;
    return `<div class="hist-share"><div class="seg" role="group" aria-label="${e(L(T.who))}"><button type="button" data-public="false" class="${data.public ? '' : 'on'}" aria-pressed="${!data.public}">${e(L(T.private))}</button><button type="button" data-public="true" class="${data.public ? 'on' : ''}" aria-pressed="${data.public}">${e(L(T.public))}</button></div><div class="link${data.public ? '' : ' off'}"><code>${e(link.replace('https://', ''))}</code><button class="btn" type="button" data-copy="${e(link)}" ${data.public ? '' : 'disabled'}>${e(L(T.copy))}</button></div><small>${e(L(data.public ? T.shareOn : T.shareOff))}</small></div>`;
  }

  function card(title, sub, body, cls = '') {
    return `<section class="hist-card ${cls}"><h2>${e(L(title))}</h2><p class="sub">${e(L(sub))}</p>${body}</section>`;
  }

  function render() {
    document.documentElement.lang = lang === 'es' ? 'es' : 'en';
    document.title = `${L(T.title)} · Prumathe`;
    const app = document.getElementById('app');
    if (!data) {
      const msg = failure === 'out' ? `<p>${e(L(T.signedOut))}</p><p><a class="btn primary" href="/api/auth/login?return=${encodeURIComponent('/historial?lang=' + lang)}">${e(L(T.signIn))}</a></p>` : failure ? `<p class="hist-error" role="alert"><span aria-hidden="true">⚠</span> ${e(L(failure === 'missing' ? T.notFound : T.unavailable))}</p>` : '';
      app.innerHTML = `<div class="page history">${header()}<main id="main" class="hist-head"><div><h1>${e(L(T.title))}</h1>${msg}</div></main></div>`;
      bindHeader();
      return;
    }
    const f = facts();
    const width = Math.min(document.documentElement.clientWidth - 48, 72 * 16 - 48) - 46;
    const running = f.courses.filter((c) => c.started).length;
    app.innerHTML = `<div class="page history">${header()}<main id="main"><section class="hist-head"><div><h1>${e(L(T.title))}</h1><p class="who"><a href="https://github.com/${e(data.login)}" rel="noopener noreferrer">${e(data.login)}</a> ${e(L(T.onGithub))} · ${e(L(T.since))} ${e(fmt(f.since, { day: 'numeric', month: 'long', year: 'numeric' }))} · ${e(L(T.running(running)))}</p></div>${data.own ? share() : ''}</section>${tiles(f)}${card(T.progressTitle, T.progressSub, lines(f, width))}<div class="hist-grid2">${card(T.activityTitle, T.activitySub, activity(f))}${card(T.lastTitle, T.lastSub, latest(f))}</div>${card(T.lessonTitle, T.lessonSub, byLesson(f))}</main><footer class="hist-foot">${e(L(T.footer))}</footer></div>`;
    bindHeader();
    bindLines(app);
    bindActivity(app);
    app.querySelectorAll('[data-public]').forEach((b) =>
      b.addEventListener('click', () => {
        const value = b.dataset.public === 'true';
        if (value === data.public) return;
        fetch('/api/history', { method: 'PUT', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ public: value }) })
          .then((r) => (r.ok ? r.json() : null))
          .then((r) => {
            if (r) data.public = r.public;
            render();
          })
          .catch(() => {});
      }),
    );
    app.querySelector('[data-copy]')?.addEventListener('click', (ev) => {
      const b = ev.currentTarget;
      navigator.clipboard?.writeText(b.dataset.copy).then(() => (b.textContent = L(T.copied)), () => {});
    });
  }
  function bindHeader() {
    document.querySelectorAll('[data-lang]').forEach((b) =>
      b.addEventListener('click', () => {
        lang = b.dataset.lang;
        try {
          localStorage.setItem('prumathe-site-language', lang);
        } catch {}
        history.replaceState(null, '', `${location.pathname}?lang=${lang}`);
        render();
      }),
    );
    document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
      const r = document.documentElement;
      r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('prumathe-site-theme', r.dataset.theme);
      } catch {}
      render();
    });
  }

  render();
  Promise.all([
    fetch(pub ? `/api/history/u/${pub}` : '/api/history', { credentials: 'same-origin' }),
    fetch('/assets/courses.json'),
  ])
    .then(async ([h, c]) => {
      if (h.status === 401) failure = 'out';
      else if (h.status === 404) failure = 'missing';
      else if (!h.ok || !c.ok) failure = 'unavailable';
      else {
        data = await h.json();
        meta = await c.json();
      }
    })
    .catch(() => (failure = 'unavailable'))
    .finally(render);
  let resized = 0;
  addEventListener('resize', () => {
    clearTimeout(resized);
    resized = setTimeout(() => data && render(), 200);
  });
})();
