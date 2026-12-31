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
   insignias, puntos/racha del juego diario, cartas de la colección
   y Flash de Buscar dúo) se sincroniza a D1 con POST /api/profile
   (solo con sesión, cada uno el suyo) y se lista con GET /api/members.
   Ese listado NO lleva última conexión ni estado en línea: eso sigue
   siendo solo del panel de administrador y del punto de Mensajes.
   Cuentas vinculadas (22 dic 2026): tabla identities mapea cada
   identidad Twitch/Battle.net a una única cuenta canónica (fila de
   users). Desde Mi perfil, /auth/link/twitch o /auth/link/battlenet
   vincula la otra cuenta a la sesión actual; si ya existía como
   miembro duplicado, sus datos se fusionan y el duplicado se borra.
   Entrar después con cualquiera de las dos va a la misma cuenta.
   Mensajería real (22 dic 2026): privados 1a1 y chat general en D1
   (tablas private_messages y chat_messages, se crean solas).
   Escribir exige sesión Twitch/Battle.net; leer el chat general es
   público. Enlaces e insultos salen con asteriscos también en el
   servidor. Borrar: el autor o el administrador. Los privados solo
   los ven emisor y destinatario (el admin solo puede borrar por id,
   no listar conversaciones ajenas). */
const SESSION_COOKIE = "mp_session";
const STATE_COOKIE = "mp_oauth_state";
const LINK_COOKIE = "mp_link";
const SESSION_DAYS = 30;

const PROVIDERS = {
  twitch: {
    label: "Twitch",
    idVar: "TWITCH_CLIENT_ID",
    secretVar: "TWITCH_CLIENT_SECRET",
    authorize: "https://id.twitch.tv/oauth2/authorize",
    scope: "user:read:email user:read:subscriptions",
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
/* Intención de vincular, firmada: qué cuenta de la sesión quiere
   vincular qué proveedor. Sin firma válida no se vincula nada. */
async function signLink(env, account, target) {
  const payload = b64url(new TextEncoder().encode(JSON.stringify({
    ap: account.provider, ai: String(account.id), target,
    exp: Math.floor(Date.now() / 1000) + 600,
  })));
  const sig = b64url(await hmac(env.SESSION_SECRET, "link:" + payload));
  return payload + "." + sig;
}
async function readLink(env, request) {
  if (!env.SESSION_SECRET) return null;
  const raw = cookie(request, LINK_COOKIE);
  if (!raw) return null;
  const [payload, sig] = raw.split(".");
  if (!payload || !sig) return null;
  const expected = b64url(await hmac(env.SESSION_SECRET, "link:" + payload));
  if (!timingSafeEqual(sig, expected)) return null;
  try {
    const data = JSON.parse(new TextDecoder().decode(b64urlDecode(payload)));
    if (!data.exp || data.exp < Date.now() / 1000) return null;
    if (!PROVIDERS[data.target] || !PROVIDERS[data.ap] || !data.ai) return null;
    return { account: { provider: data.ap, id: String(data.ai) }, target: data.target };
  } catch { return null; }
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
function identityIsAdmin(env, provider, login, battletag) {
  if (provider === "twitch")
    return !!login && allowlist(env.ADMIN_TWITCH_LOGINS).includes(String(login).toLowerCase());
  if (provider === "battlenet") {
    const tag = String(battletag || login || "").toLowerCase();
    return !!tag && allowlist(env.ADMIN_BATTLETAGS).includes(tag);
  }
  return false;
}
function isAdmin(env, user) {
  if (!user) return false;
  if (identityIsAdmin(env, user.provider, user.login, user.battletag)) return true;
  // Con las cuentas vinculadas, manda cualquiera de las dos identidades.
  const linked = user.linked || {};
  if (linked.twitch && identityIsAdmin(env, "twitch", linked.twitch.login, "")) return true;
  if (linked.battlenet && identityIsAdmin(env, "battlenet", "", linked.battlenet.battletag)) return true;
  return false;
}


/* ---------- Subs de Twitch ---------- */
const SUB_GRACE_MS = 7 * 86400e3;
const FIRMAS_OK = ["firma-1","firma-2","firma-3","firma-4","firma-5","firma-6","firma-7","firma-8","firma-9","firma-10","firma-11","firma-12","firma-13","firma-14","firma-15","firma-16","firma-17","firma-18","firma-19","firma-20","firma-21","firma-22"];
const cleanNameColor = (v) => /^#[0-9a-fA-F]{6}$/.test(String(v || "")) ? String(v).toLowerCase() : "";
const cleanFirma = (v) => FIRMAS_OK.includes(String(v || "")) ? String(v) : "";
function subMonths(since, now = Date.now()) {
  if (!since) return 0;
  return Math.max(1, Math.floor((now - since) / (30 * 86400e3)) + 1);
}
function subStateFromRow(row, admin = false, now = Date.now()) {
  const last = Number(row?.sub_last_seen || 0);
  const checked = Number(row?.sub_checked_at || 0);
  const active = !!last && checked <= last + 60000;
  const graceUntil = last ? last + SUB_GRACE_MS : 0;
  const inGrace = !active && graceUntil > now;
  return {
    active: admin ? true : active,
    tier: admin ? "admin" : (row?.sub_tier || ""),
    months: admin ? 12 : subMonths(Number(row?.sub_since || 0), now),
    graceUntil,
    inGrace,
    privileges: admin || active || inGrace,
    checkedAt: checked,
  };
}
async function checkTwitchSubscription(env, accessToken, userId) {
  const headers = { authorization: "Bearer " + accessToken, "client-id": env.TWITCH_CLIENT_ID };
  const channel = String(env.TWITCH_CHANNEL_LOGIN || "maykzzzplay").toLowerCase();
  const uRes = await fetch("https://api.twitch.tv/helix/users?login=" + encodeURIComponent(channel), { headers });
  if (!uRes.ok) return null;
  const broadcaster = (await uRes.json()).data?.[0];
  if (!broadcaster) return null;
  const q = new URLSearchParams({ broadcaster_id: String(broadcaster.id), user_id: String(userId) });
  const sRes = await fetch("https://api.twitch.tv/helix/subscriptions/user?" + q, { headers });
  if (sRes.status === 404) return { active: false, tier: "" };
  if (!sRes.ok) return null;
  const data = (await sRes.json()).data?.[0];
  return data ? { active: true, tier: String(data.tier || "") } : { active: false, tier: "" };
}
async function applySubCheck(env, account, result) {
  if (!result || !account) return;
  const db = await getDb(env); if (!db) return;
  const now = Date.now();
  const row = await db.prepare("SELECT sub_since, sub_last_seen FROM users WHERE provider=? AND provider_id=?")
    .bind(account.provider, String(account.id)).first();
  if (result.active) {
    const last = Number(row?.sub_last_seen || 0);
    const since = (!row?.sub_since || (last && now - last > SUB_GRACE_MS)) ? now : Number(row.sub_since);
    await db.prepare("UPDATE users SET sub_tier=?, sub_since=?, sub_last_seen=?, sub_checked_at=? WHERE provider=? AND provider_id=?")
      .bind(result.tier || "", since, now, now, account.provider, String(account.id)).run();
  } else {
    await db.prepare("UPDATE users SET sub_tier='', sub_checked_at=? WHERE provider=? AND provider_id=?")
      .bind(now, account.provider, String(account.id)).run();
  }
}
function madridSaturdayKey(now = Date.now()) {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid",
    year: "numeric", month: "2-digit", day: "2-digit", weekday: "short" }).formatToParts(new Date(now));
  const get = (t) => parts.find((x) => x.type === t)?.value || "";
  return get("weekday") === "Sat" ? `${get("year")}-${get("month")}-${get("day")}` : "";
}
async function subPack(env, request) {
  const auth = await requireAccount(env, request);
  if (auth.error) return auth.error;
  const admin = isAdmin(env, auth.user);
  const st = subStateFromRow(auth.row, admin);
  const saturday = madridSaturdayKey();
  let claimed = false;
  if (saturday) {
    const row = await auth.db.prepare("SELECT saturday FROM sub_pack_claims WHERE provider=? AND provider_id=? AND saturday=?")
      .bind(auth.account.provider, String(auth.account.id), saturday).first();
    claimed = !!row;
  }
  if (request.method === "GET")
    return json({ ok: true, sub: st, isSaturday: !!saturday, claimed });
  if (!st.privileges) return json({ ok: false, error: "no_sub" }, 403);
  if (!saturday) return json({ ok: false, error: "no_es_sabado" }, 400);
  if (claimed) return json({ ok: false, error: "ya_reclamado" }, 409);
  await auth.db.prepare("INSERT INTO sub_pack_claims (provider, provider_id, saturday, claimed_at) VALUES (?,?,?,?)")
    .bind(auth.account.provider, String(auth.account.id), saturday, Date.now()).run();
  return json({ ok: true, sub: st, isSaturday: true, claimed: true });
}

/* ---------- D1: registro de usuarios + presencia ---------- */
const ONLINE_MS = 2 * 60 * 1000;
let dbReady = null; let dbError = "";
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
  game_points: "INTEGER NOT NULL DEFAULT 0",
  game_streak: "INTEGER NOT NULL DEFAULT 0",
  best_streak: "INTEGER NOT NULL DEFAULT 0",
  cards_owned: "INTEGER NOT NULL DEFAULT 0",
  packs_opened: "INTEGER NOT NULL DEFAULT 0",
  platform: "TEXT NOT NULL DEFAULT ''",
  presentation: "TEXT NOT NULL DEFAULT ''",
  duo_hours: "TEXT NOT NULL DEFAULT '{}'",
  duo_roles: "TEXT NOT NULL DEFAULT '[]'",
  duo_modes: "TEXT NOT NULL DEFAULT '[]'",
  name_color: "TEXT NOT NULL DEFAULT ''",
  firma: "TEXT NOT NULL DEFAULT ''",
  sub_tier: "TEXT NOT NULL DEFAULT ''",
  sub_since: "INTEGER NOT NULL DEFAULT 0",
  sub_last_seen: "INTEGER NOT NULL DEFAULT 0",
  sub_checked_at: "INTEGER NOT NULL DEFAULT 0",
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
      /* Identidades vinculadas: cada Twitch/Battle.net apunta a la
         cuenta canónica (provider, provider_id de users) de esa
         persona. Los registrados de antes se apuntan a sí mismos. */
      await env.DB.prepare(
        `CREATE TABLE IF NOT EXISTS identities (
           provider TEXT NOT NULL,
           provider_id TEXT NOT NULL,
           account_provider TEXT NOT NULL,
           account_provider_id TEXT NOT NULL,
           login TEXT NOT NULL DEFAULT '',
           battletag TEXT NOT NULL DEFAULT '',
           display_name TEXT NOT NULL DEFAULT '',
           avatar TEXT NOT NULL DEFAULT '',
           PRIMARY KEY (provider, provider_id)
         )`).run();
      await env.DB.prepare(
        `INSERT OR IGNORE INTO identities
           (provider, provider_id, account_provider, account_provider_id,
            login, battletag, display_name, avatar)
         SELECT provider, provider_id, provider, provider_id,
                login, battletag, display_name, avatar FROM users`).run();
      /* Mensajería compartida: privados 1a1 entre cuentas canónicas
         y chat general. Se crean solas, sin SQL manual. */
      await env.DB.prepare(
        `CREATE TABLE IF NOT EXISTS private_messages (
           id INTEGER PRIMARY KEY AUTOINCREMENT,
           sender_provider TEXT NOT NULL,
           sender_id TEXT NOT NULL,
           recipient_provider TEXT NOT NULL,
           recipient_id TEXT NOT NULL,
           body TEXT NOT NULL,
           created_at INTEGER NOT NULL,
           read_at INTEGER
         )`).run();
      await env.DB.prepare(
        `CREATE INDEX IF NOT EXISTS idx_pm_recipient
           ON private_messages (recipient_provider, recipient_id, read_at, created_at)`).run();
      await env.DB.prepare(
        `CREATE INDEX IF NOT EXISTS idx_pm_sender
           ON private_messages (sender_provider, sender_id, created_at)`).run();
      await env.DB.prepare(
        `CREATE TABLE IF NOT EXISTS chat_messages (
           id INTEGER PRIMARY KEY AUTOINCREMENT,
           author_provider TEXT NOT NULL,
           author_id TEXT NOT NULL,
           author_name TEXT NOT NULL DEFAULT '',
           author_rank TEXT NOT NULL DEFAULT '',
           author_role TEXT NOT NULL DEFAULT '',
           author_avatar TEXT NOT NULL DEFAULT '',
           author_admin INTEGER NOT NULL DEFAULT 0,
           body TEXT NOT NULL,
           created_at INTEGER NOT NULL
         )`).run();
      for (const q of [
        `CREATE TABLE IF NOT EXISTS shared_collections (name TEXT PRIMARY KEY, data TEXT NOT NULL DEFAULT '[]', version INTEGER NOT NULL DEFAULT 0, updated_at INTEGER NOT NULL DEFAULT 0)`,
        `CREATE TABLE IF NOT EXISTS friends (from_provider TEXT NOT NULL, from_id TEXT NOT NULL, to_provider TEXT NOT NULL, to_id TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending', created_at INTEGER NOT NULL, PRIMARY KEY(from_provider,from_id,to_provider,to_id))`,
        `CREATE TABLE IF NOT EXISTS duo_likes (from_provider TEXT NOT NULL, from_id TEXT NOT NULL, to_provider TEXT NOT NULL, to_id TEXT NOT NULL, created_at INTEGER NOT NULL, PRIMARY KEY(from_provider,from_id,to_provider,to_id))`,
        `CREATE TABLE IF NOT EXISTS history_log (id INTEGER PRIMARY KEY AUTOINCREMENT, action TEXT NOT NULL, kind TEXT NOT NULL, name TEXT NOT NULL, actor TEXT NOT NULL DEFAULT '', created_at INTEGER NOT NULL)`,
        `CREATE TABLE IF NOT EXISTS perk_votes (provider TEXT NOT NULL, provider_id TEXT NOT NULL, hero TEXT NOT NULL, level TEXT NOT NULL, choice INTEGER NOT NULL, updated_at INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(provider,provider_id,hero,level))`,
        `CREATE TABLE IF NOT EXISTS sub_pack_claims (provider TEXT NOT NULL, provider_id TEXT NOT NULL, saturday TEXT NOT NULL, claimed_at INTEGER NOT NULL, PRIMARY KEY(provider,provider_id,saturday))`,
        `CREATE TABLE IF NOT EXISTS tier_lists (provider TEXT NOT NULL, provider_id TEXT NOT NULL, data TEXT NOT NULL DEFAULT '{}', updated_at INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(provider,provider_id))`,
        `CREATE TABLE IF NOT EXISTS personal_states (provider TEXT NOT NULL, provider_id TEXT NOT NULL, data TEXT NOT NULL DEFAULT '{}', revision INTEGER NOT NULL DEFAULT 0, updated_at INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(provider,provider_id))`,
      ]) await env.DB.prepare(q).run();
const pmInfo = await env.DB.prepare("PRAGMA table_info(private_messages)").all();
      const pmHave = new Set((pmInfo.results || []).map((r) => r.name));
      for (const col of ["sender_deleted","recipient_deleted"])
        if (!pmHave.has(col))
          await env.DB.prepare(`ALTER TABLE private_messages ADD COLUMN ${col} INTEGER NOT NULL DEFAULT 0`).run();
      await env.DB.prepare(
        `CREATE INDEX IF NOT EXISTS idx_chat_created
           ON chat_messages (created_at)`).run();
      await env.DB.prepare("UPDATE users SET server='América' WHERE server IN ('Latinoamérica','Norteamérica')").run();
      return true;
    })().catch((e) => { dbError = String(e && e.message || e); dbReady = null; return false; });
  }
  return (await dbReady) ? env.DB : null;
}
/* Cuenta canónica de una identidad: si Twitch y Battle.net están
   vinculados, las dos resuelven a la misma fila de users. */
async function identityRow(db, provider, id) {
  return db.prepare(
    "SELECT * FROM identities WHERE provider = ? AND provider_id = ?")
    .bind(provider, String(id)).first();
}
async function accountIdentities(db, account) {
  const { results } = await db.prepare(
    `SELECT * FROM identities
     WHERE account_provider = ? AND account_provider_id = ?`)
    .bind(account.provider, String(account.id)).all();
  return results || [];
}
function linkedFromIdentities(rows) {
  const linked = { twitch: null, battlenet: null };
  for (const r of rows || []) {
    if (r.provider === "twitch")
      linked.twitch = { id: r.provider_id, login: r.login || "",
        displayName: r.display_name || r.login || "", avatar: r.avatar || "" };
    if (r.provider === "battlenet")
      linked.battlenet = { id: r.provider_id, login: r.login || "",
        battletag: r.battletag || r.login || "",
        displayName: r.display_name || "", avatar: r.avatar || "" };
  }
  return linked;
}
/* Registra la identidad y devuelve su cuenta canónica
   {provider, id}. Sin D1 devuelve la propia identidad. */
