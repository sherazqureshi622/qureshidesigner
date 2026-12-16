// Qureshi Designer backend (Cloudflare Pages "advanced mode" worker).
// Handles: Google sign-in, sessions, cloud project sync, cloud transcription proxy,
// first-party analytics and the restricted admin panel. Everything else is served as static files.

const ADMIN_EMAILS = ['uqeditorofficial@gmail.com', 'sherazsarfraz62@gmail.com'];
const SESSION_DAYS = 30;
const MAX_AUDIO_BYTES = 25 * 1024 * 1024;
const MAX_PROJECT_BYTES = 1500 * 1024;
const MAX_PROJECTS_PER_USER = 100;
const DEFAULT_DAILY_MINUTES = 180; // transcription minutes per user per day (admins unlimited)
const TZ_OFFSET_MS = 5 * 3600 * 1000; // Pakistan time for the daily buckets in the analytics

const te = new TextEncoder();
const td = new TextDecoder();

// ---------- small helpers ----------
const json = (data, status = 200, extra = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra },
  });

const b64u = (buf) => {
  const b = buf instanceof ArrayBuffer ? new Uint8Array(buf) : buf;
  let s = '';
  for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const b64uToBytes = (str) => {
  const s = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
};
const randHex = (n = 16) => [...crypto.getRandomValues(new Uint8Array(n))].map((x) => x.toString(16).padStart(2, '0')).join('');

async function hmacKey(secret) {
  return crypto.subtle.importKey('raw', te.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}
async function signToken(secret, payload) {
  const body = b64u(te.encode(JSON.stringify(payload)));
  const sig = await crypto.subtle.sign('HMAC', await hmacKey(secret), te.encode(body));
  return body + '.' + b64u(sig);
}
async function verifyToken(secret, token) {
  if (!token || typeof token !== 'string') return null;
  const [body, sig] = token.split('.');
  if (!body || !sig) return null;
  let ok = false;
  try {
    ok = await crypto.subtle.verify('HMAC', await hmacKey(secret), b64uToBytes(sig), te.encode(body));
  } catch {
    return null;
  }
  if (!ok) return null;
  try {
    const p = JSON.parse(td.decode(b64uToBytes(body)));
    if (!p || typeof p.exp !== 'number' || p.exp < Date.now()) return null;
    return p;
  } catch {
    return null;
  }
}

function parseCookies(request) {
  const out = {};
  (request.headers.get('cookie') || '').split(';').forEach((c) => {
    const i = c.indexOf('=');
    if (i > 0) out[c.slice(0, i).trim()] = c.slice(i + 1).trim();
  });
  return out;
}
function cookie(name, value, url, { maxAge, path = '/' } = {}) {
  const secure = url.protocol === 'https:' || url.hostname === 'localhost';
  return `${name}=${value}; Path=${path}; HttpOnly; SameSite=Lax${secure ? '; Secure' : ''}${maxAge != null ? `; Max-Age=${maxAge}` : ''}`;
}

const isAdminEmail = (email) => !!email && ADMIN_EMAILS.includes(String(email).toLowerCase());

function parseUA(ua = '') {
  const u = ua || '';
  let browser = 'Other';
  if (/edg\//i.test(u)) browser = 'Edge';
  else if (/opr\/|opera/i.test(u)) browser = 'Opera';
  else if (/samsungbrowser/i.test(u)) browser = 'Samsung Internet';
  else if (/(fban|fbav|instagram)/i.test(u)) browser = 'Facebook/Instagram app';
  else if (/chrome|crios/i.test(u)) browser = 'Chrome';
  else if (/firefox|fxios/i.test(u)) browser = 'Firefox';
  else if (/safari/i.test(u)) browser = 'Safari';
  let os = 'Other';
  if (/windows/i.test(u)) os = 'Windows';
  else if (/android/i.test(u)) os = 'Android';
  else if (/iphone|ipad|ipod/i.test(u)) os = 'iOS';
  else if (/mac os x|macintosh/i.test(u)) os = 'macOS';
  else if (/linux/i.test(u)) os = 'Linux';
  const device = /mobi|android|iphone|ipod/i.test(u) && !/ipad|tablet/i.test(u) ? 'Mobile' : /ipad|tablet/i.test(u) ? 'Tablet' : 'Desktop';
  return { browser, os, device };
}
const BOT_RE = /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|preview|facebookexternalhit|monitor|uptime|curl|wget|python|node-fetch|undici|go-http|axios|java\/|okhttp|scrapy|phantom|selenium|playwright|puppeteer/i;

const dayKey = (ts) => new Date(ts + TZ_OFFSET_MS).toISOString().slice(0, 10);

// ---------- schema ----------
let schemaPromise = null;
function ensureSchema(env) {
  if (!schemaPromise) {
    const db = env.DB;
    schemaPromise = db
      .batch([
        db.prepare(`CREATE TABLE IF NOT EXISTS users (
          email TEXT PRIMARY KEY, sub TEXT, name TEXT, given_name TEXT, picture_url TEXT,
          avatar TEXT, avatar_type TEXT, locale TEXT, first_seen INTEGER, last_seen INTEGER,
          sign_in_count INTEGER DEFAULT 0, country TEXT, city TEXT, browser TEXT, os TEXT, device TEXT,
          blocked INTEGER DEFAULT 0)`),
        db.prepare(`CREATE TABLE IF NOT EXISTS signins (
          id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT, name TEXT, ts INTEGER,
          country TEXT, city TEXT, browser TEXT, os TEXT, device TEXT)`),
        db.prepare(`CREATE INDEX IF NOT EXISTS idx_signins_ts ON signins(ts)`),
        db.prepare(`CREATE INDEX IF NOT EXISTS idx_signins_email ON signins(email)`),
        db.prepare(`CREATE TABLE IF NOT EXISTS projects (
          user_email TEXT, id TEXT, name TEXT, data TEXT, size INTEGER, created_at INTEGER, updated_at INTEGER,
          PRIMARY KEY (user_email, id))`),
        db.prepare(`CREATE INDEX IF NOT EXISTS idx_projects_user ON projects(user_email, updated_at)`),
        db.prepare(`CREATE TABLE IF NOT EXISTS events (
          id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER, day TEXT, type TEXT, vid TEXT, sid TEXT, path TEXT,
          ref_host TEXT, country TEXT, device TEXT, browser TEXT, os TEXT, email TEXT, n REAL, meta TEXT)`),
        db.prepare(`CREATE INDEX IF NOT EXISTS idx_events_ts ON events(ts)`),
        db.prepare(`CREATE INDEX IF NOT EXISTS idx_events_type_ts ON events(type, ts)`),
        db.prepare(`CREATE INDEX IF NOT EXISTS idx_events_email ON events(email, type, ts)`),
      ])
      .catch((e) => {
        schemaPromise = null;
        throw e;
      });
  }
  return schemaPromise;
}

// ---------- session ----------
async function getSession(request, env) {
  if (!env.SESSION_SECRET) return null;
  const tok = parseCookies(request).qd_session;
  const p = await verifyToken(env.SESSION_SECRET, tok);
  if (!p || !p.email) return null;
  return { email: String(p.email).toLowerCase(), name: p.name || '', isAdmin: isAdminEmail(p.email) };
}

// ---------- entry ----------
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const p = url.pathname;
    try {
      if (p === '/admin' || p === '/admin/') return adminPage(request, env);
      if (p.startsWith('/api/')) return await handleApi(request, env, ctx, url, p);
    } catch (err) {
      console.error('worker error', err && err.stack ? err.stack : err);
      return json({ error: 'server_error' }, 500);
    }
    return env.ASSETS.fetch(request);
  },
};

async function handleApi(request, env, ctx, url, p) {
  const method = request.method;

  // CSRF guard: state-changing calls must come from our own origin.
  if (method !== 'GET' && method !== 'HEAD' && method !== 'OPTIONS') {
    const origin = request.headers.get('origin');
    if (origin && origin !== url.origin) return json({ error: 'bad_origin' }, 403);
  }
  if (method === 'OPTIONS') return new Response(null, { status: 204 });

  if (p === '/api/auth/google/start') return authStart(request, env, url);
  if (p === '/api/auth/google/callback') return authCallback(request, env, ctx, url);

  if (!env.DB) {
    if (p === '/api/me') return json({ user: null, config: configFlags(env) });
    return json({ error: 'db_not_configured' }, 503);
  }
  await ensureSchema(env);

  if (p === '/api/me') return me(request, env);
  if (p === '/api/logout' && method === 'POST')
    return json({ ok: true }, 200, { 'set-cookie': cookie('qd_session', '', url, { maxAge: 0 }) });
  if (p === '/api/avatar') return avatar(request, env, url);
  if (p === '/api/track' && method === 'POST') return track(request, env);

  if (p === '/api/projects' || p.startsWith('/api/projects/')) return projects(request, env, p, method);
  if (p === '/api/transcribe' && method === 'POST') return transcribe(request, env, ctx, url);
  if (p.startsWith('/api/admin/')) return admin(request, env, url, p, method);

  return json({ error: 'not_found' }, 404);
}

const hasTranscriber = (env) => (env.ELEVENLABS_API_KEY ? 'elevenlabs' : env.GROQ_API_KEY ? 'groq' : null);
function configFlags(env) {
  return { auth: !!(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET && env.SESSION_SECRET && env.DB), transcribe: hasTranscriber(env) };
}

// ---------- Google sign-in (redirect flow, no popups/iframes so it works with the site's cross-origin isolation) ----------
function safeReturn(v) {
  if (!v || typeof v !== 'string') return '/';
  if (!v.startsWith('/') || v.startsWith('//') || v.includes('\\') || v.length > 300) return '/';
  return v;
}
function authStart(request, env, url) {
  if (!(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET && env.SESSION_SECRET && env.DB)) {
    return new Response('Sign-in is not configured yet. The site owner needs to finish the Google sign-in setup.', {
      status: 503,
      headers: { 'content-type': 'text/plain; charset=utf-8' },
    });
  }
  const state = randHex(16);
  const ret = safeReturn(url.searchParams.get('return'));
  const authBase = env.GOOGLE_AUTH_URL || 'https://accounts.google.com/o/oauth2/v2/auth';
  const q = new URLSearchParams({
    client_id: env.GOOGLE_CLIENT_ID,
    redirect_uri: url.origin + '/api/auth/google/callback',
    response_type: 'code',
    scope: 'openid email profile',
    state,
    prompt: 'select_account',
  });
  return new Response(null, {
    status: 302,
    headers: {
      location: authBase + '?' + q.toString(),
      'set-cookie': cookie('qd_oauth', state + '.' + b64u(te.encode(ret)), url, { maxAge: 600, path: '/api/auth' }),
      'cache-control': 'no-store',
    },
  });
}

async function authCallback(request, env, ctx, url) {
  const fail = (code) =>
    new Response(null, { status: 302, headers: { location: '/?auth_error=' + code, 'set-cookie': cookie('qd_oauth', '', url, { maxAge: 0, path: '/api/auth' }) } });
  if (!(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET && env.SESSION_SECRET && env.DB)) return fail('not_configured');
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  if (url.searchParams.get('error')) return fail('cancelled');
  const saved = parseCookies(request).qd_oauth || '';
  const [savedState, retB64] = saved.split('.');
  if (!code || !state || !savedState || state !== savedState) return fail('state');
  let ret = '/';
  try {
    ret = safeReturn(td.decode(b64uToBytes(retB64 || '')));
  } catch {}

  const tokenUrl = env.GOOGLE_TOKEN_URL || 'https://oauth2.googleapis.com/token';
  let tok;
  try {
    const r = await fetch(tokenUrl, {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: env.GOOGLE_CLIENT_ID,
        client_secret: env.GOOGLE_CLIENT_SECRET,
        redirect_uri: url.origin + '/api/auth/google/callback',
        grant_type: 'authorization_code',
      }),
    });
    if (!r.ok) return fail('token');
    tok = await r.json();
  } catch {
    return fail('token');
  }
  // The id_token came straight from Google over TLS, so (per Google's docs) its signature need not be re-verified.
  let claims;
  try {
    claims = JSON.parse(td.decode(b64uToBytes(String(tok.id_token).split('.')[1])));
  } catch {
    return fail('token');
  }
  const issOk = claims.iss === 'https://accounts.google.com' || claims.iss === 'accounts.google.com';
  if (!issOk && !env.GOOGLE_TOKEN_URL) return fail('token');
  if (claims.aud !== env.GOOGLE_CLIENT_ID) return fail('token');
  if (!claims.exp || claims.exp * 1000 < Date.now()) return fail('token');
  if (!claims.email || claims.email_verified === false || claims.email_verified === 'false') return fail('email');

  await ensureSchema(env);
  const email = String(claims.email).toLowerCase();
  const now = Date.now();
  const ua = request.headers.get('user-agent') || '';
  const { browser, os, device } = parseUA(ua);
  const cf = request.cf || {};
  const country = cf.country || null;
  const city = cf.city || null;

  const existing = await env.DB.prepare('SELECT blocked FROM users WHERE email=?').bind(email).first();
  if (existing && existing.blocked && !isAdminEmail(email)) return fail('blocked');

  const name = claims.name || email.split('@')[0];
  await env.DB.batch([
    env.DB
      .prepare(
        `INSERT INTO users (email, sub, name, given_name, picture_url, locale, first_seen, last_seen, sign_in_count, country, city, browser, os, device)
         VALUES (?,?,?,?,?,?,?,?,1,?,?,?,?,?)
         ON CONFLICT(email) DO UPDATE SET sub=excluded.sub, name=excluded.name, given_name=excluded.given_name,
           picture_url=excluded.picture_url, locale=excluded.locale, last_seen=excluded.last_seen,
           sign_in_count=users.sign_in_count+1, country=excluded.country, city=excluded.city,
           browser=excluded.browser, os=excluded.os, device=excluded.device`,
      )
      .bind(email, claims.sub || null, name, claims.given_name || null, claims.picture || null, claims.locale || null, now, now, country, city, browser, os, device),
    env.DB.prepare('INSERT INTO signins (email, name, ts, country, city, browser, os, device) VALUES (?,?,?,?,?,?,?,?)').bind(email, name, now, country, city, browser, os, device),
    env.DB
      .prepare("INSERT INTO events (ts, day, type, vid, sid, path, country, device, browser, os, email) VALUES (?,?,'signin',NULL,NULL,'/',?,?,?,?,?)")
      .bind(now, dayKey(now), country, device, browser, os, email),
  ]);

  if (claims.picture) ctx.waitUntil(storeAvatar(env, email, claims.picture));

  const sessionToken = await signToken(env.SESSION_SECRET, { email, name, exp: now + SESSION_DAYS * 86400000 });
  const headers = new Headers({ location: ret, 'cache-control': 'no-store' });
  headers.append('set-cookie', cookie('qd_session', sessionToken, url, { maxAge: SESSION_DAYS * 86400 }));
  headers.append('set-cookie', cookie('qd_oauth', '', url, { maxAge: 0, path: '/api/auth' }));
  return new Response(null, { status: 302, headers });
}

