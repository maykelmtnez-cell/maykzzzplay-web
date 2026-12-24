"use strict";
/* MaykzzzPlay · web pública de la comunidad.
   Réplica del prototipo «Equipos de Overwatch» de Muse.
   Cuentas Twitch/Battle.net, Miembros, Panel, mensajes privados y
   chat general ya son reales en D1; el resto (equipos, torneos,
   tier list, juego, cartas) sigue en el navegador de cada uno. */
const HEROES=[
["ana","Ana","Support","Nanoestimulante"],["anran","Anran","DPS",""],["ashe","Ashe","DPS","B.O.B."],
["baptiste","Baptiste","Support","Matriz de amplificación"],["bastion","Bastion","DPS","Configuración: Artillería"],
["brigitte","Brigitte","Support","Reagrupación"],["cassidy","Cassidy","DPS","Deadeye"],
["d-mon","D.Mon","Tanque",""],["d-va","D.Va","Tanque","Autodestrucción"],
["doctrine","Doctrine","Support",""],["domina","Domina","Tanque",""],
["doomfist","Doomfist","Tanque","Impacto meteoro"],["echo","Echo","DPS","Duplicar"],
["emre","Emre","DPS",""],["freja","Freja","DPS",""],
["genji","Genji","DPS","Hoja del dragón"],["hanzo","Hanzo","DPS","Ataque del dragón"],
["hazard","Hazard","Tanque","Caída en picado"],["hudson","Hudson","DPS",""],
["illari","Illari","Support","Sol cautivo"],["jetpack-cat","Jetpack Cat","Support",""],
["junker-queen","Junker Queen","Tanque","Desenfreno"],["junkrat","Junkrat","DPS","Rueda explosiva"],
["juno","Juno","Support","Rayo orbital"],["kiriko","Kiriko","Support","Kitsune Rush"],
["lifeweaver","Lifeweaver","Support","Árbol de la Vida"],["lucio","Lúcio","Support","Barrera de sonido"],
["mauga","Mauga","Tanque","Jaula"],["mei","Mei","DPS","Ventisca"],
["mercy","Mercy","Support","Valquiria"],["mizuki","Mizuki","Support",""],
["moira","Moira","Support","Coalescencia"],["orisa","Orisa","Tanque","Terra Surge"],
["pharah","Pharah","DPS","Bombardeo"],["ramattra","Ramattra","Tanque","Aniquilación"],
["reaper","Reaper","DPS","Espiral de muerte"],["reinhardt","Reinhardt","Tanque","Seísmo"],
["roadhog","Roadhog","Tanque","Toda la carne en el asador"],["shion","Shion","DPS",""],
["sierra","Sierra","DPS",""],["sigma","Sigma","Tanque","Flujo gravitacional"],
["sojourn","Sojourn","DPS","Overclock"],["soldado-76","Soldado: 76","DPS","Visor táctico"],
["sombra","Sombra","Support","EMP"],["symmetra","Symmetra","DPS","Barrera de fotones"],
["torbjorn","Torbjörn","DPS","Núcleo de magma"],["tracer","Tracer","DPS","Bomba de pulsos"],
["vendetta","Vendetta","DPS",""],["venture","Venture","DPS","Sacudida tectónica"],
["widowmaker","Widowmaker","DPS","Infravisión"],["winston","Winston","Tanque","Furia primigenia"],
["wrecking-ball","Wrecking Ball","Tanque","Campo de minas"],["wuyang","Wuyang","Support",""],
["zarya","Zarya","Tanque","Bomba de gravitones"],["zenyatta","Zenyatta","Support","Trascendencia"]
].map(([id,name,role,ulti])=>({id,name,role,ulti}));
const heroById=id=>HEROES.find(h=>h.id===id);
const HERO_DATA={"d-mon":{"c":["pharah","echo","juno"],"p":[["Beast Within","MEKA Mobility"],["Overstrike","Focused Fusion"]]},"d-va":{"c":["mei","symmetra","zarya"],"p":[["Bunny Power","Extended Boosters"],["Shield System","Precision Fusion"]]},"domina":{"c":["reaper","vendetta","mei","sombra","winston","moira"],"p":[["Efficient Design","Extended Power"],["Disruptive Detonation","Corporate Retreat"]]},"doomfist":{"c":["echo","pharah","mei"],"p":[["One-Two","Survival of the Fittest"],["Aftershock","Power Matrix"]]},"hazard":{"c":["d-va","ana","orisa","sombra"],"p":[["Reconstitution","Anarchic Zeal"],["Deep Leap","Explosive Impalements"]]},"junker-queen":{"c":["orisa","bastion","mei","kiriko"],"p":[["Rampant Charge","Battle Shout"],["Willy-Willy","Savage Satiation"]]},"mauga":{"c":["sigma","kiriko","d-va","sojourn","sombra"],"p":[["Kinetic Bandolier","Pyromaniac"],["Firewalker","Combat Fuel"]]},"orisa":{"c":["bastion","d-va","winston","lifeweaver","zarya","sombra","zenyatta"],"p":[["Defense Protocol","Mobile Fortification"],["Heavy Javelin","Protective Barrier"]]},"ramattra":{"c":["hudson","zenyatta","orisa","hazard"],"p":[["Relentless Form","Prolonged Barrier"],["Void Surge","Nanite Repair"]]},"reinhardt":{"c":["ramattra","sombra","pharah","junkrat"],"p":[["Crusader's Fire","Crusader's Resolve"],["Shield Slam","Ignited Fury"]]},"roadhog":{"c":["ashe","sojourn","orisa"],"p":[["Scrap Hook","Here, Piggy Piggy"],["Hogdrogen Exposure","Toxic Exhaust"]]},"sigma":{"c":["zarya","ramattra","sombra","bastion","symmetra"],"p":[["Kinetic Cycle","Hyper Regeneration"],["Hyper Strike","Levitation"]]},"winston":{"c":["bastion","d-va"],"p":[["Electric Charge","Heavy Landing"],["Chain Lightning","Revitalizing Barrier"]]},"wrecking-ball":{"c":["sombra","cassidy","tracer","roadhog","brigitte"],"p":[["Pack Rat","Multi-Ball"],["Hang Time","Steamroller"]]},"zarya":{"c":["reinhardt","soldado-76","cassidy","ashe","lifeweaver"],"p":[["Jump-Ups","Spotter"],["Extra Oomph","Energy Lance"]]},"anran":{"c":["cassidy","kiriko","reaper"],"p":[["Smoulder","Heat Shield"],["Short Fuse","Hungering Blaze"]]},"ashe":{"c":["genji","winston","doomfist","widowmaker","kiriko"],"p":[["Remote Detonator","Double-Barreled"],["Viper's Sting","Airburst"]]},"bastion":{"c":["genji","sigma","ana"],"p":[["Smart Bomb","Configuration Reload"],["Lindholm Explosives","Self-Repair"]]},"cassidy":{"c":["widowmaker","tracer","mei"],"p":[["Bang Bang","Giddy Up"],["Rollin' Round-Up","Silver Bullet"]]},"echo":{"c":["cassidy","ashe","soldado-76"],"p":[["Aerial Munitions","Partial Scan"],["Full Salvo","Focused Rush"]]},"emre":{"c":["d-va","sombra"],"p":[["Suppressive Security","Enhanced Agility"],["Heat Sink","Cyber Adhesion"]]},"freja":{"c":["cassidy","soldado-76","d-va"],"p":[["Relentless Barrage","Momentum Boost"],["Aerial Recovery","Rising Winds"]]},"genji":{"c":["moira","symmetra","winston","zarya"],"p":[["Swift Cuts","Dragon's Thirst"],["Blade Twisting","Meditation"]]},"hanzo":{"c":["winston","d-va","echo","genji"],"p":[["Sonic Disruption","Dragon Fury"],["Frost Arrow","Scatter Arrows"]]},"hudson":{"c":["mizuki","brigitte","cassidy"],"p":[["Storm Protection","Wiretap"],["Static Recharge","Knockout"]]},"junkrat":{"c":["pharah","echo"],"p":[["Nitro Boost","Bomb Voyage"],["Mine Recycling","Frag Cannon"]]},"mei":{"c":["orisa","kiriko","pharah"],"p":[["Skating Rink","Glacial Propulsion"],["Deep Freeze","Cryo-Storm"]]},"pharah":{"c":["cassidy","widowmaker","soldado-76","symmetra"],"p":[["Concussive Force","Helix Shields"],["Fuel Stores","Rocket Salvo"]]},"reaper":{"c":["d-va","pharah","echo"],"p":[["Soul Reaving","Lingering Wraith"],["Shadow Blink","Trigger Finger"]]},"shion":{"c":["junkrat","sombra","ana"],"p":[["Survival Instinct","X Machina"],["Refuel","Faces of Death"]]},"sierra":{"c":["cassidy","soldado-76","freja"],"p":[["Full Flight","Tight Grip"],["Medi-Drone","Locked In"]]},"sojourn":{"c":["d-va","widowmaker","winston","tracer"],"p":[["Overcharged","Deceleration Field"],["Friction Generators","Dual Thrusters"]]},"soldado-76":{"c":["d-va","winston","widowmaker","ashe","lucio"],"p":[["Helix Propulsion","Tactical Salvo"],["Full Stride","Stim Pack"]]},"symmetra":{"c":["winston","zarya","pharah"],"p":[["Sentry Capacity","Perfect Alignment"],["Hovering Barrier","Shield Battery"]]},"torbjorn":{"c":["winston","ramattra","widowmaker","sombra","junkrat"],"p":[["Hammer Time","Pre-Heated"],["Anchor Bolts","Overloaded Turret"]]},"tracer":{"c":["torbjorn","moira","symmetra"],"p":[["Temporal Regen","Kinetic Reload"],["Blink Packs","Quantum Entanglement"]]},"vendetta":{"c":["cassidy","sigma"],"p":[["Extra Edge","Raging Storm"],["Siphoning Strike","Relentless"]]},"venture":{"c":["mei","sombra","pharah","echo"],"p":[["Deep Burrow","Excavation Exhilaration"],["SMART Extender","Covered In Dirt"]]},"widowmaker":{"c":["winston","d-va","wrecking-ball","genji","sombra","lucio"],"p":[["Scoped Efficiency","Sniper's Instinct"],["Seeker Mine","Widow's Bite"]]},"ana":{"c":["winston","kiriko","widowmaker"],"p":[["Local Anesthetic","Speed Serum"],["Biotic Bounce","Headhunter"]]},"baptiste":{"c":["sombra","reaper","venture"],"p":[["Expanded Field","Assault Burst"],["Automated Healing","Rocket Boots"]]},"brigitte":{"c":["ramattra","junkrat","baptiste"],"p":[["Combat Medic","Morale Boost"],["Inspiring Strike","Whiplash"]]},"doctrine":{"c":["sombra","kiriko"],"p":[["Saving Grace","Sanguine Siphon"],["Transfusion","Cost of Life"]]},"illari":{"c":["d-va","genji","sombra","kiriko"],"p":[["Rapid Construction","Summer Solstice"],["Solar Flare","Sunburn"]]},"jetpack-cat":{"c":["soldado-76","cassidy","ashe","sombra"],"p":[["Ulterior Motive","Transport Shielding"],["Purrfect Form","Claws Out"]]},"juno":{"c":["sombra","ashe","orisa"],"p":[["Familiar Vitals","Locked On"],["Lift Off","Faster Blaster"]]},"kiriko":{"c":["winston","pharah","echo"],"p":[["Urgent Care","Fortune Teller"],["Ready Step","Foxtrot"]]},"lifeweaver":{"c":["sombra","d-va","pharah"],"p":[["Petal Protection","Dashing Escape"],["Sow the Seed","Superbloom"]]},"lucio":{"c":["ramattra","sombra","moira"],"p":[["Soundwave Rider","Beat Drop"],["Noise Violation","Accelerando"]]},"mercy":{"c":["sombra","soldado-76","cassidy","widowmaker"],"p":[["Angelic Resurrection","Winged Reach"],["Chain Boost","Double Dose"]]},"mizuki":{"c":["pharah","echo"],"p":[["Wellspring","Exposed Soul"],["Resonant Return","Quickstep"]]},"moira":{"c":["d-va","brigitte","reaper"],"p":[["Destruction's Divide","Ethical Nourishment"],["Reversal","Phantom Step"]]},"sombra":{"c":["hanzo","moira","zenyatta"],"p":[["Life Hack","CTRL ALT ESC"],["Data Packet","Cybersecurity"]]},"wuyang":{"c":["d-va","winston"],"p":[["Overflow","Balance"],["Ebb and Flow","Falling Rain"]]},"zenyatta":{"c":["sombra","tracer","junker-queen","zarya"],"p":[["Discordant Repair","Ascendance"],["Focused Destruction","Dual Harmony"]]}};
const HERO_REASONS={"hudson|brigitte":"Shield Bash atraviesa el paraguas de Hudson.","hudson|doomfist":"Rocket Punch atraviesa el paraguas de Hudson.","hudson|sombra":"EMP cancela el paraguas de Hudson.","d-va|zarya":"El rayo de Zarya no lo absorbe la Matriz de Defensa.","d-va|symmetra":"El rayo de Symmetra no lo absorbe la Matriz de Defensa.","d-va|moira":"El rayo de Moira no lo absorbe la Matriz de Defensa.","d-va|winston":"El rayo de Winston no lo absorbe la Matriz de Defensa.","pharah|cassidy":"Hitscan: presiona a Pharah en el aire.","echo|cassidy":"Hitscan: presiona a Echo en el aire.","pharah|soldado-76":"Hitscan: presiona a Pharah en el aire.","echo|soldado-76":"Hitscan: presiona a Echo en el aire.","ana|kiriko":"Suzu limpia la granada biótica de Ana.","ashe|kiriko":"Suzu limpia la dinamita de Ashe."};
const HERO_REVIEW=new Set(["wrecking-ball","reinhardt","hazard","echo","doctrine"]);

const RANKS=["Sin rango","Bronce","Plata","Oro","Platino","Diamante","Esmeralda","Maestro","Gran Maestro","Campeón","Top 500"];
const RANKIMG={"Bronce":"bronce","Plata":"plata","Oro":"oro","Platino":"platino","Diamante":"diamante","Esmeralda":"esmeralda","Maestro":"maestro","Gran Maestro":"gran-maestro","Campeón":"campeon","Top 500":"top-500"};
const SERVERS=["Europa","América","Asia"];
const SERVER_COLOR={"Europa":"#3fa9f5","América":"#ff5c8a","Asia":"#ffd23f"};
const normServer=s=>["Latinoamérica","Norteamérica"].includes(s)?"América":(SERVERS.includes(s)?s:(s||""));
const MAPS=["King's Row","Ruta 66","Dorado","Hollywood","Eichenwalde","Midtown","Blizzard World","Ilios","Lijiang Tower","Oasis","Colosseo","New Queen Street"];
const TABS=[
["inicio","🏠","#ffd23f","Inicio"],["equipos","🛡️","#3fa9f5","Equipos"],["torneos","🏆","#ffb020","Torneos"],
["tabla","⚔️","#ff5a5a","Tabla"],["tier","📋","#ff7ab6","Tier List"],["juego","🎮","#2fd6a3","Juego"],
["sorteos","🎁","#b98cff","Sorteos"],["avisos","🔔","#ffd23d","Avisos"],["duo","💞","#ff5c8a","Buscar dúo"],
["miembros","👥","#2fd6a3","Miembros"],["info","ℹ️","#4dd0e1","Info"]];
const SOC_IG='<svg class="soc-ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="none" stroke="#fff" stroke-width="2.2"/><circle cx="12" cy="12" r="4.4" fill="none" stroke="#fff" stroke-width="2.2"/><circle cx="17.4" cy="6.6" r="1.5" fill="#fff"/></svg>';
const SOC_TW='<svg class="soc-ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M4.3 2 2 6.6v13.2h5.4V22h3l2.2-2.2h4.1L22 14.5V2H4.3zm15.9 11.4-3 3h-5.1l-2.3 2.3v-2.3H4.6V3.8h15.6v9.6zM16.9 7.4h-2v5h2v-5zm-5.2 0h-2v5h2v-5z"/></svg>';
const SOC_YT='<svg class="soc-ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 23.5 12 31 31 0 0 0 23 7.2zM9.8 15.5v-7l6 3.5-6 3.5z"/></svg>';
const SOC_DC='<svg class="soc-ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M20.3 4.4A19.8 19.8 0 0 0 15.4 3l-.2.4a18 18 0 0 1 4.3 2.2 15.6 15.6 0 0 0-13.9 0A18 18 0 0 1 9.9 3.4L9.7 3a19.8 19.8 0 0 0-4.9 1.5C1.7 9.2.9 13.7 1.2 18.1A19.9 19.9 0 0 0 7.2 21l.5-.7a12.9 12.9 0 0 1-2-1l.5-.4a14.2 14.2 0 0 0 12.3 0l.5.4c-.6.4-1.3.7-2 1l.5.7a19.9 19.9 0 0 0 6-2.9c.4-5.1-.8-9.5-3.2-13.7zM8 15.3c-1.2 0-2.1-1.1-2.1-2.4S6.8 10.5 8 10.5s2.2 1.1 2.1 2.4c0 1.3-.9 2.4-2.1 2.4zm8.1 0c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.2 1.1 2.1 2.4c0 1.3-.9 2.4-2.1 2.4z"/></svg>';
const SOCIALS=`
<a class="soc-ig" href="https://www.instagram.com/maykzzzplay" target="_blank" rel="noopener">${SOC_IG} @MAYKZZZPLAY</a>
<a class="soc-tw" href="https://www.twitch.tv/maykzzzplay" target="_blank" rel="noopener">${SOC_TW} MAYKZZZPLAY</a>
<a class="soc-yt" href="https://www.youtube.com/@MaykzzzPlay" target="_blank" rel="noopener">${SOC_YT} MAYKZZZPLAY</a>
<a class="soc-dc" href="https://discord.gg/5c9yYcn3Sb" target="_blank" rel="noopener">${SOC_DC} DISCORD</a>`;
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>\"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid=()=>Math.random().toString(36).slice(2,9);
/* Sonidos sutiles generados (sin archivos): sobre, abrir, girar, match/no */
let _audioCtx=null;
function playSound(kind){
 try{
  _audioCtx=_audioCtx||new (window.AudioContext||window.webkitAudioContext)();
  if(_audioCtx.state==="suspended")_audioCtx.resume();
  const t=_audioCtx.currentTime,notes={
   pack:[[880,0,.12],[1318,.09,.18]],
   open:[[523,0,.09],[784,.07,.12]],
   flip:[[659,0,.07]],
   match:[[784,0,.1],[1046,.08,.16]],
   no:[[330,0,.1],[262,.07,.12]]}[kind]||[];
  for(const[f,off,dur]of notes){
   const o=_audioCtx.createOscillator(),g=_audioCtx.createGain();
   o.type="sine";o.frequency.value=f;
   g.gain.setValueAtTime(0.0001,t+off);
   g.gain.exponentialRampToValueAtTime(0.045,t+off+0.015);
   g.gain.exponentialRampToValueAtTime(0.0001,t+off+dur);
   o.connect(g).connect(_audioCtx.destination);o.start(t+off);o.stop(t+off+dur+0.02);
  }
 }catch(e){}
}

/* Admin SOLO si el servidor (/auth/me) lo confirma con la lista blanca
   ADMIN_TWITCH_LOGINS / ADMIN_BATTLETAGS. Nunca por nombre de perfil
   ni por localStorage: llamarse "Maykzzz" no da ningún permiso. */
function isAdmin(){return AUTH.isAdmin===true||AUTH.user?.isAdmin===true}
const isCreator=()=>isAdmin();
function adminOnly(){
 if(isAdmin())return true;
 modal(`<h2>🔒 Solo el administrador puede hacer esto</h2>
 <p class="mut">Crear, editar o borrar torneos y sorteos, regalar sobres, crear retos semanales y moderar el chat es solo para el administrador de MaykzzzPlay.</p>
 <p class="mut">${AUTH.user?"Tu cuenta no tiene acceso de administrador.":"Inicia sesión con la cuenta de administrador si eres Maykzzz."}</p>
 <div class="row">${AUTH.user?"":'<button class="btn" onclick="openLogin()">Iniciar sesión</button>'}
 <button class="btn ghost" onclick="closeModal()">Entendido</button></div>`);
 return false;
}
function madridDay(offset=0){const d=new Date(Date.now()+offset*864e5);return new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Madrid",year:"numeric",month:"2-digit",day:"2-digit"}).format(d)}
function daySeed(day){let h=0;for(const c of day)h=(h*31+c.charCodeAt(0))>>>0;return h}
function seeded(day,n){let x=daySeed(day)||1;return()=>{x=(x*1103515245+12345)%2147483648;return Math.floor(x/2147483648*n)}}
function countdown(to){let ms=Math.max(0,to-Date.now());const d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),m=Math.floor(ms%36e5/6e4),s=Math.floor(ms%6e4/1e3);
 return (d?d+"d ":"")+String(h).padStart(2,"0")+":"+String(m).padStart(2,"0")+":"+String(s).padStart(2,"0")}
function hms(to){let ms=Math.max(0,to-Date.now());const h=Math.floor(ms/36e5),m=Math.floor(ms%36e5/6e4),s=Math.floor(ms%6e4/1e3);
 return h+":"+String(m).padStart(2,"0")+":"+String(s).padStart(2,"0")}
function nextMidnightMadrid(){const p=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Madrid",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(new Date()).split(":").map(Number);
 return Date.now()+((24-p[0])*3600-p[1]*60-p[2])*1000}
const DEF={profile:null,teams:[],tournaments:[],tier:{},tierSaved:"",
game:{points:0,streak:0,bestStreak:0,lastDay:"",results:{}},packs:0,collection:{},credits:0,opened:0,
challenges:[{id:"c1",title:"Gana 5 partidas esta semana",goal:5,progress:0,reward:1,done:false}],
giveaways:[],notices:[{id:"n1",title:"¡Bienvenido a MaykzzzPlay!",body:"Entra cada día: juego diario, cartas, tier list y buscar dúo. Los torneos y sorteos son lo especial.",at:Date.now(),read:false,scope:"Comunidad"}],
chat:[],messages:[],duo:{flashUntil:0,seen:{},matches:[],received:[],wantRole:"Me da igual",wantRoles:["Me da igual"],myRole:"",roles:["Tanque","DPS","Support"],modes:["5v5","Competitiva"],mode:"5v5",platform:"PC",voice:true,voiceMode:"Sí, con voz",presentation:"",showNumber:true,schedule:"",hours:{},server:"",rank:"",discord:"",battletag:"",hidden:false,cardSaved:false},
wins:{solo:0,team:0},stats:{challengesDone:0,tournaments:0,community:0},seenBadges:[]};
let S;
try{S=Object.assign(structuredClone(DEF),JSON.parse(localStorage.getItem("maykzzzplay")||"{}"))}catch(e){S=structuredClone(DEF)}
for(const k in DEF)if(S[k]===undefined)S[k]=structuredClone(DEF[k]);
S.game=Object.assign(structuredClone(DEF.game),S.game);S.duo=Object.assign(structuredClone(DEF.duo),S.duo);
if(!["PC","Consola"].includes(S.duo.platform))S.duo.platform="Consola";
if(S.duo.wantRole==="Cualquiera")S.duo.wantRole="Me da igual";
if(!Array.isArray(S.duo.wantRoles)||!S.duo.wantRoles.length)S.duo.wantRoles=[S.duo.wantRole||"Me da igual"];
S.duo.wantRoles=[...new Set(S.duo.wantRoles.filter(r=>["Me da igual","Tanque","DPS","Support"].includes(r)))];
if(S.duo.wantRoles.includes("Me da igual")||!S.duo.wantRoles.length)S.duo.wantRoles=["Me da igual"];
else S.duo.wantRoles=S.duo.wantRoles.slice(0,2);
S.duo.wantRole=S.duo.wantRoles.join(" + ");
if(!Array.isArray(S.duo.matches))S.duo.matches=[];
if(!Array.isArray(S.duo.received))S.duo.received=[];
if(S.profile)S.profile.server=normServer(S.profile.server);
S.duo.server=normServer(S.duo.server);
for(const t of[...(S.teams||[]),...(S.tournaments||[])])if(t)t.server=normServer(t.server);
const TEAM_ROLES=["Tanque","DPS","DPS","Support","Support","Suplente","Suplente"];
function padTeam(t){if(t&&Array.isArray(t.members))t.members=[...t.members.slice(0,7),...Array(7).fill(null)].slice(0,7);return t}
for(const t of S.teams||[])padTeam(t);
S.stats=Object.assign(structuredClone(DEF.stats),S.stats);
function normalizeTier(){const valid=new Set(HEROES.map(h=>h.id)),seen=new Set(),out={S:[],A:[],B:[],C:[],D:[]};
 const src=(S.tier&&typeof S.tier==="object"&&!Array.isArray(S.tier))?S.tier:{};
 for(const L of["S","A","B","C","D"]){const arr=Array.isArray(src[L])?src[L]:(typeof src[L]==="string"?[src[L]]:[]);
  for(const id of arr)if(valid.has(id)&&!seen.has(id)){seen.add(id);out[L].push(id)}}
 S.tier=out;return out}
normalizeTier();
if(S.profile){delete S.profile.isAdmin;delete S.profile.admin;delete S.profile.isCreator;delete S.profile.creator}
let tab="inicio",sub={juego:"reto",duo:"buscar",tier:"mia",cards:"todas"};
function save(){try{localStorage.setItem("maykzzzplay",JSON.stringify(S))}catch(e){}renderChrome();scheduleProfileSync();scheduleSharedSync()}
function notify(title,body,scope="Para ti"){S.notices.unshift({id:uid(),title,body,at:Date.now(),read:false,scope});save()}
function rankImg(r){return RANKIMG[r]?`<img class="rankimg" src="assets/rangos/${RANKIMG[r]}.png" alt="${esc(r)}" title="${esc(r)}">`:'<span class="rank-dash" title="Sin rango">—</span>'}
function modal(html,cls=""){const m=$("#mbox");m.className="mbox "+cls;m.innerHTML=html;$("#modal").classList.add("on")}
function closeModal(){$("#modal").classList.remove("on");$("#mbox").className="mbox"}
let modalDownOnBackdrop=false;
$("#modal").addEventListener("mousedown",e=>{modalDownOnBackdrop=e.target.id==="modal"});
$("#modal").addEventListener("click",e=>{if(e.target.id==="modal"&&modalDownOnBackdrop)closeModal();modalDownOnBackdrop=false});
let AUTH={user:null,isAdmin:false,sub:null,configured:{twitch:false,battlenet:false},checked:false};let authLoading=null;
/* Perfil público para Miembros: se sincroniza al servidor (D1) al
   guardar el perfil, la tarjeta de dúo, el equipo o el Flash. Solo
   datos públicos; nunca última conexión. */

/* ---------- Subs de Twitch (ventajas) ---------- */
/* Firmas de sub: arte SVG incrustado en el código (sin archivos de
   imagen: la carpeta assets/firmas no llegó a GitHub y daba 404).
   Nombre a la izquierda, arte apareciendo hacia la derecha. */
