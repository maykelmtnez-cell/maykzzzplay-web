/* MaykzzzPlay · Cloudflare Workers (_worker.js): login OAuth Twitch /
   Battle.net + assets estáticos (binding ASSETS en wrangler.jsonc).
   Secretos SOLO por variables del Worker (Settings → Variables
   and secrets):
   TWITCH_CLIENT_ID, TWITCH_CLIENT_SECRET, BATTLENET_CLIENT_ID,
   BATTLENET_CLIENT_SECRET, SESSION_SECRET. Nunca en este código.
   Administrador SOLO por lista blanca en variables secretas:
   ADMIN_TWITCH_LOGINS (logins de Twitch separados por comas) y
   ADMIN_BATTLETAGS (BattleTags separados por comas). Nadie puede
   darse admin desde la web ni desde el navegador. */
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
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/$/, "") || "/";
    if (path === "/auth/twitch") return startAuth(env, request, "twitch");
    if (path === "/auth/battlenet") return startAuth(env, request, "battlenet");
    if (path === "/auth/twitch/callback") return callback(env, request, "twitch");
    if (path === "/auth/battlenet/callback") return callback(env, request, "battlenet");
    if (path === "/auth/me") {
      const sessionUser = await readSession(env, request);
      const admin = isAdmin(env, sessionUser);
      const user = sessionUser ? { ...sessionUser, isAdmin: admin } : null;
      return Response.json({ user, isAdmin: admin, configured: configured(env) },
        { headers: { "cache-control": "no-store" } });
    }
    if (path === "/auth/logout") {
      const clear = setCookie(SESSION_COOKIE, "", 0);
      if (request.method === "POST")
        return Response.json({ ok: true }, { headers: { "set-cookie": clear } });
      return redirect(url.origin + "/", [clear]);
    }
    if (path.startsWith("/auth/")) return errorPage("Ruta de inicio de sesión no encontrada.");
    if (env.ASSETS) return env.ASSETS.fetch(request);
    return new Response("Not found", { status: 404 });
  },
};