async function storeAvatar(env, email, pictureUrl) {
  try {
    const u = pictureUrl.includes('googleusercontent.com') ? pictureUrl.replace(/=s\d+(-c)?$/, '') + '=s96-c' : pictureUrl;
    const r = await fetch(u);
    if (!r.ok) return;
    const buf = await r.arrayBuffer();
    if (buf.byteLength > 80 * 1024) return;
    await env.DB.prepare('UPDATE users SET avatar=?, avatar_type=? WHERE email=?').bind(b64u(buf), (r.headers.get('content-type') || 'image/jpeg').split(';')[0], email).run();
  } catch {}
}

async function me(request, env) {
  const s = await getSession(request, env);
  if (!s) return json({ user: null, config: configFlags(env) });
  const row = await env.DB.prepare('SELECT email, name, given_name, avatar, blocked FROM users WHERE email=?').bind(s.email).first();
  if (!row || (row.blocked && !s.isAdmin)) return json({ user: null, config: configFlags(env) });
  return json({
    user: { email: row.email, name: row.name, givenName: row.given_name, picture: row.avatar ? '/api/avatar?e=' + encodeURIComponent(row.email) : null, isAdmin: s.isAdmin },
    config: configFlags(env),
  });
}

async function avatar(request, env, url) {
  const s = await getSession(request, env);
  const e = (url.searchParams.get('e') || '').toLowerCase();
  if (!s || !e || (s.email !== e && !s.isAdmin)) return new Response(null, { status: 404 });
  const row = await env.DB.prepare('SELECT avatar, avatar_type FROM users WHERE email=?').bind(e).first();
  if (!row || !row.avatar) return new Response(null, { status: 404 });
  return new Response(b64uToBytes(row.avatar), { headers: { 'content-type': row.avatar_type || 'image/jpeg', 'cache-control': 'private, max-age=86400' } });
}

// ---------- analytics beacon ----------
async function track(request, env) {
  const ua = request.headers.get('user-agent') || '';
  if (!ua || BOT_RE.test(ua) || (request.cf && request.cf.botManagement && request.cf.botManagement.verifiedBot)) return new Response(null, { status: 204 });
  let b;
  try {
    const txt = await request.text();
    if (txt.length > 2048) return new Response(null, { status: 204 });
    b = JSON.parse(txt);
  } catch {
    return new Response(null, { status: 204 });
  }
  const type = ['pageview', 'audio_open', 'audio_export'].includes(b.t) ? b.t : null;
  const vid = typeof b.vid === 'string' && /^[a-f0-9-]{16,40}$/i.test(b.vid) ? b.vid : null;
  const sid = typeof b.sid === 'string' && /^[a-f0-9-]{8,40}$/i.test(b.sid) ? b.sid : null;
  if (!type || !vid) return new Response(null, { status: 204 });
  const now = Date.now();
  // throttle: at most 30 events per visitor per minute
  const recent = await env.DB.prepare('SELECT COUNT(*) c FROM events WHERE vid=? AND ts>?').bind(vid, now - 60000).first();
  if (recent && recent.c >= 30) return new Response(null, { status: 204 });

  let path = '/';
  try {
    path = new URL(String(b.path || '/'), 'https://x.invalid').pathname.slice(0, 100);
  } catch {}
  let refHost = null;
  if (typeof b.ref === 'string' && b.ref) {
    try {
      const h = new URL(b.ref).hostname.replace(/^www\./, '');
      if (h && h !== new URL(request.url).hostname) refHost = h.slice(0, 80);
    } catch {}
  }
  const s = await getSession(request, env);
  const { browser, os, device } = parseUA(ua);
  await env.DB.prepare('INSERT INTO events (ts, day, type, vid, sid, path, ref_host, country, device, browser, os, email) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)')
    .bind(now, dayKey(now), type, vid, sid, path, refHost, (request.cf && request.cf.country) || null, device, browser, os, s ? s.email : null)
    .run();
  return new Response(null, { status: 204 });
}