async function registerUser(env, user) {
  if (!user) return null;
  const self = { provider: user.provider, id: String(user.id) };
  const db = await getDb(env);
  if (!db) return self;
  const now = Date.now();
  let ident = await identityRow(db, user.provider, user.id);
  if (!ident) {
    await db.prepare(
      `INSERT OR IGNORE INTO identities
         (provider, provider_id, account_provider, account_provider_id,
          login, battletag, display_name, avatar)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`)
      .bind(user.provider, String(user.id), user.provider, String(user.id),
        user.login || "", user.battletag || "",
        user.displayName || user.login || "", user.avatar || "").run();
    ident = await identityRow(db, user.provider, user.id);
  } else {
    await db.prepare(
      `UPDATE identities SET login = ?, battletag = ?, display_name = ?,
         avatar = CASE WHEN ? != '' THEN ? ELSE avatar END
       WHERE provider = ? AND provider_id = ?`)
      .bind(user.login || ident.login || "", user.battletag || ident.battletag || "",
        user.displayName || ident.display_name || "",
        user.avatar || "", user.avatar || "",
        user.provider, String(user.id)).run();
  }
  const account = ident
    ? { provider: ident.account_provider, id: String(ident.account_provider_id) }
    : self;
  await db.prepare(
    `INSERT INTO users (provider, provider_id, login, display_name, battletag, avatar, created_at, last_seen)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(provider, provider_id) DO UPDATE SET last_seen = excluded.last_seen`)
    .bind(account.provider, account.id,
      account.provider === user.provider ? (user.login || "") : "",
      user.displayName || user.login || "",
      account.provider === user.provider ? (user.battletag || "") : "",
      user.avatar || "", now, now).run();
  // La fila canónica conserva los datos de su identidad principal y
  // gana el avatar (Twitch) si la otra cuenta lo trae.
  if (account.provider === user.provider) {
    await db.prepare(
      `UPDATE users SET login = ?, display_name = ?, battletag = ?,
         avatar = CASE WHEN ? != '' THEN ? ELSE avatar END
       WHERE provider = ? AND provider_id = ?`)
      .bind(user.login || "", user.displayName || user.login || "",
        user.battletag || "", user.avatar || "", user.avatar || "",
        account.provider, account.id).run();
  } else if (user.avatar) {
    await db.prepare(
      "UPDATE users SET avatar = ? WHERE provider = ? AND provider_id = ?")
      .bind(user.avatar, account.provider, account.id).run();
  }
  return account;
}
/* Usuario de sesión enriquecido: cuenta canónica + cuentas
   vinculadas + admin por cualquiera de las dos identidades. */
async function resolveUser(env, user) {
  if (!user) return null;
  let account = { provider: user.provider, id: String(user.id) };
  let linked = { twitch: null, battlenet: null };
  linked[user.provider] = user.provider === "twitch"
    ? { id: String(user.id), login: user.login || "",
        displayName: user.displayName || user.login || "", avatar: user.avatar || "" }
    : { id: String(user.id), login: user.login || "",
        battletag: user.battletag || user.login || "",
        displayName: user.displayName || "", avatar: user.avatar || "" };
  try {
    const db = await getDb(env);
    if (db) {
      const ident = await identityRow(db, user.provider, user.id);
      if (ident) {
        account = { provider: ident.account_provider, id: String(ident.account_provider_id) };
        linked = linkedFromIdentities(await accountIdentities(db, account));
        if (!linked[user.provider]) linked[user.provider] = {
          id: String(user.id), login: user.login || "",
          battletag: user.battletag || "", displayName: user.displayName || "",
          avatar: user.avatar || "" };
      }
    }
  } catch { /* sin D1: se comporta como antes de vincular */ }
  const enriched = { ...user, account, linked };
  enriched.isAdmin = isAdmin(env, enriched);
  return enriched;
}
async function markOffline(env, user) {
  const db = await getDb(env);
  if (!db || !user) return;
  let account = { provider: user.provider, id: String(user.id) };
  try {
    const ident = await identityRow(db, user.provider, user.id);
    if (ident) account = { provider: ident.account_provider, id: String(ident.account_provider_id) };
  } catch { /* se marca la identidad tal cual */ }
  await db.prepare(
    "UPDATE users SET last_seen = ? WHERE provider = ? AND provider_id = ?")
    .bind(Date.now() - ONLINE_MS - 1000, account.provider, account.id).run();
}
/* Fusión del miembro duplicado B dentro de la cuenta A al vincular:
   texto del perfil más reciente, números al máximo, héroes e
   insignias unidos. Después B desaparece de Miembros y del Panel. */
function parseJsonArraySafe(v) {
  try { const x = JSON.parse(v || "[]"); return Array.isArray(x) ? x : []; }
  catch { return []; }
}
async function mergeAccounts(db, a, b) {
  const rowA = await db.prepare(
    "SELECT * FROM users WHERE provider = ? AND provider_id = ?")
    .bind(a.provider, String(a.id)).first();
  const rowB = await db.prepare(
    "SELECT * FROM users WHERE provider = ? AND provider_id = ?")
    .bind(b.provider, String(b.id)).first();
  if (!rowA || !rowB) return;
  const newerA = (rowA.profile_updated || 0) >= (rowB.profile_updated || 0);
  const pick = (col) => {
    const va = rowA[col] || "", vb = rowB[col] || "";
    if (va && vb) return newerA ? va : vb;
    return va || vb;
  };
  const pickRank = () => {
    const ra = rowA.rank || "", rb = rowB.rank || "";
    if (ra && ra !== "Sin rango" && rb && rb !== "Sin rango") return newerA ? ra : rb;
    return (ra && ra !== "Sin rango") ? ra : (rb || ra || "Sin rango");
  };
  const heroes = [...new Set([...parseJsonArraySafe(rowA.heroes),
    ...parseJsonArraySafe(rowB.heroes)])].slice(0, 55);
  const badgeMap = new Map();
  for (const badge of [...parseJsonArraySafe(rowB.badges),
                       ...parseJsonArraySafe(rowA.badges)])
    if (badge?.name) badgeMap.set(badge.name, badge);
  const max = (col) => Math.max(rowA[col] || 0, rowB[col] || 0);
  await db.prepare(
    `UPDATE users SET
       profile_name = ?, rank = ?, role = ?, server = ?, team = ?,
       heroes = ?, instagram = ?, twitch_social = ?, discord = ?,
       profile_battletag = ?, wins_solo = ?, wins_team = ?, badges = ?,
       flash_until = ?, profile_updated = ?, game_points = ?,
       game_streak = ?, best_streak = ?, cards_owned = ?,
       packs_opened = ?, platform = ?, presentation = ?,
       avatar = CASE WHEN avatar != '' THEN avatar ELSE ? END,
       battletag = CASE WHEN battletag != '' THEN battletag ELSE ? END,
       created_at = ?, last_seen = ?
     WHERE provider = ? AND provider_id = ?`)
    .bind(pick("profile_name"), pickRank(), pick("role"), pick("server"),
      pick("team"), JSON.stringify(heroes), pick("instagram"),
      pick("twitch_social"), pick("discord"), pick("profile_battletag"),
      max("wins_solo"), max("wins_team"),
      JSON.stringify([...badgeMap.values()].slice(0, 24)),
      max("flash_until"), max("profile_updated"), max("game_points"),
      max("game_streak"), max("best_streak"), max("cards_owned"),
      max("packs_opened"), pick("platform"), pick("presentation"),
      rowB.avatar || "", rowB.battletag || "",
      Math.min(rowA.created_at || Date.now(), rowB.created_at || Date.now()),
      Math.max(rowA.last_seen || 0, rowB.last_seen || 0, Date.now()),
      a.provider, String(a.id)).run();
  await db.prepare(
    `UPDATE identities SET account_provider = ?, account_provider_id = ?
     WHERE account_provider = ? AND account_provider_id = ?`)
    .bind(a.provider, String(a.id), b.provider, String(b.id)).run();
  // Los mensajes del duplicado pasan a la cuenta que queda.
  await db.prepare(
    `UPDATE private_messages SET sender_provider = ?, sender_id = ?
     WHERE sender_provider = ? AND sender_id = ?`)
    .bind(a.provider, String(a.id), b.provider, String(b.id)).run();
  await db.prepare(
    `UPDATE private_messages SET recipient_provider = ?, recipient_id = ?
     WHERE recipient_provider = ? AND recipient_id = ?`)
    .bind(a.provider, String(a.id), b.provider, String(b.id)).run();
  await db.prepare(
    `UPDATE chat_messages SET author_provider = ?, author_id = ?
     WHERE author_provider = ? AND author_id = ?`)
    .bind(a.provider, String(a.id), b.provider, String(b.id)).run();
  // El estado personal del duplicado se fusiona en la cuenta que
  // queda (unión/máximos, sin borrar nada) antes de quitar su fila.
  try {
    const rowPA = await personalStateRow(db, a);
    const rowPB = await personalStateRow(db, b);
    if (rowPB) {
      const merged = mergePersonalStates(parsePersonalRow(rowPA),
        parsePersonalRow(rowPB));
      const rev = Math.max(rowPA?.revision || 0, rowPB.revision || 0) + 1;
      await db.prepare(
        `INSERT INTO personal_states (provider, provider_id, data, revision, updated_at)
         VALUES (?, ?, ?, ?, ?)
         ON CONFLICT(provider, provider_id) DO UPDATE SET
           data = excluded.data, revision = excluded.revision,
           updated_at = excluded.updated_at`)
        .bind(a.provider, String(a.id), JSON.stringify(merged), rev, Date.now()).run();
      await db.prepare(
        "DELETE FROM personal_states WHERE provider = ? AND provider_id = ?")
        .bind(b.provider, String(b.id)).run();
    }
  } catch { /* sin tabla aún: no se toca nada */ }
  // La tier list del duplicado pasa a la cuenta que queda si esta
  // no tiene una con héroes o la del duplicado es más reciente.
  try {
    const tierA = await db.prepare(
      "SELECT data,updated_at FROM tier_lists WHERE provider=? AND provider_id=?")
      .bind(a.provider, String(a.id)).first();
    const tierB = await db.prepare(
      "SELECT data,updated_at FROM tier_lists WHERE provider=? AND provider_id=?")
      .bind(b.provider, String(b.id)).first();
    if (tierB) {
      let dataA = {}, dataB = {};
      try { dataA = cleanTier(JSON.parse(tierA?.data || "{}")); } catch {}
      try { dataB = cleanTier(JSON.parse(tierB.data || "{}")); } catch {}
      if (tierHeroCount(dataB) &&
          (!tierHeroCount(dataA) ||
           (tierB.updated_at || 0) > (tierA?.updated_at || 0)))
        await db.prepare(
          `INSERT INTO tier_lists VALUES(?,?,?,?)
           ON CONFLICT(provider,provider_id) DO UPDATE SET
             data=excluded.data,updated_at=excluded.updated_at`)
          .bind(a.provider, String(a.id), JSON.stringify(dataB),
            tierB.updated_at || Date.now()).run();
      await db.prepare(
        "DELETE FROM tier_lists WHERE provider = ? AND provider_id = ?")
        .bind(b.provider, String(b.id)).run();
    }
  } catch { /* sin tabla aún: no se toca nada */ }
  await db.prepare(
    "DELETE FROM users WHERE provider = ? AND provider_id = ?")
    .bind(b.provider, String(b.id)).run();
}
/* Vincula la identidad recién autorizada (user) a la cuenta
   canónica de la sesión. Devuelve {ok} o {error}. */