const FIRMAS=["firma-1","firma-2","firma-3","firma-4","firma-5"];
const FIRMA_NAMES={"firma-1":"Anillo turquesa","firma-2":"Chevrones de rango","firma-3":"Garras de Talon","firma-4":"Caja legendaria","firma-5":"Alas de valkiria"};
const FIRMA_OLD={"firma-6":"firma-2","firma-7":"firma-5"};
function normFirma(f){return FIRMA_OLD[f]||(FIRMAS.includes(f)?f:"")}
const SUB_COLORS=["#ff7a1a","#ffd23f","#2fd6a3","#3fa9f5","#b98cff","#ff5c8a","#ff4655","#ffffff"];
function subState(){return AUTH.sub||AUTH.user?.sub||{active:false,months:0,privileges:isAdmin()}}
function isSubPriv(){return isAdmin()||subState().privileges===true}
const FIRMA_SVG={
"firma-1":`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 240' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='#081426'/><stop offset='.55' stop-color='#07222e'/><stop offset='1' stop-color='#06424a'/></linearGradient></defs><rect width='800' height='240' fill='url(#g)'/><g fill='none' stroke='#2fd6a3'><circle cx='645' cy='120' r='82' stroke-width='11' stroke-dasharray='430 86' transform='rotate(38 645 120)' opacity='.95'/><circle cx='645' cy='120' r='60' stroke-width='2' opacity='.45'/></g><polygon points='598,158 645,74 692,158 645,130' fill='#2fd6a3'/><g fill='#7ff0d4'><circle cx='520' cy='52' r='4'/><circle cx='745' cy='196' r='5'/><circle cx='765' cy='60' r='3'/><rect x='500' y='176' width='9' height='9' transform='rotate(45 504 180)'/></g><path d='M430 240 L560 0 M470 240 L600 0' stroke='#2fd6a3' stroke-width='2' opacity='.18'/></svg>`,
"firma-2":`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 240' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='#140e06'/><stop offset='.55' stop-color='#2a1807'/><stop offset='1' stop-color='#4a2405'/></linearGradient></defs><rect width='800' height='240' fill='url(#g)'/><g fill='none' stroke-linecap='square'><path d='M565 168 L645 96 L725 168' stroke='#ff7a1a' stroke-width='22'/><path d='M565 128 L645 56 L725 128' stroke='#ffa53d' stroke-width='22' opacity='.85'/><path d='M565 208 L645 136 L725 208' stroke='#c65300' stroke-width='22' opacity='.7'/></g><path d='M430 240 L560 0 M462 240 L592 0 M494 240 L624 0' stroke='#ff7a1a' stroke-width='3' opacity='.16'/><g fill='#ffd23f'><rect x='752' y='44' width='10' height='10' transform='rotate(45 757 49)'/><circle cx='520' cy='196' r='4'/></g></svg>`,
"firma-3":`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 240' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='#100722'/><stop offset='.55' stop-color='#1e0b3d'/><stop offset='1' stop-color='#35105e'/></linearGradient></defs><rect width='800' height='240' fill='url(#g)'/><g><path d='M585 26 Q640 110 612 214 Q596 112 558 44 Q572 30 585 26Z' fill='#8b5cf6'/><path d='M655 18 Q716 108 686 222 Q668 112 626 36 Q641 22 655 18Z' fill='#b98cff'/><path d='M722 30 Q772 112 748 206 Q734 116 698 48 Q711 34 722 30Z' fill='#ff5c8a' opacity='.85'/></g><path d='M430 240 L560 0 M466 240 L596 0' stroke='#b98cff' stroke-width='2' opacity='.18'/><g fill='#d9c6ff'><circle cx='525' cy='58' r='4'/><rect x='770' y='196' width='9' height='9' transform='rotate(45 774 200)'/></g></svg>`,
"firma-4":`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 240' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='#171106'/><stop offset='.55' stop-color='#2c1f08'/><stop offset='1' stop-color='#4d3408'/></linearGradient><radialGradient id='r' cx='.5' cy='.5' r='.5'><stop offset='0' stop-color='#ffd23f' stop-opacity='.55'/><stop offset='1' stop-color='#ffd23f' stop-opacity='0'/></radialGradient></defs><rect width='800' height='240' fill='url(#g)'/><circle cx='645' cy='118' r='112' fill='url(#r)'/><g fill='none' stroke='#ffd23f' stroke-width='7' stroke-linejoin='round'><path d='M645 48 L718 86 L718 160 L645 198 L572 160 L572 86 Z'/><path d='M572 86 L645 122 L718 86 M645 122 L645 198' stroke-width='5' opacity='.85'/></g><circle cx='645' cy='86' r='13' fill='#fff3c4'/><g fill='#ffe9a3'><rect x='540' y='52' width='11' height='11' transform='rotate(45 545 57)'/><rect x='742' y='150' width='9' height='9' transform='rotate(45 746 154)'/><circle cx='760' cy='62' r='4'/><circle cx='528' cy='188' r='4'/></g></svg>`,
"firma-5":`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 240' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='#0a1428'/><stop offset='.55' stop-color='#16294d'/><stop offset='1' stop-color='#274a7d'/></linearGradient></defs><rect width='800' height='240' fill='url(#g)'/><g fill='none' stroke='#f5e6c4' stroke-linecap='round'><path d='M640 150 Q560 128 512 58' stroke-width='10'/><path d='M646 168 Q578 158 534 104' stroke-width='8' opacity='.75'/><path d='M652 150 Q732 128 780 58' stroke-width='10'/><path d='M646 168 Q714 158 758 104' stroke-width='8' opacity='.75'/></g><g fill='#ffd23f'><path d='M638 84 h16 v22 h22 v16 h-22 v34 h-16 v-34 h-22 v-16 h22 Z'/></g><g fill='#cfe4ff'><circle cx='520' cy='196' r='4'/><circle cx='772' cy='188' r='4'/><rect x='486' y='44' width='9' height='9' transform='rotate(45 490 48)'/></g></svg>`};
function firmaStyle(firma){
 const f=normFirma(firma);if(!f)return"";
 const uri="data:image/svg+xml,"+encodeURIComponent(FIRMA_SVG[f]).replace(/'/g,"%27");
 return `background-image:linear-gradient(90deg,rgba(9,18,38,.97) 0%,rgba(9,18,38,.86) 42%,rgba(9,18,38,.25) 78%,rgba(9,18,38,.05) 100%),url('${uri}');background-size:cover;background-position:right center;`;
}
function subCheckHref(){
 return AUTH.user?.linked?.twitch?"/auth/twitch":(AUTH.user?"/auth/link/twitch":"/auth/twitch");
}
let subPackState={loaded:false,isSaturday:false,claimed:false};
async function loadSubPackState(){
 try{const r=await fetch("/api/sub/pack",{credentials:"same-origin",cache:"no-store"});
  const d=await r.json().catch(()=>null);
  if(d?.ok)subPackState={loaded:true,isSaturday:!!d.isSaturday,claimed:!!d.claimed};
 }catch(e){}
 const box=document.querySelector("#sub-pack-box");
 if(box)box.innerHTML=subPackHtml();
}
function subPackHtml(){
 if(!isSubPriv())return"";
 if(subPackState.isSaturday&&!subPackState.claimed)
  return `<button class="btn green" onclick="claimSubPack()">🎴 ¡Es sábado! Reclamar mi sobre gratis</button>`;
 if(subPackState.isSaturday&&subPackState.claimed)
  return `<span class="tag grn">🎴 Sobre de este sábado ya reclamado</span>`;
 return `<span class="small">🎴 Tu sobre gratis de sub llega cada sábado.</span>`;
}
async function claimSubPack(){
 try{const r=await fetch("/api/sub/pack",{method:"POST",credentials:"same-origin",
   headers:{"content-type":"application/json"},body:"{}"});
  const d=await r.json().catch(()=>null);
  if(d?.ok){S.packs+=1;subPackState.claimed=true;subPackState.isSaturday=true;
   notify("🎴 Sobre de sub","Has reclamado tu sobre gratis del sábado. ¡A abrirlo en Colección!");
   save();const box=document.querySelector("#sub-pack-box");if(box)box.innerHTML=subPackHtml();return}
  alert(d?.error==="ya_reclamado"?"Ya has reclamado el sobre de este sábado.":
   d?.error==="no_es_sabado"?"El sobre gratis es solo los sábados.":
   "No se ha podido reclamar. Comprueba tu suscripción primero.");
 }catch(e){alert("No se ha podido reclamar el sobre.")}
}
function subCustomHtml(kind,draft){
 if(!isSubPriv())return `<div class="sub-box"><h3>🟣 Ventajas de sub de Twitch</h3>
  <p class="mut">Color para tu nombre, firma con degradado en tu tarjeta, sobre gratis cada sábado e insignias de sub. <a href="https://www.twitch.tv/maykzzzplay" target="_blank" rel="noopener">Suscríbete en Twitch</a> y luego comprueba tu suscripción aquí.</p>
  <a class="btn pur" href="${subCheckHref()}">Comprobar mi suscripción</a></div>`;
 const st=subState();
 return `<div class="sub-box"><h3>🟣 Personalización de sub ${st.active?"· activa ✓":"· en margen de una semana"}</h3>
  <label>Color del nombre</label>
  <div class="sub-swatches">${SUB_COLORS.map(c=>`<button type="button" class="sub-swatch ${draft.nameColor===c?"on":""}"
    style="background:${c}" title="${c}" onclick="setSubDraft('${kind}','nameColor','${c}')"></button>`).join("")}
   <input type="color" value="${/^#[0-9a-f]{6}$/i.test(draft.nameColor||"")?draft.nameColor:"#ff7a1a"}"
    onchange="setSubDraft('${kind}','nameColor',this.value)" title="Color a tu gusto">
   <button type="button" class="btn ghost small-btn" onclick="setSubDraft('${kind}','nameColor','')">Sin color</button></div>
  <label>Firma de fondo (con degradado)</label>
  <div class="sub-firmas"><button type="button" class="sub-firma-none ${!draft.firma?"on":""}"
    onclick="setSubDraft('${kind}','firma','')">Sin firma</button>
   ${FIRMAS.map(f=>`<button type="button" class="sub-firma ${normFirma(draft.firma)===f?"on":""}"
    onclick="setSubDraft('${kind}','firma','${f}')" title="${FIRMA_NAMES[f]}"><span class="sub-firma-art" style="${firmaStyle(f)}"></span><span class="sub-firma-name">${FIRMA_NAMES[f]}</span></button>`).join("")}</div>
  <div class="sub-preview" style="${firmaStyle(draft.firma)}"><b style="color:${draft.nameColor||"#fff"}">${kind==="team"?"Nombre del equipo":esc(S.profile?.name||"Tu nombre")}</b>
   <span class="small">Así se verá, con la firma apareciendo hacia la derecha.</span></div>
 </div>`;
}
function setSubDraft(kind,key,value){
 const d=kind==="team"?teamSubDraft:profileDraft;if(!d)return;
 d[key]=value;
 const box=document.querySelector(kind==="team"?"#team-sub-box":"#profile-sub-box");
 if(box)box.innerHTML=subCustomHtml(kind,d);
}
let profileSyncTimer=null,profileSyncHash="";
function publicProfilePayload(){
 const p=S.profile;if(!p||!AUTH.user)return null;
 return{name:p.name||"",rank:p.rank||"Sin rango",role:p.role||"",server:normServer(p.server),
  team:myTeam()?.name||"",heroes:p.heroes||[],instagram:p.instagram||"",
  twitch:p.twitch||"",discord:p.discord||"",
  battletag:S.duo.battletag||p.battletag||"",
  winsSolo:S.wins.solo||0,winsTeam:S.wins.team||0,
  badges:badges().filter(b=>b.got).map(b=>({name:b.name,icon:b.icon,level:b.level})),
  gamePoints:S.game.points||0,gameStreak:S.game.streak||0,
  bestStreak:S.game.bestStreak||0,cardsOwned:Object.keys(S.collection).length,
  packsOpened:S.opened||0,platform:p.platform||S.duo.platform||"",hours:S.duo.hours||{},duoRoles:S.duo.roles||[],duoModes:S.duo.modes||[],
  presentation:S.duo.presentation||"",
  nameColor:isSubPriv()?(p.nameColor||""):"",firma:isSubPriv()?(p.firma||""):"",
  flashUntil:S.duo.flashUntil>Date.now()?S.duo.flashUntil:0};
}
async function syncPublicProfile(force){
 const payload=publicProfilePayload();if(!payload)return;
 const hash=JSON.stringify(payload);
 if(!force&&hash===profileSyncHash)return;
 profileSyncHash=hash;
 try{await fetch("/api/profile",{method:"POST",credentials:"same-origin",
  headers:{"content-type":"application/json"},body:hash,keepalive:true})}catch(e){profileSyncHash=""}
}
function scheduleProfileSync(){
 if(!AUTH.user||!S.profile)return;
 clearTimeout(profileSyncTimer);
 profileSyncTimer=setTimeout(()=>syncPublicProfile(),1200);
}
function needProfile(){if(S.profile)return true;openLogin();return false}
function isConnected(){return !!(AUTH.user||S.profile?.provider)}
function needConnected(what="hacer esto"){if(isConnected()&&S.profile)return true;
 modal(`<h2>🔒 Conecta tu cuenta</h2><p class="mut">Para ${what} tienes que tener tu cuenta de <b>Twitch</b> o de <b>Battle.net</b> conectada. Ver Inicio, Equipos, Torneos, Tabla y Tier List no necesita cuenta.</p>
 <div class="authbtns"><a class="authbtn twitch" href="/auth/twitch">${TWITCH_SVG}<span>Continuar con Twitch</span></a>
 <a class="authbtn battlenet" href="/auth/battlenet">${BNET_SVG}<span>Continuar con Battle.net</span></a></div>
 <div class="row" style="margin-top:14px"><button class="btn ghost" onclick="closeModal()">Ahora no</button></div>`);return false}
const TWITCH_SVG='<svg viewBox="0 0 24 24" width="26" height="26" fill="#fff" aria-hidden="true"><path d="M4.3 1.8 2.5 6.2v15h5.4V24h3l2.7-2.8h4L22.5 16V1.8H4.3Zm16.4 12.7-2.9 3h-5.9l-2.4 2.5v-2.5H5.1V3.6h15.6v10.9ZM17.3 7.2v5.5h-2V7.2h2Zm-5.4 0v5.5h-2V7.2h2Z"/></svg>';
const BNET_SVG='<svg viewBox="0 0 24 24" width="26" height="26" fill="#fff" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="#fff" stroke-width="2.4"/><circle cx="12" cy="12" r="3.2"/></svg>';
function openLogin(){
 const miss=!AUTH.configured.twitch&&!AUTH.configured.battlenet;
 modal(`<h2>Iniciar sesión</h2>
 <p class="mut">Para crear tu cuenta en MaykzzzPlay conéctate con Twitch o con Battle.net, como en las páginas de la comunidad. Pulsas el botón, autorizas en la página oficial de Twitch o de Blizzard y entras. <b>Aquí nunca te pediremos tu contraseña.</b></p>
 <div class="authbtns">
  <a class="authbtn twitch" href="/auth/twitch">${TWITCH_SVG}<span>Continuar con Twitch</span></a>
  <a class="authbtn battlenet" href="/auth/battlenet">${BNET_SVG}<span>Continuar con Battle.net</span></a>
 </div>
 ${miss?'<p class="small" style="color:#ff8a94;margin-top:12px">⚠️ El inicio de sesión aún está pendiente de configurar por Maykzzz. En cuanto ponga las claves, estos botones funcionarán.</p>':""}
 <p class="small" style="margin-top:12px">Al entrar se crea tu perfil con tu nombre de Twitch o tu BattleTag. Después podrás modificarlo aparte: rango, rol, héroes y redes.</p>
 <div class="row" style="margin-top:14px"><button class="btn ghost" onclick="closeModal()">Ahora no</button></div>`);
}
async function loadAuth(){
 if(authLoading)return authLoading;
 authLoading=(async()=>{
 try{const r=await fetch("/auth/me",{headers:{accept:"application/json"},cache:"no-store",credentials:"same-origin"});
  if(r.ok){AUTH=await r.json();AUTH.checked=true;AUTH.isAdmin=AUTH.isAdmin===true||AUTH.user?.isAdmin===true}}catch(e){}AUTH.checked=true;
 const u=AUTH.user;
 const params=new URLSearchParams(location.search);
 if(!u){AUTH.isAdmin=false;
  if(params.get("link_error")){history.replaceState(null,"",location.pathname);
   notify("⚠️ Vinculación no hecha","Inicia sesión primero y vincula la otra cuenta desde Mi perfil.")}
  renderChrome();(VIEWS[tab]||VIEWS.inicio)();return}
 startPresence();startUnreadPolling();
 const linkedBt=u.linked?.battlenet?.battletag||u.battletag||"";
 const linkedTw=u.linked?.twitch?.login||(u.provider==="twitch"?(u.login||""):"");
 const isNew=!S.profile;
 if(isNew){
  S.profile={name:u.displayName||u.login||u.battletag||"Jugador",battletag:linkedBt,rank:"Sin rango",role:"DPS",heroes:[],server:"Europa",instagram:"",twitch:linkedTw,discord:"",provider:u.provider,providerId:u.id,avatar:u.avatar||u.linked?.twitch?.avatar||""};
 }else{
  S.profile.provider=u.provider;S.profile.providerId=u.id;
  S.profile.avatar=u.avatar||u.linked?.twitch?.avatar||S.profile.avatar||"";
  if(linkedBt)S.profile.battletag=linkedBt;
  if(linkedTw&&!S.profile.twitch)S.profile.twitch=linkedTw;
 }
 save();
 if(params.get("login")==="ok"){
  history.replaceState(null,"",location.pathname);
  notify("✅ Sesión iniciada","Has entrado con "+(u.provider==="twitch"?"Twitch":"Battle.net")+". Completa tu perfil: rango, rol y héroes.");
  renderChrome();(VIEWS[tab]||VIEWS.inicio)();openProfile();
 }else if(params.get("linked")){
  const which=params.get("linked")==="twitch"?"Twitch":"Battle.net";
  history.replaceState(null,"",location.pathname);
  membersData=null;
  notify("✅ Cuenta vinculada","Tu cuenta de "+which+" ya está vinculada. Ahora eres un solo miembro y puedes entrar con Twitch o con Battle.net.");
  renderChrome();(VIEWS[tab]||VIEWS.inicio)();openProfile();
 }else if(params.get("link_error")){
  const err=params.get("link_error");
  history.replaceState(null,"",location.pathname);
  notify("⚠️ Vinculación no hecha",err==="ya_vinculada"
   ?"Ya tienes una cuenta de ese tipo vinculada a tu perfil."
   :err==="otra_cuenta"
   ?"Esa cuenta ya está vinculada a otro miembro con sus dos cuentas. Entra con ella en vez de vincularla aquí."
   :err==="db_no_conectada"
   ?"Falta conectar la base de datos en Cloudflare para poder vincular cuentas."
   :"Vuelve a intentarlo desde Mi perfil.");
  renderChrome();(VIEWS[tab]||VIEWS.inicio)();openProfile();
 }else{renderChrome();(VIEWS[tab]||VIEWS.inicio)()}
 })();
 try{return await authLoading}finally{authLoading=null}
}
let presenceTimer=null;
function startPresence(){
 if(!AUTH.user||presenceTimer)return;
 const ping=()=>{if(document.visibilityState==="visible")
  fetch("/api/presence",{method:"POST",credentials:"same-origin",keepalive:true}).catch(()=>{})};
 ping();presenceTimer=setInterval(ping,45000);
}
addEventListener("pagehide",()=>{
 if(AUTH.user)fetch("/api/presence/offline",{method:"POST",credentials:"same-origin",keepalive:true}).catch(()=>{});
});
/* Punto en línea en Mensajes: verde si esa persona ha dado señal de
   presencia en los últimos 2 min, rojo si está desconectada. El
   servidor solo devuelve el estado de los nombres que se le piden. */
let presenceOnline={},presenceStatusTimer=null;
function presenceDot(name){
 const on=presenceOnline[name]===true;
 return `<span class="presence-dot ${on?"on":"off"}" data-presence="${esc(name)}" title="${on?"En línea":"Desconectado"}" aria-label="${on?"En línea":"Desconectado"}"></span>`;
}
async function refreshPresenceStatus(names){
 names=[...new Set((names||[]).filter(Boolean))].slice(0,100);
 if(!names.length)return;
 try{
  const r=await fetch("/api/presence/status",{method:"POST",credentials:"same-origin",
   headers:{"content-type":"application/json"},body:JSON.stringify({names})});
  const data=await r.json().catch(()=>null);
  if(!data?.online)return;
  Object.assign(presenceOnline,data.online);
  document.querySelectorAll("[data-presence]").forEach(el=>{
   const on=presenceOnline[el.dataset.presence]===true;
   el.className="presence-dot "+(on?"on":"off");
   el.title=on?"En línea":"Desconectado";
   el.setAttribute("aria-label",el.title);
  });
 }catch(e){/* sin conexión quedan en rojo */}
}
function watchPresenceStatus(names){
 refreshPresenceStatus(names);
 clearInterval(presenceStatusTimer);
 presenceStatusTimer=setInterval(()=>{
  const els=[...document.querySelectorAll("[data-presence]")];
  if(!els.length){clearInterval(presenceStatusTimer);presenceStatusTimer=null;return}
  refreshPresenceStatus(els.map(el=>el.dataset.presence));
 },45000);
}
async function logoutAuth(){
 clearInterval(presenceTimer);presenceTimer=null;
 clearInterval(unreadTimer);unreadTimer=null;serverUnread=0;
 try{await fetch("/auth/logout",{method:"POST"})}catch(e){}
 AUTH.user=null;AUTH.isAdmin=false;if(S.profile){delete S.profile.provider;delete S.profile.providerId;delete S.profile.isAdmin}
 save();closeModal();renderChrome();VIEWS[tab]();
}
function myTeam(){return S.profile?S.teams.find(t=>t.members.some(m=>m&&m.name===S.profile.name)):null}
function teamCount(t){return t.members.filter(Boolean).length}
function pendingRequests(){const t=myTeam();return t&&S.profile&&t.captain===S.profile.name?(t.requests||[]).filter(r=>r.status==="pendiente").length:0}
function unreadNotices(){return S.notices.filter(n=>!n.read).length}
function unreadMsgs(){return serverUnread||0}
function censor(text){return text.replace(/https?:\/\/\S+/g,"***").replace(/\b(mierda|puta|puto|cabr[oó]n|gilipollas|imb[eé]cil|idiota|joder|co[ñn]o)\b/gi,m=>"*".repeat(m.length))}

/* ---------------- CABECERA + PESTAÑAS + PIE ---------------- */
/* Contadores de la cabecera: jugadores = miembros reales registrados
   (GET /api/members vía fetchMembers). Equipos y torneos solo se
   enseñan si hay alguno: un visitante nuevo no ve «0 equipos ·
   0 torneos» la noche del lanzamiento. Si la API falla, cálculo local. */
let membersCountLoading=false,membersCountFailedAt=0;
function heroCountersHtml(){
 const p=S.profile,t=myTeam();
 const local=S.teams.reduce((a,x)=>a+teamCount(x),0)+(p&&!t?1:0);
 const players=(typeof membersData!=="undefined"&&membersData)?membersData.length:(membersCountFailedAt?local:null);
 const parts=[`<b>${players===null?"…":players}</b> jugadores`];
 if(S.teams.length>0)parts.push(`<b>${S.teams.length}</b> equipos`);
 if(S.tournaments.length>0)parts.push(`<b>${S.tournaments.length}</b> torneos`);
 return parts.join(" · ");
}
function refreshHeroCounters(){
 const el=document.querySelector(".hero-counters");
 if(el)el.innerHTML=heroCountersHtml();
}
function ensureMembersCount(){
 if((typeof membersData!=="undefined"&&membersData)||membersCountLoading)return;
 if(membersCountFailedAt&&Date.now()-membersCountFailedAt<60000)return;
 membersCountLoading=true;
 fetchMembers()
  .then(()=>{membersCountFailedAt=0;refreshHeroCounters();updateFlashCountPill()})
  .catch(()=>{membersCountFailedAt=Date.now();refreshHeroCounters()})
  .finally(()=>{membersCountLoading=false});
}
/* Numerito del botón superior BUSCAR DÚO: cuánta gente tiene el
   Flash activo ahora mismo, sin contarte a ti. Sale de los miembros
   reales (/api/members, campo flashUntil) y se refresca solo. */
function flashOthersCount(){
 if(typeof membersData==="undefined"||!membersData)return null;
 const now=Date.now();
 const mine=[S.profile?.name,S.profile?.twitch,S.profile?.battletag,
  String(S.profile?.battletag||"").split("#")[0],S.duo?.battletag,
  String(S.duo?.battletag||"").split("#")[0],
  AUTH.user?.login,AUTH.user?.displayName,AUTH.user?.battletag,
  String(AUTH.user?.battletag||"").split("#")[0],
  AUTH.user?.linked?.twitch?.login,AUTH.user?.linked?.twitch?.displayName,
  AUTH.user?.linked?.battlenet?.battletag,
  String(AUTH.user?.linked?.battlenet?.battletag||"").split("#")[0],
  AUTH.user?.linked?.battlenet?.displayName]
  .filter(Boolean).map(x=>String(x).toLowerCase());
 const me=new Set(mine);
 return membersData.filter(m=>m.flashUntil>now&&
  !memberAliases(m).some(a=>me.has(a))).length;
}
function updateFlashCountPill(){
 const el=document.querySelector(".flash-count");
 if(!el)return;
 const n=flashOthersCount();
 el.textContent=n===null?"…":n;
 el.title=n===null?"Buscando dúo ahora"
  :n+" buscando dúo ahora (sin contarte)";
}
let flashCountLoading=false;
async function refreshFlashCount(){
 updateFlashCountPill(); /* caducados fuera aunque falle la red */
 if(flashCountLoading||document.visibilityState!=="visible")return;
 flashCountLoading=true;
 try{await fetchMembers();refreshHeroCounters();updateFlashCountPill()}
 catch(e){/* se queda el último recuento conocido */}
 finally{flashCountLoading=false}
}
function renderChrome(){
 const p=S.profile,t=myTeam(),flash=S.duo.flashUntil>Date.now();
 const flashCount=flashOthersCount();
 const g=S.giveaways.filter(x=>!x.winner&&new Date(x.ends)>new Date()).length;
 const req=pendingRequests(),un=unreadNotices(),um=unreadMsgs();
 $("#hero").innerHTML=`<div class="hero-in">
  <div class="hero-top">
   <div class="brandrow">
    <img class="hero-logo" src="assets/logo.png" alt="MaykzzzPlay">
    <div><div class="brandname">MAYKZZZ<span>PLAY</span></div>
    <div class="brandtag">Guías y directos de Overwatch. Sígueme en:</div></div>
   </div>
   <div class="hero-actions">
    <button class="hact bellbtn" onclick="openBell()" title="Notificaciones">🔔${un?`<span class="pill">${un}</span>`:""}</button>
    <button class="hact ${tab==="mensajes"?"active":""}" onclick="go('mensajes')">
      <span style="font-size:24px;color:#f99e1a">💬</span>
      <span><span class="t">MENSAJES</span><div class="s">PRIVADOS</div></span>
      ${um?`<span class="pill">${um}</span>`:""}</button>
    <div class="hcol">
     <button class="hact ${tab==="perfil"?"active":""}" onclick="openProfile()">
      <span class="hex">${p?esc(p.name.trim()[0].toUpperCase()):"👤"}</span>
      <span><span class="t">${p?esc(p.name)+(isCreator()?" 👑":""):"INICIAR SESIÓN"}</span>
      <div class="s">${p?rankImg(p.rank)+" "+esc(p.rank)+" · "+esc(p.role):"TWITCH O BATTLE.NET"}</div></span></button>
     <button class="hact blueish ${tab==="miequipo"?"active":""}" onclick="go('miequipo')">
      <span class="hex blue">🛡️</span>
      <span><span class="t">MI EQUIPO</span><div class="s">${t?esc(t.name):"CREA TU PERFIL"}</div></span>
      ${req?`<span class="pill">${req}</span>`:""}</button>
     <button class="hact pinkish ${flash?"flash-on":""}" onclick="flashDuo()"
      title="${flashCount===null?"Buscando dúo ahora":flashCount+" buscando dúo ahora (sin contarte)"}">
      <span class="hex pink">⚡</span>
      <span><span class="t">BUSCAR DÚO</span><div class="s">${flash?"Flash activo · "+hms(S.duo.flashUntil):"FLASH · BUSCO YA"}</div></span>
      <span class="pill green flash-count" title="${flashCount===null?"Buscando dúo ahora":flashCount+" buscando dúo ahora (sin contarte)"}">${flashCount===null?"…":flashCount}</span></button>
    </div>
   </div>
  </div>
  <div class="live-schedule">🔴 Todos los días en directo a las 00:00 CET</div>
  <div class="socials">${SOCIALS}</div>
  <div class="kicker">COMPETITIVO 5V5 · 1 TANQUE · 2 DPS · 2 SUPPORTS</div>
  <div class="headline">MONTA TU EQUIPO<br><span class="org">Y A COMPETIR</span></div>
  <p class="hero-p">Crea tu equipo con su nombre e imagen, solicita el hueco libre de otro según tu rol, habla con la comunidad en el chat general y apuntaos a los torneos.</p>
  <div class="hero-cta">
   ${t?`<button class="btn" onclick="go('miequipo')">🛡️ VER MI EQUIPO</button>`
      :`<button class="btn" onclick="editTeam()">+ CREAR EQUIPO</button>`}
   <button class="btn glass" onclick="go('duo')"><span style="color:#ff5c8a">♡</span> BUSCAR DÚO</button>
   <span class="hero-counters">${heroCountersHtml()}</span>
   ${g?`<a class="giveaway-link" href="#" onclick="go('sorteos');return false">🎁 ${g} sorteo para subs</a>`:""}
  </div>
  ${t?`<div class="myteam-strip">${emblemHtml(t,44)}
    <span>Tu equipo: <b>${esc(t.name)}</b> (${teamCount(t)}/7 · ${esc(t.server)})</span>
    <a href="#" onclick="go('miequipo');return false">Gestionarlo en Mi equipo</a></div>`:""}
 </div>`;
 ensureMembersCount();
 const gamePending=typeof dailyPendingCount==="function"?dailyPendingCount():0;
 const invites=S.tournaments.filter(x=>(x.invites||[]).some(i=>i.name===p?.name&&i.status==="pendiente")).length;
 const navTabs=isAdmin()?[...TABS,["panel","👑","#ffd23f","Panel"],["heroes","🦸","#ff8a3d","Héroes 🔒"]]:TABS;
 $("#nav").innerHTML='<div class="nav-in">'+navTabs.map(([id,ic,color,label])=>{
   let b="";
   if(id==="juego"&&gamePending)b=`<span class="badge">${gamePending}</span>`;
   if(id==="avisos"&&un)b=`<span class="badge">${un}</span>`;
   if(id==="torneos"&&invites)b=`<span class="badge">${invites}</span>`;
   if(id==="duo"&&(S.duo.received||[]).length)b=`<span class="badge" title="Matches recibidos pendientes">${(S.duo.received||[]).length}</span>`;
   const shown=id==="duo"&&innerWidth<560?"Dúo":label;
   return `<button class="${tab===id?"on":""}" onclick="go('${id}')"><span class="ic" style="color:${color}">${ic}</span>${shown}${b}</button>`}).join("")+"</div>";
 $("#foot").innerHTML=`<div class="foot-in">
   <img src="assets/logo.png" alt="">
   <div><div class="foot-name">MAYKZZZ<span>PLAY</span></div>
   <div class="small" style="color:#b9c8dc">Vídeos cada día y directos de Overwatch.</div></div>
   <div class="socials">${SOCIALS}</div>
   <div class="small" style="color:#8fa3bf;width:100%">Página de fans, sin afiliación con Blizzard. Overwatch es marca de Blizzard Entertainment.</div>
 </div>`;
}
function emblemHtml(t,size=52){
 const inner=t.img?`<img src="${t.img}" alt="${esc(t.name)}" style="transform:scale(${t.imgScale||1}) translate(${t.imgX||0}%,${t.imgY||0}%)">`
   :esc((t.tag||t.name||"?").slice(0,3).toUpperCase());
 return `<span class="emblem" style="width:${size}px;height:${size}px" ${t.img?`onclick="event.stopPropagation();zoomTeamImg('${t.id}')" title="Ampliar imagen"`:""}>${inner}${t.img?'<span class="zoom">🔍+</span>':""}</span>`;
}
function zoomTeamImg(id){const t=S.teams.find(x=>x.id===id);if(!t||!t.img)return;
 modal(`<div style="text-align:center"><img src="${t.img}" style="max-width:100%;border-radius:6px" alt="${esc(t.name)}">
 <h2 style="margin:12px 0 4px">${esc(t.name)}</h2><p class="mut">${esc(t.server)} · ${teamCount(t)}/7 jugadores</p>
 <button class="btn" onclick="closeModal()">Cerrar</button></div>`)}
function openBell(){
 const list=S.notices.slice(0,12);
 modal(`<h2>🔔 Notificaciones</h2>
 ${list.length?list.map(n=>`<div class="msgrow" onclick="closeModal();go('avisos')">
   <span style="font-size:22px">${n.read?"🔕":"🔔"}</span>
   <span style="flex:1"><b>${esc(n.title)}</b><br><span class="small">${esc(n.body)}</span></span>
   ${n.read?"":'<span class="tag red">Nuevo</span>'}</div>`).join("")
  :'<p class="mut">Sin notificaciones.</p>'}
 <div class="row" style="margin-top:14px"><button class="btn" onclick="S.notices.forEach(n=>n.read=true);save();closeModal()">Marcar leídas</button>
 <button class="btn ghost" onclick="closeModal();go('avisos')">Ver avisos</button></div>`);
}
const VIEWS={};
function go(t){const y=window.scrollY;tab=t;renderChrome();(VIEWS[t]||VIEWS.inicio)();
 const restore=()=>{const max=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
  window.scrollTo({top:Math.min(y,max),behavior:"instant"})};
 restore();requestAnimationFrame(restore)}
function tickCountdowns(){
 clearInterval(window._cd);
 window._cd=setInterval(()=>{
  let alive=false;
  document.querySelectorAll("[data-cd]").forEach(el=>{alive=true;
    const kind=el.dataset.cd;
    el.textContent=kind==="day"?countdown(nextMidnightMadrid()):countdown(+kind)});
  if(S.duo.flashUntil>Date.now())renderChrome();
  if(!alive&&S.duo.flashUntil<=Date.now())clearInterval(window._cd);
 },1000);
}

/* ---------------- INICIO ---------------- */
function dailyTitle(){return dailyChallenge().title}
VIEWS.inicio=function(){
 const t=S.tournaments.filter(x=>new Date(x.when)>new Date()).sort((a,b)=>new Date(a.when)-new Date(b.when))[0];
 const g=S.giveaways.find(x=>!x.winner&&new Date(x.ends)>new Date());
 const today=madridDay(),done=!!S.game.results[today];
 const my=myTeam();
 const open=S.teams.filter(x=>teamCount(x)<5);
 const holes=S.teams.reduce((a,x)=>a+(7-teamCount(x)),0);
 const sTier=(S.tier.S||[]).slice(0,6);
 const cards=Object.keys(S.collection).length;
 const got=badges().filter(b=>b.got).length;
 const challenge=S.challenges.find(c=>!c.done)||S.challenges[0];
 $("#main").innerHTML=`
 <div class="quick">
  ${my?`<button class="btn" onclick="go('miequipo')">🛡️ VER MI EQUIPO</button>`
      :`<button class="btn" onclick="editTeam()">+ CREAR EQUIPO</button>`}
  <button class="btn pink" onclick="go('duo')">♡ BUSCAR DÚO</button>
  ${S.packs?`<button class="btn green" onclick="sub.juego='coleccion';go('juego')">🎴 ABRIR ${S.packs} SOBRE${S.packs>1?"S":""}</button>`
           :`<button class="btn green" onclick="sub.juego='reto';go('juego')">🎮 JUEGO DIARIO</button>`}
  <button class="btn pur" onclick="sub.juego='retos';go('juego')">◎ RETO SEMANAL</button>
 </div>
 <h2 style="font-size:36px">✨ DESTACADO DE LA SEMANA</h2>
 <div class="feat">
  <div class="featcard feat-torneo">
   <div class="lab">🏆 Próximo torneo</div>
   ${t?`<div class="tit">${esc(t.title)}</div>
     <div class="chiprow"><span class="tag gold">${esc(t.format)}</span>
     <span class="tag" style="background:${SERVER_COLOR[t.server]};color:#0b1220">${esc(t.server)}</span></div>
     <div class="dat">📅 ${new Date(t.when).toLocaleString("es-ES",{weekday:"long",day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})}<br>
     👥 ${t.signups.length}${t.cap?"/"+t.cap:""} apuntados${t.cap?" · "+Math.max(0,t.cap-t.signups.length)+" cupos libres":""}${t.waitlist.length?" · "+t.waitlist.length+" en espera":""}
     ${t.p1?`<br><span style="color:#ffe29a">🎁 1º · ${esc(t.p1)}</span>`:""}</div>`
     :`<div class="tit">Sin torneo anunciado</div>
     <div class="dat">Los torneos son lo especial: cuando haya uno, saldrá aquí con su fecha, formato y premios.</div>`}
   <div class="foot"><button class="btn" style="background:#ffd23f" onclick="go('torneos')">APUNTARME</button></div>
  </div>
  <div class="featcard feat-sorteo">
   <div class="lab">🎁 Sorteo para subs</div>
   ${g?`<div class="tit">${esc(g.prize)}</div>
     <div class="count" data-cd="${new Date(g.ends).getTime()}">${countdown(new Date(g.ends))}</div>
     <div class="dat">Participan todos los subs automáticamente.</div>`
     :`<div class="tit">Sin sorteo activo</div>
     <div class="dat">El sorteo mensual para subs de Twitch aparecerá aquí. Participan todos los subs automáticamente.</div>`}
   <div class="foot"><button class="btn pur" onclick="go('sorteos')">VER SORTEOS</button></div>
  </div>
  <div class="featcard feat-juego">
   <div class="lab">🎮 Juego diario</div>
   <div class="tit">${done?"¡Reto de hoy completado! 🎉":dailyTitle()}</div>
   <div class="dat">Racha: <b>${S.game.streak} 🔥</b> · Puntos: <b>${S.game.points}</b> · Sobres por abrir: <b>${S.packs}</b><br>
   Nuevo reto en <b data-cd="day">${countdown(nextMidnightMadrid())}</b> (00:00 hora española)</div>
   <div class="foot"><button class="btn green" onclick="sub.juego='reto';go('juego')">JUEGO DIARIO</button></div>
  </div>
  <div class="featcard feat-tier">
   <div class="lab">📋 Tier list de la comunidad</div>
   ${sTier.length?`<div class="tit">Tier S ahora mismo</div>
     <div class="chiprow">${sTier.map(id=>`<span class="schip"><img src="assets/heroes/${id}.png" alt="">${esc(heroById(id).name)}</span>`).join("")}</div>
     <div class="dat">Según las tier lists guardadas. Haz la tuya y mueve el meta.</div>`
     :`<div class="tit">¿Cómo está el meta?</div>
     <div class="dat">Todavía no hay tier lists guardadas. Haz la tuya y sé el primero en marcar el tier S.</div>`}
   <div class="foot"><button class="btn pink" onclick="go('tier')">HACER MI TIER LIST</button></div>
  </div>
 </div>
 <div class="home-cols">
  <div>
   <h2 style="font-size:36px">🛡️ ÚLTIMOS EQUIPOS</h2>
   <p class="mut" style="margin-top:-8px">${S.teams.length} equipos · ${holes} huecos libres</p>
   ${S.teams.length?S.teams.slice(0,3).map(x=>teamMini(x)).join("")
     :`<div class="card"><p class="mut">Todavía no hay equipos. Crea el primero, elige tu rol y que la comunidad ocupe los huecos.</p>
       <button class="btn" onclick="editTeam()">+ CREAR EQUIPO</button></div>`}
   <button class="btn ghost" style="width:100%;margin-top:12px" onclick="go('equipos')">VER TODOS LOS EQUIPOS Y HUECOS LIBRES</button>
  </div>
  <aside>
   <div class="sidecard duo-side">
    <div class="lab">💞 Buscar dúo</div>
    <div class="cond" style="font-size:30px;line-height:1;margin:6px 0">¿CON QUIÉN JUEGAS HOY?</div>
    <p style="color:rgba(255,255,255,.85);font-size:14px">Por servidor, rango cercano y rol. Con Flash «Busco ya» sales primero dos horas.</p>
    <button class="btn pink" onclick="go('duo')">♡ EMPEZAR A BUSCAR</button>
   </div>
   <div class="card" style="text-align:center;margin-bottom:14px">
    <div class="cond" style="font-size:20px;letter-spacing:.14em;color:var(--mut)">COLECCIÓN</div>
    <div style="transform:scale(.72);margin:-34px 0 -30px">${packHtml(false)}</div>
    <div class="cond" style="font-size:30px">${cards}/55 CARTAS</div>
    <p class="small">${S.packs?S.packs+" sobre(s) por abrir · ":""}${S.credits} créditos</p>
    <button class="btn" onclick="sub.juego='coleccion';go('juego')">${S.packs?"ABRIR SOBRES":"VER MI ÁLBUM"}</button>
   </div>
   <div class="card" style="margin-bottom:14px">
    <div class="row"><span style="font-size:30px;color:var(--pur)">◎</span>
     <div><div class="cond" style="font-size:22px">RETO SEMANAL</div>
     <div class="small">${challenge?esc(challenge.title)+" · "+challenge.progress+"/"+challenge.goal:"Sin reto activo"}</div>
     <div class="small">Recompensa: +1 sobre</div></div></div>
    <button class="btn pur" style="margin-top:10px" onclick="sub.juego='retos';go('juego')">VER RETOS SEMANALES</button>
   </div>
   <div class="card">
    <div class="row"><span style="font-size:30px">🏆</span>
     <div><div class="cond" style="font-size:22px">LOGROS</div>
     <div class="small">${got}/24 INSIGNIAS</div></div></div>
    <div class="bar" style="margin:10px 0"><div style="width:${got/24*100}%"></div></div>
    <button class="btn ghost" onclick="sub.juego='retos';go('juego')">VER MIS INSIGNIAS</button>
   </div>
  </aside>
 </div>`;
 tickCountdowns();
};
function missingRoles(t){
 const need={};
 TEAM_ROLES.forEach((r,i)=>{if(!t.members[i])need[r]=(need[r]||0)+1});
 return Object.entries(need);
}
function teamMini(t){
 const miss=missingRoles(t);
 return `<div class="card hoverable" style="margin-bottom:12px;cursor:pointer" onclick="go('equipos')">
  <div class="teammini">${emblemHtml(t)}
   <div style="flex:1;min-width:0">
    <div class="cond" style="font-size:24px">[${esc(t.tag||"—")}] ${esc(t.name)}
     <span class="tag" style="background:${SERVER_COLOR[t.server]};color:#0b1220;vertical-align:3px">${esc(t.server)}</span></div>
    <div class="team-desc">${esc(t.desc||"Sin descripción")}</div>
    <div class="small"><span class="vd">· <span class="v">${t.wins||0}V</span> · <span class="d">${t.losses||0}D</span></span></div>
    <div class="chiprow" style="margin-top:7px">${miss.length
      ?miss.map(([r,n])=>`<span class="rolechip role-${r}">BUSCA ${n} ${r.toUpperCase()}</span>`).join("")
      :'<span class="rolechip" style="background:var(--gold)">EQUIPO COMPLETO</span>'}</div>
   </div>
   <div style="text-align:center"><div class="cond" style="font-size:32px;color:var(--accent)">${teamCount(t)}/7</div>
   <div class="small" style="font-size:11px">jugadores</div></div>
  </div></div>`;
}

/* ---------------- EQUIPOS ---------------- */
VIEWS.equipos=function(){
 $("#main").innerHTML=`<div class="spread"><h1>🛡️ Equipos</h1>
 <button class="btn" onclick="editTeam()">+ Crear equipo</button></div>
 <div class="row" style="margin-bottom:14px">
  <select id="f-server" style="max-width:240px" onchange="filterTeams()">
   <option value="">Todos los servidores (${S.teams.length})</option>
   ${SERVERS.map(s=>`<option value="${s}">${s} (${S.teams.filter(t=>t.server===s).length})</option>`).join("")}</select>
  <select id="f-role" style="max-width:220px" onchange="filterTeams()">
   <option value="">Cualquier hueco</option><option>Tanque</option><option>DPS</option><option>Support</option><option>Suplente</option></select>
  <input id="f-q" style="max-width:260px" placeholder="Buscar equipo…" oninput="filterTeams()">
 </div><div id="teamlist"></div>`;
 filterTeams();
};
function filterTeams(){
 const sv=$("#f-server").value,role=$("#f-role").value,q=$("#f-q").value.toLowerCase();
 const list=S.teams.filter(t=>(!sv||t.server===sv)&&t.name.toLowerCase().includes(q)
   &&(!role||missingRoles(t).some(([r])=>r===role)));
 $("#teamlist").innerHTML=list.length?list.map(teamCard).join("")
  :`<div class="card"><p class="mut">No hay equipos así todavía. Crea el primero y sé capitán.</p>
    <button class="btn" onclick="editTeam()">+ Crear equipo</button></div>`;
}
function teamCard(t){
 const mine=S.profile&&t.members.some(m=>m&&m.name===S.profile.name);
 const slotHtml=i=>{const r=TEAM_ROLES[i],m=t.members[i];
  const pending=(t.requests||[]).some(x=>x.slot===i&&x.name===S.profile?.name&&x.status==="pendiente");
  return `<div class="slotrow"><span><span class="rolechip role-${r}">${r}</span>
   ${m?` <button type="button" class="name-link" data-name="${esc(m.name)}" data-rank="${esc(m.rank||"")}" data-role="${r}" data-server="${esc(t.server)}" data-team="${esc(t.name)}" onclick="openPublicProfileByName(this.dataset.name,this.dataset)" title="Ver perfil de ${esc(m.name)}"><b>${esc(m.name)}</b></button> ${rankImg(m.rank)} <span class="small">${esc(m.rank||"")}${m.name===t.captain?" · 👑 Capitán":""}</span>`
      :' <span class="mut">Hueco libre</span>'}</span>
   ${!m&&!mine?(pending?'<span class="tag gold">Solicitud enviada</span>'
      :`<button class="btn" style="font-size:16px;padding:7px 18px" onclick="requestJoin('${t.id}',${i})">Solicitar unirme</button>`):""}
  </div>`};
 const slots=[0,1,2,3,4].map(slotHtml).join("")+
  `<div class="subsrow">${slotHtml(5)}${slotHtml(6)}</div>`;
 const teamSubOk=(t.subUntil||0)>Date.now()&&!!normFirma(t.firma);
 return `<details class="card team ${teamSubOk?"has-firma":""}" style="margin-bottom:12px;${teamSubOk?firmaStyle(t.firma):""}">
  <summary><div class="teammini">${emblemHtml(t,38)}
   <div style="flex:1;min-width:0">
    <div class="team-name" ${teamSubOk&&t.nameColor?`style="color:${esc(t.nameColor)}"`:""}>[${esc(t.tag||"—")}] ${esc(t.name)}
     <span class="tag" style="background:${SERVER_COLOR[t.server]};color:#0b1220;vertical-align:3px">${esc(t.server)}</span>
     ${mine?'<span class="tag org">Tu equipo</span>':""}</div>
    <div class="team-desc">${esc(t.desc||"Sin descripción")}</div>
    <div class="small">${7-teamCount(t)} huecos libres <span class="vd">· <span class="v">${t.wins||0}V</span> · <span class="d">${t.losses||0}D</span></span></div>
   </div>
   <div style="text-align:center"><div class="cond" style="font-size:30px;color:var(--accent)">${teamCount(t)}/7</div>
   <div class="small" style="font-size:11px">jugadores</div></div>
  </div></summary>
  <div class="team-body">${slots}
   ${mine?`<p class="small" style="margin-top:10px">Tu equipo se gestiona en <a href="#" onclick="go('miequipo');return false">Mi equipo</a>.</p>`:""}
  </div></details>`;
}
function requestJoin(id,slot){
 if(!needProfile())return;
 if(myTeam()){alert("Ya estás en un equipo. Sal primero si quieres cambiar.");return}
 const t=S.teams.find(x=>x.id===id),roles=TEAM_ROLES;
 modal(`<h2>Solicitar unirme a ${esc(t.name)}</h2>
 <p class="mut">Pides el hueco de <b>${roles[slot]}</b>. Solo el capitán verá tu solicitud.</p>
 <label>Mensaje para el capitán (opcional)</label>
 <textarea id="req-msg" placeholder="Ej.: juego tardes, Gran Maestro, main Ana"></textarea>
 <div class="row" style="margin-top:14px">
  <button class="btn" onclick="sendJoinRequest('${id}',${slot})">Enviar solicitud</button>
  <button class="btn ghost" onclick="closeModal()">Cancelar</button></div>`);
}
function sendJoinRequest(id,slot){
 const t=S.teams.find(x=>x.id===id);
 t.requests=t.requests||[];
 t.requests.push({id:uid(),name:S.profile.name,rank:S.profile.rank,slot,
  msg:($("#req-msg")?.value||"").trim(),status:"pendiente",at:Date.now()});
 notify("Solicitud enviada a "+t.name,"El capitán la verá en Mi equipo y te llegará el resultado como aviso.");
 save();closeModal();VIEWS.equipos();
}
let teamImgDraft=null;let teamSubDraft={nameColor:"",firma:""};
function isTeamCaptain(t){return !!t&&!!S.profile&&t.captain===S.profile.name}
function captainOnly(t){
 if(isTeamCaptain(t)||isAdmin())return true;
 modal(`<h2>🔒 Solo el capitán de este equipo puede hacer esto</h2>
 <p class="mut">Editar el equipo, expulsar jugadores, responder solicitudes, anotar resultados y disolverlo es solo para su capitán.</p>
 <div class="row"><button class="btn ghost" onclick="closeModal()">Entendido</button></div>`);
 return false;
}
function editTeam(id){
 if(!id&&!needConnected("crear un equipo"))return;
 if(!needProfile())return;
 const t=id?S.teams.find(x=>x.id===id):null;
 if(t&&!captainOnly(t))return;
 if(!t&&myTeam()){
   modal(`<h2 style="color:var(--red)">No puedes crear otro equipo</h2>
   <p class="mut">Ya estás en «${esc(myTeam().name)}». Sal de ese equipo primero si quieres crear el tuyo.</p>
   <div class="row"><button class="btn" onclick="closeModal();go('miequipo')">Ir a Mi equipo</button>
   <button class="btn ghost" onclick="closeModal()">Cerrar</button></div>`);return}
 teamImgDraft=t?{img:t.img||"",scale:t.imgScale||1,x:t.imgX||0,y:t.imgY||0}:{img:"",scale:1,x:0,y:0};
 teamSubDraft={nameColor:t?.nameColor||"",firma:normFirma(t?.firma||"")};
 modal(`<h2>${t?"Editar mi equipo":"Crear equipo"}</h2>
 <label>Nombre</label><input id="tm-name" value="${esc(t?.name||"")}" placeholder="Nombre del equipo">
 <div class="grid2"><div><label>Siglas</label><input id="tm-tag" maxlength="5" value="${esc(t?.tag||"")}" placeholder="ABC"></div>
 <div><label>Servidor</label><select id="tm-server">${SERVERS.map(s=>`<option ${s===(t?.server||S.profile.server)?"selected":""}>${s}</option>`).join("")}</select></div></div>
 <label>Descripción</label><textarea id="tm-desc" placeholder="Qué buscáis, horarios, nivel…">${esc(t?.desc||"")}</textarea>
 ${t?"":`<label>Tu rol en el equipo</label><select id="tm-slot">${["Tanque","DPS 1","DPS 2","Support 1","Support 2"].map((r,i)=>`<option value="${i}" ${["Tanque","DPS","Support"].indexOf(S.profile.role)===i||(S.profile.role==="Support"&&i===3)?"selected":""}>${r}</option>`).join("")}</select>`}
 <div id="team-sub-box">${subCustomHtml("team",teamSubDraft)}</div>
 <label>Imagen del equipo (opcional)</label>
 <input type="file" accept="image/*" onchange="loadTeamImg(event)">
 <div id="tm-imgbox" style="margin-top:10px"></div>
 <div class="row" style="margin-top:16px"><button class="btn" onclick="saveTeam('${id||""}')">${t?"Guardar cambios":"Crear equipo"}</button>
 <button class="btn ghost" onclick="closeModal()">Cancelar</button></div>`);
 drawTeamImgEditor();
}
function loadTeamImg(ev){
 const f=ev.target.files[0];if(!f)return;
 const img=new Image();
 img.onload=()=>{
  const c=document.createElement("canvas"),max=420,sc=Math.min(1,max/Math.max(img.width,img.height));
  c.width=img.width*sc;c.height=img.height*sc;
  c.getContext("2d").drawImage(img,0,0,c.width,c.height);
  teamImgDraft={img:c.toDataURL("image/jpeg",.85),scale:1,x:0,y:0};
  drawTeamImgEditor();
 };
 img.src=URL.createObjectURL(f);
}
function drawTeamImgEditor(){
 const box=$("#tm-imgbox");if(!box)return;
 if(!teamImgDraft.img){box.innerHTML='<p class="small">Sin imagen: se usarán las siglas en un hexágono.</p>';return}
 const d=teamImgDraft;
 box.innerHTML=`<div class="row" style="align-items:flex-start">
  <span class="emblem" style="width:110px;height:110px"><img src="${d.img}" style="transform:scale(${d.scale}) translate(${d.x}%,${d.y}%)"></span>
  <div style="flex:1;min-width:200px">
   <label style="margin-top:0">Zoom</label><input type="range" min="1" max="2.6" step="0.05" value="${d.scale}" oninput="teamImgDraft.scale=+this.value;drawTeamImgEditor()">
   <label>Mover ↔</label><input type="range" min="-40" max="40" step="1" value="${d.x}" oninput="teamImgDraft.x=+this.value;drawTeamImgEditor()">
   <label>Mover ↕</label><input type="range" min="-40" max="40" step="1" value="${d.y}" oninput="teamImgDraft.y=+this.value;drawTeamImgEditor()">
   <button class="btn ghost" style="margin-top:8px" onclick="teamImgDraft={img:'',scale:1,x:0,y:0};drawTeamImgEditor()">Quitar imagen</button>
  </div></div>
  <p class="small">Así quedará dentro del hexágono. Ajusta zoom y posición a tu gusto.</p>`;
}
function saveTeam(id){
 if(id&&!captainOnly(S.teams.find(t=>t.id===id)))return;
 const name=$("#tm-name").value.trim();if(!name){alert("Pon un nombre al equipo");return}
 const data={name,tag:$("#tm-tag").value.trim().toUpperCase(),desc:$("#tm-desc").value.trim(),
   server:$("#tm-server").value,img:teamImgDraft.img,imgScale:teamImgDraft.scale,imgX:teamImgDraft.x,imgY:teamImgDraft.y};
 if(isSubPriv()){data.nameColor=teamSubDraft.nameColor||"";data.firma=teamSubDraft.firma||"";
  data.subUntil=Math.max(Date.now()+8*86400e3,subState().graceUntil||0)}
 if(id){Object.assign(S.teams.find(t=>t.id===id),data)}
 else{const members=[null,null,null,null,null,null,null];
  members[+$("#tm-slot").value]={name:S.profile.name,rank:S.profile.rank};
  S.teams.unshift({id:uid(),...data,captain:S.profile.name,members,wins:0,losses:0,requests:[]});
  notify("Equipo creado","Tu equipo «"+name+"» ya está en la lista. Comparte la página para llenar los huecos.");}
 save();closeModal();go(id?"miequipo":"equipos");
}
function leaveTeam(id){
 const t=S.teams.find(x=>x.id===id);
 if(!confirm("¿Salir de «"+t.name+"»?"))return;
 t.members=t.members.map(m=>m&&m.name===S.profile.name?null:m);
 save();go("equipos");
}
function deleteTeam(id){
 if(!captainOnly(S.teams.find(t=>t.id===id)))return;
 if(confirm("¿Disolver tu equipo? Esto no se puede deshacer.")){
  S.teams=S.teams.filter(t=>t.id!==id);save();go("equipos")}}
let recordState={teamId:"",result:"v",msg:""};
function recordFormHtml(t){
 const r=recordState;
 return `<div class="record-form"><h3>Anotar resultado de ${esc(t.name)}</h3>
  <div class="record-pick">
   <button class="${r.result==="v"?"on-v":""}" onclick="recordState.result='v';refreshRecordForm('${t.id}')">✓ Victoria</button>
   <button class="${r.result==="d"?"on-d":""}" onclick="recordState.result='d';refreshRecordForm('${t.id}')">✕ Derrota</button>
  </div>
  <div class="grid2">
   <div><label>Rival (opcional)</label><input id="rec-rival" placeholder="Nombre del equipo rival"></div>
   <div><label>Mapa (opcional)</label><input id="rec-map" placeholder="Ej.: King's Row"></div>
  </div>
  <button class="btn" style="width:100%;font-size:24px;margin-top:14px" onclick="saveRecord('${t.id}')">Guardar resultado</button>
  ${r.msg?`<div class="record-ok">${esc(r.msg)}</div>`:""}
 </div>`;
}
function refreshRecordForm(id){
 const t=S.teams.find(x=>x.id===id),box=$("#record-box");
 if(t&&box)box.innerHTML=recordFormHtml(t);
}
function toggleRecordForm(id){
 const box=$("#record-box");if(!box)return;
 if(recordState.teamId===id&&box.innerHTML){box.innerHTML="";recordState.teamId="";return}
 recordState={teamId:id,result:"v",msg:""};refreshRecordForm(id);
 box.scrollIntoView({behavior:"smooth",block:"nearest"});
}
function saveRecord(id){
 const t=S.teams.find(x=>x.id===id);if(!t||!captainOnly(t))return;
 const win=recordState.result==="v";
 const rival=($("#rec-rival")?.value||"").trim(),map=($("#rec-map")?.value||"").trim();
 if(win){t.wins=(t.wins||0)+1;S.wins.team++}else t.losses=(t.losses||0)+1;
 t.history=t.history||[];
 t.history.unshift({result:win?"v":"d",rival,map,at:Date.now()});
 recordState.msg=(win?"✓ Victoria anotada":"✕ Derrota anotada")+" para "+t.name+
   (rival?" contra "+rival:"")+(map?" en "+map:"")+". Ahora vais "+t.wins+"V · "+t.losses+"D.";
 save();VIEWS[tab]();
 if(tab==="miequipo")refreshRecordForm(id);
}
function lastMatchesHtml(t){
 const h=(t.history||[]).slice(0,8);
 if(!h.length)return "";
 return `<h3 style="margin-top:18px">Últimas partidas</h3>
  <div class="chiprow">${h.map(m=>`<span class="match-chip ${m.result}">${m.result==="v"?"✓ Victoria":"✕ Derrota"}${
   m.rival?" · vs "+esc(m.rival):""}${m.map?" · "+esc(m.map):""} · ${
   new Date(m.at).toLocaleDateString("es-ES",{day:"numeric",month:"short"})}</span>`).join("")}</div>`;
}
function kickMember(id,slot){
 const t=S.teams.find(x=>x.id===id);if(!captainOnly(t))return;
 const m=t.members[slot];
 if(m&&confirm("¿Expulsar a "+m.name+" del equipo?")){t.members[slot]=null;save();VIEWS.miequipo()}
}
function answerRequest(teamId,reqId,accept){
 const t=S.teams.find(x=>x.id===teamId);if(!captainOnly(t))return;
 const r=(t.requests||[]).find(x=>x.id===reqId);
 if(!r)return;
 if(accept){
  if(t.members[r.slot]){alert("Ese hueco ya está ocupado.");return}
  t.members[r.slot]={name:r.name,rank:r.rank};r.status="aceptada";
  notify("Solicitud aceptada","«"+r.name+"» ya ocupa su hueco en "+t.name+".");
 }else{r.status="rechazada";notify("Solicitud rechazada","Has rechazado la solicitud de «"+r.name+"».")}
 save();VIEWS.miequipo();
}

/* ---------------- MI EQUIPO ---------------- */
VIEWS.miequipo=function(){
 if(!S.profile){$("#main").innerHTML=`<h1>🛡️ Mi equipo</h1><div class="card">
  <p class="mut">Crea tu perfil primero y luego monta tu equipo o solicita un hueco en otro.</p>
  <button class="btn" onclick="openProfile()">Iniciar sesión</button></div>`;return}
 const t=myTeam();
 if(!t){$("#main").innerHTML=`<h1>🛡️ Mi equipo</h1><div class="card">
  <p class="mut">Aún no estás en ningún equipo. Crea el tuyo como capitán o solicita un hueco libre según tu rol.</p>
  <div class="row"><button class="btn" onclick="editTeam()">+ Crear equipo</button>
  <button class="btn ghost" onclick="go('equipos')">Ver equipos con huecos</button></div></div>`;return}
 const captain=t.captain===S.profile.name;
 const roles=TEAM_ROLES;
 const reqs=(t.requests||[]).filter(r=>r.status==="pendiente");
 const myTours=S.tournaments.filter(x=>x.signups.some(s=>s.name===t.name||s.name===S.profile.name));
 $("#main").innerHTML=`<div class="spread"><h1>🛡️ Mi equipo</h1>
  ${captain?`<button class="btn" onclick="editTeam('${t.id}')">Editar equipo</button>`:""}</div>
 <div class="card" style="margin-bottom:14px"><div class="teammini">${emblemHtml(t,72)}
  <div style="flex:1"><div class="cond" style="font-size:32px">[${esc(t.tag||"—")}] ${esc(t.name)}
   <span class="tag" style="background:${SERVER_COLOR[t.server]};color:#0b1220;vertical-align:5px">${esc(t.server)}</span></div>
   <div class="mut">${esc(t.desc||"Sin descripción")}</div>
   <div class="small">${teamCount(t)}/7 jugadores <span class="vd">· <span class="v">${t.wins||0}V</span> · <span class="d">${t.losses||0}D</span></span> · Capitán: ${esc(t.captain)}</div></div></div>
  <div style="margin-top:12px">${(()=>{const sh=i=>{const r=roles[i],m=t.members[i];
   return `<div class="slotrow"><span><span class="rolechip role-${r}">${r}</span>
    ${m?` <button type="button" class="name-link" data-name="${esc(m.name)}" data-rank="${esc(m.rank||"")}" data-role="${r}" data-server="${esc(t.server)}" data-team="${esc(t.name)}" onclick="openPublicProfileByName(this.dataset.name,this.dataset)" title="Ver perfil de ${esc(m.name)}"><b>${esc(m.name)}</b></button> ${rankImg(m.rank)} <span class="small">${esc(m.rank||"")}${m.name===t.captain?" · 👑 Capitán":""}</span>`
       :' <span class="mut">Hueco libre</span>'}</span>
    ${captain&&m&&m.name!==S.profile.name?`<button class="btn ghost" onclick="kickMember('${t.id}',${i})">Expulsar</button>`:""}
   </div>`};return [0,1,2,3,4].map(sh).join("")+`<div class="subsrow">${sh(5)}${sh(6)}</div>`})()}</div>
  <div class="row" style="margin-top:14px">
   ${captain?`<button class="btn ghost" onclick="toggleRecordForm('${t.id}')">Anotar partida</button>
              <button class="btn red" onclick="deleteTeam('${t.id}')">Disolver equipo</button>`
            :`<button class="btn red" onclick="leaveTeam('${t.id}')">Salir del equipo</button>`}
  </div><div id="record-box"></div></div>
 ${captain?`<h2>📨 Solicitudes (${reqs.length})</h2>
  ${reqs.length?reqs.map(r=>`<div class="card" style="margin-bottom:10px">
    <div class="spread"><span><b>${esc(r.name)}</b> ${rankImg(r.rank)} <span class="small">${esc(r.rank||"")} quiere el hueco de <b>${roles[r.slot]}</b></span></span>
    <span class="small">${new Date(r.at).toLocaleString("es-ES")}</span></div>
    ${r.msg?`<p class="mut">«${esc(r.msg)}»</p>`:""}
    <div class="row"><button class="btn green" onclick="answerRequest('${t.id}','${r.id}',true)">Aceptar</button>
    <button class="btn ghost" onclick="answerRequest('${t.id}','${r.id}',false)">Rechazar</button>
    <button class="btn ghost" onclick="openThread('${esc(r.name).replace(/'/g,"\\'")}')">Escribirle</button></div></div>`).join("")
   :'<div class="card"><p class="mut">Sin solicitudes pendientes. Cuando alguien pida un hueco, saldrá aquí y en la pastilla roja de Mi equipo.</p></div>'}`:""}
 <h2>🏆 Torneos de mi equipo</h2>
 ${myTours.length?`<div class="grid">${myTours.map(x=>tCard(x)).join("")}</div>`
  :'<div class="card"><p class="mut">Tu equipo no está apuntado a ningún torneo todavía.</p><button class="btn" onclick="go(\'torneos\')">Ver torneos</button></div>'}`;
};

/* ---------------- MENSAJES PRIVADOS (reales, en D1) ----------------
   Ya no viven en el navegador: se guardan en el servidor y la otra
   persona los recibe. Escribir exige sesión Twitch/Battle.net. */
let serverUnread=0,unreadTimer=null,conversationsTimer=null;
/* Nombre pulsable -> perfil completo (por clave de miembro si la hay) */
function profileNameBtn(name,key,cls="friend-name"){
 return `<button type="button" class="${cls}" data-key="${esc(key||"")}" data-name="${esc(name||"")}"
  onclick="event.stopPropagation();openProfileFromEl(this)" title="Ver perfil de ${esc(name||"")}">${esc(name||"Jugador")}</button>`;
}
function openProfileFromEl(el){openPublicProfileByKey(el?.dataset?.key||"",el?.dataset?.name||"")}
async function openPublicProfileByKey(key,name){
 const find=()=>key?membersData?.find(m=>m.key===key):null;
 let m=find();
 if(!m&&key){
  try{await fetchMembers();m=find()}catch(e){}
 }
 if(m){openPublicProfile(m);return}
 openPublicProfileByName(name);
}
function samePerson(a,key,name){
 return !!a&&((key&&a.key===key)||(name&&String(a.name||"").toLowerCase()===String(name).toLowerCase()));
}
function matchStateFor(key,name){
 if((S.duo.matches||[]).some(m=>m.accepted&&samePerson(m,key,name)))return "accepted";
 if((S.duo.received||[]).some(m=>samePerson(m,key,name)))return "received";
 return "";
}
const isMatchMessage=t=>/ha hecho match contigo en Buscar dúo/.test(String(t||""));
function matchMessageActions(key,name){
 const st=matchStateFor(key,name);
 if(st==="accepted")return `<div class="match-msg-actions"><span class="tag grn">✅ Match aceptado</span></div>`;
 if(st!=="received")return "";
 return `<div class="match-msg-actions">
  <button class="btn green small-btn" data-key="${esc(key||"")}" data-name="${esc(name||"")}" onclick="acceptMatch(this)">💞 Aceptar match</button>
  <button class="btn ghost small-btn" data-key="${esc(key||"")}" data-name="${esc(name||"")}" onclick="cancelReceivedMatch(this)">✕ Cancelar</button></div>`;
}
async function acceptMatch(el){
 const key=el?.dataset?.key||"",name=el?.dataset?.name||"";
 if(!key)return;
 el.disabled=true;
 try{
  const{r,data}=await apiJson("/api/duo/like",{method:"POST",body:JSON.stringify({key})});
  if(!r.ok||!data?.ok)throw new Error("like");
  playSound("match");
  S.duo.received=(S.duo.received||[]).filter(m=>!samePerson(m,key,name));
  notify("💞 ¡Match con "+name+"!","Has aceptado su match en Buscar dúo. Ya salís como match aceptado.");
  await loadDuoMatches();
 }catch(e){alert("No se ha podido aceptar el match.");el.disabled=false;return}
 save();renderChrome();refreshDuoMatchesBadge();
 if(tab==="duo"&&sub.duo==="matches")renderDuoMatches();
 if($("#threadMsgs")&&$("#modal").classList.contains("on"))loadThread();
}
async function cancelReceivedMatch(el){
 const key=el?.dataset?.key||"",name=el?.dataset?.name||"";
 if(!confirm("¿Cancelar el match de "+name+"? Dejará de salirte como pendiente."))return;
 el.disabled=true;
 try{
  const{r,data}=await apiJson("/api/duo/matches",{method:"DELETE",
   body:JSON.stringify({key,name,direction:"received"})});
  if(!r.ok||!data?.ok)throw new Error("del");
  S.duo.received=(S.duo.received||[]).filter(m=>!samePerson(m,key,name));
  save();await loadDuoMatches();
 }catch(e){alert("No se ha podido cancelar el match.");el.disabled=false;return}
 renderChrome();refreshDuoMatchesBadge();
 if(tab==="duo"&&sub.duo==="matches")renderDuoMatches();
 if($("#threadMsgs")&&$("#modal").classList.contains("on"))loadThread();
}
let threadState={name:"",key:"",timer:null};
async function apiJson(path,opts={}){
 const r=await fetch(path,{credentials:"same-origin",cache:"no-store",
  headers:{"content-type":"application/json",accept:"application/json"},...opts});
 const data=await r.json().catch(()=>null);
 return{r,data};
}
function msgErrorText(data,status){
 if(status===401||data?.error==="sin_sesion")
  return "Inicia sesión con Twitch o Battle.net para escribir mensajes.";
 if(data?.error==="no_registrado")
  return "Esa persona todavía no está registrada en la página. Tiene que entrar una vez con Twitch o Battle.net para poder recibir mensajes.";
 if(data?.error==="ambiguo")
  return "Hay más de una persona con ese nombre. Escríbele desde su tarjeta en Miembros para no equivocarte.";
 if(data?.error==="contigo_mismo")return "No puedes escribirte a ti mismo.";
 if(data?.error==="demasiado_rapido")return "Espera un segundo entre mensajes.";
 if(data?.error==="db_no_conectada")
  return "Falta conectar la base de datos en Cloudflare para que los mensajes lleguen.";
 return "No se ha podido enviar. Revisa tu conexión y vuelve a intentarlo.";
}
async function refreshUnread(){
 if(!AUTH.user){serverUnread=0;return}
 try{
  const{r,data}=await apiJson("/api/messages/unread");
  if(r.ok&&data?.ok&&data.unread!==serverUnread){
   serverUnread=data.unread;renderChrome();
   if(tab==="mensajes"&&!$("#modal").classList.contains("on"))loadConversations();
  }
 }catch(e){/* sin conexión se queda como estaba */}
}
function startUnreadPolling(){
 clearInterval(unreadTimer);refreshUnread();
 unreadTimer=setInterval(refreshUnread,20000);
}
let conversationsPage=0,conversationsCache=[];
VIEWS.mensajes=function(){conversationsPage=0;
 if(!AUTH.user){$("#main").innerHTML=`<h1>💬 Mensajes</h1><div class="card">
  <p class="mut">Inicia sesión con Twitch o Battle.net para escribir mensajes privados a la comunidad. Los mensajes llegan de verdad a la otra persona.</p>
  <button class="btn" onclick="openLogin()">Iniciar sesión</button></div>`;return}
 $("#main").innerHTML=`<div class="spread"><h1>💬 Mensajes privados</h1>
 <button class="btn" onclick="newMessage()">+ Nuevo mensaje</button></div>
 <div class="card" id="conversationsBody"><p class="mut">Cargando conversaciones…</p></div>`;
 loadConversations();
 clearInterval(conversationsTimer);
 conversationsTimer=setInterval(()=>{
  if(tab!=="mensajes"){clearInterval(conversationsTimer);conversationsTimer=null;return}
  if(!$("#modal").classList.contains("on"))loadConversations();
 },10000);
};
function renderConversations(){
 const box=$("#conversationsBody");if(!box)return;
 const list=conversationsCache,pages=Math.max(1,Math.ceil(list.length/7));
 conversationsPage=Math.min(Math.max(0,conversationsPage),pages-1);
 const page=list.slice(conversationsPage*7,conversationsPage*7+7);
 box.innerHTML=(page.length?page.map(c=>{
   const av=c.avatar?`<img class="msg-av" src="${esc(c.avatar)}" alt="">`
    :`<span class="hex" style="width:44px;height:44px">${esc((c.name||"?").trim()[0]?.toUpperCase()||"👤")}</span>`;
   return `<div class="msgrow" onclick="openThread('${esc(c.name).replace(/'/g,"\\'")}','${esc(c.key||"")}')">
    ${av}
    <span style="flex:1;min-width:0">${presenceDot(c.name)}${profileNameBtn(c.name,c.key)}<br>
    <span class="small" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c.lastFromMe?"Tú: ":""}${esc(c.lastText)}</span></span>
    ${c.unread?`<span class="tag red">${c.unread} nuevo${c.unread>1?"s":""}</span>`:""}
    <span class="small">${new Date(c.lastAt).toLocaleDateString("es-ES")}</span>
    <button class="msg-del" title="Borrar conversación" aria-label="Borrar conversación con ${esc(c.name)}" onclick="event.stopPropagation();deleteConversation('${esc(c.key||"")}','${esc(c.name).replace(/'/g,"\\'")}')">✕</button></div>`}).join("")
   :'<p class="mut">Sin conversaciones todavía. Escríbele a alguien desde Miembros o con «+ Nuevo mensaje».</p>')
  +(pages>1?`<div class="pager">${Array.from({length:pages},(_,i)=>`<button class="btn ${i===conversationsPage?"":"ghost"} small-btn" onclick="conversationsPage=${i};renderConversations()">${i+1}</button>`).join("")}</div>`:"");
 watchPresenceStatus(page.map(c=>c.name));
}
async function deleteConversation(key,name){
 if(!confirm("¿Borrar tu conversación con "+name+"? Dejará de salir en tus mensajes."))return;
 let r,data;
 try{({r,data}=await apiJson("/api/messages/conversation",{method:"DELETE",body:JSON.stringify({key,name})}))}
 catch(e){alert("No se ha podido borrar.");return}
 if(!r.ok||!data?.ok){alert(msgErrorText(data,r.status));return}
 conversationsCache=conversationsCache.filter(c=>key?c.key!==key:c.name!==name);
 renderConversations();refreshUnread();
}
async function loadConversations(){
 const box=$("#conversationsBody");if(!box||!AUTH.user)return;
 try{
  const{r,data}=await apiJson("/api/messages");
  if(!r.ok||!data?.ok)throw new Error(msgErrorText(data,r.status));
  serverUnread=data.unread||0;renderChrome();
  conversationsCache=data.conversations||[];
  conversationsCache.forEach(c=>presenceOnline[c.name]=c.online===true);
  renderConversations();
 }catch(e){
  if(box&&!box.dataset.loaded)
   box.innerHTML=`<p class="mut">${esc(e.message||"No se han podido cargar las conversaciones.")}</p>
    <button class="btn" onclick="loadConversations()">Reintentar</button>`;
 }
 if(box)box.dataset.loaded="1";
}
function newMessage(){
 if(!needConnected("escribir mensajes privados"))return;
 const options=(membersData||[]).filter(m=>m.name!==S.profile?.name)
  .map(m=>`<option value="${esc(m.name)}">`).join("");
 modal(`<h2>Nuevo mensaje</h2><label>¿A quién?</label>
 <input id="msg-to" list="msg-members" placeholder="Nombre del jugador registrado">
 <datalist id="msg-members">${options}</datalist>
 <label>Mensaje</label><textarea id="msg-text" placeholder="Hola…"></textarea>
 <p class="small">Solo puede recibirlo gente registrada en la página (que haya entrado con Twitch o Battle.net).</p>
 <div class="row"><button class="btn" onclick="sendPrivate(document.querySelector('#msg-to').value,document.querySelector('#msg-text').value)">Enviar</button>
 <button class="btn ghost" onclick="closeModal()">Cancelar</button></div>`);
 if(!membersData)fetchMembers().then(()=>{
  const dl=$("#msg-members");if(!dl)return;
  dl.innerHTML=membersData.filter(m=>m.name!==S.profile?.name)
   .map(m=>`<option value="${esc(m.name)}">`).join("");
 }).catch(()=>{});
}
async function sendPrivate(to,text,key){
 to=(to||"").trim();text=(text||"").trim();
 if(!text){alert("Pon un mensaje");return}
 if(!key&&!to){alert("Pon destinatario y mensaje");return}
 if(!needConnected("escribir mensajes privados"))return;
 await syncPublicProfile(true);
 let r,data;
 try{({r,data}=await apiJson("/api/messages",{method:"POST",
  body:JSON.stringify({to,toKey:key||"",text})}))}
 catch(e){alert("No se ha podido enviar. Revisa tu conexión.");return}
 if(!r.ok||!data?.ok){alert(msgErrorText(data,r.status));return}
 S.stats.community++;checkBadges();save();
 const other=data.other||{name:to,key:key||""};
 if(threadState.name===other.name||(key&&threadState.key===key)){
  const inp=$("#msg-in");if(inp)inp.value="";
  loadThread();
 }else openThread(other.name,other.key);
 refreshUnread();
}
function sendThreadMessage(){
 const inp=$("#msg-in");if(!inp)return;
 sendPrivate(threadState.name,inp.value,threadState.key);
}
function openThread(name,key){
 if(!needConnected("escribir mensajes privados"))return;
 threadState={name,key:key||"",timer:null};
 modal(`<h2>💬 ${presenceDot(name)}${profileNameBtn(name,key,"friend-name thread-name")}</h2>
 <div id="threadMsgs" class="thread-msgs"><p class="mut">Cargando conversación…</p></div>
 <div class="chatrow" style="border:0;padding:10px 0 0">
  <input id="msg-in" placeholder="Escribe un mensaje…" maxlength="500"
   onkeydown="if(event.key==='Enter')sendThreadMessage()">
  <button class="btn" onclick="sendThreadMessage()">Enviar</button></div>
 <div class="row" style="margin-top:10px"><button class="btn ghost" onclick="closeModal();go('mensajes')">Ver todas</button></div>`);
 watchPresenceStatus([name]);
 loadDuoMatches();
 loadThread();
 clearInterval(threadState.timer);
 threadState.timer=setInterval(()=>{
  if(!$("#threadMsgs")||!$("#modal").classList.contains("on")){
   clearInterval(threadState.timer);return}
  loadThread();
 },5000);
 const inp=$("#msg-in");if(inp)inp.focus();
}
async function loadThread(){
 const box=$("#threadMsgs");if(!box||!AUTH.user)return;
 const qs=threadState.key?("key="+encodeURIComponent(threadState.key))
  :("name="+encodeURIComponent(threadState.name));
 try{
  const{r,data}=await apiJson("/api/messages/thread?"+qs);
  if(!r.ok||!data?.ok)throw new Error(msgErrorText(data,r.status));
  if(data.other){
   threadState.name=data.other.name;threadState.key=data.other.key||threadState.key;
   presenceOnline[data.other.name]=data.other.online===true;
  }
  const list=data.messages||[];
  const nearBottom=box.scrollHeight-box.scrollTop-box.clientHeight<80;
  const me=data.me||{name:S.profile?.name||"Tú",avatar:"",rank:S.profile?.rank,role:S.profile?.role};
  const other=data.other||{name:threadState.name,avatar:""};
  box.innerHTML=list.length?list.map(m=>{
   const who=m.fromMe?me:other;
   return chatMsgHtml({name:who.name,avatar:who.avatar,rank:who.rank,
    role:who.role,isAdmin:m.fromMe&&isAdmin(),mine:m.fromMe,text:m.text,
    timeLabel:msgTimeLabel(m.at),
    profileKey:m.fromMe?"":(other.key||threadState.key||""),
    profileName:m.fromMe?"":other.name,
    extraHtml:!m.fromMe&&isMatchMessage(m.text)
     ?matchMessageActions(other.key||threadState.key||"",other.name):""},
    m.fromMe||isAdmin()?`deleteMessage(${m.id})`:"")}).join("")
   :'<p class="mut">Sin mensajes con esta persona todavía. Escríbele el primero.</p>';
  if(nearBottom||!box.dataset.loaded)box.scrollTop=box.scrollHeight;
  box.dataset.loaded="1";
  document.querySelectorAll("[data-presence]").forEach(el=>{
   const on=presenceOnline[el.dataset.presence]===true;
   el.className="presence-dot "+(on?"on":"off");
   el.title=on?"En línea":"Desconectado";el.setAttribute("aria-label",el.title);
  });
  refreshUnread();
 }catch(e){
  if(box&&!box.dataset.loaded)
   box.innerHTML=`<p class="mut">${esc(e.message||"No se ha podido cargar la conversación.")}</p>`;
 }
}
async function deleteMessage(id){
 let r,data;
 try{({r,data}=await apiJson("/api/messages/"+id,{method:"DELETE"}))}
 catch(e){alert("No se ha podido borrar.");return}
 if(!r.ok||!data?.ok){alert(msgErrorText(data,r.status));return}
 loadThread();refreshUnread();
}


/* ---------------- PERFIL ---------------- */
let profileDraft=null;
function openProfile(){
 if(!S.profile&&!AUTH.user){openLogin();return}
 const p=S.profile||{name:"",rank:"Sin rango",role:"DPS",heroes:[],battletag:"",server:"Europa",instagram:"",twitch:"",discord:""};
 profileDraft={rank:p.rank,heroes:[...(p.heroes||[])],nameColor:p.nameColor||"",firma:normFirma(p.firma||"")};
 const bt=p.battletag&&p.battletag.includes("#")
   ?`https://overwatch.blizzard.com/es-es/career/${encodeURIComponent(p.battletag.replace("#","-"))}/`:null;
 const linkedTw=AUTH.user?.linked?.twitch||null;
 const linkedBn=AUTH.user?.linked?.battlenet||null;
 modal(`<h2>${S.profile?"Mi perfil":"Crea tu perfil"}</h2>
 ${S.profile&&S.profile.provider?`<p class="mut">${S.profile.avatar?`<img src="${esc(S.profile.avatar)}" alt="" style="width:34px;height:34px;border-radius:50%;vertical-align:middle"> `:""}${linkedTw?`<span class="tag pur">${SOC_TW} Twitch vinculado</span> `:""}${linkedBn?'<span class="tag blue">🔵 Battle.net vinculado</span>':""}${!linkedTw&&!linkedBn?`<span class="tag ${S.profile.provider==="twitch"?"pur":"blue"}">${S.profile.provider==="twitch"?SOC_TW+" Conectado con Twitch":"🔵 Conectado con Battle.net"}</span>`:""}</p>`:""}
 ${S.profile?`<div class="card" style="margin:12px 0"><b>Estado de tu cuenta:</b> ${AUTH.user?`sesión activa con ${AUTH.user.provider==="twitch"?"Twitch ("+esc(AUTH.user.login||"")+")":"Battle.net ("+esc(AUTH.user.battletag||"")+")"} · Administrador: <b>${isAdmin()?"SÍ 👑":"NO"}</b>`:"sin sesión activa en este dominio, aunque tu perfil local diga conectado. Vuelve a iniciar sesión aquí para recuperar permisos."}
 ${AUTH.checked&&!AUTH.configured.twitch&&!AUTH.configured.battlenet?'<br><span style="color:#ff8a94">⚠️ Faltan las claves de inicio de sesión en Cloudflare (se borraron al publicar). Hay que volver a ponerlas una vez; con esta versión ya no se borrarán al subir cambios.</span>':""}
 ${AUTH.user&&!isAdmin()?'<br><span class="small">Si eres Maykzzz, revisa en Cloudflare que ADMIN_TWITCH_LOGINS sea exactamente tu login de Twitch en minúsculas, sin @.</span>':""}</div>`:""}
 ${AUTH.user?`<div class="card" style="margin:12px 0"><h3 style="margin-top:0">🔗 Cuentas vinculadas</h3>
 <p class="mut">Vincula Twitch y Battle.net a la misma cuenta y serás <b>un solo miembro</b> en la página, entres con la que entres. Si ya salías dos veces en Miembros, al vincular se fusionan y el duplicado desaparece.</p>
 <div class="linked-row"><span>${SOC_TW} <b>Twitch</b> ${linkedTw?"· "+esc(linkedTw.login||linkedTw.displayName||""):"· sin vincular"}</span>
  ${linkedTw?'<span class="tag grn">✅ Vinculado</span>':'<a class="btn pur" href="/auth/link/twitch">Vincular Twitch</a>'}</div>
 <div class="linked-row"><span>🔵 <b>Battle.net</b> ${linkedBn?"· "+esc(linkedBn.battletag||linkedBn.displayName||""):"· sin vincular"}</span>
  ${linkedBn?'<span class="tag grn">✅ Vinculado</span>':'<a class="btn" href="/auth/link/battlenet">Vincular Battle.net</a>'}</div>
 </div>`:""}
 ${S.profile&&!S.profile.provider?`<p class="mut">Tu cuenta aún no está conectada. Conéctala para entrar siempre con Twitch o Battle.net:</p>
 <div class="authbtns"><a class="authbtn twitch" href="/auth/twitch">${TWITCH_SVG}<span>Continuar con Twitch</span></a>
 <a class="authbtn battlenet" href="/auth/battlenet">${BNET_SVG}<span>Continuar con Battle.net</span></a></div>`:""}
 ${S.profile?`<p class="mut">${rankImg(p.rank)} <b>${esc(p.name)}</b>${isCreator()?' <span class="tag org">👑 Administrador</span>':""}
   · ${esc(p.rank)} · ${esc(p.role)} · ${esc(p.server)}<br>
   Victorias: ${S.wins.solo} individuales · ${S.wins.team} con equipo · Puntos: ${S.game.points} · Racha: ${S.game.streak} 🔥
   ${bt?`<br>BattleTag: <a href="${bt}" target="_blank" rel="noopener">${esc(p.battletag)}</a>
     <span class="small">(las estadísticas solo se ven si tu perfil de carrera está en público: Opciones &gt; Social &gt; Perfil de carrera)</span>`:""}</p>`:""}
 <div class="card" style="margin:12px 0"><h3 style="margin-top:0">🟣 Suscripción de Twitch</h3>
 <p class="mut">${isSubPriv()
   ?`Tienes las ventajas de sub activas${subState().months?` · ${subState().months} mes(es) estimado(s) en la web`:""}: color y firma en tu tarjeta, sobre gratis cada sábado e insignias de 1, 5 y 12 meses.`
   :"Suscríbete a Maykzzz en Twitch y desbloquea color y firma en tu tarjeta, sobre gratis cada sábado e insignias de sub."}</p>
 <div class="row"><a class="btn pur" href="${subCheckHref()}">Comprobar mi suscripción</a>
 <span id="sub-pack-box">${subPackHtml()}</span></div></div>
 <div id="profile-sub-box">${subCustomHtml("profile",profileDraft)}</div>
 <label>Nombre</label><input id="pf-name" value="${esc(p.name)}" placeholder="Tu nombre en la comunidad">
 <label>BattleTag</label><input id="pf-bt" value="${esc(p.battletag)}" placeholder="Nombre#1234">
 <label>Rango</label><div class="rankpick" id="pf-ranks">
  ${RANKS.map(r=>`<button class="${r===p.rank?"on":""}" onclick="pickRank('${r}')">${RANKIMG[r]?`<img src="assets/rangos/${RANKIMG[r]}.png" alt="">`:"<span style='font-size:20px'>—</span>"}${r}</button>`).join("")}
 </div>
 <div class="grid2"><div><label>Rol principal</label>
  <select id="pf-role">${["Tanque","DPS","Support","Flex"].map(r=>`<option ${r===p.role?"selected":""}>${r}</option>`).join("")}</select></div>
 ><div><label>Servidor</label>
  <select id="pf-server">${SERVERS.map(s=>`<option ${s===p.server?"selected":""}>${s}</option>`).join("")}</select></div>
 <div><label>Plataforma</label>
  <select id="pf-platform">${["PC","Consola"].map(s=>`<option ${s===(p.platform||S.duo.platform)?"selected":""}>${s}</option>`).join("")}</select></div></div>
 <label>Héroes principales (toca para elegir)</label>
 <div class="heropick" id="pf-heroes">${HEROES.map(h=>
   `<div class="pickchip ${profileDraft.heroes.includes(h.name)?"sel":""}" data-name="${esc(h.name)}" onclick="toggleHero('${esc(h.name).replace(/'/g,"\\'")}')">
    <img src="assets/heroes/${h.id}.png" alt="${esc(h.name)}"><div>${esc(h.name)}</div></div>`).join("")}</div>
 <h3>Tus redes (opcional)</h3>
 <div class="grid2"><div><label>Instagram</label><input id="pf-ig" value="${esc(p.instagram)}" placeholder="@tuusuario"></div>
 <div><label>Twitch</label><input id="pf-tw" value="${esc(p.twitch)}" placeholder="tuusuario"></div></div>
 <label>Discord</label><input id="pf-dc" value="${esc(p.discord)}" placeholder="tuusuario">
 ${S.profile?`<h3>🏅 Mis insignias (${badges().filter(b=>b.got).length}/${badges().length})</h3>
  <div class="ach" style="grid-template-columns:repeat(auto-fill,minmax(110px,1fr))">
  ${badges().map(b=>`<div class="${b.got?"got":""}" title="${esc(b.desc)}"><div class="ic">${b.icon}</div>
   <div class="lvl lvl-${b.level.toLowerCase()}">${b.level}</div><b style="font-size:13px">${esc(b.name)}</b></div>`).join("")}</div>`:""}
 ${isCreator()?`<h3>👑 Herramientas del administrador · solo tú</h3>
  <div class="row"><button class="btn green" onclick="giftPacks()">Regalar sobres · solo administrador</button>
  <button class="btn ghost" onclick="resetDaily()">Reiniciar juego diario de hoy</button>
  <button class="btn pur" onclick="editChallenge()">Crear reto semanal</button></div>`:""}
 <div class="row" style="margin-top:18px"><button class="btn" onclick="saveProfile()">Guardar perfil</button>
 ${(AUTH.user||S.profile)?'<button class="btn red" onclick="logoutAuth()">Cerrar sesión</button>':""}
 <button class="btn ghost" onclick="closeModal()">Cerrar</button></div>`);
}
function openProfileSubPack(){if(AUTH.user)loadSubPackState()}
// se llama al abrir Mi perfil para saber si hoy toca sobre
const _openProfileBase=openProfile;
openProfile=function(){_openProfileBase();openProfileSubPack()};
function pickRank(r){profileDraft.rank=r;
 document.querySelectorAll("#pf-ranks button").forEach(b=>b.classList.toggle("on",b.textContent.trim()===r))}