// ---------- cloud project sync ----------
async function requireUser(request, env) {
  const s = await getSession(request, env);
  if (!s) return null;
  const row = await env.DB.prepare('SELECT blocked FROM users WHERE email=?').bind(s.email).first();
  if (!row || (row.blocked && !s.isAdmin)) return null;
  return s;
}
async function projects(request, env, p, method) {
  const s = await requireUser(request, env);
  if (!s) return json({ error: 'auth_required' }, 401);

  if (p === '/api/projects' && method === 'GET') {
    const rows = await env.DB.prepare('SELECT id, name, data, updated_at FROM projects WHERE user_email=? ORDER BY updated_at DESC LIMIT 40').bind(s.email).all();
    const out = [];
    for (const r of rows.results || []) {
      try {
        out.push({ ...JSON.parse(r.data), id: r.id, updatedAt: r.updated_at });
      } catch {}
    }
    return json({ projects: out });
  }

  const id = decodeURIComponent(p.slice('/api/projects/'.length));
  if (!/^[A-Za-z0-9_-]{1,64}$/.test(id)) return json({ error: 'bad_id' }, 400);

  if (method === 'PUT') {
    const txt = await request.text();
    if (txt.length > MAX_PROJECT_BYTES) return json({ error: 'too_large' }, 413);
    let proj;
    try {
      proj = JSON.parse(txt);
    } catch {
      return json({ error: 'bad_json' }, 400);
    }
    if (!proj || typeof proj !== 'object' || !Array.isArray(proj.captions) || !proj.style) return json({ error: 'bad_project' }, 400);
    const now = Date.now();
    const updated = Math.min(Number(proj.updatedAt) || now, now + 5 * 60000);
    delete proj.owner;
    const name = String(proj.name || 'Untitled').slice(0, 200);
    const data = JSON.stringify(proj);
    const res = await env.DB.prepare(
      `INSERT INTO projects (user_email, id, name, data, size, created_at, updated_at) VALUES (?,?,?,?,?,?,?)
       ON CONFLICT(user_email, id) DO UPDATE SET name=excluded.name, data=excluded.data, size=excluded.size, updated_at=excluded.updated_at
       WHERE excluded.updated_at >= projects.updated_at`,
    )
      .bind(s.email, id, name, data, data.length, now, updated)
      .run();
    // keep only the newest N projects per user
    await env.DB.prepare(
      `DELETE FROM projects WHERE user_email=? AND id NOT IN (SELECT id FROM projects WHERE user_email=? ORDER BY updated_at DESC LIMIT ?)`,
    )
      .bind(s.email, s.email, MAX_PROJECTS_PER_USER)
      .run();
    return json({ ok: true, stored: (res.meta && res.meta.changes) > 0 });
  }
  if (method === 'DELETE') {
    await env.DB.prepare('DELETE FROM projects WHERE user_email=? AND id=?').bind(s.email, id).run();
    return json({ ok: true });
  }
  return json({ error: 'method_not_allowed' }, 405);
}

// ---------- cloud transcription ----------
const LANG = { urdu: 'ur', hindi: 'hi', english: 'en', punjabi: 'pa', bengali: 'bn', tamil: 'ta', arabic: 'ar', pashto: 'ps', sindhi: 'sd' };
const PROMPT = {
  ur: 'یہ ایک اردو ویڈیو ہے۔ براہِ کرم تمام الفاظ درست املا کے ساتھ اردو رسم الخط میں لکھیں۔',
  hi: 'यह एक हिंदी वीडियो है। कृपया सभी शब्द सही वर्तनी में देवनागरी लिपि में लिखें।',
  ar: 'هذا مقطع فيديو باللغة العربية. اكتب جميع الكلمات بالإملاء الصحيح.',
  pa: 'ਇਹ ਇੱਕ ਪੰਜਾਬੀ ਵੀਡੀਓ ਹੈ।',
  bn: 'এটি একটি বাংলা ভিডিও।',
};

async function transcribe(request, env, ctx, url) {
  const s = await requireUser(request, env);
  if (!s) return json({ error: 'auth_required' }, 401);
  const provider = hasTranscriber(env);
  if (!provider) return json({ error: 'not_configured' }, 503);

  const len = Number(request.headers.get('content-length') || 0);
  if (len > MAX_AUDIO_BYTES + 1024) return json({ error: 'too_large' }, 413);
  const buf = await request.arrayBuffer();
  if (buf.byteLength < 1000) return json({ error: 'empty_audio' }, 400);
  if (buf.byteLength > MAX_AUDIO_BYTES + 1024) return json({ error: 'too_large' }, 413);
  const secs = Math.max(0, (buf.byteLength - 44) / 32000); // 16 kHz mono 16-bit PCM

  // daily fair-use limit per user
  const limit = Number(env.DAILY_MINUTES_LIMIT || DEFAULT_DAILY_MINUTES);
  if (!s.isAdmin && limit > 0) {
    const since = Date.now() - 24 * 3600 * 1000;
    const used = await env.DB.prepare("SELECT COALESCE(SUM(n),0) t FROM events WHERE type='transcribe' AND email=? AND ts>?").bind(s.email, since).first();
    if (used && used.t / 60 + secs / 60 > limit) return json({ error: 'daily_limit', limitMinutes: limit }, 429);
  }

  const langName = (url.searchParams.get('lang') || 'auto').toLowerCase();
  const iso = LANG[langName] || null;
  const order = [];
  const pref = (env.TRANSCRIBE_PROVIDER || 'auto').toLowerCase();
  const add = (n) => !order.includes(n) && order.push(n);
  if (pref === 'groq') add('groq');
  if (pref === 'elevenlabs') add('elevenlabs');
  if (env.ELEVENLABS_API_KEY) add('elevenlabs');
  if (env.GROQ_API_KEY) add('groq');

  let result = null;
  let lastErr = 'provider_error';
  for (const name of order) {
    if (name === 'elevenlabs' && !env.ELEVENLABS_API_KEY) continue;
    if (name === 'groq' && !env.GROQ_API_KEY) continue;
    try {
      result = name === 'elevenlabs' ? await viaElevenLabs(env, buf, iso) : await viaGroq(env, buf, iso);
      result.provider = name;
      break;
    } catch (e) {
      lastErr = e && e.code ? e.code : 'provider_error';
      console.error('transcribe via', name, 'failed:', e && e.message);
    }
  }
  if (!result) return json({ error: lastErr }, lastErr === 'busy' ? 429 : 502);

  const now = Date.now();
  ctx.waitUntil(
    env.DB.prepare("INSERT INTO events (ts, day, type, email, n, meta, country) VALUES (?,?,'transcribe',?,?,?,?)")
      .bind(now, dayKey(now), s.email, secs, JSON.stringify({ lang: langName, provider: result.provider, words: result.words.length }), (request.cf && request.cf.country) || null)
      .run()
      .catch(() => {}),
  );
  return json({ words: result.words, provider: result.provider });
}

class ProviderError extends Error {
  constructor(code, msg) {
    super(msg || code);
    this.code = code;
  }
}

async function viaElevenLabs(env, buf, iso) {
  const call = async (withLang) => {
    const fd = new FormData();
    fd.append('model_id', env.ELEVENLABS_MODEL || 'scribe_v2');
    fd.append('file', new Blob([buf], { type: 'audio/wav' }), 'audio.wav');
    fd.append('timestamps_granularity', 'word');
    fd.append('tag_audio_events', 'false');
    fd.append('diarize', 'false');
    if (withLang && iso) fd.append('language_code', iso);
    return fetch(env.ELEVENLABS_URL || 'https://api.elevenlabs.io/v1/speech-to-text', { method: 'POST', headers: { 'xi-api-key': env.ELEVENLABS_API_KEY }, body: fd });
  };
  let r = await call(true);
  if (r.status === 422 && iso) r = await call(false); // language not supported: let the model detect it
  if (r.status === 401 || r.status === 403) throw new ProviderError('provider_auth', 'ElevenLabs rejected the API key');
  if (r.status === 429) throw new ProviderError('busy', 'ElevenLabs rate limit');
  if (!r.ok) throw new ProviderError('provider_error', 'ElevenLabs ' + r.status + ' ' + (await r.text()).slice(0, 200));
  const j = await r.json();
  const words = [];
  for (const w of j.words || []) {
    if (w.type && w.type !== 'word') continue;
    const text = String(w.text || '').trim();
    if (!text || typeof w.start !== 'number') continue;
    words.push({ text, start: +w.start.toFixed(3), end: +Math.max(w.end ?? w.start + 0.05, w.start + 0.05).toFixed(3) });
  }
  return { words };
}