async function linkIdentity(env, account, user) {
  const db = await getDb(env);
  if (!db) return { error: "db_no_conectada" };
  const mine = await accountIdentities(db, account);
  const sameProvider = mine.find((r) => r.provider === user.provider);
  if (sameProvider && String(sameProvider.provider_id) !== String(user.id))
    return { error: "ya_vinculada" };
  const existing = await identityRow(db, user.provider, user.id);
  if (existing &&
      (existing.account_provider !== account.provider ||
       String(existing.account_provider_id) !== String(account.id))) {
    const other = { provider: existing.account_provider,
      id: String(existing.account_provider_id) };
    const otherIdentities = await accountIdentities(db, other);
    // Solo se fusiona un duplicado de una sola cuenta. Si esa
    // identidad ya forma parte de una cuenta con Twitch y Battle.net
    // vinculados, no se fusionan dos cuentas completas.
    if (otherIdentities.some((r) => r.provider !== user.provider))
      return { error: "otra_cuenta" };
    // Ya existía como miembro duplicado: se fusiona y desaparece.
    await mergeAccounts(db, account, other);
  }
  await db.prepare(
    `INSERT INTO identities
       (provider, provider_id, account_provider, account_provider_id,
        login, battletag, display_name, avatar)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(provider, provider_id) DO UPDATE SET
       account_provider = excluded.account_provider,
       account_provider_id = excluded.account_provider_id,
       login = excluded.login, battletag = excluded.battletag,
       display_name = excluded.display_name,
       avatar = CASE WHEN excluded.avatar != '' THEN excluded.avatar ELSE identities.avatar END`)
    .bind(user.provider, String(user.id), account.provider, String(account.id),
      user.login || "", user.battletag || "",
      user.displayName || user.login || "", user.avatar || "").run();
  if (user.avatar)
    await db.prepare(
      `UPDATE users SET avatar = CASE WHEN avatar = '' THEN ? ELSE avatar END,
         last_seen = ? WHERE provider = ? AND provider_id = ?`)
      .bind(user.avatar, Date.now(), account.provider, String(account.id)).run();
  else
    await db.prepare(
      "UPDATE users SET last_seen = ? WHERE provider = ? AND provider_id = ?")
      .bind(Date.now(), account.provider, String(account.id)).run();
  return { ok: true };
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
      `SELECT u.login, u.display_name, u.profile_name, u.battletag, u.last_seen,
              i.login AS i_login, i.display_name AS i_display,
              i.battletag AS i_battletag
       FROM users u
       LEFT JOIN identities i
         ON i.account_provider = u.provider
        AND i.account_provider_id = u.provider_id
       WHERE lower(u.display_name) IN (${ph})
          OR lower(u.profile_name) IN (${ph})
          OR lower(u.login) IN (${ph})
          OR lower(u.battletag) IN (${ph})
          OR lower(CASE WHEN instr(u.battletag, '#') > 0
                        THEN substr(u.battletag, 1, instr(u.battletag, '#') - 1)
                        ELSE u.battletag END) IN (${ph})
          OR lower(i.login) IN (${ph})
          OR lower(i.display_name) IN (${ph})
          OR lower(i.battletag) IN (${ph})
          OR lower(CASE WHEN instr(i.battletag, '#') > 0
                        THEN substr(i.battletag, 1, instr(i.battletag, '#') - 1)
                        ELSE i.battletag END) IN (${ph})`)
      .bind(...keys, ...keys, ...keys, ...keys, ...keys,
            ...keys, ...keys, ...keys, ...keys).all();
    const now = Date.now();
    for (const r of results || []) {
      if (now - r.last_seen > ONLINE_MS) continue;
      const aliases = [r.display_name, r.profile_name, r.login, r.battletag,
        String(r.battletag || "").split("#")[0],
        r.i_display, r.i_login, r.i_battletag,
        String(r.i_battletag || "").split("#")[0]];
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
const ROLES_OK = ["Tanque", "DPS", "Support", "Flex"];
const SERVERS_OK = ["Europa", "América", "Asia"];
const normServer = (s) => ["Latinoamérica","Norteamérica"].includes(s) ? "América" : (SERVERS_OK.includes(s) ? s : "");
function cleanText(v, max) {
  return String(v ?? "").replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, max);
}
function cleanHandle(v) {
  // Acepta "@usuario", "usuario" o la URL del perfil; guarda solo el usuario.
  let h = cleanText(v, 200);
  h = h.replace(/^https?:\/\/(www\.)?(instagram\.com|twitch\.tv)\//i, "");
  h = h.split(/[/?#\s]/)[0].replace(/^@+/, "");
  return /^[\p{L}\p{N}._-]{1,40}$/u.test(h) ? h : "";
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
  return v.slice(0, 24).map((b) => ({
    name: cleanText(b?.name, 40),
    icon: cleanText(b?.icon, 8),
    level: ["Bronce", "Plata", "Oro"].includes(b?.level) ? b.level : "",
  })).filter((b) => b.name);
}
function cleanHours(v){
 const days=["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"],slots=["Mañana","Tarde","Noche","Madrugada"],out={};
 if(v&&typeof v==="object")for(const d of days)
  out[d]=Array.isArray(v[d])?v[d].filter(s=>slots.includes(s)):[] ;
 return out;
}
async function syncProfile(env, request) {
  const user = await readSession(env, request);
  if (!user) return json({ ok: false, error: "sin_sesion" }, 401);
  let body;
  try { body = await request.json(); }
  catch { return json({ ok: false, error: "json_invalido" }, 400); }
  const db = await getDb(env);
  if (!db) return json({ ok: false, error: "db_no_conectada" }, 503);
  let account = { provider: user.provider, id: String(user.id) };
  try { account = await registerUser(env, user) || account; }
  catch { /* la fila puede existir ya */ }
  const resolved = await resolveUser(env, user);
  const now = Date.now();
  // El BattleTag de la cuenta de Battle.net vinculada manda; si no
  // hay, el que la persona escribe en su perfil.
  const battletag = cleanBattletag(resolved?.linked?.battlenet?.battletag) ||
    cleanBattletag(body?.battletag);
  const flashUntil = Math.min(now + 2 * 3600e3 + 60000,
    Math.max(0, Math.floor(Number(body?.flashUntil) || 0)));
  /* Una sincronización con héroes vacíos (p. ej. un cliente con la
     versión que los perdía) nunca machaca los héroes guardados. */
  let heroes = cleanHeroes(body?.heroes);
  if (!heroes.length) {
    try {
      const cur = await db.prepare(
        "SELECT heroes FROM users WHERE provider = ? AND provider_id = ?")
        .bind(account.provider, String(account.id)).first();
      const stored = parseJsonArraySafe(cur?.heroes);
      if (stored.length) heroes = stored;
    } catch { /* sin fila aún: se guarda tal cual */ }
  }
  await db.prepare(
    `UPDATE users SET profile_name = ?, rank = ?, role = ?, server = ?,
       team = ?, heroes = ?, instagram = ?, twitch_social = ?, discord = ?,
       profile_battletag = ?, wins_solo = ?, wins_team = ?, badges = ?,
       flash_until = ?, profile_updated = ?, last_seen = ?,
       game_points = ?, game_streak = ?, best_streak = ?,
       cards_owned = ?, packs_opened = ?, platform = ?, presentation = ?, duo_hours = ?, duo_roles = ?, duo_modes = ?, name_color = ?, firma = ?
     WHERE provider = ? AND provider_id = ?`)
    .bind(
      cleanText(body?.name, 60) || user.displayName || user.login || "",
      RANKS_OK.includes(body?.rank) ? body.rank : "Sin rango",
      ROLES_OK.includes(body?.role) ? body.role : "",
      normServer(body?.server),
      cleanText(body?.team, 80),
      JSON.stringify(heroes),
      cleanHandle(body?.instagram),
      cleanHandle(body?.twitch) ||
        cleanHandle(resolved?.linked?.twitch?.login),
      cleanText(body?.discord, 60).replace(/^@+/, ""),
      battletag,
      cleanCount(body?.winsSolo),
      cleanCount(body?.winsTeam),
      JSON.stringify(cleanBadges(body?.badges)),
      flashUntil > now ? flashUntil : 0,
      now, now,
      (await lbEpochNow(db)) > Math.floor(Number(body?.lbEpoch) || 0)
        ? 0 : cleanCount(body?.gamePoints),
      Math.min(10000, cleanCount(body?.gameStreak)),
      Math.min(10000, cleanCount(body?.bestStreak)),
      Math.min(55, cleanCount(body?.cardsOwned)),
      cleanCount(body?.packsOpened),
      ["PC", "Consola"].includes(body?.platform) ? body.platform : "",
      cleanText(body?.presentation, 100),
      JSON.stringify(cleanHours(body?.hours)),
      JSON.stringify(Array.isArray(body?.duoRoles)?body.duoRoles.filter(r=>ROLES_OK.includes(r)).slice(0,3):[]),
      JSON.stringify(Array.isArray(body?.duoModes)?body.duoModes.map(m=>cleanText(m,20)).filter(Boolean).slice(0,6):[]),
      cleanNameColor(body?.nameColor), cleanFirma(body?.firma),
      account.provider, String(account.id)).run();
  return json({ ok: true });
}
/* ---------- Estado personal del juego en la cuenta ----------
   Juegos diarios, sobres, colección, créditos y abiertos de cada
   cuenta canónica en D1 (tabla personal_states, se crea sola), para
   que no se pierdan si el navegador borra localStorage ni al cambiar
   de dispositivo. Solo con sesión y solo el estado propio: el
   endpoint nunca acepta un id de otro usuario. Cada guardado lleva
   baseRevision (la revisión que el cliente cargó); si el servidor ya
   va por otra, 409 con el estado actual y el cliente fusiona sin
   borrar (unión/máximos) y reintenta. Así una copia vacía o vieja
   nunca machaca lo guardado, y gastar sobres/créditos sí se refleja
   cuando el guardado parte de la revisión vigente. La marca de
   reinicio diario (resetDays) solo la puede crear el administrador,
   y solo en su propia cuenta. */
const PERSONAL_RARITIES = ["comun", "rara", "epica", "legendaria", "arte"];
/* Rareza asignada por fecha de salida (misma tabla que en app.js):
   10 épicas más antiguas, 15 raras y 30 comunes más modernas. La
   rareza guardada común/rara/épica se pone donde le toca al limpiar
   el estado; legendaria y arte completo no se tocan. */
const ASSIGNED_RARITY = {
  bastion: "epica", cassidy: "epica", "d-va": "epica", genji: "epica",
  hanzo: "epica", junkrat: "epica", lucio: "epica", mei: "epica",
  mercy: "epica", pharah: "epica",
  reaper: "rara", reinhardt: "rara", roadhog: "rara", "soldado-76": "rara",
  symmetra: "rara", torbjorn: "rara", tracer: "rara", widowmaker: "rara",
  winston: "rara", zarya: "rara", zenyatta: "rara", ana: "rara",
  sombra: "rara", orisa: "rara", doomfist: "rara",
  moira: "comun", brigitte: "comun", "wrecking-ball": "comun",
  ashe: "comun", baptiste: "comun", sigma: "comun", echo: "comun",
  "junker-queen": "comun", kiriko: "comun", sojourn: "comun",
  ramattra: "comun", lifeweaver: "comun", illari: "comun",
  mauga: "comun", venture: "comun", juno: "comun", hazard: "comun",
  freja: "comun", wuyang: "comun", vendetta: "comun", anran: "comun",
  domina: "comun", emre: "comun", "jetpack-cat": "comun",
  mizuki: "comun", sierra: "comun", shion: "comun", "d-mon": "comun",
  doctrine: "comun", hudson: "comun" };
const storedRarity = (id, rarity) =>
  rarity === "legendaria" || rarity === "arte"
    ? rarity : (ASSIGNED_RARITY[id] || "comun");
const personalNum = (v, max) => Math.min(max, Math.max(0, Math.floor(Number(v) || 0)));
const personalDayOk = (d) => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d);
function cleanPersonalResult(r) {
  if (!r || typeof r !== "object" || Array.isArray(r)) return null;
  const out = { ok: r.ok === true, points: personalNum(r.points, 100),
    attempts: Math.min(5, Math.max(1, personalNum(r.attempts, 5) || 1)),
    packs: personalNum(r.packs, 3), answer: cleanText(r.answer, 120) };
  if (Array.isArray(r.guesses))
    out.guesses = r.guesses.slice(0, 5).map((g) => cleanText(g, 40));
  const at = Math.floor(Number(r.finishedAt) || 0);
  if (at > 0 && at <= Date.now() + 86400e3) out.finishedAt = at;
  return out;
}

/* Bloques personales en cuenta (28 dic 2026): perfil, tarjeta de
   Buscar dúo y equipos 5v5 elegidos, cada uno con marca de tiempo.
   Fusión sin borrar: un bloque vacío/de fábrica nunca gana a uno con
   datos, y entre dos con datos gana el más reciente. */
const COMP_DEF_A=["reinhardt","cassidy","ashe","ana","brigitte"];
const COMP_DEF_B=["winston","tracer","genji","lucio","kiriko"];
function personalText(v,max){return String(v||"").replace(/[\u0000-\u001f\u007f]/g,"").slice(0,max)}
function personalAt(v){const at=Math.floor(Number(v)||0);return at>0&&at<=Date.now()+86400e3?at:0}
/* Los héroes del perfil se guardan por NOMBRE («Torbjörn»,
   «Soldado: 76», «D.Va»), no por id. El filtro anterior solo dejaba
   pasar ids en minúscula y descartaba todos los nombres al
   sincronizar el estado personal (28 dic 2026): el perfil volvía sin
   héroes y la copia vacía pisaba también users.heroes en D1. */
function personalHeroIds(v,n){return [...new Set((Array.isArray(v)?v:[])
 .map(x=>personalText(x,30).trim())
 .filter(x=>/^[\p{L}\p{N}][\p{L}\p{N} .:'-]{1,29}$/u.test(x)))].slice(0,n)}
function cleanProfileBlock(b){
 const d=(b&&typeof b==="object"&&!Array.isArray(b))?(b.data||b):null;
 if(!d||typeof d!=="object"||Array.isArray(d))return{at:0,data:null};
 return{at:personalAt(b.at),data:{
  name:personalText(d.name,60),rank:personalText(d.rank,30)||"Sin rango",
  role:personalText(d.role,20),heroes:personalHeroIds(d.heroes,12),
  server:personalText(d.server,20),instagram:personalText(d.instagram,60),
  twitch:personalText(d.twitch,60),discord:personalText(d.discord,60),
  battletag:personalText(d.battletag,60),platform:personalText(d.platform,20),
  nameColor:personalText(d.nameColor,40),firma:personalText(d.firma,40)}};
}
function profileBlockEmpty(b){const d=b?.data;return !d||(!d.heroes.length&&
 ["","Sin rango"].includes(d.rank)&&!d.instagram&&!d.twitch&&!d.discord&&
 !d.nameColor&&!d.firma&&["","DPS"].includes(d.role)&&["","Europa"].includes(d.server))}
function cleanDuoBlock(b){
 const d=(b&&typeof b==="object"&&!Array.isArray(b))?(b.data||b):null;
 if(!d||typeof d!=="object"||Array.isArray(d))return{at:0,data:null};
 const seen={};const rawSeen=(d.seen&&typeof d.seen==="object"&&!Array.isArray(d.seen))?d.seen:{};
 for(const k of Object.keys(rawSeen).slice(0,500))
  if(["like","pass"].includes(rawSeen[k]))seen[personalText(k,120)]=rawSeen[k];
 const hours={};const rawHours=(d.hours&&typeof d.hours==="object"&&!Array.isArray(d.hours))?d.hours:{};
 for(const k of Object.keys(rawHours).slice(0,14))hours[personalText(k,20)]=personalText(rawHours[k],60);
 const strArr=(v,n,max)=>[...new Set((Array.isArray(v)?v:[])
  .map(x=>personalText(x,max)).filter(Boolean))].slice(0,n);
 return{at:personalAt(b.at),data:{
  flashUntil:personalAt(d.flashUntil),seen,
  wantRole:personalText(d.wantRole,40),wantRoles:strArr(d.wantRoles,3,20),
  myRole:personalText(d.myRole,20),roles:strArr(d.roles,3,20),
  modes:strArr(d.modes,6,20),mode:personalText(d.mode,20),
  platform:personalText(d.platform,20),voice:d.voice!==false,
  voiceMode:personalText(d.voiceMode,30),presentation:personalText(d.presentation,200),
  showNumber:d.showNumber!==false,schedule:personalText(d.schedule,120),hours,
  server:personalText(d.server,20),rank:personalText(d.rank,30),
  discord:personalText(d.discord,60),battletag:personalText(d.battletag,60),
  hidden:d.hidden===true,cardSaved:d.cardSaved===true}};
}
function duoBlockEmpty(b){const d=b?.data;return !d||(!d.cardSaved&&
 !d.presentation&&!Object.keys(d.seen).length&&!d.hidden&&!d.schedule&&
 !d.discord&&!Object.keys(d.hours).length&&!(d.flashUntil>Date.now()))}
function cleanCompBlock(b){
 const d=(b&&typeof b==="object"&&!Array.isArray(b))?b:{};
 const team=v=>{const t=(Array.isArray(v)?v:[]).slice(0,5)
  .map(x=>/^[a-z0-9-]{2,30}$/.test(String(x||""))?String(x):"");
  while(t.length<5)t.push("");return t};
 return{at:personalAt(d.at),a:team(d.a),b:team(d.b),
  recShowMine:d.recShowMine===true};
}
function compBlockEmpty(b){return !b||(!b.a.some(Boolean)&&!b.b.some(Boolean))||
 (JSON.stringify(b.a)===JSON.stringify(COMP_DEF_A)&&
  JSON.stringify(b.b)===JSON.stringify(COMP_DEF_B))}
function pickPersonalBlock(x,y,emptyFn){
 if(emptyFn(x))return y;if(emptyFn(y))return x;
 return (y.at||0)>(x.at||0)?y:x;
}
/* Un perfil sin héroes nunca pisa los héroes guardados en la otra
   copia: si el bloque que gana no trae héroes y el otro sí, se
   conservan los del otro (nada de la comunidad se borra). */
function mergeProfileBlock(x,y){
 const picked=pickPersonalBlock(x,y,profileBlockEmpty);
 const other=picked===x?y:x;
 if(picked?.data&&!picked.data.heroes.length&&other?.data?.heroes.length)
  return{at:picked.at,data:{...picked.data,heroes:[...other.data.heroes]}};
 return picked;
}
/* Retos semanales verificados de verdad (30 dic 2026): antes el
   botón «Comprobar ahora» sumaba +1 por clic sin consultar nada.
   Ahora solo el servidor (POST /api/challenge/check) crea la marca
   de verificación: baseline = victorias totales del perfil público
   en la primera comprobación real, lastWins/checkedAt = última
   lectura y awarded = sobres ya dados por el servidor. Una entrada
   verificada manda sobre cualquier copia antigua o inflada a clics:
   su progreso NO se fusiona con max() contra copias sin verificar. */
function isVerifiedChallenge(e){
 return !!e&&e.baseline!==undefined&&e.baseline!==null&&e.baseline!==""&&
  Number.isFinite(Number(e.baseline));
}
function cleanChallengeProgress(v){
 const out={};const raw=(v&&typeof v==="object"&&!Array.isArray(v))?v:{};
 for(const id of Object.keys(raw).slice(0,100)){
  const c=raw[id];if(!c||typeof c!=="object")continue;
  const e={progress:personalNum(c.progress,100000),done:c.done===true};
  if(isVerifiedChallenge(c)){
   e.baseline=personalNum(c.baseline,1000000);
   e.lastWins=personalNum(c.lastWins,1000000);
   e.checkedAt=personalAt(c.checkedAt);
   e.awarded=c.awarded===true;
  }
  out[personalText(id,60)]=e;
 }return out;
}
function mergeChallengeProgress(a,b){
 const out={};
 for(const id of[...new Set([...Object.keys(a||{}),...Object.keys(b||{})])]){
  const x=a?.[id],y=b?.[id];
  const vx=isVerifiedChallenge(x),vy=isVerifiedChallenge(y);
  if(vx&&vy){
   /* Dos lecturas reales (p. ej. cuentas vinculadas después): manda
      la más reciente, pero un reto ya completado y sus sobres ya
      dados no se pierden. */
   const win=(y.checkedAt||0)>(x.checkedAt||0)?y:
    (x.checkedAt||0)>(y.checkedAt||0)?x:
    ((y.progress||0)>(x.progress||0)?y:x);
   out[id]={...win,progress:personalNum(win.progress,100000),
    done:!!(x.done||y.done),awarded:!!(x.awarded||y.awarded)};
  }else if(vx||vy){
   const win=vx?x:y;
   out[id]={...win,progress:personalNum(win.progress,100000),
    done:win.done===true};
  }else if(x||y){
   /* Sin verificar en ningún lado: fusión antigua sin borrar, para
      no perder progreso anterior al arreglo que aún no subiera. */
   out[id]={progress:Math.max(x?.progress||0,y?.progress||0),
    done:!!(x?.done||y?.done)};
  }
 }
 return out;
}
function cleanPersonalNotices(v){
 const raw=(v&&typeof v==="object"&&!Array.isArray(v))?v:{};
 const personal=(Array.isArray(raw.personal)?raw.personal:[]).slice(0,60)
  .filter(n=>n&&typeof n==="object"&&n.id).map(n=>({
   id:personalText(n.id,60),title:personalText(n.title,160),
   body:personalText(n.body,600),at:personalAt(n.at),
   read:n.read===true,scope:personalText(n.scope,30)||"Para ti"}));
 const readIds=[...new Set((Array.isArray(raw.readIds)?raw.readIds:[])
  .map(x=>personalText(x,60)).filter(Boolean))].slice(0,300);
 return{personal,readIds};
}
function mergePersonalNotices(a,b){
 const byId=new Map();
 for(const n of[...(a?.personal||[]),...(b?.personal||[])])
  byId.set(n.id,{...n,read:!!(byId.get(n.id)?.read||n.read)});
 return{personal:[...byId.values()].sort((x,y)=>(y.at||0)-(x.at||0)).slice(0,60),
  readIds:[...new Set([...(a?.readIds||[]),...(b?.readIds||[])])].slice(0,300)};
}
function cleanSeenFlags(v){
 const out={};const raw=(v&&typeof v==="object"&&!Array.isArray(v))?v:{};
 for(const k of Object.keys(raw).slice(0,20))
  if(/^[a-z0-9-]{1,40}$/.test(k)&&raw[k])out[k]=1;
 return out;
}
function cleanPersonalState(src) {
  const s = (src && typeof src === "object" && !Array.isArray(src)) ? src : {};
  const g = (s.game && typeof s.game === "object" && !Array.isArray(s.game)) ? s.game : {};
  const resetDays = {};
  if (g.resetDays && typeof g.resetDays === "object" && !Array.isArray(g.resetDays))
    for (const d of Object.keys(g.resetDays).sort().slice(-90)) {
      const at = Math.floor(Number(g.resetDays[d]) || 0);
      if (personalDayOk(d) && at > 0 && at <= Date.now() + 86400e3) resetDays[d] = at;
    }
  const results = {};
  const rawResults = (g.results && typeof g.results === "object" &&
    !Array.isArray(g.results)) ? g.results : {};
  for (const day of Object.keys(rawResults).sort().slice(-1000)) {
    if (!personalDayOk(day)) continue;
    const raw = rawResults[day];
    let games = [], packsAwarded = false;
    if (raw && Array.isArray(raw.games)) {
      games = raw.games.slice(0, 5).map(cleanPersonalResult);
      packsAwarded = raw.packsAwarded === true;
    } else if (raw && typeof raw === "object") {
      const one = cleanPersonalResult(raw);
      if (one) { games = [one]; packsAwarded = one.packs > 0; }
    }
    while (games.length < 5) games.push(null);
    const resetAt = resetDays[day] || 0;
    if (resetAt) games = games.map((r) => (r && (r.finishedAt || 0) > resetAt) ? r : null);
    if (!games.some(Boolean) && !resetAt) continue;
    if (resetAt && !games.every(Boolean)) packsAwarded = false;
    results[day] = { games, packsAwarded };
  }
  const collection = {};
  const rawCol = (s.collection && typeof s.collection === "object" &&
    !Array.isArray(s.collection)) ? s.collection : {};
  for (const id of Object.keys(rawCol).sort().slice(0, 55)) {
    if (!/^[a-z0-9-]{2,30}$/.test(id)) continue;
    const c = rawCol[id];
    if (!c || typeof c !== "object") continue;
    collection[id] = {
      rarity: storedRarity(id,
        PERSONAL_RARITIES.includes(c.rarity) ? c.rarity : "comun"),
      count: Math.min(10000, Math.max(1, personalNum(c.count, 10000) || 1)) };
  }
  const streak = personalNum(g.streak, 10000);
  return { v: 1,
    game: { points: personalNum(g.points, 1000000),
      lbEpoch: personalNum(g.lbEpoch, 9007199254740991), streak,
      bestStreak: Math.max(streak, personalNum(g.bestStreak, 10000)),
      lastDay: personalDayOk(g.lastDay) ? g.lastDay : "", results, resetDays },
    packs: personalNum(s.packs, 1000000), collection,
    credits: personalNum(s.credits, 1000000),
    opened: personalNum(s.opened, 1000000),
    wins: { solo: personalNum(s.wins?.solo, 1000000),
      team: personalNum(s.wins?.team, 1000000) },
    stats: { challengesDone: personalNum(s.stats?.challengesDone, 1000000),
      tournaments: personalNum(s.stats?.tournaments, 1000000),
      community: personalNum(s.stats?.community, 1000000) },
    seenBadges: [...new Set((Array.isArray(s.seenBadges) ? s.seenBadges : [])
      .map((x) => cleanText(x, 60)).filter(Boolean))].sort().slice(0, 24),
    profile: cleanProfileBlock(s.profile), duo: cleanDuoBlock(s.duo),
    comp: cleanCompBlock(s.comp),
    challengeProgress: cleanChallengeProgress(s.challengeProgress),
    notices: cleanPersonalNotices(s.notices),
    seenFlags: cleanSeenFlags(s.seenFlags) };
}
/* Misma fusión sin borrar que en el cliente; se usa al vincular
   cuentas para que el estado del duplicado no se pierda. */
function mergePersonalStates(a, b) {
  const x = cleanPersonalState(a), y = cleanPersonalState(b);
  const resetDays = {};
  for (const d of [...Object.keys(x.game.resetDays), ...Object.keys(y.game.resetDays)])
    resetDays[d] = Math.max(x.game.resetDays[d] || 0, y.game.resetDays[d] || 0);
  const results = {};
  for (const day of [...new Set([...Object.keys(x.game.results),
      ...Object.keys(y.game.results), ...Object.keys(resetDays)])].sort()) {
    const resetAt = resetDays[day] || 0, games = [];
    for (let i = 0; i < 5; i++) {
      const cands = [x.game.results[day]?.games[i], y.game.results[day]?.games[i]]
        .filter((r) => r && (!resetAt || (r.finishedAt || 0) > resetAt));
      if (!cands.length) { games.push(null); continue; }
      cands.sort((p, q) => (q.points - p.points) ||
        ((q.ok ? 1 : 0) - (p.ok ? 1 : 0)) ||
        ((q.finishedAt || 0) - (p.finishedAt || 0)));
      const win = { ...cands[0] };
      win.packs = Math.max(...cands.map((r) => r.packs || 0));
      games.push(win);
    }
    let packsAwarded = !!(x.game.results[day]?.packsAwarded ||
      y.game.results[day]?.packsAwarded);
    if (resetAt && !games.every(Boolean)) packsAwarded = false;
    if (games.some(Boolean) || resetAt) results[day] = { games, packsAwarded };
  }
  const collection = {};
  for (const id of [...new Set([...Object.keys(x.collection),
      ...Object.keys(y.collection)])].sort()) {
    const cx = x.collection[id], cy = y.collection[id];
    if (cx && cy) collection[id] = {
      rarity: PERSONAL_RARITIES[Math.max(PERSONAL_RARITIES.indexOf(cx.rarity),
        PERSONAL_RARITIES.indexOf(cy.rarity))],
      count: Math.max(cx.count, cy.count) };
    else collection[id] = { ...(cx || cy) };
  }
  const later = x.game.lastDay === y.game.lastDay ? null :
    (x.game.lastDay > y.game.lastDay ? x : y);
  const streak = later ? later.game.streak :
    Math.max(x.game.streak, y.game.streak);
  const lbEpoch = Math.max(x.game.lbEpoch || 0, y.game.lbEpoch || 0);
  const lbPoints = (x.game.lbEpoch || 0) === (y.game.lbEpoch || 0)
    ? Math.max(x.game.points, y.game.points)
    : ((x.game.lbEpoch || 0) > (y.game.lbEpoch || 0) ? x.game.points : y.game.points);
  return cleanPersonalState({ v: 1,
    game: { points: lbPoints, lbEpoch, streak,
      bestStreak: Math.max(x.game.bestStreak, y.game.bestStreak, streak),
      lastDay: later ? later.game.lastDay : x.game.lastDay, results, resetDays },
    packs: Math.max(x.packs, y.packs), collection,
    credits: Math.max(x.credits, y.credits),
    opened: Math.max(x.opened, y.opened),
    wins: { solo: Math.max(x.wins.solo, y.wins.solo),
      team: Math.max(x.wins.team, y.wins.team) },
    stats: { challengesDone: Math.max(x.stats.challengesDone, y.stats.challengesDone),
      tournaments: Math.max(x.stats.tournaments, y.stats.tournaments),
      community: Math.max(x.stats.community, y.stats.community) },
    seenBadges: [...x.seenBadges, ...y.seenBadges],
    profile: mergeProfileBlock(x.profile, y.profile),
    duo: pickPersonalBlock(x.duo, y.duo, duoBlockEmpty),
    comp: pickPersonalBlock(x.comp, y.comp, compBlockEmpty),
    challengeProgress: mergeChallengeProgress(x.challengeProgress, y.challengeProgress),
    notices: mergePersonalNotices(x.notices, y.notices),
    seenFlags: { ...x.seenFlags, ...y.seenFlags } });
}
async function personalStateRow(db, account) {
  return db.prepare(
    "SELECT data, revision, updated_at FROM personal_states WHERE provider=? AND provider_id=?")
    .bind(account.provider, String(account.id)).first();
}
function parsePersonalRow(row) {
  if (!row) return null;
  try { return cleanPersonalState(JSON.parse(row.data || "{}")); }
  catch { return cleanPersonalState(null); }
}
async function getPersonalState(env, request) {
  const auth = await requireAccount(env, request);
  if (auth.error) return auth.error;
  const row = await personalStateRow(auth.db, auth.account);
  return json({ ok: true, state: parsePersonalRow(row),
    revision: row?.revision || 0, updatedAt: row?.updated_at || 0 });
}
async function putPersonalState(env, request) {
  const auth = await requireAccount(env, request);
  if (auth.error) return auth.error;
  const text = await request.text();
  if (text.length > 900000)
    return json({ ok: false, error: "demasiado_grande" }, 413);
  let body;
  try { body = JSON.parse(text); }
  catch { return json({ ok: false, error: "json_invalido" }, 400); }
  if (!body?.state || typeof body.state !== "object" || Array.isArray(body.state))
    return json({ ok: false, error: "datos_no_validos" }, 400);
  const baseRevision = Math.floor(Number(body.baseRevision) || 0);
  const row = await personalStateRow(auth.db, auth.account);
  const revision = row?.revision || 0;
  if (baseRevision !== revision)
    return json({ ok: false, error: "version_conflicto",
      state: parsePersonalRow(row), revision }, 409);
  const existing = parsePersonalRow(row);
  const state = cleanPersonalState(body.state);
  /* Las marcas de reinicio ya guardadas nunca desaparecen (si no,
     una copia vieja resucitaría los resultados reiniciados), y crear
     una marca nueva es solo del administrador en su cuenta. */
  for (const [day, at] of Object.entries(existing?.game.resetDays || {}))
    state.game.resetDays[day] = Math.max(state.game.resetDays[day] || 0, at);
  const addsReset = Object.entries(state.game.resetDays).some(([day, at]) =>
    at > (existing?.game.resetDays?.[day] || 0));
  if (addsReset && !auth.user.isAdmin)
    return json({ ok: false, error: "solo_admin" }, 403);
  /* Bloques personales: una copia vacía o más vieja (p. ej. un
     cliente con la versión anterior) nunca machaca perfil, dúo ni
     equipos 5v5 guardados; retos/avisos/vistas se fusionan. */
  state.profile = mergeProfileBlock(existing?.profile, state.profile);
  state.duo = pickPersonalBlock(existing?.duo, state.duo, duoBlockEmpty);
  state.comp = pickPersonalBlock(existing?.comp, state.comp, compBlockEmpty);
  /* Retos semanales: el servidor manda. Las entradas ya guardadas
     (verificadas o antiguas) no se tocan desde el cliente, así una
     copia inflada a clics o con marcas de verificación inventadas
     no pisa lo verificado ni crea progreso. Solo se aceptan entradas
     nuevas sin marcas, para no perder progreso anterior al arreglo
     del 30 dic 2026 que aún no hubiera subido. Las marcas
     baseline/awarded solo las crea /api/challenge/check. */
  const keptChallenges = { ...(existing?.challengeProgress || {}) };
  for (const [id, entry] of Object.entries(state.challengeProgress || {}))
    if (!(id in keptChallenges))
      keptChallenges[id] = { progress: entry.progress, done: entry.done };
  state.challengeProgress = keptChallenges;
  state.notices = mergePersonalNotices(existing?.notices, state.notices);
  state.seenFlags = { ...(existing?.seenFlags || {}), ...state.seenFlags };
  const cleaned = cleanPersonalState(state);
  const data = JSON.stringify(cleaned);
  const nextRevision = revision + 1, now = Date.now();
  const write = row
    ? await auth.db.prepare(
        `UPDATE personal_states SET data=?, revision=?, updated_at=?
         WHERE provider=? AND provider_id=? AND revision=?`)
        .bind(data, nextRevision, now, auth.account.provider,
          String(auth.account.id), revision).run()
    : await auth.db.prepare(
        `INSERT OR IGNORE INTO personal_states
           (provider, provider_id, data, revision, updated_at)
         VALUES (?, ?, ?, ?, ?)`)
        .bind(auth.account.provider, String(auth.account.id),
          data, nextRevision, now).run();
  if (!(write?.meta?.changes > 0)) {
    const cur = await personalStateRow(auth.db, auth.account);
    return json({ ok: false, error: "version_conflicto",
      state: parsePersonalRow(cur), revision: cur?.revision || 0 }, 409);
  }
  return json({ ok: true, revision: nextRevision, updatedAt: now });
}
/* ---------- Reto semanal verificado de verdad (30 dic 2026) ----------
   Antes el botón «Comprobar ahora» sumaba +1 por clic en el cliente
   sin consultar Battle.net: se podía llegar a 800/1000 clicando.
   Ahora la comprobación es del servidor:
   - Sesión obligatoria y BattleTag SOLO el de la cuenta Battle.net
     vinculada por OAuth (linked.battlenet); el escrito a mano en el
     perfil no vale (podría ser el de otra persona).
   - El reto (goal/reward) se lee del estado compartido en D1, nunca
     de lo que mande el cliente.
   - Victorias totales del perfil público vía OverFast API (no
     oficial, cachea ~1 h): general.games_won.
   - Primera comprobación válida fija baseline = victorias totales
     de ese momento y progreso 0 (resetea lo inflado a clics); las
     siguientes: progreso = total - baseline, acotado al goal.
   - Al llegar al goal, sobres una sola vez (awarded) en servidor.
   - Un reto ya marcado done antes del arreglo se respeta y no da
     sobres otra vez; los sobres ya ganados no se quitan.
   - Cooldown de 60 s por usuario/reto devolviendo el último
     resultado, para no martillear OverFast. */
async function fetchOverfastWins(battletag) {
  const fail = (code) => { const e = new Error(code); e.code = code; return e; };
  const id = encodeURIComponent(battletag.replace("#", "-"));
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  let res;
  try {
    res = await fetch(
      `https://overfast-api.tekrop.fr/players/${id}/stats/summary`,
      { headers: { accept: "application/json" }, signal: ctrl.signal });
  } catch { throw fail("api_no_disponible"); }
  finally { clearTimeout(timer); }
  if (res.status === 404 || res.status === 403) throw fail("perfil_privado");
  if (!res.ok) throw fail("api_no_disponible");
  let data;
  try { data = await res.json(); } catch { throw fail("api_no_disponible"); }
  const raw = data?.general?.games_won ?? data?.general?.gamesWon ??
    data?.games_won ?? data?.gamesWon;
  if ((typeof raw !== "number" && typeof raw !== "string") ||
      raw === "" || !Number.isFinite(Number(raw)) || Number(raw) < 0)
    throw fail("api_no_disponible");
  return Math.floor(Number(raw));
}
async function checkChallenge(env, request) {
  const auth = await requireAccount(env, request);
  if (auth.error) return auth.error;
  let body;
  try { body = await request.json(); }
  catch { return json({ ok: false, error: "json_invalido",
    message: "No se ha podido leer la petición. Recarga la página y vuelve a intentarlo." }, 400); }
  const challengeId = cleanText(body?.challengeId, 60);
  if (!challengeId)
    return json({ ok: false, error: "reto_no_valido",
      message: "No se ha indicado qué reto comprobar." }, 400);
  const battletag = cleanBattletag(auth.user?.linked?.battlenet?.battletag);
  if (!battletag)
    return json({ ok: false, error: "sin_battlenet_oficial",
      message: "Para verificar el reto necesitas tu Battle.net oficial vinculado: vincúlalo desde Mi perfil o inicia sesión con Battle.net. El BattleTag escrito a mano en tu perfil solo sale en tu tarjeta y no vale para los retos." }, 400);
  const shared = await auth.db.prepare(
    "SELECT data FROM shared_collections WHERE name='challenges'").first();
  const challenge = parseJsonArray(shared?.data)
    .find((c) => c && String(c.id) === challengeId);
  if (!challenge)
    return json({ ok: false, error: "reto_no_existe",
      message: "Ese reto ya no existe. Recarga la página para ver los retos de esta semana." }, 404);
  const goal = Math.min(100000,
    Math.max(1, Math.floor(Number(challenge.goal) || 0) || 1));
  const reward = Math.min(100,
    Math.max(0, Math.floor(Number(challenge.reward) || 0)));
  const title = cleanText(challenge.title, 160) || "Reto semanal";
  const resultOf = (entry, extra) => json({ ok: true, challengeId, title,
    goal, reward, progress: entry.progress, done: entry.done,
    baseline: entry.baseline, totalWins: entry.lastWins,
    lastWins: entry.lastWins, checkedAt: entry.checkedAt, ...extra });
  // Ya completado verificado o comprobado hace nada: sin llamar a
  // OverFast otra vez (cooldown de 60 s por usuario/reto).
  const row0 = await personalStateRow(auth.db, auth.account);
  const entry0 = parsePersonalRow(row0)?.challengeProgress?.[challengeId];
  if (isVerifiedChallenge(entry0) && entry0.done)
    return resultOf(entry0, { cached: true,
      message: "Este reto ya está completado y verificado. Los sobres ya se dieron una vez." });
  if (isVerifiedChallenge(entry0) && entry0.checkedAt &&
      Date.now() - entry0.checkedAt < 60000)
    return resultOf(entry0, { cached: true,
      message: `Acabas de comprobarlo hace nada. Tu progreso verificado es ${entry0.progress}/${goal}; espera un minuto entre comprobaciones (las partidas recientes pueden tardar hasta ~1 h en reflejarse).` });
  let wins;
  try { wins = await fetchOverfastWins(battletag); }
  catch (e) {
    if (e?.code === "perfil_privado")
      return json({ ok: false, error: "perfil_privado_o_no_encontrado",
        message: "No se ha podido leer tu perfil de carrera: puede estar en privado o no encontrarse. Ponlo en público en Overwatch (Opciones > Social > Perfil de carrera > Público) y vuelve a comprobar. Tu progreso no ha cambiado." }, 422);
    return json({ ok: false, error: "api_no_disponible",
      message: "No se pudo comprobar ahora, inténtalo en unos minutos. Tu progreso no ha cambiado." }, 502);
  }
  // Guardado condicionado a la revisión vista, con reintentos: si
  // otro dispositivo guardó a la vez, se recalcula sobre lo nuevo y
  // los sobres siguen dándose una sola vez (awarded).
  for (let attempt = 0; attempt < 3; attempt++) {
    const row = await personalStateRow(auth.db, auth.account);
    const revision = row?.revision || 0;
    const state = parsePersonalRow(row) || cleanPersonalState(null);
    const entry = state.challengeProgress[challengeId] ||
      { progress: 0, done: false };
    const now = Date.now();
    let firstCheck = false, awardedNow = false;
    let baseline, progress, done, awarded;
    if (!isVerifiedChallenge(entry)) {
      // Primera comprobación real: punto de partida y progreso a 0.
      // Un done anterior al arreglo se respeta sin dar sobres otra vez.
      firstCheck = true; baseline = wins; progress = 0;
      done = entry.done === true; awarded = done;
    } else {
      baseline = entry.baseline;
      progress = Math.max(0, Math.min(goal, wins - baseline));
      done = entry.done === true || progress >= goal;
      awarded = entry.awarded === true;
      if (progress >= goal && !awarded) {
        awarded = true; awardedNow = true;
        state.packs = personalNum(state.packs + reward, 1000000);
        if (entry.done !== true)
          state.stats.challengesDone =
            personalNum(state.stats.challengesDone + 1, 1000000);
      }
    }
    state.challengeProgress[challengeId] =
      { progress, done, baseline, lastWins: wins, checkedAt: now, awarded };
    const cleaned = cleanPersonalState(state);
    const data = JSON.stringify(cleaned);
    const nextRevision = revision + 1;
    const write = row
      ? await auth.db.prepare(
          `UPDATE personal_states SET data=?, revision=?, updated_at=?
           WHERE provider=? AND provider_id=? AND revision=?`)
          .bind(data, nextRevision, now, auth.account.provider,
            String(auth.account.id), revision).run()
      : await auth.db.prepare(
          `INSERT OR IGNORE INTO personal_states
             (provider, provider_id, data, revision, updated_at)
           VALUES (?, ?, ?, ?, ?)`)
          .bind(auth.account.provider, String(auth.account.id),
            data, nextRevision, now).run();
    if (write?.meta?.changes > 0) {
      const saved = cleaned.challengeProgress[challengeId];
      const message = firstCheck
        ? `Punto de partida fijado: tienes ${wins} victorias totales y desde ahora cuentan las nuevas para «${title}». Tu progreso empieza en 0/${goal}; vuelve a comprobar tras jugar (las partidas recientes pueden tardar hasta ~1 h en reflejarse).`
        : awardedNow
        ? `¡Reto completado de verdad! ${progress}/${goal} victorias desde tu punto de partida. Has ganado ${reward} sobre(s), dados una sola vez.`
        : done
        ? `Reto completado: ${progress}/${goal}. Victorias totales leídas: ${wins}.`
        : `Progreso verificado: ${progress}/${goal}. Victorias totales leídas: ${wins} (punto de partida: ${baseline}). Las partidas recientes pueden tardar hasta ~1 h en reflejarse.`;
      return resultOf(saved, { firstCheck, awardedNow,
        packs: cleaned.packs,
        challengesDone: cleaned.stats.challengesDone,
        revision: nextRevision, message });
    }
  }
  return json({ ok: false, error: "version_conflicto",
    message: "Se estaba guardando tu cuenta a la vez. Vuelve a comprobar en unos segundos; tu progreso no se ha perdido." }, 409);
}

function parseJsonArray(v) {
  try { const x = JSON.parse(v || "[]"); return Array.isArray(x) ? x : []; }
  catch { return []; }
}
let membersCache={at:0,data:null};
async function members(env, request) {
  const sessionUser = request ? await readSession(env, request) : null;
  const viewer = sessionUser ? await resolveUser(env, sessionUser) : null;
  const viewerAdmin = isAdmin(env, viewer);
  if(!viewerAdmin&&membersCache.data&&Date.now()-membersCache.at<60000)return json(membersCache.data);
  const db = await getDb(env);
  if (!db) return json({ ok: false, error: "db_no_conectada", detalle: dbError }, 503);
  const now = Date.now();
  // Sin last_seen: en Miembros no se ve quién está conectado. Sí va
  // la fecha de registro (miembro desde) y las cuentas vinculadas,
  // para que Twitch+Battle.net salgan como un solo miembro.
  const { results } = await db.prepare(
    `SELECT u.provider, u.provider_id, u.login, u.display_name, u.battletag,
            u.avatar, u.profile_name, u.rank, u.role, u.server, u.team,
            u.heroes, u.instagram, u.twitch_social, u.discord,
            u.profile_battletag, u.wins_solo, u.wins_team, u.badges,
            u.flash_until, u.created_at, u.last_seen, u.game_points, u.game_streak,
            u.best_streak, u.cards_owned, u.packs_opened, u.platform,
            u.presentation, u.duo_hours, u.duo_roles, u.duo_modes,
            u.name_color, u.firma, u.sub_tier, u.sub_since, u.sub_last_seen, u.sub_checked_at,
            i.provider AS i_provider, i.login AS i_login,
            i.battletag AS i_battletag, i.avatar AS i_avatar
     FROM users u
     LEFT JOIN identities i
       ON i.account_provider = u.provider
      AND i.account_provider_id = u.provider_id
     ORDER BY lower(COALESCE(NULLIF(u.profile_name, ''), u.display_name)) ASC
     LIMIT 2000`).all();
  const byAccount = new Map();
  for (const r of results || []) {
    const key = r.provider + ":" + r.provider_id;
    if (!byAccount.has(key)) byAccount.set(key, { row: r, identities: [] });
    if (r.i_provider) byAccount.get(key).identities.push(r);
  }
  const list = await Promise.all([...byAccount.values()].slice(0, 1000).map(async ({ row: r, identities }) => {
    const twIdent = identities.find((i) => i.i_provider === "twitch");
    const bnIdent = identities.find((i) => i.i_provider === "battlenet");
    const providers = [...new Set(identities.map((i) => i.i_provider))];
    if (!providers.length) providers.push(r.provider);
    const memberAdmin = identities.length
      ? identities.some((i) => identityIsAdmin(env, i.i_provider, i.i_login, i.i_battletag))
      : isAdmin(env, { provider: r.provider, login: r.login, battletag: r.battletag });
    const memberSub = subStateFromRow(r, memberAdmin, now);
    return {
      // Clave opaca para escribirle un privado sin exponer su id de cuenta.
      key: await memberKey(env, r.provider, r.provider_id),
      name: r.profile_name || r.display_name || r.login ||
        String(r.battletag || "").split("#")[0] || "Jugador",
      login: twIdent?.i_login || (r.provider === "twitch" ? r.login : ""),
      avatar: r.avatar || twIdent?.i_avatar || "",
      rank: r.rank || "Sin rango",
      role: r.role || "",
      server: normServer(r.server),
      team: r.team || "",
      heroes: parseJsonArray(r.heroes),
      instagram: r.instagram || "",
      twitch: r.twitch_social || twIdent?.i_login ||
        (r.provider === "twitch" ? r.login : ""),
      discord: r.discord || "",
      battletag: bnIdent?.i_battletag || r.profile_battletag || r.battletag || "",
      winsSolo: r.wins_solo || 0,
      winsTeam: r.wins_team || 0,
      badges: parseJsonArray(r.badges),
      flashUntil: r.flash_until > now ? r.flash_until : 0,
      gamePoints: r.game_points || 0,
      gameStreak: r.game_streak || 0,
      bestStreak: r.best_streak || 0,
      cardsOwned: r.cards_owned || 0,
      packsOpened: r.packs_opened || 0,
      platform: r.platform || "",
      presentation: r.presentation || "",
      hours: (() => { try { return JSON.parse(r.duo_hours || "{}"); } catch { return {}; } })(),
      duoRoles: parseJsonArray(r.duo_roles),
      duoModes: parseJsonArray(r.duo_modes),
      memberSince: r.created_at || 0,
      providers,
      isAdmin: memberAdmin,
      nameColor: memberSub.privileges ? cleanNameColor(r.name_color) : "",
      firma: memberSub.privileges ? cleanFirma(r.firma) : "",
      subMonths: memberSub.privileges ? memberSub.months : 0,
      ...(viewerAdmin ? { lastSeen: r.last_seen || 0 } : {}),
    };
  }));
  if(!viewerAdmin)membersCache={at:Date.now(),data:{ok:true,members:list,now}};return json({ok:true,members:list,now});
}

/* ---------- Mensajería real: privados 1a1 + chat general ----------
   Todo en D1, entre cuentas canónicas (Twitch y Battle.net
   vinculados son la misma persona). Escribir exige sesión. */
async function memberKey(env, provider, id) {
  if (!env.SESSION_SECRET) return "";
  const sig = b64url(await hmac(env.SESSION_SECRET,
    "member:" + provider + ":" + String(id)));
  return sig.slice(0, 32);
}
/* Filtro como el de siempre, también en servidor: enlaces e
   insultos salen con asteriscos aunque se salten la web. */
function censorText(text) {
  return String(text || "")
    .replace(/https?:\/\/\S+/gi, "***")
    .replace(/\bwww\.\S+/gi, "***")
    .replace(/\b(mierda|puta|puto|cabr[oó]n|gilipollas|imb[eé]cil|idiota|joder|co[ñn]o)\b/gi,
      (m) => "*".repeat(m.length));
}
function cleanMessageBody(v, max) {
  return censorText(String(v ?? "")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")
    .trim().slice(0, max));
}
/* Sesión obligatoria + cuenta canónica + fila de users. */
async function requireAccount(env, request) {
  const sessionUser = await readSession(env, request);
  if (!sessionUser) return { error: json({ ok: false, error: "sin_sesion" }, 401) };
  const db = await getDb(env);
  if (!db) return { error: json({ ok: false, error: "db_no_conectada" }, 503) };
  let account = { provider: sessionUser.provider, id: String(sessionUser.id) };
  try { account = await registerUser(env, sessionUser) || account; } catch { /* fila puede existir */ }
  const resolved = await resolveUser(env, sessionUser);
  const row = await db.prepare(
    "SELECT * FROM users WHERE provider = ? AND provider_id = ?")
    .bind(account.provider, String(account.id)).first();
  return { db, user: resolved, account, row };
}
function publicNameOf(row, fallback) {
  return (row && (row.profile_name || row.display_name || row.login ||
    String(row.battletag || "").split("#")[0])) || fallback || "Jugador";
}
/* Destinatario por clave opaca (desde Miembros) o por nombre exacto
   (nombre de perfil, login de Twitch o BattleTag, con o sin #). */
async function resolveRecipient(env, db, key, name) {
  if (key) {
    const { results } = await db.prepare(
      "SELECT provider, provider_id FROM users LIMIT 2000").all();
    for (const r of results || []) {
      if (timingSafeEqual(await memberKey(env, r.provider, r.provider_id),
          String(key).slice(0, 64)))
        return { provider: r.provider, id: String(r.provider_id) };
    }
    return null;
  }
  const wanted = cleanText(name, 80).toLowerCase();
  if (!wanted) return null;
  const { results } = await db.prepare(
    `SELECT u.provider, u.provider_id
     FROM users u
     LEFT JOIN identities i
       ON i.account_provider = u.provider
      AND i.account_provider_id = u.provider_id
     WHERE lower(u.profile_name) = ? OR lower(u.display_name) = ?
        OR lower(u.login) = ? OR lower(u.battletag) = ?
        OR lower(CASE WHEN instr(u.battletag, '#') > 0
                      THEN substr(u.battletag, 1, instr(u.battletag, '#') - 1)
                      ELSE u.battletag END) = ?
        OR lower(i.login) = ? OR lower(i.display_name) = ?
        OR lower(i.battletag) = ?
        OR lower(CASE WHEN instr(i.battletag, '#') > 0
                      THEN substr(i.battletag, 1, instr(i.battletag, '#') - 1)
                      ELSE i.battletag END) = ?`)
    .bind(wanted, wanted, wanted, wanted, wanted,
          wanted, wanted, wanted, wanted).all();
  const accounts = [...new Map((results || []).map((r) =>
    [r.provider + ":" + r.provider_id,
     { provider: r.provider, id: String(r.provider_id) }])).values()];
  if (accounts.length === 1) return accounts[0];
  if (accounts.length > 1) return { ambiguous: true };
  return null;
}
async function otherInfo(env, db, account) {
  const row = await db.prepare(
    "SELECT * FROM users WHERE provider = ? AND provider_id = ?")
    .bind(account.provider, String(account.id)).first();
  return {
    key: await memberKey(env, account.provider, account.id),
    name: publicNameOf(row),
    avatar: row?.avatar || "",
    rank: row?.rank || "Sin rango",
    role: row?.role || "",
    online: !!row && Date.now() - row.last_seen <= ONLINE_MS,
  };
}
async function tooFast(db, table, providerCol, idCol, account) {
  const last = await db.prepare(
    `SELECT MAX(created_at) AS at FROM ${table}
     WHERE ${providerCol} = ? AND ${idCol} = ?`)
    .bind(account.provider, String(account.id)).first();
  return !!last?.at && Date.now() - last.at < 700;
}

async function listConversations(env, request) {
  const auth = await requireAccount(env, request);
  if (auth.error) return auth.error;
  const { db, account } = auth;
  const { results } = await db.prepare(
    `SELECT * FROM private_messages
     WHERE (sender_provider = ? AND sender_id = ? AND sender_deleted = 0)
        OR (recipient_provider = ? AND recipient_id = ? AND recipient_deleted = 0)
     ORDER BY created_at DESC, id DESC LIMIT 1000`)
    .bind(account.provider, String(account.id),
          account.provider, String(account.id)).all();
  const byOther = new Map();
  let unread = 0;
  for (const m of results || []) {
    const mine = m.sender_provider === account.provider &&
      String(m.sender_id) === String(account.id);
    const other = mine
      ? { provider: m.recipient_provider, id: String(m.recipient_id) }
      : { provider: m.sender_provider, id: String(m.sender_id) };
    const k = other.provider + ":" + other.id;
    if (!mine && !m.read_at) unread++;
    if (!byOther.has(k))
      byOther.set(k, { other, lastText: m.body, lastAt: m.created_at,
        lastFromMe: mine, unread: 0 });
    if (!mine && !m.read_at) byOther.get(k).unread++;
  }
  const conversations = [];
  for (const c of [...byOther.values()].slice(0, 100)) {
    const info = await otherInfo(env, db, c.other);
    conversations.push({ ...info, lastText: c.lastText, lastAt: c.lastAt,
      lastFromMe: c.lastFromMe, unread: c.unread });
  }
  return json({ ok: true, conversations, unread, now: Date.now() });
}

async function getThread(env, request) {
  const auth = await requireAccount(env, request);
  if (auth.error) return auth.error;
  const { db, account } = auth;
  const url = new URL(request.url);
  const other = await resolveRecipient(env, db,
    url.searchParams.get("key") || "", url.searchParams.get("name") || "");
  if (!other) return json({ ok: false, error: "no_registrado" }, 404);
  if (other.ambiguous) return json({ ok: false, error: "ambiguo" }, 409);
  if (other.provider === account.provider && other.id === String(account.id))
    return json({ ok: false, error: "contigo_mismo" }, 400);
  const now = Date.now();
  await db.prepare(
    `UPDATE private_messages SET read_at = ?
     WHERE sender_provider = ? AND sender_id = ?
       AND recipient_provider = ? AND recipient_id = ? AND read_at IS NULL`)
    .bind(now, other.provider, other.id, account.provider, String(account.id)).run();
  const { results } = await db.prepare(
    `SELECT * FROM private_messages
     WHERE (sender_provider = ? AND sender_id = ? AND sender_deleted = 0
            AND recipient_provider = ? AND recipient_id = ?)
        OR (sender_provider = ? AND sender_id = ?
            AND recipient_provider = ? AND recipient_id = ? AND recipient_deleted = 0)
     ORDER BY created_at DESC, id DESC LIMIT 200`)
    .bind(account.provider, String(account.id), other.provider, other.id,
          other.provider, other.id, account.provider, String(account.id)).all();
  const messages = (results || []).reverse().map((m) => ({
    id: m.id,
    fromMe: m.sender_provider === account.provider &&
      String(m.sender_id) === String(account.id),
    text: m.body, at: m.created_at, read: !!m.read_at,
  }));
  return json({ ok: true, other: await otherInfo(env, db, other),
    me: await otherInfo(env, db, account), messages, now });
}

async function sendPrivateMessage(env, request) {
  const auth = await requireAccount(env, request);
  if (auth.error) return auth.error;
  const { db, account } = auth;
  let body;
  try { body = await request.json(); }
  catch { return json({ ok: false, error: "json_invalido" }, 400); }
  const text = cleanMessageBody(body?.text, 500);
  if (!text) return json({ ok: false, error: "vacio" }, 400);
  const other = await resolveRecipient(env, db,
    cleanText(body?.toKey, 64), body?.to);
  if (!other) return json({ ok: false, error: "no_registrado" }, 404);
  if (other.ambiguous) return json({ ok: false, error: "ambiguo" }, 409);
  if (other.provider === account.provider && other.id === String(account.id))
    return json({ ok: false, error: "contigo_mismo" }, 400);
  if (await tooFast(db, "private_messages", "sender_provider", "sender_id", account))
    return json({ ok: false, error: "demasiado_rapido" }, 429);
  const now = Date.now();
  const info = await db.prepare(
    `INSERT INTO private_messages
       (sender_provider, sender_id, recipient_provider, recipient_id, body, created_at)
     VALUES (?, ?, ?, ?, ?, ?)`)
    .bind(account.provider, String(account.id), other.provider, other.id,
      text, now).run();
  return json({ ok: true, message: { id: info.meta?.last_row_id || null,
    fromMe: true, text, at: now, read: false },
    other: await otherInfo(env, db, other) });
}

async function deletePrivateMessage(env, request, id) {
  const auth = await requireAccount(env, request);
  if (auth.error) return auth.error;
  const { db, account, user } = auth;
  const m = await db.prepare(
    "SELECT * FROM private_messages WHERE id = ?").bind(id).first();
  if (!m) return json({ ok: false, error: "no_encontrado" }, 404);
  const mine = m.sender_provider === account.provider &&
    String(m.sender_id) === String(account.id);
  if (!mine && !isAdmin(env, user))
    return json({ ok: false, error: "solo_autor_o_admin" }, 403);
  await db.prepare("DELETE FROM private_messages WHERE id = ?").bind(id).run();
  return json({ ok: true });
}

async function unreadCount(env, request) {
  const auth = await requireAccount(env, request);
  if (auth.error) return auth.error;
  const row = await auth.db.prepare(
    `SELECT COUNT(*) AS n FROM private_messages
     WHERE recipient_provider = ? AND recipient_id = ? AND read_at IS NULL AND recipient_deleted = 0`)
    .bind(auth.account.provider, String(auth.account.id)).first();
  return json({ ok: true, unread: row?.n || 0 });
}

async function listChat(env, request) {
  const db = await getDb(env);
  if (!db) return json({ ok: false, error: "db_no_conectada" }, 503);
  const sessionUser = await readSession(env, request);
  let me = null, admin = false;
  if (sessionUser) {
    const resolved = await resolveUser(env, sessionUser);
    me = resolved.account; admin = isAdmin(env, resolved);
  }
  const { results } = await db.prepare(
    `SELECT * FROM chat_messages ORDER BY created_at DESC, id DESC LIMIT 100`)
    .all();
  const messages = (results || []).reverse().map((m) => ({
    id: m.id, name: m.author_name || "Jugador", rank: m.author_rank || "",
    role: m.author_role || "", avatar: m.author_avatar || "",
    isAdmin: !!m.author_admin, text: m.body, at: m.created_at,
    mine: !!me && m.author_provider === me.provider &&
      String(m.author_id) === String(me.id),
  }));
  return json({ ok: true, messages, isAdmin: admin, now: Date.now() });
}

async function sendChatMessage(env, request) {
  const auth = await requireAccount(env, request);
  if (auth.error) return auth.error;
  const { db, account, user, row } = auth;
  let body;
  try { body = await request.json(); }
  catch { return json({ ok: false, error: "json_invalido" }, 400); }
  const text = cleanMessageBody(body?.text, 300);
  if (!text) return json({ ok: false, error: "vacio" }, 400);
  if (await tooFast(db, "chat_messages", "author_provider", "author_id", account))
    return json({ ok: false, error: "demasiado_rapido" }, 429);
  const now = Date.now();
  const name = publicNameOf(row, user.displayName || user.login);
  const info = await db.prepare(
    `INSERT INTO chat_messages
       (author_provider, author_id, author_name, author_rank, author_role,
        author_avatar, author_admin, body, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .bind(account.provider, String(account.id), name,
      row?.rank || "Sin rango", row?.role || "", row?.avatar || user.avatar || "",
      isAdmin(env, user) ? 1 : 0, text, now).run();
  return json({ ok: true, message: { id: info.meta?.last_row_id || null,
    name, rank: row?.rank || "Sin rango", role: row?.role || "",
    avatar: row?.avatar || user.avatar || "", isAdmin: isAdmin(env, user),
    text, at: now, mine: true } });
}

async function deleteChatMessage(env, request, id) {
  const auth = await requireAccount(env, request);
  if (auth.error) return auth.error;
  const { db, account, user } = auth;
  const m = await db.prepare(
    "SELECT * FROM chat_messages WHERE id = ?").bind(id).first();
  if (!m) return json({ ok: false, error: "no_encontrado" }, 404);
  const mine = m.author_provider === account.provider &&
    String(m.author_id) === String(account.id);
  if (!mine && !isAdmin(env, user))
    return json({ ok: false, error: "solo_autor_o_admin" }, 403);
  await db.prepare("DELETE FROM chat_messages WHERE id = ?").bind(id).run();
  return json({ ok: true });
}


/* ---------- Compartido real + amigos + dúo + tier comunidad ---------- */
const SHARED_ADMIN_ONLY=new Set(["tournaments","giveaways","challenges","notices"]);
const SHARED_OK=new Set(["teams","tournaments","giveaways","challenges","notices"]);
async function getShared(env){
 const db=await getDb(env); if(!db)return json({ok:false,error:"db_no_conectada"},503);
 const {results}=await db.prepare("SELECT name,data,version FROM shared_collections").all();
 const collections={}; for(const r of results||[])collections[r.name]={data:parseJsonArray(r.data).map(x=>x&&typeof x==="object"&&"server" in x?{...x,server:normServer(x.server)||x.server}:x),version:r.version};
 return json({ok:true,collections});
}
/* --- Protección anti-borrado de colecciones compartidas ---
   Antes, cualquier usuario con sesión podía sustituir la colección
   entera de equipos/torneos (POST /api/shared con data:[] o con su
   copia local vieja) y el servidor lo aceptaba sin mirar versión ni
   capitán: así desaparecieron todos los equipos dos veces, en el
   mismo segundo, cuando un navegador con datos vacíos/viejos hizo
   cualquier guardado y empujó todas las colecciones.
   Ahora: (1) hay que enviar la versión que viste (baseVersion) y si
   el servidor ya va por otra, 409 y no se toca nada; (2) el servidor
   compara viejo/nuevo y solo deja borrar/editar un equipo a su
   capitán (sellado por cuenta, captainKey) o al admin; un no capitán
   solo puede pedir unirse, salir él o renombrarse; (3) torneos:
   crear/borrar/editar es admin, los demás solo apuntarse/desapuntarse
   ellos o su equipo; (4) vaciar una colección solo pasa si cada
   elemento borrado lo podía borrar quien lo pide. */
function canonJson(v){
 if(Array.isArray(v))return "["+v.map(canonJson).join(",")+"]";
 if(v&&typeof v==="object")return "{"+Object.keys(v).sort()
  .map(k=>JSON.stringify(k)+":"+canonJson(v[k])).join(",")+"}";
 return JSON.stringify(v??null);
}
const sameJson=(a,b)=>canonJson(a)===canonJson(b);
const normName=v=>String(v||"").trim().toLowerCase();
function actorNamesOf(auth){
 const r=auth.row||{},u=auth.user||{},l=u.linked||{};
 return new Set([r.profile_name,r.display_name,r.login,
  String(r.battletag||"").split("#")[0],r.profile_battletag,
  String(r.profile_battletag||"").split("#")[0],
  u.displayName,u.login,String(u.battletag||"").split("#")[0],
  l.twitch?.login,l.twitch?.displayName,
  String(l.battlenet?.battletag||"").split("#")[0],l.battlenet?.displayName]
  .map(normName).filter(Boolean));
}
async function putShared(env,request){
 const auth=await requireAccount(env,request); if(auth.error)return auth.error;
 let body; try{body=await request.json()}catch{return json({ok:false,error:"json_invalido"},400)}
 const name=String(body?.name||""); if(!SHARED_OK.has(name))return json({ok:false,error:"coleccion_no_valida"},400);
 if(SHARED_ADMIN_ONLY.has(name)&&!auth.user.isAdmin&&name!=="tournaments")return json({ok:false,error:"solo_admin"},403);
 if(!Array.isArray(body.data)||body.data.length>500)return json({ok:false,error:"datos_no_validos"},400);
 body.data=body.data.map(x=>x&&typeof x==="object"&&"server" in x?{...x,server:normServer(x.server)||x.server}:x);
 // Equipos de 7 (5 titulares + 2 suplentes): rellenar huecos de
 // equipos antiguos de 5 antes de comparar, para que el relleno
 // solo no cuente como cambio ni lo rechace el anti-borrado.
 const padMembers=t=>{if(t&&Array.isArray(t.members))
  t.members=[...t.members.slice(0,7),...Array(7).fill(null)].slice(0,7);return t};
 if(name==="teams")body.data.forEach(padMembers);
 const cur=await auth.db.prepare("SELECT data,version FROM shared_collections WHERE name=?").bind(name).first();
 const curVersion=cur?.version||0;
 // Sin la versión que viste no se sobrescribe: datos viejos/vacíos fuera.
 if(Number(body.baseVersion)!==curVersion)
  return json({ok:false,error:"version_conflicto",version:curVersion},409);
 const oldList=parseJsonArray(cur?.data);
 if(name==="teams")oldList.forEach(padMembers);
 const isAdm=!!auth.user.isAdmin;
 const actorNames=actorNamesOf(auth);
 const actorKey=await memberKey(env,auth.account.provider,auth.account.id);
 const deny=msg=>json({ok:false,error:msg},403);
 // Sella el capitán de equipos antiguos resolviendo su nombre a una
 // única cuenta; si hay dos cuentas con ese nombre, solo admin.
 if(name==="teams")for(const t of oldList){
  if(t&&!t.captainKey&&t.captain){
   const found=await resolveRecipient(env,auth.db,"",t.captain);
   if(found&&!found.ambiguous)
    t.captainKey=await memberKey(env,found.provider,found.id);
   else if(found?.ambiguous)t.captainKey="ambiguo";
  }
 }
 const isCaptain=t=>!!t&&(t.captainKey
  ?t.captainKey===actorKey
  :actorNames.has(normName(t.captain)));
 if(name==="teams"||name==="tournaments"){
  const ids=new Set();
  for(const x of body.data){
   if(!x||typeof x!=="object"||!x.id||ids.has(String(x.id)))
    return json({ok:false,error:"datos_no_validos"},400);
   ids.add(String(x.id));
  }
 }
 const oldMap=new Map(oldList.map(x=>[String(x?.id||x?.name||x?.title||""),x]));
 const newMap=new Map(body.data.map(x=>[String(x?.id||x?.name||x?.title||""),x]));
 if(name==="teams"){
  for(const[k,old]of oldMap){
   const neu=newMap.get(k);
   if(!neu){ // disolver: solo su capitán o admin
    if(!isAdm&&!isCaptain(old))return deny("solo_capitan_o_admin");
    continue;
   }
   if(isAdm||isCaptain(old)){neu.captainKey=old.captainKey||actorKey;continue}
   if(sameJson(old,neu))continue;
   // No capitán: solo pedir unirse, salir él o renombrarse.
   const strip=t=>{const{requests,members,captainKey,...rest}=t||{};return rest};
   if(!sameJson(strip(old),strip(neu)))return deny("solo_capitan_o_admin");
   const oldReq=new Map((old.requests||[]).map(r=>[String(r?.id||""),r]));
   for(const r of neu.requests||[]){
    const prev=oldReq.get(String(r?.id||""));
    if(prev){if(!sameJson(prev,r))return deny("solo_capitan_o_admin");oldReq.delete(String(r?.id||""))}
    else if(!actorNames.has(normName(r?.name))||r?.status!=="pendiente")
     return deny("solo_capitan_o_admin");
   }
   if(oldReq.size)return deny("solo_capitan_o_admin");
   const om=old.members||[],nm=neu.members||[];
   if(om.length!==nm.length)return deny("solo_capitan_o_admin");
   for(let i=0;i<om.length;i++){
    if(sameJson(om[i]??null,nm[i]??null))continue;
    const mine=om[i]&&actorNames.has(normName(om[i].name));
    // Uno mismo puede salir, renombrarse o cambiarse el rango en
    // su equipo (31 dic 2026); lo demás, solo capitán o admin.
    if(!mine||!(nm[i]===null||(nm[i]&&actorNames.has(normName(nm[i].name)))))
     return deny("solo_capitan_o_admin");
   }
   neu.captainKey=old.captainKey||"";
  }
  for(const[k,neu]of newMap)if(!oldMap.has(k)){
   // Crear equipo: el capitán tienes que ser tú (o admin).
   if(!isAdm&&!actorNames.has(normName(neu.captain)))
    return deny("solo_capitan_o_admin");
   neu.captainKey=isAdm&&!actorNames.has(normName(neu.captain))
    ?neu.captainKey||"":actorKey;
  }
 }
 if(name==="tournaments"&&!isAdm){
  const teamsRow=await auth.db.prepare(
   "SELECT data FROM shared_collections WHERE name='teams'").first();
  // Apuntar al equipo solo puede hacerlo su capitán (decisión de
  // Maykzzz, 31 dic 2026).
  const myTeams=new Set(parseJsonArray(teamsRow?.data)
   .filter(t=>isCaptain(t)).map(t=>normName(t.name)));
  const ownEntry=e=>actorNames.has(normName(e?.name))||myTeams.has(normName(e?.name));
  for(const[k,old]of oldMap){
   const neu=newMap.get(k);
   if(!neu)return deny("solo_admin");
   if(sameJson(old,neu))continue;
   const strip=t=>{const{signups,waitlist,...rest}=t||{};return rest};
   if(!sameJson(strip(old),strip(neu)))return deny("solo_admin");
   const bag=list=>{const m=new Map();
    for(const e of list||[])m.set(canonJson(e),(m.get(canonJson(e))||0)+1);return m};
   const before=bag([...(old.signups||[]),...(old.waitlist||[])]);
   const after=bag([...(neu.signups||[]),...(neu.waitlist||[])]);
   for(const[entry,n]of before){
    const gone=n-(after.get(entry)||0);
    if(gone>0&&!ownEntry(JSON.parse(entry)))return deny("solo_admin");
   }
   for(const[entry,n]of after){
    const added=n-(before.get(entry)||0);
    if(added>0&&!ownEntry(JSON.parse(entry)))return deny("solo_admin");
   }
  }
  for(const k of newMap.keys())if(!oldMap.has(k))return deny("solo_admin");
 }
 // Una persona, un equipo (30 dic 2026): se rechaza cualquier guardado
 // que ponga a alguien en más equipos de los que ya ocupaba. Los
 // duplicados antiguos no bloquean guardar ni limpiarlos, pero no
 // pueden crecer ni aparecer nuevos, acepte quien acepte.
 if(name==="teams"){
  const countByName=list=>{const m=new Map();
   for(const t of list)for(const mem of t?.members||[])
    if(mem?.name){const k=normName(mem.name);m.set(k,(m.get(k)||0)+1)}
   return m};
  const before=countByName(oldList),after=countByName(body.data);
  for(const[k,n]of after)if(n>1&&n>(before.get(k)||0))
   return deny("ya_en_un_equipo");
  // Solicitar en varios equipos sí vale; el primero que acepta se lo
  // queda y las demás solicitudes pendientes de esa persona se
  // cancelan solas aquí, en el servidor.
  const inTeam=new Set(after.keys());
  for(const t of body.data)for(const r of t?.requests||[])
   if(r?.status==="pendiente"&&inTeam.has(normName(r.name)))
    r.status="rechazada";
 }
 // Vaciar de golpe una colección con cosas: solo si todo lo borrado
 // lo podía borrar quien lo pide (ya comprobado arriba); si no, fuera.
 if(oldList.length&&!body.data.length&&!isAdm&&name!=="teams")
  return deny("vaciar_no_permitido");
 const data=JSON.stringify(body.data).slice(0,900000);
 const version=curVersion+1;
 // Escritura atómica condicionada a la versión vista.
 const write=cur
  ?await auth.db.prepare(
    "UPDATE shared_collections SET data=?,version=?,updated_at=? WHERE name=? AND version=?")
    .bind(data,version,Date.now(),name,curVersion).run()
  :await auth.db.prepare(
    "INSERT OR IGNORE INTO shared_collections(name,data,version,updated_at) VALUES(?,?,?,?)")
    .bind(name,data,version,Date.now()).run();
 if(!(write?.meta?.changes>0))
  return json({ok:false,error:"version_conflicto",version:curVersion},409);
 // Historial admin: qué se crea y qué se borra (equipos, torneos...).
 try{
  const keyOf=x=>String(x?.id||x?.name||x?.title||"");
  const labelOf=x=>cleanText(x?.name||x?.title||x?.prize||keyOf(x),80);
  const kinds={teams:"equipo",tournaments:"torneo",giveaways:"sorteo",challenges:"reto",notices:"aviso"};
  const actor=publicNameOf(auth.row,auth.user?.displayName||auth.user?.login||"");
  for(const[k,x]of newMap)if(k&&!oldMap.has(k))
   await auth.db.prepare("INSERT INTO history_log(action,kind,name,actor,created_at) VALUES(?,?,?,?,?)")
    .bind("creado",kinds[name]||name,labelOf(x),actor,Date.now()).run();
  for(const[k,x]of oldMap)if(k&&!newMap.has(k))
   await auth.db.prepare("INSERT INTO history_log(action,kind,name,actor,created_at) VALUES(?,?,?,?,?)")
    .bind("eliminado",kinds[name]||name,labelOf(x),actor,Date.now()).run();
  await auth.db.prepare("DELETE FROM history_log WHERE id NOT IN (SELECT id FROM history_log ORDER BY id DESC LIMIT 50)").run();
 }catch(e){}
 return json({ok:true,version});
}
async function friendInfo(env,db,account,online){
 const info=await otherInfo(env,db,account);
 return {...info,online:!!online};
}
async function listFriends(env,request){
 const auth=await requireAccount(env,request); if(auth.error)return auth.error;
 const me=auth.account;
 const {results}=await auth.db.prepare(
  `SELECT * FROM friends WHERE (from_provider=? AND from_id=?) OR (to_provider=? AND to_id=?)`)
  .bind(me.provider,String(me.id),me.provider,String(me.id)).all();
 const friends=[],incoming=[],outgoing=[];
 for(const r of results||[]){
  const iAmFrom=r.from_provider===me.provider&&r.from_id===String(me.id);
  const other=iAmFrom?{provider:r.to_provider,id:r.to_id}:{provider:r.from_provider,id:r.from_id};
  const row=await auth.db.prepare("SELECT last_seen FROM users WHERE provider=? AND provider_id=?")
   .bind(other.provider,String(other.id)).first();
  const info=await friendInfo(env,auth.db,other,row&&Date.now()-row.last_seen<=ONLINE_MS);
  if(r.status==="accepted")friends.push(info);
  else if(iAmFrom)outgoing.push({...info,online:false});
  else incoming.push({...info,online:false});
 }
 return json({ok:true,friends,incoming,outgoing});
}
async function friendAction(env,request){
 const auth=await requireAccount(env,request); if(auth.error)return auth.error;
 let body; try{body=await request.json()}catch{return json({ok:false,error:"json_invalido"},400)}
 const target=await resolveRecipient(env,auth.db,body?.key,body?.name);
 if(!target||target.ambiguous)return json({ok:false,error:"no_registrado"},404);
 const me=auth.account;
 if(target.provider===me.provider&&String(target.id)===String(me.id))return json({ok:false,error:"tu_mismo"},400);
 const action=String(body?.action||"request");
 if(action==="request"){
  const rev=await auth.db.prepare("SELECT status FROM friends WHERE from_provider=? AND from_id=? AND to_provider=? AND to_id=?")
   .bind(target.provider,String(target.id),me.provider,String(me.id)).first();
  if(rev?.status==="pending")
   await auth.db.prepare("UPDATE friends SET status='accepted' WHERE from_provider=? AND from_id=? AND to_provider=? AND to_id=?")
    .bind(target.provider,String(target.id),me.provider,String(me.id)).run();
  else if(!rev)
   await auth.db.prepare("INSERT OR IGNORE INTO friends VALUES(?,?,?,?,?,?)")
    .bind(me.provider,String(me.id),target.provider,String(target.id),"pending",Date.now()).run();
 }else if(action==="accept"){
  await auth.db.prepare("UPDATE friends SET status='accepted' WHERE from_provider=? AND from_id=? AND to_provider=? AND to_id=?")
   .bind(target.provider,String(target.id),me.provider,String(me.id)).run();
 }else if(action==="reject"||action==="remove"){
  await auth.db.prepare(`DELETE FROM friends WHERE
   (from_provider=? AND from_id=? AND to_provider=? AND to_id=?) OR
   (from_provider=? AND from_id=? AND to_provider=? AND to_id=?)`)
   .bind(me.provider,String(me.id),target.provider,String(target.id),
         target.provider,String(target.id),me.provider,String(me.id)).run();
 }else return json({ok:false,error:"accion_no_valida"},400);
 return listFriends(env,request);
}
async function duoLike(env,request){
 const auth=await requireAccount(env,request); if(auth.error)return auth.error;
 let body; try{body=await request.json()}catch{return json({ok:false,error:"json_invalido"},400)}
 const target=await resolveRecipient(env,auth.db,body?.key,body?.name);
 if(!target||target.ambiguous)return json({ok:false,error:"no_registrado"},404);
 const me=auth.account;
 const existed=await auth.db.prepare("SELECT 1 AS x FROM duo_likes WHERE from_provider=? AND from_id=? AND to_provider=? AND to_id=?")
  .bind(me.provider,String(me.id),target.provider,String(target.id)).first();
 await auth.db.prepare("INSERT OR IGNORE INTO duo_likes VALUES(?,?,?,?,?)")
  .bind(me.provider,String(me.id),target.provider,String(target.id),Date.now()).run();
 if(!existed){
  const myName=publicNameOf(auth.row,auth.user?.displayName||"Alguien");
  try{await auth.db.prepare(`INSERT INTO private_messages
    (sender_provider,sender_id,recipient_provider,recipient_id,body,created_at)
    VALUES(?,?,?,?,?,?)`).bind(me.provider,String(me.id),target.provider,String(target.id),
    "💞 "+myName+" ha hecho match contigo en Buscar dúo. Si le das tú también, saldréis como match aceptado.",
    Date.now()).run()}catch(e){}
 }
 const back=await auth.db.prepare("SELECT 1 AS x FROM duo_likes WHERE from_provider=? AND from_id=? AND to_provider=? AND to_id=?")
  .bind(target.provider,String(target.id),me.provider,String(me.id)).first();
 return json({ok:true,match:!!back});
}
async function duoMatches(env,request){
 const auth=await requireAccount(env,request); if(auth.error)return auth.error;
 const me=auth.account;
 const {results}=await auth.db.prepare(
  `SELECT l.to_provider AS p,l.to_id AS id,l.created_at AS at,
    EXISTS(SELECT 1 FROM duo_likes r WHERE r.from_provider=l.to_provider
      AND r.from_id=l.to_id AND r.to_provider=l.from_provider
      AND r.to_id=l.from_id) AS accepted
   FROM duo_likes l WHERE l.from_provider=? AND l.from_id=?
   ORDER BY accepted DESC,l.created_at DESC`)
  .bind(me.provider,String(me.id)).all();
 const matches=[];
 for(const r of results||[]){
  const row=await auth.db.prepare("SELECT * FROM users WHERE provider=? AND provider_id=?").bind(r.p,r.id).first();
  matches.push({key:await memberKey(env,r.p,r.id),name:publicNameOf(row),
   accepted:!!r.accepted,at:r.at||0,
   battletag:r.accepted?(row?.profile_battletag||row?.battletag||""):"",
   discord:r.accepted?(row?.discord||""):""});
 }
 /* Recibidos pendientes: me han hecho match y yo aún no les he dado.
    Sin BattleTag/Discord hasta que yo acepte (like de vuelta). */
 const inc=await auth.db.prepare(
  `SELECT l.from_provider AS p,l.from_id AS id,l.created_at AS at
   FROM duo_likes l WHERE l.to_provider=? AND l.to_id=?
     AND NOT EXISTS(SELECT 1 FROM duo_likes r WHERE r.from_provider=l.to_provider
       AND r.from_id=l.to_id AND r.to_provider=l.from_provider
       AND r.to_id=l.from_id)
   ORDER BY l.created_at DESC`)
  .bind(me.provider,String(me.id)).all();
 const received=[];
 for(const r of inc.results||[]){
  const row=await auth.db.prepare("SELECT * FROM users WHERE provider=? AND provider_id=?").bind(r.p,r.id).first();
  received.push({key:await memberKey(env,r.p,r.id),name:publicNameOf(row),
   accepted:false,received:true,at:r.at||0,battletag:"",discord:""});
 }
 return json({ok:true,matches,received});
}
function cleanTier(t){
 const data={}; for(const L of["S","A","B","C","D"])
  data[L]=Array.isArray(t?.[L])?[...new Set(t[L].filter(x=>typeof x==="string"))].slice(0,55):[];
 return data;
}
function tierHeroCount(t){
 return ["S","A","B","C","D"].reduce((n,L)=>n+(Array.isArray(t?.[L])?t[L].length:0),0);
}
async function getTier(env,request){
 const auth=await requireAccount(env,request); if(auth.error)return auth.error;
 const row=await auth.db.prepare(
  "SELECT data,updated_at FROM tier_lists WHERE provider=? AND provider_id=?")
  .bind(auth.account.provider,String(auth.account.id)).first();
 let tier={S:[],A:[],B:[],C:[],D:[]};
 try{tier=cleanTier(JSON.parse(row?.data||"{}"))}catch{}
 return json({ok:true,tier,updatedAt:row?.updated_at||0});
}
async function putTier(env,request){
 const auth=await requireAccount(env,request); if(auth.error)return auth.error;
 let body; try{body=await request.json()}catch{return json({ok:false,error:"json_invalido"},400)}
 const data=cleanTier(body?.tier);
 const row=await auth.db.prepare(
  "SELECT data,updated_at FROM tier_lists WHERE provider=? AND provider_id=?")
  .bind(auth.account.provider,String(auth.account.id)).first();
 let existing={}; try{existing=cleanTier(JSON.parse(row?.data||"{}"))}catch{}
 /* Una tier vacía nunca machaca una guardada con héroes (navegador
    que borró datos, otro dispositivo): solo el botón de borrar,
    que manda clear:true, puede vaciarla. */
 if(!tierHeroCount(data)&&tierHeroCount(existing)&&body?.clear!==true)
  return json({ok:true,kept:true,tier:existing,updatedAt:row?.updated_at||0});
 /* Vacía sin nada guardado: no crear fila (inflaba el conteo de
    listas de la comunidad). */
 if(!tierHeroCount(data)&&!row)return json({ok:true});
 const at=Math.min(Date.now()+86400e3,
  Math.max(Date.now(),Math.floor(Number(body?.updatedAt)||0)));
 await auth.db.prepare(`INSERT INTO tier_lists VALUES(?,?,?,?)
  ON CONFLICT(provider,provider_id) DO UPDATE SET data=excluded.data,updated_at=excluded.updated_at`)
  .bind(auth.account.provider,String(auth.account.id),JSON.stringify(data),at).run();
 return json({ok:true,updatedAt:at});
}
async function getTierCommunity(env){
 const db=await getDb(env); if(!db)return json({ok:false,error:"db_no_conectada"},503);
 const {results}=await db.prepare("SELECT data FROM tier_lists").all();
 const votes={};let lists=0;
 for(const r of results||[]){let t={};try{t=cleanTier(JSON.parse(r.data||"{}"))}catch{continue}
  if(tierHeroCount(t))lists++;
  for(const L of["S","A","B","C","D"])for(const id of(t[L]||[])){
   votes[id]=votes[id]||{total:0,by:{S:0,A:0,B:0,C:0,D:0}};
   votes[id].by[L]++;votes[id].total++;}}
 return json({ok:true,votes,lists});
}

async function deleteConversation(env,request){
 const auth=await requireAccount(env,request); if(auth.error)return auth.error;
 let body; try{body=await request.json()}catch{return json({ok:false,error:"json_invalido"},400)}
 const other=await resolveRecipient(env,auth.db,body?.key,body?.name);
 if(!other||other.ambiguous)return json({ok:false,error:"no_registrado"},404);
 const me=auth.account;
 await auth.db.prepare(`UPDATE private_messages SET sender_deleted=1
  WHERE sender_provider=? AND sender_id=? AND recipient_provider=? AND recipient_id=?`)
  .bind(me.provider,String(me.id),other.provider,String(other.id)).run();
 await auth.db.prepare(`UPDATE private_messages SET recipient_deleted=1
  WHERE recipient_provider=? AND recipient_id=? AND sender_provider=? AND sender_id=?`)
  .bind(me.provider,String(me.id),other.provider,String(other.id)).run();
 return json({ok:true});
}
async function deleteDuoMatch(env,request){
 const auth=await requireAccount(env,request); if(auth.error)return auth.error;
 let body; try{body=await request.json()}catch{return json({ok:false,error:"json_invalido"},400)}
 const target=await resolveRecipient(env,auth.db,body?.key,body?.name);
 if(!target||target.ambiguous)return json({ok:false,error:"no_registrado"},404);
 const me=auth.account;
 if(body?.direction==="received"){
  /* Cancelar un match recibido: borra solo su like hacia mí. */
  await auth.db.prepare("DELETE FROM duo_likes WHERE from_provider=? AND from_id=? AND to_provider=? AND to_id=?")
   .bind(target.provider,String(target.id),me.provider,String(me.id)).run();
 }else{
  await auth.db.prepare("DELETE FROM duo_likes WHERE from_provider=? AND from_id=? AND to_provider=? AND to_id=?")
   .bind(me.provider,String(me.id),target.provider,String(target.id)).run();
 }
 return json({ok:true});
}
async function adminPanel(env, request) {
  const sessionUser = await readSession(env, request);
  const user = await resolveUser(env, sessionUser);
  if (!user || !isAdmin(env, user))
    return json({ ok: false, error: "solo_admin" }, 403);
  const db = await getDb(env);
  if (!db) return json({ ok: false, error: "db_no_conectada", detalle: dbError }, 503);
  const now = Date.now();
  const { results } = await db.prepare(
    `SELECT u.provider, u.provider_id, u.login, u.display_name, u.profile_name,
            u.battletag, u.avatar, u.created_at, u.last_seen,
            i.provider AS i_provider, i.login AS i_login,
            i.battletag AS i_battletag
     FROM users u
     LEFT JOIN identities i
       ON i.account_provider = u.provider
      AND i.account_provider_id = u.provider_id
     ORDER BY u.last_seen DESC LIMIT 1000`).all();
  const byAccount = new Map();
  for (const r of results || []) {
    const key = r.provider + ":" + r.provider_id;
    if (!byAccount.has(key)) byAccount.set(key, { row: r, identities: [] });
    if (r.i_provider) byAccount.get(key).identities.push(r);
  }
  const users = [...byAccount.values()].slice(0, 500).map(({ row: r, identities }) => {
    const twIdent = identities.find((i) => i.i_provider === "twitch");
    const bnIdent = identities.find((i) => i.i_provider === "battlenet");
    const providers = [...new Set(identities.map((i) => i.i_provider))];
    if (!providers.length) providers.push(r.provider);
    return {
      provider: providers.length > 1 ? providers.join("+") : r.provider,
      providers,
      login: twIdent?.i_login || r.login,
      displayName: r.profile_name || r.display_name,
      battletag: bnIdent?.i_battletag || r.battletag,
      avatar: r.avatar,
      createdAt: r.created_at,
      lastSeen: r.last_seen,
      online: now - r.last_seen <= ONLINE_MS,
      isAdmin: identities.length
        ? identities.some((i) => identityIsAdmin(env, i.i_provider, i.i_login, i.i_battletag))
        : isAdmin(env, { provider: r.provider, login: r.login, battletag: r.battletag }),
    };
  });
  const totalRow = await db.prepare("SELECT COUNT(*) AS n FROM users").first();
  let history = [];
  try {
    await db.prepare("DELETE FROM history_log WHERE id NOT IN (SELECT id FROM history_log ORDER BY id DESC LIMIT 50)").run();
    const h = await db.prepare(
      "SELECT action,kind,name,actor,created_at FROM history_log ORDER BY id DESC LIMIT 50").all();
    history = (h.results || []).map((x) => ({ action: x.action, kind: x.kind,
      name: x.name, actor: x.actor, at: x.created_at }));
  } catch (e) {}
  return json({
    ok: true,
    total: totalRow ? totalRow.n : users.length,
    onlineCount: users.filter((u) => u.online).length,
    users,
    history,
    now,
  });
}

/* Votos de perks (Héroes solo para subs de Twitch desde el
   30 dic 2026): los conteos se pueden leer, pero para votar hace
   falta cuenta con ventajas de sub verificadas (incluida la
   semana de gracia) o ser administrador; un voto por cuenta
   canónica y nivel. */
async function perkVotes(env, request) {
  const sessionUser = await readSession(env, request);
  const user = await resolveUser(env, sessionUser);
  if (request.method === "POST" && !user)
    return json({ ok: false, error: "sin_sesion" }, 401);
  const db = await getDb(env);
  if (!db) return json({ ok: false, error: "db_no_conectada" }, 503);
  const voter = user ? (user.account || user) : null;
  if (request.method === "POST") {
    const admin = isAdmin(env, user);
    const subRow = await db.prepare(
      "SELECT sub_tier, sub_since, sub_last_seen, sub_checked_at FROM users WHERE provider=? AND provider_id=?")
      .bind(voter.provider, String(voter.id)).first();
    if (!subStateFromRow(subRow, admin).privileges)
      return json({ ok: false, error: "no_sub",
        message: "Héroes es solo para suscriptores de Twitch de Maykzzz." }, 403);
    const body = await request.json().catch(() => ({}));
    const hero = String(body.hero || "");
    const level = String(body.level || "");
    const choice = Number(body.choice);
    if (!/^[a-z0-9-]{2,30}$/.test(hero) || !["minor", "major"].includes(level) || ![0, 1].includes(choice))
      return json({ ok: false, error: "voto_no_valido" }, 400);
    await db.prepare(
      `INSERT INTO perk_votes (provider, provider_id, hero, level, choice, updated_at)
       VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(provider, provider_id, hero, level)
       DO UPDATE SET choice = excluded.choice, updated_at = excluded.updated_at`)
      .bind(voter.provider, String(voter.id), hero, level, choice, Date.now()).run();
  }
  const { results } = await db.prepare(
    "SELECT hero, level, choice, COUNT(*) AS n FROM perk_votes GROUP BY hero, level, choice").all();
  const counts = {};
  for (const r of results || []) {
    const k = r.hero + "|" + r.level;
    counts[k] = counts[k] || [0, 0];
    counts[k][r.choice] = r.n;
  }
  const mineRows = voter ? await db.prepare(
    "SELECT hero, level, choice FROM perk_votes WHERE provider = ? AND provider_id = ?")
    .bind(voter.provider, String(voter.id)).all() : { results: [] };
  const mine = {};
  for (const r of mineRows.results || []) mine[r.hero + "|" + r.level] = r.choice;
  return json({ ok: true, counts, mine });
}

async function startAuth(env, request, provider, mode = "login") {
  const missing = missingVars(env, provider);
  if (missing.length) return configPage(provider, missing);
  const origin = new URL(request.url).origin;
  const cookies = [];
  if (mode === "link") {
    const sessionUser = await readSession(env, request);
    if (!sessionUser) return redirect(origin + "/?link_error=sin_sesion");
    const resolved = await resolveUser(env, sessionUser);
    if (resolved.linked?.[provider] &&
        String(resolved.linked[provider].id) !== "")
      return redirect(origin + "/?link_error=ya_vinculada");
    cookies.push(setCookie(LINK_COOKIE,
      await signLink(env, resolved.account, provider), 600));
  } else {
    cookies.push(setCookie(LINK_COOKIE, "", 0));
  }
  const p = PROVIDERS[provider];
  const state = b64url(crypto.getRandomValues(new Uint8Array(24)));
  const url = new URL(p.authorize);
  url.searchParams.set("client_id", env[p.idVar]);
  url.searchParams.set("redirect_uri", `${origin}/auth/${provider}/callback`);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", p.scope);
  url.searchParams.set("state", state);
  cookies.push(setCookie(STATE_COOKIE, provider + ":" + state, 600));
  return redirect(url.toString(), cookies);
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
  const twitchToken = user._accessToken || ""; delete user._accessToken;
  let subResult = null;
  if (provider === "twitch" && twitchToken) {
    try { subResult = await checkTwitchSubscription(env, twitchToken, user.id); } catch { subResult = null; }
  }
  const link = await readLink(env, request);
  if (link) {
    // Vincular a la cuenta de la sesión actual, sin cambiar de sesión.
    if (link.target !== provider)
      return errorPage("La vinculación no coincide con el proveedor. Vuelve a intentarlo desde Mi perfil.");
    const sessionUser = await readSession(env, request);
    if (!sessionUser)
      return redirect(origin + "/?link_error=sin_sesion",
        [setCookie(LINK_COOKIE, "", 0), setCookie(STATE_COOKIE, "", 0)]);
    const resolved = await resolveUser(env, sessionUser);
    if (resolved.account.provider !== link.account.provider ||
        String(resolved.account.id) !== String(link.account.id))
      return errorPage("La sesión ha cambiado durante la vinculación. Vuelve a intentarlo desde Mi perfil.");
    let result;
    try { result = await linkIdentity(env, resolved.account, user); }
    catch { result = { error: "db_no_conectada" }; }
    if (result.ok) { try { await applySubCheck(env, resolved.account, subResult); } catch {} }
    if (!result.ok)
      return redirect(origin + "/?link_error=" + encodeURIComponent(result.error || "error"),
        [setCookie(LINK_COOKIE, "", 0), setCookie(STATE_COOKIE, "", 0)]);
    return redirect(origin + "/?linked=" + provider, [
      setCookie(LINK_COOKIE, "", 0),
      setCookie(STATE_COOKIE, "", 0),
    ]);
  }
  try { const acc = await registerUser(env, user); await applySubCheck(env, acc, subResult); } catch { /* D1 aún sin conectar */ }
  const session = await signSession(env, user);
  return redirect(origin + "/?login=ok", [
    setCookie(SESSION_COOKIE, session, SESSION_DAYS * 86400),
    setCookie(STATE_COOKIE, "", 0),
    setCookie(LINK_COOKIE, "", 0),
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
    _accessToken: access_token,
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


/* Registro semanal de la clasificación (30 dic 2026): Maykzzz
   reinicia la semana cuando él diga; los 10 primeros quedan en
   el registro con 10..1 puntos que se suman entre semanas, y la
   clasificación vuelve a 0 para todos. La época (lbEpoch) impide
   que un cliente viejo resucite los puntos anteriores. */
async function lbRegistry(db) {
  try {
    const row = await db.prepare(
      "SELECT data FROM shared_collections WHERE name='lb_registry'").first();
    const d = row ? JSON.parse(row.data) : null;
    if (d && Array.isArray(d.weeks)) return { epoch: Number(d.epoch) || 0, weeks: d.weeks };
  } catch { /* sin registro aún */ }
  return { epoch: 0, weeks: [] };
}
async function lbEpochNow(db) { return (await lbRegistry(db)).epoch; }
async function lbRegistryGet(env) {
  const db = await getDb(env);
  if (!db) return json({ ok: false, error: "db_no_conectada" }, 503);
  const reg = await lbRegistry(db);
  return json({ ok: true, epoch: reg.epoch, weeks: reg.weeks });
}
async function lbReset(env, request) {
  const auth = await requireAccount(env, request);
  if (auth.error) return auth.error;
  if (!isAdmin(env, auth.user)) return json({ ok: false, error: "no_admin" }, 403);
  const db = auth.db, now = Date.now();
  const reg = await lbRegistry(db);
  const { results } = await db.prepare(
    `SELECT profile_name, game_points FROM users
     WHERE game_points > 0 ORDER BY game_points DESC LIMIT 10`).all();
  const top = (results || []).map((r, i) => ({
    name: cleanText(r.profile_name, 60) || "Jugador",
    points: cleanCount(r.game_points), award: 10 - i }));
  const week = { n: reg.weeks.length + 1, at: now, top };
  const next = { epoch: now, weeks: [...reg.weeks, week] };
  await db.prepare(
    `INSERT INTO shared_collections(name,data,version,updated_at)
     VALUES('lb_registry',?,1,?)
     ON CONFLICT(name) DO UPDATE SET data=excluded.data,
       version=shared_collections.version+1, updated_at=excluded.updated_at`)
    .bind(JSON.stringify(next), now).run();
  await db.prepare("UPDATE users SET game_points = 0").run();
  const { results: states } = await db.prepare(
    "SELECT provider, provider_id, data FROM personal_states").all();
  for (const row of states || []) {
    try {
      const st = JSON.parse(row.data);
      if (st && st.game) {
        st.game.points = 0; st.game.lbEpoch = now;
        await db.prepare(
          `UPDATE personal_states SET data = ?, revision = revision + 1,
             updated_at = ? WHERE provider = ? AND provider_id = ?`)
          .bind(JSON.stringify(st), now, row.provider, row.provider_id).run();
      }
    } catch { /* estado ilegible: se deja como está */ }
  }
  return json({ ok: true, epoch: now, week: week.n, top });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/$/, "") || "/";
    if (path === "/auth/twitch") return startAuth(env, request, "twitch");
    if (path === "/auth/battlenet") return startAuth(env, request, "battlenet");
    if (path === "/auth/link/twitch") return startAuth(env, request, "twitch", "link");
    if (path === "/auth/link/battlenet") return startAuth(env, request, "battlenet", "link");
    if (path === "/auth/twitch/callback") return callback(env, request, "twitch");
    if (path === "/auth/battlenet/callback") return callback(env, request, "battlenet");
    if (path === "/auth/me") {
      const sessionUser = await readSession(env, request);
      if (sessionUser && ctx) ctx.waitUntil(registerUser(env, sessionUser).catch(() => {}));
      const user = sessionUser ? await resolveUser(env, sessionUser) : null;
      const admin = isAdmin(env, user);
      if (user) user.isAdmin = admin;
      let sub = { active: false, tier: "", months: 0, graceUntil: 0, inGrace: false, privileges: admin, checkedAt: 0 };
      if (user) {
        try {
          const db = await getDb(env);
          const row = db ? await db.prepare("SELECT sub_tier, sub_since, sub_last_seen, sub_checked_at FROM users WHERE provider=? AND provider_id=?")
            .bind(user.account.provider, String(user.account.id)).first() : null;
          sub = subStateFromRow(row, admin);
        } catch {}
        user.sub = sub;
      }
      return Response.json({ user, isAdmin: admin, sub, configured: configured(env) },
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
    if (path === "/api/personal-state" && request.method === "GET") return getPersonalState(env, request);
    if (path === "/api/personal-state" && request.method === "POST") return putPersonalState(env, request);
    if (path === "/api/challenge/check" && request.method === "POST") return checkChallenge(env, request);
    if (path === "/api/members" && request.method === "GET") return members(env, request);
    if (path === "/api/messages" && request.method === "GET") return listConversations(env, request);
    if (path === "/api/messages" && request.method === "POST") return sendPrivateMessage(env, request);
    if (path === "/api/messages/thread" && request.method === "GET") return getThread(env, request);
    if (path === "/api/messages/unread" && request.method === "GET") return unreadCount(env, request);
    if (path.startsWith("/api/messages/") && request.method === "DELETE")
      return deletePrivateMessage(env, request, Number(path.split("/").pop()) || 0);
    if (path === "/api/chat" && request.method === "GET") return listChat(env, request);
    if (path === "/api/chat" && request.method === "POST") return sendChatMessage(env, request);
    if (path.startsWith("/api/chat/") && request.method === "DELETE")
      return deleteChatMessage(env, request, Number(path.split("/").pop()) || 0);
    if (path === "/api/shared" && request.method === "GET") return getShared(env);
    if (path === "/api/shared" && request.method === "POST") return putShared(env, request);
    if (path === "/api/friends" && request.method === "GET") return listFriends(env, request);
    if (path === "/api/friends" && request.method === "POST") return friendAction(env, request);
    if (path === "/api/duo/like" && request.method === "POST") return duoLike(env, request);
    if (path === "/api/duo/matches" && request.method === "GET") return duoMatches(env, request);
    if (path === "/api/duo/matches" && request.method === "DELETE") return deleteDuoMatch(env, request);
    if (path === "/api/messages/conversation" && request.method === "DELETE") return deleteConversation(env, request);
    if (path === "/api/tier" && request.method === "GET") return getTier(env, request);
    if (path === "/api/tier" && request.method === "POST") return putTier(env, request);
    if (path === "/api/tier/community" && request.method === "GET") return getTierCommunity(env);
    if (path === "/api/leaderboard/registry" && request.method === "GET") return lbRegistryGet(env);
    if (path === "/api/leaderboard/reset" && request.method === "POST") return lbReset(env, request);
    if (path === "/api/admin/panel") return adminPanel(env, request);
    if (path === "/api/sub/pack" && (request.method === "GET" || request.method === "POST")) return subPack(env, request);
    if (path === "/api/perks/votes" && request.method === "GET") return perkVotes(env, request);
    if (path === "/api/perks/vote" && request.method === "POST") return perkVotes(env, request);
    if (path.startsWith("/api/")) return json({ ok: false, error: "no_encontrado" }, 404);
    if (path.startsWith("/auth/")) return errorPage("Ruta de inicio de sesión no encontrada.");
    if (env.ASSETS) return env.ASSETS.fetch(request);
    return new Response("Not found", { status: 404 });
  },
};