function toggleHero(name){
 const i=profileDraft.heroes.indexOf(name);
 if(i>=0)profileDraft.heroes.splice(i,1);else profileDraft.heroes.push(name);
 document.querySelectorAll("#pf-heroes .pickchip").forEach(el=>el.classList.toggle("sel",profileDraft.heroes.includes(el.dataset.name)));
}
function saveProfile(){
 const name=$("#pf-name").value.trim();if(!name){alert("Pon tu nombre");return}
 const old=S.profile?.name;
 S.profile={...(S.profile||{}),name,battletag:$("#pf-bt").value.trim(),rank:profileDraft.rank,role:$("#pf-role").value,
  server:$("#pf-server").value,platform:$("#pf-platform").value,heroes:profileDraft.heroes,
  instagram:$("#pf-ig").value.trim(),twitch:$("#pf-tw").value.trim(),discord:$("#pf-dc").value.trim(),
  nameColor:profileDraft.nameColor||"",firma:profileDraft.firma||""};
 delete S.profile.isAdmin;delete S.profile.admin;delete S.profile.isCreator;
 S.duo.platform=S.profile.platform;
 if(old&&old!==name)S.teams.forEach(t=>{if(t.captain===old)t.captain=name;
   t.members.forEach(m=>{if(m&&m.name===old)m.name=name})});
 save();closeModal();VIEWS[tab]();
}
function giftPacks(){
 if(!adminOnly())return;
 modal(`<h2>🎴 Regalar sobres · solo administrador</h2>
 <p class="mut">¿Cuántos sobres quieres regalarte?</p>
 <div class="row">${[1,2,3,5,10].map(n=>
  `<button class="btn green" onclick="doGiftPacks(${n})">${n} sobre${n>1?"s":""}</button>`).join("")}</div>
 <div class="row" style="margin-top:14px"><button class="btn ghost" onclick="closeModal()">Cancelar</button></div>`);
}
function doGiftPacks(n){
 if(!adminOnly())return;
 S.packs+=n;notify("🎴 Sobres recibidos","Has recibido "+n+" sobre(s). ¡A abrirlos en Colección!");
 save();closeModal();sub.juego="coleccion";go("juego");
}
function resetDaily(){
 if(!adminOnly())return;
 delete S.game.results[madridDay()];save();closeModal();
 notify("Juego diario reiniciado","El reto de hoy vuelve a estar disponible (conservas tus sobres).");
 sub.juego="reto";go("juego");
}