async function viaGroq(env, buf, iso) {
  const fd = new FormData();
  fd.append('file', new Blob([buf], { type: 'audio/wav' }), 'audio.wav');
  fd.append('model', env.GROQ_MODEL || 'whisper-large-v3');
  fd.append('response_format', 'verbose_json');
  fd.append('timestamp_granularities[]', 'word');
  fd.append('timestamp_granularities[]', 'segment');
  fd.append('temperature', '0');
  if (iso) {
    fd.append('language', iso);
    if (PROMPT[iso]) fd.append('prompt', PROMPT[iso]);
  }
  const r = await fetch(env.GROQ_URL || 'https://api.groq.com/openai/v1/audio/transcriptions', { method: 'POST', headers: { authorization: 'Bearer ' + env.GROQ_API_KEY }, body: fd });
  if (r.status === 401 || r.status === 403) throw new ProviderError('provider_auth', 'Groq rejected the API key');
  if (r.status === 429) throw new ProviderError('busy', 'Groq rate limit');
  if (!r.ok) throw new ProviderError('provider_error', 'Groq ' + r.status + ' ' + (await r.text()).slice(0, 200));
  const j = await r.json();
  let words = [];
  for (const w of j.words || []) {
    const text = String(w.word ?? w.text ?? '').trim();
    if (!text) continue;
    words.push({ text, start: +Number(w.start).toFixed(3), end: +Math.max(Number(w.end), Number(w.start) + 0.05).toFixed(3) });
  }
  if (!words.length && Array.isArray(j.segments)) {
    // no word timings returned: spread each segment's words evenly across its time span
    for (const sg of j.segments) {
      const parts = String(sg.text || '').trim().split(/\s+/).filter(Boolean);
      const dur = Math.max(0.1, sg.end - sg.start);
      parts.forEach((t, i) => words.push({ text: t, start: +(sg.start + (dur * i) / parts.length).toFixed(3), end: +(sg.start + (dur * (i + 1)) / parts.length).toFixed(3) }));
    }
  }
  // drop likely silence hallucinations
  if (Array.isArray(j.segments)) {
    const bad = j.segments.filter((sg) => sg.no_speech_prob > 0.9 && sg.avg_logprob < -1);
    if (bad.length) words = words.filter((w) => !bad.some((sg) => w.start >= sg.start - 0.01 && w.end <= sg.end + 0.05));
  }
  return { words };
}

// ---------- admin ----------
function adminPage(request, env) {
  return getSession(request, env).then((s) => {
    if (!s || !s.isAdmin) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain', 'cache-control': 'no-store' } });
    return new Response(ADMIN_HTML, {
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'no-store',
        'x-content-type-options': 'nosniff',
        'x-frame-options': 'DENY',
        'referrer-policy': 'no-referrer',
        'x-robots-tag': 'noindex, nofollow',
      },
    });
  });
}

