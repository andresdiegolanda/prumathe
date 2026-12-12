/* The progress of a learner on the server, on the published site only. site/scripts/build.mjs
   adds this script to every page of each course, with the course and the key under which the
   course keeps its progress in the browser (data-course, data-key), and to the home page, which
   shows the account panel in the element marked data-account.

   The browser stays the base: a course writes its progress there, as it does when opened from a
   folder. When the learner is signed in, this script joins that progress with the one kept on the
   server, in both directions: a mark done in either place stays done. If the server brought marks
   that this browser did not have, the page is drawn again once, from the joined progress. A change
   that the course writes is sent as such, and the server dates it in the history; what the browser
   had when the page opened is sent as a join (join: true), with no date. On a course page it also
   puts in the header where the progress goes: the GitHub user, with the way to the history, or
   the way to sign in. Without a server that answers /api (a local copy, or a site where sign-in
   is not set up), it does nothing. */
(() => {
  // Only a page served over the network can reach a server.
  if (!/^https?:$/.test(location.protocol)) return;
  const me = document.currentScript;
  const course = me?.dataset.course, key = me?.dataset.key;
  const api = (path, init = {}) => fetch('/api/' + path, { credentials: 'same-origin', ...init, headers: { 'Content-Type': 'application/json', ...(init.headers || {}) } });
  const read = () => {
    try {
      return JSON.parse(localStorage.getItem(key) || '{}') || {};
    } catch {
      return {};
    }
  };
  const marks = (p) => Object.entries(p || {}).flatMap(([slug, m]) => Object.entries(m || {}).filter(([, v]) => v === true).map(([k]) => slug + ':' + k));
  let signedIn = false;

  // A course page: every change the course writes is sent, a moment later, to be joined.
  if (course && key) {
    let timer = 0;
    const send = (keepalive = false, join = false) => {
      clearTimeout(timer);
      if (signedIn) api('progress/' + course, { method: 'PUT', body: JSON.stringify({ progress: read(), join }), keepalive }).catch(() => {});
    };
    const write = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) {
      write.call(this, k, v);
      if (this === localStorage && k === key && signedIn) {
        clearTimeout(timer);
        timer = setTimeout(send, 800);
      }
    };
    addEventListener('pagehide', () => timer && send(true));
    // The header of the course says where the progress goes: with a session, the user name and the
    // way to the history; without one, the way to sign in, back to this same page. The course draws
    // its header again on every change, so the mark is put back each time.
    const badge = (login) => {
      const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
      const css = document.createElement('style');
      css.textContent =
        '.pm-account{display:inline-flex;align-items:center;gap:7px;white-space:nowrap}' +
        '.pm-account i{flex:none;width:8px;height:8px;border-radius:50%;border:1.5px solid currentColor;opacity:.6}' +
        '.pm-account.in i{background:var(--green,#21664e);border-color:var(--green,#21664e);opacity:1}' +
        '@media (max-width:760px){.pm-account span{display:none}}';
      document.head.append(css);
      const put = () => {
        const bar = document.querySelector('header .header-actions');
        if (!bar || bar.querySelector('.pm-account')) return;
        const es = (document.documentElement.lang || '').startsWith('es');
        const a = document.createElement('a');
        a.className = 'btn pm-account' + (login ? ' in' : '');
        a.href = login ? `/historial?lang=${es ? 'es' : 'en'}` : `/api/auth/login?return=${encodeURIComponent(location.pathname + location.search)}`;
        a.title = login
          ? es ? `Entraste como ${login}: tu progreso se guarda en el servidor. Abrí tu historial.` : `Signed in as ${login}: your progress is kept on the server. Open your history.`
          : es ? 'Tu progreso se guarda solo en este navegador. Entrá con GitHub para guardarlo también en el servidor.' : 'Your progress is kept only in this browser. Sign in with GitHub to keep it on the server too.';
        a.setAttribute('aria-label', a.title);
        a.innerHTML = `<i aria-hidden="true"></i><span>${login ? esc(login) : es ? 'Entrá con GitHub' : 'Sign in with GitHub'}</span>`;
        bar.prepend(a);
      };
      put();
      new MutationObserver(put).observe(document.body, { childList: true, subtree: true });
    };
    api('me')
      .then((r) => (r.ok ? r.json() : null))
      .then((who) => {
        if (who?.available) badge(who.login || '');
        return who?.login ? api('progress/' + course) : null;
      })
      .then((r) => (r?.ok ? r.json() : null))
      .then((server) => {
        if (!server) return;
        signedIn = true;
        const local = read(), joined = structuredClone(local);
        for (const [slug, m] of Object.entries(server.progress || {})) joined[slug] = { ...joined[slug], ...m };
        const fresh = marks(server.progress).filter((x) => !marks(local).includes(x));
        if (marks(local).some((x) => !marks(server.progress).includes(x))) send(false, true);
        if (!fresh.length) return;
        write.call(localStorage, key, JSON.stringify(joined));
        const once = 'prumathe-joined-' + course;
        if (!sessionStorage.getItem(once)) {
          sessionStorage.setItem(once, '1');
          location.reload();
        }
      })
      .catch(() => {});
    return;
  }

  // The home page: the account panel, drawn again whenever the page draws itself again.
  const T = {
    en: {
      title: 'Your progress',
      out: 'Each course keeps your progress in this browser. Sign in with GitHub to find it in any browser, and to keep the history of what you learn, with charts, private or public with a link of your own.',
      signIn: 'Sign in with GitHub',
      in: (login) => `Signed in as ${login}. Your progress in every course is kept on the server, joined with the progress of each browser where you sign in, and your history keeps each lab and checkpoint you complete, with its date.`,
      history: 'Your history',
      signOut: 'Sign out',
      erase: 'Erase what the server keeps',
      sure: 'Click again to erase it all',
      privacy: 'What is kept, and why',
      notice: [
        'Signing in is optional. Without it, the courses keep your progress only in your browser, and nothing reaches the server.',
        'When you sign in, the server of the courses keeps your GitHub numeric id and user name, to recognize you, and, for each course, which labs and checkpoints you marked as done and when, to show them in any browser and in your history. It keeps nothing else from GitHub: no email, no repositories, no access token. A cookie keeps your session for 30 days.',
        'Your history is private: only you see it, signed in. If you make it public, anyone with its link sees your GitHub user name and that same history; you can make it private again at any time.',
        'The data are stored in a Cloudflare D1 database in the European Union. They are not shared, sold or used for anything else.',
        'The button above erases everything the server keeps about you, at once. For any question, write to prumathe01@gmail.com. Prumathe is run by Andrés Landa.',
      ],
    },
    es: {
      title: 'Tu progreso',
      out: 'Cada curso guarda tu progreso en este navegador. Entrá con GitHub para encontrarlo en cualquier navegador y llevar el historial de lo que aprendés, con gráficas, privado o público con un enlace propio.',
      signIn: 'Entrá con GitHub',
      in: (login) => `Entraste como ${login}. Tu progreso en cada curso se guarda en el servidor y se junta con el de cada navegador donde entres, y tu historial guarda cada laboratorio y cada control que completás, con su fecha.`,
      history: 'Tu historial',
      signOut: 'Cerrá la sesión',
      erase: 'Borrá lo que guarda el servidor',
      sure: 'Hacé clic de nuevo para borrar todo',
      privacy: 'Qué se guarda y para qué',
      notice: [
        'Entrar es opcional. Sin entrar, los cursos guardan tu progreso solo en tu navegador, y nada llega al servidor.',
        'Cuando entrás, el servidor de los cursos guarda tu id numérico y tu nombre de usuario de GitHub, para reconocerte, y, de cada curso, qué laboratorios y controles marcaste como hechos y cuándo, para mostrarlos en cualquier navegador y en tu historial. No guarda nada más de GitHub: ni email, ni repositorios, ni token de acceso. Una cookie mantiene tu sesión 30 días.',
        'Tu historial es privado: solo lo ves vos, con tu sesión. Si lo hacés público, cualquiera con su enlace ve tu nombre de usuario de GitHub y ese mismo historial; podés volver a hacerlo privado cuando quieras.',
        'Los datos se guardan en una base Cloudflare D1 en la Unión Europea. No se comparten, no se venden ni se usan para otra cosa.',
        'El botón de arriba borra de una vez todo lo que el servidor guarda de vos. Para cualquier consulta, escribí a prumathe01@gmail.com. Prumathe está a cargo de Andrés Landa.',
      ],
    },
  };
  const e = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  let state = null;
  function draw() {
    const box = document.querySelector('[data-account]');
    if (!box || !state || box.dataset.drawn === state.mode + document.documentElement.lang) return;
    const t = T[document.documentElement.lang === 'es' ? 'es' : 'en'];
    const notice = `<details class="account-privacy"><summary>${t.privacy}</summary>${t.notice.map((p) => `<p>${e(p)}</p>`).join('')}</details>`;
    box.innerHTML =
      state.mode === 'in'
        ? `<div class="section-head"><span class="eyebrow">${t.title}</span><p>${e(t.in(state.login))}</p></div><div class="account-actions"><a class="btn primary" href="/historial?lang=${document.documentElement.lang === 'es' ? 'es' : 'en'}">${t.history} →</a><button type="button" class="btn" data-account-out>${t.signOut}</button><button type="button" class="btn" data-account-erase>${t.erase}</button></div>${notice}`
        : `<div class="section-head"><span class="eyebrow">${t.title}</span><p>${t.out}</p></div><div class="account-actions"><a class="btn primary" href="/api/auth/login?return=${encodeURIComponent(location.pathname + location.search)}">${t.signIn}</a></div>${notice}`;
    box.hidden = false;
    box.dataset.drawn = state.mode + document.documentElement.lang;
    box.querySelector('[data-account-out]')?.addEventListener('click', () => api('auth/logout', { method: 'POST' }).finally(() => location.reload()));
    box.querySelector('[data-account-erase]')?.addEventListener('click', (ev) => {
      const b = ev.currentTarget;
      if (!b.dataset.sure) {
        b.dataset.sure = '1';
        b.textContent = t.sure;
        return;
      }
      api('me', { method: 'DELETE' }).finally(() => location.reload());
    });
  }
  api('me')
    .then((r) => (r.ok ? r.json() : null))
    .then((who) => {
      // No answer, or sign-in not set up on this site: no panel.
      if (!who?.available) return;
      state = who.login ? { mode: 'in', login: who.login } : { mode: 'out' };
      draw();
    })
    .catch(() => {});
  new MutationObserver(draw).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['lang'] });
})();