/* ---------------- TABLA ---------------- */
let tablaQuery="";
function editTeamScore(id){
 if(!adminOnly())return;
 const t=S.teams.find(x=>x.id===id);if(!t)return;
 modal(`<h2>👑 Modificar puntuación</h2>
 <p class="mut">${esc(t.name)} · solo administrador. Cambia las victorias y derrotas del equipo en la clasificación.</p>
 <div class="formgrid">
  <div><label>Victorias</label><input id="score-wins" type="number" min="0" step="1" inputmode="numeric" value="${t.wins||0}"></div>
  <div><label>Derrotas</label><input id="score-losses" type="number" min="0" step="1" inputmode="numeric" value="${t.losses||0}"></div>
 </div>
 <div class="row" style="margin-top:16px"><button class="btn" onclick="saveTeamScore('${t.id}')">Guardar puntuación</button>
 <button class="btn ghost" onclick="closeModal()">Cancelar</button></div>`);
}
function saveTeamScore(id){
 if(!adminOnly())return;
 const t=S.teams.find(x=>x.id===id);if(!t)return;
 const w=Number($("#score-wins")?.value),l=Number($("#score-losses")?.value);
 if(!Number.isInteger(w)||!Number.isInteger(l)||w<0||l<0){alert("Pon números enteros de 0 en adelante.");return}
 t.wins=w;t.losses=l;save();closeModal();VIEWS.tabla();
}
VIEWS.tabla=function(){
 if(!AUTH.checked)loadAuth().then(()=>{if(tab==="tabla")VIEWS.tabla()});
 const all=[...S.teams].sort((a,b)=>((b.wins||0)-(a.wins||0))||((a.losses||0)-(b.losses||0)));
 const q=tablaQuery.trim().toLowerCase();
 const rows=all.map((t,i)=>({t,i})).filter(({t})=>!q||String(t.name||"").toLowerCase().includes(q)||String(t.tag||"").toLowerCase().includes(q));
 const mine=myTeam(),captain=mine&&S.profile&&mine.captain===S.profile.name;
 $("#main").innerHTML=`<h1 style="font-size:36px">⚔️ Clasificación</h1>
 <p class="mut">Equipos ordenados por victorias. El capitán anota cada partida aquí o desde Mi equipo.</p>
 <div class="card tabla-panel">
  <div class="tabla-search"><span aria-hidden="true">🔎</span><input id="tabla-search" type="search" placeholder="Buscar equipo por nombre…" value="${esc(tablaQuery)}" oninput="tablaQuery=this.value;VIEWS.tabla();const el=document.getElementById('tabla-search');el.focus();el.setSelectionRange(el.value.length,el.value.length)" aria-label="Buscar equipo por nombre"></div>
  ${all.length?(rows.length?`
  <div class="tabla-head"><span>#</span><span>Equipo</span><span class="hv">V</span><span class="hd">D</span><span class="hp">% Vic</span></div>
  ${rows.map(({t,i})=>{const w=t.wins||0,l=t.losses||0,cap=t.members.find(m=>m&&m.name===t.captain);
   return `<div class="tabla-row">
    <span class="tabla-pos ${i===0?"first":""}">${i+1}</span>
    <span class="tabla-team">${emblemHtml(t,30)}
     <span style="min-width:0"><span class="team-name"><span style="color:${SERVER_COLOR[t.server]}">[${esc(t.tag||"—")}]</span> ${esc(t.name)}</span>
     <span class="tabla-meta" style="display:block">${esc(t.server)} · ${w+l} partidas · ${teamCount(t)}/7 jugadores · Capitán ${esc(t.captain)} ${cap?rankImg(cap.rank).replace('class="rankimg"','class="rankimg" style="width:20px;height:20px;vertical-align:-5px"')+" "+esc(cap.rank||""):""}</span>
     ${isAdmin()?`<button class="btn ghost small-btn tabla-edit" onclick="editTeamScore('${t.id}')">✏️ Modificar V/D · admin</button>`:""}</span></span>
    <span class="tabla-num v">${w}</span><span class="tabla-num d">${l}</span>
    <span class="tabla-pct">${w+l?Math.round(w/(w+l)*100):0}%</span>
   </div>`}).join("")}`
  :`<p class="mut">Ningún equipo coincide con «${esc(tablaQuery)}».</p>`)
  :`<p class="mut">Aún no hay equipos en la clasificación. Crea el tuyo y anota vuestras partidas.</p>
    <button class="btn" onclick="editTeam()">+ Crear equipo</button>`}
  ${captain?`<div id="record-box">${recordState.teamId===mine.id?recordFormHtml(mine):""}</div>
   ${recordState.teamId===mine.id?"":`<button class="btn" style="margin-top:16px" onclick="recordState={teamId:'${mine.id}',result:'v',msg:''};VIEWS.tabla()">Anotar resultado de ${esc(mine.name)}</button>`}
   ${lastMatchesHtml(mine)}`:""}
 </div>`;
};

/* ---------------- TORNEOS ---------------- */
VIEWS.torneos=function(){
 if(!AUTH.checked)loadAuth();
 $("#main").innerHTML=`<div class="spread"><h1>🏆 Torneos</h1>
 ${isAdmin()?'<button class="btn" style="font-size:20px" onclick="editTournament()">+ Crear torneo</button>':""}</div>
 <p class="mut">Lo especial de la comunidad. Formatos <b>1v1</b>, <b>3v3</b>, <b>5v5</b> y <b>6v6</b>, con cupo y lista de espera. Los crea el administrador; tú solo tienes que apuntarte.</p>
 <div class="grid">${S.tournaments.length?S.tournaments.map(t=>tCard(t)).join("")
  :`<div class="card"><p class="mut">Sin torneos anunciados. El primero saldrá aquí y en Inicio.</p></div>`}</div>`;
 tickCountdowns();
};
function tCard(t){
 const prizes=[t.p1,t.p2,t.p3].map((p,i)=>p?`<div>🏅 ${i+1}º · ${esc(p)}</div>`:"").join("");
 const mine=S.profile&&t.signups.some(s=>s.name===S.profile.name||s.name===myTeam()?.name);
 const wait=S.profile&&t.waitlist.some(s=>s.name===S.profile.name||s.name===myTeam()?.name);
 const waitPos=wait?t.waitlist.findIndex(s=>s.name===S.profile.name||s.name===myTeam()?.name)+1:0;
 return `<div class="card hoverable">
  <div class="spread"><h3 style="margin:0">${esc(t.title)}</h3>
   <span class="chiprow"><span class="tag org">${esc(t.format)}</span>
   <span class="tag" style="background:${SERVER_COLOR[t.server]};color:#0b1220">${esc(t.server)}</span></span></div>
  ${t.desc?`<p class="mut">${esc(t.desc)}</p>`:""}
  <p class="small">📅 ${new Date(t.when).toLocaleString("es-ES",{weekday:"long",day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})}<br>
  👥 ${t.signups.length}${t.cap?"/"+t.cap:""} apuntados${t.cap?" · "+Math.max(0,t.cap-t.signups.length)+" cupos libres":""}${t.waitlist.length?" · "+t.waitlist.length+" en lista de espera":""}</p>
  ${prizes?`<p style="margin:8px 0"><b class="cond" style="font-size:19px">Premios</b>${prizes}</p>`:""}
  <p class="small">Apuntados: ${t.signups.map(s=>esc(s.name)+(s.rank?" "+rankImg(s.rank):"")).join(", ")||"nadie todavía"}
  ${t.waitlist.length?`<br>En espera: ${t.waitlist.map((s,i)=>(i+1)+". "+esc(s.name)).join(", ")}`:""}
  ${t.winner?`<br>🏆 Ganador: <b>${esc(t.winner)}</b>`:""}</p>
  <div class="row">
   ${mine?`<button class="btn ghost" onclick="leaveTournament('${t.id}')">Retirarme</button>`
     :wait?`<span class="tag red">En lista de espera · puesto ${waitPos}</span>
            <button class="btn ghost" onclick="leaveTournament('${t.id}')">Salir de la espera</button>`
     :`<button class="btn" onclick="joinTournament('${t.id}')">Apuntarme</button>`}
   ${isAdmin()?`<button class="btn ghost" onclick="editTournament('${t.id}')">Editar torneo</button>`:""}
   ${isAdmin()&&!t.winner?`<button class="btn ghost" onclick="closeTournament('${t.id}')">Marcar ganador</button>`:""}
  </div></div>`;
}
function editTournament(id){
 if(!adminOnly())return;
 const t=id?S.tournaments.find(x=>x.id===id):null;
 const when=t?t.when:new Date(Date.now()+7*864e5).toISOString().slice(0,16);
 modal(`<h2>${t?"Editar torneo":"Crear torneo"}</h2>
 <label>Título</label><input id="to-title" value="${esc(t?.title||"")}" placeholder="Ej.: Torneo de Año Nuevo">
 <label>Descripción</label><textarea id="to-desc" placeholder="Reglas, mapas, cómo se juega…">${esc(t?.desc||"")}</textarea>
 <div class="grid2"><div><label>Fecha y hora</label>
  <input type="datetime-local" id="to-when" value="${esc(when)}"></div>
 <div><label>Servidor</label><select id="to-server">
  ${SERVERS.map(s=>`<option ${s===(t?.server||"Europa")?"selected":""}>${s}</option>`).join("")}</select></div></div>
 <div class="grid2"><div><label>Formato</label>
  <select id="to-format" ${t&&t.signups.length?"disabled":""}>
  ${["1v1","3v3","5v5","6v6"].map(f=>`<option ${f===(t?.format||"5v5")?"selected":""}>${f}</option>`).join("")}</select>
  ${t&&t.signups.length?'<p class="small">El formato no se puede cambiar con gente apuntada, porque cada formato se apunta distinto.</p>':""}</div>
 <div><label>Cupo máximo (vacío = sin límite)</label>
  <input type="number" min="2" id="to-cap" value="${t?.cap||""}" placeholder="Ej.: 8">
  <p class="small">Equipos en 5v5/6v6, tríos en 3v3, personas en 1v1. Al llenarse, lista de espera.</p></div></div>
 <label>Premio 1º</label><input id="to-p1" value="${esc(t?.p1??"2 participaciones en el sorteo de suscriptores")}">
 <label>Premio 2º</label><input id="to-p2" value="${esc(t?.p2??"1 participación en el sorteo de suscriptores")}">
 <label>Premio 3º</label><input id="to-p3" value="${esc(t?.p3||"")}">
 <p class="small">Solo salen los puestos con premio escrito; si los dejas vacíos, no aparece el apartado Premios.</p>
 <div class="row"><button class="btn" onclick="saveTournament('${id||""}')">${t?"Guardar cambios":"Crear torneo"}</button>
 <button class="btn ghost" onclick="closeModal()">Cancelar</button>
 ${t?`<button class="btn red" onclick="deleteTournament('${t.id}')">Borrar torneo</button>`:""}</div>`);
}
function saveTournament(id){
 if(!adminOnly())return;
 const title=$("#to-title").value.trim();if(!title){alert("Pon un título");return}
 const data={title,desc:$("#to-desc").value.trim(),when:$("#to-when").value,server:$("#to-server").value,
  format:$("#to-format").value,cap:+$("#to-cap").value||0,
  p1:$("#to-p1").value.trim(),p2:$("#to-p2").value.trim(),p3:$("#to-p3").value.trim()};
 if(id){const t=S.tournaments.find(x=>x.id===id);const dateChanged=t.when!==data.when;
  Object.assign(t,data);
  while(t.cap&&t.signups.length<t.cap&&t.waitlist.length)t.signups.push(t.waitlist.shift());
  if(dateChanged&&t.signups.length)
   notify("Cambio de fecha: "+title,"El torneo se mueve al "+new Date(data.when).toLocaleString("es-ES")+". Avisa a tu equipo.");}
 else{S.tournaments.unshift({id:uid(),signups:[],waitlist:[],invites:[],winner:"",...data});
  notify("Nuevo torneo: "+title,data.format+" en "+data.server+", el "+new Date(data.when).toLocaleString("es-ES")+".","Comunidad");}
 save();closeModal();VIEWS[tab]();
}
function deleteTournament(id){
 if(!adminOnly())return;
 if(confirm("¿Borrar este torneo?")){S.tournaments=S.tournaments.filter(t=>t.id!==id);save();closeModal();VIEWS[tab]()}}
function joinTournament(id){
 if(!needProfile())return;
 const t=S.tournaments.find(x=>x.id===id),team=myTeam();
 if((t.format==="5v5"||t.format==="6v6")&&!team){
  alert("Este torneo es por equipos: crea tu equipo o únete a uno primero.");go("equipos");return}
 const entry={name:t.format==="1v1"?S.profile.name:(team?.name||S.profile.name),rank:S.profile.rank};
 if(t.signups.some(s=>s.name===entry.name)){alert("Ya estáis apuntados.");return}
 if(t.cap&&t.signups.length>=t.cap){
  t.waitlist.push(entry);
  notify("Lista de espera: "+t.title,"Estás en el puesto "+t.waitlist.length+". Si alguien se retira, entras automáticamente.");}
 else{t.signups.push(entry);S.stats.tournaments++;
  notify("Apuntado a "+t.title,"Nos vemos el "+new Date(t.when).toLocaleString("es-ES")+".");}
 save();VIEWS[tab]();
}
function leaveTournament(id){
 const t=S.tournaments.find(x=>x.id===id);
 t.signups=t.signups.filter(s=>s.name!==S.profile.name&&s.name!==myTeam()?.name);
 t.waitlist=t.waitlist.filter(s=>s.name!==S.profile.name&&s.name!==myTeam()?.name);
 while(t.cap&&t.signups.length<t.cap&&t.waitlist.length){
  const up=t.waitlist.shift();t.signups.push(up);
  notify("¡Has entrado en "+t.title+"!","Se liberó un cupo y «"+up.name+"» subió de la lista de espera.");}
 save();VIEWS[tab]();
}
function closeTournament(id){
 if(!adminOnly())return;
 const t=S.tournaments.find(x=>x.id===id);
 if(!t.signups.length){alert("Todavía no hay apuntados.");return}
 modal(`<h2>🏆 Ganador de ${esc(t.title)}</h2>
 <p class="mut">Marca quién ganó: la victoria suma en su perfil${t.format==="1v1"?"":" y en el de su equipo"}.</p>
 ${t.signups.map(s=>`<div class="msgrow" onclick="setTournamentWinner('${t.id}','${esc(s.name).replace(/'/g,"\\'")}')">
   <span style="font-size:22px">🏆</span><b>${esc(s.name)}</b> ${rankImg(s.rank)}</div>`).join("")}
 <div class="row" style="margin-top:12px"><button class="btn ghost" onclick="closeModal()">Cancelar</button></div>`);
}
function setTournamentWinner(id,name){
 if(!adminOnly())return;
 const t=S.tournaments.find(x=>x.id===id);t.winner=name;
 if(t.format==="1v1"&&name===S.profile?.name)S.wins.solo++;
 if(t.format!=="1v1"){const team=S.teams.find(x=>x.name===name);
  if(team){team.wins++;if(team.members.some(m=>m&&m.name===S.profile?.name))S.wins.team++}}
 notify("🏆 "+name+" gana "+t.title,"Enhorabuena. Los premios se entregan según lo anunciado.","Comunidad");
 save();closeModal();VIEWS[tab]();
}

/* ---------------- TIER LIST ---------------- */
let tierSel=null,tierNext=null,tierFilter="Todos",tierSearch="";
let tierSaveState="idle",tierClearConfirm=false,tierVoteSel=null;
const TIER_COLORS={S:"#ff7f7f",A:"#ffbf7f",B:"#ffdf7f",C:"#bfff7f",D:"#7fbfff"};
VIEWS.tier=function(){
 normalizeTier();
 const lists=communityTierLists||(Object.values(S.tier).flat().length?1:0);loadCommunityTier();
 $("#main").innerHTML=`<h1 class="tier-title"><span class="ic">📋</span> Tier list del meta</h1>
 <p class="mut" style="margin:0">Coloca a los 55 héroes según cómo está el meta. Se guarda sola y cuenta en la de la comunidad.</p>
 <div class="tier-switch">
  <button class="${sub.tier==="mia"?"on":""}" onclick="sub.tier='mia';VIEWS.tier()">Mi tier list</button>
  <button class="${sub.tier==="comunidad"?"on":""}" onclick="sub.tier='comunidad';VIEWS.tier()">De la comunidad (${lists})</button>
 </div><div id="tierbody"></div>`;
 sub.tier==="mia"?renderMyTier():renderCommunityTier();
};
function fichaNameSize(name){const n=name.length;return n<=6?11:n<=9?10:n<=12?9:8}
function heroFicha(id,opts={}){
 const h=heroById(id);if(!h)return"";
 return `<div class="hficha ${opts.sel?"sel":""}" ${opts.drag?'draggable="true"':""}
   data-hero="${id}" title="${esc(h.name)} · ${h.role}"
   ${opts.drag?`ondragstart="event.dataTransfer.setData('text/plain','${id}')"`:''}
   onclick="${opts.onclick||""}">
  <img src="assets/heroes/${id}.png" alt="${esc(h.name)}" draggable="false">
  ${opts.votes?`<span class="votes">${opts.votes} voto${opts.votes>1?"s":""}</span>`:""}
  <div class="nm" style="font-size:${fichaNameSize(h.name)}px">${esc(h.name)}</div></div>`;
}
function tierBoardHtml(mode){
 const voteData=mode==="comunidad"?tierVoteData():null;
 const communityIds={S:[],A:[],B:[],C:[],D:[]};
 if(voteData)for(const id of Object.keys(voteData)){
  const d=voteData[id];
  const major=["S","A","B","C","D"].reduce((best,L)=>d.by[L]>d.by[best]?L:best,"S");
  communityIds[major].push(id);
 }
 for(const L of["S","A","B","C","D"])communityIds[L].sort((a,b)=>voteData[b].total-voteData[a].total);
 return `<div class="tier-board">${["S","A","B","C","D"].map(L=>{
  const ids=mode==="comunidad"?communityIds[L]:(S.tier[L]||[]);
  return `<div class="tier-row">
   <button class="tier-letter tier-${L}" ${mode==="mia"?`onclick="clickTier('${L}')" title="Colocar aquí el héroe elegido"`:""}>
    <span class="L">${L}</span><span class="n">${ids.length} héroe${ids.length===1?"":"s"}</span></button>
   <div class="tier-zone zone-${L}" data-tier="${L}"
    ${mode==="mia"?`ondragover="event.preventDefault();this.classList.add('over')"
     ondragleave="this.classList.remove('over')" ondrop="dropTier(event,'${L}')"
     onclick="clickTier('${L}')"`:""}>
    ${ids.map(id=>mode==="mia"
      ?heroFicha(id,{drag:true,sel:tierSel===id,onclick:`event.stopPropagation();pickHero('${id}')`})
      :heroFicha(id,{sel:tierVoteSel===id,votes:voteData[id].total,onclick:`selectTierVote('${id}')`})).join("")}
   </div></div>`}).join("")}</div>`;
}
function tierSavedHtml(){
 const st=tierSaveState;
 const inner=st==="saving"?`<span class="spinner"></span> Guardando…`
  :st==="saved"?"✓ Guardado automáticamente · ya cuenta en la de la comunidad"
  :st==="error"?"⚠ No se pudo guardar, inténtalo otra vez"
  :"Se guarda automáticamente al colocar héroes";
 return `<div class="tier-saved"><span class="st ${st==="idle"?"":st}">${inner}</span></div>`;
}
function renderMyTier(){
 normalizeTier();
 if(!$("#tierbody")){VIEWS.tier();return}
 const placed=new Set(Object.values(S.tier).flat());
 const pool=HEROES.filter(h=>!placed.has(h.id));
 const nextPool=tierFilter==="Todos"?pool:pool.filter(h=>h.role===tierFilter);
 if(!tierNext||placed.has(tierNext)||!nextPool.some(h=>h.id===tierNext))
  tierNext=nextPool.length?nextPool[Math.floor(Math.random()*nextPool.length)].id:null;
 const shownPool=tierSearch?pool.filter(h=>h.name.toLowerCase().includes(tierSearch.toLowerCase())):pool;
 const nx=tierNext?heroById(tierNext):null;
 $("#tierbody").innerHTML=`
 <div class="tier-layout">
  <div>${tierBoardHtml("mia")}${tierSavedHtml()}</div>
  <aside class="next-panel"><h3>Próximo héroe</h3>
   <div class="next-filters">${["Todos","Tanque","DPS","Support"].map(r=>
    `<button class="${tierFilter===r?"on":""}" onclick="tierFilter='${r}';tierNext=null;renderMyTier()">${r}</button>`).join("")}
   </div>
   ${nx?`<div class="next-card" draggable="true" title="Arrastra ${esc(nx.name)} a una fila S–D"
     ondragstart="event.dataTransfer.setData('text/plain','${nx.id}');event.dataTransfer.effectAllowed='move'"
     onclick="pickHero('${nx.id}')"><img src="assets/heroes/${nx.id}.png" alt="${esc(nx.name)}" draggable="false">
     <div class="nm">${esc(nx.name)}</div>
     <div class="role role-c-${nx.role}">${nx.role}</div></div>
    <p class="next-help">Arrástralo a una fila S–D o toca una fila para colocarlo. También puedes arrastrar cualquier héroe.</p>
    <p class="next-help"><b>${pool.length}</b> sin colocar</p>
    <button class="next-skip" onclick="skipNextHero()">Saltar</button>`
    :`<p class="next-help">🎉 ¡Todos los héroes de este filtro están colocados!</p>`}
  </aside>
 </div>
 <div class="spread" style="margin-top:20px"><h3 style="margin:0">Sin colocar (${pool.length})</h3>
  <input style="max-width:260px" placeholder="Buscar héroe…" value="${esc(tierSearch)}"
   oninput="tierSearch=this.value;renderMyTier();const i=document.querySelector('#tier-search');i.focus();i.setSelectionRange(i.value.length,i.value.length)" id="tier-search"></div>
 <div class="tier-pool" ondragover="event.preventDefault()" ondrop="dropTier(event,'')">
  ${shownPool.map(h=>heroFicha(h.id,{drag:true,sel:tierSel===h.id,onclick:`pickHero('${h.id}')`})).join("")
   ||'<span style="color:#9a9ab0;align-self:center">Ningún héroe así sin colocar.</span>'}
 </div>
 <div class="tier-foot">
  <span class="mut"><b>${placed.size}</b> de ${HEROES.length} héroes colocados</span>
  ${tierClearConfirm
   ?`<span class="confirm-inline">¿Borrar tu tier list entera?
      <button class="btn red" onclick="clearTier()">Sí, borrar</button>
      <button class="btn ghost" onclick="tierClearConfirm=false;renderMyTier()">No</button></span>`
   :`<button class="btn danger-ghost" onclick="tierClearConfirm=true;renderMyTier()">Borrar mi tier list</button>`}
 </div>`;
}
function skipNextHero(){
 const placed=new Set(Object.values(S.tier).flat());
 let pool=HEROES.filter(h=>!placed.has(h.id)&&h.id!==tierNext);
 if(tierFilter!=="Todos")pool=pool.filter(h=>h.role===tierFilter);
 tierNext=pool.length?pool[Math.floor(Math.random()*pool.length)].id:tierNext;
 renderMyTier();
}
function pickHero(id){tierSel=tierSel===id?null:id;renderMyTier()}
function moveHero(id,to){
 for(const L of["S","A","B","C","D"])S.tier[L]=(S.tier[L]||[]).filter(x=>x!==id);
 if(to)(S.tier[to]=S.tier[to]||[]).push(id);
 S.tierSaved=new Date().toLocaleTimeString("es-ES");
 tierSel=null;if(id===tierNext)tierNext=null;
 tierSaveState="saving";
 try{localStorage.setItem("maykzzzplay",JSON.stringify(S))}catch(e){tierSaveState="error"}
 renderChrome();renderMyTier();syncTier();
 if(tierSaveState==="saving")setTimeout(()=>{
  tierSaveState="saved";
  if(tab==="tier"&&sub.tier==="mia")renderMyTier();
 },500);
}
let lastTierDrop=0;
function dropTier(e,to){e.preventDefault();e.stopPropagation();lastTierDrop=Date.now();
 const id=e.dataTransfer.getData("text/plain");if(id)moveHero(id,to)}
function clickTier(L){if(Date.now()-lastTierDrop<350)return;const id=tierSel||tierNext;if(id)moveHero(id,L)}
function clearTier(){
 S.tier={};tierNext=null;tierSel=null;tierClearConfirm=false;tierVoteSel=null;syncTier();
 tierSaveState="saving";save();renderMyTier();
 setTimeout(()=>{tierSaveState="saved";if(tab==="tier"&&sub.tier==="mia")renderMyTier()},500);
}
let communityTierVotes=null,communityTierLists=0;
function tierVoteData(){
 if(communityTierVotes&&Object.keys(communityTierVotes).length)return communityTierVotes;
 const data={};
 for(const L of["S","A","B","C","D"])for(const id of(S.tier[L]||[])){
  data[id]=data[id]||{total:0,by:{S:0,A:0,B:0,C:0,D:0}};
  data[id].by[L]++;data[id].total++;
 }
 return data;
}
function selectTierVote(id){tierVoteSel=id;renderCommunityTier()}
function renderCommunityTier(){
 normalizeTier();
 const data=tierVoteData(),ids=Object.keys(data);
 if(!ids.length){
  $("#tierbody").innerHTML=`<div class="card" style="text-align:center;padding:34px 20px">
   <div style="font-size:52px">📋</div><h2 style="margin:8px 0">Todavía no hay tier lists guardadas</h2>
   <p class="mut">La de la comunidad sale de la media de todas las guardadas, cada héroe en su tier más votado.
   Haz la tuya y estrena el tier S.</p>
   <button class="btn" onclick="sub.tier='mia';VIEWS.tier()">Hacer mi tier list</button></div>`;
  return;
 }
 if(!tierVoteSel||!data[tierVoteSel]){
  tierVoteSel=[...ids].sort((a,b)=>{
   const ta=["S","A","B","C","D"].find(L=>data[a].by[L]),tb=["S","A","B","C","D"].find(L=>data[b].by[L]);
   return data[b].total-data[a].total||"SABCD".indexOf(ta)-"SABCD".indexOf(tb)})[0];
 }
 const h=heroById(tierVoteSel),d=data[tierVoteSel];
 const major=["S","A","B","C","D"].reduce((best,L)=>d.by[L]>d.by[best]?L:best,"S");
 const unplaced=HEROES.filter(x=>!data[x.id]);
 $("#tierbody").innerHTML=`
 <p class="mut">Media de las tier lists guardadas: cada héroe está en su tier más votado.
 Toca un héroe y arriba verás el porcentaje de votos en cada tier.</p>
 <div class="votes-box">
  <div class="votes-head"><img src="assets/heroes/${h.id}.png" alt="${esc(h.name)}">
   <div><div class="nm">${esc(h.name)}</div>
   <div class="sub"><span>${d.total} voto${d.total===1?"":"s"} · el mayor porcentaje ha votado</span>
    <span class="tier-square" style="background:${TIER_COLORS[major]}">${major}</span>
    <span>· ${h.role}</span></div></div></div>
  ${["S","A","B","C","D"].map(L=>{
   const pct=d.total?Math.round(d.by[L]/d.total*100):0,isMajor=L===major;
   return `<div class="vote-row">
    <span class="vote-lab" style="background:${TIER_COLORS[L]}">${L}</span>
    <span class="vote-track"><span class="vote-fill" style="display:block;width:${pct}%;background:${TIER_COLORS[L]};opacity:${isMajor?1:.45}"></span></span>
    <span class="vote-txt ${isMajor?"major":""}">${pct}% · ${d.by[L]} voto${d.by[L]===1?"":"s"}</span>
    ${isMajor?'<span class="vote-major">Mayoritario</span>':""}
   </div>`}).join("")}
 </div>
 ${tierBoardHtml("comunidad")}
 ${unplaced.length?`<h3 style="margin-top:20px">Sin votos (${unplaced.length})</h3>
  <div class="tier-pool">${unplaced.map(x=>heroFicha(x.id,{})).join("")}</div>`:""}`;
}

/* ---------------- JUEGO DIARIO, CARTAS, RETOS E INSIGNIAS ---------------- */

const HERO_CLASSIC={
"ana":["Femenino","Humano","Egipto","Overwatch",250,2016,"Dardo sedante"],
"anran":["Femenino","Humano","China","Overwatch",250,2026,"Llama danzante"],
"ashe":["Femenino","Humano","Estados Unidos",["Deadlock", "Talon"],250,2018,"Dinamita"],
"baptiste":["Masculino","Humano","Haití",["Overwatch", "Talon"],250,2019,"Campo de inmortalidad"],
"bastion":["Otro","Ómnico","Alemania","Overwatch",350,2016,"Reconfiguración"],
"brigitte":["Femenino","Humano","Suecia","Overwatch",250,2018,"Carga con escudo"],
"cassidy":["Masculino","Humano","Estados Unidos",["Overwatch", "Blackwatch"],250,2016,"Granada cegadora"],
"d-mon":["Femenino","Humano","Corea del Sur","MEKA",675,2026,"Barrera de energía"],
"d-va":["Femenino","Humano","Corea del Sur",["Overwatch", "MEKA"],675,2016,"Matriz de defensa"],
"doctrine":["Masculino","Humano","Zimbabue","Talon",250,2026,"Imbuir"],
"domina":["Femenino","Humano","India",["Vishkar", "Talon"],650,2026,"Matriz de barrera"],
"doomfist":["Masculino","Humano","Nigeria","Talon",525,2017,"Puño cohete"],
"echo":["Femenino","Ómnico","Suiza","Overwatch",225,2020,"Haz enfocado"],
"emre":["Masculino","Humano","Turquía",["Talon", "Overwatch"],250,2026,"Granada cibernética"],
"freja":["Femenino","Humano","Dinamarca",["Sin afiliación", "Overwatch"],225,2025,"Corriente ascendente"],
"genji":["Masculino","Humano","Japón",["Overwatch", "Blackwatch"],250,2016,"Desvío"],
"hanzo":["Masculino","Humano","Japón",["Sin afiliación", "Shimada"],250,2016,"Flecha sónica"],
"hazard":["Masculino","Humano","Escocia","Phreaks",650,2024,"Muro afilado"],
"hudson":["Masculino","Ómnico","Estados Unidos","Hudson Investigations",250,2026,"Paraguas blindado"],
"illari":["Femenino","Humano","Perú","Guerreros Inti",250,2023,"Helioterapia"],
"jetpack-cat":["Femenino","Otro","Gibraltar","Overwatch",200,2026,"Ronroneo"],
"junker-queen":["Femenino","Humano","Australia","Junkers",575,2022,"Grito de mando"],
"junkrat":["Masculino","Humano","Australia","Junkers",250,2016,"Mina de conmoción"],
"juno":["Femenino","Humano","Marte",["Overwatch", "Lucheng Interstellar"],225,2024,"Hiperanillo"],
"kiriko":["Femenino","Humano","Japón","Yokai",250,2022,"Suzu de protección"],
"lifeweaver":["Masculino","Humano","Tailandia",["El Colectivo", "Vishkar"],250,2023,"Agarre vital"],
"lucio":["Masculino","Humano","Brasil","Overwatch",225,2016,"Onda sonora"],
"mauga":["Masculino","Humano","Samoa","Talon",725,2023,"Arrollar"],
"mei":["Femenino","Humano","China","Overwatch",300,2016,"Muro de hielo"],
"mercy":["Femenino","Humano","Suiza","Overwatch",225,2016,"Resurrección"],
"mizuki":["Masculino","Humano","Japón",["Overwatch", "Hashimoto"],250,2026,"Cadena vinculante"],
"moira":["Femenino","Humano","Irlanda",["Talon", "Blackwatch"],225,2017,"Orbe biótico"],
"orisa":["Femenino","Ómnico","Nigeria","Overwatch",600,2017,"Fortificación"],
"pharah":["Femenino","Humano",["Egipto", "Canadá"],["Overwatch", "Helix Security"],225,2016,"Disparo de conmoción"],
"ramattra":["Masculino","Ómnico","Nepal",["Null Sector", "Shambali"],525,2022,"Vórtice voraz"],
"reaper":["Masculino","Humano","Estados Unidos",["Talon", "Blackwatch"],300,2016,"Forma espectral"],
"reinhardt":["Masculino","Humano","Alemania","Overwatch",700,2016,"Campo protector"],
"roadhog":["Masculino","Humano","Australia","Junkers",750,2016,"Garfio"],
"shion":["Femenino","Ómnico","Japón",["Hashimoto", "Talon"],250,2026,"Ejecución"],
"sierra":["Femenino","Humano","Estados Unidos",["Overwatch", "Helix Security"],250,2026,"Dron de anclaje"],
"sigma":["Masculino","Humano","Países Bajos","Talon",600,2019,"Agarre cinético"],
"sojourn":["Femenino","Humano","Canadá","Overwatch",225,2022,"Disparo inmovilizador"],
"soldado-76":["Masculino","Humano","Estados Unidos",["Sin afiliación", "Overwatch"],250,2016,"Campo biótico"],
"sombra":["Femenino","Humano","México","Talon",225,2016,"Baliza de translocación"],
"symmetra":["Femenino","Humano","India","Vishkar",275,2016,"Teletransportador"],
"torbjorn":["Masculino","Humano","Suecia",["Overwatch", "Gremio Ironclad"],300,2016,"Desplegar torreta"],
"tracer":["Femenino","Humano","Reino Unido","Overwatch",175,2016,"Traslación"],
"vendetta":["Femenino","Humano","Italia",["Sin afiliación", "Talon"],275,2025,"Corte volador"],
"venture":["Otro","Humano","Canadá","Wayfinder Society",250,2024,"Enterrarse"],
"widowmaker":["Femenino","Humano","Francia","Talon",225,2016,"Mina venenosa"],
"winston":["Masculino","Otro","Luna","Overwatch",625,2016,"Salto potenciado"],
"wrecking-ball":["Masculino","Otro","Luna","Junkers",725,2018,"Gancho garra"],
"wuyang":["Masculino","Humano","China","Overwatch",225,2025,"Ola guardiana"],
"zarya":["Femenino","Humano","Rusia","Overwatch",550,2016,"Barrera proyectada"],
"zenyatta":["Masculino","Ómnico","Nepal",["Sin afiliación", "Shambali"],250,2016,"Orbe de discordia"]
};
/* Adivina el héroe de hoy (mecánica tipo Overwatchdle Classic):
   cada intento revela género, rol, especie, origen, afiliación,
   salud y año. Verde coincide, amarillo a medias, rojo no.
   Salud = vida total 5v5 (tanques con su bonus de cola por roles). */
function classicOf(h){const d=HERO_CLASSIC[h.id]||[];
 return{gender:d[0]||"?",species:d[1]||"?",origin:d[2]||"?",affiliation:d[3]||"Sin afiliación",
  health:d[4]||0,year:d[5]||0,ability:d[6]||""}}
