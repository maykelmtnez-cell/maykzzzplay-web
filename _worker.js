/* MaykzzzPlay · Cloudflare Workers (_worker.js): login OAuth Twitch /
   Battle.net + assets estáticos (binding ASSETS en wrangler.jsonc).
   Secretos SOLO por variables del Worker (Settings → Variables
   and secrets):
   TWITCH_CLIENT_ID, TWITCH_CLIENT_SECRET, BATTLENET_CLIENT_ID,
   BATTLENET_CLIENT_SECRET, SESSION_SECRET. Nunca en este código.
   Administrador SOLO por lista blanca en variables secretas:
   ADMIN_TWITCH_LOGINS (logins de Twitch separados por comas) y
   ADMIN_BATTLETAGS (BattleTags separados por comas). Nadie puede
   darse admin desde la web ni desde el navegador.
   Panel de administrador (22 dic 2026): base de datos D1 con binding
   DB (wrangler.jsonc). Al iniciar sesión se registra el usuario en la
   tabla users (se crea sola) y el navegador manda un latido de
   presencia cada 45 s a /api/presence. GET /api/admin/panel, solo
   admin, devuelve total registrados, conectados (latido en los
   últimos 2 min) y última conexión de cada uno. Sin binding DB la
   web sigue funcionando y el panel avisa de que falta conectar D1.
   POST /api/presence/status {names:[...]} es para Mensajes: devuelve
   SOLO si cada nombre pedido está en línea (true/false), sin lista
   completa, sin última conexión y sin datos de cuenta.
   Miembros (22 dic 2026): el perfil público (nombre, rango, rol,
   servidor, equipo, héroes, redes, Discord, BattleTag, victorias,
   insignias y Flash de Buscar dúo) se sincroniza a D1 con
   POST /api/profile (solo con sesión, cada uno el suyo) y se lista
   con GET /api/members. Ese listado NO lleva última conexión ni
   estado en línea: eso sigue siendo solo del panel de administrador
   y del punto de Mensajes. */
const SESSION_COOKIE = "mp_session";
const STATE_COOKIE = "mp_oauth_state";
const SESSION_DAYS = 30;

const PROVIDERS = {
  twitch: {
    label: "Twitch",
    idVar: "TWITCH_CLIENT_ID",
    secretVar: "TWITCH_CLIENT_SECRET",
    authorize: "https://id.twitch.tv/oauth2/authorize",
    scope: "user:read:email",
  },
  battlenet: {
    label: "Battle.net",
    idVar: "BATTLENET_CLIENT_ID",
    secretVar: "BATTLENET_CLIENT_SECRET",
    authorize: "https://oauth.battle.net/authorize",
    scope: "openid",
  },
};

