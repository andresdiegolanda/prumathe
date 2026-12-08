/* The Worker of the published site. Every file of site/dist is served by the assets layer; only the
   addresses under /api reach this code (run_worker_first in wrangler.jsonc). They keep the progress
   of each course for the learners who sign in with GitHub:

     GET    /api/auth/login?return=/path   starts the sign-in at GitHub
     GET    /api/auth/callback             GitHub comes back here; a session cookie is set
     POST   /api/auth/logout               ends the session
     GET    /api/me                        whether sign-in is available, and who is signed in
     DELETE /api/me                        erases the learner and everything kept about them
     GET    /api/progress/<course>         the progress kept for a course
     PUT    /api/progress/<course>         joins the progress of the browser with the one kept

   What is kept, in the D1 database DB: the GitHub numeric id and login, the progress of each course
   (which labs and checkpoints are done) and the sessions, by a hash of their token. No email, no
   access token: the token GitHub gives is used once, to ask who signed in, and dropped.
   Progress is joined, never replaced: a mark that is done in the browser or on the server stays
   done. Sign-in needs the secret GITHUB_CLIENT_SECRET; without it, /api/me says that sign-in is not
   available, the rest of /api answers 503, and the site works as before, with the progress in each
   browser. */

const SITE = 'https://prumathe.com';
const CALLBACK = SITE + '/api/auth/callback';
const SESSION_DAYS = 30;
const MAX_BODY = 32 * 1024;

const SCHEMA = [
  'CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, login TEXT NOT NULL, created_at TEXT NOT NULL)',
  'CREATE TABLE IF NOT EXISTS sessions (token_hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL, expires_at INTEGER NOT NULL)',
  'CREATE TABLE IF NOT EXISTS progress (user_id INTEGER NOT NULL, course TEXT NOT NULL, data TEXT NOT NULL, updated_at TEXT NOT NULL, PRIMARY KEY (user_id, course))',
];
let ready = false;
async function schema(env) {
  if (ready) return;
  await env.DB.batch(SCHEMA.map((s) => env.DB.prepare(s)));
  ready = true;
}

const json = (body, status = 200, headers = {}) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers } });
const cookies = (request) =>
  Object.fromEntries(
    (request.headers.get('Cookie') || '')
      .split(';')
      .map((c) => c.trim())
      .filter((c) => c.includes('='))
      .map((c) => [c.slice(0, c.indexOf('=')), c.slice(c.indexOf('=') + 1)]),
  );