function normHeroName(s){return String(s||"").toLowerCase().normalize("NFD")
 .replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")}
function resolveHero(text){
 const n=normHeroName(text);if(!n)return null;
 return HEROES.find(h=>normHeroName(h.name)===n||normHeroName(h.id)===n)
  ||(()=>{const m=HEROES.filter(h=>normHeroName(h.name).startsWith(n));
    return m.length===1?m[0]:null})();
}
function classicMatch(guess,target){
 const g=[].concat(guess),t=[].concat(target);
 if(g.length===t.length&&g.every(v=>t.includes(v)))return"ok";
 if(g.some(v=>t.includes(v)))return"partial";
 return"bad";
}
function categoryRowsHtml(c,st,animate=true){
 const head=["Héroe","Género","Rol","Especie","Origen","Afiliación","Salud","Año"];
 if(!st.attempts.length)return '<p class="small">Escribe un héroe para empezar: cada casilla saldrá verde si coincide, amarilla si coincide a medias y roja si no.</p>';
 const tgt=classicOf(c.hero);
 const rows=st.attempts.map((a,ri)=>{
  const g=resolveHero(a.text);if(!g)return"";
  const d=classicOf(g);
  const cell=(val,match,arrow="")=>`<span class="cat-${match}" style="--d:${ri===st.attempts.length-1?0:0}s">${esc([].concat(val).join(" / "))}${arrow}</span>`;
  const num=(val,tval)=>cell(val,val===tval?"ok":"bad",val===tval?"":(tval>val?" ↑":" ↓"));
  return `<div class="cat-row${animate&&ri===st.attempts.length-1?" classic-new":""}">
   <span class="cat-hero"><img src="assets/heroes/${g.id}.png" alt="${esc(g.name)}"><b>${esc(g.name)}</b></span>
   ${cell(d.gender,classicMatch(d.gender,tgt.gender))}
   ${cell(g.role,g.role===c.hero.role?"ok":"bad")}
   ${cell(d.species,classicMatch(d.species,tgt.species))}
   ${cell(d.origin,classicMatch(d.origin,tgt.origin))}
   ${cell(d.affiliation,classicMatch(d.affiliation,tgt.affiliation))}
   ${num(d.health,tgt.health)}
   ${num(d.year,tgt.year)}
  </div>`}).join("");
 return `<div class="cat-grid"><div class="cat-row cat-head">${head.map(x=>`<span>${x}</span>`).join("")}</div>${rows}</div>`;
}
function classicClueHtml(c,st){
 const fails=st.attempts.filter(a=>!a.ok).length;
 if(fails<4)return `<div class="hint-row locked"><span class="bulb">🔒</span><span class="hlab">Pista final</span><span>Se desbloquea al cuarto fallo, para tu último intento (llevas ${fails})</span></div>`;
 const perks=((HERO_DATA[c.hero.id]||{}).p||[]).flat();
 const pool=[{lab:"Pista de habilidad",txt:"Una de sus habilidades es «"+classicOf(c.hero).ability+"»"},
  ...perks.map(p=>({lab:"Pista de perk",txt:"Una de sus perks es «"+p+"»"}))];
 const clue=pool[seeded(c.day+"-clue-"+c.hero.id,pool.length)()];
 return `<div class="hint-row"><span class="bulb">💡</span><span class="hlab">${clue.lab}</span><span>${esc(clue.txt)}</span></div>`;
}
function classicSuggest(inp){
 const box=document.querySelector("#classic-suggest");if(!box)return;
 const c=dailyChallenge(),st=getDailyState(c);
 const guessed=new Set(st.attempts.map(a=>resolveHero(a.text)?.id));
 const n=normHeroName(inp.value);
 if(!n){box.innerHTML="";box.style.display="none";return}
 const list=HEROES.filter(h=>!guessed.has(h.id)&&normHeroName(h.name).includes(n)).slice(0,8);
 box.innerHTML=list.map(h=>`<button type="button" onclick="pickClassic('${h.id}')">
  <img src="assets/heroes/${h.id}.png" alt=""><span>${esc(h.name)}</span><small>${esc(h.role)}</small></button>`).join("");
 box.style.display=list.length?"block":"none";
}
function pickClassic(id){
 const inp=document.querySelector("#daily-answer");if(!inp)return;
 inp.value=heroById(id)?.name||"";answerDaily();
}

let dailySlot=0;
const DAILY_TYPES=["pistas","ulti","mapa","mayor","habilidades","siluetas","categorias"];
function dailyChallenge(slot=dailySlot){
 const day=madridDay(),rnd=seeded(day+"-"+slot,100000);
 const base=daySeed(day)%DAILY_TYPES.length;
 const type=DAILY_TYPES[slot===0?base:(base+3)%DAILY_TYPES.length];
 if(type==="categorias"){
  const h=HEROES[rnd()%HEROES.length];
  return{day,slot,type,title:"Adivina el héroe de hoy",answer:h.name,hero:h,
   quote:"Escribe un héroe para empezar. Verde coincide, amarillo a medias, rojo no.",hints:[]};
 }
 if(type==="habilidades"||type==="siluetas"){
  const h=HEROES[rnd()%HEROES.length];
  const titles={habilidades:"¿De quién es esta habilidad?",siluetas:"Adivina la silueta"};
  return{day,slot,type,title:titles[type],answer:h.name,hero:h,quote:titles[type],
   hints:[["Rol","Es "+h.role],["Letras","Su nombre tiene "+h.name.replace(/[^a-záéíóú]/gi,"").length+" letras"],
    ["Final","Su nombre acaba en «"+h.name.slice(-1)+"»"],
    ["Ulti",h.ulti?"Su ulti es «"+h.ulti+"»":"Es un héroe reciente"]]};
 }
 if(type==="mayor"){
  const rounds=[],used=new Set();
  while(rounds.length<5){
   const a=HEROES[rnd()%HEROES.length];let b=HEROES[rnd()%HEROES.length];
   if(a.id===b.id||a.name.length===b.name.length)continue;
   const key=[a.id,b.id].sort().join("|");if(used.has(key))continue;used.add(key);
   rounds.push({a:a.id,b:b.id,answer:a.name.length>b.name.length?a.id:b.id});
  }
  return{day,slot,type,title:"¿Quién es mayor?",rounds};
 }
 if(type==="ulti"){
  const pool=HEROES.filter(h=>h.ulti),h=pool[rnd()%pool.length];
  return{day,slot,type,title:"¿De quién es esta ulti?",answer:h.name,hero:h,
   quote:"«"+h.ulti+"»",
   hints:[["Rol","Es "+h.role],
    ["Letras","Su nombre tiene "+h.name.replace(/[^a-záéíóú]/gi,"").length+" letras"],
    ["Final","Su nombre acaba en «"+h.name.slice(-1)+"»"],
    ["Nombre",h.name.includes(" ")?"Su nombre tiene más de una palabra":"Su nombre es una sola palabra"]]};
 }
 if(type==="mapa"){
  const m=MAPS[rnd()%MAPS.length];
  return{day,slot,type,title:"Adivina el mapa",answer:m,
   quote:"Un mapa de Overwatch… ¿cuál es?",
   hints:[["Letras","Su nombre tiene "+m.replace(/[^a-záéíóú]/gi,"").length+" letras"],
    ["Palabras","Son "+m.split(" ").length+" palabra(s)"],
    ["Final","Acaba en «"+m.slice(-1)+"»"],
    ["Número",/\d/.test(m)?"Su nombre lleva un número":"Su nombre no lleva números"]]};
 }
 const h=HEROES[rnd()%HEROES.length];
 return{day,slot,type,title:"Adivina el héroe por pistas",answer:h.name,hero:h,
  quote:"Es "+h.role+". ¿Quién es?",
  hints:[["Rol","Juega de "+h.role],
   ["Letras","Su nombre tiene "+h.name.replace(/[^a-záéíóú]/gi,"").length+" letras"],
   ["Final","Su nombre acaba en «"+h.name.slice(-1)+"»"],
   ["Ulti",h.ulti?"Su ulti es «"+h.ulti+"»":"Su nombre "+(h.name.includes(" ")?"tiene más de una palabra":"es una sola palabra")]]};
}
let dailyStates={};
function getDailyState(c){
 const k=c.day+"-"+c.slot;
 if(!dailyStates[k])dailyStates[k]={day:c.day,slot:c.slot,attempts:[],feedback:null,mayorAnswers:[]};
 return dailyStates[k];
}
function dailyResult(day,slot){
 const r=S.game.results[day];if(!r)return null;
 if(Array.isArray(r.games))return r.games[slot]||null;
 return slot===0?r:null;
}
function dailyPendingCount(){
 const day=madridDay();return [0,1].filter(i=>!dailyResult(day,i)).length;
}
function gameTotals(){
 const res=Object.values(S.game.results).flatMap(r=>Array.isArray(r.games)?r.games.filter(Boolean):[r]);
 return{solved:res.filter(r=>r.ok).length,played:res.length};
}
VIEWS.juego=function(){
 const pending=dailyPendingCount();
 $("#main").innerHTML=`<h1 class="game-title">🎮 Juego diario</h1>
 <p class="mut" style="margin:0">Dos retos nuevos cada día, sobres solo al completar los dos, de cartas según tu racha y retos semanales con insignias.</p>
 <div class="game-subtabs">
  <button class="${sub.juego==="reto"?"on":""}" onclick="sub.juego='reto';VIEWS.juego()"><span class="ic" style="color:#2fd6a3">🎮</span>Retos diarios${pending?`<span class="badge">${pending}</span>`:""}</button>
  <button class="${sub.juego==="coleccion"?"on":""}" onclick="sub.juego='coleccion';VIEWS.juego()"><span class="ic" style="color:#ffd23f">🃏</span>Colección${S.packs?`<span class="badge">${S.packs}</span>`:""}</button>
  <button class="${sub.juego==="retos"?"on":""}" onclick="sub.juego='retos';VIEWS.juego()"><span class="ic" style="color:#ff7ab6">◎</span>Retos semanales</button>
 </div><div id="gamebody"></div>`;
 ({reto:renderDaily,coleccion:renderCollection,retos:renderChallenges})[sub.juego]();
};
function leaderboardHtml(){
 const tot=gameTotals(),p=S.profile;
 const row=p?`<div class="lb-row me"><span class="lb-pos p1">1</span>
   <span style="min-width:0"><span class="lb-name">${esc(p.name)}</span>
   <span class="lb-meta">${rankImg(p.rank)} ${esc(p.rank)} · ${tot.solved}/${tot.played} aciertos</span></span>
   <span class="lb-pts"><span class="n">${S.game.points}</span> <span class="s">pts</span>
   <div class="s">🔥 ${S.game.streak} de racha</div></span></div>`
  :`<p class="mut">Crea tu perfil para guardar puntos, racha y sobres.</p>
    <button class="btn" onclick="openProfile()">Iniciar sesión</button>`;
 return `<aside class="card leaderboard"><h3><span class="ic">🏆</span> Clasificación</h3>
  <p class="small" style="margin:4px 0 10px">Por puntos totales del juego diario, toda la comunidad.</p>
  <div id="lb-community">${row}</div>
  <p class="small">Nuevo reto en <b data-cd="day">${countdown(nextMidnightMadrid())}</b> (00:00 hora española)</p>
 </aside>`;
}
function renderDaily(){
 const c=dailyChallenge(),res=dailyResult(c.day,c.slot),st=getDailyState(c),tot=gameTotals();
 const packsIfWin=(S.game.lastDay===madridDay(-1)?S.game.streak+1:1);
 const packsReward=packsIfWin>=3?3:packsIfWin;
 let body="";
 if(res){
  const abilityAnswer=c.type==="habilidades"&&c.hero
   ?`<div class="ability-answer"><img src="assets/abilities/${c.hero.id}.png" alt="Icono completo de la habilidad de ${esc(c.hero.name)}" onerror="this.src='assets/heroes/${c.hero.id}.png'">
     <div><b>${esc(c.hero.name)}</b><span>${c.hero.ulti?"Ulti: "+esc(c.hero.ulti):"Ulti de "+esc(c.hero.name)}</span></div></div>`
   :c.type==="siluetas"&&c.hero
   ?`<div class="silhouette-answer"><img src="assets/renders/${c.hero.id}.png" alt="${esc(c.hero.name)} a color, cuerpo entero">
     <div><b>${esc(c.hero.name)}</b></div></div>`
   :c.type==="categorias"&&c.hero
   ?`<div class="ability-answer"><img src="assets/heroes/${c.hero.id}.png" alt="${esc(c.hero.name)}">
     <div><b>${esc(c.hero.name)}</b><span>${esc(c.hero.role)} · ${classicOf(c.hero).health} de salud · ${classicOf(c.hero).year}</span></div></div>
     ${res.guesses?.length?categoryRowsHtml(c,{attempts:res.guesses.map(text=>({text}))},false):""}`:"";
  body=`<div class="game-done">${res.ok?"🎉 ¡Reto superado!":"💪 Hoy no ha podido ser"}${abilityAnswer}
   <div style="font-size:17px;font-weight:600" class="mut">${res.ok
     ?"Has ganado "+res.points+" puntos"+(res.packs?" y "+res.packs+" sobre(s) de cartas":"")+"."
     :"La respuesta era <b>"+esc(res.answer||c.answer||"")+"</b>. Has ganado "+res.points+" puntos."}</div>
   <div style="font-size:17px;margin-top:8px">Vuelve en <span class="cd" data-cd="day">${countdown(nextMidnightMadrid())}</span></div></div>
   ${res.packs?`<div class="packs-won">🎁 ¡Has ganado ${res.packs} sobre(s) de cartas!<br>
     <button class="btn" style="margin-top:12px" onclick="sub.juego='coleccion';VIEWS.juego()">Abrir mis sobres</button></div>`
    :S.packs?`<div class="packs-won">🎁 Tienes ${S.packs} sobre(s) por abrir.<br>
     <button class="btn" style="margin-top:12px" onclick="sub.juego='coleccion';VIEWS.juego()">Abrir mis sobres</button></div>`:""}
   ${isCreator()?'<div style="text-align:center"><button class="btn ghost" onclick="resetDaily()">Reiniciar juego diario de hoy · solo administrador</button></div>':""}`;
 }else if(c.type==="mayor"){
  const doneRounds=st.mayorAnswers.length;
  body=`<div class="quote">En cada ronda, toca el héroe con el nombre más largo. Acierta al menos 3 de 5 para llevarte los sobres.</div>
   ${st.feedback?`<div class="feedback ${st.feedback.ok?"ok":"bad"}">${esc(st.feedback.text)}</div>`:""}
   ${c.rounds.map((r,i)=>{
    const a=heroById(r.a),b=heroById(r.b),picked=st.mayorAnswers[i];
    const btn=h=>{
     let cls="";
     if(picked)cls=h.id===r.answer?"right":(picked===h.id?"wrong":"");
     return `<button class="${cls}" ${picked||i!==doneRounds?"disabled":""}
       onclick="answerMayor('${h.id}')">${esc(h.name)}${picked?`<span class="age">${h.name.length} letras</span>`:""}</button>`};
    return `<div class="mayor-round"><div class="rlab">Ronda ${i+1} de 5${i===doneRounds?" · tu turno":""}</div>
     <div class="mayor-pair">${btn(a)}${btn(b)}</div></div>`}).join("")}`;
 }else{
  const shown=Math.min(c.hints.length,st.attempts.length+1);
  const abilityRevealed=new Set([12,6,8,16,18,2,10,14,22,0,4,20,24,7,17,11,13,1,23,3,21,5,19,9,15]
   .slice(0,Math.min(25,(st.attempts.length+1)*5)));
  const visual=c.type==="habilidades"
   ?`<div class="ability-box"><img src="assets/abilities/${c.hero.id}.png" alt="Icono de habilidad" onerror="this.src='assets/heroes/${c.hero.id}.png'">
     <div class="ability-tiles">${Array.from({length:25},(_,i)=>`<span class="${abilityRevealed.has(i)?"off":""}"></span>`).join("")}</div></div>
     <p class="small">Ya se ve una parte del icono. Cada fallo retira más recuadros.</p>`
   :c.type==="siluetas"
   ?(()=>{const lv=Math.min(4,st.attempts.length),blur=[30,22,15,8,3][lv];
     return `<div class="silhouette-box${st.revealStarted?" revealing":""}">
      <img class="sil-color" src="assets/renders/${c.hero.id}.png" alt="${st.revealing?esc(c.hero.name)+" a color, cuerpo entero":""}">
      <img class="sil-black" src="assets/silhouettes/${c.hero.id}.png" alt="Silueta negra de cuerpo entero" style="filter:blur(${blur}px)"></div>
     <p class="small">${st.revealing?"¡Correcto! Era <b>"+esc(c.hero.name)+"</b>.":"Silueta negra de cuerpo entero. Cada fallo quita un poco de desenfoque."}</p>`})()
   :c.type==="categorias"?categoryRowsHtml(c,st):"";
  body=`<div class="quote">${esc(c.quote)}</div>${visual}
   ${c.type==="categorias"?classicClueHtml(c,st):c.hints.map((hint,i)=>i<shown
     ?`<div class="hint-row"><span class="bulb">💡</span><span class="hlab">${hint[0]}</span><span>${esc(hint[1])}</span></div>`
     :`<div class="hint-row locked"><span class="bulb">🔒</span><span class="hlab">${hint[0]}</span><span>Pista bloqueada — falla un intento para verla</span></div>`).join("")}
   <div class="attempts">${[0,1,2,3,4].map(i=>{
     const a=st.attempts[i];
     return `<span class="attempt ${a?(a.ok?"ok":"bad"):""}">${a?esc(a.text):"Intento "+(i+1)}</span>`}).join("")}</div>
   ${st.feedback&&!st.revealing?`<div class="feedback ${st.feedback.ok?"ok":"bad"}">${esc(st.feedback.text)}</div>`:""}
   ${st.revealing?"":c.type==="categorias"
    ?`<div class="answer-row classic-wrap">
      <input id="daily-answer" placeholder="Escribe el nombre del héroe…" autocomplete="off"
       oninput="classicSuggest(this)" onfocus="classicSuggest(this)"
       onkeydown="if(event.key==='Enter')answerDaily()">
      <div id="classic-suggest" class="classic-suggest" style="display:none"></div>
      <button class="btn" onclick="answerDaily()">Enviar</button>
     </div>
     <p class="small">Tienes 5 intentos. Al cuarto fallo se desbloquea la pista final (una habilidad o una perk) para tu último intento. Un nombre que no sea un héroe, o repetido, no gasta intento.</p>`
    :`<div class="answer-row">
    <input id="daily-answer" list="daily-options" placeholder="${c.type==="mapa"?"Escribe el mapa…":"Escribe el héroe…"}"
     autocomplete="off" onkeydown="if(event.key==='Enter')answerDaily()">
    <datalist id="daily-options">${(c.type==="mapa"?MAPS:HEROES.map(h=>h.name)).map(o=>`<option value="${esc(o)}">`).join("")}</datalist>
    <button class="btn" onclick="answerDaily()">Probar</button>
   </div>
   <p class="small">Tienes 5 intentos. Cada fallo desbloquea una pista.</p>`}`;
 }
 $("#gamebody").innerHTML=`
 <div class="game-stats">
  <div class="game-stat"><div class="val">${S.game.streak} 🔥</div><div class="lab">Racha</div></div>
  <div class="game-stat"><div class="val">${tot.solved}/${tot.played}</div><div class="lab">Aciertos</div></div>
  <div class="game-stat"><div class="val">${S.game.bestStreak||0}</div><div class="lab">Mejor racha</div></div>
  <div class="game-stat"><div class="val">${S.game.points}</div><div class="lab">Puntos</div></div>
 </div>
 <div class="game-layout">
  <div class="card challenge-card">
   <div class="row" style="margin-bottom:10px">${[0,1].map(i=>`<button class="btn ${dailySlot===i?"":"ghost"}" onclick="dailySlot=${i};renderDaily()">Juego ${i+1} · ${esc(dailyChallenge(i).title)}${dailyResult(c.day,i)?" ✓":""}</button>`).join("")}</div>
   <span class="tag org">🎮 ${esc(c.title)}</span>
   <h2>${esc(c.title)}</h2>
   <div class="challenge-meta">${new Date().toLocaleDateString("es-ES",{weekday:"long",day:"numeric",month:"long"})}
    · ${res?"completado":c.type==="mayor"?st.mayorAnswers.length+"/5 rondas":st.attempts.length+"/5 intentos"}</div>
   <div class="challenge-chips">
    <span class="chip">⏰ Reinicio 00:00 · Vuelve en <span class="cd" data-cd="day">${countdown(nextMidnightMadrid())}</span></span>
    ${dailyPendingCount()?`<span class="chip gold">🎁 Completa los dos juegos: ${packsReward} sobre(s)</span>`:""}
    ${S.packs?`<button class="chip packs" onclick="sub.juego='coleccion';VIEWS.juego()">🎴 ${S.packs} sobre(s) por abrir</button>`:""}
   </div>
   ${body}
  </div>
  ${leaderboardHtml()}
 </div>`;
 tickCountdowns();loadLeaderboard();
 const inp=$("#daily-answer");if(inp&&st.attempts.length)inp.focus();
}
function finishDaily(c,ok,points,attempts){
 const dayRes=S.game.results[c.day]&&Array.isArray(S.game.results[c.day].games)
  ?S.game.results[c.day]:{games:[null,null],packsAwarded:false};
 dayRes.games[c.slot]={ok,points,attempts,packs:0,answer:c.answer||""};
 if(c.type==="categorias"){
  const st=dailyStates[c.day+"-"+c.slot];
  if(st)dayRes.games[c.slot].guesses=st.attempts.map(a=>a.text);
 }
 S.game.results[c.day]=dayRes;S.game.points+=points;
 let packs=0;
 if(dayRes.games[0]&&dayRes.games[1]&&!dayRes.packsAwarded){
  dayRes.packsAwarded=true;
  if(dayRes.games.every(g=>g.ok)){
   S.game.streak=S.game.lastDay===madridDay(-1)?S.game.streak+1:1;
   packs=S.game.streak>=3?3:S.game.streak;S.packs+=packs;
   dayRes.games[c.slot].packs=packs;
  }else S.game.streak=0;
  S.game.lastDay=c.day;
 }
 S.game.bestStreak=Math.max(S.game.bestStreak||0,S.game.streak);
 notify(ok?"🎉 Juego superado":"Juego completado",
  "Has ganado "+points+" puntos"+(packs?" y "+packs+" sobre(s) por completar los dos":"")+".");
 checkBadges();save();if(packs>0)playSound("pack");renderDaily();
}
function answerDaily(){
 const c=dailyChallenge();if(dailyResult(c.day,c.slot))return;
 const inp=$("#daily-answer");let text=(inp?.value||"").trim();if(!text)return;
 const st=getDailyState(c);
 if(c.type==="categorias"){
  const g=resolveHero(text);
  if(!g){st.feedback={ok:false,text:"⚠️ «"+text+"» no es un héroe. No has gastado intento."};renderDaily();return}
  if(st.attempts.some(a=>resolveHero(a.text)?.id===g.id)){
   st.feedback={ok:false,text:"⚠️ Ya has probado con "+g.name+". No has gastado intento."};renderDaily();return}
  text=g.name;
 }
 const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"");
 const ok=norm(text)===norm(c.answer);
 if(st.revealing)return;
 st.attempts.push({text,ok});
 if(ok&&c.type==="siluetas"){
  /* Primero la transición silueta -> render a color; después reto superado y sobre */
  st.revealing=true;st.revealStarted=false;renderDaily();
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
   st.revealStarted=true;
   const box=document.querySelector(".silhouette-box");if(box)box.classList.add("revealing");
  }));
  const tries=st.attempts.length;
  setTimeout(()=>{st.revealing=false;st.revealStarted=false;
   if(!dailyResult(c.day,c.slot))finishDaily(c,true,Math.max(60,110-tries*10),tries)},1900);
  return;
 }
 if(ok){finishDaily(c,true,Math.max(60,110-st.attempts.length*10),st.attempts.length);return}
 if(st.attempts.length>=5){finishDaily(c,false,10,5);return}
 st.feedback={ok:false,text:c.type==="categorias"
  ?"❌ «"+text+"» no es. Te quedan "+(5-st.attempts.length)+" intentos."
   +(st.attempts.length===4?" Último intento: pista final desbloqueada 💡":"")
  :"❌ «"+text+"» no es. Te quedan "+(5-st.attempts.length)+" intentos y una pista nueva."};
 renderDaily();
}
function answerMayor(id){
 const c=dailyChallenge();if(dailyResult(c.day,c.slot))return;
 const st=getDailyState(c),round=c.rounds[st.mayorAnswers.length];if(!round)return;
 st.mayorAnswers.push(id);
 const correct=st.mayorAnswers.filter((x,i)=>x===c.rounds[i].answer).length;
 if(st.mayorAnswers.length>=5){
  c.answer=correct+" de 5 rondas";
  finishDaily(c,correct>=3,correct*20,5);return;
 }
 st.feedback={ok:id===round.answer,text:id===round.answer
  ?"✅ ¡Ese era el de nombre más largo! Llevas "+correct+" aciertos."
  :"❌ Era "+heroById(round.answer).name+". Llevas "+correct+" aciertos."};
 renderDaily();
}

/* ---------- Cartas ---------- */
const RARITIES=[["comun","Común",63,"#9fb3c8",5],["rara","Rara",25,"#3fa9f5",10],
 ["epica","Épica",9,"#b98cff",20],["legendaria","Legendaria",2.5,"#ffd23f",40],
 ["arte","Arte completo",0.5,"#ff7ab6",60]];
const rarityMeta=r=>RARITIES.find(x=>x[0]===r)||RARITIES[0];
function rollRarity(minIdx=0){let r=Math.random()*100;
 for(let i=0;i<RARITIES.length;i++){if(r<RARITIES[i][2])return Math.max(i,minIdx);r-=RARITIES[i][2]}return 4}
function assignedRarity(id){
 let h=0;for(const ch of id)h=(h*31+ch.charCodeAt(0))>>>0;
 let r=h%100;
 for(let i=0;i<RARITIES.length;i++){if(r<RARITIES[i][2])return RARITIES[i][0];r-=RARITIES[i][2]}
 return "arte";
}
function cardHtml(h,rarity,count){
 const meta=rarityMeta(rarity),idx=HEROES.indexOf(h)+1;
 const roleIcon={"Tanque":"🛡️","DPS":"⚔️","Support":"✚"}[h.role];
 return `<div class="pcard r-${rarity}" onmousemove="tiltCard(event,this)" onmouseleave="untiltCard(this)">
  <div class="pcard-in">
   <img class="blur-copy" src="assets/heroes/${h.id}.png" alt="">
   <img class="portrait" src="assets/heroes/${h.id}.png" alt="${esc(h.name)}">
   <div class="cname">${esc(h.name)}</div>
   <div class="role-hex" title="${h.role}">${roleIcon}</div>
   <div class="plate"><div class="rar">${rarity==="legendaria"||rarity==="arte"?"★ ":""}${meta[1]}</div>
    <div class="meta"><span class="role-c-${h.role}">${roleIcon} ${h.role}</span>
    <span>#${String(idx).padStart(2,"0")}/55</span>${count>1?`<span>×${count}</span>`:""}</div></div>
   <div class="holo"></div><div class="glare"></div>
  </div></div>`;
}
function backHtml(h,rarity){
 return `<div class="card-back r-${rarity}" onmousemove="tiltCard(event,this,true)" onmouseleave="untiltCard(this)">
  <div class="card-back-in">
   <div class="brand">Maykzzzplay</div>
   <img src="assets/logo.png" alt="">
   <div><div class="lock">🔒</div><div class="undisc">Sin descubrir</div></div>
  </div></div>`;
}
function tiltCard(e,el,soft=false){
 const r=el.getBoundingClientRect();
 const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 const max=soft?9:22;
 el.style.transform=`perspective(900px) rotateY(${(x-.5)*2*max}deg) rotateX(${(.5-y)*2*max}deg) scale(${soft?1.02:1.045})`;
 el.style.setProperty("--gx",x*100+"%");el.style.setProperty("--gy",y*100+"%");
 el.style.setProperty("--hx",x*100+"%");el.style.setProperty("--hy",y*100+"%");
 el.classList.add("tilting");
 const rc=getComputedStyle(el).getPropertyValue("--rc").trim();
 if(rc&&!soft)el.style.boxShadow=`0 18px 38px rgba(0,0,0,.55),0 0 30px ${rc}88`;
}
function untiltCard(el){
 el.style.transform="";el.style.boxShadow="";el.classList.remove("tilting");
}
function packHtml(withBadge=true){
 return `<div class="pack-stage">
  <div class="pack-ghost g1"></div><div class="pack-ghost g2"></div>
  <div class="pack"><span class="shine"></span>
   <div class="pt">Sobre de héroes</div>
   <img src="assets/logo.png" alt="Sobre MaykzzzPlay">
   <div class="pc">5 cartas</div>
   <div class="pb">La última es la mejor</div>
  </div>
  ${withBadge&&S.packs?`<span class="pack-badge">${S.packs}</span>`:""}
 </div>`;
}
function renderCollection(){
 const owned=Object.keys(S.collection).length,filter=sub.cards;
 const list=HEROES.filter(h=>{
  if(filter==="todas")return true;
  const c=S.collection[h.id];
  return (c?c.rarity:assignedRarity(h.id))===filter;
 });
 const counts={};RARITIES.forEach(r=>counts[r[0]]=
  HEROES.filter(h=>(S.collection[h.id]?.rarity||assignedRarity(h.id))===r[0]).length);
 $("#gamebody").innerHTML=`
 <div class="pack-panel">
  <div class="pack-kicker">Sobres por abrir</div>
  <div class="pack-title" style="font-size:40px">${S.packs} sobre(s)</div>
  ${packHtml()}
  <div><button class="btn btn-open-pack" ${S.packs?"":"disabled"} onclick="startOpenPack()">🎴 Abrir sobre</button></div>
  <p style="color:#b9c8dc;margin:14px auto 0;max-width:520px">5 cartas por sobre, la última siempre épica o mejor
  y todos los héroes con la misma probabilidad: común 63 %, rara 25 %, épica 9 %, legendaria 2,5 % y arte completo 0,5 %. Las duplicadas dan créditos para crear la carta que te falte.</p>
 </div>
 <div class="collection-head" style="margin-top:22px">
  <h2 style="margin:0">🃏 Mi colección</h2>
  <span class="credits-chip">✦ ${S.credits} créditos</span>
 </div>
 <div class="collection-stats">
  <div class="game-stat"><div class="val">${owned}/55</div><div class="lab">Cartas</div></div>
  <div class="game-stat"><div class="val">${S.opened}</div><div class="lab">Sobres abiertos</div></div>
  <div class="game-stat"><div class="val">${S.credits}</div><div class="lab">Créditos</div></div>
  <div class="game-stat"><div class="val">${55-owned}</div><div class="lab">Por descubrir</div></div>
 </div>
 <div class="collection-progress"><div style="width:${owned/55*100}%"></div></div>
 <div class="rarity-filters">
  <button class="${filter==="todas"?"on":""}" onclick="sub.cards='todas';renderCollection()">Todas (${owned})</button>
  ${RARITIES.map(r=>`<button class="${filter===r[0]?"on":""}" style="${filter===r[0]?"":"color:"+r[3]}"
   onclick="sub.cards='${r[0]}';renderCollection()">${r[1]}s (${counts[r[0]]})</button>`).join("")}
 </div>
 <div class="album">
 ${list.map(h=>{
  const c=S.collection[h.id],rarity=c?c.rarity:assignedRarity(h.id),meta=rarityMeta(rarity);
  const idx=HEROES.indexOf(h)+1;
  return `<div class="album-item">${c?cardHtml(h,rarity,c.count):backHtml(h,rarity)}
   <div class="aname">${esc(h.name)}</div>
   <div class="ameta" style="color:${meta[3]}">${meta[1]} · #${String(idx).padStart(2,"0")}/55${c&&c.count>1?" · ×"+c.count:""}</div>
   ${c?"":`<button class="craft" style="background:${meta[3]}" ${S.credits<meta[4]?"disabled":""}
     onclick="craftCard('${h.id}')">Crear · ${meta[4]} créditos</button>`}
  </div>`}).join("")||'<p class="mut">Ninguna carta de esta rareza.</p>'}
 </div>`;
}
let packState=null,craftConfirm="";
function startOpenPack(){
 if(S.packs<1)return;
 packState={phase:"sealed",cards:[],revealed:0};
 modal(`<div class="pack-kicker">Sobre de héroes</div>
  <div class="pack-title">¿Qué te tocará?</div>
  <p class="pack-sub">Toca el sobre para abrirlo. 5 cartas, la última es la mejor.</p>
  <button class="pack-tap" onclick="tearPack()" aria-label="Abrir el sobre">${packHtml(false)}</button>
  <div class="row" style="justify-content:center;margin-top:18px">
   <button class="btn ghost" onclick="closeModal()">Ahora no</button></div>`,"pack-mbox");
}
function tearPack(){
 if(!packState||packState.phase!=="sealed")return;
 packState.phase="tearing";playSound("open");
 const pack=document.querySelector(".pack-mbox .pack");
 if(pack)pack.classList.add("tearing");
 setTimeout(dealPack,640);
}
function dealPack(){
 if(!$("#modal").classList.contains("on"))return;
 if(S.packs<1){closeModal();return}
 S.packs--;S.opened++;
 const cards=[];
 for(let i=0;i<5;i++){
  const h=HEROES[Math.floor(Math.random()*HEROES.length)];
  const ri=rollRarity(i===4?2:0),rarity=RARITIES[ri][0];
  const dup=!!S.collection[h.id],credits=dup?ri+1:0;
  if(dup){S.collection[h.id].count++;S.credits+=credits;
   if(RARITIES.findIndex(r=>r[0]===S.collection[h.id].rarity)<ri)S.collection[h.id].rarity=rarity}
  else S.collection[h.id]={rarity,count:1};
  cards.push({h,rarity,dup,credits});
 }
 cards.sort((a,b)=>RARITIES.findIndex(r=>r[0]===a.rarity)-RARITIES.findIndex(r=>r[0]===b.rarity));
 packState={phase:"reveal",cards,revealed:0};
 checkBadges();save();renderPackReveal();
}
function renderPackReveal(){
 const {cards,revealed}=packState,all=revealed>=5;
 const last=cards[4],legendary=all&&(last.rarity==="legendaria"||last.rarity==="arte");
 modal(`<div class="pack-kicker">Sobre de héroes</div>
  <div class="pack-title">${all?"¡Esto te ha tocado!":"Carta "+Math.min(revealed+1,5)+" de 5"}</div>
  <p class="pack-sub">${all?"Pasa el ratón por encima para ver el brillo de cada carta."
   :"Toca la siguiente carta para darle la vuelta. La última es la mejor."}</p>
  <div class="reveal-row" id="reveal-row">${cards.map((c,i)=>{
   const flipped=i<revealed,isNext=i===revealed;
   const foot=!flipped?(isNext?(i===4?"⭐ La mejor… ¡tócame!":"Tócame"):"···")
    :c.dup?`<span class="flip-foot dup">Duplicada +${c.credits} créditos</span>`
    :`<span class="flip-foot new">¡Nueva en tu álbum!</span>`;
   const sparks=legendary&&i===4?Array.from({length:22},(_,k)=>
     `<span class="spark" style="left:${(k*41)%96}%;animation-delay:${(k%9)*.27}s"></span>`).join(""):"";
   return `<div class="flip-wrap" data-i="${i}">
    <div class="flip ${flipped?"flipped":""} ${isNext?"next":""}" data-flip="${i}" style="animation-delay:${i*.14}s"
     ${isNext?`onclick="revealNextCard()" role="button" aria-label="Revelar carta ${i+1}"`:""}>
     ${legendary&&i===4?'<div class="legend-rays"></div>':""}${sparks}
     <div class="flip-inner">
      <div class="flip-face">${backHtml(c.h,c.rarity)}</div>
      <div class="flip-face flip-back">${cardHtml(c.h,c.rarity,1)}
       ${flipped&&!c.dup?'<span class="badge-new">¡Nueva!</span>':""}</div>
     </div>
    </div>
    <div class="flip-foot">${typeof foot==="string"&&foot.startsWith("<")?foot:esc(foot)}</div>
   </div>`}).join("")}
  </div>
  ${all?`<p class="pack-sub">${cards.filter(c=>!c.dup).length} nueva(s) · ${
     cards.filter(c=>c.dup).length} duplicada(s) · te quedan ${S.packs} sobre(s)</p>
   <div class="row" style="justify-content:center">
    ${S.packs?`<button class="btn btn-open-pack" onclick="startOpenPack()">Abrir otro sobre</button>`:""}
    <button class="btn ghost" onclick="closeModal();renderCollection()">Ver álbum</button>
   </div>`
  :`<div class="row" style="justify-content:center;margin-top:14px">
     <button class="btn btn-open-pack" onclick="revealNextCard()">${revealed===4?"Revelar la última":"Revelar siguiente"}</button>
     <button class="btn" style="background:rgba(255,255,255,.1);color:#fff" onclick="revealAllCards()">Revelar todas</button>
    </div>`}`,"pack-mbox");
}
function revealNextCard(){
 if(!packState||packState.revealed>=5)return;
 const i=packState.revealed,c=packState.cards[i];
 playSound("flip");packState.revealed++;
 const wrap=document.querySelector(`.flip-wrap[data-i="${i}"]`);
 if(!wrap){renderPackReveal();return}
 const flip=wrap.querySelector(".flip");
 flip.classList.remove("next");flip.classList.add("flipped");
 flip.removeAttribute("onclick");flip.removeAttribute("role");
 const foot=wrap.querySelector(".flip-foot");
 foot.innerHTML=c.dup?`<span class="flip-foot dup">Duplicada +${c.credits} créditos</span>`
  :`<span class="flip-foot new">¡Nueva en tu álbum!</span>`;
 if(!c.dup){const b=document.createElement("span");b.className="badge-new";b.textContent="¡Nueva!";
  flip.querySelector(".flip-back").appendChild(b)}
 const next=document.querySelector(`.flip-wrap[data-i="${packState.revealed}"] .flip`);
 if(next){next.classList.add("next");next.setAttribute("onclick","revealNextCard()");
  const nf=next.closest(".flip-wrap").querySelector(".flip-foot");
  nf.textContent=packState.revealed===4?"⭐ La mejor… ¡tócame!":"Tócame"}
 const title=document.querySelector(".pack-mbox .pack-title");
 if(title)title.textContent=packState.revealed>=5?"¡Esto te ha tocado!":"Carta "+(packState.revealed+1)+" de 5";
 if(packState.revealed>=5)setTimeout(renderPackReveal,780);
}
function revealAllCards(){
 if(!packState)return;
 const step=()=>{if(packState.revealed<5){revealNextCard();setTimeout(step,260)}};
 step();
}
function craftCard(id){
 if(S.collection[id])return;
 const rarity=assignedRarity(id),meta=rarityMeta(rarity),h=heroById(id);
 if(S.credits<meta[4]){alert("Necesitas "+meta[4]+" créditos y tienes "+S.credits+". Abre sobres: las duplicadas dan créditos.");return}
 if(craftConfirm!==id){
  craftConfirm=id;
  modal(`<h2>Crear carta</h2>
   <div style="max-width:210px;margin:0 auto">${backHtml(h,rarity)}</div>
   <p class="mut" style="text-align:center">¿Crear la carta <b>${meta[1]}</b> de <b>${esc(h.name)}</b>
   por <b>${meta[4]} créditos</b>? Te quedarán ${S.credits-meta[4]}.</p>
   <div class="row" style="justify-content:center">
    <button class="btn" style="background:${meta[3]};color:#0b1220" onclick="craftCard('${id}')">Sí, crearla</button>
    <button class="btn ghost" onclick="craftConfirm='';closeModal()">Cancelar</button></div>`);
  return;
 }
 craftConfirm="";S.credits-=meta[4];S.collection[id]={rarity,count:1};
 checkBadges();save();closeModal();renderCollection();
  notify("🃏 Carta creada","Has creado la carta de "+h.name+" ("+meta[1]+").");
}
function renderChallenges(){
 const linked=S.profile?.battletag;
 $("#gamebody").innerHTML=`
 <div class="card" style="border-color:var(--org)">
  <p style="margin-top:0">⚠️ <b>Necesitas vincular tu cuenta de Battle.net y poner tu perfil en público para que se pueda verificar el reto.</b><br>
  <span class="small">Opciones &gt; Social &gt; Perfil de carrera &gt; Público. Nunca te pediremos tu contraseña;
  el inicio de sesión oficial de Blizzard llegará con las cuentas.</span></p>
  ${linked?`<p><span class="tag grn">✅ Battle.net vinculado</span> <b>${esc(linked)}</b>
    <a href="https://overwatch.blizzard.com/es-es/career/${encodeURIComponent(linked.replace("#","-"))}/" target="_blank" rel="noopener">Ver perfil de carrera</a></p>
    <div class="row"><button class="btn ghost" onclick="unlinkBattlenet()">Desvincular</button></div>`
   :`<div class="row"><input id="bt-link" style="max-width:270px" placeholder="Tu BattleTag#1234">
     <button class="btn blue" onclick="linkBattlenet()">Conectar con Battle.net</button></div>`}
 </div>
 <div class="spread"><h2>◎ Retos semanales</h2>
 ${isCreator()?'<button class="btn pur" onclick="editChallenge()">Crear reto · solo administrador</button>':""}</div>
 <div class="grid">${S.challenges.length?S.challenges.map(c=>`<div class="card hoverable">
   <h3>${esc(c.title)}</h3>
   <p class="mut">Progreso: <b>${c.progress}/${c.goal}</b> · Recompensa: +${c.reward} sobre(s)</p>
   <div class="bar"><div style="width:${Math.min(100,c.progress/c.goal*100)}%"></div></div>
   <div class="row" style="margin-top:12px">
   ${c.done?'<span class="tag grn">Completado 🎉</span>'
     :`<button class="btn pur" onclick="bumpChallenge('${c.id}')">Comprobar ahora</button>`}
   ${isCreator()?`<button class="btn ghost" onclick="deleteChallenge('${c.id}')">Borrar</button>`:""}
   </div></div>`).join("")
  :'<div class="card"><p class="mut">Sin retos esta semana.</p></div>'}</div>
 <h2>🏅 Insignias (${badges().filter(b=>b.got).length}/${badges().length})</h2>
 <div class="ach">${badges().map(b=>`<div class="${b.got?"got":""}" title="${esc(b.desc)}">
   <div class="ic">${b.icon}</div><div class="lvl lvl-${b.level.toLowerCase()}">${b.level}</div>
   <b>${esc(b.name)}</b><div class="small">${esc(b.desc)}</div>
   <div class="small">${Math.min(b.value,b.goal)}/${b.goal}</div></div>`).join("")}</div>`;
}
function linkBattlenet(){
 if(!needProfile())return;
 const bt=$("#bt-link").value.trim();
 if(!bt.includes("#")){alert("Escribe tu BattleTag completo, con # y número.");return}
 S.profile.battletag=bt;
 notify("Battle.net vinculado","Cuenta "+bt+" vinculada. Pon tu perfil de carrera en público para verificar los retos.");
 save();renderChallenges();
}
function unlinkBattlenet(){if(confirm("¿Desvincular tu Battle.net? Los retos de partidas quedarán bloqueados.")){
 S.profile.battletag="";save();renderChallenges()}}