async function admin(request, env, url, p, method) {
  const s = await getSession(request, env);
  if (!s || !s.isAdmin) return json({ error: 'forbidden' }, 403);
  const q = url.searchParams;
  const page = Math.max(0, parseInt(q.get('page') || '0', 10) || 0);
  const size = Math.min(100, Math.max(5, parseInt(q.get('size') || '25', 10) || 25));
  const search = (q.get('q') || '').trim().toLowerCase().slice(0, 80);
  const like = '%' + search.replace(/[%_]/g, '') + '%';

  if (p === '/api/admin/overview') {
    const days = [1, 7, 30, 90].includes(parseInt(q.get('days'), 10)) ? parseInt(q.get('days'), 10) : 7;
    const now = Date.now();
    const since = now - days * 86400000;
    const one = async (sql, ...b) => (await env.DB.prepare(sql).bind(...b).first()) || {};
    const all = async (sql, ...b) => ((await env.DB.prepare(sql).bind(...b).all()).results || []);
    const [tot, uniq, usersTotal, usersNew, signinsRange, signinsTotal, tr, trTotal, live, audioUse] = await Promise.all([
      one("SELECT COUNT(*) pv, COUNT(DISTINCT vid) uv, COUNT(DISTINCT sid) sessions FROM events WHERE type='pageview' AND ts>=?", since),
      one("SELECT COUNT(DISTINCT vid) uv FROM events WHERE type='pageview'"),
      one('SELECT COUNT(*) c FROM users'),
      one('SELECT COUNT(*) c FROM users WHERE first_seen>=?', since),
      one('SELECT COUNT(*) c, COUNT(DISTINCT email) u FROM signins WHERE ts>=?', since),
      one('SELECT COUNT(*) c FROM signins'),
      one("SELECT COUNT(*) c, COALESCE(SUM(n),0) secs FROM events WHERE type='transcribe' AND ts>=?", since),
      one("SELECT COUNT(*) c, COALESCE(SUM(n),0) secs FROM events WHERE type='transcribe'"),
      one("SELECT COUNT(DISTINCT vid) c FROM events WHERE type='pageview' AND ts>=?", now - 30 * 60000),
      one("SELECT COUNT(*) c FROM events WHERE type IN ('audio_open') AND ts>=?", since),
    ]);
    const returning = await one(
      "SELECT COUNT(*) c FROM (SELECT vid FROM events WHERE type='pageview' AND ts>=? GROUP BY vid HAVING EXISTS (SELECT 1 FROM events e2 WHERE e2.vid=events.vid AND e2.type='pageview' AND e2.ts<?))",
      since,
      since,
    );
    const series = await all("SELECT day, COUNT(*) pv, COUNT(DISTINCT vid) uv FROM events WHERE type='pageview' AND ts>=? GROUP BY day ORDER BY day", since - 86400000);
    const seriesSignins = await all('SELECT strftime(\'%Y-%m-%d\', (ts+?)/1000, \'unixepoch\') day, COUNT(*) c FROM signins WHERE ts>=? GROUP BY day ORDER BY day', TZ_OFFSET_MS, since - 86400000);
    const hours = await all("SELECT CAST(ts/3600000 AS INTEGER) h, COUNT(*) pv, COUNT(DISTINCT vid) uv FROM events WHERE type='pageview' AND ts>=? GROUP BY h ORDER BY h", now - 24 * 3600000);
    const group = (col, extra = '') =>
      all(`SELECT COALESCE(${col},'Unknown') k, COUNT(*) pv, COUNT(DISTINCT vid) uv FROM events WHERE type='pageview' AND ts>=? ${extra} GROUP BY k ORDER BY uv DESC, pv DESC LIMIT 12`, since);
    const [countries, devices, browsers, systems, refs, pages] = await Promise.all([
      group('country'),
      group('device'),
      group('browser'),
      group('os'),
      all("SELECT COALESCE(ref_host,'Direct / none') k, COUNT(*) pv, COUNT(DISTINCT vid) uv FROM events WHERE type='pageview' AND ts>=? GROUP BY k ORDER BY uv DESC, pv DESC LIMIT 12", since),
      group('path'),
    ]);
    const recent = await all('SELECT email, name, ts, country, city, browser, os, device FROM signins ORDER BY ts DESC LIMIT 8');
    return json({
      days,
      generatedAt: now,
      totals: {
        pageviews: tot.pv || 0,
        visitors: tot.uv || 0,
        sessions: tot.sessions || 0,
        returningVisitors: returning.c || 0,
        newVisitors: Math.max(0, (tot.uv || 0) - (returning.c || 0)),
        allTimeVisitors: uniq.uv || 0,
        users: usersTotal.c || 0,
        newUsers: usersNew.c || 0,
        signins: signinsRange.c || 0,
        signedInUsers: signinsRange.u || 0,
        signinsAllTime: signinsTotal.c || 0,
        captionJobs: tr.c || 0,
        captionMinutes: Math.round((tr.secs || 0) / 6) / 10,
        captionJobsAllTime: trTotal.c || 0,
        captionMinutesAllTime: Math.round((trTotal.secs || 0) / 6) / 10,
        liveVisitors30m: live.c || 0,
        audioStudioOpens: audioUse.c || 0,
      },
      series,
      seriesSignins,
      hours,
      countries,
      devices,
      browsers,
      systems,
      referrers: refs,
      pages,
      recentSignins: recent,
      system: {
        db: true,
        googleSignIn: !!(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET && env.SESSION_SECRET),
        transcriptionProvider: hasTranscriber(env),
        elevenlabs: !!env.ELEVENLABS_API_KEY,
        groq: !!env.GROQ_API_KEY,
        dailyMinutesLimit: Number(env.DAILY_MINUTES_LIMIT || DEFAULT_DAILY_MINUTES),
        adminEmails: ADMIN_EMAILS,
        timezone: 'Asia/Karachi (UTC+5) for daily buckets',
      },
    });
  }

  if (p === '/api/admin/signins') {
    const where = search ? 'WHERE lower(email) LIKE ? OR lower(name) LIKE ?' : '';
    const binds = search ? [like, like] : [];
    const total = await env.DB.prepare(`SELECT COUNT(*) c FROM signins ${where}`).bind(...binds).first();
    const rows = await env.DB.prepare(`SELECT id, email, name, ts, country, city, browser, os, device FROM signins ${where} ORDER BY ts DESC LIMIT ? OFFSET ?`).bind(...binds, size, page * size).all();
    return json({ total: total.c || 0, page, size, rows: rows.results || [] });
  }

  if (p === '/api/admin/signins.csv') {
    const rows = await env.DB.prepare('SELECT ts, email, name, country, city, browser, os, device FROM signins ORDER BY ts DESC LIMIT 20000').all();
    const esc = (v) => '"' + String(v ?? '').replace(/"/g, '""') + '"';
    const lines = ['timestamp_iso,timestamp_pkt,email,name,country,city,browser,os,device'];
    for (const r of rows.results || []) {
      lines.push([new Date(r.ts).toISOString(), new Date(r.ts + TZ_OFFSET_MS).toISOString().replace('T', ' ').slice(0, 19), r.email, r.name, r.country, r.city, r.browser, r.os, r.device].map(esc).join(','));
    }
    return new Response(lines.join('\n'), { headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': 'attachment; filename="signin-logs.csv"', 'cache-control': 'no-store' } });
  }

  if (p === '/api/admin/users') {
    const where = search ? 'WHERE lower(u.email) LIKE ? OR lower(u.name) LIKE ?' : '';
    const binds = search ? [like, like] : [];
    const total = await env.DB.prepare(`SELECT COUNT(*) c FROM users u ${where}`).bind(...binds).first();
    const rows = await env.DB.prepare(
      `SELECT u.email, u.name, u.avatar IS NOT NULL has_avatar, u.first_seen, u.last_seen, u.sign_in_count, u.country, u.city, u.browser, u.os, u.device, u.blocked,
        (SELECT COUNT(*) FROM projects p WHERE p.user_email=u.email) projects,
        (SELECT COUNT(*) FROM events e WHERE e.email=u.email AND e.type='transcribe') jobs,
        (SELECT COALESCE(SUM(n),0) FROM events e WHERE e.email=u.email AND e.type='transcribe') secs
       FROM users u ${where} ORDER BY u.last_seen DESC LIMIT ? OFFSET ?`,
    )
      .bind(...binds, size, page * size)
      .all();
    return json({ total: total.c || 0, page, size, rows: (rows.results || []).map((r) => ({ ...r, isAdmin: isAdminEmail(r.email) })) });
  }

  if (p === '/api/admin/user') {
    const email = (q.get('e') || '').toLowerCase();
    const u = await env.DB.prepare('SELECT email, name, given_name, locale, first_seen, last_seen, sign_in_count, country, city, browser, os, device, blocked, avatar IS NOT NULL has_avatar, sub FROM users WHERE email=?').bind(email).first();
    if (!u) return json({ error: 'not_found' }, 404);
    const [si, pr, jobs] = await Promise.all([
      env.DB.prepare('SELECT ts, country, city, browser, os, device FROM signins WHERE email=? ORDER BY ts DESC LIMIT 30').bind(email).all(),
      env.DB.prepare('SELECT id, name, size, updated_at FROM projects WHERE user_email=? ORDER BY updated_at DESC LIMIT 50').bind(email).all(),
      env.DB.prepare("SELECT ts, n, meta FROM events WHERE type='transcribe' AND email=? ORDER BY ts DESC LIMIT 30").bind(email).all(),
    ]);
    return json({ user: { ...u, isAdmin: isAdminEmail(email) }, signins: si.results || [], projects: pr.results || [], jobs: (jobs.results || []).map((j) => ({ ts: j.ts, secs: j.n, ...(safeJson(j.meta)) })) });
  }

  if (p === '/api/admin/block' && method === 'POST') {
    let b;
    try {
      b = await request.json();
    } catch {
      return json({ error: 'bad_json' }, 400);
    }
    const email = String(b.email || '').toLowerCase();
    if (!email || isAdminEmail(email)) return json({ error: 'cannot_block_admin' }, 400);
    await env.DB.prepare('UPDATE users SET blocked=? WHERE email=?').bind(b.blocked ? 1 : 0, email).run();
    return json({ ok: true });
  }

  return json({ error: 'not_found' }, 404);
}
const safeJson = (t) => {
  try {
    return JSON.parse(t) || {};
  } catch {
    return {};
  }
};

const ADMIN_HTML = "<!doctype html>\n<html lang=\"en\" class=\"dark\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<meta name=\"robots\" content=\"noindex, nofollow\">\n<title>Admin panel | Qureshi Designer<\/title>\n<link rel=\"icon\" href=\"/favicon.ico\">\n<link rel=\"stylesheet\" href=\"/assets/index-BqSd-E0k.css\">\n<script>try{var t=localStorage.getItem('qd-theme');if(/^(light|rose|mint|sky)$/.test(t))document.documentElement.classList.remove('dark');if(/^(ocean|emerald|royal|sunset|crimson|neon|rose|mint|sky)$/.test(t))document.documentElement.dataset.theme=t}catch(e){}<\/script>\n<style>\n*{box-sizing:border-box}\nbody{margin:0;background:var(--bg);color:var(--fg);font-family:ui-sans-serif,system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;min-height:100vh}\nbody::before{content:\"\";position:fixed;inset:0;pointer-events:none;background:radial-gradient(50% 40% at 90% 0%,var(--orb1),transparent 70%),radial-gradient(40% 40% at 0% 100%,var(--orb2),transparent 70%)}\na{color:var(--accent)}\n.wrap{position:relative;max-width:1280px;margin:0 auto;padding:16px;min-width:0}\nhtml,body{overflow-x:hidden;max-width:100%}\nheader.top{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:10px 0 18px}\nheader.top img{height:30px}\n.qd-logo-light{display:none}\n:root:not(.dark) .qd-logo-dark{display:none}\n:root:not(.dark) .qd-logo-light{display:inline}\n.badge{font:600 .68rem ui-monospace,Menlo,monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--accent);border:1px solid var(--line);border-radius:999px;padding:4px 10px}\n.sp{flex:1}\n.who{display:flex;align-items:center;gap:8px;font-size:.85rem;color:var(--mute)}\n.av{width:30px;height:30px;border-radius:50%;object-fit:cover;background:var(--panel2);display:inline-flex;align-items:center;justify-content:center;font-weight:700;color:var(--fg);flex:none}\n.tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:16px}\n.tab{cursor:pointer}\n.tab[aria-selected=true]{background:var(--accent-grad);color:var(--accent-fg);border-color:transparent}\n.grid{display:grid;gap:12px}\n.kpis{grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr))}\n.kpi{padding:14px 16px}\n.kpi .l{font-size:.72rem;letter-spacing:.08em;text-transform:uppercase;color:var(--mute)}\n.kpi .v{font-size:1.9rem;font-weight:800;margin-top:4px;font-variant-numeric:tabular-nums}\n.kpi .s{font-size:.75rem;color:var(--mute);margin-top:2px}\n.two{grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr))}\n.grid>*,.panel,.card{min-width:0}\n.panel{padding:16px}\n.panel h3{margin:0 0 12px;font-size:.95rem}\n.bars .r{display:grid;grid-template-columns:minmax(80px,38%) 1fr 56px;gap:8px;align-items:center;font-size:.82rem;margin:6px 0}\n.bars .r .n{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.bars .r .b{height:8px;border-radius:99px;background:var(--panel2);overflow:hidden}\n.bars .r .b i{display:block;height:100%;background:var(--accent-grad-flat)}\n.bars .r .c{text-align:right;color:var(--mute);font-variant-numeric:tabular-nums}\ntable{width:100%;border-collapse:collapse;font-size:.84rem}\nth{font-size:.7rem;letter-spacing:.08em;text-transform:uppercase;color:var(--mute);text-align:left;padding:8px 10px;border-bottom:1px solid var(--line);white-space:nowrap}\ntd{padding:9px 10px;border-bottom:1px solid var(--line);vertical-align:middle}\ntr.click{cursor:pointer}\ntr.click:hover td{background:var(--panel2)}\n.tscroll{overflow-x:auto}\n.pill{display:inline-block;border:1px solid var(--line);border-radius:99px;padding:1px 8px;font-size:.72rem;color:var(--mute)}\n.pill.ok{color:var(--ok);border-color:var(--ok)}\n.pill.bad{color:var(--danger);border-color:var(--danger)}\n.pill.adm{color:var(--accent);border-color:var(--accent)}\n.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}\n.muted{color:var(--mute)}\n.mono{font-family:ui-monospace,Menlo,monospace;font-size:.8rem}\n.drawer{position:fixed;inset:0;background:#0009;z-index:50;display:flex;justify-content:flex-end}\n.drawer .in{width:min(560px,100%);height:100%;overflow:auto;background:var(--bg);border-left:1px solid var(--line);padding:18px}\n.empty{padding:30px;text-align:center;color:var(--mute)}\n.chart{width:100%;height:auto;display:block}\n.legend{display:flex;gap:14px;font-size:.78rem;color:var(--mute);margin-bottom:6px}\n.legend i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px;vertical-align:-1px}\n.note{font-size:.8rem;color:var(--mute);line-height:1.5}\n.ok-dot,.bad-dot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:8px}\n.ok-dot{background:var(--ok)}.bad-dot{background:var(--danger)}\n@media(max-width:640px){\n.rt thead{display:none}.rt,.rt tbody{display:block}\n.rt tr{display:block;padding:10px 12px;margin:8px 0;border:1px solid var(--line);border-radius:12px}\n.rt td{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border:0;padding:3px 0;text-align:right;overflow-wrap:anywhere}\n.rt td::before{content:attr(data-l);flex:none;color:var(--mute);font-size:.68rem;letter-spacing:.06em;text-transform:uppercase;padding-top:2px;text-align:left}\n.rt td:first-child{font-weight:600;text-align:left}.rt td:first-child::before{content:none}\n.rt td .note{text-align:right}\n.kpi .v{font-size:1.5rem}.wrap{padding:12px}\nheader.top{gap:8px}.who{flex:1 1 100%;min-width:0}.who span,.who a{overflow-wrap:anywhere;min-width:0}\n.tabs .btn,.tabs .tab{flex:1 1 calc(50% - 6px);justify-content:center}\n.kvt,.kvt tbody{display:block}.kvt tr{display:block;padding:8px 0;border-bottom:1px solid var(--line)}\n.kvt td{display:block;border:0;padding:1px 0;overflow-wrap:anywhere;white-space:normal}\n.kvt td:first-child{font-size:.72rem;letter-spacing:.06em;text-transform:uppercase;color:var(--mute)}\n.drawer .in{padding:14px}.panel{padding:12px}\n.bars .r{grid-template-columns:minmax(70px,34%) 1fr 44px}\n}\n<\/style>\n<\/head>\n<body>\n<div class=\"wrap\">\n  <header class=\"top\">\n    <a href=\"/\" aria-label=\"Back to site\"><img src=\"/img/logo.png\" alt=\"Qureshi Designer\" class=\"qd-logo-dark\"><img src=\"/img/logo-light.png\" alt=\"\" class=\"qd-logo-light\"><\/a>\n    <span class=\"badge\">Admin panel<\/span>\n    <span class=\"sp\"><\/span>\n    <div class=\"who\" id=\"who\"><\/div>\n    <a class=\"btn btn-sm\" href=\"/\">Back to site<\/a>\n  <\/header>\n  <nav class=\"tabs\" role=\"tablist\" id=\"tabs\"><\/nav>\n  <main id=\"view\"><\/main>\n<\/div>\n<div id=\"drawer\"><\/div>\n<script>\n(function () {\n  var $ = function (s, r) { return (r || document).querySelector(s); };\n  function esc(v) { return String(v == null ? '' : v).replace(/[&<>\"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', \"'\": '&#39;' }[c]; }); }\n  var nf = new Intl.NumberFormat('en-US');\n  function num(n) { return nf.format(Math.round(n || 0)); }\n  var pk = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Karachi', year: 'numeric', month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });\n  function fmt(ts) { if (!ts) return '-'; return pk.format(new Date(ts)) + ' PKT'; }\n  function iso(ts) { return ts ? new Date(ts).toISOString() : ''; }\n  function ago(ts) {\n    if (!ts) return '-'; var s = Math.max(0, (Date.now() - ts) / 1000);\n    if (s < 60) return 'just now'; if (s < 3600) return Math.floor(s / 60) + ' min ago';\n    if (s < 86400) return Math.floor(s / 3600) + ' h ago'; return Math.floor(s / 86400) + ' d ago';\n  }\n  var regionNames = null; try { regionNames = new Intl.DisplayNames(['en'], { type: 'region' }); } catch (e) {}\n  function country(c) { if (!c || c === 'Unknown') return 'Unknown'; try { return (regionNames && regionNames.of(c)) || c; } catch (e) { return c; } }\n  function api(path) { return fetch(path, { credentials: 'same-origin', cache: 'no-store' }).then(function (r) { if (r.status === 403) { throw new Error('forbidden'); } if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }); }\n  function avatar(email, name, has) {\n    var ini = esc((name || email || '?').trim().charAt(0).toUpperCase());\n    if (has) return '<img class=\"av\" src=\"/api/avatar?e=' + encodeURIComponent(email) + '\" alt=\"\" referrerpolicy=\"no-referrer\" onerror=\"this.outerHTML=\\'<span class=av>' + ini + '<\/span>\\'\">';\n    return '<span class=\"av\">' + ini + '<\/span>';\n  }\n\n  var state = { tab: 'overview', days: 7, signins: { page: 0, q: '' }, users: { page: 0, q: '' }, me: null };\n  var tabs = [['overview', 'Overview'], ['signins', 'Sign-in logs'], ['users', 'Users'], ['system', 'System']];\n\n  function renderTabs() {\n    $('#tabs').innerHTML = tabs.map(function (t) { return '<button class=\"btn tab\" role=\"tab\" aria-selected=\"' + (state.tab === t[0]) + '\" data-t=\"' + t[0] + '\">' + t[1] + '<\/button>'; }).join('');\n    document.querySelectorAll('.tab').forEach(function (b) { b.onclick = function () { state.tab = b.dataset.t; go(); }; });\n  }\n  function loading() { $('#view').innerHTML = '<div class=\"card empty\">Loading\u2026<\/div>'; }\n  function fail(e) { $('#view').innerHTML = '<div class=\"card empty\">' + (e && e.message === 'forbidden' ? 'Access denied.' : 'Could not load data: ' + esc(e && e.message)) + '<\/div>'; }\n  function go() { renderTabs(); loading(); ({ overview: overview, signins: signins, users: users, system: system }[state.tab])().catch(fail); }\n\n  // ---------- charts ----------\n  function dayList(n) {\n    var out = [], now = Date.now() + 5 * 3600 * 1000;\n    for (var i = n - 1; i >= 0; i--) out.push(new Date(now - i * 86400000).toISOString().slice(0, 10));\n    return out;\n  }\n  function lineChart(days, a, b, la, lb) {\n    var W = 720, H = 220, pl = 36, pr = 10, pt = 10, pb = 24;\n    var mx = 1; days.forEach(function (d) { mx = Math.max(mx, a[d] || 0, b[d] || 0); });\n    mx = Math.max(4, niceMax(mx));\n    var x = function (i) { return pl + (days.length < 2 ? 0 : i * (W - pl - pr) / (days.length - 1)); };\n    var y = function (v) { return pt + (H - pt - pb) * (1 - v / mx); };\n    var path = function (m) { return days.map(function (d, i) { return (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(m[d] || 0).toFixed(1); }).join(' '); };\n    var grid = '', k;\n    for (k = 0; k <= 4; k++) { var v = mx * k / 4, yy = y(v); grid += '<line x1=\"' + pl + '\" x2=\"' + (W - pr) + '\" y1=\"' + yy + '\" y2=\"' + yy + '\" stroke=\"var(--line)\"/><text x=\"' + (pl - 6) + '\" y=\"' + (yy + 4) + '\" text-anchor=\"end\" font-size=\"10\" fill=\"var(--mute)\">' + num(v) + '<\/text>'; }\n    var step = Math.ceil(days.length / 7), lbl = '';\n    days.forEach(function (d, i) { if (i % step === 0 || i === days.length - 1) lbl += '<text x=\"' + x(i) + '\" y=\"' + (H - 6) + '\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--mute)\">' + d.slice(5) + '<\/text>'; });\n    var dots = days.map(function (d, i) { return '<circle cx=\"' + x(i) + '\" cy=\"' + y(a[d] || 0) + '\" r=\"3\" fill=\"var(--accent)\"><title>' + d + ': ' + (a[d] || 0) + ' ' + la + ', ' + (b[d] || 0) + ' ' + lb + '<\/title><\/circle>'; }).join('');\n    return '<div class=\"legend\"><span><i style=\"background:var(--accent)\"><\/i>' + la + '<\/span><span><i style=\"background:var(--violet)\"><\/i>' + lb + '<\/span><\/div>' +\n      '<svg class=\"chart\" viewBox=\"0 0 ' + W + ' ' + H + '\" role=\"img\" aria-label=\"' + la + ' and ' + lb + ' per day\">' + grid + lbl +\n      '<path d=\"' + path(b) + '\" fill=\"none\" stroke=\"var(--violet)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>' +\n      '<path d=\"' + path(a) + '\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/>' + dots + '<\/svg>';\n  }\n  function niceMax(v) { var p = Math.pow(10, Math.floor(Math.log10(v))); var m = v / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; }\n  function barChart(days, m, label) {\n    var W = 720, H = 160, pl = 36, pr = 10, pt = 10, pb = 22, mx = 1;\n    days.forEach(function (d) { mx = Math.max(mx, m[d] || 0); }); mx = Math.max(4, niceMax(mx));\n    var bw = (W - pl - pr) / days.length;\n    var bars = days.map(function (d, i) { var h = (H - pt - pb) * (m[d] || 0) / mx; return '<rect x=\"' + (pl + i * bw + bw * .15) + '\" y=\"' + (H - pb - h) + '\" width=\"' + (bw * .7) + '\" height=\"' + Math.max(h, 0) + '\" rx=\"3\" fill=\"var(--accent)\" opacity=\".9\"><title>' + d + ': ' + (m[d] || 0) + ' ' + label + '<\/title><\/rect>'; }).join('');\n    var step = Math.ceil(days.length / 7), lbl = '';\n    days.forEach(function (d, i) { if (i % step === 0 || i === days.length - 1) lbl += '<text x=\"' + (pl + i * bw + bw / 2) + '\" y=\"' + (H - 6) + '\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--mute)\">' + d.slice(5) + '<\/text>'; });\n    return '<svg class=\"chart\" viewBox=\"0 0 ' + W + ' ' + H + '\" role=\"img\" aria-label=\"' + label + ' per day\"><line x1=\"' + pl + '\" x2=\"' + (W - pr) + '\" y1=\"' + (H - pb) + '\" y2=\"' + (H - pb) + '\" stroke=\"var(--line)\"/><text x=\"' + (pl - 6) + '\" y=\"' + (pt + 8) + '\" text-anchor=\"end\" font-size=\"10\" fill=\"var(--mute)\">' + num(mx) + '<\/text>' + bars + lbl + '<\/svg>';\n  }\n  function bars(rows, nameFn) {\n    if (!rows || !rows.length) return '<div class=\"muted note\">No data yet for this period.<\/div>';\n    var mx = Math.max.apply(null, rows.map(function (r) { return r.uv || 0; })) || 1;\n    return '<div class=\"bars\">' + rows.map(function (r) { return '<div class=\"r\"><span class=\"n\" title=\"' + esc(nameFn ? nameFn(r.k) : r.k) + '\">' + esc(nameFn ? nameFn(r.k) : r.k) + '<\/span><span class=\"b\"><i style=\"width:' + Math.max(3, (r.uv || 0) / mx * 100) + '%\"><\/i><\/span><span class=\"c\">' + num(r.uv) + '<\/span><\/div>'; }).join('') + '<\/div>';\n  }\n\n  // ---------- views ----------\n  function overview() {\n    return api('/api/admin/overview?days=' + state.days).then(function (d) {\n      var t = d.totals, n = Math.max(state.days, 2);\n      var days = dayList(n === 1 ? 2 : n);\n      var pv = {}, uv = {}, si = {};\n      d.series.forEach(function (r) { pv[r.day] = r.pv; uv[r.day] = r.uv; });\n      d.seriesSignins.forEach(function (r) { si[r.day] = r.c; });\n      var ranges = [[1, '24 hours'], [7, '7 days'], [30, '30 days'], [90, '90 days']];\n      var kp = function (l, v, s) { return '<div class=\"card kpi\"><div class=\"l\">' + l + '<\/div><div class=\"v\">' + v + '<\/div><div class=\"s\">' + (s || '&nbsp;') + '<\/div><\/div>'; };\n      $('#view').innerHTML =\n        '<div class=\"row\" style=\"margin-bottom:12px\"><strong>Period<\/strong>' + ranges.map(function (r) { return '<button class=\"btn btn-sm' + (state.days === r[0] ? ' btn-primary' : '') + '\" data-d=\"' + r[0] + '\">' + r[1] + '<\/button>'; }).join('') + '<span class=\"sp\"><\/span><span class=\"muted note\">Updated ' + fmt(d.generatedAt) + '<\/span><button class=\"btn btn-sm\" id=\"refresh\">Refresh<\/button><\/div>' +\n        '<div class=\"grid kpis\">' +\n        kp('Unique visitors', num(t.visitors), num(t.newVisitors) + ' new \u00b7 ' + num(t.returningVisitors) + ' returning') +\n        kp('Page views', num(t.pageviews), num(t.sessions) + ' sessions') +\n        kp('Visitors, last 30 min', num(t.liveVisitors30m), 'near real time') +\n        kp('Sign-ins', num(t.signins), num(t.signedInUsers) + ' different users') +\n        kp('Registered users', num(t.users), '+' + num(t.newUsers) + ' in this period') +\n        kp('Caption jobs', num(t.captionJobs), num(t.captionMinutes) + ' audio minutes') +\n        kp('Audio Studio opens', num(t.audioStudioOpens), 'in this period') +\n        kp('All-time visitors', num(t.allTimeVisitors), num(t.signinsAllTime) + ' sign-ins \u00b7 ' + num(t.captionJobsAllTime) + ' caption jobs') +\n        '<\/div>' +\n        '<div class=\"grid two\" style=\"margin-top:12px\"><div class=\"card panel\"><h3>Traffic per day<\/h3>' + lineChart(days, uv, pv, 'Unique visitors', 'Page views') + '<\/div>' +\n        '<div class=\"card panel\"><h3>Sign-ins per day<\/h3>' + barChart(days, si, 'sign-ins') + '<p class=\"note\" style=\"margin:10px 0 0\">Daily buckets use Pakistan time (UTC+5).<\/p><\/div><\/div>' +\n        '<div class=\"grid two\" style=\"margin-top:12px\">' +\n        '<div class=\"card panel\"><h3>Countries (unique visitors)<\/h3>' + bars(d.countries, country) + '<\/div>' +\n        '<div class=\"card panel\"><h3>Where visitors come from<\/h3>' + bars(d.referrers) + '<\/div>' +\n        '<div class=\"card panel\"><h3>Devices<\/h3>' + bars(d.devices) + '<\/div>' +\n        '<div class=\"card panel\"><h3>Browsers<\/h3>' + bars(d.browsers) + '<\/div>' +\n        '<div class=\"card panel\"><h3>Operating systems<\/h3>' + bars(d.systems) + '<\/div>' +\n        '<div class=\"card panel\"><h3>Pages<\/h3>' + bars(d.pages) + '<\/div><\/div>' +\n        '<div class=\"card panel\" style=\"margin-top:12px\"><h3>Latest sign-ins<\/h3>' + signinTable(d.recentSignins) + '<\/div>' +\n        '<p class=\"note\">How the numbers are counted: every real page load in a browser sends one small first-party beacon. Known bots and crawlers are dropped, each browser gets a random anonymous visitor id, and no raw IP addresses are stored. Only the country is kept. Numbers are therefore lower than server hit counts, and closer to real people.<\/p>';\n      document.querySelectorAll('[data-d]').forEach(function (b) { b.onclick = function () { state.days = +b.dataset.d; go(); }; });\n      $('#refresh').onclick = go;\n    });\n  }\n  function signinTable(rows) {\n    if (!rows.length) return '<div class=\"empty\">No sign-ins yet.<\/div>';\n    return '<div class=\"tscroll\"><table class=\"rt\"><thead><tr><th>User<\/th><th>Email<\/th><th>Exact time<\/th><th>Location<\/th><th>Device<\/th><\/tr><\/thead><tbody>' + rows.map(function (r) {\n      return '<tr><td><span class=\"row\" style=\"flex-wrap:nowrap\">' + avatar(r.email, r.name, true) + esc(r.name) + '<\/span><\/td><td>' + esc(r.email) + '<\/td><td title=\"' + esc(iso(r.ts)) + '\">' + fmt(r.ts) + '<div class=\"muted note\">' + ago(r.ts) + '<\/div><\/td><td>' + esc([r.city, country(r.country)].filter(Boolean).join(', ')) + '<\/td><td>' + esc([r.browser, r.os, r.device].filter(Boolean).join(' \u00b7 ')) + '<\/td><\/tr>';\n    }).join('') + '<\/tbody><\/table><\/div>';\n  }\n  function pager(kind, total, page, size) {\n    var pages = Math.max(1, Math.ceil(total / size));\n    return '<div class=\"row\" style=\"margin-top:12px\"><span class=\"muted note\">' + num(total) + ' total \u00b7 page ' + (page + 1) + ' of ' + pages + '<\/span><span class=\"sp\"><\/span><button class=\"btn btn-sm\" data-pg=\"' + (page - 1) + '\"' + (page <= 0 ? ' disabled' : '') + '>Previous<\/button><button class=\"btn btn-sm\" data-pg=\"' + (page + 1) + '\"' + (page + 1 >= pages ? ' disabled' : '') + '>Next<\/button><\/div>';\n  }\n  function searchBox(kind, ph) {\n    return '<form class=\"row\" id=\"sf\" style=\"margin-bottom:12px\"><input class=\"field\" style=\"max-width:340px\" name=\"q\" placeholder=\"' + ph + '\" value=\"' + esc(state[kind].q) + '\"><button class=\"btn btn-sm btn-primary\" type=\"submit\">Search<\/button>' + (state[kind].q ? '<button class=\"btn btn-sm\" type=\"button\" id=\"clr\">Clear<\/button>' : '') + '<\/form>';\n  }\n  function bindList(kind) {\n    $('#sf').onsubmit = function (e) { e.preventDefault(); state[kind].q = new FormData(e.target).get('q').trim(); state[kind].page = 0; go(); };\n    var c = $('#clr'); if (c) c.onclick = function () { state[kind].q = ''; state[kind].page = 0; go(); };\n    document.querySelectorAll('[data-pg]').forEach(function (b) { b.onclick = function () { state[kind].page = +b.dataset.pg; go(); }; });\n  }\n  function signins() {\n    var s = state.signins;\n    return api('/api/admin/signins?size=25&page=' + s.page + '&q=' + encodeURIComponent(s.q)).then(function (d) {\n      $('#view').innerHTML = '<div class=\"card panel\"><div class=\"row\"><h3 style=\"margin:0\">Sign-in logs<\/h3><span class=\"sp\"><\/span><a class=\"btn btn-sm\" href=\"/api/admin/signins.csv\">Download CSV<\/a><\/div><p class=\"note\">Every Google sign-in with the exact time (Pakistan time, full UTC time on hover), the account email and the sign-in device.<\/p>' + searchBox('signins', 'Search by email or name') + signinTable(d.rows) + pager('signins', d.total, d.page, d.size) + '<\/div>';\n      bindList('signins');\n    });\n  }\n  function users() {\n    var s = state.users;\n    return api('/api/admin/users?size=25&page=' + s.page + '&q=' + encodeURIComponent(s.q)).then(function (d) {\n      var rows = d.rows.length ? '<div class=\"tscroll\"><table class=\"rt\"><thead><tr><th>User<\/th><th>Email<\/th><th>First seen<\/th><th>Last sign-in<\/th><th>Sign-ins<\/th><th>Projects<\/th><th>Caption jobs<\/th><th>Country<\/th><th>Status<\/th><\/tr><\/thead><tbody>' + d.rows.map(function (r) {\n        return '<tr class=\"click\" data-e=\"' + esc(r.email) + '\"><td><span class=\"row\" style=\"flex-wrap:nowrap\">' + avatar(r.email, r.name, r.has_avatar) + esc(r.name) + '<\/span><\/td><td>' + esc(r.email) + '<\/td><td>' + fmt(r.first_seen) + '<\/td><td title=\"' + esc(iso(r.last_seen)) + '\">' + fmt(r.last_seen) + '<div class=\"muted note\">' + ago(r.last_seen) + '<\/div><\/td><td>' + num(r.sign_in_count) + '<\/td><td>' + num(r.projects) + '<\/td><td>' + num(r.jobs) + ' <span class=\"muted note\">(' + (Math.round(r.secs / 6) / 10) + ' min)<\/span><\/td><td>' + esc(country(r.country)) + '<\/td><td>' + (r.isAdmin ? '<span class=\"pill adm\">Admin<\/span>' : r.blocked ? '<span class=\"pill bad\">Blocked<\/span>' : '<span class=\"pill ok\">Active<\/span>') + '<\/td><\/tr>';\n      }).join('') + '<\/tbody><\/table><\/div>' : '<div class=\"empty\">No users yet.<\/div>';\n      $('#view').innerHTML = '<div class=\"card panel\"><h3>Users<\/h3><p class=\"note\">Click a user to see the full account details, sign-in history and saved projects.<\/p>' + searchBox('users', 'Search by email or name') + rows + pager('users', d.total, d.page, d.size) + '<\/div>';\n      bindList('users');\n      document.querySelectorAll('tr.click').forEach(function (tr) { tr.onclick = function () { openUser(tr.dataset.e); }; });\n    });\n  }\n  function kv(k, v) { return '<tr><td class=\"muted\" style=\"width:140px\">' + k + '<\/td><td>' + v + '<\/td><\/tr>'; }\n  function openUser(email) {\n    api('/api/admin/user?e=' + encodeURIComponent(email)).then(function (d) {\n      var u = d.user;\n      var h = '<div class=\"drawer\" id=\"dr\"><div class=\"in\"><div class=\"row\"><span class=\"row\" style=\"flex-wrap:nowrap\">' + avatar(u.email, u.name, u.has_avatar).replace('class=\"av\"', 'class=\"av\" style=\"width:54px;height:54px;font-size:1.3rem\"') + '<div><strong style=\"font-size:1.1rem\">' + esc(u.name) + '<\/strong><div class=\"muted\">' + esc(u.email) + '<\/div><\/div><\/span><span class=\"sp\"><\/span><button class=\"btn btn-sm\" id=\"cl\">Close<\/button><\/div>' +\n        '<table class=\"kvt\" style=\"margin-top:14px\"><tbody>' + kv('Status', u.isAdmin ? '<span class=\"pill adm\">Admin<\/span>' : u.blocked ? '<span class=\"pill bad\">Blocked<\/span>' : '<span class=\"pill ok\">Active<\/span>') +\n        kv('First seen', fmt(u.first_seen)) + kv('Last sign-in', fmt(u.last_seen)) + kv('Total sign-ins', num(u.sign_in_count)) +\n        kv('Last location', esc([u.city, country(u.country)].filter(Boolean).join(', ') || '-')) + kv('Last device', esc([u.browser, u.os, u.device].filter(Boolean).join(' \u00b7 ') || '-')) + kv('Language', esc(u.locale || '-')) +\n        kv('Google ID', '<span class=\"mono\">' + esc(u.sub || '-') + '<\/span>') + '<\/tbody><\/table>' +\n        (u.isAdmin ? '' : '<div class=\"row\" style=\"margin-top:12px\"><button class=\"btn btn-sm ' + (u.blocked ? 'btn-primary' : '') + '\" id=\"blk\">' + (u.blocked ? 'Unblock user' : 'Block user') + '<\/button><span class=\"muted note\">Blocked users cannot sign in or generate captions.<\/span><\/div>') +\n        '<h3 style=\"margin:20px 0 6px\">Recent sign-ins<\/h3>' + (d.signins.length ? '<div class=\"tscroll\"><table><tbody>' + d.signins.map(function (s) { return '<tr><td title=\"' + esc(iso(s.ts)) + '\">' + fmt(s.ts) + '<\/td><td>' + esc([s.city, country(s.country)].filter(Boolean).join(', ')) + '<\/td><td class=\"muted\">' + esc([s.browser, s.os].filter(Boolean).join(' \u00b7 ')) + '<\/td><\/tr>'; }).join('') + '<\/tbody><\/table><\/div>' : '<div class=\"muted note\">None<\/div>') +\n        '<h3 style=\"margin:20px 0 6px\">Saved projects (' + d.projects.length + ')<\/h3>' + (d.projects.length ? '<div class=\"tscroll\"><table><tbody>' + d.projects.map(function (p) { return '<tr><td>' + esc(p.name) + '<\/td><td class=\"muted\">' + fmt(p.updated_at) + '<\/td><td class=\"muted\">' + Math.round(p.size / 1024) + ' KB<\/td><\/tr>'; }).join('') + '<\/tbody><\/table><\/div>' : '<div class=\"muted note\">None<\/div>') +\n        '<h3 style=\"margin:20px 0 6px\">Caption jobs<\/h3>' + (d.jobs.length ? '<div class=\"tscroll\"><table><tbody>' + d.jobs.map(function (j) { return '<tr><td>' + fmt(j.ts) + '<\/td><td>' + esc(j.lang || '') + '<\/td><td class=\"muted\">' + (Math.round(j.secs / 6) / 10) + ' min<\/td><td class=\"muted\">' + esc(j.provider || '') + '<\/td><\/tr>'; }).join('') + '<\/tbody><\/table><\/div>' : '<div class=\"muted note\">None<\/div>') +\n        '<\/div><\/div>';\n      $('#drawer').innerHTML = h;\n      $('#cl').onclick = function () { $('#drawer').innerHTML = ''; };\n      $('#dr').onclick = function (e) { if (e.target.id === 'dr') $('#drawer').innerHTML = ''; };\n      var b = $('#blk'); if (b) b.onclick = function () {\n        fetch('/api/admin/block', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: u.email, blocked: !u.blocked }) }).then(function () { openUser(u.email); go(); });\n      };\n    }).catch(fail);\n  }\n  function system() {\n    return api('/api/admin/overview?days=1').then(function (d) {\n      var s = d.system;\n      var row = function (ok, label, hint) { return '<tr><td><span class=\"' + (ok ? 'ok-dot' : 'bad-dot') + '\"><\/span>' + label + '<\/td><td class=\"muted note\">' + hint + '<\/td><\/tr>'; };\n      $('#view').innerHTML = '<div class=\"card panel\"><h3>System status<\/h3><table class=\"kvt\"><tbody>' +\n        row(s.db, 'Database (D1)', s.db ? 'Connected. Tables are created automatically.' : 'Add a D1 binding named DB.') +\n        row(s.googleSignIn, 'Google sign-in', s.googleSignIn ? 'GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET and SESSION_SECRET are set.' : 'Set GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET and SESSION_SECRET.') +\n        row(!!s.transcriptionProvider, 'Cloud transcription', s.transcriptionProvider ? 'Active provider: ' + esc(s.transcriptionProvider) + (s.elevenlabs && s.groq ? ' (the other one is the backup)' : '') : 'Set ELEVENLABS_API_KEY and/or GROQ_API_KEY.') +\n        '<tr><td>Daily limit per user<\/td><td class=\"muted note\">' + s.dailyMinutesLimit + ' audio minutes per 24 hours (change with DAILY_MINUTES_LIMIT). Admins are unlimited.<\/td><\/tr>' +\n        '<tr><td>Admin access<\/td><td class=\"muted note\">' + s.adminEmails.map(esc).join(', ') + '<\/td><\/tr>' +\n        '<tr><td>Time zone<\/td><td class=\"muted note\">' + esc(s.timezone) + '<\/td><\/tr><\/tbody><\/table><\/div>';\n    });\n  }\n\n  fetch('/api/me', { credentials: 'same-origin', cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (m) {\n    state.me = m.user;\n    if (m.user) $('#who').innerHTML = avatar(m.user.email, m.user.name, !!m.user.picture) + '<span>' + esc(m.user.email) + '<\/span>';\n    go();\n  }).catch(go);\n})();\n\n  (function () {\n    function lab() { document.querySelectorAll('table.rt').forEach(function (t) { var h = [].map.call(t.querySelectorAll('thead th'), function (x) { return x.textContent; }); t.querySelectorAll('tbody tr').forEach(function (r) { [].forEach.call(r.children, function (td, i) { if (!td.dataset.l) td.dataset.l = h[i] || ''; }); }); }); }\n    var v = document.getElementById('view'); if (v) { new MutationObserver(lab).observe(v, { childList: true, subtree: true }); lab(); }\n  })();\n<\/script>\n<\/body>\n<\/html>\n";