const cookie = (name, value, maxAge, path = '/') => `${name}=${value}; Path=${path}; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`;
const random = () => {
  const b = crypto.getRandomValues(new Uint8Array(32));
  return btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const sha256 = async (s) => {
  const d = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
  return [...d].map((x) => x.toString(16).padStart(2, '0')).join('');
};
// A place on this site to come back to after signing in: a path, never another site.
const back = (p) => (typeof p === 'string' && p.startsWith('/') && !p.startsWith('//') && !p.includes('\\') && p.length < 300 ? p : '/');

// A progress object, cleaned: lesson slugs, and for each one only the marks that are true.
function clean(progress) {
  const out = {};
  if (!progress || typeof progress !== 'object' || Array.isArray(progress)) return out;
  for (const [slug, marks] of Object.entries(progress).slice(0, 300)) {
    if (!/^[a-z0-9-]{1,80}$/.test(slug) || !marks || typeof marks !== 'object') continue;
    const kept = {};
    for (const [k, v] of Object.entries(marks)) if (/^[a-z]{1,16}$/.test(k) && v === true) kept[k] = true;
    if (Object.keys(kept).length) out[slug] = kept;
  }
  return out;
}
function join(a, b) {
  const out = clean(a);
  for (const [slug, marks] of Object.entries(clean(b))) out[slug] = { ...out[slug], ...marks };
  return out;
}

async function user(request, env) {
  const token = cookies(request).pm_session;
  if (!token) return null;
  const row = await env.DB.prepare('SELECT u.id, u.login, s.expires_at FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ?')
    .bind(await sha256(token))
    .first();
  if (!row || row.expires_at < Date.now()) return null;
  return { id: row.id, login: row.login };
}

function login(env, url) {
  // Sign-in lives on the main address, the only one GitHub sends learners back to.
  if (url.origin !== SITE) return Response.redirect(SITE + url.pathname + url.search, 302);
  const state = random();
  const to = new URL('https://github.com/login/oauth/authorize');
  to.searchParams.set('client_id', env.GITHUB_CLIENT_ID);
  to.searchParams.set('redirect_uri', CALLBACK);
  to.searchParams.set('state', state);
  to.searchParams.set('allow_signup', 'true');
  const headers = new Headers({ Location: to.toString() });
  headers.append('Set-Cookie', cookie('pm_oauth', `${state}.${encodeURIComponent(back(url.searchParams.get('return')))}`, 600, '/api/auth'));
  return new Response(null, { status: 302, headers });
}

async function callback(env, url, request) {
  // The state is base64url, with no dot: what follows the first dot is the page to come back to.
  const raw = cookies(request).pm_oauth || '';
  const state = raw.slice(0, Math.max(0, raw.indexOf('.')));
  const to = raw.slice(raw.indexOf('.') + 1);
  if (!state || url.searchParams.get('state') !== state || !url.searchParams.get('code')) return json({ error: 'sign-in expired, try again' }, 400);
  const token = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({ client_id: env.GITHUB_CLIENT_ID, client_secret: env.GITHUB_CLIENT_SECRET, code: url.searchParams.get('code'), redirect_uri: CALLBACK }),
  }).then((r) => r.json());
  if (!token.access_token) return json({ error: 'GitHub did not accept the sign-in' }, 502);
  const gh = await fetch('https://api.github.com/user', {
    headers: { Authorization: `Bearer ${token.access_token}`, Accept: 'application/vnd.github+json', 'User-Agent': 'prumathe.com' },
  }).then((r) => r.json());
  if (!Number.isInteger(gh.id) || typeof gh.login !== 'string') return json({ error: 'GitHub did not say who signed in' }, 502);
  const session = random();
  const now = new Date().toISOString();
  await env.DB.batch([
    env.DB.prepare('INSERT INTO users (id, login, created_at) VALUES (?, ?, ?) ON CONFLICT(id) DO UPDATE SET login = excluded.login').bind(gh.id, gh.login, now),
    env.DB.prepare('INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)').bind(await sha256(session), gh.id, Date.now() + SESSION_DAYS * 86400000),
    env.DB.prepare('DELETE FROM sessions WHERE expires_at < ?').bind(Date.now()),
  ]);
  let path = '/';
  try {
    path = back(decodeURIComponent(to));
  } catch {}
  const headers = new Headers({ Location: SITE + path });
  headers.append('Set-Cookie', cookie('pm_session', session, SESSION_DAYS * 86400));
  headers.append('Set-Cookie', cookie('pm_oauth', '', 0, '/api/auth'));
  return new Response(null, { status: 302, headers });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(request);
    // /api/me always answers, so a page can ask without filling the console with errors.
    const available = !!(env.GITHUB_CLIENT_ID && env.GITHUB_CLIENT_SECRET && env.DB);
    if (url.pathname === '/api/me' && request.method === 'GET' && !available) return json({ available: false, login: null });
    if (!available) return json({ error: 'sign-in is not available' }, 503);
    // A change comes only from pages of this same site.
    if (request.method !== 'GET' && request.headers.get('Origin') !== url.origin) return json({ error: 'forbidden' }, 403);
    await schema(env);
    const path = url.pathname;
    if (path === '/api/auth/login' && request.method === 'GET') return login(env, url);
    if (path === '/api/auth/callback' && request.method === 'GET') return callback(env, url, request);
    if (path === '/api/auth/logout' && request.method === 'POST') {
      const token = cookies(request).pm_session;
      if (token) await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(await sha256(token)).run();
      return json({ ok: true }, 200, { 'Set-Cookie': cookie('pm_session', '', 0) });
    }
    const me = await user(request, env);
    if (path === '/api/me' && request.method === 'GET') return json({ available: true, login: me ? me.login : null });
    if (!me) return json({ error: 'not signed in' }, 401);
    if (path === '/api/me' && request.method === 'DELETE') {
      await env.DB.batch([
        env.DB.prepare('DELETE FROM progress WHERE user_id = ?').bind(me.id),
        env.DB.prepare('DELETE FROM sessions WHERE user_id = ?').bind(me.id),
        env.DB.prepare('DELETE FROM users WHERE id = ?').bind(me.id),
      ]);
      return json({ ok: true }, 200, { 'Set-Cookie': cookie('pm_session', '', 0) });
    }
    const course = path.match(/^\/api\/progress\/([a-z0-9-]{1,64})$/)?.[1];
    if (course && request.method === 'GET') {
      const row = await env.DB.prepare('SELECT data FROM progress WHERE user_id = ? AND course = ?').bind(me.id, course).first();
      return json({ progress: row ? clean(JSON.parse(row.data)) : {} });
    }
    if (course && request.method === 'PUT') {
      const text = await request.text();
      if (text.length > MAX_BODY) return json({ error: 'too large' }, 413);
      let sent;
      try {
        sent = JSON.parse(text).progress;
      } catch {
        return json({ error: 'not JSON' }, 400);
      }
      const row = await env.DB.prepare('SELECT data FROM progress WHERE user_id = ? AND course = ?').bind(me.id, course).first();
      const joined = join(row ? JSON.parse(row.data) : {}, sent);
      await env.DB.prepare(
        'INSERT INTO progress (user_id, course, data, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(user_id, course) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at',
      )
        .bind(me.id, course, JSON.stringify(joined), new Date().toISOString())
        .run();
      return json({ progress: joined });
    }
    return json({ error: 'not found' }, 404);
  },
};