function b64url(bytes) {
  let s = "";
  for (const b of new Uint8Array(bytes)) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function b64urlDecode(str) {
  str = str.replace(/-/g, "+").replace(/_/g, "/");
  while (str.length % 4) str += "=";
  const bin = atob(str);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}
async function hmac(secret, data) {
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
  return crypto.subtle.sign("HMAC", key, new TextEncoder().encode(data));
}
async function signSession(env, user) {
  const payload = b64url(new TextEncoder().encode(JSON.stringify({
    user, exp: Math.floor(Date.now() / 1000) + SESSION_DAYS * 86400,
  })));
  const sig = b64url(await hmac(env.SESSION_SECRET, payload));
  return payload + "." + sig;
}
async function readSession(env, request) {
  if (!env.SESSION_SECRET) return null;
  const raw = cookie(request, SESSION_COOKIE);
  if (!raw) return null;
  const [payload, sig] = raw.split(".");
  if (!payload || !sig) return null;
  const expected = b64url(await hmac(env.SESSION_SECRET, payload));
  if (!timingSafeEqual(sig, expected)) return null;
  try {
    const data = JSON.parse(new TextDecoder().decode(b64urlDecode(payload)));
    if (!data.exp || data.exp < Date.now() / 1000) return null;
    return data.user || null;
  } catch { return null; }
}
function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
function cookie(request, name) {
  const header = request.headers.get("cookie") || "";
  for (const part of header.split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return decodeURIComponent(v.join("="));
  }
  return null;
}
function setCookie(name, value, maxAge) {
  return `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`;
}
function redirect(url, cookies = []) {
  const headers = new Headers({ location: url });
  for (const c of cookies) headers.append("set-cookie", c);
  return new Response(null, { status: 302, headers });
}
function missingVars(env, provider) {
  const p = PROVIDERS[provider];
  const missing = [];
  if (!env[p.idVar]) missing.push(p.idVar);
  if (!env[p.secretVar]) missing.push(p.secretVar);
  if (!env.SESSION_SECRET) missing.push("SESSION_SECRET");
  return missing;
}
function configured(env) {
  return {
    twitch: missingVars(env, "twitch").length === 0,
    battlenet: missingVars(env, "battlenet").length === 0,
    adminTwitch: allowlist(env.ADMIN_TWITCH_LOGINS).length > 0,
    adminBattlenet: allowlist(env.ADMIN_BATTLETAGS).length > 0,
  };
}
function configPage(provider, missing) {
  const label = PROVIDERS[provider].label;
  const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Falta configurar · MaykzzzPlay</title>
<style>body{margin:0;background:#0b1220;color:#e8eef7;font-family:system-ui,sans-serif;display:grid;place-items:center;min-height:100vh}
.box{max-width:520px;margin:20px;background:#141e30;border:1px solid #2a3c5c;border-radius:6px;padding:28px}
h1{margin:0 0 12px;font-size:28px}code{background:#0b1220;padding:2px 7px;border-radius:4px;color:#ffd23f}
a{display:inline-block;margin-top:18px;background:#f99e1a;color:#1a1206;font-weight:800;text-decoration:none;padding:12px 22px;clip-path:polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%)}</style></head>
<body><div class="box"><h1>⚠️ Falta configurar el inicio de sesión con ${label}</h1>
<p>Maykzzz aún tiene que poner estas claves en Cloudflare (Worker maykzzzplay → Settings → Variables and secrets):</p>
<p>${missing.map((m) => `<code>${m}</code>`).join(" ")}</p>
<p>En cuanto estén puestas y se vuelva a subir la web, este botón funcionará. El resto de la página sigue funcionando.</p>
<a href="/">Volver a MaykzzzPlay</a></div></body></html>`;
  return new Response(html, { status: 503, headers: { "content-type": "text/html; charset=utf-8" } });
}
function errorPage(message) {
  const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Error · MaykzzzPlay</title>
<style>body{margin:0;background:#0b1220;color:#e8eef7;font-family:system-ui,sans-serif;display:grid;place-items:center;min-height:100vh}
.box{max-width:520px;margin:20px;background:#141e30;border:1px solid #2a3c5c;border-radius:6px;padding:28px}
a{display:inline-block;margin-top:18px;background:#f99e1a;color:#1a1206;font-weight:800;text-decoration:none;padding:12px 22px;clip-path:polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%)}</style></head>
<body><div class="box"><h1>No se ha podido iniciar sesión</h1><p>${message}</p>
<a href="/">Volver e intentarlo de nuevo</a></div></body></html>`;
  return new Response(html, { status: 400, headers: { "content-type": "text/html; charset=utf-8" } });
}

function allowlist(value) {
  return String(value || "").split(",").map((x) => x.trim().toLowerCase()).filter(Boolean);
}
function isAdmin(env, user) {
  if (!user) return false;
  if (user.provider === "twitch")
    return !!user.login && allowlist(env.ADMIN_TWITCH_LOGINS).includes(String(user.login).toLowerCase());
  if (user.provider === "battlenet") {
    const tag = String(user.battletag || user.login || "").toLowerCase();
    return !!tag && allowlist(env.ADMIN_BATTLETAGS).includes(tag);
  }
  return false;
}


/* ---------- D1: registro de usuarios + presencia ---------- */
const ONLINE_MS = 2 * 60 * 1000;
let dbReady = null;
/* Columnas del perfil público de Miembros. Se añaden solas a la tabla
   users que ya existe en producción (migración sin SQL manual). */
const PROFILE_COLUMNS = {
  profile_name: "TEXT NOT NULL DEFAULT ''",
  rank: "TEXT NOT NULL DEFAULT ''",
  role: "TEXT NOT NULL DEFAULT ''",
  server: "TEXT NOT NULL DEFAULT ''",
  team: "TEXT NOT NULL DEFAULT ''",
  heroes: "TEXT NOT NULL DEFAULT '[]'",
  instagram: "TEXT NOT NULL DEFAULT ''",
  twitch_social: "TEXT NOT NULL DEFAULT ''",
  discord: "TEXT NOT NULL DEFAULT ''",
  profile_battletag: "TEXT NOT NULL DEFAULT ''",
  wins_solo: "INTEGER NOT NULL DEFAULT 0",
  wins_team: "INTEGER NOT NULL DEFAULT 0",
  badges: "TEXT NOT NULL DEFAULT '[]'",
  flash_until: "INTEGER NOT NULL DEFAULT 0",
  profile_updated: "INTEGER NOT NULL DEFAULT 0",
};
async function getDb(env) {
  if (!env.DB) return null;
  if (!dbReady) {
    dbReady = (async () => {
      await env.DB.prepare(
        `CREATE TABLE IF NOT EXISTS users (
           provider TEXT NOT NULL,
           provider_id TEXT NOT NULL,
           login TEXT NOT NULL DEFAULT '',
           display_name TEXT NOT NULL DEFAULT '',
           battletag TEXT NOT NULL DEFAULT '',
           avatar TEXT NOT NULL DEFAULT '',
           created_at INTEGER NOT NULL,
           last_seen INTEGER NOT NULL,
           PRIMARY KEY (provider, provider_id)
         )`).run();
      const info = await env.DB.prepare("PRAGMA table_info(users)").all();
      const have = new Set((info.results || []).map((r) => r.name));
      for (const [col, def] of Object.entries(PROFILE_COLUMNS)) {
        if (!have.has(col))
          await env.DB.prepare(`ALTER TABLE users ADD COLUMN ${col} ${def}`).run();
      }
      return true;
    })().catch(() => { dbReady = null; return false; });
  }
  return (await dbReady) ? env.DB : null;
}
async function registerUser(env, user) {
  const db = await getDb(env);
  if (!db || !user) return false;
  const now = Date.now();
  await db.prepare(
    `INSERT INTO users (provider, provider_id, login, display_name, battletag, avatar, created_at, last_seen)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(provider, provider_id) DO UPDATE SET
       login = excluded.login,
       display_name = excluded.display_name,
       battletag = excluded.battletag,
       avatar = excluded.avatar,
       last_seen = excluded.last_seen`)
    .bind(user.provider, String(user.id), user.login || "",
      user.displayName || user.login || "", user.battletag || "",
      user.avatar || "", now, now).run();
  return true;
}
async function markOffline(env, user) {
  const db = await getDb(env);
  if (!db || !user) return;
  await db.prepare(
    "UPDATE users SET last_seen = ? WHERE provider = ? AND provider_id = ?")
    .bind(Date.now() - ONLINE_MS - 1000, user.provider, String(user.id)).run();
}
function json(data, status = 200) {
  return Response.json(data, { status, headers: { "cache-control": "no-store" } });
}
async function presence(env, request, offline) {
  const user = await readSession(env, request);
  if (!user) return json({ ok: false, error: "sin_sesion" }, 401);
  try {
    if (offline) await markOffline(env, user);
    else await registerUser(env, user);
  } catch { /* presencia nunca rompe la web */ }
  return json({ ok: true, db: !!env.DB });
}
async function presenceStatus(env, request) {
  let names = [];
  try {
    const body = await request.json();
    if (Array.isArray(body?.names)) names = body.names;
  } catch { return json({ ok: false, error: "json_invalido" }, 400); }
  // Solo los nombres pedidos (máx. 100), nunca la lista de registrados.
  const wanted = [...new Map(names
    .filter((n) => typeof n === "string")
    .map((n) => n.trim().slice(0, 80))
    .filter(Boolean)
    .map((n) => [n.toLowerCase(), n])).values()].slice(0, 100);
  const online = Object.fromEntries(wanted.map((n) => [n, false]));
  if (!wanted.length) return json({ ok: true, online });
  const db = await getDb(env);
  if (!db) return json({ ok: true, online, db: false });
  const keys = wanted.map((n) => n.toLowerCase());
  const ph = keys.map(() => "?").join(",");
  try {
    const { results } = await db.prepare(
      `SELECT login, display_name, battletag, last_seen FROM users
       WHERE lower(display_name) IN (${ph})
          OR lower(login) IN (${ph})
          OR lower(battletag) IN (${ph})
          OR lower(CASE WHEN instr(battletag, '#') > 0
                        THEN substr(battletag, 1, instr(battletag, '#') - 1)
                        ELSE battletag END) IN (${ph})`)
      .bind(...keys, ...keys, ...keys, ...keys).all();
    const now = Date.now();
    for (const r of results || []) {
      if (now - r.last_seen > ONLINE_MS) continue;
      const aliases = [r.display_name, r.login, r.battletag,
        String(r.battletag || "").split("#")[0]];
      for (const a of aliases) {
        const hit = wanted.find((n) => n.toLowerCase() === String(a || "").toLowerCase());
        if (hit) online[hit] = true;
      }
    }
  } catch { /* sin D1 o error: todos desconectados, no se rompe Mensajes */ }
  return json({ ok: true, online });
}

/* ---------- Miembros: perfil público en D1 ---------- */
const RANKS_OK = ["Sin rango", "Bronce", "Plata", "Oro", "Platino", "Diamante",
  "Esmeralda", "Maestro", "Gran Maestro", "Campeón", "Top 500"];
const ROLES_OK = ["Tanque", "DPS", "Support"];
const SERVERS_OK = ["Europa", "Latinoamérica", "Norteamérica", "Asia"];
function cleanText(v, max) {
  return String(v ?? "").replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, max);
}
function cleanHandle(v) {
  // Acepta "@usuario", "usuario" o la URL del perfil; guarda solo el usuario.
  let h = cleanText(v, 200);
  h = h.replace(/^https?:\/\/(www\.)?(instagram\.com|twitch\.tv)\//i, "");
  h = h.split(/[/?#\s]/)[0].replace(/^@+/, "");
  return /^[A-Za-z0-9._-]{1,40}$/.test(h) ? h : "";
}
function cleanBattletag(v) {
  const bt = cleanText(v, 60);
  return /^[^#\s]{2,30}#\d{3,10}$/.test(bt) ? bt : "";
}
function cleanCount(v) {
  const n = Math.floor(Number(v) || 0);
  return Math.min(1000000, Math.max(0, n));
}
function cleanHeroes(v) {
  if (!Array.isArray(v)) return [];
  return [...new Set(v.map((h) => cleanText(h, 40)).filter(Boolean))].slice(0, 55);
}
function cleanBadges(v) {
  if (!Array.isArray(v)) return [];
  return v.slice(0, 21).map((b) => ({
    name: cleanText(b?.name, 40),
    icon: cleanText(b?.icon, 8),
    level: ["Bronce", "Plata", "Oro"].includes(b?.level) ? b.level : "",
  })).filter((b) => b.name);
}
async function syncProfile(env, request) {
  const user = await readSession(env, request);
  if (!user) return json({ ok: false, error: "sin_sesion" }, 401);
  let body;
  try { body = await request.json(); }
  catch { return json({ ok: false, error: "json_invalido" }, 400); }
  const db = await getDb(env);
  if (!db) return json({ ok: false, error: "db_no_conectada" }, 503);
  try { await registerUser(env, user); } catch { /* la fila puede existir ya */ }
  const now = Date.now();
  // El BattleTag de quien entra con Battle.net manda el de su cuenta;
  // el de Twitch es el que escribe en su perfil.
  const battletag = user.provider === "battlenet"
    ? cleanBattletag(user.battletag)
    : cleanBattletag(body?.battletag);
  const flashUntil = Math.min(now + 2 * 3600e3 + 60000,
    Math.max(0, Math.floor(Number(body?.flashUntil) || 0)));
  await db.prepare(
    `UPDATE users SET profile_name = ?, rank = ?, role = ?, server = ?,
       team = ?, heroes = ?, instagram = ?, twitch_social = ?, discord = ?,
       profile_battletag = ?, wins_solo = ?, wins_team = ?, badges = ?,
       flash_until = ?, profile_updated = ?, last_seen = ?
     WHERE provider = ? AND provider_id = ?`)
    .bind(
      cleanText(body?.name, 60) || user.displayName || user.login || "",
      RANKS_OK.includes(body?.rank) ? body.rank : "Sin rango",
      ROLES_OK.includes(body?.role) ? body.role : "",
      SERVERS_OK.includes(body?.server) ? body.server : "",
      cleanText(body?.team, 80),
      JSON.stringify(cleanHeroes(body?.heroes)),
      cleanHandle(body?.instagram),
      cleanHandle(body?.twitch) ||
        (user.provider === "twitch" ? cleanHandle(user.login) : ""),
      cleanText(body?.discord, 60).replace(/^@+/, ""),
      battletag,
      cleanCount(body?.winsSolo),
      cleanCount(body?.winsTeam),
      JSON.stringify(cleanBadges(body?.badges)),
      flashUntil > now ? flashUntil : 0,
      now, now,
      user.provider, String(user.id)).run();
  return json({ ok: true });
}
function parseJsonArray(v) {
  try { const x = JSON.parse(v || "[]"); return Array.isArray(x) ? x : []; }
  catch { return []; }
}
async function members(env) {
  const db = await getDb(env);
  if (!db) return json({ ok: false, error: "db_no_conectada" }, 503);
  const now = Date.now();
  // Sin last_seen ni created_at: en Miembros no se ve quién está conectado.
  const { results } = await db.prepare(
    `SELECT provider, login, display_name, battletag, avatar, profile_name,
            rank, role, server, team, heroes, instagram, twitch_social,
            discord, profile_battletag, wins_solo, wins_team, badges,
            flash_until
     FROM users ORDER BY lower(COALESCE(NULLIF(profile_name, ''), display_name)) ASC
     LIMIT 1000`).all();
  const list = (results || []).map((r) => ({
    name: r.profile_name || r.display_name || r.login ||
      String(r.battletag || "").split("#")[0] || "Jugador",
    login: r.provider === "twitch" ? r.login : "",
    avatar: r.avatar || "",
    rank: r.rank || "Sin rango",
    role: r.role || "",
    server: r.server || "",
    team: r.team || "",
    heroes: parseJsonArray(r.heroes),
    instagram: r.instagram || "",
    twitch: r.twitch_social || (r.provider === "twitch" ? r.login : ""),
    discord: r.discord || "",
    battletag: r.profile_battletag || r.battletag || "",
    winsSolo: r.wins_solo || 0,
    winsTeam: r.wins_team || 0,
    badges: parseJsonArray(r.badges),
    flashUntil: r.flash_until > now ? r.flash_until : 0,
    isAdmin: isAdmin(env, { provider: r.provider, login: r.login, battletag: r.battletag }),
  }));
  return json({ ok: true, members: list, now });
}

async function adminPanel(env, request) {
  const user = await readSession(env, request);
  if (!user || !isAdmin(env, user))
    return json({ ok: false, error: "solo_admin" }, 403);
  const db = await getDb(env);
  if (!db) return json({ ok: false, error: "db_no_conectada" }, 503);
  const now = Date.now();
  const { results } = await db.prepare(
    `SELECT provider, provider_id, login, display_name, battletag, avatar,
            created_at, last_seen
     FROM users ORDER BY last_seen DESC LIMIT 500`).all();
  const users = (results || []).map((r) => ({
    provider: r.provider,
    login: r.login,
    displayName: r.display_name,
    battletag: r.battletag,
    avatar: r.avatar,
    createdAt: r.created_at,
    lastSeen: r.last_seen,
    online: now - r.last_seen <= ONLINE_MS,
    isAdmin: isAdmin(env, { provider: r.provider, login: r.login, battletag: r.battletag }),
  }));
  const totalRow = await db.prepare("SELECT COUNT(*) AS n FROM users").first();
  return json({
    ok: true,
    total: totalRow ? totalRow.n : users.length,
    onlineCount: users.filter((u) => u.online).length,
    users,
    now,
  });
}

async function startAuth(env, request, provider) {
  const missing = missingVars(env, provider);
  if (missing.length) return configPage(provider, missing);
  const p = PROVIDERS[provider];
  const origin = new URL(request.url).origin;
  const state = b64url(crypto.getRandomValues(new Uint8Array(24)));
  const url = new URL(p.authorize);
  url.searchParams.set("client_id", env[p.idVar]);
  url.searchParams.set("redirect_uri", `${origin}/auth/${provider}/callback`);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", p.scope);
  url.searchParams.set("state", state);
  return redirect(url.toString(), [setCookie(STATE_COOKIE, provider + ":" + state, 600)]);
}

async function callback(env, request, provider) {
  const missing = missingVars(env, provider);
  if (missing.length) return configPage(provider, missing);
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const saved = cookie(request, STATE_COOKIE);
  if (!code) return errorPage("No ha llegado el código de autorización. Puede que hayas cancelado en la página oficial.");
  if (!state || saved !== provider + ":" + state)
    return errorPage("La comprobación de seguridad (state) no coincide. Vuelve a intentarlo desde el botón de iniciar sesión.");
  const origin = url.origin;
  const redirectUri = `${origin}/auth/${provider}/callback`;
  let user;
  try {
    user = provider === "twitch"
      ? await twitchUser(env, code, redirectUri)
      : await battlenetUser(env, code, redirectUri);
  } catch (e) {
    return errorPage("El proveedor ha rechazado el inicio de sesión. Revisa que la URL de redirección registrada sea exactamente " + redirectUri);
  }
  try { await registerUser(env, user); } catch { /* D1 aún sin conectar */ }
  const session = await signSession(env, user);
  return redirect(origin + "/?login=ok", [
    setCookie(SESSION_COOKIE, session, SESSION_DAYS * 86400),
    setCookie(STATE_COOKIE, "", 0),
  ]);
}

async function twitchUser(env, code, redirectUri) {
  const tokenRes = await fetch("https://id.twitch.tv/oauth2/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: env.TWITCH_CLIENT_ID,
      client_secret: env.TWITCH_CLIENT_SECRET,
      code, grant_type: "authorization_code", redirect_uri: redirectUri,
    }),
  });
  if (!tokenRes.ok) throw new Error("twitch token");
  const { access_token } = await tokenRes.json();
  const userRes = await fetch("https://api.twitch.tv/helix/users", {
    headers: { authorization: "Bearer " + access_token, "client-id": env.TWITCH_CLIENT_ID },
  });
  if (!userRes.ok) throw new Error("twitch user");
  const data = (await userRes.json()).data?.[0];
  if (!data) throw new Error("twitch empty");
  return {
    provider: "twitch", id: String(data.id), login: data.login,
    displayName: data.display_name || data.login,
    avatar: data.profile_image_url || "", battletag: "",
  };
}

async function battlenetUser(env, code, redirectUri) {
  const basic = btoa(env.BATTLENET_CLIENT_ID + ":" + env.BATTLENET_CLIENT_SECRET);
  const tokenRes = await fetch("https://oauth.battle.net/token", {
    method: "POST",
    headers: {
      "content-type": "application/x-www-form-urlencoded",
      authorization: "Basic " + basic,
    },
    body: new URLSearchParams({ code, grant_type: "authorization_code", redirect_uri: redirectUri }),
  });
  if (!tokenRes.ok) throw new Error("battlenet token");
  const { access_token } = await tokenRes.json();
  const userRes = await fetch("https://oauth.battle.net/userinfo", {
    headers: { authorization: "Bearer " + access_token },
  });
  if (!userRes.ok) throw new Error("battlenet userinfo");
  const data = await userRes.json();
  const battletag = data.battletag || "";
  return {
    provider: "battlenet", id: String(data.sub || data.id || battletag),
    login: battletag, displayName: battletag.split("#")[0] || battletag,
    avatar: "", battletag,
  };
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/$/, "") || "/";
    if (path === "/auth/twitch") return startAuth(env, request, "twitch");
    if (path === "/auth/battlenet") return startAuth(env, request, "battlenet");
    if (path === "/auth/twitch/callback") return callback(env, request, "twitch");
    if (path === "/auth/battlenet/callback") return callback(env, request, "battlenet");
    if (path === "/auth/me") {
      const sessionUser = await readSession(env, request);
      if (sessionUser && ctx) ctx.waitUntil(registerUser(env, sessionUser).catch(() => {}));
      const admin = isAdmin(env, sessionUser);
      const user = sessionUser ? { ...sessionUser, isAdmin: admin } : null;
      return Response.json({ user, isAdmin: admin, configured: configured(env) },
        { headers: { "cache-control": "no-store" } });
    }
    if (path === "/auth/logout") {
      const sessionUser = await readSession(env, request);
      if (sessionUser) { try { await markOffline(env, sessionUser); } catch {} }
      const clear = setCookie(SESSION_COOKIE, "", 0);
      if (request.method === "POST")
        return Response.json({ ok: true }, { headers: { "set-cookie": clear } });
      return redirect(url.origin + "/", [clear]);
    }
    if (path === "/api/presence" && request.method === "POST") return presence(env, request, false);
    if (path === "/api/presence/offline" && request.method === "POST") return presence(env, request, true);
    if (path === "/api/presence/status" && request.method === "POST") return presenceStatus(env, request);
    if (path === "/api/profile" && request.method === "POST") return syncProfile(env, request);
    if (path === "/api/members" && request.method === "GET") return members(env);
    if (path === "/api/admin/panel") return adminPanel(env, request);
    if (path.startsWith("/api/")) return json({ ok: false, error: "no_encontrado" }, 404);
    if (path.startsWith("/auth/")) return errorPage("Ruta de inicio de sesión no encontrada.");
    if (env.ASSETS) return env.ASSETS.fetch(request);
    return new Response("Not found", { status: 404 });
  },
};