function bumpChallenge(id){
 const c=S.challenges.find(x=>x.id===id);
 if(!S.profile?.battletag){alert("Primero vincula tu Battle.net y pon tu perfil en público.");return}
 c.progress=Math.min(c.goal,c.progress+1);
 if(c.progress>=c.goal&&!c.done){c.done=true;S.packs+=c.reward;S.stats.challengesDone++;
  notify("Reto completado: "+c.title,"Has ganado "+c.reward+" sobre(s) extra. 🎴");}
 checkBadges();save();renderChallenges();
}
function editChallenge(){
 if(!adminOnly())return;
 modal(`<h2>Crear reto semanal</h2>
 <label>Reto</label><input id="ch-title" placeholder="Ej.: Gana 5 partidas esta semana">
 <div class="grid2"><div><label>Objetivo</label><input type="number" id="ch-goal" value="5" min="1"></div>
 <div><label>Sobres de recompensa</label><input type="number" id="ch-reward" value="1" min="1"></div></div>
 <p class="small">Se verifica con el perfil público de Battle.net (victorias totales; Blizzard no publica rachas ni historial).</p>
 <div class="row"><button class="btn pur" onclick="saveChallenge()">Crear reto</button>
 <button class="btn ghost" onclick="closeModal()">Cancelar</button></div>`);
}
function saveChallenge(){
 if(!adminOnly())return;
 const title=$("#ch-title").value.trim();if(!title){alert("Pon el reto");return}
 S.challenges.unshift({id:uid(),title,goal:+$("#ch-goal").value||5,progress:0,reward:+$("#ch-reward").value||1,done:false});
 notify("Nuevo reto semanal",title+" · Recompensa: sobres extra.","Comunidad");
 save();closeModal();sub.juego="retos";go("juego");
}
function deleteChallenge(id){
 if(!adminOnly())return;S.challenges=S.challenges.filter(c=>c.id!==id);save();renderChallenges()}
function badges(){
 const cards=Object.keys(S.collection).length;
 const fams=[
  ["◎","Retos",S.stats.challengesDone,[2,5,10],"retos semanales completados"],
  ["💞","Dúo",S.duo.matches.length,[1,10,25],"matches en Buscar dúo"],
  ["🔥","Racha",Math.max(S.game.streak,S.game.bestStreak||0),[3,7,30],"días seguidos de juego diario"],
  ["🃏","Colección",cards,[10,25,55],"cartas distintas"],
  ["🏆","Torneos",S.stats.tournaments,[1,3,5],"torneos en los que te has apuntado"],
  ["⚔️","Victorias",S.wins.solo+S.wins.team,[5,100,250],"victorias registradas"],
  ["💬","Comunidad",S.chat.length+S.messages.filter(m=>m.from===S.profile?.name).length+S.stats.community,[5,150,400],"mensajes en chat y privados"],
  ["🟣","Sub Twitch",subState().months||0,[1,5,12],"meses suscrito a Maykzzz en Twitch (estimado en la web)"]];
 const levels=["Bronce","Plata","Oro"],out=[];
 fams.forEach(([icon,name,value,goals,desc])=>goals.forEach((goal,i)=>
  out.push({icon,name:name+" "+goal,level:levels[i],value,goal,desc:goal+" "+desc,got:value>=goal})));
 return out;
}
function checkBadges(){
 const now=badges().filter(b=>b.got).map(b=>b.name);
 now.filter(n=>!S.seenBadges.includes(n)).forEach(n=>
  S.notices.unshift({id:uid(),title:"🏅 Insignia desbloqueada: "+n,body:"La tienes en Juego · Retos semanales y en tu perfil.",at:Date.now(),read:false,scope:"Para ti"}));
 S.seenBadges=now;
}

/* ---------------- SORTEOS ---------------- */
let giveawayClosing="",giveawayDeleting="",finishedOpen=false,giveawayImgDraft="";
const TWITCH_ICON=`<svg class="tw-ic" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M4.3 2 2 6.6v13.2h5.4V22h3l2.2-2.2h4.1L22 14.5V2H4.3zm15.9 11.4-3 3h-5.1l-2.3 2.3v-2.3H4.6V3.8h15.6v9.6zM16.9 7.4h-2v5h2v-5zm-5.2 0h-2v5h2v-5z"/></svg>`;
function giveawayAdmin(){return isAdmin()}
VIEWS.sorteos=function(){
 if(!AUTH.checked)loadAuth();
 const active=S.giveaways.filter(g=>!g.winner),done=S.giveaways.filter(g=>g.winner);
 $("#main").innerHTML=`<div class="giveaway-panel"><div class="giveaway-in">
  <div class="giveaway-head">
   <div><h1>🎁 Sorteos</h1>
   <p>Visible para todo el mundo. Participan automáticamente todos los suscriptores de Twitch, sin meter nombre ni formulario.</p></div>
   ${giveawayAdmin()?`<button class="pill-btn pill-twitch" onclick="editGiveaway()">+ Crear sorteo</button>`:""}
  </div>
  ${active.length?active.map(g=>{
   const ended=new Date(g.ends)<=new Date();
   return `<div class="giveaway-card">
    ${g.img?`<img class="giveaway-img" src="${g.img}" alt="${esc(g.prize)}">`
     :`<div class="giveaway-placeholder"><img src="assets/logo.png" alt=""><span class="gift">🎁</span></div>`}
    <div class="giveaway-body">
     <div class="giveaway-tags"><span class="chip-subs">Subs de Twitch</span>
      <span class="giveaway-state ${ended?"ended":""}"><span class="dot"></span>${ended?"Plazo terminado":"Activo"}</span></div>
     <div class="giveaway-prize">${esc(g.prize)}</div>
     ${g.desc?`<p class="giveaway-desc">${esc(g.desc)}</p>`:""}
     <div class="giveaway-count" data-cd="${new Date(g.ends).getTime()}">${countdown(new Date(g.ends))}</div>
     <div class="giveaway-ends">Termina el ${new Date(g.ends).toLocaleString("es-ES",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})}</div>
     <p class="giveaway-who">Participan todos los suscriptores de Twitch.</p>
     <p class="giveaway-how">No tienes que apuntarte a nada: si estás suscrito cuando termine el plazo, entras automáticamente en el sorteo.</p>
     <a class="pill-btn pill-subscribe" href="https://www.twitch.tv/maykzzzplay" target="_blank" rel="noopener">${TWITCH_ICON} Suscribirme en Twitch</a>
     ${giveawayAdmin()?`<div class="giveaway-admin">
       <button class="pill-btn pill-close" onclick="giveawayClosing='${g.id}';VIEWS.sorteos()">🏆 Cerrar sorteo</button>
       ${giveawayDeleting===g.id
        ?`<span class="confirm-inline" style="color:#fff">¿Eliminar este sorteo?
           <button class="btn red" onclick="deleteGiveaway('${g.id}')">Sí, seguro</button>
           <button class="btn ghost" onclick="giveawayDeleting='';VIEWS.sorteos()">No</button></span>`
        :`<button class="btn btn-delete-giveaway" onclick="giveawayDeleting='${g.id}';VIEWS.sorteos()">🗑 Eliminar sorteo</button>`}
      </div>
      ${giveawayClosing===g.id?`<div class="winner-form">
        <label style="color:#fff;margin-top:0">Ganador (de tu lista de subs de Twitch)</label>
        <input id="gv-winner" placeholder="El sub que ha ganado" autocomplete="off">
        <div class="row" style="margin-top:12px">
         <button class="pill-btn pill-winner" onclick="closeGiveaway('${g.id}')">🏆 Cerrar y publicar ganador</button>
         <button class="pill-btn pill-notyet" onclick="giveawayClosing='';VIEWS.sorteos()">Todavía no</button>
        </div></div>`:""}`:""}
    </div></div>`}).join("")
   :`<div class="giveaway-card"><div class="giveaway-placeholder"><img src="assets/logo.png" alt=""><span class="gift">🎁</span></div>
     <div class="giveaway-body"><span class="chip-subs">Subs de Twitch</span>
     <div class="giveaway-prize">Sin sorteo activo</div>
     <p class="giveaway-how">El sorteo mensual para subs aparecerá aquí. Participan todos los suscriptores de Twitch automáticamente.</p>
     <a class="pill-btn pill-subscribe" href="https://www.twitch.tv/maykzzzplay" target="_blank" rel="noopener">${TWITCH_ICON} Suscribirme en Twitch</a>
     </div></div>`}
  ${done.length?`<button class="pill-btn finished-toggle ${finishedOpen?"open":""}" onclick="finishedOpen=!finishedOpen;VIEWS.sorteos()">
     <span>🏆 Sorteos finalizados <span class="n">(${done.length})</span></span><span class="chev">▾</span></button>
   <div class="finished-list ${finishedOpen?"open":""}">${done.map(g=>`
    <div class="finished-row">
     ${g.img?`<img class="finished-thumb" src="${g.img}" alt="">`:'<span class="finished-ph">🎁</span>'}
     <span><span class="finished-title">${esc(g.prize)}</span>
      <span class="finished-winner" style="display:block">🏆 ${esc(g.winner)}</span>
      <span class="finished-date" style="display:block">${new Date(g.winnerAt||g.ends).toLocaleDateString("es-ES",{day:"numeric",month:"long",year:"numeric"})}</span></span>
    </div>`).join("")}</div>`:""}
 </div></div>`;
 tickCountdowns();
};
function editGiveaway(){
 if(!adminOnly())return;
 giveawayImgDraft="";
 modal(`<h2>Crear sorteo</h2>
 <label>Premio</label><input id="gv-prize" placeholder="Ej.: Pase de batalla de la temporada">
 <label>Descripción (opcional)</label><textarea id="gv-desc" placeholder="Qué se sortea, cuándo se anuncia el ganador…"></textarea>
 <label>Imagen del premio (opcional)</label><input type="file" accept="image/*" onchange="loadGiveawayImg(event)">
 <div id="gv-imgbox"></div>
 <label>Termina</label><input type="datetime-local" id="gv-ends" value="${new Date(Date.now()+30*864e5).toISOString().slice(0,16)}">
 <p class="small">Participan automáticamente todos tus suscriptores de Twitch. Al cerrar, escribes el ganador de tu lista de subs.</p>
 <div class="row"><button class="btn pur" onclick="saveGiveaway()">Crear sorteo</button>
 <button class="btn ghost" onclick="closeModal()">Cancelar</button></div>`);
}
function loadGiveawayImg(ev){
 const f=ev.target.files[0];if(!f)return;
 const img=new Image();
 img.onload=()=>{
  const c=document.createElement("canvas"),max=720,sc=Math.min(1,max/Math.max(img.width,img.height));
  c.width=img.width*sc;c.height=img.height*sc;
  c.getContext("2d").drawImage(img,0,0,c.width,c.height);
  giveawayImgDraft=c.toDataURL("image/jpeg",.85);
  $("#gv-imgbox").innerHTML=`<img src="${giveawayImgDraft}" style="width:100%;height:128px;object-fit:cover;border-radius:6px;margin-top:10px" alt="">`;
 };
 img.src=URL.createObjectURL(f);
}
function saveGiveaway(){
 if(!adminOnly())return;
 const prize=$("#gv-prize").value.trim();if(!prize){alert("Pon el premio");return}
 S.giveaways.unshift({id:uid(),prize,desc:$("#gv-desc").value.trim(),img:giveawayImgDraft,
  ends:$("#gv-ends").value,winner:"",winnerAt:0});
 notify("🎁 Nuevo sorteo para subs",prize+" · Participan todos los suscriptores de Twitch.","Comunidad");
 save();closeModal();VIEWS.sorteos();
}
function closeGiveaway(id){
 if(!adminOnly())return;
 const g=S.giveaways.find(x=>x.id===id);
 const w=($("#gv-winner")?.value||"").trim();
 if(!w){alert("Escribe el nombre del ganador de tu lista de subs.");return}
 g.winner=w;g.winnerAt=Date.now();giveawayClosing="";finishedOpen=true;
 notify("🏆 Sorteo finalizado","Ganador de «"+g.prize+"»: "+w,"Comunidad");
 save();VIEWS.sorteos();
}
function deleteGiveaway(id){
 if(!adminOnly())return;
 S.giveaways=S.giveaways.filter(g=>g.id!==id);giveawayDeleting="";
 save();VIEWS.sorteos();
}

/* ---------------- AVISOS ---------------- */
VIEWS.avisos=function(){
 // Máximo 15 nuevos y 15 leídos; de los leídos se borra el más antiguo.
 const sorted=[...S.notices].sort((a,b)=>(b.at||0)-(a.at||0));
 let news=sorted.filter(n=>!n.read).slice(0,15);
 let read=sorted.filter(n=>n.read).slice(0,15);
 const keep=new Set([...news,...read].map(n=>n.id));
 if(S.notices.length!==keep.size){S.notices=S.notices.filter(n=>keep.has(n.id));
  try{localStorage.setItem("maykzzzplay",JSON.stringify(S))}catch(e){}}
 const item=n=>`<div class="card ${n.read?"":"notice-new"}" style="margin-bottom:10px">
  <div class="spread"><b>${esc(n.title)}</b>
  <span class="chiprow"><span class="tag ${n.scope==="Comunidad"?"blue":"org"}">${esc(n.scope||"Para ti")}</span>
  ${n.read?"":'<span class="tag red">Nuevo</span>'}</span></div>
  <p class="mut" style="margin:6px 0">${esc(n.body)}</p>
  <div class="small">${new Date(n.at).toLocaleString("es-ES")}</div></div>`;
 $("#main").innerHTML=`<h1>🔔 Avisos</h1>
 <details class="fold" open><summary><span class="fold-arrow">▸</span> Nuevos (${news.length})</summary>
  <div class="fold-body">${news.map(item).join("")||'<p class="mut">Nada nuevo.</p>'}</div></details>
 <details class="fold"><summary><span class="fold-arrow">▸</span> Ya leídos (${read.length})</summary>
  <div class="fold-body">${read.map(item).join("")||'<p class="mut">Nada por aquí.</p>'}</div></details>`;
 setTimeout(()=>{if(tab==="avisos"){S.notices.forEach(n=>n.read=true);
  const rd=[...S.notices].sort((a,b)=>(b.at||0)-(a.at||0)).slice(0,15);
  S.notices=rd;save()}},900);
};

/* ---------------- BUSCAR DÚO ---------------- */
function duoPendingCount(){return (S.duo.received||[]).length}
function duoMatchesBadgeHtml(){const n=duoPendingCount();
 return `<span class="badge" id="duoMatchesBadge" title="Matches recibidos pendientes"${n?"":' style="display:none"'}>${n}</span>`}
function refreshDuoMatchesBadge(){const b=document.querySelector("#duoMatchesBadge");
 if(b){const n=duoPendingCount();b.textContent=n;b.style.display=n?"":"none"}}
VIEWS.duo=function(){
 $("#main").innerHTML=`<h1>💞 Buscar dúo</h1>
 <div class="tabs">
  <button class="${sub.duo==="buscar"?"on":""}" onclick="sub.duo='buscar';VIEWS.duo()">Buscar dúo</button>
  <button class="${sub.duo==="flash"?"on":""}" onclick="sub.duo='flash';VIEWS.duo()">⚡ Flash</button>
  <button class="${sub.duo==="matches"?"on":""}" onclick="sub.duo='matches';VIEWS.duo()">Matches${duoMatchesBadgeHtml()}</button>
  <button class="${sub.duo==="ajustes"?"on":""}" onclick="sub.duo='ajustes';VIEWS.duo()">Ajustes</button>
 </div><div id="duobody"></div>`;
 ({buscar:renderDuoSearch,flash:renderDuoFlash,matches:renderDuoMatches,ajustes:renderDuoSettings})[sub.duo]();
};
const DUO_DAYS=["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"];
const DUO_SLOTS=["Mañana","Tarde","Noche","Madrugada"];
function duoHoursText(){
 const h=S.duo.hours||{},parts=[];
 for(const slot of DUO_SLOTS){
  const days=DUO_DAYS.filter(d=>(h[d]||[]).includes(slot));
  if(days.length===7)parts.push("Lun-Dom: "+slot.toLowerCase());
  else if(days.length)parts.push(days.join(", ")+": "+slot.toLowerCase());
 }
 return parts.join(" · ");
}
function duoProfile(){
 const p=S.profile||{};
 return{name:p.name||"Jugador",rank:S.duo.rank||p.rank||"Sin rango",role:S.duo.myRole||p.role||"DPS",
  server:S.duo.server||p.server||"Europa",battletag:S.duo.battletag||p.battletag||"",
  discord:p.discord||"",heroes:p.heroes||[]};
}
function duoCardMe(){
 const p=S.profile;
 if(!p)return`<div class="card"><p class="mut">Conéctate con Twitch o Battle.net para crear tu tarjeta de Buscar dúo.</p>
  <button class="btn" onclick="openLogin()">Iniciar sesión</button></div>`;
 const d=duoProfile();
 const main=HEROES.find(h=>h.name.toLowerCase()===(d.heroes[0]||"").toLowerCase());
 const flash=S.duo.flashUntil>Date.now();
 const shownName=S.duo.showNumber&&d.battletag?d.battletag:(d.battletag||d.name).split("#")[0];
 return`<div class="duo-me">
  <h2 class="duo-me-title">Así te ven los demás</h2>
  <p class="mut" style="text-align:center">Esta es tu carta. Así la verán las personas que encajan contigo.</p>
  <div class="card duocard">
   <img class="av" src="assets/${main?"heroes/"+main.id:"logo"}.png" alt="">
   <h3>${esc(shownName.toUpperCase())}</h3>
   <p class="duo-meta"><span>◎ ${esc(d.server)}</span><span class="duo-plat">${esc(S.duo.platform)}</span>
    <span class="role-c-${esc(d.role)}">◎ ${esc(d.role)}</span>
    <span>${rankImg(d.rank)} ${esc(d.rank)}</span></p>
   <p class="mut">${S.duo.voiceMode==="Sin voz"?"🔇 Sin voz":"🎙️ "+esc(S.duo.voiceMode||"Juega con voz")}</p>
   ${d.heroes.length?`<div class="chiprow" style="justify-content:center">${d.heroes.slice(0,3).map(n=>{
     const hh=HEROES.find(x=>x.name.toLowerCase()===n.toLowerCase());
     return `<span class="schip">${hh?`<img src="assets/heroes/${hh.id}.png" alt="">`:""}⭐ ${esc(n)}</span>`}).join("")}</div>`:""}
   ${S.duo.presentation?`<p class="mut">«${esc(S.duo.presentation)}»</p>`:""}
   ${duoHoursText()?`<p class="mut">🕐 ${esc(duoHoursText())}</p>`:""}
   <p class="small">Te muestras como: ${esc((S.duo.roles||[]).join(", ")||d.role)} · ${esc((S.duo.modes||[]).join(" · "))}</p>
   ${S.duo.hidden?'<span class="tag red">Tarjeta oculta · no apareces</span>':""}
   ${flash?'<span class="tag grn">🟢 Jugando ahora · Flash activo</span>':""}
  </div></div>`;
}
let duoDeck=[],duoDeckIdx=0,duoSearching=false,duoActing=false;
function duoRoleEs(r){return r==="Support"?"Apoyo":r==="Tanque"?"Tanque":"Daño"}
function duoHoursOverlap(m){
 const mine=S.duo.hours||{},theirs=m.hours||{};let n=0;
 for(const d of DUO_DAYS)for(const s of DUO_SLOTS)
  if((mine[d]||[]).includes(s)&&(theirs[d]||[]).includes(s))n++;
 return n;
}
function duoRankDiff(m){
 const a=RANKS.indexOf(S.duo.rank||S.profile?.rank),b=RANKS.indexOf(m.rank);
 return a<0||b<0?9:Math.abs(a-b);
}
function duoCompat(m){
 const d=duoProfile();let pct=20;
 if(m.server===d.server)pct+=30;
 if(m.platform&&m.platform===S.duo.platform)pct+=20;
 pct+=Math.min(20,duoHoursOverlap(m)*4);
 pct+=Math.max(0,10-duoRankDiff(m)*3);
 return Math.min(99,pct);
}
function duoSortDeck(list){
 const d=duoProfile();
 // Prioridad pedida: servidor > plataforma > horario > rango.
 return list.sort((a,b)=>
  ((b.server===d.server)-(a.server===d.server))||
  ((b.platform===S.duo.platform)-(a.platform===S.duo.platform))||
  (duoHoursOverlap(b)-duoHoursOverlap(a))||
  (duoRankDiff(a)-duoRankDiff(b))||
  ((b.flashUntil>Date.now())-(a.flashUntil>Date.now())));
}
function duoHeroImg(name,cls){
 const h=HEROES.find(x=>x.name.toLowerCase()===String(name||"").toLowerCase());
 return `<img class="${cls}" src="assets/${h?"heroes/"+h.id:"logo"}.png" alt="">`;
}
function duoSwipeCard(m,behind){
 const d=duoProfile(),pct=duoCompat(m),overlap=duoHoursOverlap(m);
 const myHero=(d.heroes||[])[0],theirHero=(m.heroes||[])[0];
 const combos=(d.role!==m.role)?"Vuestros roles se complementan: "+duoRoleEs(d.role)+" + "+duoRoleEs(m.role)
  :"Sin combos claros entre vuestros héroes";
 return `<article class="duo-swipe-card ${behind?"behind":"top"}" ${behind?"":'id="duoTopCard"'}>
  <div class="duo-vs">${duoHeroImg(myHero,"duo-vs-av")}
   <span class="duo-pct">${pct}%</span>${duoHeroImg(theirHero,"duo-vs-av")}
   <span class="duo-vs-name left">${esc((d.battletag||d.name).split("#")[0])}</span>
   <span class="duo-vs-name right">${esc((m.battletag||m.name).split("#")[0])}</span></div>
  <h3 class="duo-swipe-name">${esc((m.battletag||m.name).split("#")[0].toUpperCase())}</h3>
  <p class="duo-swipe-role">(${esc(duoRoleEs(m.role||""))})</p>
  <p class="duo-swipe-meta"><span>◎ ${esc(m.server||"")}</span>
   ${m.platform?`<span class="duo-plat">${esc(m.platform)}</span>`:""}
   <span>${rankImg(m.rank)} ${esc(m.rank||"Sin rango")}</span>
   ${m.flashUntil>Date.now()?'<span class="tag grn">⚡ Flash</span>':""}</p>
  ${m.presentation?`<p class="duo-quote">“${esc(m.presentation)}”</p>`:""}
  ${(m.heroes||[]).length?`<div class="chiprow" style="justify-content:center">${m.heroes.slice(0,3).map(n=>{
    const hh=HEROES.find(x=>x.name.toLowerCase()===String(n).toLowerCase());
    return `<span class="schip">${hh?`<img src="assets/heroes/${hh.id}.png" alt="">`:""}★ ${esc(n)}</span>`}).join("")}</div>`:""}
  <div class="duo-combos"><b>Vuestros combos</b><p>${esc(combos)}</p></div>
  <p class="duo-overlap">♥ ${overlap?"Coincidís en "+overlap+" franja(s) de horario":"Sin horario en común marcado"}</p>
 </article>`;
}
function renderDuoDeck(){
 const box=$("#duobody");if(!box)return;
 const cur=duoDeck[duoDeckIdx],next=duoDeck[duoDeckIdx+1];
 if(!cur){
  box.innerHTML=`<div class="card" style="text-align:center"><div style="font-size:52px">💞</div>
   <h3>No queda nadie por ver</h3>
   <p class="mut">Has pasado todas las tarjetas compatibles. Tus matches están en la pestaña Matches.</p>
   <div class="row" style="justify-content:center">
    <button class="btn pink" onclick="sub.duo='matches';VIEWS.duo()">Ver Matches</button>
    <button class="btn ghost" onclick="S.duo.seen={};save();startDuoSearch()">Volver a ver tarjetas</button>
    <button class="btn ghost" onclick="duoSearching=false;renderDuoSearch()">Volver</button></div></div>`;
  return;
 }
 box.innerHTML=`<div style="text-align:center;margin-bottom:8px"><button class="btn ghost small-btn" onclick="duoSearching=false;renderDuoSearch()">← Mi tarjeta</button></div><div class="duo-deck-wrap">
  <span class="duo-arrow left" id="duoArrowL">‹</span>
  <div class="duo-deck">
   ${next?duoSwipeCard(next,true):""}
   ${duoSwipeCard(cur,false)}
  </div>
  <span class="duo-arrow right" id="duoArrowR">›</span>
 </div>
 <div class="duo-actions">
  <button class="duo-round no" onclick="duoAct(false)" aria-label="No quiero jugar">✕</button>
  <button class="duo-round yes" onclick="duoAct(true)" aria-label="Quiero jugar">♥</button>
 </div>
 <p class="mut" style="text-align:center">Arrastra a la izquierda para pasar y a la derecha para hacer match.</p>`;
 bindDuoSwipe();
}
function bindDuoSwipe(){
 const card=$("#duoTopCard");if(!card)return;
 let startX=0,dx=0,dragging=false;
 card.addEventListener("pointerdown",e=>{dragging=true;startX=e.clientX;dx=0;
  card.setPointerCapture(e.pointerId);card.style.transition="none"});
 card.addEventListener("pointermove",e=>{
  if(!dragging)return;dx=e.clientX-startX;
  card.style.transform=`translateX(${dx}px) rotate(${dx/18}deg)`;
  const behind=card.parentElement.querySelector(".behind");
  if(behind){const p=Math.min(1,Math.abs(dx)/160);
   behind.style.filter=`blur(${6*(1-p)}px)`;behind.style.transform=`scale(${.94+.06*p})`;behind.style.opacity=.55+.45*p}
  const al=$("#duoArrowL"),ar=$("#duoArrowR");
  if(ar)ar.style.opacity=dx>0?String(Math.max(0,1-dx/110)):"1";
  if(al)al.style.opacity=dx<0?String(Math.max(0,1+dx/110)):"1";
 });
 const end=()=>{
  if(!dragging)return;dragging=false;card.style.transition="transform .25s";
  if(dx>90)duoAct(true);else if(dx<-90)duoAct(false);
  else{card.style.transform="";
   const behind=card.parentElement.querySelector(".behind");
   if(behind){behind.style.filter="";behind.style.transform="";behind.style.opacity=""}
   const al=$("#duoArrowL"),ar=$("#duoArrowR");
   if(al)al.style.opacity="1";if(ar)ar.style.opacity="1";}
 };
 card.addEventListener("pointerup",end);card.addEventListener("pointercancel",end);
}
async function duoAct(like){
 if(duoActing)return;const m=duoDeck[duoDeckIdx];if(!m)return;
 duoActing=true;playSound(like?"match":"no");
 const card=$("#duoTopCard");
 if(card)card.style.transform=`translateX(${like?520:-520}px) rotate(${like?14:-14}deg)`;
 S.duo.seen=S.duo.seen||{};S.duo.seen[m.key]=like?"like":"pass";save();
 if(like)await duoLike(m.key,m.name);
 setTimeout(()=>{duoDeckIdx++;duoActing=false;renderDuoDeck()},240);
}
function toggleWantRole(role,rerender){
 let arr=[...(S.duo.wantRoles||["Me da igual"])];
 if(role==="Me da igual")arr=["Me da igual"];
 else if(arr.includes(role)){arr=arr.filter(r=>r!==role);if(!arr.length)arr=["Me da igual"]}
 else{arr=arr.filter(r=>r!=="Me da igual");if(arr.length>=2){alert("Solo puedes buscar dos roles. Para los tres, pulsa «Me da igual».");return}arr.push(role)}
 S.duo.wantRoles=arr;S.duo.wantRole=arr.join(" + ");save();
 if(rerender)renderDuoSearch();
}
function renderDuoSearch(){
 if(duoSearching){renderDuoDeck();return}
 const d=S.duo;
 $("#duobody").innerHTML=`
 <div class="duo-filters">
  <label>Modo<select id="duo-mode">${["5v5","6v6","3v3","1v1"].map(m=>`<option ${m===d.mode?"selected":""}>${m}</option>`).join("")}</select></label>
  <label>Juegas de<select id="duo-myrole">${["Tanque","DPS","Support","Flex"].map(m=>`<option ${m===(d.myRole||S.profile?.role)?"selected":""}>${m}</option>`).join("")}</select></label>
  <label>Buscas (máx. 2)<span class="duo-chiprow" style="margin-top:6px">${["Me da igual","Tanque","DPS","Support"].map(m=>`<button type="button" class="duo-chip ${(d.wantRoles||[]).includes(m)?"on":""}" onclick="toggleWantRole('${m}',true)">${(d.wantRoles||[]).includes(m)?"✓ ":""}${m}</button>`).join("")}</span></label>
 </div>
 ${duoCardMe()}
 <div style="text-align:center;margin-top:18px">
  <button class="btn duo-start" onclick="startDuoSearch()">Empezar a buscar</button>
  <div style="margin-top:12px"><a href="#" class="duo-complete" onclick="sub.duo='ajustes';VIEWS.duo();return false">Completa tu tarjeta (opcional)</a></div>
 </div>`;
}
async function startDuoSearch(){
 if(!needConnected("buscar dúo"))return;
 if($("#duo-mode")){S.duo.mode=$("#duo-mode").value;S.duo.myRole=$("#duo-myrole").value}
 save();await syncPublicProfile(true);
 $("#duobody").innerHTML='<div class="card"><p class="mut">Buscando compatibles…</p></div>';
 try{await fetchMembers()}catch(e){}
 const me=(S.profile?.name||"").toLowerCase();
 const seen=S.duo.seen||{};
 duoDeck=duoSortDeck((membersData||[])
  .filter(m=>m.key&&m.name.toLowerCase()!==me&&!seen[m.key])
  .filter(m=>(S.duo.wantRoles||[]).includes("Me da igual")||m.role==="Flex"||(S.duo.wantRoles||[]).includes(m.role)||(m.duoRoles||[]).some(r=>(S.duo.wantRoles||[]).includes(r))));
 duoDeckIdx=0;duoSearching=true;renderDuoDeck();
}
async function duoLike(key,name){
 try{const r=await fetch("/api/duo/like",{method:"POST",credentials:"same-origin",
  headers:{"content-type":"application/json"},body:JSON.stringify({key})});
  const d=await r.json().catch(()=>null);
  if(d?.match)notify("💞 ¡Match con "+name+"!","Habéis coincidido en Buscar dúo. Ya podéis escribiros desde Matches.");
  else notify("💞 Match enviado a "+name,"Le ha llegado tu match. Si te acepta, saldrá con borde verde en Matches.");
  loadDuoMatches();
 }catch(e){}
}
async function loadDuoMatches(){
 if(!AUTH.user)return;
 try{const r=await fetch("/api/duo/matches",{credentials:"same-origin",cache:"no-store"});
  const d=await r.json().catch(()=>null);
  if(d?.ok){
   const before=JSON.stringify([S.duo.matches,S.duo.received||[]]);
   S.duo.matches=d.matches||[];S.duo.received=d.received||[];
   localStorage.setItem("maykzzzplay",JSON.stringify(S));
   if(tab==="duo"&&sub.duo==="matches")renderDuoMatches();
   if(before!==JSON.stringify([S.duo.matches,S.duo.received])
     &&$("#threadMsgs")&&$("#modal")?.classList.contains("on"))loadThread();
   renderChrome();refreshDuoMatchesBadge()}}catch(e){}
}
function saveDuoFilters(){startDuoSearch()}
async function renderDuoFlash(){
 const on=S.duo.flashUntil>Date.now();
 $("#duobody").innerHTML=`<div class="card flash-mini ${on?"on":""}">
 <span class="flash-ic">⚡</span><span style="flex:1;min-width:0"><b>Flash «Busco ya»</b>
 <span class="small" style="display:block">${on?"Visible 2 h y sales primero. Pulsa para salir.":"Disponible 2 h y sales primero."}</span></span>
 ${on?`<b class="flash-cd" data-cd="${S.duo.flashUntil}">${countdown(S.duo.flashUntil)}</b>
      <button class="btn ghost small-btn" onclick="flashDuo()">Salir</button>`
    :`<button class="btn green small-btn" onclick="flashDuo()">Activar</button>`}
 </div>
 <h2>⚡ Buscando dúo ahora</h2><div id="flashList"><div class="card"><p class="mut">Mirando quién tiene el Flash activo…</p></div></div>`;
 tickCountdowns();
 try{await fetchMembers()}catch(e){}
 const box=$("#flashList");if(!box||tab!=="duo"||sub.duo!=="flash")return;
 const me=(S.profile?.name||"").toLowerCase();
 const flash=(membersData||[]).filter(m=>m.flashUntil>Date.now()&&m.name.toLowerCase()!==me);
 box.innerHTML=flash.length?`<div class="members-grid flash-grid">${flash.map(m=>{
   const idx=membersData.indexOf(m);return memberCard(m,idx,true)}).join("")}</div>`
  :'<div class="card"><p class="mut">Nadie más tiene el Flash activo en este momento. Actívalo y saldrás aquí dos horas.</p></div>';
 tickCountdowns();
 clearTimeout(window._flashExpiry);
 if(flash.length)window._flashExpiry=setTimeout(()=>{if(tab==="duo"&&sub.duo==="flash")renderDuoFlash()},
  Math.max(1000,Math.min(...flash.map(m=>m.flashUntil))-Date.now()+500));
}
async function flashDuo(){
 if(!needConnected("activar el Flash de Buscar dúo"))return;
 const wasOn=S.duo.flashUntil>Date.now();
 if(wasOn){S.duo.flashUntil=0;save();await syncPublicProfile(true);closeModal();if(tab==="duo")VIEWS.duo();else renderChrome();refreshFlashCount();return}
 S.duo.flashUntil=Date.now()+2*3600e3;save();await syncPublicProfile(true);
 try{await fetchMembers()}catch(e){}
 const me=(S.profile?.name||"").toLowerCase();
 const others=(membersData||[]).filter(m=>m.flashUntil>Date.now()&&m.name.toLowerCase()!==me);
 modal(`<div style="text-align:center"><div style="font-size:52px">⚡</div>
 <h2 style="margin:6px 0">Flash activo</h2>
 <p>Estás visible como «Busco ya» durante <b>${hms(S.duo.flashUntil)}</b>.</p>
 ${others.length?`<p class="mut">También están buscando ahora: <b>${others.map(m=>esc(m.name)).join(", ")}</b>.
   Están en Buscar dúo &gt; Flash para darles «Quiero jugar».</p>
   <div class="row" style="justify-content:center">
    <button class="btn pink" onclick="closeModal();sub.duo='flash';go('duo')">Ver quién busca</button>
    <button class="btn ghost" onclick="closeModal()">Salir</button></div>`
  :`<p class="mut">No se ha encontrado a nadie conectado en este momento. En cuanto entre gente de la comunidad,
   saldrán en Buscar dúo &gt; Flash para darles «Quiero jugar».</p>
   <div class="row" style="justify-content:center">
    <button class="btn ghost" onclick="closeModal()">Salir</button></div>`}
 </div>`);
 tickCountdowns();updateFlashCountPill();if(tab==="duo")renderDuoFlash();
}
function matchCard(m,kind){
 const nameBtn=profileNameBtn(m.name,m.key);
 const write=`<button class="btn pink small-btn" data-key="${esc(m.key||"")}" data-name="${esc(m.name||"")}"
   onclick="openThread(this.dataset.name,this.dataset.key)">💬 Escribirle</button>`;
 const del=`<button class="btn ghost small-btn" data-key="${esc(m.key||"")}" data-name="${esc(m.name||"")}"
   onclick="deleteMatch(this.dataset.key,this.dataset.name)">✕ Borrar</button>`;
 if(kind==="received")return `<div class="card hoverable match-card">
  <h3>💞 ${nameBtn} <span class="tag org">⏳ Pendiente</span></h3>
  <p class="mut">Te ha hecho match. Acéptalo y saldréis como match aceptado.</p>
  <div class="row"><button class="btn green small-btn" data-key="${esc(m.key||"")}" data-name="${esc(m.name||"")}" onclick="acceptMatch(this)">💞 Aceptar match</button>
  <button class="btn ghost small-btn" data-key="${esc(m.key||"")}" data-name="${esc(m.name||"")}" onclick="cancelReceivedMatch(this)">✕ Cancelar</button>
  ${write}</div></div>`;
 if(kind==="sent")return `<div class="card hoverable match-card">
  <h3>💞 ${nameBtn} <span class="tag org">⏳ Aún no te ha aceptado</span></h3>
  <p class="mut">Puedes escribirle aunque aún no te haya aceptado.</p>
  <div class="row">${write}${del}</div></div>`;
 return `<div class="card hoverable match-card match-accepted">
  <h3>💞 ${nameBtn} <span class="tag grn">✅ Match aceptado</span></h3>
  <p class="mut">${m.battletag?`BattleTag: <b>${esc(m.battletag)}</b><br>`:""}
  ${m.discord?`Discord: ${esc(m.discord)}`:"Ya podéis escribiros."}</p>
  <div class="row">${write}${del}</div></div>`;
}
function renderDuoMatches(){
 const all=S.duo.matches||[],received=S.duo.received||[];
 const accepted=all.filter(m=>m.accepted),sent=all.filter(m=>!m.accepted);
 const fold=(title,list,kind,empty,open=false)=>`<details class="fold"${open?" open":""}>
  <summary><span class="fold-arrow">▸</span> ${title}</summary>
  <div class="fold-body compact">${list.length
   ?`<div class="match-grid">${list.map(m=>matchCard(m,kind)).join("")}</div>`
   :`<div class="card"><p class="mut">${empty}</p></div>`}</div></details>`;
 $("#duobody").innerHTML=
  fold(`💞 Matches (${accepted.length})`,accepted,"accepted",
   "Aún no tienes matches aceptados. Cuando coincidáis los dos, saldrán aquí con borde verde.",true)
 +fold(`📥 Matches recibidos (${received.length} pendientes)`,received,"received",
   "Nadie te ha hecho match pendiente ahora mismo.")
 +fold(`📤 Matches enviados (${sent.length} pendientes)`,sent,"sent",
   "No tienes matches enviados pendientes. Desliza a la derecha o pulsa el corazón en Buscar dúo.");
}
async function deleteMatch(key,name){
 if(!confirm("¿Borrar tu match con "+name+"?"))return;
 let r,data;
 try{({r,data}=await apiJson("/api/duo/matches",{method:"DELETE",body:JSON.stringify({key,name})}))}
 catch(e){alert("No se ha podido borrar el match.");return}
 if(!r.ok||!data?.ok){alert("No se ha podido borrar el match.");return}
 S.duo.matches=(S.duo.matches||[]).filter(m=>key?m.key!==key:m.name!==name);
 if(key&&S.duo.seen)delete S.duo.seen[key];
 save();if(tab==="duo"&&sub.duo==="matches")renderDuoMatches();renderChrome();
}
let duoDraft=null;
function duoChip(group,value,label,cls=""){
 const on=(duoDraft[group]||[]).includes(value);
 return `<button type="button" class="duo-chip ${cls} ${on?"on":""}" onclick="toggleDuoChip('${group}','${esc(value)}')">${on?"✓ ":""}${esc(label||value)}</button>`;
}
function toggleDuoChip(group,value){
 const arr=duoDraft[group]||(duoDraft[group]=[]);
 const i=arr.indexOf(value);
 if(i>=0){if(arr.length<=1)return;arr.splice(i,1)}else arr.push(value);
 renderDuoSettings(true);
}
function setDuoField(k,v){duoDraft[k]=v;renderDuoSettings(true)}
function toggleDraftWantRole(role){
 let arr=[...(duoDraft.wantRoles||["Me da igual"])];
 if(role==="Me da igual")arr=["Me da igual"];
 else if(arr.includes(role)){arr=arr.filter(r=>r!==role);if(!arr.length)arr=["Me da igual"]}
 else{arr=arr.filter(r=>r!=="Me da igual");if(arr.length>=2){alert("Solo puedes buscar dos roles. Para los tres, pulsa «Me da igual».");return}arr.push(role)}
 duoDraft.wantRoles=arr;renderDuoSettings(true);
}
function toggleDuoHour(day,slot){
 duoDraft.hours=duoDraft.hours||{};
 const arr=duoDraft.hours[day]||(duoDraft.hours[day]=[]);
 const i=arr.indexOf(slot);if(i>=0)arr.splice(i,1);else arr.push(slot);
 renderDuoSettings(true);
}
function duoHoursPreset(kind){
 duoDraft.hours={};
 if(kind==="noches")DUO_DAYS.forEach(d=>duoDraft.hours[d]=["Noche"]);
 if(kind==="finde")["Sáb","Dom"].forEach(d=>duoDraft.hours[d]=["Tarde","Noche"]);
 renderDuoSettings(true);
}
function renderDuoSettings(keep){
 if(!S.profile){$("#duobody").innerHTML=`<div class="card"><p class="mut">Conéctate con Twitch o Battle.net para crear tu tarjeta.</p>
  <button class="btn" onclick="openLogin()">Iniciar sesión</button></div>`;return}
 if(!keep||!duoDraft){
  const d=duoProfile();
  duoDraft={roles:[...(S.duo.roles||[d.role])],myRole:d.role,modes:[...(S.duo.modes||["5v5","Competitiva"])],
   wantRoles:[...(S.duo.wantRoles||["Me da igual"])],server:d.server,platform:S.duo.platform||"PC",rank:d.rank,
   hours:structuredClone(S.duo.hours||{}),voiceMode:S.duo.voiceMode||"Sí, con voz",
   presentation:S.duo.presentation||"",discord:d.discord,battletag:d.battletag,showNumber:S.duo.showNumber!==false};
 }
 const d=duoDraft;
 const roleCls={"Tanque":"chip-tanque","DPS":"chip-dps","Support":"chip-support"};
 $("#duobody").innerHTML=`<div class="card duo-settings">
 <h3 style="margin-top:0">¿Cómo quieres mostrarte en Buscar dúo?</h3>
 <p class="mut">Elige con qué roles y modos te ofrecemos a los demás. Tiene que quedar al menos una opción marcada en cada apartado.</p>
 <h4>Roles que juegas</h4>
 <div class="duo-chiprow">${["Tanque","DPS","Support"].map(r=>duoChip("roles",r,r.toUpperCase(),roleCls[r])).join("")}</div>
 <label>Rol principal en tu tarjeta</label>
 <select id="ds-mainrole">${["Tanque","DPS","Support","Flex"].map(r=>`<option ${r===d.myRole?"selected":""}>${r}</option>`).join("")}</select>
 <h4>Modos que juegas</h4>
 <div class="duo-chiprow">${["5v5","6v6","3v3","1v1","Rápida","Competitiva"].map(m=>duoChip("modes",m,m.toUpperCase())).join("")}</div>
 <h4>Rol que buscas</h4>
 <p class="small">Puedes marcar dos roles. Para los tres, «Me da igual».</p>
 <div class="duo-chiprow">${["Me da igual","Tanque","DPS","Support"].map(r=>
   `<button type="button" class="duo-chip ${(d.wantRoles||[]).includes(r)?"on":""}" onclick="toggleDraftWantRole('${r}')">${(d.wantRoles||[]).includes(r)?"✓ ":""}${r.toUpperCase()}</button>`).join("")}</div>
 <div class="grid2">
  <div><h4>Servidor</h4><div class="duo-chiprow">${SERVERS.map(sv=>
   `<button type="button" class="duo-chip ${d.server===sv?"on":""}" onclick="setDuoField('server','${sv}')">${d.server===sv?"✓ ":""}${sv.toUpperCase()}</button>`).join("")}</div></div>
  <div><h4>Plataforma</h4><div class="duo-chiprow">${["PC","Consola"].map(pl=>
   `<button type="button" class="duo-chip ${d.platform===pl?"on":""}" onclick="setDuoField('platform','${pl}')">${d.platform===pl?"✓ ":""}${pl==="PC"?"🖥️ PC":"🎮 CONSOLA"}</button>`).join("")}</div>
   <p class="small">En consola juegan juntos PlayStation, Xbox y Nintendo Switch.</p></div>
 </div>
 <h4>Tu rango</h4><p class="mut">Te emparejamos con rangos cercanos al tuyo.</p>
 <div class="duo-ranks">${RANKS.map(r=>`<button type="button" class="${d.rank===r?"on":""}" onclick="setDuoField('rank','${r}')">
   ${RANKIMG[r]?`<img src="assets/rangos/${RANKIMG[r]}.png" alt="">`:'<span class="rank-dash big">—</span>'}<span>${r.toUpperCase()}</span></button>`).join("")}</div>
 <h4>Tus horarios</h4><p class="mut">Marca cuándo sueles jugar. Con eso decimos cuántas horas coincidís a la semana.</p>
 <div class="duo-chiprow">
  <button type="button" class="duo-chip" onclick="duoHoursPreset('noches')">TODAS LAS NOCHES</button>
  <button type="button" class="duo-chip" onclick="duoHoursPreset('finde')">FINES DE SEMANA</button>
  <button type="button" class="duo-chip" onclick="duoHoursPreset('limpiar')">LIMPIAR</button></div>
 <div class="duo-hours">${DUO_DAYS.map(day=>`<div class="duo-hour-row"><span class="duo-day">${day.toUpperCase()}</span>
   ${DUO_SLOTS.map(slot=>`<button type="button" class="duo-chip ${(d.hours[day]||[]).includes(slot)?"on":""}"
     onclick="toggleDuoHour('${day}','${slot}')">${slot.toUpperCase()}</button>`).join("")}</div>`).join("")}</div>
 <p class="mut">🕐 ${esc(duoHoursTextFrom(d.hours)||"Sin horarios marcados")}</p>
 <h4>¿Juegas con voz?</h4>
 <div class="duo-chiprow">${["Sí, con voz","A veces","Sin voz"].map(v=>
   `<button type="button" class="duo-chip ${d.voiceMode===v?"on voice":""}" onclick="setDuoField('voiceMode','${v}')">${d.voiceMode===v?"✓ ":""}${v==="Sin voz"?"🔇":"🎙️"} ${v.toUpperCase()}</button>`).join("")}</div>
 <label>Tu presentación (opcional)</label>
 <p class="small">Se ve en tu carta antes del match. Hasta 100 caracteres y sin enlaces. Ejemplo: «Busco dúo para tryhardear por las noches».</p>
 <textarea id="ds-pres" maxlength="100" oninput="duoDraft.presentation=this.value;document.querySelector('#ds-count').textContent=this.value.length+'/100'">${esc(d.presentation)}</textarea>
 <div class="small" id="ds-count" style="text-align:right">${(d.presentation||"").length}/100</div>
 <label>Tu usuario de Discord (opcional)</label>
 <p class="small">Se verá en tu tarjeta pública de Miembros y en tus matches.</p>
 <input id="ds-discord" value="${esc(d.discord)}" placeholder="tuusuario">
 <label>Tu BattleTag</label>
 <input id="ds-bt" value="${esc(d.battletag)}" placeholder="Nombre#1234">
 <h4>Tu #número del BattleTag</h4>
 <p class="mut">${d.showNumber?"Ahora se muestra: en tu tarjeta los demás ven tu BattleTag completo con el #número."
   :"Ahora está oculto: los demás solo ven tu nombre, sin el #número, hasta el match."}</p>
 <button type="button" class="btn ghost" onclick="setDuoField('showNumber',${d.showNumber?"false":"true"})">
  ${d.showNumber?"🙈 Ocultar mi #número":"👁️ Mostrar mi #número"}</button>
 <div style="margin-top:22px;display:grid;gap:10px">
  <button class="btn duo-save" onclick="saveDuoCard()">Guardar mi tarjeta</button>
  <button class="btn ghost" onclick="toggleDuoHidden()">${S.duo.hidden?"Mostrar mi tarjeta (volver a aparecer)":"Ocultar mi tarjeta (dejar de aparecer)"}</button>
 </div></div>`;
}
function duoHoursTextFrom(hours){
 const old=S.duo.hours;S.duo.hours=hours;const t=duoHoursText();S.duo.hours=old;return t;
}
function saveDuoCard(){
 if(!needConnected("guardar tu tarjeta de Buscar dúo"))return;
 const d=duoDraft;
 S.duo.roles=d.roles;S.duo.myRole=$("#ds-mainrole").value;S.duo.modes=d.modes;
 S.duo.wantRoles=[...(d.wantRoles||["Me da igual"])];S.duo.wantRole=S.duo.wantRoles.join(" + ");S.duo.server=d.server;S.duo.platform=d.platform;S.duo.rank=d.rank;
 S.duo.hours=d.hours;S.duo.voiceMode=d.voiceMode;S.duo.voice=d.voiceMode!=="Sin voz";
 S.duo.presentation=censor(($("#ds-pres").value||"").trim());
 S.duo.discord=$("#ds-discord").value.trim();S.duo.battletag=$("#ds-bt").value.trim();
 S.duo.showNumber=d.showNumber;S.duo.hidden=false;S.duo.cardSaved=true;
 S.duo.schedule=duoHoursText();
 if(S.profile){S.profile.rank=d.rank;S.profile.server=d.server;S.profile.role=S.duo.myRole;
  if(S.duo.battletag)S.profile.battletag=S.duo.battletag;
  if(S.duo.discord)S.profile.discord=S.duo.discord}
 duoDraft=null;save();sub.duo="buscar";VIEWS.duo();
 notify("💞 Tarjeta guardada","Tu tarjeta de Buscar dúo está actualizada.");
}
function toggleDuoHidden(){S.duo.hidden=!S.duo.hidden;save();renderDuoSettings(true)}
function saveDuoSettings(){saveDuoCard()}

/* ---------------- MIEMBROS + PERFIL PÚBLICO ---------------- */
let membersData=null,membersError="",membersQ="",membersRole="",membersTimer=null;
function localMember(){
 const p=S.profile;if(!p)return null;
 const payload=publicProfilePayload()||{name:p.name,rank:p.rank,role:p.role,server:p.server,
  team:myTeam()?.name||"",heroes:p.heroes||[],instagram:p.instagram||"",twitch:p.twitch||"",
  discord:p.discord||"",battletag:p.battletag||"",winsSolo:S.wins.solo||0,winsTeam:S.wins.team||0,
  badges:badges().filter(b=>b.got).map(b=>({name:b.name,icon:b.icon,level:b.level})),
  gamePoints:S.game.points||0,gameStreak:S.game.streak||0,bestStreak:S.game.bestStreak||0,
  cardsOwned:Object.keys(S.collection).length,packsOpened:S.opened||0,
  platform:p.platform||S.duo.platform||"",presentation:S.duo.presentation||"",hours:S.duo.hours||{},duoRoles:S.duo.roles||[],duoModes:S.duo.modes||[],
  flashUntil:S.duo.flashUntil>Date.now()?S.duo.flashUntil:0};
 const providers=[AUTH.user?.linked?.twitch?"twitch":null,
  AUTH.user?.linked?.battlenet?"battlenet":null].filter(Boolean);
 return{...payload,login:AUTH.user?.linked?.twitch?.login||
   (AUTH.user?.provider==="twitch"?(AUTH.user.login||""):""),
  avatar:p.avatar||AUTH.user?.avatar||"",isAdmin:isAdmin(),
  providers:providers.length?providers:(AUTH.user?[AUTH.user.provider]:[])};
}
function memberAliases(m){
 return[m?.name,m?.login,m?.twitch,m?.battletag,String(m?.battletag||"").split("#")[0]]
  .filter(Boolean).map(x=>String(x).toLowerCase());
}
function mergeLocalMember(list){
 const me=localMember();if(!me||!AUTH.user)return list;
 const aliases=new Set(memberAliases(me));
 const i=list.findIndex(m=>memberAliases(m).some(a=>aliases.has(a)));
 if(i>=0)list[i]={...list[i],...me,key:list[i].key||me.key||"",isAdmin:list[i].isAdmin||me.isAdmin};
 else list.unshift(me);
 return list;
}
async function fetchMembers(){
 const r=await fetch("/api/members",{headers:{accept:"application/json"},
  cache:"no-store",credentials:"same-origin"});
 const data=await r.json().catch(()=>null);
 if(!r.ok||!data?.ok)throw new Error(data?.error||"miembros");
 membersData=mergeLocalMember((Array.isArray(data.members)?data.members:[]).map(m=>({...m,server:normServer(m.server)})));
 membersError="";
 return membersData;
}
VIEWS.miembros=function(){
 $("#main").innerHTML=`<div class="spread"><h1 style="margin:0">👥 Miembros</h1>
 <button class="btn ghost" onclick="loadMembers(true)">↻ Actualizar</button></div>
 <p class="mut">Toda la gente registrada en la página. Pulsa un nombre para ver su tarjeta. Aquí no se ve quién está conectado; quien busca dúo ahora sale en Buscar dúo &gt; Flash.</p>
 <div class="row" style="margin-bottom:14px">
  <input id="mb-q" style="max-width:280px" placeholder="Buscar miembro…" value="${esc(membersQ)}"
   oninput="membersQ=this.value;renderMembersList()">
  <select id="mb-role" style="max-width:220px" onchange="membersRole=this.value;renderMembersList()">
   <option value="">Todos los roles</option>
   ${["Tanque","DPS","Support","Flex"].map(r=>`<option ${r===membersRole?"selected":""}>${r}</option>`).join("")}
  </select>
 </div><div id="friendsBody"></div><div id="membersBody"><div class="card"><p class="mut">Cargando miembros…</p></div></div>`;
 loadMembers(!!membersData);loadFriends();
};
async function loadMembers(force){
 if(membersData&&!force){renderMembersList();return}
 const box=$("#membersBody");
 if(box&&force&&!membersData)box.innerHTML='<div class="card"><p class="mut">Actualizando…</p></div>';
 if(membersData)renderMembersList();
 try{await fetchMembers()}
 catch(e){
  membersError=e.message;
  if(box)box.innerHTML=`<div class="card"><h2>⚠️ No se ha podido cargar Miembros</h2>
   <p class="mut">${membersError==="db_no_conectada"
     ?"Falta conectar la base de datos D1 en Cloudflare para listar a los registrados."
     :"Revisa tu conexión y vuelve a intentarlo."}</p>
   <button class="btn" onclick="loadMembers(true)">Reintentar</button></div>`;
  return;
 }
 if(tab==="miembros")renderMembersList();
}
function memberCard(m,idx,showFlashCountdown=false){
 const flash=m.flashUntil>Date.now();
 const compact=showFlashCountdown;
 const av=m.avatar?`<img class="member-av" src="${esc(m.avatar)}" alt="">`
  :`<span class="hex" style="width:${compact?36:52}px;height:${compact?36:52}px">${esc((m.name||"?").trim()[0]?.toUpperCase()||"👤")}</span>`;
 /* Solo en Flash: plataforma de su perfil y borde según coincida
    con quien busca. Servidor+plataforma = turquesa verdoso,
    solo uno de los dos = naranja, ninguno = rojo. */
 const platform=["PC","Consola"].includes(m.platform)?m.platform:"";
 let flashMatchClass="",flashMatchTitle="";
 if(compact){
  const myServer=normServer(S.duo.server||S.profile?.server||"");
  const myPlatform=S.profile?.platform||S.duo.platform||"";
  const sameServer=!!myServer&&normServer(m.server)===myServer;
  const samePlatform=!!platform&&platform===myPlatform;
  const matches=(sameServer?1:0)+(samePlatform?1:0);
  flashMatchClass=" flash-match-"+matches;
  flashMatchTitle=matches===2?" · Coincide servidor y plataforma contigo"
   :matches===1?" · Coincide solo "+(sameServer?"el servidor":"la plataforma")+" contigo"
   :" · No coincide ni servidor ni plataforma contigo";
 }
 return `<article class="card hoverable member-card${compact?" flash-card"+flashMatchClass:""}${normFirma(m.firma)?" has-firma":""}" style="${firmaStyle(m.firma)}" onclick="openPublicProfileByIndex(${idx})"
   title="Ver perfil de ${esc(m.name)}${flashMatchTitle}">
  <div class="member-head">${av}
   <div style="flex:1;min-width:0">
    <div class="member-name" ${m.nameColor?`style="color:${esc(m.nameColor)}"`:""}>${esc(m.name)}${m.isAdmin?' <span class="tag gold">👑 Admin</span>':""}</div>
    <div class="small">${rankImg(m.rank)} ${esc(m.rank||"Sin rango")}</div>
   </div>
  </div>
  <div class="member-meta">
   ${m.role?`<span class="rolechip role-${esc(m.role)}">${esc(m.role)}</span>`:'<span class="small">Sin rol</span>'}
   ${m.server?`<span class="tag" style="background:${SERVER_COLOR[m.server]||"#3fa9f5"};color:#0b1220">${esc(m.server)}</span>`:""}
   ${compact?(platform?`<span class="tag platform-chip">${platform==="PC"?"🖥️ PC":"🎮 Consola"}</span>`:'<span class="small">Sin plataforma</span>'):""}
  </div>
  <div class="small member-team">${m.team?"🛡️ "+esc(m.team):"Sin equipo"}</div>
  ${showFlashCountdown&&flash?`<div class="member-flash">⚡ Visible <b data-cd="${m.flashUntil}">${countdown(m.flashUntil)}</b></div>`:""}
 </article>`;
}
let membersAllOpen=false;
function renderMembersList(){
 const box=$("#membersBody");if(!box||!membersData)return;
 const q=membersQ.trim().toLowerCase();
 const indexed=membersData.map((m,idx)=>({m,idx}));
 const filtered=indexed.filter(({m})=>
  (!membersRole||m.role===membersRole)&&
  (!q||[m.name,m.team,m.server,m.role,m.battletag].join(" ").toLowerCase().includes(q)));
 const flash=filtered.filter(({m})=>m.flashUntil>Date.now());
 clearTimeout(membersTimer);
 const nextExpiry=Math.min(...membersData.map(m=>m.flashUntil).filter(t=>t>Date.now()),Infinity);
 if(Number.isFinite(nextExpiry))
  membersTimer=setTimeout(()=>{if(tab==="miembros")renderMembersList()},
   Math.min(60000,Math.max(1000,nextExpiry-Date.now()+500)));
 box.innerHTML=`
 <details class="fold" ${membersAllOpen?"open":""} ontoggle="membersAllOpen=this.open"><summary><span class="fold-arrow">▸</span> 👥 Todos los miembros (${filtered.length}${filtered.length!==membersData.length?" de "+membersData.length:""})</summary>
 <div class="fold-body">
 ${filtered.length?`<div class="members-grid">${filtered.map(({m,idx})=>memberCard(m,idx)).join("")}</div>`
  :'<div class="card"><p class="mut">No hay miembros así todavía. Prueba con otro nombre o rol.</p></div>'}
 <p class="small" style="margin-top:12px">La lista sale de la gente que ha iniciado sesión con Twitch o Battle.net y ha guardado su perfil. No se muestra quién está conectado.</p>
 </div></details>`;
}
function openPublicProfileByIndex(idx){
 const m=membersData?.[idx];if(m)openPublicProfile(m);
}
async function openFriendProfile(key){
 const f=[...(friendsData.friends||[]),...(friendsData.incoming||[]),...(friendsData.outgoing||[])]
  .find(x=>x.key===key);
 if(!f)return;
 const find=()=>membersData?.find(m=>m.key===key)||
  membersData?.find(m=>memberAliases(m).includes(String(f.name||"").toLowerCase()));
 let m=find();
 if(!m){
  modal(`<h2>👤 ${esc(f.name)}</h2><p class="mut">Cargando su tarjeta…</p>
   <div class="row"><button class="btn ghost" onclick="closeModal()">Cerrar</button></div>`);
  try{await fetchMembers();m=find()}catch(e){}
  if(!$("#modal").classList.contains("on"))return;
 }
 if(m){openPublicProfile(m);return}
 openPublicProfile({key,name:f.name,rank:f.rank||"Sin rango",role:f.role||"",
  server:normServer(f.server),team:f.team||"",heroes:[],badges:null,
  instagram:"",twitch:"",discord:"",battletag:"",winsSolo:null,winsTeam:null,avatar:"",
  gamePoints:null,gameStreak:null,bestStreak:null,cardsOwned:null,packsOpened:null,
  platform:"",presentation:"",memberSince:0,providers:[]});
}
async function openPublicProfileByName(name,fallback){
 const wanted=String(name||"").toLowerCase();
 const find=()=>membersData?.find(m=>memberAliases(m).includes(wanted));
 let m=find();
 if(!m){
  const hadCache=!!membersData;
  if(!membersData)modal(`<h2>👤 ${esc(name)}</h2><p class="mut">Cargando su tarjeta…</p>
   <div class="row"><button class="btn ghost" onclick="closeModal()">Cerrar</button></div>`);
  try{await fetchMembers();m=find()}catch(e){/* se usa la tarjeta local de abajo */}
  if(!hadCache&&!$("#modal").classList.contains("on"))return;
 }
 if(m){openPublicProfile(m);return}
 if(S.profile&&S.profile.name===name){openPublicProfile(localMember());return}
 openPublicProfile({name,rank:fallback?.rank||"Sin rango",role:fallback?.role||"",
  server:normServer(fallback?.server),team:fallback?.team||"",heroes:[],badges:null,
  instagram:"",twitch:"",discord:"",battletag:"",winsSolo:null,winsTeam:null,avatar:"",
  gamePoints:null,gameStreak:null,bestStreak:null,cardsOwned:null,packsOpened:null,
  platform:"",presentation:"",memberSince:0,providers:[]});
}
/* Discord no permite abrir un privado solo con el nombre de usuario:
   al pulsar se copia y se avisa «copiado» para pegarlo en Discord. */
async function copyDiscord(btn){
 const name=btn?.dataset?.discord||"";if(!name)return;
 let ok=false;
 try{await navigator.clipboard.writeText(name);ok=true}catch(e){
  try{const ta=document.createElement("textarea");ta.value=name;
   ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);
   ta.select();ok=document.execCommand("copy");ta.remove()}catch(e2){}
 }
 const label=btn.querySelector(".dc-label");
 if(label){const old=label.textContent;
  label.textContent=ok?"✓ Copiado":"Cópialo a mano: "+name;
  btn.classList.add("copied");
  setTimeout(()=>{label.textContent=old;btn.classList.remove("copied")},2000);}
}
function cleanSocialHandle(v){
 const h=String(v||"").replace(/^https?:\/\/(www\.)?(instagram\.com|twitch\.tv)\//i,"")
  .split(/[/?#\s]/)[0].replace(/^@+/,"");
 return /^[\p{L}\p{N}._-]{1,40}$/u.test(h)?h:"";
}
function openPublicProfile(m){
 if(!m)return;
 const isMe=!!S.profile&&memberAliases(m).includes(S.profile.name.toLowerCase());
 const bt=/^[^#\s]{2,30}#\d{3,10}$/.test(m.battletag||"")?m.battletag:"";
 const btUrl=bt?`https://overwatch.blizzard.com/es-es/career/${encodeURIComponent(bt.replace("#","-"))}/`:null;
 const ig=cleanSocialHandle(m.instagram),tw=cleanSocialHandle(m.twitch);
 const heroes=(m.heroes||[]).slice(0,12);
 const gotBadges=(m.badges||[]).filter(b=>b?.name);
 const av=m.avatar?`<img class="member-av big" src="${esc(m.avatar)}" alt="">`
  :`<span class="hex" style="width:76px;height:76px;font-size:34px">${esc((m.name||"?").trim()[0]?.toUpperCase()||"👤")}</span>`;
 modal(`<div class="member-profile">
  <div class="member-head ${normFirma(m.firma)?"has-firma":""}" style="${firmaStyle(m.firma)};padding:12px;border-radius:8px">${av}
   <div style="flex:1;min-width:0">
    <h2 style="margin:0${m.nameColor?";color:"+esc(m.nameColor):""}">${esc(m.name)}${m.isAdmin?' <span class="tag gold">👑 Administrador</span>':""}</h2>
    <p class="mut" style="margin:6px 0">${rankImg(m.rank)} <b>${esc(m.rank||"Sin rango")}</b>
     ${m.role?" · "+esc(m.role):""}${m.server?" · "+esc(m.server):""}</p>
    <p class="small" style="margin:0">${m.team?"🛡️ Equipo: <b>"+esc(m.team)+"</b>":"Sin equipo"}
     ${m.flashUntil>Date.now()?` · <span style="color:#2fd6a3;font-weight:800">⚡ Flash activo (${hms(m.flashUntil)})</span>`:""}</p>
   </div>
  </div>
  ${m.presentation?`<p class="mut" style="margin-top:12px">💬 «${esc(m.presentation)}»</p>`:""}
  <h3>Héroes principales</h3>
  ${heroes.length?`<div class="chiprow">${heroes.map(n=>{
    const hh=HEROES.find(x=>x.name.toLowerCase()===String(n).toLowerCase());
    return `<span class="schip">${hh?`<img src="assets/heroes/${hh.id}.png" alt="">`:""}${esc(n)}</span>`}).join("")}</div>`
   :'<p class="mut">Todavía no ha puesto sus héroes principales.</p>'}
  <h3>📊 Sus datos en la página</h3>
  <div class="member-stats">
   ${m.winsSolo!==null&&m.winsSolo!==undefined?`<div><b>${m.winsSolo||0}</b><span>🏆 Victorias individuales</span></div>
   <div><b>${m.winsTeam||0}</b><span>🛡️ Victorias con equipo</span></div>`:""}
   ${m.gamePoints!==null&&m.gamePoints!==undefined?`<div><b>${m.gamePoints||0}</b><span>🎮 Puntos juego diario</span></div>
   <div><b>${m.gameStreak||0} 🔥</b><span>Racha actual</span></div>
   <div><b>${m.bestStreak||0}</b><span>Mejor racha</span></div>
   <div><b>${m.cardsOwned||0}/55</b><span>🃏 Cartas colección</span></div>
   ${m.packsOpened?`<div><b>${m.packsOpened}</b><span>Sobres abiertos</span></div>`:""}`:""}
   ${m.platform?`<div><b>${esc(m.platform)}</b><span>Plataforma</span></div>`:""}
   ${m.memberSince?`<div><b>${esc(new Date(m.memberSince).toLocaleDateString("es-ES",{month:"short",year:"numeric"}))}</b><span>Miembro desde</span></div>`:""}
  </div>
  ${(m.providers||[]).length?`<p class="small" style="margin-top:10px">Cuentas vinculadas:
   ${(m.providers||[]).includes("twitch")?`<span class="tag pur">${SOC_TW} Twitch</span>`:""}
   ${(m.providers||[]).includes("battlenet")?'<span class="tag blue">🔵 Battle.net</span>':""}</p>`:""}
  <h3>🏅 Insignias conseguidas (${gotBadges.length}/24)</h3>
  ${gotBadges.length?`<div class="ach" style="grid-template-columns:repeat(auto-fill,minmax(110px,1fr))">
   ${gotBadges.map(b=>`<div class="got"><div class="ic">${esc(b.icon||"🏅")}</div>
    ${b.level?`<div class="lvl lvl-${esc(String(b.level).toLowerCase())}">${esc(b.level)}</div>`:""}
    <b style="font-size:13px">${esc(b.name)}</b></div>`).join("")}</div>`
   :`<p class="mut">${m.badges===null
     ?"Sus insignias saldrán aquí cuando entre en la página y se sincronice su perfil."
     :"Todavía no ha conseguido ninguna insignia. Se ganan con retos, racha, colección, torneos y victorias."}</p>`}
  ${(ig||tw||m.discord)?`<h3>Redes</h3><div class="socials member-socials">
   ${ig?`<a class="soc-ig" href="https://www.instagram.com/${encodeURIComponent(ig)}" target="_blank" rel="noopener">${SOC_IG} @${esc(ig)}</a>`:""}
   ${tw?`<a class="soc-tw" href="https://www.twitch.tv/${encodeURIComponent(tw)}" target="_blank" rel="noopener">${SOC_TW} ${esc(tw)}</a>`:""}
   ${m.discord?`<button type="button" class="soc-dc member-discord" data-discord="${esc(m.discord)}"
     onclick="copyDiscord(this)" title="Pulsa para copiar su Discord">${SOC_DC}
     <span class="dc-label">${esc(m.discord)} · copiar</span></button>`:""}
  </div>
  ${m.discord?'<p class="small">Discord no deja abrir un privado solo con el nombre: pulsa para copiarlo y pégalo en Discord para escribirle.</p>':""}`:""}
  ${btUrl?`<h3>Battle.net</h3>
   <p class="mut">BattleTag: <a href="${btUrl}" target="_blank" rel="noopener"><b>${esc(bt)}</b></a><br>
   <span class="small">Pulsa el BattleTag para ver sus estadísticas en la página oficial de Blizzard.
   Solo se ven si su perfil de carrera está en público (Opciones &gt; Social &gt; Perfil de carrera).</span></p>`:""}
  <div class="row" style="margin-top:18px">
   ${isMe?'<button class="btn" onclick="openProfile()">Editar mi perfil</button>'
     :`<button class="btn pink" onclick="openThread('${esc(m.name).replace(/'/g,"\\'")}','${esc(m.key||"")}')">💬 Enviar mensaje privado</button>`}
   ${!isMe&&m.key?`<button class="btn green" onclick="friendAction('${esc(m.key)}','request')">👥 Añadir amigo</button>`:""}
   <button class="btn ghost" onclick="closeModal();go('duo')">Buscar dúo</button>
   <button class="btn ghost" onclick="closeModal()">Cerrar</button>
  </div>
 </div>`);
}

/* ---------------- INFO ---------------- */
VIEWS.info=function(){
 $("#main").innerHTML=`<h1>ℹ️ Info</h1>
 <div class="featcard feat-sorteo" style="min-height:0;text-align:center;align-items:center">
  <div class="lab">💬 Discord</div><div class="tit">Entra al Discord</div>
  <div class="dat">Ahí se organiza la comunidad entre torneo y torneo.</div>
  <div class="foot"><a class="btn" style="background:#5865f2;color:#fff" href="https://discord.gg/5c9yYcn3Sb" target="_blank" rel="noopener">Entrar al Discord</a></div>
 </div>
 <h2>Cómo funciona</h2><div class="grid">
  <div class="card hoverable"><h3>1 · Crea tu perfil</h3><p class="mut">Nombre, rango con su medalla, rol, héroes y servidor.</p></div>
  <div class="card hoverable"><h3>2 · Entra cada día</h3><p class="mut">Juego diario, sobres de cartas, tu tier list y retos semanales con insignias.</p></div>
  <div class="card hoverable"><h3>3 · Encuentra gente</h3><p class="mut">Buscar dúo con Flash y equipos 5v5 por rol y servidor.</p></div>
  <div class="card hoverable"><h3>4 · Lo especial</h3><p class="mut">Torneos 1v1, 3v3, 5v5 y 6v6, y el sorteo mensual para subs de Twitch.</p></div>
 </div>
 <h2>Dudas frecuentes</h2><div class="card">
  <p><b>¿El sorteo es solo para subs?</b><br><span class="mut">Se ve para todo el mundo, pero participan automáticamente los suscriptores de Twitch, sin meter nombre.</span></p>
  <p><b>¿A qué hora se reinicia el juego diario?</b><br><span class="mut">A las 00:00 hora española, para todo el mundo. Sobres según racha: 1, 2 o 3.</span></p>
  <p><b>¿Cómo se verifican los retos de partidas?</b><br><span class="mut">Con tu perfil de carrera de Battle.net en público. Nunca te pediremos tu contraseña.</span></p>
  <p><b>¿Qué servidores hay?</b><br><span class="mut">Europa, América y Asia.</span></p>
  <p><b>¿Los mensajes llegan de verdad?</b><br><span class="mut">Sí: los privados y el chat general se guardan en el servidor y la otra persona los recibe. Para escribir tienes que iniciar sesión con Twitch o Battle.net.</span></p>
 </div>
 <div class="socials" style="margin-top:22px">${SOCIALS}</div>`;
};

/* ---------------- CHAT GENERAL (real, en D1) ----------------
   Se lee sin cuenta; para escribir hace falta sesión Twitch o
   Battle.net. Se refresca solo cada pocos segundos estando abierto. */
/* Mensaje compacto tipo prototipo (chat general y privados): sin
   burbuja, avatar hexagonal, nombre, medalla, rol y hora. */
function chatMsgHtml(m,deleteFn){
 const av=m.avatar?`<img class="chat-av-img" src="${esc(m.avatar)}" alt="">`
  :`<span class="chat-av ${m.mine?"me":""}">${esc((m.name||"?").trim()[0]?.toUpperCase()||"👤")}</span>`;
 return `<div class="chat-msg">${av}
  <span style="min-width:0">
   <span class="chat-meta">${m.profileName&&!m.mine
     ?profileNameBtn(m.profileName,m.profileKey,"friend-name chat-name")
     :`<span class="chat-name">${esc(m.name||"Jugador")}</span>`}
    ${m.isAdmin?'<span class="badge-creator">Creador</span>':""}
    ${rankImg(m.rank)}
    ${m.role?`<span class="chat-role role-c-${esc(m.role)}">${esc(m.role)}</span>`:""}
    <span class="chat-time">${esc(m.timeLabel||"")}</span>
    ${deleteFn?`<a href="#" class="chat-del" onclick="${deleteFn};return false">borrar</a>`:""}
   </span>
   <div class="chat-body">${esc(m.text)}</div>${m.extraHtml||""}
  </span></div>`;
}
function msgTimeLabel(at){
 const d=new Date(at),hoy=new Date();
 const hora=d.toLocaleTimeString("es-ES",{hour:"2-digit",minute:"2-digit"});
 return d.toDateString()===hoy.toDateString()?hora
  :d.toLocaleDateString("es-ES",{day:"numeric",month:"short"})+", "+hora;
}
let chatMessages=[],chatLoaded=false,chatTimer=null;
function toggleChat(){
 const box=$("#chatBox");box.classList.toggle("on");
 if(box.classList.contains("on")){
  renderChat();loadChatMessages();
  clearInterval(chatTimer);
  chatTimer=setInterval(()=>{
   if(!$("#chatBox").classList.contains("on")){clearInterval(chatTimer);chatTimer=null;return}
   loadChatMessages();
  },4000);
 }else{clearInterval(chatTimer);chatTimer=null}
}
function renderChatMessages(){
 const el=$("#chatMsgs");if(!el)return;
 const nearBottom=el.scrollHeight-el.scrollTop-el.clientHeight<90;
 el.innerHTML=chatMessages.length?chatMessages.map(m=>chatMsgHtml(
   {...m,timeLabel:msgTimeLabel(m.at)},
   m.mine||isAdmin()?`deleteChat(${m.id})`:"")).join("")
  :chatLoaded?'<p class="mut">Chat vacío. Sé el primero en escribir. 👋</p>'
  :'<p class="mut">Cargando chat…</p>';
 if(nearBottom||!el.dataset.loaded)el.scrollTop=el.scrollHeight;
 el.dataset.loaded="1";
}
function renderChatFoot(){
 const banned=S.profile?.bannedUntil&&S.profile.bannedUntil>Date.now();
 $("#chatFoot").innerHTML=!AUTH.user
  ?`<div class="chat-state">Inicia sesión con Twitch o Battle.net para escribir en el chat general.
     <div style="margin-top:9px"><button class="btn" onclick="openLogin()">Iniciar sesión</button></div></div>`
  :banned
  ?`<div class="chat-state">⛔ Estás baneado del chat hasta el ${new Date(S.profile.bannedUntil).toLocaleString("es-ES")}.
     ${S.profile.banReason?"Motivo: "+esc(S.profile.banReason):""}</div>`
  :`<div class="chat-send">
     <textarea id="chatIn" placeholder="Escribe en General…" rows="1" maxlength="300"
      onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();sendChat()}"></textarea>
     <button class="btn" onclick="sendChat()">Enviar</button></div>`;
}
function renderChat(){renderChatMessages();renderChatFoot()}
async function loadChatMessages(){
 try{
  const{r,data}=await apiJson("/api/chat");
  if(!r.ok||!data?.ok)throw new Error(msgErrorText(data,r.status));
  chatMessages=Array.isArray(data.messages)?data.messages:[];
  chatLoaded=true;renderChatMessages();
 }catch(e){
  if(!chatLoaded){
   const el=$("#chatMsgs");
   if(el)el.innerHTML=`<p class="mut">${esc(e.message||"No se ha podido cargar el chat.")}</p>`;
  }
 }
}
async function sendChat(){
 if(!needConnected("escribir en el chat general"))return;
 if(S.profile?.bannedUntil&&S.profile.bannedUntil>Date.now()){renderChatFoot();return}
 const inp=$("#chatIn"),text=(inp?.value||"").trim();if(!text)return;
 await syncPublicProfile(true);
 let r,data;
 try{({r,data}=await apiJson("/api/chat",{method:"POST",
  body:JSON.stringify({text})}))}
 catch(e){alert("No se ha podido enviar. Revisa tu conexión.");return}
 if(!r.ok||!data?.ok){alert(msgErrorText(data,r.status));return}
 if(inp)inp.value="";
 S.stats.community++;checkBadges();save();
 await loadChatMessages();
 const next=$("#chatIn");if(next)next.focus();
}
async function deleteChat(id){
 let r,data;
 try{({r,data}=await apiJson("/api/chat/"+id,{method:"DELETE"}))}
 catch(e){alert("No se ha podido borrar.");return}
 if(!r.ok||!data?.ok){alert(msgErrorText(data,r.status));return}
 loadChatMessages();
}


/* ---------------- PANEL DE ADMINISTRADOR ---------------- */
function haceCuanto(ts){
 const s=Math.max(0,Math.floor((Date.now()-ts)/1000));
 if(s<60)return "hace "+s+" s";
 const m=Math.floor(s/60);if(m<60)return "hace "+m+" min";
 const h=Math.floor(m/60);if(h<24)return "hace "+h+" h";
 const d=Math.floor(h/24);return "hace "+d+(d===1?" día":" días");
}
function adminUserRow(u){
 const name=u.displayName||u.login||u.battletag||"Jugador";
 const providers=u.providers||[u.provider];
 const cuenta=[providers.includes("twitch")&&u.login?"@"+u.login:"",
  providers.includes("battlenet")&&u.battletag?u.battletag:""].filter(Boolean).join(" · ")||u.login||"";
 const av=u.avatar?`<img class="admin-av" src="${esc(u.avatar)}" alt="">`
  :`<span class="hex" style="width:40px;height:40px">${esc(name.trim()[0]?.toUpperCase()||"👤")}</span>`;
 return `<div class="admin-row">
  ${av}
  <span style="flex:1;min-width:150px"><b>${esc(name)}</b>${u.isAdmin?' <span class="tag gold">👑 Admin</span>':""}<br>
  <span class="small">${esc(cuenta)} · registrado el ${new Date(u.createdAt).toLocaleDateString("es-ES")}</span></span>
  ${providers.includes("twitch")?'<span class="tag pur">Twitch</span>':""}
  ${providers.includes("battlenet")?'<span class="tag blue">Battle.net</span>':""}
  ${u.online?'<span class="tag grn"><span class="online-dot"></span>Conectado</span>'
    :`<span class="small">Última conexión: ${haceCuanto(u.lastSeen)}</span>`}
 </div>`;
}
let panelOpen={online:true,all:false,history:false};
let panelHistoryCache=[],panelHistoryPage=0;
function renderPanelHistory(){
 const box=$("#panelHistoryBody");if(!box)return;
 const hist=panelHistoryCache.slice(0,50),pages=Math.max(1,Math.ceil(hist.length/5));
 panelHistoryPage=Math.min(Math.max(0,panelHistoryPage),pages-1);
 const page=hist.slice(panelHistoryPage*5,panelHistoryPage*5+5);
 box.innerHTML=(page.length?page.map(h=>`<div class="admin-row"><span>${h.action==="eliminado"?"🗑️":"✨"}</span><span style="flex:1;min-width:150px"><b>${esc(h.kind)} ${esc(h.action)}:</b> ${esc(h.name)}<br><span class="small">${h.actor?"por "+esc(h.actor)+" · ":""}${new Date(h.at).toLocaleString("es-ES")}</span></span></div>`).join("")
   :'<p class="mut">Todavía no hay movimientos. Aquí saldrá qué equipos, torneos, sorteos, retos y avisos se crean o se eliminan, quién y cuándo.</p>')
  +(pages>1?`<div class="pager">${Array.from({length:pages},(_,i)=>`<button class="btn ${i===panelHistoryPage?"":"ghost"} small-btn" onclick="panelHistoryPage=${i};renderPanelHistory()">${i+1}</button>`).join("")}</div>`:"");
}
async function loadAdminPanel(){
 const box=$("#panelBody");if(!box)return;
 let data=null;
 try{
  const r=await fetch("/api/admin/panel",{headers:{accept:"application/json"},cache:"no-store",credentials:"same-origin"});
  data=await r.json().catch(()=>null);
  if(r.status===503||data?.error==="db_no_conectada"){
   box.innerHTML=`<div class="card"><h2>⚠️ Falta conectar la base de datos</h2>
   <p class="mut">El panel necesita la base de datos D1 de Cloudflare. Créala una vez
   (Storage &amp; databases → D1 → Create database, nombre <b>maykzzzplay-db</b>),
   copia su Database ID y pégalo en <b>wrangler.jsonc</b> de GitHub donde pone
   PON_AQUI_TU_DATABASE_ID. La tabla se crea sola y la gente se registra al iniciar sesión.</p></div>`;
   return;
  }
  if(!r.ok||!data?.ok)throw new Error("panel");
 }catch(e){
  box.innerHTML='<div class="card"><p class="mut">No se ha podido cargar el panel. Pulsa Actualizar para reintentarlo.</p></div>';
  return;
 }
 const online=data.users.filter(u=>u.online),hist=(data.history||[]).slice(0,50);panelHistoryCache=hist;
 box.innerHTML=`
 <div class="grid2" style="margin-bottom:14px">
  <div class="card" style="text-align:center"><div class="count">${data.total}</div>
   <div class="mut">👥 Registrados en la página</div></div>
  <div class="card" style="text-align:center"><div class="count" style="color:#2fd6a3">${data.onlineCount}</div>
   <div class="mut"><span class="online-dot"></span>Conectados ahora mismo</div></div>
 </div>
 <details class="fold" ${panelOpen.online?"open":""} ontoggle="panelOpen.online=this.open"><summary><span class="fold-arrow">▸</span> 🟢 Conectados ahora (${online.length})</summary>
 <div class="fold-body card">${online.length?online.map(adminUserRow).join("")
   :'<p class="mut">Nadie conectado en este momento.</p>'}</div></details>
 <details class="fold" ${panelOpen.all?"open":""} ontoggle="panelOpen.all=this.open"><summary><span class="fold-arrow">▸</span> 👥 Todos los registrados (${data.total})</summary>
 <div class="fold-body card">${data.users.length?data.users.map(adminUserRow).join("")
   :'<p class="mut">Todavía no hay nadie registrado. La gente aparece aquí al iniciar sesión con Twitch o Battle.net.</p>'}</div></details>
 <details class="fold" ${panelOpen.history?"open":""} ontoggle="panelOpen.history=this.open"><summary><span class="fold-arrow">▸</span> 🕘 Historial (${hist.length})</summary>
 <div class="fold-body card" id="panelHistoryBody"></div></details>
 <p class="small" style="margin-top:10px">Actualizado a las ${new Date().toLocaleTimeString("es-ES")}. Se refresca solo cada 30 segundos mientras estés en el panel. Conectado = ha dado señal en los últimos 2 minutos.</p>`;
 renderPanelHistory();
}
VIEWS.panel=function(){
 if(!isAdmin()){
  if(!AUTH.checked)loadAuth();
  $("#main").innerHTML=`<h1>👑 Panel</h1><div class="card">
  <p class="mut">🔒 Este panel es solo para el administrador de MaykzzzPlay.</p>
  ${AUTH.user?"":'<button class="btn" onclick="openLogin()">Iniciar sesión</button>'}</div>`;
  return;
 }
 $("#main").innerHTML=`<div class="spread"><h1 style="margin:0">👑 Panel de administrador</h1>
 <button class="btn ghost" onclick="loadAdminPanel()">↻ Actualizar</button></div>
 <div id="panelBody" style="margin-top:14px"><div class="card"><p class="mut">Cargando…</p></div></div>`;
 loadAdminPanel();
 clearInterval(window._panelCd);
 window._panelCd=setInterval(()=>{if(tab==="panel")loadAdminPanel();else clearInterval(window._panelCd)},30000);
};


/* ---------- HÉROES PRIVADO (solo admin, en pruebas) ----------
   Fichas, counters, cara a cara, comparador 5v5 y perks con voto.
   Datos: counters esports.gg 15-dic-2026; perks wiki.counterpick
   (nombres desde Blizzard). Sin motivos inventados: si no consta,
   se dice "sin verificar" para que Maykzzz lo compruebe en juego. */
let heroUI={mode:"fichas",role:"Todos",q:"",sel:"ana",a:"ana",b:"tracer",
 compA:["reinhardt","cassidy","ashe","ana","brigitte"],
 compB:["winston","tracer","genji","lucio","kiriko"],
 perkHero:"ana",perkAll:false};
let perkVotes={counts:{},mine:{},loaded:false};
const heroStrong=id=>HEROES.filter(h=>(HERO_DATA[h.id]?.c||[]).includes(id)).map(h=>h.id);
const heroCounters=id=>HERO_DATA[id]?.c||[];
function heroEdgeReview(target,counter){return counter==="sombra"||target==="sombra"||HERO_REVIEW.has(target)}
function heroReason(target,counter){return HERO_REASONS[target+"|"+counter]||""}
function heroCard(id,kind,target){
 const h=heroById(id);if(!h)return"";
 const rev=target&&heroEdgeReview(target,id);
 return `<button type="button" class="hx-card ${kind||""}" onclick="heroEdgeInfo('${target||heroUI.sel}','${id}')">
  <img src="assets/heroes/${id}.png" alt="${esc(h.name)}" loading="lazy">
  <span class="hx-card-name">${esc(h.name)}</span>
  <span class="hx-card-role">${esc(h.role)}</span>
  ${kind==="bad"?'<span class="hx-chip bad">TE GANA</span>':kind==="good"?'<span class="hx-chip good">COUNTER</span>':""}
  ${rev?'<span class="hx-chip review">REVISAR</span>':""}</button>`;
}
function heroEdgeInfo(target,counter){
 const t=heroById(target),c=heroById(counter);if(!t||!c)return;
 const reason=heroReason(target,counter),rev=heroEdgeReview(target,counter);
 modal(`<div class="hx-pop">
  <div class="hx-pop-vs"><span><img src="assets/heroes/${counter}.png" alt=""><b>${esc(c.name)}</b></span>
  <span class="hx-vs">›</span>
  <span><img src="assets/heroes/${target}.png" alt=""><b>${esc(t.name)}</b></span></div>
  <h2>${esc(c.name)} es favorable contra ${esc(t.name)}</h2>
  <p class="mut">${reason?esc(reason):"Motivo sin verificar todavía. Está en la lista de counters, pero falta que lo compruebes en partida antes de publicarlo."}</p>
  ${rev?'<p class="hx-warn">⚠️ Fila marcada para revisar: las fuentes no coinciden del todo o Sombra cambió a Support.</p>':""}
  <div class="row"><button class="btn" onclick="closeModal();heroUI.sel='${counter}';heroUI.mode='counters';VIEWS.heroes()">Ver counters de ${esc(c.name)}</button>
  <button class="btn ghost" onclick="closeModal()">Cerrar</button></div></div>`);
}
function heroPickerGrid(onclickPrefix){
 const q=heroUI.q.trim().toLowerCase();
 const list=HEROES.filter(h=>(heroUI.role==="Todos"||h.role===heroUI.role)&&(!q||h.name.toLowerCase().includes(q)));
 return `<div class="hx-tools">
  <label class="hx-search">🔎<input type="search" placeholder="Buscar héroe…" value="${esc(heroUI.q)}"
   oninput="heroUI.q=this.value;VIEWS.heroes();const e=document.querySelector('.hx-search input');e.focus();e.setSelectionRange(e.value.length,e.value.length)"></label>
  <div class="hx-seg">${["Todos","Tanque","DPS","Support"].map(r=>
   `<button class="${heroUI.role===r?"on":""}" onclick="heroUI.role='${r}';VIEWS.heroes()">${r==="DPS"?"DAÑO":r.toUpperCase()}</button>`).join("")}</div></div>
  <div class="hx-grid">${list.map(h=>`<button type="button" class="hx-tile ${heroUI.sel===h.id?"sel":""}"
   onclick="${onclickPrefix}('${h.id}')">
   <img src="assets/heroes/${h.id}.png" alt="${esc(h.name)}" loading="lazy">
   <span class="hx-tile-role">${h.role==="Tanque"?"🛡️":h.role==="DPS"?"⚔️":"✚"}</span>
   <span class="hx-tile-name">${esc(h.name)}</span></button>`).join("")||'<p class="mut">Ningún héroe con ese nombre.</p>'}</div>`;
}
function heroSelect(id){heroUI.sel=id;VIEWS.heroes();setTimeout(()=>document.querySelector(".hx-detail")?.scrollIntoView({behavior:"smooth",block:"start"}),30)}
function hxFichaView(){
 const h=heroById(heroUI.sel),bad=heroCounters(h.id),good=heroStrong(h.id);
 const perks=HERO_DATA[h.id]?.p||[[],[]];
 return heroPickerGrid("heroSelect")+`<section class="hx-detail">
  <div class="hx-hero-head">
   <div class="hx-art"><img src="assets/renders/${h.id}.png" alt="${esc(h.name)}" onerror="this.src='assets/heroes/${h.id}.png'"></div>
   <div class="hx-hero-info">
    <div class="hx-eyebrow">${esc(h.role).toUpperCase()}${h.ulti?" · ULTI: "+esc(h.ulti).toUpperCase():""}</div>
    <h2>${esc(h.name)}</h2>
    ${HERO_REVIEW.has(h.id)?'<p class="hx-warn">⚠️ Counters en revisión: las fuentes no coinciden del todo.</p>':""}
    <div class="hx-actions">
     <button class="btn" onclick="heroUI.mode='counters';VIEWS.heroes()">Ver counters</button>
     <button class="btn ghost" onclick="heroUI.a='${h.id}';heroUI.mode='cara';VIEWS.heroes()">Cara a cara</button>
     <button class="btn ghost" onclick="heroUI.perkHero='${h.id}';heroUI.perkAll=false;heroUI.mode='perks';VIEWS.heroes()">Sus perks</button>
    </div>
    <h3 class="hx-h bad">🔴 Le hacen counter (${bad.length})</h3>
    <div class="hx-cards">${bad.map(id=>heroCard(id,"bad",h.id)).join("")||'<p class="mut">Sin counters en la lista.</p>'}</div>
    <h3 class="hx-h good">🟢 Fuerte contra (${good.length})</h3>
    <div class="hx-cards">${good.map(id=>heroCard(id,"good",id)).join("")||'<p class="mut">No consta como counter de nadie en la lista.</p>'}</div>
   </div></div>
  <div class="hx-perk-mini"><h3>⭐ Perks</h3>
   <div class="hx-perk-cols">
    <div><div class="hx-level minor">NIVEL 1 · MENOR</div>${perks[0].map(p=>`<div class="hx-perk-name">${esc(p)}</div>`).join("")}</div>
    <div><div class="hx-level major">NIVEL 2 · MAYOR</div>${perks[1].map(p=>`<div class="hx-perk-name">${esc(p)}</div>`).join("")}</div>
   </div><p class="small mut">Nombres en inglés de momento, sin verificar en español. Vota en la pestaña Perks.</p></div>
 </section>`;
}
function heroCountersView(){
 const h=heroById(heroUI.sel),bad=heroCounters(h.id),good=heroStrong(h.id);
 return heroPickerGrid("heroSelect")+`<section class="hx-detail">
  <div class="hx-counter-head"><img src="assets/heroes/${h.id}.png" alt="">
   <div><div class="hx-eyebrow">COUNTERS DE</div><h2>${esc(h.name)}</h2>
   <div class="hx-actions"><button class="btn ghost small-btn" onclick="heroUI.mode='fichas';VIEWS.heroes()">Su ficha</button>
   <button class="btn ghost small-btn" onclick="heroUI.perkHero='${h.id}';heroUI.mode='perks';VIEWS.heroes()">Sus perks</button>
   <button class="btn ghost small-btn" onclick="heroUI.a='${h.id}';heroUI.mode='cara';VIEWS.heroes()">Cara a cara</button></div></div></div>
  <h3 class="hx-h bad">🔴 Le hacen counter</h3>
  <div class="hx-cards big">${bad.map(id=>heroCard(id,"bad",h.id)).join("")||'<p class="mut">Sin counters en la lista.</p>'}</div>
  <h3 class="hx-h good">🟢 Le va bien contra</h3>
  <div class="hx-cards big">${good.map(id=>heroCard(id,"good",id)).join("")||'<p class="mut">No consta.</p>'}</div>
  <p class="small mut">Pulsa cualquier tarjeta para ver el porqué. Si pone «sin verificar», es que aún tienes que comprobarlo tú.</p>
 </section>`;
}
function heroOptions(role,sel){return HEROES.filter(h=>!role||h.role===role)
 .map(h=>`<option value="${h.id}" ${h.id===sel?"selected":""}>${esc(h.name)} · ${esc(h.role)}</option>`).join("")}
function heroVerdict(a,b){
 if(a===b)return{win:"",text:"Es el mismo héroe: espejo total, manda quién lo juega mejor."};
 const aWins=heroCounters(b).includes(a),bWins=heroCounters(a).includes(b);
 if(aWins&&!bWins)return{win:a,text:heroById(a).name+" es favorable contra "+heroById(b).name+"."};
 if(bWins&&!aWins)return{win:b,text:heroById(b).name+" es favorable contra "+heroById(a).name+"."};
 return{win:"",text:"Sin ventaja clara en la lista de counters: igualado no demostrado, depende de mapa, ultis y nivel."};
}
function heroCara(){
 const a=heroById(heroUI.a),b=heroById(heroUI.b),v=heroVerdict(a.id,b.id);
 const loser=v.win?(v.win===a.id?b:a):null;
 const alts=loser?heroCounters(loser.id===a.id?b.id:a.id).slice(0,4):[];
 const side=(h,key)=>`<div class="hx-face ${v.win===h.id?"win":v.win?"lose":""}">
   ${v.win===h.id?'<span class="hx-crown">👑 GANA</span>':""}
   <img src="assets/renders/${h.id}.png" alt="${esc(h.name)}" onerror="this.src='assets/heroes/${h.id}.png'">
   <select onchange="heroUI.${key}=this.value;VIEWS.heroes()" aria-label="Elegir héroe">${heroOptions("",h.id)}</select>
   <div class="hx-face-role">${esc(h.role)}</div></div>`;
 return `<section class="hx-detail"><h2 class="hx-title">CARA A <span>CARA</span></h2>
  <p class="mut">Elige dos héroes y mira quién lleva ventaja según la lista de counters. Sin porcentajes inventados.</p>
  <div class="hx-face-wrap">${side(a,"a")}<div class="hx-vs-big">VS</div>${side(b,"b")}</div>
  <div class="hx-verdict"><b>${esc(v.text)}</b>
   ${loser?`<p>Si juegas ${esc(loser.name)} y te cuesta, prueba: ${alts.map(id=>esc(heroById(id).name)).join(", ")||"sin alternativas en la lista"}.</p>`:""}
   <p class="small mut">${esc(heroReason(loser?.id||"",v.win)||"Motivo sin verificar todavía.")}</p></div></section>`;
}
const COMP_ROLES=["Tanque","DPS","DPS","Support","Support"];
function heroCompScore(A,B){
 let score=0,known=0;const edges=[];
 for(const x of A)for(const y of B){
  if(heroCounters(y).includes(x)){score++;known++;edges.push([x,y,1])}
  else if(heroCounters(x).includes(y)){score--;known++;edges.push([y,x,-1])}
 }
 return{score,known,edges};
}
function heroComp(){
 const r=heroCompScore(heroUI.compA,heroUI.compB);
 const label=r.score>=3?"Ventaja clara de tu equipo":r.score>0?"Ventaja ligera de tu equipo":
  r.score<=-3?"Ventaja clara del rival":r.score<0?"Ventaja ligera del rival":"Sin ventaja según counters conocidos";
 const col=(team,key,title)=>`<div class="hx-comp-col"><h3>${title}</h3>${team.map((id,i)=>`
   <label class="hx-slot"><img src="assets/heroes/${id}.png" alt="">
    <span><span class="hx-slot-role">${COMP_ROLES[i]}</span>
    <select onchange="heroUI.${key}[${i}]=this.value;VIEWS.heroes()">${heroOptions(COMP_ROLES[i],id)}</select></span></label>`).join("")}</div>`;
 return `<section class="hx-detail"><h2 class="hx-title">TU EQUIPO <span>VS</span> RIVAL</h2>
  <p class="mut">Comparador 5v5: puntúa solo los cruces de counter conocidos. No garantiza la partida: mapa, ultis y nivel mandan.</p>
  <div class="hx-comp">${col(heroUI.compA,"compA","🟦 Tu equipo")}<div class="hx-vs-big">VS</div>${col(heroUI.compB,"compB","🟧 Rival")}</div>
  <div class="hx-verdict ${r.score>0?"good":r.score<0?"bad":""}"><b>${label}</b>
   <p>Puntuación de cruces: <b>${r.score>0?"+":""}${r.score}</b> · cruces con counter conocido: ${r.known} de 25.</p>
   ${r.edges.length?`<div class="hx-edges">${r.edges.map(([x,y,s])=>`<span class="hx-edge ${s>0?"good":"bad"}">${esc(heroById(x).name)} › ${esc(heroById(y).name)}</span>`).join("")}</div>`:""}
  </div></section>`;
}
async function loadPerkVotes(){
 try{const r=await fetch("/api/perks/votes",{credentials:"same-origin",cache:"no-store"});
  const d=await r.json().catch(()=>null);
  if(d?.ok)perkVotes={counts:d.counts||{},mine:d.mine||{},loaded:true};
 }catch(e){}
 if(tab==="heroes"&&heroUI.mode==="perks")VIEWS.heroes();
}
async function votePerk(hero,level,choice){
 try{const r=await fetch("/api/perks/vote",{method:"POST",credentials:"same-origin",
   headers:{"content-type":"application/json"},body:JSON.stringify({hero,level,choice})});
  const d=await r.json().catch(()=>null);
  if(d?.ok){perkVotes={counts:d.counts||{},mine:d.mine||{},loaded:true};VIEWS.heroes()}
  else notify("⭐ Perks","No se ha podido guardar el voto.");
 }catch(e){notify("⭐ Perks","No se ha podido guardar el voto.")}
}
function perkWinner(hero,level){
 const c=perkVotes.counts[hero+"|"+level]||[0,0];
 if(!c[0]&&!c[1])return -1;return c[0]>=c[1]?0:1;
}
function heroPerks(){
 if(!perkVotes.loaded)loadPerkVotes();
 if(heroUI.perkAll){
  return `<section class="hx-detail"><div class="spread"><h2 class="hx-title">LO MÁS <span>VOTADO</span></h2>
   <button class="btn ghost" onclick="heroUI.perkAll=false;VIEWS.heroes()">Volver</button></div>
   <p class="mut">Perk ganadora de cada nivel según los votos de esta web. No es el pick rate del juego.</p>
   <div class="hx-allperks">${HEROES.map(h=>{const p=HERO_DATA[h.id].p;
    const w0=perkWinner(h.id,"minor"),w1=perkWinner(h.id,"major");
    return `<button type="button" class="hx-allperk" onclick="heroUI.perkHero='${h.id}';heroUI.perkAll=false;VIEWS.heroes()">
     <img src="assets/heroes/${h.id}.png" alt=""><b>${esc(h.name)}</b>
     <span>${w0<0?"Sin votos nivel 1":"⭐ "+esc(p[0][w0])}</span>
     <span>${w1<0?"Sin votos nivel 2":"⭐ "+esc(p[1][w1])}</span></button>`}).join("")}</div></section>`;
 }
 const h=heroById(heroUI.perkHero),perks=HERO_DATA[h.id].p;
 const pair=(level,idx,title)=>{const c=perkVotes.counts[h.id+"|"+level]||[0,0];
  const total=c[0]+c[1],mine=perkVotes.mine[h.id+"|"+level];
  return `<div class="hx-perk-pair"><div class="hx-level ${level}">${title}</div>
   ${perks[idx].map((p,i)=>{const pct=total?Math.round(c[i]/total*100):0;
    return `<button type="button" class="hx-perk ${mine===i?"mine":""} ${total&&perkWinner(h.id,level)===i?"winner":""}"
     onclick="votePerk('${h.id}','${level}',${i})">
     <span class="hx-perk-top"><b>${esc(p)}</b><span>${total?pct+"%":"–"}</span></span>
     <span class="hx-bar"><span style="width:${pct}%"></span></span>
     <span class="small mut">${c[i]} voto${c[i]===1?"":"s"}${mine===i?" · tu voto ✓":" · pulsa para votar"}</span>
    </button>`}).join("")}</div>`};
 return `<section class="hx-detail">
  <div class="hx-perk-strip">${HEROES.map(x=>`<button type="button" title="${esc(x.name)}"
   class="${x.id===h.id?"sel":""}" onclick="heroUI.perkHero='${x.id}';VIEWS.heroes()">
   <img src="assets/heroes/${x.id}.png" alt="${esc(x.name)}"></button>`).join("")}</div>
  <div class="hx-perk-head"><img src="assets/renders/${h.id}.png" alt="" onerror="this.src='assets/heroes/${h.id}.png'">
   <div><div class="hx-eyebrow">ELIGE TUS PERKS</div><h2>${esc(h.name)}</h2>
   <button class="btn ghost small-btn" onclick="heroUI.perkAll=true;VIEWS.heroes()">Todas las perks</button></div></div>
  <div class="hx-perk-cols">${pair("minor",0,"NIVEL 1 · MENOR")}${pair("major",1,"NIVEL 2 · MAYOR")}</div>
  <p class="small mut">Votos de la comunidad de MaykzzzPlay, no pick rate del juego. Nombres en inglés sin verificar en español.</p>
 </section>`;
}
VIEWS.heroes=function(){
 if(!isAdmin()){
  if(!AUTH.checked)loadAuth().then(()=>{if(tab==="heroes")VIEWS.heroes()});
  $("#main").innerHTML=`<h1>🦸 Héroes</h1><div class="card">
   <p class="mut">🔒 Esta sección está en pruebas y solo la ve el administrador.</p>
   ${AUTH.user?"":'<button class="btn" onclick="openLogin()">Iniciar sesión</button>'}</div>`;
  return;
 }
 const modes=[["fichas","📇 Fichas"],["counters","🎯 Counters"],["cara","⚔️ Cara a cara"],
  ["equipos","🛡️ Equipos 5v5"],["perks","⭐ Perks"]];
 $("#main").innerHTML=`<div class="hx-wrap">
  <div class="hx-banner"><div><div class="hx-eyebrow">🔒 PRIVADO · SOLO TÚ · EN PRUEBAS</div>
   <h1>HÉROES <span>Y COUNTERS</span></h1>
   <p>55 héroes · counters · cara a cara · comparador de equipos · perks con votación.</p></div>
   <img src="assets/logo.png" alt=""></div>
  <div class="hx-tabs">${modes.map(([id,label])=>`<button class="${heroUI.mode===id?"on":""}"
   onclick="heroUI.mode='${id}';VIEWS.heroes()">${label}</button>`).join("")}</div>
  ${heroUI.mode==="fichas"?hxFichaView():heroUI.mode==="counters"?heroCountersView():
    heroUI.mode==="cara"?heroCara():heroUI.mode==="equipos"?heroComp():heroPerks()}
  <p class="small mut hx-src">Fuentes: counters esports.gg (15-dic-2026) · perks wiki.counterpick.app (nombres desde Blizzard).
  Lo marcado «revisar» o «sin verificar» no se publica hasta que lo compruebes en partida.</p></div>`;
};

/* ---------- COMPARTIDO REAL (D1) + AMIGOS ---------- */
let sharedVersions={},sharedHashes={},sharedTimer=null,sharedPullTimer=null,sharedApplying=false,sharedReady=false;
function sharedData(name){
 if(name==="notices")return S.notices.filter(n=>n.scope==="Comunidad");
 if(name==="challenges")return S.challenges.map(({progress,done,...c})=>c);
 return S[name]||[];
}
function applyShared(name,data){
 if(!Array.isArray(data))return;
 data=data.map(x=>x&&typeof x==="object"&&"server" in x?{...x,server:normServer(x.server)}:x);
 if(name==="teams")data.forEach(padTeam);
 if(name==="notices"){
  const personal=S.notices.filter(n=>n.scope!=="Comunidad");
  const readIds=new Set(S.notices.filter(n=>n.read).map(n=>n.id));
  S.notices=[...data.map(n=>({...n,read:readIds.has(n.id)})),...personal]
   .sort((a,b)=>(b.at||0)-(a.at||0));return;
 }
 if(name==="challenges"){
  const mine=new Map(S.challenges.map(c=>[c.id,c]));
  S.challenges=data.map(c=>({...c,progress:mine.get(c.id)?.progress||0,done:!!mine.get(c.id)?.done}));
  return;
 }
 S[name]=data;
}
async function pushShared(name){
 if(!AUTH.user||sharedApplying)return;
 if(["giveaways","challenges","notices"].includes(name)&&!isAdmin())return;
 // Nunca empujar antes de la primera descarga: una copia local
 // vacía/vieja no debe pisar lo de la comunidad.
 if(!sharedReady){setTimeout(()=>pushShared(name),1000);return}
 const data=sharedData(name),hash=JSON.stringify(data);
 if(hash===sharedHashes[name])return;
 sharedHashes[name]=hash;
 try{const r=await fetch("/api/shared",{method:"POST",credentials:"same-origin",
  headers:{"content-type":"application/json"},
  body:JSON.stringify({name,data,baseVersion:sharedVersions[name]||0})});
  const d=await r.json().catch(()=>null);
  if(d?.ok)sharedVersions[name]=d.version;
  else{sharedHashes[name]="";
   // Versión vieja o sin permiso: el servidor no ha tocado nada;
   // se recarga lo bueno y ese cambio concreto hay que repetirlo.
   await pullShared();
   if((r.status===409||r.status===403)&&Date.now()-(window._sharedWarnAt||0)>8000){
    window._sharedWarnAt=Date.now();
    notify("↻ Datos actualizados","Había cambios más nuevos en la comunidad y no se ha guardado ese último cambio. Revísalo y repítelo si hace falta.");}}
 }catch(e){sharedHashes[name]=""}
}
function scheduleSharedSync(){
 if(!AUTH.user)return;
 clearTimeout(sharedTimer);
 sharedTimer=setTimeout(()=>{["teams","tournaments","giveaways","challenges","notices"].forEach(pushShared)},900);
}
async function pullShared(){
 try{const r=await fetch("/api/shared",{cache:"no-store",credentials:"same-origin"});
  sharedReady=true;
  const d=await r.json().catch(()=>null);if(!d?.ok)return;
  let changed=false;sharedApplying=true;
  for(const name of["teams","tournaments","giveaways","challenges","notices"]){
   const col=d.collections?.[name];
   if(col&&col.version>=(sharedVersions[name]||0)&&col.version!==sharedVersions[name]){
    sharedVersions[name]=col.version;
    const hash=JSON.stringify(col.data);
    if(hash!==sharedHashes[name]){applyShared(name,col.data);sharedHashes[name]=JSON.stringify(sharedData(name));changed=true}
   }else if(!col&&AUTH.user&&sharedData(name).length){
    sharedApplying=false;pushShared(name);sharedApplying=true;
   }
  }
  sharedApplying=false;
  if(changed){localStorage.setItem("maykzzzplay",JSON.stringify(S));renderChrome();
   if(!$("#modal").classList.contains("on"))(VIEWS[tab]||VIEWS.inicio)()}
 }catch(e){sharedApplying=false}
}
async function syncTier(){
 if(!AUTH.user)return;
 try{await fetch("/api/tier",{method:"POST",credentials:"same-origin",
  headers:{"content-type":"application/json"},body:JSON.stringify({tier:S.tier})})}catch(e){}
}
async function loadCommunityTier(){
 try{const r=await fetch("/api/tier/community",{cache:"no-store"});
  const d=await r.json().catch(()=>null);
  if(d?.ok){communityTierVotes=d.votes;communityTierLists=d.lists||0;
   if(tab==="tier"&&sub.tier!=="mia")renderCommunityTier()}}catch(e){}
}
async function loadLeaderboard(){
 const box=$("#lb-community");if(!box)return;
 try{await fetchMembers();
  const list=[...(membersData||[])].sort((a,b)=>(b.gamePoints||0)-(a.gamePoints||0)).slice(0,10);
  if(list.length)box.innerHTML=list.map((m,i)=>`<div class="lb-row ${S.profile&&m.name===S.profile.name?"me":""}">
   <span class="lb-pos p${i+1}">${i+1}</span>
   <span style="min-width:0"><span class="lb-name">${esc(m.name)}</span>
   <span class="lb-meta">${rankImg(m.rank)} ${esc(m.rank)} · 🔥 ${m.gameStreak||0}</span></span>
   <span class="lb-pts"><span class="n">${m.gamePoints||0}</span> <span class="s">pts</span></span></div>`).join("");
 }catch(e){}
}
let friendsData={friends:[],incoming:[],outgoing:[]};
async function loadFriends(){
 if(!AUTH.user)return;
 try{const r=await fetch("/api/friends",{credentials:"same-origin",cache:"no-store"});
  const d=await r.json().catch(()=>null);if(d?.ok)friendsData=d}catch(e){}
 const box=$("#friendsBody");if(box)renderFriends();
}
function renderFriends(){
 const box=$("#friendsBody");if(!box)return;
 const row=(f,btns)=>`<div class="friend-row">
  <b><span class="presence-dot ${f.online?"on":"off"}"></span><button type="button" class="friend-name" onclick="openFriendProfile('${esc(f.key)}')" title="Ver perfil de ${esc(f.name)}">${esc(f.name)}</button></b>
  <span class="small">${f.online?"Conectado":"Desconectado"} · ${esc(f.rank||"")} ${esc(f.role||"")}</span>
  <span class="row" style="margin:0">${btns}</span></div>`;
 box.innerHTML=`<details class="fold" open><summary><span class="fold-arrow">▸</span> 👥 Mis amigos (${friendsData.friends.length})</summary>
 <div class="fold-body compact">
 ${friendsData.incoming.length?`<h3 style="margin:6px 0">Solicitudes recibidas</h3>${friendsData.incoming.map(f=>row(f,
  `<button class="btn green small-btn" onclick="friendAction('${esc(f.key)}','accept')">Aceptar</button>
   <button class="btn ghost small-btn" onclick="friendAction('${esc(f.key)}','reject')">Rechazar</button>`)).join("")}`:""}
 ${friendsData.friends.map(f=>row(f,
  `<button class="btn pink small-btn" onclick="openThread('${esc(f.name).replace(/'/g,"\'")}','${esc(f.key)}')">💬 Escribirle</button>
   <button class="btn ghost small-btn" onclick="friendAction('${esc(f.key)}','remove')">Eliminar</button>`)).join("")
  ||'<p class="mut" style="margin:6px 0">Aún no tienes amigos. Pulsa el nombre de un miembro y «Añadir amigo».</p>'}
 ${friendsData.outgoing.length?`<p class="small">Solicitudes enviadas: ${friendsData.outgoing.map(f=>`<button type="button" class="friend-name" onclick="openFriendProfile('${esc(f.key)}')" title="Ver perfil de ${esc(f.name)}">${esc(f.name)}</button>`).join(", ")}</p>`:""}
 </div></details>`;
}
async function friendAction(key,action){
 if(!AUTH.user){openLogin();return}
 try{const r=await fetch("/api/friends",{method:"POST",credentials:"same-origin",
  headers:{"content-type":"application/json"},body:JSON.stringify({key,action})});
  const d=await r.json().catch(()=>null);
  if(d?.ok){friendsData=d;renderFriends();
   notify("👥 Amigos",action==="request"?"Solicitud de amistad enviada.":action==="accept"?"Solicitud aceptada.":"Hecho.")}
 }catch(e){}
}

/* ---------------- BIENVENIDA (solo primera vez en este navegador) ---------------- */
const WELCOME_KEY="maykzzzplay-bienvenida-vista-v1";
function closeWelcome(){
 try{localStorage.setItem(WELCOME_KEY,"1")}catch(e){}
 document.querySelector("#welcomeOverlay")?.remove();
}
function showWelcomeIfFirst(){
 try{if(localStorage.getItem(WELCOME_KEY))return}catch(e){return}
 if(document.querySelector("#welcomeOverlay"))return;
 const ov=document.createElement("div");
 ov.id="welcomeOverlay";ov.className="welcome-overlay";
 ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");
 ov.setAttribute("aria-label","Bienvenido a MaykzzzPlay");
 ov.innerHTML=`<div class="welcome-card">
  <button class="welcome-x" onclick="closeWelcome()" aria-label="Cerrar bienvenida">✕</button>
  <img class="welcome-logo" src="assets/logo.png" alt="MaykzzzPlay">
  <div class="welcome-kicker">La comunidad de Overwatch de Maykzzz</div>
  <h2 class="welcome-title">Bienvenido a<br><span class="welcome-brand">MAYKZZZ<span>PLAY</span></span></h2>
  <p class="welcome-text">Aquí puedes buscar dúo, crear tu equipo, unirte a torneos,
   votar la tier list, jugar cada día y abrir sobres para completar tu colección.</p>
  <div class="welcome-feats">
   <span>💞 Buscar dúo</span><span>🛡️ Equipos</span><span>🏆 Torneos</span>
   <span>🎮 Juego diario</span><span>🃏 Cartas</span><span>📋 Tier list</span>
  </div>
  <p class="welcome-text small">Inicia sesión con Twitch o Battle.net, completa tu perfil y a jugar.</p>
  <button class="btn welcome-btn" onclick="closeWelcome()">¡A jugar! 🎮</button>
 </div>`;
 ov.addEventListener("click",e=>{if(e.target===ov)closeWelcome()});
 document.body.appendChild(ov);
 ov.querySelector(".welcome-btn")?.focus();
}

/* ---------------- ARRANQUE ---------------- */
renderChrome();
showWelcomeIfFirst();
VIEWS.inicio();
loadAuth().then(()=>{pullShared();loadFriends();loadDuoMatches();syncTier();loadCommunityTier();fetchMembers().then(()=>renderChrome()).catch(()=>{})});
sharedPullTimer=setInterval(()=>{pullShared();loadFriends();loadDuoMatches()},20000);
setInterval(refreshFlashCount,20000);
document.addEventListener("visibilitychange",()=>{
 if(document.visibilityState==="visible")refreshFlashCount()});
tickCountdowns();
addEventListener("resize",()=>renderChrome());
