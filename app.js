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
const MAP_IMAGES={"King's Row": "data:image/jpeg;base64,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", "Ruta 66": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA0JCgsKCA0LCgsODg0PEyAVExISEyccHhcgLikxMC4pLSwzOko+MzZGNywtQFdBRkxOUlNSMj5aYVpQYEpRUk//2wBDAQ4ODhMREyYVFSZPNS01T09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0//wAARCAE7AjADASIAAhEBAxEB/8QAGwAAAgMBAQEAAAAAAAAAAAAAAwQBAgUABgf/xABIEAACAQMCAwUECAMGBQMDBQABAgMABBESIQUxQRMiUWFxMoGRoQYUI0JSscHRM3LhFRZDYpLwJFOCovElNHM1Y7JEVIOTwv/EABoBAAMBAQEBAAAAAAAAAAAAAAECAwAEBQb/xAArEQACAgICAgMAAgIABwAAAAAAAQIRAyESMUFRBBMiFDIjYQUzQlJxgaH/2gAMAwEAAhEDEQA/ANucqkhRc4Hic15u/wAtfTONwX2r0EpzM2fGsS4HaXUzE/4hFcmJHqZOheCRopVdRupzXp4JVlRWU8xnFYlrw97rVocLp/ENq2oYGjhWOQA6RjNDK0bGglSoFVAI9k5Hg3P41BlVPbOgjo22akxzLli7S9t08Zsn3b1vaTp6b+dZtlD28qzltOhiMY57VpkeYrTdgSoTv0/4OXBOSp/KpHesQwGxjB+VWviVg0jO56ih2citw9QwxhSp9236VlpG7Y3AdMKJpYjTvXNIqkAg71KYXAzyArpThDgnlQW2boRviRPC2QdOCNvOnpIRIGUlgG2OKzJYbmZJeyQyMAMY2xWynsAnngZ9apLQqaE4ont4+ykmMpXkxGDjzqaJcoQwbOxqqI/Z5Kkr+Ku3B8tLUzjzfGT3AG7BVLHkBmsq54qitpjGwPMGtWeIvCw8etYEHDRcXzwPJpCnvEbmujPnpXFnPiw26aNW0ukuEyDv5/lTVDWwtoQnYxlDH4Md/XxotP8AGzfbEXPieN0VyRk+AzXWgYRqCG2HPHWrIftDtnC1ZHYc12O433rh+Zl5y4+ju+Lj4R5ewu9Rv41BL4ypX31ykn+IoI9xrio6bBTsRKAOuM1ZUOeVUlwD2igYBzjpTOoCvT+HL8tHB8tfpMkbDeoLiqNJ0oe7bgV16W2cm30WkfzqmksmvPuochwNwdzimEOFwCcedcvyc7xySidXx8KnFuQCoIq3Mn1rsV3Y58oqRxzjxk0UxXYq2K7FUsWiuK6rYqKBiK6rV1EBHSoNTXYoBIrhzqcV1ZvRkXWprgDip0ny+NQeSC7ZVY5eiCarir6CfD412hhzU/CsskH0zPHJdoGRXVYgiq1RNPoSmTikuGsS7NzJGd/Wm3bTG58FJ+VK8KHdJJOSAK4PnP8AKR3fCW2zTLY3zise5ly9xECdRDD0GK2Djpn31m3SA37EczGM/CvNx9nfI8a22BRGHaLt4fCqTDBxRoXHYgYLNnYV1Poh5odhTESegqvarrwg1EeHIe+uKgp9qS/TQDgfLnUKjBeQRQPHlUyprBn0IVQMDgHfltzqcZ3NUt2aSNeyjdwBjUe6vxP6UUQu2e2mCL+GLn/qP6Co0Usr2ixA6iBVo1uJDrWFlQb6nGkfOrxtFbfwECnqxOWPv50eCcu7aiR61jWcsE+CJJkTyQEmmI0QADtHyPPnVefUGuGx/pSaDsMEB6sffU9kuM5NQGDbgDUOvWuBbSAzZPUgYoAJ0gHcA+tZ3FeD23EVJAEU/SQDn5EdRT5rh61k+LtGavTPCT2s9lOYbhCrc88w3mDUCvS/SVdfDVfAzHIp9M7V5oGumE+UbJuNENyoR9lvQ0R84250EjZtRzsadCSZ7thqkyOprHK5kkOecjfnWopKsCozv7P7VkI2pdX4iT86SA0zc4RGBbs3i1NuKW4YcWa433NGdjUJ/wBikQUx0tGM+1mouEle0kWJBLlcaG60vHMJ+ISdRGMCtBNoyRQboarQrwuAwWUUcgOrc97mN9qedV08htQCp1Kwx76MC2MED3Gtd7FaFZRJIQOzLKOgGaDw2O4AnE8LJGHygZcZzWspxL/010r5AA6mjeqFXYu2VfIQ46AVOvIOoFf5ql/bA8KgkKpJ5AdBmghmhZZbiCbVHGWhcjWccvMGnESYxzRzNzY6HB6HkfdRbRVFuukDDb7edXwCoX7w2HnRkR8mQ8d0OKws8+qJbfcHqx2Jx7ga7iV1dwQwQWo1yzFiNt1UY/etC4h1SwsFOO8h8sgEfMfOlZ42k45AoHcht2y3gS2w+VBSWrBYeKVI49cxVFGMk8s0AtDJcpLAqgspJYDGcHFUvALq9S0X+HF35NPjVoohFclUU6AuM4zv13pk2Otuw7nkRnIoQyRk896OSegoCtqllUZJVv0rr+FkUJuyPy4OUFRyAaHcnmcCrKw1Ac67RmMqihfWhIrh8AoCPHJrmnLlJs6IxqKQ0xHICq46mq9/qVz5ZqzE6R3Sf5d6BqBSxiRQgcrr2FGI0gUsWBuItPidjTDtjerYsrxy/wBE8uJZI15AyvpdAOp3pgEHcUnJ3rlVzsBn502APGj8ublkYvxoJQQC8wVRhzDCioAqLy5Deh3OlQudxqo66Djly5YqDk2lZZRS6AYwScc9+VTRHOUAI5UMV7PxJcsa/wBHlfKjxyf+TsV2K6urpOc7FVI3q1RRAVrqsa6jZiAKkCurqBjsUDiELS2MqR516cjHiN/0pipBpJK1Q6dOzzMHEmEemdn1Dk2M59abh4pFyeXfzT9jTPE+GLdDtIAqzA79A3r51gywS276Jo2Q9M9fQ9a8zLg4vZ6OLPaPRw3cTgEOKbjJcZjbUPKvJQAuxO2FGo+daT8beNY0to0AUAMWGcnyFczxPwdCyrybyu34qq0mOag+6svh9yOISyAoInA1HG4O9Uubq4tGKNCwOdm15QiglKLpMa4SXQ9eurW7Rjus+F2OOfP5Zq1vHDGqMNQ1fdyax4Z5p7iNpi2CTpJGBy6Vu26kJGoPNaOSUq/TFhGKf5QUuo57+dZ1y+LiZ+appBwOQ8a0yqx4ySSegq8cVvl37IEvs2oc6lHsZs+eXQxM48GP51RNWkhWCjqTTPEoxFfTxqMKkjAemaBGyoNWkFumRsK610QfY1ajSpMSlgeckhwP9+lGM6Q5YfaOORK4VfQfqaGWZuZycdaE6MQfMVMqbqTM8almySOpqGJPMmuVMRKPIV2ai2VSI07UW2JDsDvtQidqLBsNXM0BhjPhUEnnqNLSXOiTQAT15VYyEg5Gw642oUYZSUg786YSUMvPfrWcuS27gVdSqtnOT64oNGHzKoG5ArtWeWKVE8TDTJGuPIc6t2q42Q7eG1BoxXi8LS8JuAACQuoAc8jevIaWVtLKQw5gjBFezW4deQAHhXnONKI+JzMv+Jh/iKrh1onP2Z7gDlQG2Deho1Bf73oa6ERkeulyQ5zsFP5VlxnMMeMAhRite9QRQXBHII2PhWLECEXfpSw6Gmei4YWWyUyDT76PcSBIXf8ACCaDEOzsVzjOihTkvbKpG7lQf1rmfZdLQa0gjjhUMoDEZY9c86YjIIwPnQFjIH8Rx780aONhuCGHlSWM0XO7rtsKJHu4zVF9miR9TREYXuZzpB86FM66lCryzUF+8RqxVSNT4z76IqRxG+rYeQFQ3smrZ7uPOuG9ZBHI9oxQp50t5cPq724whb8qhGIQb7Us97LJc/8ACL2sYGCQMDP82cfI0zVojLQR+JWmBrlKb/fRlA+IqXu7fsnnSVHWMFjpYGrCa60angOPJwaxr26t5p44ZrFo3lcL2g04I6jI3z5Gk4WImO8MRktzPIftJzrb9BRY9SjBIG5PLNFbA7o5DpQHJBGAcddqoy8QjllGSRjwIqlsVIkK/ecnNSWDrg5G3UYqLbGgggg6jW8BCsR150FBmQmjFVY4xz60RIEI1DUCfOlo10ANQxfGAikeRwfnR3hIGQw94oBZlOCmfMHNEK2CJPbxlgcAY36GmSeoFBi1B32K6jzorFsZyMVgAFEbM7EZIYjPXnRQcAd0jypeMjs5Cu/fJ86Iky6tyAKzdvYUqWiXBaTDKwUrRApxscbVSRgVypBOelTlgQCmMnArGICsM5ctnpgVRJAbgx43GD8aNSQyL98ddP5GunHkccUkmc84KWSLY2y436VWiHJXFDxXo/DyvJj32jg+VjUJ66ZFdU11dRzEV1TXVjEV1dU1gEVNdiurUFE1WSNJEKSKHU9CMirAZPhVipBGetQeSHLheyv1zrlRgcQtoLSCeW3yM4QrnIBz0rGFbXFJdfC1PIyS7DqQM71iZrgTu2dzVUh3hNwbfiEbdH7h9DXo55421W8cZnkxgovIep5CvMcNtvrl4sTOUXBJI51v8FOmybfOZG3PXepZEuyuNuqAzWM5Ec0ssaiLAWJATjOBzrUjwpGR6AUO4YdgdXLWPzqI21NmueUnI6YxoeQrnIG5612rUxHhQlOMVDN9owAJ2HIUiAzx3GFxxa68O0OKzyN60OMf/U7jI+/SB512R6IPsehA7JHxzFXlxtnYnYbc6rYrPcIdCokYPtvn5DrTfb29k+FctIeZPebH6VFvdIsloZjaaSMFIAANu9IAT7qlnKnDwSqf5cj4il0v5ZlPZxacH725+FQWd/4kkgYHYK2PmKnTvZRJFjcwscI4dvwqCT8KvHPpTDjT5DBP7ChHtGGOS+A/U9aqUxTUjBfrRX2AAfxN3jQJXdyC7knP3jXEAV2M0UqAzQAAArjk9a4eyPSoJOKmN4OFdqIO1RnoM5rscs0QBAxY4HwFZXGIZnkil+ryqNGN18D1x61pgEsCcADoBzpy2ZlQ4JGD41lLi7BJWqPGctjzoMm2r0P5V72aCK6TTcRrIP8AMM/OvMfSHhcNhEk9uX0uxUqxzjbIwarDKm6ITg0rNXicxEEsbDZxgN7+tZUR1OijnkCtPiELAEasoeasfyP71n2SY4gqL3gjcxTwf5BJO0b9wPsAPAUpaKzR88ASk/AU1K5ZMFDiqWKDJU8s1zvo6EMqffR4mwNqAyKGIRs48dqtGSGAIIPmKkPphFLEtuRg9KNuIx40Jf4jDx3q7scAE0bEoox77bAb1aMkEkdKBlu0bBHOjxKN9Xj40TMplixwxAFWUnkTn3VAwGYVy9T4UQFpVMvZQA4VzhseGMmrzMyP2EHcxgbVwZVeKTbbH+/n+VMTQM0gngGobEjrmr4km9nD8i10Aksp0VTFLI79Rqq1zbhCsunJ2yCP99arOhlnykUilvayDzq/FbiKysS7nIQbA8yeg9SaecXoljltirn2WByGGRXA5iGfGlYDIljbgjU6IAwHXxpqI5Woz7PQh0WOwO2duVRbewcZXvHANSR3Tv0oSg8wSCaUahgkqwy2aMrMi70qc6Tkg+u1MK+NiawrLmRcd4UvJp2wKKxQbFSPQ0s405IbUvh1oMMQ2cw+e+KGr5XBDDzIqyHUgUc81RdgKJqL2UAkjdtWO90optVUlhIc1SwJxNkAd4EAelHY7URd2JzRvpOllOPjVlSR0XbfIOc1Zzz9DV4ZMIoHhSN7H3RQghtwaTUM17MVwNBUDz2rTDAHUBv41EsYfDADPj1p09NCeUwS5OM86GeZq0aZJ0gal6VzjDHNd/8Aw6X6aOP5y0mVqMVNdXqnmkYrqmurGIxXYqaisY6oY6VLeAJq2D4UOcFoWQHBcFR6mklOKi3fQ8YtySBcPZmtIy25K5JNGuLgW8DyyHCIMnzqLcdnEE1Du7d2keOsRwyTY7MufjXzy3M9x0oCdxEt1LZRjPZsrNnqATWjDZ26RiIRKw/zKDWVwaRmddbACJds77ZP71uRRHZ2bbmBinySadAxxVWKSW9va3sZhjVTockj3ULgzY4ehPUsfnUcSmxdsM7iA/Mn9qrwtitrEgHTkBTK3AXXIavJAI0Qn2pB08qNFv4igvbtNcRBsgIC3Omo1RNjlj5VNpIrZdSowCAfXegSXCCQ4cLTaSgeyiL86ALnS25ABPTaltGSZ5Hija+IzkHOX50kd28utPcVOridyfGQ8qSdkQZc4FdK6Iul2PWsUnEG0idYEQaQMHl7qtaWDC5kB30ZBY7VTgEsct+2EAGMYIpyIETXGokkPppJ60NjfJ2EjSKN8OxbO2ByoxwD3VApR8mjxnXGPEbGonQcSTzNCNEYAczQw48MGmQGVPtY3+FTiubUxG5wOlRLIIk1H0FEUeUkooI5CpxtUxDXCjZxlQavgDkKmxwYXyq2AOtSTk12nxrWY4HyosIJ1e6qbLzIq0TYY4GNuZoMw6nKs76QRCXhExIyY8OPd/5p2NiareRiSznj6NGw+VTTqSYGrTRn3NuCpNnLo/8AtPup/Ue74UG1Aa57QEo+MOuAd/P96Dem4tRmXEsf405j1FdbSxXOlnCsQNmI5iupXRNpN6NlJ2KgOyb5xzq0eBITtv4HNRaMyjK9kBjGAuKZJ1SKXizjqMGpOg7QPs9ROlt65ndZAGAK4pjCNnD6T+FxSz60Y5AI8t6VIbkGEiHfODVHZsjSwx6f1qodMcj8Kq0kZ5OuQOWaFGJRWkJZcEE52NMxDuikrJkCY7QDNAuoLyaYmK+McSkYRTg/KmStgtmj/iMahM6WOOdUiRzK+XzgDmaKBpGNQoAbLYDR6XUFSMEEbGs43nFeHti2WK6h6JM+hx6N9737+dPASTydjE2kAZdxzHkPP/fWiSWtvZwaxErOdgX3J9SarC7pHPlkvJlD6TcYmYxQcDlVwNzJINI94GPnVRaXtzcpdcVmVipykMfsp6+Na1uq3iMwRI5Fbmm1BnJj2kGGB3xyqjlTqieNRlsqE6qd/A1SGVu2aLAGBkHGedSGyMg1mI7w8ajJBw+VNTqzrujay2CMr79qiNQVz1z41YjmaomdRUHAqYxdh3ehq2vvHHjVcnHOqlsOfCtZgjYO/KgnUsgYYwDVy4xzFAc9fSiahkSFiM4qSN6GvNfWrsCHO55nrRAWszpMnrTEjgDOM0O2UGIk89XM1d1GkgVhH2JTykBtqNCDpXIIOKVusxrurDJ8KPFqddWDSMquhkCudG0bEHA5ZqoJ5NXM2VxmiqEaZSBisxB2J6UWcDSCOYOKVVx2nfJyORpqQ5XPiAa6PjPjlRD5KuDAV1WqMV7x4xFdVsVGKxiKjFWqCO6R47UsnxTY0VbSLHaDNAz2jRnpuTvTugdmoIyMUEL9uBgAbbYrwI5pJSXs9r602n6E+30TdmVYsoyRpPKs/iNlPxCRWknWOP7qAE49fOt68/8AaGkPaKYHI0IPjtBkuWmYvCE0/WBzCDTnx3rdnuRBbNM2yxrnFYtgypCVJ3klJ+f9K76QXOLeO3XPfOpvQU0o88gyahjsS+s3F2007qTkEZHJR4VucOPZ2aBFCjAya89FKVsjFn2t8eea9Dw8FoME5bGMYqmTSpE8at2yHmxeMSCe6BT0WDjCjx3rP3e5OrC97AHM49K0FMaKCzNjzwBXPJFw+kkYyAPSvPcWUxXNqyS41FlI+ea3JLq3jiLFkwOuc15XiMqzXzzA91T3MDpimwwcmSyz4xpiBe4uLqQSAxkHDMV5+lFhigSTUEEjDnr3z5f+KHLNq2ySPzq1t7R9K7lCkcLyNs0b2zt+F8XtLizDLDeJr0M2dJwDsffRiVSa51EDMmflVePf/T+CT5BOdPyP7V0kaPdSt3irYOx8hXHP/Z2YBea8jTZMsfCl1uLwseyj0jzFPaEX2VA91cBzNBSSOhpsFEksgzKwU0ZIgvM5NDYkHnUpIc4NEAXbJGDt5VEiK64ZEbBzhxkVYd4eNTo91KGhuLAjUAYAGwq1UhHcAPPFFqTKIqMA1GT6VJAJqviOoooBB0qdufjUo3fGaqV1ZUE7+FUFtowXnbTn2Y13+NYBoRsq41ED1NFlwYHOfunl6UG3ihhJ7OMAnmx3PzosxJik5+yfyqb7MLXdurg47p+RrzckUtleHQmVc+yDyr3FzZ5yVO3hXmeMKYJ0DjAxXVC+iDaey9rdOF70MgHxrQivUOAWIPgayrS6OnGCfDFPx3CvGO6d/GpSRVbQ/wDWcqQSD5Gl2lXV3cqT4cqA0zOpUsjkDcOn6ilS+5wrL5ocj4UEgmosoP4CfE7VSaVmjZewDfyuDSUT5G8iZ8wRRezZwwjcDPPSdj51jUgtpboVx2O4OMalp1LZRu0TA+RBrOtEuFlkjEnsnO+N805/xA5yAfClbA0HiQLI4IcHY7DpR1jGQQoH8/8ASs6OSZp3Xtzt4IOVNKZT/jMf+gUVoVoa4egBmzgHVn3YH7Gombt7oYQyJH0HWlwZrctKQ0qn2gBk49Bz929OWd1w6YdrbPESNu62ce7pXTiaWzgzRbdC/Dz2d20eMasjB8aFxxuyCMBlmZVA5ZJP7Zot5PwuzjLSzKhG+O03Pu51lJNNxW8F1jsoYjmION3PiR4U02m+QMMZL8hoA5UjszG2T3H5keNLXsErSo4jbUpyNO9PsxGBcQddmTcfuKl0lKroEhzuc4GPjULZ3oBFfEgiZSh8xijQYcl9YIoY7VDpkUHPiP2zV41QqSFxnw3pGPYfAxtigguXJCn3V2g/dYmiJAIyZpZNIHPfA95oCylxJ72Nx8RSs5C5IC/Cn4bi3nVjHMjoNiUbOKTuYtgCBhtgRRBHImERiR47ZFFbffFCgX7NMjpvVpl0wls6cdScUUFyGYQAnMjxpebiltFOtsHMkxOOzjGSPU8h76BereXPD4V4e4+1IEkikZVepFUThsUNjJAltEsZB1maTdvNiM0yS8nPKVsFLxU3Nw0Fookt1/iSnkT/AJf3pu1Oxxms+GB2WIQyW6RkYUQLqGPIn9qaNjFG6rcXRcucKjyFdR8gOdJKvBaFQjsbe5giH206IfAsM/Cqx3MTYdWYqSQCVIzgZJ36YqpjtrKF5dKRqo3IQUlxqaRVjghVnuJl0gLzC5yx+QHuoLehZT1oagu5OyuLmUAIF7hzuc+Iqba2mlhBlvJgoHsooX3Z50lNb3E/ZolssSKABrn5geIUfrR+H8TMkM8wQ9kJhFbgDDSnG+3r8BT247Qj12P2KCSxgckksgJJNGaEhsDOKHbydnbxxEAFRjA3A3phXDHzruh8mXSZN4IvdAChDMPA4NLLJK8gUJpycYPM1oOo7Qk/ewQfSryIp3HtDlmr/wAiTRH+PFADDiWMbaSDnerXKRxxscAbg12tu7qXl1FDupA8cYzkMT8hUcs5OLbKY4RUtIusg0ZBztQQwM+etWV1SPBAO1VVGYl1Tn4nArzUdnR19/7Qb8yBSBwiM5+6CadugxiVWIG+dt6z7wxx2c5IkY6CBk4FUVdAV9mbw+NmjjZyVVQXzyrJvJzdXLSO3M7AdB4U9LK0dq64/wAIKPjWT1ArpxrbZHJ1RpRRRxwQmYBUdgSS2CRzrXiuHS0l+rxd0KArDIHLqTvnNY8KEXqJNIjCMbjotbz9hFAUeVpML3QR18T0pJpseDSViyWs0lyC91pVV9mIdfWpmubOzyVXtpRzLnOPUn9Kz7riIRWji6nfH71kvI8smXNPHA3uRHJ8pLUR294jNctu+QOQ5AegpNnY4yajFQeddUYpdHFKbk7ZU0e2/iUHFEi2lUjxovoEezU4vhvo3w2T/lzY/wC4j9aM+0o/zRKf0oN/lvodn/lXGf8AuU/rUXEvZizl0swKaTgevzrzpnpYeyzE5qyDI51VnyMrG2PEjH51y6ivPHpUzrIdRnc1TuA71zRk8yTVREudlHwqiEfYdJF+7v6UUMSeVKh9LaASzfhUZPwFXjEzswKiHbZpf2G9K0GzRQ4jXxxQfrsIJ+0U4594YHvqg4RcSoDNxJmQ8gqYoNktrb30tp9WHaR8nc6if2paTDyYyt0spxbqZfFgMKPfRAHDfaEHI5LyohbPp4VUjvetKOSD4AD0ru8OVdjFd61hRmIHAO3KjS/wX/kP5UCI9wbcjRZT9i/8h/Kka2Y0Gl8a8/8ASHRJGvjzzWzIRivPcdfAA8q6Mb/RzSjSF+GwloFZSDnzrShhILKQM5rL4SxNulbKHErZ5kCky9l8bdFTaPlnAPxpbs3Q4wRWo7DRVY1V8Zx76nEdyoWiU45UwowgyN886fjgQ80T3Vc2qaBlRz8TR4snLIjOMKpKZlLBiAMDltVXJ55rWmtkCAgAYHhSMyAL0oO0GMlLoybS9jW4laSVUJGBnwrYtrhJU1xuJByypzWHEFW4uQEz38BVOOnoatw6Rk4td7kgWoIHidXOmSsM6Ss3WvMMI4ozLIfujkB5npSV7wSPigZru2tkkI/iICHH/VWtZWwiiUc2PeY+JrimWPaEgflTwT8HDOZh2nAOHWICS2+qTO07HJ8h/sU1PZzp3oXEgHR9j8a1RbhomD4YHlSCzOsjQaslRkE+GcftRdvsfHKheO6IOiVSp8H/AHomqM76Mea0WQqdpVXB8eVANtAd0XH8rYqbOlEFhnKyMPIjNSrAgZWNvMbGgtCV5SN7wDQRjfDfFSKwaTHhPbQBp7iQRCMffP5eNZsgn4lBLfdhLPGzabS3cAL/API3lz50xaqstyscyLKrAjTsR6kUOWey4lcCyjnvY40PZ6IY8RHHiQOVGJzZVuhR55Ugj4fY5mcFfrMsKjSDn2V6VqE8RmlS3jiFvEiDLudWT4bVyKnCLadnKGGAAgKMZJ/Xl8aWjkv4OFtNpD3t7IOzT8GeXwG9FyvoXodKs2IRcSnsz9q6OECk9OXPyz+dcbezg703Zk/imbJ/7qo0EFnwlInnAjU5llO5ds7nzyamwNk8qiCO1J06vs+8ceppU9DxegPERZwdmk0P1i4f+FCgILeuOlJSW/F+IzaLmJFiB2gEuhceeMmtS14Zouri6u3WWWVzpYZ7q9APCuv75LFOwgzJdPsq5yR5tRUl4Fe9sXaSWztVWGKF55HMNvHGpCjHMknoKpePNZvE05L29qnbSTOBmWQ8gvh7uQqxivBwyOzhMckh7rzFsaVJy23OjSW8t3erJeCMW8O8cQ7wY+J/at/tm4yYrLbyzWdlJfXOmJpFmm6lmJGhAPAfpRb+E2vEjeCTtJ5l7OGI7AeJPlTkthBNcRySlnSPdIie4PdQpoI4+Jxyr3i8TAq7kjpjGayDwaCxNeMYpJI4AF9oLISx+WKXvrxJZVit0KSOCvasuCAeekefjTEUKkadJUj8LUnLb6OJxMWJCxtjV5msqbKOCHbdViiRIlUKBjnmirKR0UfKhIE0DLjl4VyFNW2/mRQspSG+01LE567UfNKIQbZlz3kOce+mFGQK7oO1ZzTVMhSOWNhSdwf+IC55ZYD1x+1MHIdqRc9pfS94AIqqSeh50MzqAMX9hjtNKgdcVUSOfZU4oMtxDDAZJJlVQNiTzpeyv+0iXtsgsqlQN85rh4s6eSuhi7lcFQQAOuTWdxKTNiyqd5GVcZHjRbm7Zpj2drK/QMVH6mgXb9vAiTOISr6+6ATt6VSEHaBLJFIz+JFUily+cnAxy2NJ21nNMyuUKR5yWY428qfZoYmLQwgvue0k7x3qnaSSMC7EnNdkYtKjhyZ03oKXgilaSJBqwAMDZceFLXM8kmxOAegqxXnQ3GRVIxSOeWSUhVhQ8b0dvChNy99VEOqK48qkDrQCRiroCDkVGKurYG9BhRpS9/6JcRjxkrIW+QP6VQF5eExBCwzGwwPHYij2yiXgnFUG/dDD3gikbKSZuD25hGWVgeeMbZrgyLbO/D2hmJdVsmkajp2ycZqe1SNftSEz0J/3mgJOEXS+kEEjCnON6nt05qApG2dO/wAalR2WFV2k3jjOn8T90fvXGDWftJWcfhXur+5qFnBGGbJoykEjBompFMBBpRQi+CjFcgwdqsY8KcFjvnvHPzqhOkbkgjw3rGNSycmDTn2TWZxQfV+L210NhJ3W9235Gu4XxEyXGlUOG2IAprjURewDkd6N1b06GlScZGdNBsYqcg7ZqgEkluOyKCQqMF+WaBELlI3W5EZlUkDQcBhQoaxkHmDzHOp38aEHzjVsQNjUiZW2ByfBd/yrAGIVAVhjAJycE1YIsNq6KxICNgscnrQoxKUJ7KQA+K1dlkEEmpG9k9PKlZqGHkxnNed47JknyWtuaQgGvNcakD6/QCr4l+iE3+RjhGPq8Zyc4rZXd1byxWLwr+Cg35VrCTEqIOgyank/sy2P+qGnUmPIIAoaMVcDOKDcy4UDPM10EhJ8RUl0UaH1udLAA59KehlaRCNR99IROPAD0piFz2mPLNZNkpRGpXYjnSNwe4TmmXZD7RFIcRuYra0eRgMDkM8z0FHbYIpIRIEd22WYCQA5U4I6Hl5VSJRFxRJcHs5kMJyMEb5X44x76zVuJJrlpiVU52HQDoK00lWeMhi77aQAR3f2/OrcXEzfNHrLWQSW4II1AYrn7y95SW8cV5v69fW7q0IimbGSC2C3rjkf94o7fSeZF73Dpi3gHWnizknhkb4+yiJfYVkcMkW54rdXA3ijXsQejMTk/DYVjzcUveKkx3My8Ptz7QXLyEeuMCtW1vOF2tolvbzxoiDCgk/E561m0jRxy8ofvNEYXQcajjypQKkgOUiJH+XFTcGK8t1K6ZUzkFWpUW6xewrL76k2dMVorPEFlGlcBh0NCWGQyllO1GkJAByTg8jXQud9qmy0eg9lAcyl8qSukHqM10EVvwexLSyDQmcADmf3qO2K50EqxGMjB+VWtbe3a5E1yz3My+yZMYX0A2ox2znyRldi8Eqrw+WfiyKizuZVRuq7YGPHblXJccSuLJStsFmnc6HYgdkh5EjnkCneJTxx3Vh2m+mZn0gaiRoI5epFRf37iyV4I27ec9nChGCW8ceXOncV4ImVO4ur6OFVJtLV9Cg8nYdTWrGBkAZQ9CuBj3UtY2F9HBHFiCPTuzsSxY+m1PJYXBwHvHH/AMcar89zWpjqUUhea2u5Dj+0HVT0SIKfjWbNZQWc3dmaPVzLOCT763hw2Bj9qZJj/wDclLfLOK6azjjURWf1W3mY4DNEGI92Rk+tMoirIl0jG7a1hhMslxOYxzYZx8cYpGb6RWUJxGtxIfBu6K1Lj6JLeP2t/wASu7uToHYIo9Ao2HpXmOMPbcN4tPZrw2xkeLSO0kDPnujoxxVI44sV55BZfpc+cQxIPDLFjT/DeJXFzcZvoiuIwVbsyoIYjx54rJgvONzLixieNTy+q2oX5gVoWcN+l+7cQ7bLQpp7V8nORq2ztvVVjjfROWWdWbxgdHyjnHUg1SVMTI0rsCO7nbxrR+qFog6sRkZzVbq0YqGByQPCuTjTOyOS0hfby+FcFUsN1/00GKaTs+7jw3NXWVyMNg1qHGLTP1pw3J1IpmE4UqeY2pGNljlRwTkHdaZ7SMXDAORqAIy+P6V04HaaIZdOwpUdpv1FeculmureZ17pafUig745Z+Fb9xKqQly3IEdKwp27PCrgEHkPCnyJukSc1BWZS8LlLq19dI5A9nBIA8MGnVNvDp0hmZFwpJqkmXbLc6jsyRyocV5IfdJv8nNcyS5AJA8qCRRY4iGO4q+hFG5JrfZCJvpyz2xRhsaqvMUyzBRsBS53bNUhPl4EyY1Bd7JPWhPROu9VaqEhaQYoTDamihc4H/ioaJADtk0XJDxg2K9asOVEeIAalHuoYI3o2ZxaOrgK7nVl9oetYFGxwdTJbX0Sn2oVPz/rWdwbS/B9L47jDmM+Va3AN7yVPx27fIg1lcETEF3Fk9yVht5Ma4s3bO7C9oKdC5A55PIYFUK5+77yKLIqK2T2uDz7/Pp4UG1k7rxuqMytzYZNRV0draJVM/fXPlTEW2zHJFBaVhsFVf5QBQ+2fOSc01WLY+djkEVUgHHQg5yDUI4kTUtSRuQDvQ6DZxZ8jLnY5rXdEurVo2/xF91ZOM7itC1mxbDOCQcUkwoVt5hGzxT91kO+N6tJJAT9mGwd/wAIoV+47dZDsXXGw2OKCrgjnWq9jIaJ0oGEajfBz3sfGi2UzCYrq2PQbUO2ia4ikCFSRjCk7mlO2aK4KjYgbHrnkRQb0xJTjFWbrMACSTgVRizwuTE6gKTv6UrZTyTK3ad5RyPiabeT7F9/un8qRMyfJWLXSlEPiK8lxVyZDvtmvX3EqmIlhjA3IryHFmBbAGMnOxztXVheyGZfkc4Ux7NTWhbSyyXsrKjFFAUHz60lwsqIV3zgU7ZXEcduHeSMFskgsOpqeR7Z0Y1pF7qQmVVIx6ii25HjWezB5iwBwOoNP2hbsxnIqcqoorH4xvzplVw4bXyXGMUtEAWySaIWwxx4CkQkrDSacY7UD0FYH0mkCW8EayatTlseg/rWw4J6V5Tis7XHEzGcaYm0Lj51XErlZObqJaFcDY86KBIjao2w3lULu1ENXb2ZJ0O8OF3dpIYRGHjIz3ihOeuRS8961pdrZSxOsjhe6pVtWTtv6+lPfRuTH1wnkGX8jS9xapc/SKK91Hu3EcQB5YCE0lLk0LKckrLs1zgBrO5AGw0xD8wd6vDIZHcuqxsM5WVNAG3hn4VuTIzQOYURpNJ0g8iax4WZ2eVyheT2hpZQmNsc+dTKKTYbhJxcXSg90BOfjvvTcxx4VnWk6RcRltx9r2+G1JnuYHXypib1oMz7KyOAh6knAropGVMrtmk5AWmVNWFXc486YyFXSCSB40jRVF2kyTnem4XAiJUAHGT51nkgn+lP25wmcDGKyFl0GtUE3FLiZhnRGig+HWj2tpFJxB7k5dkUqgJyEB54HnVOGELLeTH2QwGB5KKaQCZhrnRSxzoQ4+fjXTCKo87JJ2WluVhdlKE6Rljy9KsO1mstYB1HfSuxI8PL1qupRLI8Meoscambb4eGBUrNK6x48CRoGAT0HuplADmvAFbSZACZNJL7LHtV0S3hZjhpDH3i58eWBRUt5VdNRXAXGoHl4+/zq62w7Ps5GLqBhRjAH9fOjUUBzky1u7uW7QAHmAByHnWZxLglxdXYnsr/AOqaz9tiFGYjxDYzn12rXQRxLgYUZ6nmag3EIP8AEU+m9a66BR5D6ScB4s91D/Zk15cQPHhw1x7LDqckc8/Kl7Xg9xwy7Z7opqmiUBVbJGMZyffXtTdw7YJI5ZC8qxONzq8tu6baomI+I/amjLYslobjmkVFOQFHn0osjllBDUlFqNumr8I/Ki5kSHIXVpGcLuTXLbbO5JJIzYYyNWJD7R2x5+lFC6RgyAE+JFYZ+kUQB0WshySe86rjNVbjVzoBFlAqncdo2r9Kf6pszzQR6JEJkAZwQfLGav2MJbC6VI/C2DXnYPpAonMdxAqlDsYTqx6rz+Ga3La7hu01wPHKvXS249R0oVPGzXDIqBMZnnaHGpEIJOM561m3Nwsc7qVLHOTvW/by/ZSd0bkj0rCurIyzGUNp1Hw508ZynbsnOONNcloXNyx5BV+dT2vmSfOrGziQanZiF3PShW7gt7PPl5Us4v8A6iuOeNp/Wugq6ixzn31Yg1YDvZqcVeGKMdnFlzzlroAymh6T4UwRVCKvZzUAZTnlVSD1ozc6qo1OM8s0bClbOCaF8zzpeVgoJY7USe5QHC97z6UhdHM7b+lTs6lGtESTl9hsKoKqKIooD6Lr7NWXZgaoNqsKfnok8W7NrgTf+pxYPtRuvyNJcNGi/wCJQjGe1bn65pngr/8AqdofFyvxGKBCDH9JOIJ47/FRXPk3ZSGmg0sbsCCyfE0k8EyS610EkYO/OmGniIzrFV1O/wDDilb0jNQi2juaTFyk2e8U+ZqCCBud6ZEN3zFrKfVcUQ2V2wGbdFP+aQCqKQlCSzywo7R7nGRmi8PvmudSSgdoozqAxkVNxZSwwtLLJAqqMkAljWRBdNBKzoF7wwf6UaTIzm4SVm68qLks2AOeeVRFxW1jUxqHffmoyKxuJXCyQRtA0jKTmXUQCvhy6edL25btCqjY7414FK4WhZ/Id1E1bi8lDOYzJgvqUSLlR40xby637TUh6kYIx8aRghLI2Ubb72qpjDLcRQqjM0jBNLnZs+J8MUj9E1kkvJs3999XgCoT2zexg7qfEf760lqhhhxNpaTmxJ9g+A8aLxGzVDZwIzLGuVU516WrN4taG07MBmZZAQzHlmkjxdL2B32M23F5FZxGg7NvYUscgeWa0uH3c1xayiYAlFI159rbqOlZPD7Vez1EY29R/Ste2iESSAZ9gjxxt400qXRTFOTYxxB1W2fVjljNeMvX1S5GcV6XjF3IsDKcMD0NeVmOST410YY0rGzS8GvwskWj5A2zjNatqojt1K4DYG+K87wgM0kwyf4ePia9AoCxAb4FRzaZ1YHcUdJKwyDg5OOVOQtkDCAVmZDSqM+daMB2G9Rl0WoaknW2t2mkOlVG5Arz15xOW6nLozQx/dRW+Z8TV+KzPNxeC2ViVXT3c7ZJr081qtxEUZE0kYyIxmqwSgk2uzmk3J0jykd5crjE8npkmlQh+ts77ljqz6mmJfsrmSONi0atgEiqs2og7Z8hXRqrQnb2FTc1LNgbk0NW351OqlKWaPB3VBewqWDuqsPyP50aHvXcK4b/ANxKxHXuqBQeAxrLdTsxC40KD4ZO/wCVbicPg7Ussyqy6iGIG+TvjfmcU30t7OPJ8hRfGgkQGwyRikOIwzAs9oe9JsyltIPn5jyplL2ONVSW5iR8DulgCMjwqsk6y8pVYeRFc/Bp0dMciasFw+1W2jYk65n3kc9T4elUv27JNR0jJG+cU3FJGy93DdCVbO9ZHFrpG+xMcvjqGCK0ccpOkNLNGO5FcK8rMd+XXypiNgPugis0XiKoCwsMDq6ipF/J9yFPe5P5CnfxsjF/mYkaR0k7KR76dhyVC42xWCLm9b2IlHpGxogbjBPdDpt92MD86P8AFl5Yj+ZB9JnpuEuwjn0pqftSCufIU/3iwafSFByI1/WvHx2fG5skTSoGOT9qEz8KJ/YN9J/GvB55ldv0q8cVLs4ZZbd0etRraBctMnLHfcbChvxbhsIw19bKB0Dj9K8pbfR0XEKS9vGA4zvEWPzNNx/Ry3UjVO5/ljVf3pvqXli/Y/RryfSThKb/AFsP/IhP6Uld/Siwkj0Ri5bBzlY8fmaH/YVsoOkyZ6EkftXDgUDbSuzDwBxQ+teEMpe2Ab6RqVxFYTt3tWWcDly6GhHj15jEdhEo8XkJ/ambnhEUEAaFWcg97Ph4043DLMtkQqPQUyivRuX+zEbjHE2OxtI/5UBPzpR5bq4fU90SyjSNCch8K9VHYQqNl51b6lBgZDbedFJrpIFx9s8ppulkVy1zNp5KxODRjd8Q7NlXVGCMYJxXp1toFGBEvqRmriCIf4Sf6RWcW1RlOKdo8nZJ2O0iIG332ORWyeGX7oGUREEbAuB+lTNCG49AAgK6C2MeGK319gUijeh5TraPBcW4dcRnNxaL46sBvmKUiMErow+xkB2kRtLfH96+gTKrMQQDWN9UB4hGGhVoycPkbHY0GmmNCaadmPBxuWECKeDtCpCtIXClt8ZxjHhWpMW14OwB2os3ALOVCoDJ1GDkbb8v2xQ5F3LHqdvSlUFF9AnNzj2J3gItpCPCkrcESKaYv5RtCp35t5Uqv8RT5ipZXbO74kGsdvyPCpJrsb1x251fG/yrPPyxqbQNjQ2Y5rpJQNl3qCQRkU6aYrg1tlGyaWkJLEE5FFlbJ2O2KCaWUvBfFjrbAvQTz3puOMOWZh3UXJpQ1kO3shauvLeqCrCiAnNSDVKtQMaHC5NN7bMT7My/nRbodl9MZx+NFP5ik7Y6WV/wup+dPcbIi+l0T4wHj/8A9H96nMy7CR8QmWTSFjUA47q0ybyZttWPdSCr9sw8GNGAZm0opZugG5rlo71VBmnl/wCY3xoZdmO7E++qFjnSdmFQ6vGVZlZdQyMjGRTJGtArpBLbvGTgMMZrG/s6bICshHjnFa5Gc8x76UlnERIViTVI34IZIRltijcPkj3eVF9N80O2AV41cRah0YYprEs51NvRFs2YjAJwdyPu07WiLxJr8kqqojOY9OeR1c6zFuj9e7eIlRHsmTyot72zFosxsAc6lGM0O04VeXIxFEdPVzsKWMUlbJOMm6SNVuIm5gKyAZ2KnqN9jRrm5huLZI7iQakbVqHM4q1r9HdKfbzE53ONhTv9kWSDDNn1aoVFPR1RxtR2Zv8AaVvBGNEDMScc8UKfi8+lhFEiAgj5VsfUuGRjvRhhz3zXNLw1FYJFEO6dwAelMnG+h1FrozuMvrjAcYx1rzk4wcV6PjaEbY6VnW/DYLlk7W5MSshZjjJB6+ldEJKMdnLl7ErHtQsjxNgrgmta24iCoScgE8m/ehcEhV2kRSGVmKhjtkeNA4tZvZ3LRHBUbgjcYNK+M5Uy0ZuEU0bEEchlzmPlz1E/pT4KxRs7vsqknA8Kw+H3sQhAmlAdRjfyq3EeKRNaNDAdZkGGPgKg8bcqOj7Vxuxbhsj3fG45Xxrd9Rr1HFJ3trCRg+kt3RivEwSvBMssZwynIrf41dtcWNo2dnGojwNWyQuS9EMcvyzNjkdW9o0RpcYz8hSyt61aQkFWBO9WoVM0bG0uL0t9XRW04J1MB+daV3wSXKtCigkd5Qc499W+iRLLdEncFR+deircLIzzyi6R5qzsL3h0pdyOzlITsxg5bpWhBZ3odTPKjjThhoG58a1GVWxkA4ORnxqwGKbj/s53kvtHnjwTN21zcXLySPucKFGwwOnhQ5eDwAYVZHHXLnFek7NTzFdoQ7YAoOIyypeDzXDLOOJdMUfZq572kn961U4TFnVIELZ54ztTFtHEsK40jBOfjR9aDmwrRgvJp5W+hZeHwq+dIx6UO9s1NuOz2w4JHjvyzTvaIPvCleIzILCXB3xt8aekkIpNtDIijzsi7eVX0gcqElwhRWwckDlU9uOimiqEd3sLiu6YofbHohru0fpFRsBW0TsrWNOekEfM0bNKWtw0sbaEHddl+Zo2ub8ArJha9hamg5mPQV2JvFa1goKeRqcUBhNpOXHKraJOslaw0GzgV3PlQezc/wCJXdi2PbNawUGrjjxoPYE83ruwHVq1mIJjF7ENQ1BX2z0OP2p9GXQNx8axLiMJxe0wdnVlPwrWSJdA3NJY7R0hy5xQHAV4wOr/AKGrSw4fZiKWlR+1gUvsXP8A+Jo2BjfT3Vh3M8cZAkYDbr1rYxMBsQa8rxJnkvmQAnBAUAZNSyyo6PjY1N0wUrJJcyOD3SdsUSPsD7SnI8TmqQ28sjxroYCQ4BI29aZgsWYEu4VdiN98eP5fGuV23Z6lxjGrOZgi90CrQw/WMl5CNwBgZ9aMVgERSJ9XTPOgSs0Y0ISFO5x408XWjmkk9irjS5XIODjaqBiNhvVzREgDxqervpHp1qqEdeRVhg8ulVCszYUEk9KfliE12RyVFGf2qgU2+sqpZmbSvpTIVyARp/w3eGzt3vQdKzpgFkOPZJyPTNacssaRrGWJwCMjoay5m1SkgYGMAeAqhPyVHOpFRU1jBQi/VzIc5zgUMUYjFmnmxoIoBQeM/YP4jetLj6Cfj/D2aZIlaMlnc7AbH41mwjKSDyo/0pcY4VJ1MYP/AG0ku0Y9mbKGzsVAjVyzjP3ufXlueVUimSNNaQx4OO5q72dOrO22OYpOOa7tOE27gSyKjEMGkKgKOWPA8+h5U3b3AMkZntbiFZdkftSdv2paBsYmYks6CNlAkwcE508t80GWzjvEjeV8poYtjGAR12J338aJeSLDOlrbQNNMwzpMrAKPjQoX7XWk1q0U0RBHeYht+QNB7MrWzxnE5uxmkgjYMVYqWWl7S3Mv2j+z59aJLw+WPiE0UwICuTq/ECcgin4lUAKMCg2oqkdUE5bZQIqjA2FZXE2BuRpP3Bypy/k0gKKy5VDPk+FHHHybI9UVDnI7xJ6DnWhHJxNoxpknVRyLPpHzpJO5up0+Yqyuucs2fXeqMjEejkuG2mulLdcuzflTiwmVcve8+iRn9TWXFLH2gwCfQU/2pQdyFm94FRki8FaCmwtSO/JPJ15hf0optbRYmIhJOk+3IT0pXtLl9sRRgjqS1Xkjm7Ntdw/snZVApR6XozZOLTTj7eNHx1XY0ozpqKqzpGxyxK7/ACO9IICDuxBHhRBIw+8ffXVwjVHnOUn2b3Bri0iyjTwRlTkPKxXX5UzdG/45YiUWyFICSSsmATjoTzry7sXG/wAhzr3iAWH0eiiOxWPJ9SMmuXOlBprtjqbqmeMMDhSxHuqlBjkkMjd9iDk4zRVyehrqQEyw51p3oMdpZox5xlseGTWeqt6UQs7HLuSfE0GrY8XSZYHFdI26iuXPTTVXzr5fAUaNZ6b6JFiLoKcez+tej0v/AMz5V89tb27s9f1WV4teNWkc8VpJcX8qIW4tcqxGSoxtQbrsm8UpytHq7otFAX7U+0oHvIo3ZHOCzmvn3GJb6CNNXEZ5VYnAJI5e+p4fb8R4jbvP9fKqjaftZWGTismqtsT65XxrZ9A7FerNXaIV9pgPVq8K3A+LP/CftweqO2PiQKFPwDisCa5olC+LTr+popp9MVwce0e0tHtxC3aSxgiRxu4H3jRDd2Cc7m3HrIP3rwP9h8VKB14fO6ncFAHB+BpeaxuoD9taTx/zREUyQNds+gtxXhqja6t/9YpTiPFuGy2bol7Bq5gDfNeBZSpw6spHiCKhct7O+K3H2ZNLaPoUX0g4UlvGGugGCjICE7/Cub6UcJXlM59IzXz/AEv0U1dY327o+NMox9gdvwe5b6W8MXl27ekf9aXl+mVoFPZW85bG2rAryPYt4D41Xsz5UzjD2BcvR6Kz+lMdrG6/V2k1OWzqxzo398xjay3/APk/pXljHvzFR2Z8flS8YLyM3J+D1P8AfI5H/Bj/AF/0rv75H/8AZj/+z+leXEQ6tXGJfE1vx7NUn4PTn6YsQR9TUZH/ADDUf3wnIGLSL/Ua8xoANW0gUbgbjI9J/e676W8Pz/eq/wB6r88khH/Sf3rAAoqJtSucAqEjX/vLxRjs8Q//AI/61B4/xU//AKhB6RikEQZ5CiBB4Ury414H+qb8l5+N8RjmjuDMrSAkKWQd3ajWf0t4uX7JpISBncxjNZl7C7BSmBg5+VLW8DpcA5B5k0VKLXJIRxfLi2epP0ovh3nW3k8tJH5GhzfSuaQRslqiSI2oHJI5EcvfWOV8qpo8qT7F4RT6vbPSQfS/pc2nvRv0NGkmEfFU7yxh17znmo5/PGK8oyjHKt2//wDeye78hUskro6PjY1yaHZuJxqx7FC4KjnsB/lPlilVe6u2IVSQMZAGFHmaV32wcVtzXMVvBJHaFSkSbsN+8Ttv8TUuzqklDpbAiGWBR2+NzgEHNDn7yjAzvU2jSXMbrI7EMygE+Oc7e6mhpOTEq/Z7DHLP9KCW7JSbS2Im2kEio406hnPgKKFUSwLGO4oLb+e1EllRNLn7TK4x5daRnuWaMhiAoOf2q6IthGIiLLM+HZtZxvyPKgdtPK79nyI5eAoYJnCnq1NAiPMMXthc5NMhTMkFLSVoGAvEz8sDbzoM0cYi0qBqOBmnQrFuzbQX6UYoFh04yzYx61JONerYY2HlVXkQjWpyxGAPCmFskk/VkBG2Tvmg9akOdHZk7DcVUUAoYg6+lMcWijuo+BrMWCN3SVODtnl76UjbB9TROPK393bKdThoXYAjmMMKSXaMek4gJEtYrBIrhoo8FZZnGDgbkZ3xvWgWvLWzhvfrryhguqMgBcHwrE4H9J0u+G9hxG0MoVdBdMZx6U/by8JJCvdXYhByI5UIUfCkbCk66D3mqTjUZEjQiZVww54I6VcNLacRW0MryxPhxrOSvPr7qJxSfhssSGaTUpGY2h3OPdWUOI2sBdoba5kkIx2s5AGPzpLGUW+i30lMSToqjv41Z8j0+Iz7zWLG2xJHKi3Ekl1MZZDkkY8hQJ3WCMjPeI2FK9s6oJxjsRuHMkpJpSX2/dR85OaXmAMpznkOtWiiUuiPWrRMgbcqPU0MRpn2QfWmoltlXU9pkdDk4PlTNgii4uLcc5UHoaZjvrdgBqLEeCk0uLpEGIrWBfPTv86tHxC5ibuOq+iipONlVKh1Z0LDTFcEeUTUxI7MjYtpwCp3ZAo5eZpWPiUzle0ffPMCtCWVjE2pie6enlU2qZVO0eevrJlBYpv0YDesuSJ4z31xXvrfhVzdj+FhD959hVbv6H5QkXOfIJyrplkivJwKPI8PaFPrcPaIWXWMgczXp+KcSaeMxPC8YYY3H+/Gs61sH4fe9ndKA4cbjlp8R603x24disQAznl58z+ePdUMjUpom9OmY8ztZK1pAUAdQZWA7zZ30k+A8BS68q9jwbhcNvZdpexQs8m7GRQdvDesnjtnYwFp7MqA7ABVcYU9QF+HXajDMnLiMloxxz51Yjbn86oDVs10BTJQnoTVyd+e9UXntU8zWCEJrXtFBRTtyrG61v21vpsRdF+6qaimnfbzqWXoth7MnjqOzwrkaQpPnzrZ+jltdR8DE3boitKwiCRguzE4wWIOBkdOlGtYVmsXeVQ3ajbbkD0rW4Iq2XBbdGbYA488saWU1GCshK5ZXRCTcTBkHYO3eCKz7KFGcnG25Iz7x4U5c2bXNxA4KxiMZ16FZs9AMjlzPwqhv4uyMijtACB3N6YhuFlhMmllA8edSj8iMn+QvFrZnX1q1oupJLp0IZQiHSFGQSS3TfrjJzUQW8NsQt9aDtHjATExYncDB2GD5+R86Y4jdIbZRIJlJYMoQgEkb786VS94e6BZo2RtWotLliT4lutdKyPiSeLei099w4SE20avgAZC4DEk43PvOfOvN/SWUy3MKmARaUJ/myedeuCxhMxIgUgYwAMjpXlPpS+riMY/DEOXqanCactFXBxjtmHjepyBXVQ/xVroirdEJy4qwmv1qu5Oyk02q90elUkhM7xQqxUyyKmfDJxTuCRJZJMWOeqmoFCltfql+8JkL9mzLk9cZFWd9AFI0kUjJvsvneoJoPaHxru0PjQoawwFEVQckkjAzsKXics2Kaj5P/KaDGsoJbcc3b/TRVuLYffb4CkZFBbvDNV7NPw1lBNCuTTNMXdqPvt8RV/r1oPvH4isrsk/CK7sk/CK31o32M2rfs+JTi2tmGvGoknYAUfidjHwoRTu+tGGls7d7p+VB+icaji5wB/Bb9K1PpYoNlCGAI1j8jRqlxJuVzTMBuI23RR8TUw3Ec+rs0A04ycmk+zT8K/CmbNQO0wMcuXrSuCSKqTbCyDFbfEAPrZIO5Vcj3CseTcH0NbPE0OuOXmGRQfXFQn0duB/sV2rRgthJw1S8qxxmQs5PlsB+dZiqSCQM70dIRJECWIOeWKmmdU1fkJJeKksYthpjiOVzzY+Jq4u2mbJAUYwANgKQkjKPhjjnv40SJtsKpJ8aeMJS6OfLlxYu+xgtgkY2obYbK45jFUa8it0w7AnPIUMXYZ9RUL5DlT/AEyXk5/5MWtobto1jUYHsLUqMIxJ777mhQzl0MgAA5AEVMrssWT7T0LrQ1WrRIZQmMgoq4x40hIxw46k8/Crs+lvKquMgmmU2bghds9mMkkt+VDLBSATzOBVpc8s8qBMulUcZIU7454NPGVk5RpHNMwcnulAQDvuM0csFXJIApSKNMAMxXYnB2yM9a64kJ7qEEYwaoJbQ4jj6wkfjvnPKtPiMJn+h8rLv2EzE+mAaw7fuSowJIcYU+G/KvT2o7T6N8UiO/Pb1U/tSTYY7MP6M4Mcq89wa3hnONsEV5r6OSGJjlT31GK9LjGDXLl/uduD/loDCoFtCAuCV3898VJWph/gx56Fx1/EauVNaXY2PoEFx61l3rAy6Qc45mtV1yDWRd4EpUdKfH2DJ0AoEn8U0el5CRI2KuiD6LhlX7gb1zTAuGSMfYpjzBxSY3PU+lGCqRsfnQZot+An1sk7RIPQGrCcMjBkUEnnjlQTHjOc/Go0itSGuRcnP3x/v3VrQSrLaEmUkhSD8KxKfsdHYyBgCcE+z5Us46Djls+oYqGGRir4qCK53EjZ5jj9i0mHQK7IQcNscZ6Hr6GvPJc2y3rNchTOvshtwDkk7dTvXueKWklxbkwuElXdWPL318/4/aFZUuNARuTrkH37U0I26YzVrl5C3V32xJfU5PUnb/fypAS2bsY7sS6R7LREd0+h51m6ieeaNCoKyEkDC5BIzVYYVEk2VIUMQuSM7HlmuqxfVboxUBsncDGapkk1cVMupqw1auQ+NVAarLjfNAdFq3LS+jfg0sJXvIhViTgY8axMg+FFtZuxZ8EAOpUmknHkikJcWeo4eR/Y0RGCCAK2LZ4UsoUldQdA7ud/Gse0x/YduwPtLq/OrzR8Pt/s7257Jigc5kI25fDNTmo0oshiac5NmjIbNhoeUb8wDipM8VtEEBVIzspdtyTWUbrgQKmO7twwIzltj8qZbinBzyvYc9Mvn9Kgsai7ijobT1ZTilvLJ2MinCIuPbABPvrMhs3uJFjjuSzHn3gQB5kVqS3PA59LvcQEqOeqhxcV4ZFI8cd5bMuBpKSqpHqDtXRHJJaSIygl0aNmpW3MDujyINO2DjwryP0kyt3KrtrlAUBguPy2rfh4lYtL2Zu4XMo0lmmUsfAADrR+JxtHw9zrk2YLhlXB9MClcnHbGxR5OjwZyKj/ABR6UW4RUnkRBhQxwPCqR/x/dXVi2zlzqrQ+E7oHlTNjbF+JWZbZRMrfAiptwkqLIhBRhsaetQq30GRkA/rVZ/1ZCD/SR59nj/tC7eQE5ZsHST1NI3DAtkDHlX0ThUB/s+2USsoeLtMCJceJycZ614z6RDE8L/eYHPurkjkuVHofX/jb9GAFXHP/ALaJpX/Yqig6d0+Ronj3R8Ksc6C2wAban09l/wCU0lajJPKnF9h/5aRjeBK4LKRpx76iJiyAtjPlRJSNZOhWAVmIY4G1Uix2BfYANjFUitE5v9FxU1a0xcqxQEadiT1ophINagWaX0U34u2DyhbI94p76aOyWVuU59qPfsaS+iMeOLyEAAiJgcDAO43p/wCmIX6rbh+Xaj8jWrYj7PMsHOAuBnqaLZMzCVXTS6gZHvrgi8iwx60eHHfAIPd6HzoS6KQbsIwJOOea9Hc20kqRqQRhVJOnPSkOD2fbTfWHGUjPdHi39K3JZJEgkKMQQhI9cVySd6O2MnHZlR2rRykCN9uoBxTMUZHtDHurJtOLX7cJSaW4ZpO3ZSxA3AXIHKkH4zxP6iJjdnX2hU9xeWPSisQXmbNviFj2q6oyQ2azpbO+7DRE4OT3tsGkIOOcTftdVyO6uR3F/aqjj3FBGGa4U5J+4u+KrGMo9EJtS2x2HhsyRksMnng1aK2mZsFWVRzJG/uqIuK3giHbSKz4zkAD5URbm/n70b7dRoXahKberBFQTuhrs9EGhVwB0oUxdtJI5Clri+vLcqrlcnnlRQv7Snbno/00qx3sv9tl5ck8j8KkHK0L6/NvnR8Kqb2Q8wvwrcUNbOl6VVWPZkAVb6wx6LVe2cHktFUhWpMBcRsXVkXOEJO3PyqkVoWLFyR0HXIp57hlRmABIGRQrW9abOqNVx4GnTVE3B3TOIEayFRycOBivRcPkWDhvETIRpdRj4GshZMjOPnSl6ZHictIcY2UcqVtPQ3CS2OcGVBZwSN0wM+orZIzyNYtoungeRnbB+daliwaBW1Dl1Nc+Rbs6sL/ADRMIOJV/BMfHqAf1o2OnWhBv+KuFG+ChPkeR/IUyy8qEvA2Pyhd1OknFYdzntmJ8a9CVOOVYfEV0y5p8T2bItCh2peT2zRiaDJ7VdCOdhI+46sjYYEHOOVNtg5Y6SSd9qQzjejpNg4wD6UJIaLSDYHlQ2xmrdoDviqgA70qGdFMYOdOem42p+xP/DyDRyB5Y8KQdvCnOHONEyeWflWn/UEP7H1B5Ej3d1X1OKUfidkmdVwmR0G9MTQRXURSaPKnoa87xXhf1Ne1ifVHnGDzFLBRfZzmo/G7Icmkb0SsHj0vCryMOYmDjbITGR4bUrnxFVdFdSGGQat9KNGbTPJyQMkrKveUHY+Irl1qCNIIbmCM1qXlo8ZLKQy/lSff5CqKNonLTAydoyrqC4UbBcbVVI2bG2B4mmdLnr8qnQ/PU1HgDkCVH1Y+Y5VwiIG+Pf1oyxu5wgkc+A3rS4dwd7hm+tLcxKBkchmllxXbGTk/Bj9mfw/KiRWssraYo2c/5VzXrIeEcPiI+w1EdZGLUy/ZxIQkSAAbcwKlLLFDqMhMv2XDLeAqVIQKR4HH9aXvOE3E8Tia7eSQqqLnTpwDnffOaLcRuYhuF0DOcZ5Vks95cSd22jk1tgN2SjUffipQ/btsLSh4GE+jiIFMk6Hx72BUy8O4XGMyXsYOdwr6qVks+JYwbFiB+EKR8qX+rXwz/wAFKMDqlV4r/uBza8DBXhiMVEjuMYyurehJwuznkLQWt2Seq6gD8qPDZXbwF+x0SA+w22R45osthxFbcsqSTSDHcjZiN+nu8aHLGnSZv09s634AsFzbznWNMqHS2SfaFek48xFmiHq438djXmuH23EYeIW8lzYXMcaSBmYnVgDyrWvrq6vEjVrZ108wFO58ajlfovgX65HjHJa9um3x2pxRIN7k0Y8M4n2kh+oXJBdjlYyetCNrxGFywsbkHzhauqEkqOLLHk2aS3hXZVQDwqU4o0F3HKQCF545geVYbRXq+1Dcj1Rv2qI+17ZRJrAJwSyHYVSU01RGOJp2fT+Hto4Rb5/5C7/9NeG48A8sAPRSfnXr34hBDaC2GWdI1VfA93nXmONWbi0jvjLFo9jRnvbmuGD/AMh6TTWF35MRY1LDO+9NvbQpGDg5A8KBC32ycufjTc7tg95cY8aplbtUSwJcW2Zw7u6E5okTsYGJJPMb+tL9qwOxBH5V0dwOyZTz6fGmixJ1SGYgo7SZ1YrGh3BGBnxpSJysTKc7nlRFkk3WMjB55q5M2nBI91Wi0ltkJxk30Rw9zFC4bunXnf0orzknOqhrFNuQi/EVdYJ3OOw1emDTc4+wfXL0bP0Pk18Vl3/wW/8AyFO/TNDJa2wBA+1G59DS/wBFI+z4nL9iyfYHOr1FP8cU3EcEaozkudh6VNzXJAcH2eW1kMVypxtsRTnDbaW7uWij05KZzkbAHnQphHHIVms3LAAnc1tfRpIxczsto0B7LmQe9vTTkuNphipX0aE8sdhw8IuV20pp5knrUQ3Ej8ODy41dm2s+YyDRJoxPJDkqUR9RB6np86zby9W34THggmVmTHkSc++uRJM6bZjxrOtolv2Zwk5dvgBUNbt/YN00iaWicOBjptVfpFiPiClCRriVjg48v0q9gWl+jvENRZvU522q/ixV3RnWTqwlB0glCAQOZotnhIlMynUpbA0550eC1i+rCVVAIQ573M884odv9qgYAsTvsQMUzFW0MLdwgYYbDxi/pTlpKkgcrjH+n5UibZiMhHHqR+9Em4ZIkbSZbSq6slQBj1qcox9movxGIyMrRqMAYJ6A+dJmGQLgEeHOnbTgV3dWi3AkSJX5Bidx4nHKjR/RnikgzA8EgHIiXGfjRjKMVVjxi66MzDDbT8DUYY8qh0uIpWRs6lJU4OdxXK0oPeB+FZoqpa2iw1D7prgWzujD3V0kzA90fI1QXLjY4peLGWSIw3sn0pe0BGs42qfrGRgoPjXWz6UlXALMQQCcfOiotJiuack0MZOk42oUv8Nt+lEHaAd6B9/wspruyeSN8RuCAdjilpjuSZoWPf4FMvgh+VBsZW0MquCV3068Zpngg12UySA4wwYH0odolh9YwpbcUk/KGxdJjsDBrhxoZdcO5O+cH+tcHY7iWQeq0QRxQ3MXZEnWrrzx0B/SmvqEdwiSWcuQwGpWO6H9qnKSSQ6ajJpiYkmxs6t8qyr2QmcCcHHkRW9d8Oe0RWMobOxwOVLWPDIrmV5Z1Emk4VTy9a0ZpKwZJJxtHnb3FvMERtSsuoeIoQbVvXr776O291BiOLsZwvccdT01eIrxalkbB51fHkU0c6Y2lpPKPskVz4K4Jon9nXykdpaXATqVTNLh/CtvhfECYzFIpLIMqwOMitNyStFYKLdMUWKEDE1ndofxFWpKYiORlR2K9CVIr0v9oyIdif8AqaqtxKZj7KfHNTjN+isoJnnUdZds9/w8RTNrHJG7MRgaDWo19IQe0t4W8+zoLXMLFhJYQEFTvo3FM5t6oChWzaPHL8+zKg9EFLy8Qu58iS5kYHYjO3wpINy8CahZB325dflXUoxRwcgnaN2eep5VDMwGPDwNBLEDY7IAPfRQwPI0wE9gpHOCCDWZMo1nSMVsEA86XntlfdTg1qfgbT7F7O0MzjVDMVPXIUVtRcPt4gCLcE+LAt+tZdg9vBc6OIQBo22DgnunzA6V6dYbW3jDKY0RhkEtsR7zU5t+ApULpJIgwg0jwC4qe3kHP8qmTiHD4+dwrHwQFvypZuMWg9lJm/6QP1pFjkw8khn6w3hUi4P4PyrPfjUX3baQ+rCgvxkn2bUe9/6Ufpl6B9iNft/FPlU9un3l+RrIj4tEWAltio8VOcVqRLHPGJITqQ9RSvG12FTssZ4TzH51PbQnp86gwnzqnYHwPwpeIbCZgJJ0nNSvZg5XUD5HFBMBHQfCo7Ijp8zQ4L0GxsMek0o99WEjjlO1JaWHQ/6qg6vxN8BWo1mhrl6Tj31wlnA/iqTWdlvxH/TU62H3h863E1miJbnA3B/361Dl5FKyxo6nmCM5+dIdtJ0I/wBVSJZfP3EVuJrG47a1UYNspGScHOATzxVfqljnayjIGThskb+R2pftpOpeu+sEc2PvocA8gPEODcPvNP2Ig05/gKFz67b0l/dmwIwZrkjzYftWqLr/ADVf61vuRR4v2C16MX+6nD98PN8v2qP7p2QO0ko9UFbguUJ3A+VW7WJvuVuMvZrXowP7rWvSVven9a7+7EA/x/8AtP716BXi/AR764mM9D/qocZewpowD9HIxymHzrk4UbOUP3ZlOxTUQSPLPWt8FAdtvhVgy/i+VK4yGUkKwW0cchuIjgsmkhtgd859akIugO+ko420nPKm8rz1D3rU7ePypHCdUCot3Z5/iQsxeh51n6HYYXb1G9Mw8WtN9csw1AjDIMD3itjKkYYAg9DypSbhthNubcKfFG01lB1se41SF0uOHtjFzGPXagcTt4L61PZuhdCNDpvoJPl0NHfgVqRlGmHkWBoKcJmjlLRIqDGM6mIYeBH+8U3CtoEmnox+M2E13KkkWlQsIBLnA50OxhMPBOIoxySmrY5rfvrC6ltgkXZHfJGrTjblvzpW14TcraXUBRAZl07uFqsZPjTJcN2jz0EYMKuIwSVwWwam1tY4nBkEjJ4IwB/WvS2vDuN2dskEKho05AOrVW4h4k6/b2AJ/EYQT8cU3OwrGqEYf7MCFJIrvfqxViPQjGK14eIcMWFIsyBEAChkzisdomAIkjMZ8dBFUWJCuTKgPgwI+eKVwjLsotHohf8ACnU659s576nb40xHf2DYEd9GAOmrFeV7NhuwDqdtjQnt3Q99HT1BpPqQ/IXvCq39wuoHErbjkd+lDFQ2BI42O9QDT0BBNqGeeM7VxJJ9rHuruyY7h1oBDaEPNVPuqltZloprhlOhThT55q4YePKtC173BJx4Z/OspNJgnFNoRCMV2dqjspPxfKrplgFUEsdgPE1cI5TKk9op3Rhg+o/bnQ5MZxiM/R99fag/e/asSQtFKQCe6djWvwHMcxUnmAfmaCirJcyQtCDguNXhjPP5UzdNkY9FeF3ss1/Ckr6lBOxGehq/9pXtlxFgkyrpYqO0XKgZ/KmYY7SIqYv48bI3PBIJwSPjiouoLE3DNcpJ2sjkAK2Sd8Dly8PdStp9obt9m7fyueEwPdmJ2kHeeJjpx5HnXm7e6uJtcdksomXOl48lgM9flUNJbwwiGOaWNWGtY8nbwOOnpXfRu6VJprZubjIPpUuHGLaJSVOrBz3HFLZpIbi7uhrGCGY7g/76UhHbTTyaII2dvLpW5x+7hbs7cjWyHUSPu5HKjcLiVLQaV0lu83+/986ZZOMOVDdIw7iwvLWHtpoT2YxllIYD1xyqLO4WKXU3LBBxXqZZI1t5VlA0dmwIbwxyrx9n2sUiO0b4GN9Jp8c+adjQbs1hewPjvY361caHPddT6GlGntHOJECn/Mump+r27bqoI8jQpHTyY72R6HPvqsqMEbORsetKdginA7RfRjXMGEbabiX0JzW4m5DgmxLoxyP5Gg6zkk8sftmrXHdlZuh3oSNqJX4mutnkN7DB8xqvV2+VNA6AFUb+HlWfDIuvW3QbCm0c+Pebdj4UUNFhS++BuakmqalVdq7UOeaYcpLEXHOkwgjk+27yHr1WnWcdKEyhlwaDCEW0VxqjkJHk2aGYCM4mQ+uKUbXE/dJA8qLEI2RQx052J8KDyNDLGnsMYJAM4UjyauWCZz3beZv5V1flWrBa8Pgt48XhlDPg4IAGaftb21s7uGODtJe1OnRG5YL50j+WlpDfxX2YUfC72TlbSKPF10/nWnw/gt1FMJJZgijfTFJuf0r0yzxtzGPUVDmI8gpqcvkyaMsKQoYyOamqELmmio6KR6GqntByPxGaRZEN9bFtCnpUGNfCjsTnvRKfTauzEeYZaZTTFcGhfsh4VUxDNM9nn2XVvlUFSvtL8KbQBYwiqmAU13TXYFEAmYPKqG3HgKeIqrjA/WsYRMGOVR2bjkx+NOaSR1PuxVTG3iK1GEzG55kH1AqChHNUPuxToj26VBQeFCkGxHAH3SPRq7/rcfA04Yx4VXsxWowqCc7TfEEVYGTkCrejCiNGKo0a1qZjtci842+FQLj0quCvskj0ri8nU5/mANDZgguM/wDmrCbPWgagfaiT3ZFdiI/jX4NWv2jDAmPiasJm8aV0DPdlQ+u351JSUDOhiPEb/lWtGGxM1WE5zuKREhGxzmriQdaOjDwuPWrdqp50iJRjerCRT1rUYcBiPQfCrdpg9wkeYbFJ6geRqwNDig2Odo3/ADXx4E5/OqOkch76RN6xilw2OtWElDijcmVfh9o5/hKp8VyP1qh4aqrpjmZR4ajijiarLOKFB5szJuDaydSRSE+BwaUl4IAMmxuBjrG4b5b16ASDpip156LRph5njZuHoje1Kn/yJih/Umb2ZUNe4VjjBO3h0qjW1u+728LHxMYrUFTPDtYTj2SpNO2CSLw+6hdSHw2BjntXpZOGWjjaAL/I5X9aDHwsQs5haQB2yVLBhy6ZpX0ZyTPJ2borj6wj6c7+yR8DW08VrfIoSVHcDOQx1j/fvpu64dNIp+yilboXQbfOkTwq8j7yWVvrByGWUoR6Uri5bG5IJFZyRXiMy5BjCmUHGTk4yPTrSMt23DnuiIRKJGJDA7IfBvlRIbDiMV1qcSiJiWKmXXpPiOvjTczRRSM9wyksfvxEgDwyKVprsCMSylkuIgsyapEkBjkyFwSdwfEf08KLcXTWt1MylftQB3X1DHgR601xOOIRmaBIyqAAdm5BTP8Al5VjtC1w7OrIoPLU2M1SKUlZOd9IKk9u5Bniw2MM6+0POtfgkEfDrPWSDPPuzf5ei/qa8yxKOUcYIqbm5ne0IEjDQRkD8PKlljclSZJSp7Nbi86Xt2OzXVgaAR132FMcQvv7JYW0qCRwO6VOxH+xSHCGigmhkuCFEff0+JHKlOOXX13iJdckKoX38zWUE5KHgo5atBJeI3NywJbQB91eXv8AGtayu5zbKdeGHUDFefi2UVrWr6LVCVJDZG1NkiktHRg7NJryd9nZWHgyA0s4ic5e0tifEJpPyrgcprHL8qhTk4zUkjoZUx252ETp/JKf1oM1uoUmM3GTtgqDR25g8j686rMykAYxpQ+/NMmxZJUCvDily+iIke03/ir3UgcgjkRQJN5QB0Fdb7PHfYS1yZWYk6V/OnyVRd92NZqSHGFGwOFHiaZOrAwSXc8/H+lFDRGguRknFQwINSi6QFXceJqG8xTFERmuquRUaqwSJFyKVcldvzpvJ6CqPDr3xilcbHjKgVrdy20mtBGT4Mua2rX6QvH/ABLZG80bTWMLTxY/CrLEq9SaV4ovtDfZI9TF9JLUjvwSr6EGmU4/YHm7r6pXkQAKml+iJvskezXi1k/s3cfv2o63cDjuzxH0cV4bNcFLHf8AKl/jp9MP2nvAwf2Tq9N6nsyeYrxEZaP2GZfQ4pqPiF7F7F1KP+rND+M/ZvuXo9U1v15HyqPtYumoV51OO36c5Ef+ZP2oy/SWX/EtUb+ViK31TRucWbgeOTZ1ANQYWHskEdN6yf7wWbjMlvNGfLDVaLj1kGx2+FPR1Iorl5Qrr2aLZU4YEH0qpUNuQT5dKLDfWlyn2c8Ljw1jIqHQAalO1MKCOc+yfiK7f8J+NSG8SKknwomKb+FVIPT51cmoOaBgRVup+FVKmimoIrGAGM9DVTGepNMYqpBzzrGAdnVdB64+NMFaqRWMAKjxFVKelMaaoU5bnasYXKeFQAVORkHxFMkH8OfSqkDwx7qwSnbyEYchx/nGf612qFvajZT4of0NcVBFDZcHAUnz6Ujgg2E7NW/hzKfJu6f2qHjljGXRgD16fGhYYdQPQVeOSSL+G5GeY6H3UKkunZiO0CgkjHnVlnzuAfhVjcW8hxPGmc84yAfhyq31dJP4Eysfwv3T+1DnX9lRqIEpqS4YYPXwobxSRHEiFfUVUEinTTWjUMqwwBttUd4sCwBHgtA1eNQWycAHI5eFEA2jIfZwPKrhscjSokPPTv6irhyemPfQMNCU1YSnxpXU2dgPjUgt+L5VjDYmq4lFJgHxNTvWMOCUV3bA557HG9KAmpUAMWwMmsYbLqRjG1QCOQz8aADVgxB2NCgktFbuCJIkYea0tLwyycdxOxJ6ox/KmdQqwI8a1Gszv7As5FxJIzL4NEp+fOqD6K8OzqjZgR4SEfnWsCKsCDQaDfsyI/oxZQnJikc+LNqq0n0e4VJ/EhYN4hiDWsDjkcVYu2MZB9Rmk4PwxlJJVR52X6JWjZ+r3UsfgGAYVWP6PXUMQRZoXx1yVzXo+51jHu2riFJGl2XxBGaDU/ZSOSK8Hl5ODXy/4Qb+VgaXayuoge0gmUgbEIa9jpOQA6N8qkiUDdD7t6T9IosiZ5t+EP2KtG4L4yynbfyNZtxbmMusiFWCnpivZ6sbMvxFBu4bee2cSRK2FOPLalUpWNyTPnmdcYYDB6iiphly3PlQDICSQOdQsuH3APlnnXeeRQ6iLkSyAnoiDrTEUbFzJIO8eQ6KKXhkOcjJY82/TypkSECmTKqKC4au05G5oSs34iasHamtBonsk8KkIo5AVwLeNT761mJwKjFTmo1UbMVKmq9mavnzqC2OtAxTsyOtdoPiK4v51QufGhYyTCgAVOoUAknnUY3rcjcQ5kHlUA560E1ZDgUbsDjQbA8aggVXVUFx0NEFEmgTKCM0QsCaFK3dooVlITiT1p1JZYz3JHX0YikYgdYpsbsN6rFWiTYVeJ30Z2uXI8G3piPjt6vtdm3qmPyrNl0iQ4qtHhF+Dcn7NpfpCw/iWyn+VqYTj9qxw8Uq+exrzhrqH1RD9kj2EF7a3A+xmVj4cjR68QPGjpe3UfsXEgx/mqbwemMsvs9eaivMx8Zvk5yB/wCZaai+kB5TW49UNTeGSHWRG3UEVnpxqzb2i6eq/tR4+IWb7LcJ7zikcJLwNyQciqmrK6OMo6t6EGuIOPChTDZWoK1Pqahhke0RQMCZ98IrMRz8PjUd48wB780Q46VWsYowbpihvEr+2SR4ZwKNmqnFYwPSAMAADwFSDXGqnPhWMMRXUkS6Mhk/A4yP6Vcpbz7xN2D/AIWOVPoaR+0HMr8KjUwPeOAeoWpPEruOmMmMTQSQnEikeB6H30HXkjAJHjypiC5eIYGHQ81YZB/ajCO2uTiNuxkP3W9k0Ocof3X/ALDSfQkGOd6uG86tcW0sDYkXGeR6Gg1SMlJWmBqgwbzq4fzpcNUhqYA0GHjVwfOlQ1WDkcqBhnVU5pftDVg9ajBs12o0PWakN61jBAxru00kAnnQ8ipBHKgYMH86tq/zGgZrsmsYZD+dWEnnSobNW1VjDBbPVh6GrAjGCSR5mlw3nVg3nWowxkeFdvjusy+hoIarBqwQyyyAYZg4/wAwqszRmGTVEM6DuPSqA1ErfYyfyH8qFGs8ZHw+3jHeUuf8xq7NFCNMUQJ8FUUPWzA5Ymo6U9lIxTWgE7SuQSwBHJV6VaPWfaNWkO1VTnTJk5IMMCrawOVCqa1mUS5kbpXdoepoddWsPFBO0zUajVanpR5G4nEnxqMHxrjXCtZqSIxXYq1dQCRiurqmiYoSSeRqQDVqg1kLR1QTUmqmigMgmhOcmpJqo51WKIyYWBPvGmFwAWIqibKMVeXaIY61ZaJMXO5rqjrUimAcairVFYBFdXVIrGIqMVaorGK11TXVjFQSDsSPSjR3l1EcpPIPInIoVQaDSDbNKLjdyv8AERJPkaci43bt/FR4z8RWBUVN4osdZGj1cd3azj7OdD5ZwaNjIyN68aaLHdXEI+ymdfQ1OWGumMsh6zTUaRSPDLiaeMdq+r1FPn2qi40VTsqVFVK0WqGlCDIqpFXNVNYJQjJHLH51Oeh5V1RWMOQXrKvZTjtYiMb8xVpLFZE7WzbWv4c7ikhRI5HilRo2KkkA461zzxcf1j0//gylemCZSCQRgjpUcq2OJxo1qZSo1gDDVk42NNgzfaroElTIBqdVDY1IqwAmqpDULpVqxgytnapDgnbJx1FCUAAmpXfegYY17+yD6moyx9ptvBdqoOdWoGLbdM/GpG3So6VwrGJ+FSDVakVjF9VSGND61NYwUOakPQhU1jBgxzXSv9jJn8J/KhqTUSE9k/8AKfyomP/Z", "Dorado": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA0JCgsKCA0LCgsODg0PEyAVExISEyccHhcgLikxMC4pLSwzOko+MzZGNywtQFdBRkxOUlNSMj5aYVpQYEpRUk//2wBDAQ4ODhMREyYVFSZPNS01T09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0//wAARCAE7AjADASIAAhEBAxEB/8QAGwAAAgMBAQEAAAAAAAAAAAAAAwQBAgUABgf/xABCEAACAQIEBAMFBwIFAwQDAQEBAgADEQQSITEFQVFhEyJxMoGRobEUI0JSwdHwYuEGFTNy8UOCkiRTY6IWNFQlc//EABkBAAMBAQEAAAAAAAAAAAAAAAABAgMEBf/EACgRAAICAgMAAgMAAQUBAAAAAAABAhEhMQMSQRNRIjJhBDNCcYGx8P/aAAwDAQACEQMRAD8ATGNxtN2ptiagZTY6wq8Qxn/9VX4wXEFBxHjLtU39YNdpODe39jFXHYx0ytiapB5EzuF4yrgcYlWm9mBuDANIRvDqK+RHym+VxcHsYAfVOHY2nj8Ktan6Mv5T0jU+d8F4tXwYbwiBnGo5TW//ACLF9R8IWQ+P6PXTp5A/4hxn5h8INuPY06iqRDsHx/09nOniP89x/wD7zSp43j//AH2h2Y/j/p6/iVHx+H1qdtctx6jWfPq2MxtKs6DFVfKbDWPtxnHn/rv8ZmYs5qgfmy6xPLLiqVFa2PxjIVbFVSDoReNf4T4t/l2P8Gq33FbRux5GZdSA8R1YKGOUsCRyv1jE8n1rGUaVbDsKiIwt+KfLeKYX7Lj6lMWsrXWx5RypjcS1IK1ZyLbXmdXJIzE3N4JO7FpUN8PqijjqFTlmHwM9g2iieFQkUUbmP3m1/mmJKgZl+EmUWzSMktm9e4imIHiUKq8yDMocSxP5x8IFuIYjOfPv2i6MfyI1nx9XE4eh4rAmmBY212mnh8U7oCahN55ClVfx2GY5RfSbGFcimNTtGokOZuit/XO8f+szLFQ9TOznvH1F3NGpXNvbM8Zxxz/mbMDqcpv3E3q1XKhN55fGv4mLJ7yoqskuV4NapiDW45h6rkFnolSfQaTTV/Jqe08krE4tSCfIpP6RxXbJqx+MXQtclHp8PisPhqrNiHy06lMoTvrpPEcQxFUMafikhX0ueh0j7HMtmOl5i4hi9cdSSY4xoicrPoeB/wAQ4Spw+g+IqEVSgzi3OMpx7h5/6p/8Z4qnTCUlXoJcASfjQ/kYvxnFsOIv4FU5BVzoD8RPXn/EuCFKk1RKxd1GbIlwDPBtfE4425n+fKaBLFtAwFrLY8v7/IRyiqorjtuzb41xrBY3h5TCO4rBgVzDL9Yr/hzii4TBVaOLJJ8TMhBHPeY5rZapQhipXQn+bfpLmxIIIvzLLt/P2EXWlRV27PQcQ4phcXhzSpFhVUeIhPVTePYeotfi4cbCh9TPIIi3OigWsRb3/H9dJJRRYeGFI7np/PfDqvAy3bPT4weFxWoQNK1E/EWP7wGeYGUg8wddnOmmvw+pkkMGOrr0+8Pl0/Tn3lxdES43I3HYlSLSp5CYurG33h7Fz05/UzvMSNah2OtQ3PQe/f0ldzN8D+zbDMns6Xi+IoCqotowN7zKNwCSXOm+c+8+/YSCpA1BG4PmO/P4R9w+D+j1crS4fVphlLaC19ReZRkKCGY3OUnYyWNpjyO5DiqRUmQN5JNxIEhqi0WnqMInh4aknRRPNUU8StTT8zAT1Fws5Od6R0/462yz6CcFGUSCc0vTIJJ5XmUXRuyxABtbbSVsLzs19b7ypcDnPaiqSR48nbbLWEsrFfZYiB8QfwyDU6SibQ41Uqga1ydAIa8zlc3phtkN9Y2KpIvlHxioA15MGlQM1tvWEuOoiA6TIkwEdEOK8SXAUQEAfEVNKafqe0vxPiFPh+HzsM9RtKdMbsf2nl6j1czYvEuHr1ToLb9uwETdGkIdt6JcPTJxFd/ExFU31F7n9pRkanTavVcZieYuWMuFdi1etUC2Gpy3t0AlFp1MU4eoygKNARYASDpr6ORKmJPiVSqIgv2AllSpi2UABaamyrbc9ZUu9e1FLCmDfQHzdzCVatSkxw9IrmIsxA9nsIAVqu5ZsNRKsDozgb9vSc6thKStemWPsrlOvfeWCthMOKhFM5jYKb3aUFKtiKrVamW9r6mwUQH/AOjFdc2HbqpvF1OkcWxOU7HSIElSUO4NojPwvIacDObaAINg3s1uk0Q0yKDZa3rNJTcCJFBrzrwd51+8YglxIvKXnXiAsYDFaKh9RCEwOKP3S9m/SACzaxapo49YwTF6vtD1jEPg3pr6QFceT3wqf6Y9IPEexGT6UT/RX1/WMtUWmt3ZVHUm0WT/AEV9f1l8RSp1cmdFawNri9tYkUyTjsKu+Ip/GRTr06z3pOGF+UEaFIbU0H/aJGDUDEtYADSMkbotZ6jfzea1KsAgmNSylTnLWLD2bRkVqa6Kjt/3/sIAzVGIHaccSJmK9Z/9PCs3/kZdaOPqAFcIQp2OX94mHVhMZjBkNjMTNncvNDEYHGrSarUUBVGY6i9vQTOB8pPUyk0JprZFPMfGdTZrBQSL2ME4xSLnOMc2/DkAvGKfloi4JLsToLyr2qVUpWIOYEgi3eADNQlcPqdctveZmUF8THAchabWJ4djWpN91k5+cgXHaJ4DAOK5qF0GbQX/ALQtD6uxqDrvkou17aWmvS4MagucSP8AtT94nx3BU+H4Sm96lVne1zoFsPn75PdaK+OXpkUKYphi4BZtTrsOn7w/mc+yQOdz8b/zoIFMVhwf9JwPc386yzYmkyMULiwuQb/zv6mG2aKkileulIliTqLWOpi64qoTcIQO7QShqzmo3PbtDIlhaNzrCMsvY9hOKVqLCzEj8raz0mDr4fiNHzIrEDVWF544pHuDY37HjUapqjeVu3eSpKWHsauLNbiPCvCQ1sIAUFsyH8PfuOZ5zMWmxVSKWhtoefT9zPYqToR/zMPiVKthsUcjKKL6qSPZJ5Ht3kt0dEUmZfhP/wDzkg/P/k/KQaFS+Xwjc8wfif0EcAr3/wBTc2AygG/NT0PTrJKOwsatQg3sQAD/AMjmIdiuiEzhq5by0QOftD3fCQmBq3s6jf8ANyjho6eZ2I0N85t6+h+Ug4Zb2855asb+nr9Yd2HxoWbA1WXQ0wRqRfcyn+Xs29amOusb8GmDmyqVO/bvfp9D2hPCpi/lXn+H46fUe8SbzYfHFiP+XUx7WKS3K1v3kjh9EafagW6Bbx6y8136C+/7/P1k2DDTn7/5+vrExrjj9ClGhh6VVKq1KjZTcAJeO/ar38rn/stKqLtcb8x17/z5Gd0+v8/nvuJLhF7RUVWi32hswIFQD0E4Yh72CuL/ANQ1lbkHW1v5/P5pJHPcdP5/P1FGK8HdktVY2snPcv8A2l6bszEOAOlucoQet/5/P5tVluOc0UmnZnPjjKNUNWvIsYpQxuSt4GJYAXsHPL1/eanhDk6mdSlZ50uNxdC0LSYgaGWNFfziSKQH4x8I7J6lgc2l7S1iNxKhBzJPoJcEKLAGFsfVFSLxbHYqngcMa9Y6bKBux6Rs5m/CIOpQSquWrTR13sy3Eq2T1VniK/FK9XFGu4Usdr7AdBKNxOq1TOwUt6aCeufgfDXvfBoPRiP1iuN4Bw5MHWejh3aqEJRUdiSeWkzcHs2XIqpHnH4q7hQ6oQuwG0u3Fnaj4fhoFvdsp1MyKqsrkLsJQioBqPlIovszcpcW8NTkogMRYNm27ytHiaUz/o5tdfNvMUZi1iBILEMQBHQd2b9TiyVK/iVabaCyqDool6/FqVSiKSI6KfbJt5u3pPOhzfY/GERw1xY/GKg7s9gDaK4sZcRmGzi8ZEFjBeirflNvjECAqZJ2lUJJtaEFMkeYMB2ibHGLYHUODrvNKk4KbiKikNsrHveTkUfgBk2adBo1UA1dfjIOJpj8QMWGUbIotznZrcgD0jyHVBzilBAAJv0EqcXewVTrsYAsTtz27yBc5jfQe036CAUgpxTAkhbgaawqU8TiRlK5EI1ba0vg8EzDxqtltsLaCP0T4/kAKKpsx/aZyl4jWEKyzKbCMoYUnNXLuD7Q/eI1AWYAWubnUgbT2DJg6oXD1UCkC6Mps69xMviXDCHz1VNeku9WkLOO7Lz9Y4yrZEoJ5Rn0z92spXPlm/geF8Mr4ZWTE1Kmmw5QzcIwHh28Jybb5pXyIz+GR5hf9Af7v1hazqrKGYDT9ZV0NI+E6srBuYtfWb/CDhlwhNelTJL2V2+kbdKwUbdHnmYFSQCQBckAyuC+8rMUF77d57lyuRgtGnqLareYGD4I9DFlvFp+Gr3CgG9uQkrkvY3xVoPwfh9SilQ4qilzawYBpqImT2AFt+UAS4Gk7nM27NopRVHBbKNTbsZVkF4T8Mg8oh2DNNSuoEyOJcIWpQX7JSQOG1u1ribfKcAOYjToTSezM/w5hzTwLFguZmI2va2n1k4/hdOvj1xdWqVKrYqFGto3wcZRiqf5MQ/z1iv+JK74egrU9CQf0lZciaSjQnj8T4rFF9kaxFKiUn11Nr2H4vTvMV+JYkm9PQ/mC3t8YpX4liG8jO9r3sTYD3CapUc8nbs9zguIU1sxcFDzOn1jtTi+AWmzNiaWUXB83TcT5l9rc6WAHz+MhmDobsx02icLKU6NLEUlq42qc1lFRtQO8riKSUKDZKufNYbEWgsazZSgPmqvfTpLpTugVrkd5Tkok02FoLZB6QttZVRYSj1NbLf3TGKctFOkFIEGRYyi1CGAfY7GGIuIsxYbR7PgdQ4jhdN3Nyvl+E7i6I1FHBFw2SzbMDyMweFcUp4PDmjUNQXYtdRcTQXF4fHA0VqB89gVIIJmkouzTjmsC4WwCi7KdAG3a34T/UOUjUnUs2bUEbtbn2cfOaCcKxDLY+YHRs+hI5H1HWIkG5DeYHW43a34h/UPnMzoTT0VIA84t+Y5Rp/uA6dRLKBtYbAWvpbkL9Ohna7319olB/8Adf1ErrT0YgC242F+fdT8oD0XsVbML6nXTUnnp+bqOYkWFtLZTbY7dNenQ8tpUgqbG5BNtT8AT9G90mx9pddybDfqbdeogBNtwbHQ7jfrp9R7xIBs1r3v11vf6/r6yy2ygrtpsdumv0PuM5gCDe3Pl8dPqPeIBRBIJ53/AJ8f12Os69zYgXPz/n/Ous7KSNbnod/+f1HecBmFm35WP7/zkYAdbl/P5/N52u19eXf+fzmJIJtra/8AOvw+R5GSde45j+fz5GIZUEm9tDzH8/n1FgARt2IM6wuCN+v8/nv363MD+fz+cgAI8QphSrjY6ScBxJsNanVu1Hlpqv8AaMYlPEw7LzAuJkXm/HLBy80VZ6tKoZQyMCp1BHOWzkzzWDx1TCvaxakd16dxN2lWStTFSmwZTznTGSZxyi4h807MesBWrpRTM59ANSfSYOL4vXdrgtQS9lCsLn1ilNRElZ6OniabsVp1VZl3Aa5EuahO5nlsNi//APQpVatUjUlmI1Om2k3qGNw2IOWjWVm6c4oTUgaaGs0z+L4/wKDUKRviKq2UD8IPMzuI48YVclOzV2Gg5KOpmGxNy9S71HNyx3JjlKsFQheWKrhUpC5AZuXrObD2e7KC52HSM2sNr1G7bTgAPKrHNzYmZGwk2FW+TLdjuZH2Slb2bKNzbeOZQWIQ6czJCBluxsi7DrAVCBwlM+YjKvIW3lPsaqCxJF9lE0iCQHqAADYSMjVjncWUbCAUaAB6GVqAPTancai2+0LiKpxJyqvh097KdT6mUWgiCwLX6A3mXezZcNeg6VNl5qe9oWza2C2HeTka+r3B5WlgrKCSV07EW/nxkGyVKgVRiBbLbteBLnpJqO49pRfsf5/aCDEnYkzRIyky5cjlr6yua/IkE/8Al/aQLEZnuF5ae12EsN/KRnI35IIyTiTcjmPaPQRvB00qOjVLpTHsAjT1J6weDw32hhp90D/5Ga6U833VMDbXoBM5yrBtx8d/kycpqt4VPRR7R6Rio9LDYcKoG2gP1MqfDwtArTX2RcDrF6NJsUvi3uW1s2gtyv8AtMypStnnq9arUxDVWqMXvo23w6TUwPHatIquKBYDZ19ofvL47heJZc6pRe3JFymY6UXdXKDVPaU7iaYaMMxZ6kJhcZfE4OsKNbm9P2W/3LDJjWpkUsaoQnQVBqre+eOp1auHqB6btTYcxNbC8bDL4WMUZTuQLg+oicS4zXo5xmmCFqDUA7xAcQXDYCphiHDuc9Nl/CRYx80RUok4Z1qUm18Nm0/7W5e+L4XA4ZuIKuLQMp2SsLFfTkfdBNVTFKLbtG/TqkUkaqwKOAVqbb9enrtC2F9tYnwl74EUH1eiWpMD2NobK9G3hgvT/JfUen7SWUhnlK84MVBUW9N9OZtt27Scl/adz77fSIZdmCjzED1lPFQ7Nf8A2i8jLTXZVk5tIAd4jcqbe82llc3s4AvtY3gmqBQSTYDWKYniKpQLpSertZVIuY9hoPgKgTH45b6Eq494t+kyv8QYoV/uwfZB+kGeJImOrMjE3pAEkWuQZk16/iVLk7maRWbMpyxRn1yxY3YnteZ9QDObR7EN84stE1HuTYel5qYF8HQpVXtWLBR+UAn5x2tR4bQTNRNZn6tYfIbwFEU10VtfS0iqiivTIAF7weFYWRTVqtXxXFtLKvQRtRpKKtoQTnk22aJUcxspmZjajDygkAb25maTai0QxlPVvQGa8X6kT2Rg6rVabU3N2UXBmhSbPTDdRMrAg/aP+03mjhT9ysXLpMIbLVB00h+HVWo4lGubg6fpBnWU9k3EjjlTKksH0enWUorhrq9iLTD4gi0MbWWxCN95pyv+Ie+94bgmLXE8PUX89PysOnSN4yh9qwwKkCvRN6bfURyjRvxyMa+tjoR5rjl/UO3UTmNjqAoU688l+fdTKjT/AOPKfXwj+qmXuBpcIyadct+XdTINyMgAykAL7NjsL/hPY8jOUW082ptvrccv9w+YnXCixFgPLZvw3/Cf6eh5TmOhAF/w+bS5/Ke/QwERa3TYm4Gh6m3TqJYaG223Pbpr9D7jKZy21ySbjkSRv6MOnOQG8t7gra+g0A626dRyjAJbLobZfTTvp9Ry3Ek/HX1v/f6+sHqDlJO4sb8+Qv8AQ89jJ66C2txb46dOo5biIZxdSL373+V/0v7jOD2vYa9Dpcfz4bHTWVYG91vf1uf+fkfWQt9LbbjW1vS/w7bGAshL8xt3/n8+chidwdf5/P4DIF79CPcDb6fp6TiSOVh9P5/LiAyAf5/P5798yunh1mXYX09Jq5fT1/n89RsnxCnqlS1jsZcHky5Y4ETblLUMRWwxJota41B1BkGw3IA7wLV6a6Zr+k2s5mg9XiNarTanUdzUIsMqgLb6zNqlFqHI2c/mPON4d2fE0zYoubVyL2EHjMGlFS9OstRc1tN+0iV7JSQqrtuY5RqNh6tOslRQ41F+XrOwPCq+JsxGSmd2bmO3WMVOA4rdKtJveRHGMnkTcSodTmqPVzuxuTfUmStxZt3O3aJYnA4vCgNWp2BNgQQYAM40vKbfparw1RmDEL7R3Y8p1vKVXQDc33mateqp0ZvjLDFVctixt3ELA0BYjVbIvLrONmbMwyp6RL7axsGCkDtCDGgkZkBA5AwsBnKrNciw5CBxVcUUsDcnQDrJbGo1JjYi3Lr6TNdjUYs2/wBIWJnpBTBN8uu2n8/v6S2W2gY325H+fTqYLx2WialLDkUwutzt/aTTfEVACERFtYHe/YTA7MBB41vLlYna+hP867Cc1RguUUzfUgKbi3W/6yWqgAAqwDGxJGYX7239NpUMHBylSN2JN/e37RgLqgfzVGylvZU6X7noIamtJKRNyUJsW/FUPQdpDNnFiGKMf+6qf0E4qVewy+MBqR7NIfvG2QkkWIY1LnL41tB+Gkv7yKOGXEEKi/dA3LHdz19JOHwzYliqFxRJ1J3c9fSaVNalFxRpgVL/AIhoV9e0lutFqN5eipw6jKlEZav5l0t/aOgLhqIW4Zz7TW3M77vC07k3J582Moilm8SoLH8K/lkDbvRNWg74Ss3/AFGRgo6aTuHMr4OmUtqIcOAIiwOFqM1Fc1JjmyrupO9uogTrJohssxDStx52pDy5Lv6mNtjVdCFqhW/2G8BSenSJKnVjcltSTGsCeQmK4Zhq9yo8Nj02+Ew8Xw6rhibrdfzLqJstWzkhVY/KdkxL7JYdWjTaJcUzz1HE18K16FUr1HIzVo8dpVKfhY2kAvUC6n3cp1fDYIPfF4imG/Kup+AnBOHJ/pYZ6vqth85TpkpNaZo0MSjgNgMapH/t1WzA9s2498co4tqgKVqRRl1uDdT6ETITxj/+vhaNEdbXP6Q9HD1XqXxWIaw/CpsD8JFI0tsbxdVmAqYchMQhBYE2BHQm4G20pS4vTdylSk9NgLk2uPjEVqVKhvh8NVqn8wTKPibRijhcRUYjGLTVCLZFcsx9TsBH4T6XxXFaSjIKqo5tzufhE8TWfFZKf2XENma6kg07ka7k3lse/D+EUqK1Eq5t6eVQ1yvM305zMo8cxahnNTMXA9sXC+gFo1F+ESmk6kab/wCaM+ZqCFc1ivia26gnS0U4i2LoYVnc0aZtoty5/QSy/wCIjUq0aJo07EgOzE3PWwtE+JVziKjLmIXbaVGLvIOarDEUL+11kMSCGJ2MvRYNh13OmpG0HUbym2hmqRg2Cyl3vU9whwNJntdmGpvrzkWZRcMw98YjRNhpaL4hgtVR02kXxAZVqggHYlYOvc1UvDwB4HQSwgRUULqRCqZzuJdktKMgqCEOsra20cJdQasW8FcOjFTdn0EYpLkQDoJXJdszanvCCOcr0EVRblIIkyDMiwuCxVTCVcyMQDuAd56zBY1cTTDowzbzxbCFw+LqYZsyPlt8JtGSkqZOYu0esxuEas3j4ewrC90OzjmJnCxCtT8pU5Rm/CeaN26TsNxymUAxKtm/MtrTRpVMLjlZlyVOTHY++KUKN4cqeBBTcAqLW8uVuX9Dduhne64Pls3P+hu/QxurhKYBdGYkLYqdc46X017xKxNivnLCwvp4gH4T0YcpmbJp6OYZtVuxOh6tbkejDrJFywbMbnzEge1b8QHUcxzkr5xcXfN7i9uXZx85YDNqCST5rjQtb8Q6MOYgMpbKCDly21HIA8+6n5SxB0Hm3A31vyF+vQ85OZQLlgtvNcbC/wCIdjzEDUxVCkLFlIsQVGoFtbenMdIAEA1sbbGxtoRz06dRy3Etlued/if+fkRE/tpqEijSdyDvzNhofXlCrQ4jXByqtJdRryB/veOieyQfS2um3O3p/wA8tjBVMXQpg3qC4F9Pj7ufp6Sj4PD0iWxuOFyb5VN+d5CVsChthMJUrMOZEK+yXyfRwxRc2oUXc36af2/nWAxqcQaleuooUevWdX4tiwxSkqUSNDlGvxiNV6td81eoznuZSpZMpTbVFCmHXVnaoe0qa6p/pUVXuRcyxUAaCBqaay1O9GLRAetXqKmY3Y2Am74FL7dh8PTRQmHXxXsN2Ogv8zMvhC0/tgqVXVQgLC/MzQwmJypWrlGapVfMegGyi/pNo/0zkavpId1prd2CjqTM6ri6oZQ7inpchd9Da0XLEqWyne5Z+xuJbmkSoMrxWsuIrKEN0QadyYmKAttCgZn9YYCYvLs2WFQkcOOko2HHLSaBUSrUxFQWZngPfeScP1Pymh4YgaxANukdCsSanl53krT0lwMz35CFAhQh5MUaGagaedVupF9/3h0xlKoSCSptaz6X9T07CZJYszGw3vOFRgCGFxJ6I2+WSN0akXvcjygaMw7flEq1NHJUojMot0Sn7+ZmTRq2B8GoyE6EAxlMcygJXo5kXYJoL9T1kuL8NFyxexsIy+enWYLaxqOL5v8AbzhKWEq1UGemBSGrIG1Pc339JbBYjB1nD1cQviD8LaEdgI61XxPKulMfl1MzbadGyUauy1BlINLDjzAeYsLWhHrUMJTtmLOd7bsYJzV8PLQphelzYe+KHAm+fF4tV68oqJlNsucTmfxapF/wqTossMUW1Fz6CCWpw+npTL1j/QpP8+M44tiCuHwqqeRdtR7hcwojsHFSs/sj9ZVqdQDNVcKOpNouafEa3+riHUdEAQfvKjAUh5sQ2cjm7Fvr+0eAtlmxODQ2asarflpgtOXFksBRwTW61GA+UNTp07Wo0S/oLj9p1XFLh1tUxGHodicx/wDFYCz6yL4+r7Ip0gfyr+/7SHwhyg4rFMw2sW0+GgilbjOGXZ8TXP8ASBSX94BeI4yrc4PB06Y/PkzH/wAmjpi7I06WGogfc0WYdVWw+OkipisNhSfEr4ekel8zfATJNPG41c+LxbimdixJB9w5RDFYGthlVqiDK2zKbgxqKe2Jya0j0NPiFLEKWos7gHLd2FMX9BdjCrVxSDOlFLc8oyn/AO2p+UzP8KPbFV05lAR7j/eauPI+0aflF44xTlQnJ9exWlxOnhQVqUnW5vYjb05S+M4tTr4F0wdc0q9wVJNueov6RMqDvKNhqLb0xNPhRn8rqjM4lh8VVtUy1a1juDn+l5m53UWKkW66H4TdfDohulVkPKxg6lTEqPODXXo63+sfVozwYwc50bazCP1KhsW3P1nVEwtYEMPBYnYJoJ1TD1GA8Fkq25KdfnBJiB4Z8tIqd1Yj5wdVx1Ejw66MQ6+GTyIkfZ6jG7ML9o0DkhcMPEA7wjEZSOcMKAGlrntrJOHMdC7oFTcmooPWTiBdk63k+EysCORnVjYgm4F4wuwY8wBsMoOgh6D2OUn0gUICADUDmJYGzBhrFJWhpjoOkgwS1ll819ph1LsuJNoMGxhAbxNDTOnSOcmS0OyCINwLWMKYNsxIsNI4Rtg3ghaVvZYj0M2eCU6zpVAqsqgi+XQmZAa3abvBrJg2qE2zufgJvPQuPMhmvSTD0w7sWufMzN5gORHvitXGYdAxZw17ZwnPow6GWxVF8fiFCMxVUK2XuYFKfDaAvUKuw5bnT1/aYVZ1KdKirY7M7CnTZ2YkErrmI2bsZdU4liD5UCZspPrzlhxEexgsJc9SNJNuJ4ny1Kwop0X+0TcY7Yu0no48LRFLY3Ghb3uoNt/jOFXhOHay02rt+a19ffOThlEeas71D1JnYWvhmrvRwyKSouSB+sj5U/1VjcH/ALnQQY7GOP8A0mDSkn5nGsC9LF18xxWLIUbhdpog+S5Nh3mLi8R41Oq9wMOhsAf+q3T0hGcp6CUYxWR3CYTCaMqip3bWC4ljVw4ajh7Bjoculu0So44JhKa0WZChKsthrf8AEPfEne/mJ9I1wtyuTtES5Uo1FHBrMxJuRyhc4AuTE0N3JAMvlJm8opmCYRq3QXgHZn/tCeHzMqR5gBCKXgOxnD0iaRAU5mtZtgBzjgU+GEeoco/Cg9+sHTeyADa0nMvL4SrY0kFBVNVA1584KtUJW3U3kZl2F7yxphhrv1iimwbSKUV3YwtrSVSygS2Uy6JKTpYi0peAirtkUmI1W+JjGIe5y9It7T9hACUFhCASAJdRAABuCO8qQc1idCJZrlb++cym25MCiigq+ml+sNnZPaBEEyjQ6Sl3QjIxt05RCNPAY5cO5L01dCNiAbGaaY/FVwfs1Omq+pa3w0nmRVUsA65Sea7fCbXB3NJapOJoqlhcVDbXqOsicfTSEvBw0cZU/wBXEMAeQIX6XPznDBUUOeoQSOZF/mby3jo58hr1z/8AGmRfiYGviTRViqYWlUA0DE1nv+kyya4GUWk2iU3qkdAWH7SatbwR949DDj+txf4CYdavxXEUi9etUSkN7nIo9wlcPwxmXPiGdLn2VW7W79I+q9Yuz8RpVuLYZQfva9c9EUIvxOsU/wAzxFV7YTB01b8xBqN85pYTh+CRQ3gsx/8AlB+k1URVXKihR0AtF2S0h9ZPbPK4inxSqo+1VqgzaLTLWJ9FEJhuFUgR4/jOT/7YFvjvG6dSvQxOIbE4V3qVDdTpbKNxryiuJ46aagqtlO2Rb/M2HyMq3pEVHbNbD8PwtL/Tw636kXMFxUVUagPCLYYG9UDmOhjfCqi1cKtYM7GoATmNyO0YxCeNRen+dSJndPJrVxwYOL4uuHLfdCmQbHMLsPcP3iePqvicFQr+Kzo5PlKgZSPSG4rRWrTNQrd6iKSe40P0iWDcNwerRqXz06gKi2vf6GXBpmc0y3A6oocWpljZTdT6ET0WMpVXpUmp0yXdyWHS40+k8nSbw8QlUC4Vgdu89tjK/g4OpXAPlAaw5/y8qTp2iYK4tMw8Wa+EYeIg21UMLwa4jDViL4mpSPNXXT4iK18SXLM2rHW5ggFaWpSIaiegwuFDgNSeky/mTUx0cPDjWsnwnlVDU2D0nZG6g2jK8TxikeK7OBsecpSkFR+j0DcCp1ASalMjraIV/wDDiLcriVT0iYx1aqb08U9zujG0KuKOYB737y0m/SG4rwWr4fEYbyistZRyK3gGxGHby1cMKZ/MhP0M1w6uNYKphaVQ+YayuhDkZYphtaNVWXoNDIZWUenIiMYjABTelcekX8WvQ8tVBUXuIVRLVgyQd9IriPZ/7o25pVAWpuyn8hMUxFwmqkayQSoTS4qG2kOjk3BHwi5bLUMPhUeqWIGlt5ndM0egpK85AZhsTOxCFNLCVpsTpaJSvLEGWr+YQy1FI3iwt/acQOWkrqnoLGWcLqTKCq99gB3gbkDMdeQk5TzYkw6L0dh6WIFTcEHvLg2GkVKeXTcS6MzC4NiN4JdWO7GlfUXAM9NgMPR+xUWNFCzLmN9te208mrHmL9xPRYUY7EU6aUgtJMoALHl6CLk0Xx7NUtkWwYKOQGkyfs2Fw6GoyDTUljeGFBaBepUfOw3Y6ATND/b6j16mYYWifKoGtRpxt/I6jo6/0WVkYwWMXEGplTKlMZiW8ukfpuuS9t55inxCrh6jNlVldruGGpHS/KaNOpUWlXpYbnZkubZQwlcnBjBEOb7C4mucXXbD02K0aYvWcfQTNp44UsS/3QNGp5Sp3C9BHaRTAYUUqrL4jedzfny+UxmPi4sBAzKW0AFiZrxxUVSM+STbs2XbEvhGwtAZj4hTMW/DyHziGOxNPKuHo28OiLA/mPMzSxL/AGekalQEE6hb2ufQTDq1TWfMyoCeSraOKpim8E0ScpGU3PaUrMS1rbabxpLLTBPrAIqMwZuf1mjwjIvTQZAIQACVuFG+nWDeuNl1mFNl2XqNAAgneQ5Zj5mt2lMylrWJO01jGtkt2MKGGqtCeLUG+vrAEFGKhtV3Em7Eaa9pdk0P4S9QGowA1sI0IOinh01ToIUSkBIEkCROuIASRYwVYrTUsQO0ITEcTUzva+i6QsBeq2hJ3kILCDZgz26QgMQwghBBiWEAArci2gkC5FiYz9jqq9IOyqKux3tK4rCnDVQrsGzC4tJ7IvpJK6FzbLY2lSbi9rw6UHLgZbZtVvpeFOCdMQKJZbsMwPKDkgUJMznXTMOWsYU2Wzez16QtbBmji/s5cagENbrLHCvTVqNVdvKSNiORjTTwTKMo5HuE1Vr11w+JZnTLZFLGwPpznoEo0kTIiKqkbKLTwmExL0aoBNqlNt+4nusLWXF4ZK6bOL26HnMeRUbccrMJ62Ti1Q4uk3h0hanoSA19/Uy1Xii07inSCc/PofgLmbGMoeLQZL2zDQ9DyMwsStKtiKdY5c9VcrqDs47fKQ2kroundWX4bj1x+KNJq1QZRmyhQobtzM9IliL2ng0c4DidKsB5c2vpz+U9XX4nSw1FctqjtsAeXWNq6oUZVdjOOWy0q43pv5v9p0M8txHCIlJ6SqAUYj9R8j8prtxvxKbJUw4yMLHzcpnYnH0HprUOYVLAMLb253icJYDvFjX+F8SDgWp1Dl8Im9+QP8Mti+L1WqkYZstMfiI1MwketeqaYZVqakcow1K6ZiSSNZr0V2zLu6pBGxpK1DVdmN/IoXS53nYDC4kYovVUolYN59PfYHaVOVbMh8wIIMirXLEFnJtrqbyun0Lv9kYjDYqkvhaFbG+VhY9JrYviK/5NRpjWrWpWYH8PI/SeerYkDVdTIoVC9O53Bj6E960Wc3WclW2m8r1EE1P1lURYdsWi6Akn+mcMWrCxzCLeHJy2iHY7Tyupub67jlGEqvTWz/eLyvMcu1I5kNjNKg61qYYHXe3eUgbG1qZtaL+qMYVcXlHnGX1mbZm0Pka/KWWkt71CznuZXZonrY+/E6CiwzMegi1TE1qoumHAXkWkKFT2VFvSTcbgCQ+RlrjQs9Go+ruB2UawT0EO5c+p3jja7wZEnsyuqEauHBIK2v3EcpKEUAaDtB1AeUhH0yk2PfnJa7ESj9HYoqV0OvrBUKRY6S7U7sSNG7xuiMqDb3SXcURdAnwr5bgg6Xi/4bjXsZqA6RHErlq2111vykwk7oadizMugLZTuL7Qma1sw94i+K5ekhGZBodOnKdDlQ6G7gjSTRHmYQCOrb+U8yNoxTPO9x1EaaYVQZVvYT2WDAplVOypf4CeUwKeLi6SdXE9UzZaVdxypNa/eZcptxGDxGtWxVE0sKpIc+Y3sIRqlHB0Vw9wBSWxJOl+Zl6VGowBux/26D4nX4TKxjrXYKKaIB+IHUi/Mmc8eqXVG0uzyxHFOtTEEoSUJ5C3wnosPRqPTp+VluoGvltp2nnsLT8XG06Y1DOB857JmCXc6Kilv1/SbS0jKG2ee4g5NV6BsEQ7Ab2+cV4a608YtVxcJc26nlLeK9XDvWQgFalzbQ67fOdnz1XqsPOxuxtuYuP+kzlnBOPxD1iXqG7MbdgIml2YC2gl8S2ZgbEgdJKEgaXA53mtZIsJXb7ohdzpKU2yqAqm4kF1OxzdhoIGo7tpsO0JNCRYi58xuel5xuBpp6TlBC3EpqbmR2fg8FSCASb3MJhVArZyLhBm/aQCRpcS2VvCYrYljqBHdgmVUl6ubcmM4Nc1fsusBSujEkG9rCOYNctLNzbX3SkrGx4GXECpl80skJIE4G87lAClepkQnnymXVewsNzGsXUBfLfRYgHBYsTY8rxMaJFME9xuZIUi5DacpYC4AB05ywtvyEkdFQzra4vLrWA0YWM7vznWsLbkx2FGriQRg6FTfw3GvYyceufBpWHtU2BJ7GTQviOHVEtrlNh3ElB9o4Ww/EyfMTn0du7/AKimMs2Gw+JG6MAfQzsafu6OJAP3Zs1uYMvTy1cC9M2AZPhIp/8AqeGOg1ul79xAH6A4j5mw1cjqpPzE1cAwLox1DplN+o1HyvM+qvi8JzixygPD4JwtAOu6ENAKu/7kyf8AFmEGF4omIQBUxKXNtsw0P6GMf4d4olFKlCu1ltmX16TS/wAU4X7VwQ1UF3wzioD/AEnQ/ofdPG0nKODzBmqVqmckn1laPRY/iFbGXAJSmPZUH6zJqk3uDbS94yrBlBGxEVxBCnUaGVS8I7NvIF85Pnb4mNUXYoMm9ukpRp0zZjY30MZWoqqBzEKCy3hh01JNxueU5VRluQNdxB+KFW19IJsQOUdBYyGsgB3AtBtVCqBfQaawGd30At8zKVBl9rfvv8IWkLJd8QT7MAWLtYtcyEBqVVW2hPMwrIEdSBYXisKKOjCmSbW6SmFaxZY89PMhHaZ1M5a4lITGxuZYjSDGjCELACMRUiCLDYanpId2e4S1hIUBdB7zFoeyvhFjdjc9BDYdWpNofL0krY6CcXF7KYtjwhpKyVrg6Ou99xJBNMgGKhcxBBIbkRvDU69yaVQDN2/SXZIxnDDSQSYMgqAUuy35SyENtykuJakTecO8sVFpGgkFlWQGCekDvDyDrAYqQ6f1L06S9OqSLKfdzhChI2gXo3N9o7IcQ3jsBay7RUtmdidTfUySKu1/fKrSKk73MFSeCetAMUdR7pQtC16ZbXXTtBKogwRZNvWOUUBU3igGoj1IeQQiNmlwUD/MadyBYG1+tp6V2AoPYXvYXnm+DqTjFPQEzfqkila+7TH/ACHhnRwIHVbJh3qDkpPynmKgYCo+tlFrk9v7zc4tXOH4ZUI3NlHvM89RatWpOgsQfMbsBlOmt+U5v8eGGzXmnlILwJM/Ekb8gLfL+82+KVhTwGJCm7kZAB7gf1nnqVSpTqF8OxVjoSsu+JqlGWrVJB3AG/vna1eTljJJUDSqopLTFOzgklh+L/iQ5O7G1+UDUxDDRAF7yiPrdiTDC0QwpYC295WplqWBLAzlOtzpIJvUvbSK2xFwotcHaU0Zbi452EswCjMu/SUDX20iAvT20YyrHLcCcTa3pKqMxjSsKJsSoEKrjKAQNJGW20jvK6jTLkZ2VRzNpoLYAAaAbRHCrmdnPLQRwGWgYUSwg1hBGIuDaVq1MiFukmKYuprl6awAWqsWBHXeBysNjCDXWVqMFEkZUaH2deo0lg52De5hOpNn2+cN4Y5xDKrUN7sl/Q3kiotjrZuh0kGmt7A6yCrjuO8As28ExTE1aY0CuYTAgU3rUeSOQB2gCxTilQAWzBSfhDVAafEQQTaolz3ImDO6PhXAHwqtWg/4WI15iRgD4OIqUN8rG3oZzstHihDaCqoK+u06u3g8VQnQVVsfUQEsV/C+BsBWwzLojMtj0/4gOHsaeLq4dySFOUXPKWr1Dh+Lox0Suov6iBxF6XGrAXV1zbdN4BdV/HR6PBoMRgGw9XZlak30/afPMXTOHxtSkwsymx9Z7vhmKotUqBKilWAbTkdj+k8v/i9Ka8a8WkCBWQMwIt5rkGaQZz80a0L4OpmpFDuu3pJxC5kvbaJ4apkqBuR0MfbXSaowEg5psMouIYMz6kkD0lD4aghjc3kK6akIdOsjt4KwxCnt74FqmVrW17Ti+YWUG87KSbMLG3WSm0JMstYru2UdBv8AvKNUzEhEsOctToK1TzmwPM7TfwHAvGK3BtJlJLJrFWecpOUe5NyDeOYgeXSF/wAQ8PXhvFTTp38Oogdb99x8RFhUzYcX5aGXB2rRDwGpvmQHtM7EeSufW8LTd1J6SWoioc1TTvNEhE57qCPWUJZzr5RJULbym4Gkgi50jBItYAADaWVb+k5UFtdpV6l/Ku0VXsd1hHO+mVdushQesgCWjJLo3nHrIxQtWv1AkXtC4oXKnqImUjsPiCuj7df3jBTQtSuDbXXaJINbQ1Oo1Ejcp81krkV0ynxurQdWN8rXB6dIS0qAtQBktm5W2MJTLCk2cHKG3I09PdpLaIiyk7eG8MWzKbjeUYATNmqIkFQZPpJiGDKyrLfaFVSzZVBJ6WhBhmv5zl7WuYAJFZRsKaoLKtv6thNNqdKmbIMx5k6/2+s5hVxDLkQ6Gw0/XlCwoynwzUXy1CGI/LtDIRy2EZxOBr0iXrAi+7W6xS6moQNPdLWjN4Zs8DW9d26LNDH4gUgigrc3OsR4fSfD087VaYFYDKRdiR2EFjsWiv4YpeI43eodvcNpjyJSeTeD6oK2bFoQy+InMtoo/aZONTBUD92/iPfULqo98tXr1aw+9ckDZRoo90QrGKOMImTvZLV3cWFlHQSEzXsTpKoQupko5LHlLbsyZzJc7gTiuUS/PeRU3EQJg8xJl2NlFxvKbsBzJhK3ti3IR1kCtyxtfTaWYKhsBrKezb1nEljGkBYDNqTCqoHKUS4hRY87S1QmmcQRBubbiHNpRkGXMbdo6AJRGVAoIvuR3hQSu4IityB5hCio67G4iGNK4OxhFMVSopvdbW5iFU5vZYGMAtR8qEnlM53zMb7neExVQgZbnvFMxOoisA4nNSzbyi1CDZhDKw6wEdSpBJdzZdJZSLSxAYWMYxDxHapYWI7iOInlvrrJ8Jb3hCYUA1j2FLHUKh2YZTLcULLVwr07k5rWvD/ZqC1EbGYw1GQ3UAAW/npLeLhcPdqODFib5qxt9T+k5kdjlsUxqnG16H2YMWRrPZTpD1sFisU9JqlLwvCa92YeYQrY/F11y0QVXpTQ2+JsPlAjB42s16znL+VnJv8AC0NCbbLVcPQDo+OxqMUN0AAuJCVeH0LeHQqVLbFyf1tGcNw6kL5jltzUBR/PfCAYSjqjIe6i/wA5LkkLO2CoYnFVnCYbDJRS/tEf8TyPF8VicViycU5YpdVFgMovtPZePTVyQWBI1058p5bjCHEYurVWmy5nJsRrL45RbMuXRm0jfy9do5TqlqQ67ScPwqs1LxGqIhOw3ktha1KobKHB3Ka2Mv5It0mY9XQMMCxCjbcypAZrE77dpxLUwbggjkYOm1tTvETQXy5gLXtOIRbED3QbVLEW1kMQdOu8AoaBeiys9zSJ8wtfTtPaYOsvC8IKeIrqQD92V9ory0njKb1MRhlpIgugs3ccj2/tNjC0c65mBcaDMzZU+O59B8ZnONmkcBONVxxeshFIgUgQCSNu/SZlLhz1cwt5D7L38rHoOs9CKdPw/DKI+XXzKFUHrlJ+bH3SrkuQU+9YiwfXL7uZ9wAjjaWAdM81Vwb4ZvNdexEBYsbsTbvPSYn72gaJOd97i2nw0mJVwbBycwIG4Xl75tCfbZMo0JhBcinexNzChVQXaSzZdFFvWDKknW80okh3LaDQSoEJklhTFoADnQmSVyiMChMNUOahTaCyFjptCf8AQIvcA6RMaKJ7ULAZgpvLGoLXBnPOOTeEqQRXNNrrqOax/D10ddQG/wB36zJar0kJWdXzKZpBtKmROrtHo6SIyKEBXIouSb29PjDeBhg1qi3vsbkCZWFxQewuQw1sDqO4jy1CxF2UE/iPx9xhKL2hwmtNDn2PCqoJQWIuLneDNHDXslEE9yYVRcU7Lf7teYHLrCpQdmBZAi99LzJrJ02mhXIFYLkAW19IbwM7WFE3HUbfOHanQonOxHYsf0i1fiQy2pgWH4m0A90P+SbXiGPsFEWL2FhqAIvi+L4HBeRG8R1FstPU+88plYviXiKV8R6hPQ2AmTljwS2/BzHcXxOLUooWlTJ2XUn3xemptfnB21jFBc7qg3YgfGXFmT2euweERKVIBALqLgTzeKbPi6z/AJqjH5z1LuuHXc+QbDU6TyDNoWPrMts0nhFWPWLOLsB3hGfMrNfbSUI1uOQlpUY2cUHhk9oNdyBGK3loD1EXGgJ5mNLAMJSXO++2siob1G9bSaLhCT1ldS3c6wSEQAVcNuOUtfM92nMtyDJRLnXaUBzeYZRe05UObtDBVE42HOCRVUdYTtJyqzmyS9lpf1N1joXY4IdLfCc6Fxe2kqrkt5tYc6jTb5yo0S7FtVkg6doV6dxy0gSCNINCCKWtoRJIO5JW0GtxIqvZcvWIoE7lmuSTecCPdKjfaSdBcRAXUi+ht6y2x1+UFTJY2OohxpACynW6nWEWr+YQN9bhfhLKb6iAxgMt7Zte8tFiCfa09JKXU3DR2B6KjgjTXRwg5+GoX57wdbE8PwzZqlRWqjewzMffMjH8WrYs5VJp0uSg6n1mcWEwUfs3c0tHoH/xBh0P3dCo3ckCVX/E7D2sKD6PPOl7GQXldER8jPTf/kOHrDLWwRI30aJ/5gSWr+LTpgmwprqVHqf0mEX0teGpJdQwFjIlxrZLm2aKY+uzZBTNRidADbT+fwxmurVsPZwS/wCZTbL6dYrg2CszEnYC8Oz+LibDRUBLEH2uk55YljwE8ZE6+da5FNibHKpZtPQDaNUzVK2dAdPwNex98MAmudQAOY5Qn2d7iwJA005bSXO8NDSF3XxFIr4dmS3tZb2/UTHxFOkla1CoHU6ix1HYz0odGwqqaf3gtctqdgbTA4nTCYzMoUBlDDLNeGVy6hJYsUZTvylGbSwjCt5Tp3gjTDVGA05idKr0zoJRxBW2XQj3ia9DiVQWFRc7gbhrf8e60yaSBPaGvLvD0VDvY6ekurDRv4erQqqrsGdl/AQLIew2HqbmExGKAOQ6sR7Cbkdyf1mPg6j0zUAFr2Av1l2rAZgG0vqx3YzNwzkpSpYD1a5YWYgD8qnT3nnFajkixNgNgOUE9fp8YEuSdZcYkNl3bNyEppKk95UHne810iQhKqPMQJKsjaK2vSDdc+nOXp0RSu5PLaT2Ko5tN9Jwp5hc3A6SC2ZwW2uLw0YgbDKukG4OS4O+8Kxg2PkYSUU0AAF7HWS9JreRr23AkoDqdNZZRULDIBvqL8ovSbBpRvGKeHudtYdKOqkgAH5x+jTAG1pjyclHTx8aeRIYItYjykbEcpdKr0m8LEeVjsw2b+81UUWivFaQalTzDmZnxcz79TTl4V1s1jjqVKmisQzIgUZFFxp15fGZ+I4yWYpQUl+i+Y/2iPDcCMS7U61RzTpi4UG19ec20w1Ojh3SigpiwPlHcfGaSdGatoxMQ2LZDUYhT0JzGZNZ6rVB4jE276T0OMAKaAAnXTY+kwsSPvgdLQhKyZEgaSbQdRmRhba0Ijq40iaeylJXRAHnEc4dT8TiGHUf+4IsN49wqpToY1a1UnLTVj6m2glx0S9m9xCrTw+CqkkAspVepJnlqhskaxuIqYl/EqHsF5ARKqbrlG8ajTJlKwagikgOt9Z2h95tLODewPKDIIyrqMovDZAbEkZVXvFjttLls3eSiZuV5VVgNgxe2gl6almhhSHOXVAm28B0QtOw2k2tIY95Ko9X2dF5sdo0rByKswUS6UwVD1DodQBzkkIgKqAxO5MlVLn+aQclEnYzQw7VKLPQoZ2GuUHlIxA4eaJajQrCqQNWawVtb+vKWqIaeEUKxR2a2h3B3lHVbhVHlXS/WYKTbspIWVTbXU9oRfKOx5QmTnaUOmhBE0UiupP1POVdL6Wt2/eWuR3HUSToNNZrGSZm1QtlKGx9nvAMczR0rfU3udusBUp2JsBfmINAmCA0nFb851xJzD1kFUWRbDbXcyWbKt/hKhhyMtYvcjkIxAUBLWBteNrpciBT2vIR3k1XsmUbn6QQyRXXMRYgdRLqyttY+kUtYSaal3AHxiTArmHMypcCBsxlkpFjaGAycWJ2BPuhBRY07sSrX2I5QqU/D2uBba+8IrBbggG4trJcvoixJKZ8RQ2148y/d5r2Cyl1C6DWUd83p0kyuTQ00Ep4kqwXLe+gJP1j2HORyBqSpuepmWFLbCN4es1IjMAQPpM+TjxaNLRpVXAphRu3TkP57t9BaN0MV4uGWgaaXTTNazdRrMas11NS9mHMHT4cxCJizSBZmUBh7XOc7g2sFp0ycSv2Vq9VarBqhOUX2JmZUqM5u7Fj1MFiMbUxFXM2wPlHaQWuLzs4uNxX5bM5STeC6nS/SWQ2qjvAo3nsdjL3tbqDLaySmNAcgbSaQyGx+MGrXjCeZbDTqeknjb0aSrY0wzUaOITQEZW/3D+1ohXORzc6E3EfwarV8XCgXLKWpi/4hr8xEqjLcKVsTrYzVGctAc0sDLmmGBK6GC1GhGo3lkF7XnBe8hYQCMRwBE5izDU3nE8pEKQWVI7QlJrgqeX0gyZIOV1PLYxiCEQbLcQrSqrm1O0h7NE8AaVIkkbKNz0jq0/DGosBr39Zyi1rgDp2PeEBtYbDl/Sf2hQgioynVb31Kj8Q6jvGaYGhBDK2zfznALdUKsPINb80PUdoan4ik2UMd2QfjHUd5hyQ7G3HNwY2gB5wHE/9GnrfzH6S6VFIDKbodjA8Qqh6KAcm/ScvHFrkVnXOSlxui3B1Bet1sPqY/iFIw9SxIItt6xDg7Wq1f9o+s0MW1sJUJHT6zo5PTHj0ZNepnVlbR/gG/vMSt4gbVbC8065vEKzFRbfpDjRnyKiKYDpZgDJp0vDJsbg7QFOoU0MZpvmEck0KLRwGsMsHzlwbLeXDQpFMQxsqg76mASxe19YWqM7AA8oPwmU3F/1lMgIVAXNc3lKlqh1F5dabN7RMKKeUWAkJVkpRFRSNxYRhBlAFpa1uUqxtK2Gicw6Sha5sNZKZahIJtbWWuoGVFsOp3MeEQ5FSgsrE89QZZnYi19Okod5wBJsJLYtkjU2EcpoFVSL2+sAiBDdrG0MjuwXzBToRfS9pnLJSxs53DYsrVU2pD2R1jVTDmmozEMtQ3BGlrcokKD+K3lZiTduus0GQW2kukqNIJyEWujEG6mRc89uojL0wRF2QrtGmmU00DIG9/eJ20qWtvpK59ZatEtphAbG9/f1kMAR3+krmkqdsutuU2TtGTVC9ZLa8zBGNMFbfeDKqrAttI2ywViNCCPWcO5MOW05MDygHtm8osD3joRdCF9YNs2csZKWYEFrG2nT0nK0AKlgeVj2hqS5V7neUsCQbaiSW5A27wENVuF+EtxiqB7FrGKquQkGxtzU3jFKotGyfZaTlfxHcyuJxdR/JZVUXsFFpjUls35HxuOAIsedpRuWvOUF73MNlBplibEciJSRzJFTa064JsEGnvhaeFrP5rLl/E2YeWTXotQ8wLm+oJWwi7q6Q6ZFIZqYI2hAtjB0sQ7VsrEOP6R9I2VErayWge62ttFcSRsesbJAmdXHnIjSrCEwRpA3MjKQLQyjMncSr/OO2QzqaACXYaTqSlgfMFsOk5kPO8i8gUW4JsDaM0KtyEfbpIVRlgqxIYBB5r/CHuClI0yTRKVaWj02DCdxKkrYhalMhUqWZSdgG/Y3g8PUFWlY6EaEQ+XxuGFTq1B8v/adR87/GSpO8mlKhR08Gs1MVEqZdMyG4MiouZbjcQYNjDIbidUTCQuD0lwZUrYlehkyiSwOs6RY7yRFYUcRflKkdoW+kggxNlUShzLruNDDop0I1PIdR0ityjZhrbcdRGVbax8p1BHKAwgBuCuvTuOkkLmsBbX2b8+xnMb6lT/Vb6iWUaHONDv37iAHI7IQCTpoCeXYwocL1VRt/Qf2gXFzlNi1v/ITkbZSf9pP0MloaYUvqzKNT7a8m7jvF2r+L5RsJFR8gGh307Rek2au1wAbcpDSspSZr8IP/AKhx1T9Y7xNiuBc8rr9Zn8MqJSatVqGyqmp98Pi632vh7miCRcG3YTOezeH6mUzkxd1zQxkWvGlQnkUen2lAShjhS8G1K80uzJqjqbZlvCE6AQAUp6QoKk6nWNKhNnAZmNte0OgGXzAlevSVC2O3u/aFW6jODccz+8ogqyldRt1kay9zcZNP6TsZUnMdF1G6mT1LU/sGxLNlXUylLTMaoufwjlJ0XMFJN+o27SpibohsszEnW3wlZF5BNzYbydgSNzC0gnt1GyqPiYK4XQ79BJCh7Zo+o1sIKtNqrG2UchCl/GISioY82I0X+8CMOCwsdI/hwlNQAPhM5Y0XGFvI1RREbMKYANrrc2J6yzWv0lFcStVvLpMHbOqKSRzgHYiAdeco1XLygmrkiUkJtEul76RapTINwbGFFUk76zjZjYm02iYzoWDMTlI1PMTrOCNzGlVQuUanmes5gtwLzbqY2LeJ+YX+shqmum0LVYAHL6XirNYSZOjSCtWzmZSfKLHn0kKQTrqdgDKX5Sw7wsmghpgmwNjKlTex36yQSBYH3GFpJUqXy02IA5C8eAA6qbES1riOUsJ4gIaqlNvysDb48owMKlFPvsOxXlURv11EkpIVqp+Ie+DakKlusZK6Sq6G0GIFSwyqbm5M5EyO6lEyk6ZjaMCQ1j7QB9ZElapBQ1hQqAqiAE9VsBLu4V0yuzFTcoOfLnEDUyfi3gazkjOGJJ9qYfC7tsq8FvAp08Qz03zKRe/c7iWaoAN9Yt4oAA5QbVeQnSokWGapeDNPxeeogiTzMlGKNdffK0TZxUoRm3lWXzRtaiuPZB7QbMA5ZVBHQxUDyBpsAbdYcq78veZArONkUekhqoO7X7CHVPItFXVV0ZyxPIbTlS3SVLknQACWFVdATzil/AD4c5ahHURvCsFxWRzZK6mmx6dD8bTNWqTVQJ110jdR858ot0JkdXdmkZKgVSmUrMhFiDqJdBaO8TqLXwuErAedQUey29PXnElm0ZClErVWzg/mFvfKWh2XOpXny9YEHTXfnNDInlOuAJQm8GzgRDDhhfeX3iWY3hFqHLcHURMaCsbG3OXpNlOQ7HbsYNKqMfNYGWYX5giKx0OU2uMrGxHsnp2l8wtbYX0P5TFaT51sfaG/fvDKc411YDUdRKEWbo2lv/r/AGlHdUUvV0HMdfSWeotKnmqNcDRTzPaZtao9drsLAbDkIm6GkXGI8esS3uHaXXQ5xex59ILQA2v6Q9JgybSayEcnValsvQ7jrGcLimw7Zk1UnURDECxABNuQhVJFj1+clpPDNIyayjUr4ZMQhr4W192QfURGxl8NinoOHQm3MR+pQp4tPHw48+7LoL/z5zN/ibqp5WzPCySg5iECEG2U39JYUnJ9hj7jGmS4i7ICIJqfSPeBUIP3TkXt7Jg3oldCpHYiaKSM5QYslQqMrDMPpL5tLg+/95ZkGuhvIWjWZ08JGa7AEAXlXRn1LrSd6ecJ5b2Ou37SlZ/CXIpu/XpGMRRXB4XN4pas7kKLaADrMxmJuT8TJUm0Eo0y+wkXsJCm4naX1+EmsknAFtdh1M6/JPjJ1O+3IS4GkvCKoGqwiiSBflOYqq3P/MpImwgbKJIxIHNfnFSS2re4dJRmN4Ugs0UxV9iD6GE8ZXG5B7zLVu95anUKnf3ROCZSk0OVLkQBNt5ZaoOjaTmHaQ+OtF/J9g8+suqlxpe8oq+aO0qZVbgayH+JcV2FlpVAND7rwReoCQCcw5GagUsNV16iBxFCm5Av95ysNYo8juglxqsGYzMfaFj0neGzNoNhc9o59hqUqg+1IyrfS34vQxujg1zFsLUzsTmyuAG/Yy2vSUm1RlJhKjsAupMYXAFKmXFF6fYLrH28PMVr0jRfmVFviP2haXjBclOpSr0/yOf0MK+y8eC1HAhNaK08RpqCLn/xP6SxXDk2IbDsOW4+G4jBoLu2Fr0z1pm4EnxgAFXEu3arT0+cLDqBFOqw9qjWHK7a/oZZUq0VLCnXpjmVYEQ4wr1bMfsz9k8vznNhghzHDVlI5o2YCLsPoAwFKli8PVzuEqUhqL7xOpTKkgggjrCcSq1OHcQpYihmUVEIL6EPra/r+sSqYosSb3vzPONXsylSwXNRgbW2gnqk7mCZnc3F5GRgNVY+glUQ2WNXpOSqBUVqihkB8ynmIO522kECLAuwTFU/ArFR5gdVPUHaB1POEZ3ekqMbin7PUCVAuIrdCk/ogACWAk2k5dIiSFUMe0NkBgRmGxAl/EbkBE0x2TVsBbmYHLYQmXmdZZKLv7Ck9+UaEBtpJSm1R8qC5+k0KWEphRmBZra9BGMOlKk1vD8o1Ntz/Osqi1B+i1PC+Elwp7sRLpT89zfQXHcc49XqtUK+IqqF0CrsBEKzmmQi3zC4B7SkynFeDtChRxK1sOjEAG6ne56wqcEzAH7Tp/8A8zM/BNUoB6wU2A0J2P7zZw/Eq60wDSxRP9GZR7hymEm0/wATq41BxXZCDYPDU6pp1cSVINjptE8XhaNOqMuJVyRc5RpHeK5qlVMQaTIagIOc3JI5n3TNq0w1j7jN4W1dnNyJRk1RWphlC3FZfSBFBD/1RJZTtzGhlLZf7x0yLX0SaSXt4otKLkU2zXv22kBSTckCxhrZTm/F6aRqP2Fk0aGZvNl05X3ha4AK5RZdvWVw4BqZDppy2h8R/p2tYgyXspLAqCVqBl3HzjIa4DKfSLhZam2RrE2Un4GWiDqqs7lnN+naR4dgYdluL8+cpIaLiwJWSnl0lyJRhbWIpopiT5l9IensIpWJNrQ1F8wtzkcitBB0w7LrmA15jrC4bEGjUFRDz1EGplSCGzLvJjLxltVlHpcNiKdZcyEZrbRXE4nFrUbcAcgNJk0K7UmzobdRH6fE89fJVUZLASXx08HQubtGngYwPErgUcTa50DnY+sPi8OoZXZTVbki32gcRgqOKpZqVlcaqRoNepJ/STwnHMKVSnWXN4QJuD9Y7TyR+UfxZZOG01tWxRCKTogN/d390Ma+Y+BQQottSBa4Hf8ASDzfaarl6y2UXItYAe/lMfiOKR65FGs9RRoWvYH07R5kRiJHF6q1sSq0jmCLY2NxeZ2W3tkDtCedgQNABsJTLaapJKjF23ZF7bD3mWAvrOyy4XWOrIdI4eksFk7C8D4rknkstKhN2Fdwotz5CBJJNybn6Thr19860Yjges42Mm04jtAChTpIv1F+kJrbSRa+8AshW1hA5G2o6GDy33l1FhaFBY1QCubj2unOO08utveDymbTELVaq1HKhBO1zvb1mM0nsuEnHQX7UTVDrawOgI3hgcNXuWPgOdzup/aYiVWXTcRhK46+4xpLwvu/TZpjFUlIQLWpHkDmB90qRhm1qUqtBuw0+czkr2NwSD2MZoYxy2aqTUHJWOgg0ylNPA0K5AFOhiTXvshS/wA5ZqVY2NTBUiOfh7yDjMLVsK1ADvb9pdFoN/8Ar4p0PTNf5GQ7W0apJ+//AH/YMHCqwv49Fhtm1HzjK1KjC1PEUKw6OLGUz4qxVGpYkDcbf2izqGb/ANRhvBF90B19+0Ww0NOKYb73BWJ50m/aAaqgOWjVr0z/APIbAfHWSlLCsb0azU263vClcUFstanWXo/94BTZbjGAapgqOakW8VVdmUaq25P6WmY+ATB4dagbzNf2lB0nrOLOFoqgGmlhMDjV18Nea0h8SbzPs6InFLJlqpbKS1S1t7CW8LTSs1umaWVqjsLqQoHIy7imE2N++klsxMyoPOb335mT9ncUzUIFhvrrOcHOb668o8MHUFBa1Y3uAVW9yQe02RMY2zOtJyxmtTVrGmmUgWtKphyRd2CiV1YmmBGgnb6DWNBaCcs/zjVKjWqD7ugFXqdI6S2JRbM0Uah2RvhC08LUJ8wCjvNL7NXtcmmB7zJPD6lQAtVFjsAN5PaJS42JBKSHbOZJeo4sAEHaaFPhm1n0P9Mu2AppoahOoG3OHdFqDM0F1phRykYa4xIDEnOMpvNT7DRtpUJ36Retg0pqXQsWGouY1JFdWSFaplQjX2YF6KtUTOGsDY23Puh61ZVZai+UvZl9YJqhYFicr3uNecUuRRdMWmDxuLFFhTpjzjp+D+81MB4dfDqzAab/AMuJh1cL9+Gp5ir6662j/CjUoVxTexVtRrpIko1SeTbi5G5Z9HMbh6WcB2JpqLjWwEHTwmFJGZCVb+oxviFSl4IzGm1RSPIzE3HcW/WY1TijVqmwSn/8e/TeKHYrlcLoYrcBLVQabki9mZjYW5GJ1eG+DVemwOZDb1myuNPgLlUnS1yYKqwxQHisFqAWV9gR0P7zWLk8mUoxTo8+1EZvMSO0uoAFrAxjGUXVzmXKRowMXXa01Tsxapk01KkMNANbS7nMNTeRm0kabxhfhW0G3cadoa3OVYRrBLLUXvdTuPpJYc4HY3G4h0YOoIg8jRQyhEIRaU52mTVGidgnUWgfMrXEaIk1FohQRc67fWNEyKUamYWO4hgbiBVku1lsL6C85X81rAekxnHOC4yemFPlOYC5j+BwCYi1Rm+75fvEL3mzwU1KqNSSyrTHtAaknmZEuTrE1hG5GrhMEiqXGRFS2rb9j2ibCjw7EpVSiiUG8rhiSzX5gQYo1cJWzZC1Z1ANXNdWAsL25GJYuqPEbzeLUO7HYQ48q7Cbd1QvxZzVxZykih/0x27xQoAhAW55G+0I5qMArNcDYSVUzdK9GUnWylgw9kA9p2WEI6QT1Bsup+U1SMWztF1Og6mDat+UX7mUYkm51ld4xEsxO5v9J28idEBcQlKn4hte0DeUFUg7Ed5E5NYQDpw765LN2G8CRY94XC49QwWrYAcwI/xH7M9OnWoplZVtUub5j17TJc0oupIromrRlzuUJX8NQhS2o1tyMDe06IyUlZDVFpIlLyQ0oQdCIUaRYMJ1StYhdbWmckXEXxC5azFfZY3EHeMO6MNdvpBGmb+TzA7WktFkBiNiZdaxG4gzcaEEes6KwGFxHciX8e40tFCJGXXQx9hGmlUJbKxX0jVLH102qZh0OsxQ9Red5Za7cxHaeylJrRu/bKVT/XwyMeq6GVL0GbLhXqo/9TeUesxxXbrDJUAQXGvOLqvB/I/T2zD7WlOo4K6eyDe0VxvDcPifNUqsHtoS2nwnU3XKAVJ5WuT8oPG1FoUGJyUr7EjzH0HWc+jd5WRJaNNBUWpVooV0zAE/D9o/gGptRGfCMGA9ooPNEcHVWvUPhI7VKZAWmwsFU8xa+s1aSs9Z6ak+U5SCCCDbW4jbRMURWp066hXwwIXYMQLTPxaPQoilhqSgVCb21tHyAoVqjgLYkkn0gqT0KzVzTqqcpvr5Rb1MFgbpmTTwARb4hwgPLr75R8DRqOTTZwulgfSPcSKVKtB6bBlambMNQfMZSnYDSV2bJ6opRwtKkfKlztc7xnJr3673kCwN9bCWN3QeHfUgHtJasKo7KAhNth8p1aouHQBgGPIX09DKY7FjDU0fKGDOQRfl/LTDqYsVK7VSCcxtduQ90VESmlg06ePcVlqVAzU7nyqov26dZz12PmqMRlO5tcfCY71SW9rQEEAgwbVHe92NjyvJcG0Z/IaQxSviFVA2UbtDV8aEp5aetiQwO49JjBiDcaX6SSzXO3mjXHTsXyMcV6brTyZ8wOt/neMqKbg5mtlH12MzaVJypZbqoHmYmwjGEVKivY6j2c3M+kb4m8hBuTpDSlKRC1Ha+wB1vA4/FeAVy0irMLIwGnxiReucSxxAyshsBtYTSRVxWHNK2jfiO8pccYPts1hHsmvQNDJXoeFXs4OpB3i1fDfZamVS2Qi6ky9CqaLMCvmBsYzUyYillqNr+G3IzTMXfhWJx/oDC4kUvKVDA8zNDWy21B2I2mMyslQo4sRuI9gK6j7pkuDsRYEe+V+uUSvyXVmgwSugo1jysrn8Pr1EzK+HqYasaVVbMPgR1E0URg4LctfWNv4NekKOIvlHsuPaT07do39olfUjz5HSRaOYnCPhnyvYg6q42YdRAZdNYKQOII3tvIJJl2FpW1ry1ohoE17yUfISbaHcSza8pS0BDGjLcG4OxgyLGDpv4ZtrkPyjFgwvveJqxpgWMGRDMhB0g7GQ1RonZDtmRVttOdMpU5lbpacROym9xCxUWDE1NQBrtNfhmJTCYWtVdvaYBVG5sP7zFYMTmG87MzaC4mPJxd8GkOTo7NWtj62Kaxaw6DkOkGE020gKC5QDfWMhwBcnSC46wi/k9eypQAfrBkixsbKNzOq1SQS3lUHY84qzl7X0UbCdMY0jmnK2WdzUNl0QfORl0kga3lhKIAlZQrGD6QZEBArSuoMKQIMjpCgKttpKhSxtzMlr3tJuco1mE3cgObDuljmGvKP0Vq1sPURgroEKi5tbtEEYAnsY7h8Sq+VzZTz7zKabRcXQpkIJuzXvqpnZrG0viageuzrt06wQa2ptl6zZOqaIZf3zrzgV8TXblLlQdvnNe6Y1GyoOsllDbiSAFXeQXAG+8TdlJUDqKFG8YwlP7vMRqdvSApqatXKb95ogWFhymHNLFGkFmwTIDuLwLYdDsCPSNESLTBSaNKsRagw2IMGVK7giaJWUKTRcj9JcBGSLERlqKnl8IM0CPZPxlqaZPVoFlEnUbGSQy7rp2kZgecpMRt4jH4nCsKaeCi5fbUEl/dK4WjWxbeLVLW5sx839p2IcM7EEFVF9ecqtSsyBKAKJ1vOdHRX2OtxalwzLSwqDOTqf7y1HH10arUoMHdxclhfXr6wGG4bRrKwxWJp0gwJ1XNc/znIw/DsbQVlpotamDe6nWDpe5FbKZcbjHGdKlhsX0AgHDLVambHKdwb3jFepi75cQao5BSCB7hFUJLtoT7pdYsltaQ+3/wClgQdxTYf/AHaEpbE8h1mRWr1sNWdNhvY62uJK8RqKPbUe6Wotk90jeRQwsR8oRBcqysdbnyn5TBPFWBUPWIB/Kt9IanxB6hIp1mZRqNPfKUA7oJxxCLM4HkAVbN1JNyOW0xL6RnGMPE9k3PM63MV5yWqZhN2xnKWwqN4RGZiuf85kh0qMFWkCVU3J7CTSwdfJk8Vddctzp36Qbmjh2NCxqVgfxLoveNQthT3RVKNSoWKgBRuxOg98JT8EVlRGFTXzNy9BHcKPFwxpnUMCGJiFHDvQrmkLFlbWNVk0+LrTGOK0XdKdRCVpghWUHT1tJwdQLZUUZupjNdCcDVznMQtwOQiGHLBrjTvFHMaNZLrO16G4kuXEU2uWZl17ScG5vYtYesPXAOBqjVntm6nTrM6mbMDHHMaFL8Z2McRUeIlWmLK2l+spQfI3Mk/Ew7/+ooeGPW8TpvkOuhG8ccqhTxK0M4ukalPxiLMvLtFUc6Zd42lQ1NDop3HWL108GpoPIdRblCOMMUlf5I0MJWaqAHqkEcgotG7kDUWImGrNe97dgZqYVqT07KFQiH6v+Ff6i/o0tQFDTrLnpNuvMHqOhiWKwpoWdWz0W9l7b9j0MODmNrgW35w9KoERkdQ9J/aRuf7GW43lGSlWGYxF9eUqRfnpNPEcPVUFSi7NRbYndexi32dANryVKinETy7853hudlJ900ERF2QXku4tqbR9xdPsz/s9Q7rb1l0pPTHtAr0HKGevTHO/pANiGBuosO8VyFUUHpeHntWUFTzjNQYWkPwA9ALzMp1iGs58p2PSGbUW5xuHYcZ9dFa7Cq3lFlG2kHa0Ja0qwi60NzvLIsOckAdJwHWW23lKJLn9EjTeVeoF1J25QNeoWJQXB+sg3sM+rjeUqIbZzOzG77chIB6zt5IWUSXBtLA9pReh269JYXBsYAWNhBsITMCNZUjpEMC0rCMJQwEVIB5QdUWS4hDIIuCLaRNJghZb5ram8J5thtIqWRyBKsx67zD0bC+ICQDpIzEPbQ8rdYEtLrcm4F/SBJIBPs+6S+YAG+o2hKdByc+0MtFb5tWM0isGiQEF6iXsbcyIRaOgLG+nKFC6XT4TlTO4ANh+IRt0OguHphVzAb7X6QstIInJJ27NlgrOtJnSBlbTjJMiAypE4rLzrSkhNgiko9JWGqiHtII0hYUaIwFJKNKliMQiW1JHM95UV+HYVXNSo9Rhoqsp1937zCxGIq0qSGm+UsNTYX+MUao+ZRf2t+81ULIfKx/FV2q1WqZggY+yDZfSETi2M8I0kqFFta0ynqOaIF9m6SaVR73v8pooJrJk5ux2jWxqV1eniKgZTcEMd5q/asZUAZzTpKupZj/PnMilVcC4I36DoY1Xqv8AdajQEjyjfSTLdIqMnR2NZXrMyHNpbXT6wOEoVaq1mpoStIZ3NvZGg195gGqM+IZmIJv0HSdQxVenhK6JVKrUZQ4HPeVFUS2FfCsxzKQL9Y3QRaNMBdzuesTWtUCgBvkIWlWck3INuwmiSFY2URiGdRcnQ3lsay4OilQ0xUJNgNrRBcRVbFC7XsRbQdJbGVqlXBo1Rsxz8xIk/wAsGkUnFt7HsC7uC7e2/wAB2i2PpqvEGI1JUXgaGJrKpIe3uEvjqz+Kmv4egkr97NHJfGkOYBTsW0J2ECxtjqmS1s5t0gsJXqZ1XNpqbWEA9eocW5za5zyEKyxOX4o3FANJgxvcETHDOuhupGh6w+HxNY1CS9yCQNBEK1ap49U5vxnkIQVNj5pJpNGxTdRhzTGpcbDn6zPCFGKMdVNp2GrVBazb9hA16rnENrv2jjhkcjtJj1KqdlFz8hBV08OqDvmG/eAp1XB0PyE7EVqhCgnn0EfoN3EOj6+X4xxUDIQ2txMrxXA3+QjC4iqKQs+5A2EU0VxyXpVlanUNPe0JTIVwWAbsdoHE1XFUWI26CC8ap+b5CUsozf4yN+nlqp5AA3YbwqBiuo2+U82mIrGqqeIcp3A0molapSChGsCNdBFH8XRc2prtRsUqho+zZlPtKdjA4yiq0TiKALUx7S80/tEFxVbN7f8A9RCUsZiErKVqWJNj5RHJJ5IjOsC74kt7AIgDmJu07Hu1PGVFSyi+wAttFjWqfm+QgqE2HIlTAiq5O/yEq1V77/ISiQx0l6dTKAr6ryMTaq9/a+UgVXva+h7RoRp30uLEdZBt0mYK1RSSrEekuuKr29v5COwNDU7CUeoE0Hmb6RBsTWbQubeklarhbg87bQsQzmPM3br0nCL+K9t/lO8V+vyhYhqSNIr41T83yEk1X6/IQsBn6SQeR2+kWWq+1/kJHiv1+QhYDRBE4EX33i61qlj5vkJQ1Xvv8hFYxpoMwRqvbf5QZqv1+ULAKTIzWG9oBqj33+Ur4j33+UGxrZau122sYM3tzg2Yljfp0kh2vvM+o9hqCB3Gfb6x8U1XWmo9JlB2tvzjlGtU083yjSoaGxr5lPqJ1xfQ5T0MWqVXtmB162lFquysWN7DpGFjbPzIt3B0jFAHJmJuT9JleI5YXN9ekeFep+b5CRyaoqDscnRPx6n5vkJ3j1PzfITBxLsbMiK+PU/N8hI8ep+b5CLqVY1IAi3jVPzfISPHqfm+Qi6j7IctOivj1PzfISpr1bjzfIRpNCsctIIiwr1Le18hIavUt7XyEVMOx//Z", "Hollywood": "data:image/jpeg;base64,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", "Eichenwalde": "data:image/jpeg;base64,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", "Midtown": "data:image/jpeg;base64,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", "Blizzard World": "data:image/jpeg;base64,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", "Ilios": "data:image/jpeg;base64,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", "Lijiang Tower": "data:image/jpeg;base64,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", "Oasis": "data:image/jpeg;base64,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", "Colosseo": "data:image/jpeg;base64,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", "New Queen Street": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA0JCgsKCA0LCgsODg0PEyAVExISEyccHhcgLikxMC4pLSwzOko+MzZGNywtQFdBRkxOUlNSMj5aYVpQYEpRUk//2wBDAQ4ODhMREyYVFSZPNS01T09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0//wAARCAE7AjADASIAAhEBAxEB/8QAGwAAAgMBAQEAAAAAAAAAAAAAAwQBAgUGAAf/xABIEAACAQMCAwUECAQEBAUDBQABAgMABBESITFBUQUTImFxMoGRoRQjQlJyscHRBjNi8BUkguE0Q1OSY4OisvElc8JEVJPD4v/EABkBAAMBAQEAAAAAAAAAAAAAAAABAgMEBf/EACQRAAICAgICAwEBAQEAAAAAAAABAhEhMQMSQVEEEyJhMkJx/9oADAMBAAIRAxEAPwCQoN8QRt3dVliNs5kjGYz7Q6VZGzfsOiU3jIr0KOW6FMB1DKfQ/pT1lc58DDekHjNuxZRmI+0OlGixrDA7MMA1Pk0u0bTtiPOR7qoG64Iqtu2uHZckVOF5gqa0TpGTWSwCZ2ypoh4KSRjff3GhhTyIIqJ892Aq75zReAq8CFwSQFA47ChYxxFMdxI0mpjgAYqxijQZYZ99QkaWJkVaLUrBkO4OfSiSNEfZWhjSTscHoaKA6SGUTQrIPtDPoedEHEVl9kTe3Ax4+Jf1rUHtCgyapnrj2DS0jeEUxcewaUY7UIuCwxNvaPrVR/MHrVmO59aj/mD1FWAVuJ3IqMbcVPyrzYB329DUDhx28xWhkg9sD3/DkedOUnbfz+XA8KcqJbAivVNRUiPVFTUUAeqKmopgRXqq8ioSDnIGaoJw2kxqSCM5otFdWwleqglBJBBBBxwqWkRfadR6mnZLTRNeqhliAyZF+NR38X3jjyUmi0FMvUVQXER+3j1FEB5inYU0RUVNepiIqGliihk1uokYAIOfmams/tMArnbJGPcN6mbwXBWwljMjmSMOGKnVxpvFYfZkoivADgCUaT5HlW5VJ2KapkV6vV6qJPVFTUUAeoRx9IXhupotE+jpHIst2xQAZWMe046+Q8zUTkorJUItsFS8QELt3pCGQ+BT7Te7l76u9yzMe4P+sjZfJR+ppKZdNxAckktkk8Sc1m+S2qNY8dLI4bmMe0GB9KkXEJ+38RSb+1VDVd2T0RoiWHAJmRQdhk7n0FUeRnI7rVEoz4s+I/tSaxyzGKOCNpJC+Qqjy+VbcdrHbMon0yzEjwDdV9eprOc28FxglkDY9mSzrmNVjj+8w4+lacFvb2QzkSTc3I4enSpkuzkqOJ2GONZlzexwZaaUH+kN+Z/bNY03suzRluS2QgyeO1Zt12lDAhLurH1wvx4n3VkT9p3F4/cWUbSE/ZVdh54/U0a27BeQ992nMWPHQrbD1b9quqE2KTdoXnaM3c2UTyEcwuyj04D301Z/w8C3e9pSmVuJjRth6t+1a0RjijENlCoTlgaU/c0QQFxmdtX9PAD3fvmnRDmUQwRRrHbQqVX2Qo0oPfz91Q0TOw75tQyCFAwo9375o4AA2qp9qqUUZuTBNttywaGPZb0/WjOCW26GhYAVsnO3AetaozK4yh9RVSMJ/q/SpLeBsdRQyfqz+IflVCJBwoPR1pct/N2G7D86MP5Z/EPyNLD2X/EPzpMuB6V9OF6Ve8uA0ZHpSt02J2HQ0vPIWc1C2bCqERX5yTgDBzyrUhAZsGqz2qySLMgxKox+IdDQIWMRyoJXO6819P2p0TIdltyrcMg0o9ubZiV/lnBA6GtKOUSxrggjkaD2mmm3jI4F8fKobyOBW0fGRTXeHrSFiwadA3BsA1p3NukUgiVtUhPsry9elHai6B951wPWvd5njyoMzBpe5Q7KpyepqLd+80hjxGB69KFIKClYW9qME+pqphhP2SPRjV5IZQuY11knAFS0E6Ll4wfwtmi0FA+5h6H41LW8LLg6s9ciqgyGTR3TbDJwc4qxJTOpX24+GnaFTKpBJBKJI3DlDkDgT5Vpx3cMjKEY5YjAIpWWCWBY2lXSJPZOePOpjHeMEBCN+H50sPImvYe4nLsVhGQvE0sdXNR/3U9JGsUBRBgD50mxzihDjpgC+D/LWoDvqAOCT7qhvaPrXh/MHrV0JhCrLzA9KqRgZGonNWYjJ3BqNsbA/GrpGdsLak9+AehFPUlahfpOcb4PGnaiWxM9UVNepCIr1er1AEVDMFUsxwFGTUjcClO0JQsIT7259B/YoY0rdA43d01M27Ekjp5UIkDi/wAWoMK6xkkZJOapo2B2pI2Y1qQxnLKQPOqd5CvMe5aog/y8g/qFUIXPGmhMZMsY0nJ3G21Va5QjHi32oUn8qL8NBzw88UUMI0kakgtgjyrXHActq5+f+a/rXQVSM5kV6pqKogqxwM1l3z+M8CFU7GtGVgNulZN0QRKRzwPnWUncjaCpCTc8HBHA10FpMLi2SXmRhvI865/nT/Y82iZ7duD+JfUf7flVrDFNWjWr1TXqsxIqKmvUwIaR4MOpCsfZOMsPMDh7zsPOlHzIxZ98nJyck+ZJ3JrzHdmY753JNWCErrc92nUjc+g/U/OuSUrds6oRpUiud8ChzIO9iaR1Qg+FeZqTIC+mI6QeBO5PpzJ/vApqLs0GRGu8xZOfFvIfPHBffk1Hb0adUtiSr3rhFDs54BBkn3Vq23YROHvJe7X/AKa41e88BTYlhs4ylpGsY5tzPqeNAMzRkyXEhXI2B9r4cvfTuTIdeBlpYLSPuLKMID0G7H150jJPFaZkuXw33QfF7+lJS9qtNKY7GJ3zszJx/wC79qBB2RNcyg3c2M8VTcj300qFZFx2vcXT9xZRMdX2VGSfXr79qJbdhPKe+7SmPXQjcPVuXurUgENtGY7KFQvNuAPqeLV5l1eKUlzjIB4D3VSTeiHNImEQwRiKyhQJ1Awvx4mvFdW8rd4R1GFHoK9nOKjOxq1BIycmwyHxe6rE0FD419KJnjQ0InlUHjVWcADNUaXxADyp0BEh8ePI0H7Len60RVZ3JAON9+VWWJQpLtnbgKdiF9yjAdRVhC3dnX4RkeZ+FHU8QgwOiiirDJJlUQ7cSdsetDlWwUW9CgjUIRpJGftHjtQhgRsQAPFjYY2pllcIfCd+Hn6Ump+q35sKLTKgmhK7YG4cADZscKVdV1cKNck99If6jQGbekjUHZdpcI7k+Qfp61pSIJPEuNeMg8mrmZPCSrKyyKcMGGCPdTVj2g9uQj5aP7vTzFTGZUomtGzxOSg3z4k6+nn+dHnnWdLZV3zOoxVFaO5jEkTAnr+9KXI0tEcYk70c8A1TV5RCVFowYbnu2yGRypraCmKAyA4ZxnWawrlsXrsAVyQ2DxBrorOXVZphC2Ns8qzqzQQgjUIXVlYtt4c8BQ+7aO6MTgospypbbBrRkfLbDSfXFCfWwKOBIp+8f1quorHoL5Yl7q9VjIo/mKMhx1owvOz39pgPxJWaY2lALMFYezvnH70pN9RGJZFYITpOBnSeh/Q1PRDtm8H7N5PEM+oqTFbSoVhdCSMbPXNC6gP2yPVTV/pkCj+Zn0Bo6r2GfRq/xFKfploqHwwgOcf1HAoMaqk6yKSMN4gxzt61npOJTcGZG090rAE7+Fh+9O9ozRWVyIgWfMYf3nlUxfX8jkrVmjcEGIkEEHgRSB4Utb3hZ1jBwr7Ecs0y/sitESk4poXPE+tQP5g9a8eJrw/mD1q0SwjY6/EVXZR4sEGrNt1qA2OH5VTM0HtMfSBgDOk09SFqT3+wySDx2p3UcgFDvUN5BomvV5jhSaqCxXIwTnntSsVE16qmTL6IlMj8wOA9TyrF7Uu3fMIYaQckLwNLsVGLZtL7IrP7VI1xDG5Byf0r3Z16Xh+s3VeLcx6+VR2v7UJB2wf0p3Y0qkLwqTGCDxJqAhwNxv5V6FyIwPM1AkI08NqEWwqr9W6k8WXehhAW51cOTE77ZDLVBKATkjemhMiY/Vw/hoQPD1q838uL8NCU+JfUUIZSf+c/rWi11ceJlPoNNZ1x/OfG29MejfOmJ15Ho7ptQEo2PMDFMd5HgnWpA6GszJ5MfjTVjAZZSXPhQZO1JypE9U2elJ0ZPE8qz5g/cO2wBcDFbM8YyTtk8B0pCSPC6G3Gc1MUW8Gdnk6jHWqkNHIssJyVOaeazjMevXpB2wN96qLO3x7UmeuRWgjUjkWWNZF4MMirUpbusEejUzjORnG1HW6ReCjPU74p9sGfV2EI8WAc1UyIhwSC3JRufgKG0wdiS2/mKKHgA2lO/EAaR8qVug6iOrTJkZdwcgDgv9/3ioiWW+nxG6SFd3Zs6E8z1/WlbiK6csioe7zsFIw3mab7NMtrqR42AlXBbIwuDnJ8q5nB7Z1KS8GvCIrRD9GXXJjDSsBqP7DyFCbJ+skYKD9pufoOdCNyqbRAsfvMPyH71TUXfU5LMeZppVohss075xax7/8AUkP5dPd8aEbRZDm5cynjp4L8OfvoyjmatTJslVCqFVQo6AYFEI0x6RnVJxPRef8AfnVYxqffZRuT5VIbWWf72MDoKaVsmTwWJ2wAAOGKkjwHyFVZhjbka8WJz5itDIgYGKhn2OkYqM+z615EZ9WkE1QiVbDKfL9a8HZiwA38vWiRwrhWck4224cavErOxWNc+QFS2iqBrAxXxHTv6miCJQQdI25nejsggVTLhstjSrDb9/dSXaHaSLmGFkAzgZX5586xfLmkdEPjuSt4G/o0rb8ByLGvfQnIx3iZO3Cs2xuO0njMcNo0jKdmB8JHLcnFbkFtKbcC5YCRhlwpyAeWPSpfK0U+CKeRXRbWjqDIzSYyGCkhSOuKyO3b0pD9XOshk2ZDgE755Vqz9mW2S8neSvjGXbjvngNqyp+zIJXDMZMrw8XCpScss2hLjhoyT21O8ZByXzgvnkKbi7QikgBllGpSCSF47cutDm7AjZy0dwyk8V0DHwFKt2BcRkmG5U4ORlCDWqTWiZShIlrlJ8yIdmORQ5GGoYNawMbW6xyWdvJKoAywxv6jFI3HZrJ44nYgcVcbj3itV/TnlXgwY7wOqxXqs6qMLIvtp6H7Q8j7jUzQtGiyBlkhY4WVPZJ6HofI0EoCKm2eW3LNE2x2ZWGVcdCOdc9NaNrvYza3clu+pGweY5H1rct7iG9jAIAfmp5eYrBEcdyf8spSXiYGOc/gPP0O/rUotxCqylHRT7LHb4VcJkyibV9DISsigvpBDYG+KJE0jWYeJyCm5A5ihWPaSyYSY4fgG5Gta0t1kkYJhWxnyPrV42iP4xa3uJZCCZ+P9VEluHj4kNw+yP0oskFhGQsvZ8ZJHHURn51Kw9l8rN0P9ErfvU/of5LL9JWNXESzKfsrxHuNFW5t5A0NwunOzK4r0Qt0GIp7xB0Lhx8xUyW9rOctcyBuZ0Ci35QY8GNf2Zs5QUYvA/sOPyPnSxVdiGzWzN2ZKI2W2vIZkbjG+Uz+lZDo8MrxzKyMvIipNEyyToElJD/y2iIxnduGPeBRr3XMRNghgRGwPLCrt8c0grMGJVtOTpJGxx602ulLfScDE4IGc5BXB+YFJ+w/hoQdlyW47ydlDAg6VOeFEY7CtG8/lNWdJsorSKMlK07AHifWoH8xfWpPE1MSNJcKiDJO/kBzJ8qvQgjeQPuNQCT1osltKN0VXH9JwfgaDhgcMpU9G2p2noihi0z34yNsGnSMjHWkIGEUodzhcEbbkny60wTNL1hT4uf2qXsTRMjrGVQO5fki7k1KxyTbzNoX7iHc+p/apjjWJcIuM8ep9TRAwVSzHAAyaTQWL9pXKWVnojAUsMADbArEtbRrlWllyEI28z1poRt2rfNLJ/w8Zx+I9PStJlAQhRsBRFZKb6owbOV+zu0Asns8PJlrYvrDvYxJbElQNQToOeP2pS8tluIscGG6t0NNdi3TPA0Em0sJ4eVE4uLKjLsjNQEDB2351Q8a27uzSfLx4WT5N/fWsR43ikKuCCDwNOLsGET/AIaX8QoLY60ZP+Fl/EKFo1HiBVITLy/yofw0Ae2vqKPOcRQ/hoI9pTjmKQys5+uf1poshjVQPEOJ60pckd9IMb545pgAdeVMTCIhchVBYngBvW7ZRRQQJA8v1jDWwjGTn1rnprn6OQIgM8T+nrwNLSX08j6mlbPkcflWU8lRR1jm3QnFqTjiZHP5ULv4RnMEKgAnwx5/OuespzHKjNnDHxHPAcPzNNXxuoxMoKmNsIu2+W2H60lEP/SthP30jwy4xONQA884/v0oRsbvcQd7IF2OnOQaEow8jx8Ubw4O+BsMfCnk7bKoVDrCxOW2PGqT8BXkUWC8Ct3pkjK/eXjQRNOBufivGtIdsvwN5G3kwBpi2ka9RpHWMwJuWQbsegqu1IVC8URjttc+O9KFsDbSP7/WkmmeNdl1bZ442raurVzauMZmkHiC8BtgAeQ4fGkp7MpxGGXh61MWymhFL0sdPcsT0DZpqKTVEDpK6tyDxqbWGIP4xoBHhcLnHkf3qNepieGeVVJkpBF40ZaApoit0qAaDg17VQ81eLd8n2V3NMkJOxitwmN3Pi9OlWhfILNvvigzapVB4ZbO9HihC7M2rO+2wFNITZAyWYAE78qIIzvqONvfTMcAKlywVPLff3UtHNE7yAyqAnPy64qfsWhrim1aR4Kq4wPjvTEMY0M7vkdEOd6iIRvB3kEZmOcAjcjzxwqz9lzXS/Wyd2Scnmazny+EbcfAquYrFfW6zNFJso8S6ts07YXiXjlbcfVrxKrsPKiwdj2cSrriMxXgZfF8qbZ44UGplRRyJAArNybLl18IRFhNLMzTOqryC7sR58qPH2daRyd53IeT7z7/AO1K3vb9jaj29bHhjasa7/izYiI6R/SuT8TQoSY3yNnWM6ouWIVR12ApC47YtIcgOZCOScPjXGTdrXFx43yq/ekb99qE04kXdi3nyq1xozs6K67alI1CJEU8C2TmkP8AFsk5eE/KlWNzd2oKCIRx7Djk4rPe0uBnYH31qqQqNk9rR8wh9GNWXtWFmChSSdgAc5rn3jmQEmMkDjg5rQsIdEYldSHbOMjgKG0gqzTkmikG4ZW64qsd1o8LHK9KC6lwWX2h86XLHFXF2iWqZzqsGGxqyfapbGOGxo9uSyMTx/8Amsqo0Qwv1U0Mv3XQ/Aim+1p9Oi2HFGJb3EgUsyh49LDkKs6i7mbvRpmGC0i/b25jrtxFQnTsuURdWOc53rZ7K7Xa2YJNlo+o9pfTr6VjNA8XEgjkw4f7V4MRsdqtMho72QR31r3sJVidwRzNZqsOhrE7O7SmsZNUTZU+0p4NT164umN7ZSuit/OjB3jbr6Hr1qlKiWjRWQZxg0QSDzrAWS44i4bbrvVhPdZ/nfFRT7IXVm/3q+fwr06JcwmN8ED2TzQ9R/e9Ygu7wfbQ+q1CX8r3Bk2jlwAQODAUm0CiyHiaJ3jkGGV+XMdRVIx4FPTOnypm6lFxGjgYYNgjpS6DESt6ik0aJ3s6dZWn7Milc5Z0BPmaVkPhFWimEXZ0EDKdaoNQ4YoRbOBvx2wDVoyjplQrO4RFLMxwAOdadvAsSEAhifab73kPIfOqW8cVtkynLnZ8bkf0j9T7qu99GozGrBhw1LUOVj6hJHSNC0jAL1NBbvJ1wqaI/vSDJPovKlEvLqW4VnjVlXIBkHsnqKfeZFXIJY8fZNF+xOFOkyscSRboMtzYnJNWpE3149wB3QZAcnI0j1p0MmATKg6jf9qqMvZM4NE0peM8xFrEdOd5GH2R+9EubqO3xqyQ2wYDbPIUkZyBhCwycsdO5PryptijB7HVaK2iWMFURRgCgSXLHaJTv9o0t3yKD9U+o/aJyap9KXmrfCnYdQyzEHEgweteOY50uot2X2gPtL0oJuI2GCG94rxkRQDC5zzU8KblapiUPKNlXDAFTlWGQfI0K5gW4QhhhgNiPmKTtrkd3ocBBnY54eVOCYackjqDnnUaLozobcuXttQDsQRk8QOnWlriN7WUpID5HqKfuIWkUyIAVG40ncVUyrcxfR77b7k/Q+fSmmDTQjOfq4fNaGOI9RRO0EeHukcEFAQTjal0b6xR5iqvAz11tcSetMYPXPCgXf8AxMvrRw3p8KYmW7hZRh6UjQJqBHOnU8TquwyQM4oNwoWVmUeEnY1lyFQsGVy4TA3bHHHsj92+VMdp3qB4AgDNEQxGcZ22+BpTvVVpJJVI0jTGq76jnO/ShXeHSFtJGVOx48aTdaGl7DmeKMJEgaR29ortg58+NUuVX6RJsPaNGi8Ha7lU1HGMZ6jGaBcMi3Ld4XKat8cTUlHrSxa8nWNR4SePWu4hs4rW1jiH2MEDgM9a5mwvYoV7wP3C/dUZI8s1oy3TmEMLG5fVuC4G/ngnND9EmhK8XORR6Nik5ZIFz9bHnrqFYUkdy7bwzAb4Gk4FMLdywRaTBto0knIqrSCrG7qZPoxCMjFjp8Bz60CC0lmjDjSAeGTxpqxgENmgKgPJ9Y3v5fDFMqAqgKMAbAChuwMgK/3Gx1wauQ8TYkUqTwzWsM8Bn0FS9urhVuQyRsdjjn+lJyoai5YRnwRtMTg4UcSaNGgOIlYZY8ScbUWRoYpO6jjbuiMKIzqOfzpyOxdyMQiJCASXOW9Kj7Cvqp5EbyBLcqGkOW2JK7A+tGg0MzCNu8ZOKqMmnoeyoAT3ryTZ+yzeHHpTDzWNgmlpIYVHBFwPkKn7JaG48eKQh/h1zMuz9xq4jnj0FMR9i2oIaYGdxzk/YUtcfxDEmRbQM5+8/hH71h9p9t9rtkAGOM7AxcPjxqVCTKfI2dfJNaWMQEkkUKKNhsMDyFZF5/FljBlbdWmb4CuKeSWZi0spYnjg5qmkcl+J/arXEvJFm3d/xV2hO2mErEOiDesyW/vJHzJPhuh3Pw3NCC7YOfQHA+ArwIXKrpX+kc/hWiVaJbBuWkcs5d2PNjp/c1ZEOeIX8AwficmmYoGO3cO2eBbwj96K1vIMAlEAPBBv8TVdWyXNC6RxltSQ+IcXY5PxNWyrNs2s/wBO+Kb+hQqBrBc/1nPy4URVVVwoGD0q1x+SHMmyuFhtxG0TOTqyQQOJobXCqMvHJ7sGjQgbbda83MUdEPuybIwXUTPC4bBweo9aEw+jvpbPdsdvI0CZns7kXMAyMfWIPtDr61oZivLcOh1I4rNqmWnYJWxz94qk8YIMi/6h+tBy0EvcSHY+wx5+VMK2Bw8iDUp9WU1aOU0+Vetv5bep/WmG0lelL2/sPvzP61bFHY8udI6YFet9rl/Qfka8BkA55VWHa6f0H5GsToYKOSSLOnxLzU1cqkyHufC3HQ3L0qh4CphUNNHkZ8VaOPlGCl4ZEZAPjbRvjOM4NHjea1lV0bQ2MqynII8jzFDcaiSxyTzqAzRDSAGjO7IeBPXyPmKWdjNOJ47vHdARzc4hsr/h6H+n4dKpkb74zx8qRUKwLQkkDcqfaX9x5itKyZp4iZSCc4BPE1UUpOiW6IU8N6HcQMMOFKnl50/Haord4oB6jGwozoHTQ/2twRTcKEpGVDIsgw43HH96uFIVVGSB8qHcQNHISNnX51aKUMm/Ll0pJlHW3EKQ2zJEmOGep99KidIQGwxlzgMdgg5nJ5/lTF+sL2fcXU5XWue8C9Oe3CuV7pNi0gPvzT2qM4o1pZhdyMF/kKcAg+1jkPL86ctvokqYmiiEi8c7BvMVz65ibVDLpPMEZB91RJKXcFgCce4UmlVF5s6Yw2I4Rw+5v96jubP/AKUf/d/vXMF1+4tV7wf9MVPV+yrR1DxWEaF5FjVF4ksf3rIuJopHDRRGGIcBk639d9h5Vn6t/YUEVbWw4jNNRoQV0LgtJ7OebZwKIVCpr7xwM4470qp1PinbYNHLwjKCQ5B3251SaE0A1jJzI+PxV7U2fbkB/EP2rSmtbefhJEnnuMfKlT2VLnEdzbun4iCPTai0JC5dxwkfPTANSJpM47xT6rV/8OuMkEqF56Dkmj29naKh+kBweWoEZpWh0LNJMVPdqjNjkN6m1lZ2SMJEhc4BdjjPLJ86q7RxTnuI20nIXY/Oh6tezIcttjrmndIVWaM8F1bsD3SxuDuUcH/4olvcR5QPatIzDGCpOv3A70vb9rvDH3U0STEeHU7b46evnR07ZiXUY7QI5GNSuNhU2U8hrq+Vh3Z1oq4BgdDpx0xil5obFo++txiVBkojAA9cA7ilhdL3hbQ2Cc775PU0vNcd7N4iqKQQoY8M889aa2D1ku8kUzM5Eni3OMU9HaSPEH7yBQRkapAD8KyyrIu+PIggg01Kzq5VHYjguDsauT9EJWMlEQozSAIRknPClXbMSkjiBT8McD2lxJr8ca5Vc4yemOdZ8+M426monscHYGQZtCT/ANQflXu0AUMIbjoGcHzq7sHs8CMKFkAznJY8yf72ot3Z3FzcIkKatEY1MThU9TyqSi0WB2w547dPKjDshppS91OsQc5CRrrcj04D30QLbwSyz6zPM4wCuyRj1O7H5UpN2kqqUVyw4aI9h7zzpWBqEdn2Cr3EbPMv23IZh/8Aip+dLy3rJKwKZ9W3rHkuLiUaVxGnRf3obGXV/Nf4044E1Zur2qV2Mcg9Hqw7cdcKpmXJHE5rL7Ogaa5QzmRoQckD7XlXRx9kxztlLNRFqEiFsoM9COJHlRKaRS43Vl1XMKzyuFVsEdWzTDiCMKI1EkmfZY5z8KYXs8YImmdkI3QbL50OTtLsns1dAkj1AezH4j8ay7Nl1CP9B91eTzLLCrQgDT9btt1AG9NpYqxLTu0pIwRjArDuP4vhXIhtnJ5FjxrKl/ia+uGAchI87hNtqFBsT5H4O0MllYpgGKIdF4ms667dRTptY9Z5s5wB7qwe8LgMCSDvkUGS4hiH1sqjyzvVrjSIts0rjtK7nyHnYKfsp4R+9J6sEkDc8+dJHtBT/Ihkk88YHxpd7y6fYFIxn7IyfjVpUI0XO2TSnaF4pt0gjcFzscH++VAliSSRsSyyKDjxt+1eEKIVCqB6bZp0BWJQFAVWOOHIfOjW9tJcMVDKmNztmpcnUSOBOaLbT91I5yBtiqSRLbrBMdgmSXOpQ2nxHj7hR1CxqwjRVw2Nhigw3B74xM2RqByaMWGl8ADxcSa0SRlJu8h1Kuyrnbn8KFJgysMbCgpMIlLsQfF+lWSVZtT74J2qiaCsOGSNwKq2F078+lK21zm+jVgNKtvmrdoXpllUpjC7bVN4ovrkYiYal9TVpBhiNqQDnwb/AN5otySJG9T+dOhBJ/aI8jSdvO3Z8+Tn6NIfEPunqKZc5dvf+VAYa4ip3B2wfShxtUNOmaN1ClzDsdiMqw5edZn076OxiuUk1LsWVSQR61Fne/QG7i5Y9yd0c76fI06xilyQysD0YGsarZsn6MMxELilLf2ZPU/rWvAYZ0wrrq+6djWRGMNOOjEfnRLRMHbHxsAASRjmKHCf824xjw/oaK8ZUgOTnGQynIIoMeReuM5wo39xrJo6W7RGPq89Km3OJ0/FRI4wzaAdiKDFtOv4q18GCKF2RmI4ZO1F1DYHmM1EqjQxxvg1UqXwegFFCsIoAww2KnIIOMUZT4gSMjOSBtmhQjwHIDYzsa07exSaESd3GMrqwMihA5JF5g8McaKSGVOR3JJ3/ar9pyCGK1CbTMNbMOJ9aTuXe2ICFhzB4il3uGnIaWQlwAPEc7eR/SoyUqZpRypeIFbCzDh50ncQvDJqAwfkRVFVu571fZU4zzBpkXAubcpJgSqMqfvVSdho0I9U3YEUrkkwSsqg/d2291IY0KxUkcalWBgVdXTAxUjcEUNUJG2lp3QIjggdSAQz8R5cN6RvmcXQhKxKcZ8IPStLs64Nxbtq9tAFPn50l2lIguCm2vHDG/CqRir7ZMeVcMd87VTkSKtLs58wKoG2NBqi2dzVMnfercSaoedIoJGWBZl4gbetHRU0J9WCNIAIPGvQxB4lDZAI5cc9aL3DQM0LZyhwc9aWbHaoGyIVIEZHoaJiIe1pc44A+H3n9qllbQWwdIIUtjYE8qpFGToRI2aR/CqruSaTEixbfxgEDgU2K+Q6jyqCcYYSyaTwKk/2KteIsRVhBPEr+Ed4o3IODwoagLIwHE499JDZOtzsLiTfbBGavbwvcu4aXUUUbsOYPCqbjejWaaINtyWyabDwANqzR47oE8jnHOgtbaVyWKnfANagfHDahq+LlnwM4FBNiX0KbGpHSRR0NVdBH4ZYSD51osImfJjGcctqFdaNKaCSSTnJyeFMexKNEw3djAPlTUQ7y4gR2CKXALY4ChwndhpY8eAzRXOJ0ZDwYEE78qp6JW2bP0WAPGI5xg8cuDisi4icvMV0hA5XW5GDvy/2zTolkFlcTGQFowNKqikn3ViT3M8shB2IOCxOT8azYQHo5YLaAd4qSMralaUYVT5L9o+vwpaftKSZtlMhJzl9hnriot+zLm5bUsMrnqR+ppieyWxkCXFxbxSkBtBOpgucasAb+nWlguhRYJ7pgJ5SMjIQKWJHUIu+PM0VIuzwrKJ5S67HMenT6g0vLe2rNpXtWaOI7hIIG382Ykaj5n3YoTSRuRI1wzhc4kK+Jhj2SP1q0k9ktvwbFlZi/wBSWzI0iHOgtpJXhqHlWpF/DESsZb+5AHEpH4QPVjXJdn9sGyvo5YdRZZAFXA8WdsAdK17+8NyUDSO5x4tR4n0qJxp4GpNrJvrf9jdmDRZqrMNvqxqP/caz77+KLoKfolsi5+051Ee7hWfDYXk6hkgYJ95/CvxNVm7IvyTiJWU7ZSQNtSUUNsTue1b+8P8AmLiRx93OB8BS3j55pma0uYHKzQyQDkWX2vQ1UQqfay3rVqiQAUdfhvRBE2kNowDwLUwFCgAACokOGweApgVELSKFaZ9I4KpwKMttBFGzJGpYKDnic0DvMcNq93hCkZ48hToljNww7lCvDBNIk78ftUdnzbIOmaXDaWJO29VQo4DxMAHGMk5r0rYdTypYFs759qvath1zRRV5DSN4FO+5q6ECd87jagaWKKuDsTRVDKxY4HrTSJbIwWun0g+VWBOFznc15QRMZMnPHYUxDB30ZaNS4B3J600xMXlDKjagRttn1qYZGEQVQT6CnLSESBS+DuQBx2AptFjinYHcAAj4U7EzHSCUSatJGc4J2r0VszFtbo2N8KSa0hagwq2rBO2KFFF9GaQMdRIpAASJSqZZthvgDrTd1Aokbx8zypVMEKOZT9avc3HjyfOnYUEMWWOD15UMQHSRkHccqsJvGR615JcqaLHQJ7Z2Knw4wKB9BU68InA093uCB5VUy+16UmylEyTDHIEB4k4z7qz4APrVLADUdz6GiCeRdJZTgHiNxQLdsrKd92P5GoloONNPJpeLA1EDA40GMn6Y+Tk6f0NF33GyHods0GPIu3B28P6GsWdLLxHDDBxXpAq3AK8Mg0NCcZo2NRxjhvWj0YxVsu0TG3duWDQockDHQflTiXUQtJYn2OkgbeVC7KRXbDdB+VWZXV2Di+36mug7HAaBQfuMPnWCQI7m4UbhXP6Vt9jOFhZvuo5qRy0hLtNClyynzI9CaTfOgRLpCk6uG+cdaa7QmM8yueOgKfdSp9oVJS0USVliMLkhC2rbr+tXRS7hUwWPDB41VlBxkVa2UrNqD6cZGcdRRRSZpdn2BvYGc3UcGl9IDHc45imbu0jt5QqShw2+pWzv6VmoWRQqzDSOGVrzSPsO9XHkuKtf0VM2uzJo7YTCUnxlcEDPClu0mjkumnVzuMAY8qQ1dZXb3YqjEsfbpYF1zZZ2GMYGeuN6GFU8fCflUjC8Me814sOooKolUUZaR8DPIZoqvbruNz1IzS4xqyCQfKpyMk4H/aKdiobF0AwZFZiu4B2q0bvKmrvUJ595gHNJaidgPgMVYow21of9VJ2wwh5A4zq7k78sfvVrcsl1FIyKFV8nBpFY2+8vxFW7pz9pPjScWx2h7tBmuI4lSPdXYnB6sTVI9asHEbK6nIbOCD1pTuX6r8a8IG++PnSUGgbQQ6wP+EPuc1ME4PgClSNyOOPfQu4kxvIB7zQ5CdR1jxdQePnToMMeMwBxQjMFkOoYzjbmKWWXGwBA9cn41YtGwxnB64oBId1DkaDMfETnhS6SFDg7jqKs0gAwwYeeNqKDQSO6jgOGVmbBzjHOi683MTdXBpM9wTqLHJ8quJVLxgMchhyqmJHREAg+Mc+KLQbC2isovpVyIlkfLK0pxoXlt1NDfvY4nk745UagCo3rnLkTSTuZS7sTkFiTnPrUtWKLOnuu3rOFvHLJdP8AcjOEHv51zvbHaB7Su0uBEsRjTu1C77ZzvS4gfG+AKusIRgdR1A7GlRRmyKtsC0m+rIQEZ99HhS6upIorS3eeTouScEY+HPNbNh/DLdoTC5vJ1+hKuFMLHVKcnPEbDz+FdJb2tv2dbGGxgSBPtaeLepO5odVgLMns7+G4LfRcdszJJOCCsMGyqfMjdjWx30duuLaCOAf0qNX+1KSyBXeQuAAmOPUjek5b2NdgdfpTUb2TY1P2lHG2q4fB5Fm1Ggz9rw92O7OonyxisHtYPMBMCBp2YdByNLOFhgjliDDcHDHjXZD48JRTTyYy5GnRv3l6ZLMqrHDMpwTnhmky5A3B3HWlZn0RKVB0sAwBosTxyLpXJxvg7H3VzuKui1J7CCQ6sY4UKRiXJ5ZpmOyklXVAwkI4rqw3uHOqskYXIB15wQRuKiqLsUGTwyasEfpgb8aaUojjmMUMnwmmI8YmWAF8AD30OSJUCs2ptR9KtLOzoVJyAKmScOiKwGE4edOwIdERsIitv1JqFQnjgb8hVUkwTnG5qrynAOedFiGY4wvtb+teCZJ170v3+U486uLgNtnhRaAMQuCKvbTiBGXOxyNqUMu53qkcsYj8WSTRYDdvdLFIuv2VJzXri71Sa4xgEYpGWUMCMYIqqy4QA9aOwqNaS8Atsop8AAJ5ZxSLXjnJyMmk8szMcbbjNexhdzzp5DBr2+0kRB+wvwJpe5A7xgTwJ/Oj25BaEZG8S0vfD69/xGgo8TiQ4PX8qmNvATnpQD/MPv8Ayqik6Dv0oAaZzlTnkKjX7W/KgEnwb8h+dRqOp9zwP50UMx1lQ8GosbatZznb9DQXXBKsFLDY5ANWsxmNh6/kazaopPJqsGZcKdQ54bVSybXsn4eYxyNMkDIQgFgdwU5dduNKxf8AFSfg/SoZsWhBLD0puGJ2TIXJzik4mI4GtSyuWjkY4B8Bx68vnS5G0sD4UmxO7dVeaM4ypI+VCteGzEEAbj0oN5Isl3Mxxu5O4qFdlI0kjYcK1i8I55RyxlCWeYscknj1ra7OOm1IPEo3zNYVtwfNdP2fGj9lowUZ4cKLJkYsgbbKkcaHzFHli0y6SeBoZXcb9alvJS0UNWiGokDmR+VeYYq1ttMN+f6GmmOiWjYH2fnVCpBBOQKcNBk9kU7H1PApsCDvXmCDkfjVZNkJHlRu6ZYIyYioO4cn2sjI2pWFA/DjOn51XUu/hwOuavaxPIsjrGHA8JJONO2dvcDVEjaW5iiUZZ8BQTjfzosKILY4KDXtQ3Ixtx2q90rqWLKqllDYXhvREt5f8PEgCd2y6wOLcdPGl2CgGXxyHHlRCukktqKqM+tV/wB6LriZGSV2TjgqKdiCaUJOlAvDb3VaURMwMcXdjABGc5PM0OOS3RWIk1E4O68ccvfRJWt2QYl7rUM7oc/KniwzRTQMcKgxjVjG1QRFja6UEj7poiSRD2po28yDmnSFbBSiNUZhnIHLhVOYBGefHFEmWF31LcogIwQAetekjzHLpAdUAYuDuB5Z9aTY0CGlsgKc14Khzgkb9Ksq64WOGJxqJH2cc6gDMRfcNjOQOHrSsZGgHg4x5mqsrKuQQfQ1fhHrBAYnPr1rwjGlduNMCmp+vzqdb7AkcetFWMdKiVQAuBzosKDG6cE+AGqXjF44GYAEqeHrVoYe/cqu225I4V67h7vu4zk4BOSMcTTkyEhMsCMV5VDsF3weOKKqDPs0K8MqW7dyraiMZBwQOeKiyjfTtZFjECgSSKoARGwsajgCetL3V7eOMMRGDwCH9axGlghNvc2yhItOGAO+fOmzcrcKGOcDYLmksaCjzdTk9aqWOeHCitIypkRrw4Y40C2lS53iHiHtKqk4NaW1snAaNQ+cjl0pLtXHcI2MZb9K0dJyQ2tR5riku0rfvYhocMw3XHPyrbgmlNWZzjaInVTbhcjPdg4B35fvSNneNIEDKNQ2LdaPbWkg0vIwBGxA3JFIzW0sN65XARhrGThfP9/fU88VGVp2Pjlao6BJQiGTONIyT0oHfmVnlc7uc0l2ZJNPJh5dIIwCRlVB54FPi2toxo+kSsF28EP7ms7sugZflmr95gYxx4Zq3dW4GcTkDmWVavqtNs2rsRsNUxH5CgBV2wCPKhzMNKjOOHOnWaIMQLO3/wBWpvzNR37D2UgX8MS0WAhrUnYj2qskM0gHdwzPv9mMmtKK6u9+6mZAu+FAFLy3d1J/MuJmJPNzRkQIdn3xB/ykwGftDT+eKstlcCRiyxICdgZR/vR7m3GF0ksTxyc0W1tAXAcDBBoyK0AFj4vHdWyZ5EsT8hXjY2wwG7QVivHuoGb5nFMvaKpZwBgMa9Lb5cLHw070ZJ7IUa3sUyWlu2B6Rqv5k15Y7LA029w4HNpsfkKLcQaLdmPQVexh72Bj0bFKirwLBrXUQLJP9TMf1o0MgwFisrVemYlY/OlmGJWXmM012ccuMnNOh2Na3ZgH07pnCqAB5DFDm0q7AxRHB5g/vVo/FdRr5YqJRqZj50wKMqadXcxHbPA0EtFg/wCWi5bb00R9V/ppRxhT7qEB7VCdP+WTht4jUskW5EC8N/FQztp9P1q2TqcZ5GgDCW2OnIFDtto3zjYniPI10gthHGVdN12zjY1z/dGESBmTUWJ0q2rTx442B8qUmvAcfa8odG2Tgr6ZGaHnN7MSMHTuM53xTEmojLOSAeBkBweVLBi13KxJPg4k78Kzlo6CkZ3FMxPgHJoMRXVkjbFFXAVTjcA58tqurMlKmLTKCZDjjmoEevB6AVqG1X6BI54hCflQOzIO/Jz0H5UUT3TtgbUaVk34bV0/ZeR2cjcip+Oo1zTARy3KZ4OQPjW72dI3+HqoOwjY+/JoYmK3bAXT+78qVZvH8avM3+YJPQUtK+N6hrJUdBC2avbtiQ9DjPwNVt4llXJY5JIwKi13kI5g/oaqhpjhNBlPhFXPv+FBlJxwp0Oy8zf5fFPyFhZw6mBGhcALjHhNZrZeMKBkk0fLLGFYEYAXjngKlrQ0G7N1fR5sPpHebjTnPgahWxJ7VttLFTrGCBnFeWF4VbdXBOdmxjahKH+kCRQTo3ODjPpS6vIWFvicAFi3gTcjyo8WR2VGe8fHdDw7Y9uk5WLRnKnUQBvnIr0RPcgFMYGCT60qdIPJ7O/xqC+lydAY8s8qrq3+NRnLj1qxBUJldYwiKXONXSi3REEvchAyIPBqJ2BqOzxq7StlIz9aMgdK1bjsiS8uWlEkUEKrks54DNO8i/hi96MfyU+Jqe8XlCnxNdDa/wAMxSr3jzSiLGdbgICPIcfjim5Ox+xrKLvJoWfPsh2Jd/QVP2LQqOSMqDjEmfWnIklktpkRG1Mmy6MltxsK6m27OjijEskUdlEeEUQzI3QFuOfIVoxQxxIzFVhjG5GcHHVjUS5LKWDjrTsvtB4pEW2cM0bL4hjj+VO2v8N3vcvHLJBGXQocEsQD6eldNFMkkYdPDFxB4ZHWlL7tuzsR9ZIMngOvoOJqe0noLEYP4VjWF4prt2VwAdCgHY586aT+HuyoVAkRnxzeQ1hXv8WzSEraxFV+8+3yFZknad7dnxSyHyXYfKqUJPbE2ddJYdhQ7PFEP9RpWa1/h9lx3cg/Dqrn7ZLtWDAsmeJPGtWGVlH10qk9S1HWgJa27OhjkFvdSxGQYBljzj0rOlsbh1ULcJOyg+LO5GdtuNP3bGWPSoib/wA0Gse8lmV/rA4HLJ2qk72KmjzIq5RpGDdO7O3xxUOIiPEZSduAA4e+l/8AEDslyhkjH2h7aenX0qZCU0ksGRt1ccGFOgF72x8eqInJPs52Pryo1qhtB3bSo7t9hMsxHuqHl1Z35GkyZLaTFqSDJwVeXWhYG1aNUhtOHV0bmjkHFYSyXFhfMIJmTfIIPKt+CGd9IMR8KAYA2FL3/ZyllmmTToO4B3I51plrJGE8BoJ55Y179iGPQAZrzzSiUx5Vjy1LnNXt4uyI9JmnebI9nvCc/CitHBxt4Sg+8xwaSk0xtJrAm0rq+iRUjbPSplgF1aTROM7ZGny6VZoY+8YyOT8/nSbXYMmLdGSMHGrO561pKcXEzUJpnrZDBHgactg4XhjlRA+WNLhm0Lq2PA+uavGG06zwO2azRoFaTmanPOhspK55cKlgRjPPeqoQRDkknhzr2AXPTNWjVu6xkYY4+FCy7koi6mHIUmgDpMU1kgZYge6vTd2O6IIOCc4pWWXX7KjGcY6UPVkHcHB5GgGsmsrDO+5xXpbsRRAoRqU4pOF31EuRg8KBIWLOFIzn9alDlFPI899qgdCN2QnNDtb3u4gWJJJPGkjqDbjfRj5VeSBkWHh4011RPVDFzdGRDGTsAR8G2pjs25WK2dW5uTWaAWkfyyKJGJGTCrjjtRgOpMz5nkI56vyo3Zr4b3ikyH78kjrRULxjJUjcYwKANa2we0E6b1R5VWSQFftnnU2WTfDPRj+VJ3zFbh8feb9KGMOZxr0eePlVGYMm3lSxY9/8/lU275DZ6CkBd/ZX++dTt3jDyNS5GB/fOg6yJ38tVAxe3vkiK5aRih3CHA+NDuoCkC3TSKXuNTFBvoXHHc7+tK5ctvJqJUHIyBT6tItmbiNAYw+7FgQCRz6+nCuaLrCPU5ePuu0mQqh21YfUeQjBFA4Xk4zwQjhjl0pq4KvcbyRtkDxBSOPkKWIQXU3dggaOYxyraSwcXkpGRgDG43o2fC23EbedBRsHPliiZ8A8hWhzjstx/kZE6oR8qD2ZIYwceX5UCST6hxkDwniarbyaVO+OH5U6JrDLuS0s50sQznOkedadpdiK37nS2NJGShzvWQkxjMjrp3f7QyDR0vXJ3WD/APjFCryXT8DE6ZYsgkONjhf3peSNiMqkpx1Aoi30vJYR6RioaaV2JLHJ6bUn1GoyGrTBit0AGScEHiNjxpdI3JZgBhjn2qJYENcqJDz1eI+RpU4LHBB6edTeSkqQU5HP51DAgA551YKMDII2qXQsMLjbfFWgadWQrhM6lBG/GjSRtEDrjKbleOdxxHzoAXWMKMk8KZlcyZ1Nnxs24xxA/ak0xJkLGWj1LFlQCc55LjP5iqKAzN4SxCljvwAG5o6d5HF3bgr4XGCORxQlOmRsH20ZfiKnIysq925SRSpXBIz5Zq7xsqFjDpA05bpqGR8RU3AMsrFj4mx+WKvJN3kToQoz3Z2B20gjFGQFN9x55rw9sVIGXIHWp0DwsGBJLAjpTaEjV7NKWsZumj1ugyBnjngPTrStz2pcLc987rJKhBRCPAvlihPJi2QMwGD7R5Y2/ak0RX1Mj5AOD1OedYSuUqO3hUYcfaR30nawe9CzR4jhj1soP2/P05edC7OuEmna/ugzyk4jUDZB5Vg28pNlCAx0uwSXO5Pi23+FGbtn6PE1sYvEiMqlTtvVdUkcTN6DtJLrtNy4OmIfVDp1b1pXtvtEzTrZRZMeoBwOLHpSUFzb2BlM+zlPA5Bxnpms+Z2jgSYkiSUZU53G2SfX96FFWGR3tft1yxtrMgBNiw3A9Oprnyskzs7MWJ9pic/OjQwGZsZCrjJP3QK9IFdsINCD2V449fOm1RSqsAtCIcFWY+Y2+FHW4UIBoKny4GhLEXVlDDIwRvVjazRsocjD7DxZweVLYFjJEw2E6N/S2ofA15bp0/mElR9obEetKqZTwLn4mvGWRTu+D/UP3pUOxv8AxAj2suuceJasJYZ9QifSeavwNIsNOkpjQ4yAd8HmP75YqBkEHSARwIFGQwWmhdc5RlxzI29M89t6J2a4kD2zHwnxx+R51czypatgao/aKA4AI3wPIjJHoRS8CmO8jVdsPgehq4uyGhggnUvcSKVIw33uu3KnbC4tbGRpb62ZmYBYjpGAedeeESpIFCaxlWyBnOKx70BbO0hVtRkyxPEccfKnLQllnRzdqSzHTFEIwep/asPta5kDsjsSANznG/lT1qhyAXeTAwWY9KxO3JQJX07AuQFHID/eldIdI2YYolgSZmUaVAycAChNeRu+m3UyNz08PjWEspkZXu3ZyvswqcKvqf7NakeHigEY05DalGwODtSQwrykKRK6ISdwviPpVJQRCzK2I87qONWjt2jZSV4HORUXi/UHHvo7B1CdkIkl1JbuM642KZ+8BXQHs2NbaNVXBBJPwrm+zGb/ABO37sZdnVgOvJvlXakqdWOG+PhVpmcsCp7MiFuyKAX7zwseS44VM9hD9EOIx3gh2P8AVTaOC2PT8quSpG5xtikIzZrBVtiUHi1j8qtDYRgQuyDxR+L8VOK4MpXOwGahpQWCj7Ip5CxS0sk1v30SMNA0gjgaFP2WvfRdySqsDq9QK0oznOBwohUccjagLMS8sVjWIoWJbiOhxTNv2cguYnddULReJSc+PFNhQULtjYmrA6fQcBRQWZ0lj/8AUVCRgQd7jA6bbU69hamVh3QACjAHDO9MAZcGpILMSKQWY1lZs6HvCQe+I1cwMcqYazQXB15IwCBqNP6NG2Mc6s0YYhmHLFDBMzzYIscZ0sdZUkk8N9x6Va5toY3TuYxGDkHTnfhTzY0KvSgykHB6UILMnsxMXA7zOQrcT50p2kSbh9JI35U9H4bzbo36UneDM7+tUAlrbWBlsbc/KvI5wTk8uJqzJhx7qGRpQ7dN6BhC2SNyNq8Dh23PPnVUGpFI86uV2ZvWgYjaQ6ykk/1pXwlW2G1EnsFWNfoyiKHB1hSSfLINJRXjw3BaQa14bcxUG5kYEszBDuFBxtXE+VVg9r6JSlnQ+bruVOldZY6gXfekHdXvLhlJIKk8c8qmOVVG41M3Mjh+1CGj6RPobI7s758uFaxm5KmcvyOGPG7S2Sh2AxwohPh9aHGSOVEAOg/0iuk84WdvAdhw6VKNgccbD8qEY3Ozuq/OraEzuWb02FOx0GgkdNToASG5jNPQ39wpGIoffGKzlIVSFUAH30xCoOMnAqW0Uk2aL3cYQYw8rclGAPWkJHIyC4I5levSjS/b3yQnGg2kYknWNhlSy5HlmiqBK3QNXIbWASQNs032fjv01jwhSRtzxS3AtjofzNM2Y8a/hptYKh/tIux3bC45GqZIznIpiGA3Fw0anGFLcM5xVdCKcTAYBOfFg7HpSRrN5opF3rZKscDiTwHvookfIHeZJoRcOwGwQeyudhROIBwAcVRi1QTvyeLL768JiDsUzQ1HiapxvQKi3enP2M+6vGUniq/KhYyw9KsI9RCjiTikCVj3ZNql3cMWGnu8MNKBs789+FOXtpFJrzEpnA0phcBfQDiOPGqrKtsRFAoQEjJUY9fdQp7xgpVSccNXWudycng7I8Kiv0ZFzEzoY13ZZNgN852/OgwKUdwwIwu4PLBrSaTXMniBJlTlv7QxVLzSJJ0RsjW434jJzj41VW7M5S6Jw2WtDmCaMcdyvrx/MVWdVlZDyZSP1/Wg9nSYuNJ+0px7t/3ojHTEh+62P0/aqZzmlGxuLVSzEExgHodsEEeoNVgAurCBWRXZUw2o43B0nB5HYUKycFXUcAxHxw371awfTI6chLkejj91pDJS1VcqpJUHBDbMp6GvG02O1Hlbu5Jz5JJ/+JqI7hSN6zm3ZcdCph7rfhk/lQZ3zcxLyQM3wH+1NX8gIjA6H9Kz5MmeY9F0j1JA/U1cNWJ7IWFtIO++9QVdB1yeYzWx3CjYctq99BDoWrJzK6mWqZjgVgPtNw8/9qi/jhVVCRKpz9nbYDP6imJkEd0I/uKq/HegTI80hKkYUHj5n9gK149ESJtoQ0elM/WgKcnO+rH5Zo8MEcaF03cnTqYbk5xnyHkPfRbJe7WNm+yWY/6QTQZmNtZAt7SRl/U6c/mapbYmLQtNcTukFnLMxckFGHDOxPQUoSTLFbSlNVsxA34jPD3U5NfyW0L21ugQ5Hjx7Rx+dIWwIYXEmWKksc7ZzTk3oUfZoPdRRRt4tLgZC8SfTFc3JM1xea3GAuw1detMXd61xMVXUM7BVbYeZpfQCQq8qgYwsAB233rQiBVkXgY0JY9MnYUaOBIbFZGwXOFAOxLHgPSp7oxR4wC5Oos3AnmaptUCLfTo4sCXiu5xQLq875VEcWGc7KRkkenSs93LuZGJI1bD7xNN2QInac5wjAA/eY/tR1QdmbfYlr9GDSyo5nYblU1BF6DB+NaouowxDOQcbhkYfpWPZ3hViR9zHzpu0uw19IVJ3Tr51dGbHY7hAc99Ecf14/Or94ZCCmlhn7Lg7fGsi7vC0+Q23d/rUwXEQ73vERsvzUUUxGrH32dTRsCR0zXtTCSTKsN/umsuExt2n3ehdBVjgbdelN3Tx28OtGkXxgHEjfvRTDA4JQuckcaq1wB3vi9kjn60h9MZQ3dzS5DhcatX5itGUmI90uieRt2MqKAg9350m6CrKmQ6WHVsfM1JkwX/AL50utzCQQZLN2zuu64rxu7fJzGhzx0SmjsPqaCScPSvGYgbHn+lKxyxNgqk45bNmvF4dO7XA34tHxpWgpjTSZLZPAURZAUG9JCWBmbFwBkH2kIq6FSuFnib0anaFTGHfxYzwzt7qWeTMbeWKnQ5lLBkIOceLyobQz90wCZJxwYUJoKYmHxdZ/F+lK3MhErEczRnjlSTLoVxniR5UCQAjxcaoaBO+pgD5UKQ/VEeYq5U94COG1U0MVIOPjRQFrYnuwPM0Zl+rxQUVlA4bZ50Usd+GPWlTA5NL1liR2QlCd89KKHMrAB9W+7NgZ9KSSPXY62kXUD/AC8eIDrV7GVe9VCu4PA8D6V56itnuxm7SfkeigbX3mkMuc4JznyJrxRIXf61dbDGgHJ4UzrhRQWkyMeyKVZke5LRLkDfJ8hXTB34wcnyYRiru2GijdiVVTlRmmo4mMAJUlZBn0wM/lVIZZSwZftgIMctzg/nTUSnuX32gQ6Sefh/baug80xBp55Pvoiox4LjzO1W1RIBowfT96lGklcImATQWk26LJF95vdwo0XLA3peEkyDOef5UzCc6dPwFJlwwEmbUZCRgmOh9nkfSwzbDUpPxokox3gJ30Y3onYscb30quoK92cA8uG9U9GadOwHdMya0VmyWBA5b/70zawyBxnCDTgFuv61aeBVu5IwmshyBnYYwOXvq9oqyIWYDOQFAGMDnileAWHaC22m2mMgcggYzn8h+tUlYNIMcGJOcAnGTvvRWjQowCjOCM1YRq0aHABGcY9adA3YrIXUnuTqHLUoBqFWRv5hXWeABpqWNVAO4oIGfMUKNAsKgMoeNiM+dEVcqh5mhygajV0OdK54VVCsgxsp3GNqahSSHDB1OoZOPskcKpHr75dJORvx4VqQ2c1zltaA89Wcnz4VhzPwdfxYpPvJ1QjJuhfOXzuCtJt4mAzgnGa17rs2UAKJEZmOFUagSTy3GKzVjMTsCCrjYgjdayjhHU5Rm/zoGiFJ4lIIPeoP/UKYv7VxE9yGDK7suFB8OCePnVF3mhP/AI0f/uFO2faD9m9ozK+Ggd2BB4Dc/KrTOX5EaeDPiSGeTvowIpY0Vu7HBscceo+dBuDiKRQeJDD+/cK3b/saNrSOWwZm7tNMW+5APA+YyawbhWVWVhhlOlhTTs5g/Zj5lkU8SgYeoP7E1eAlbpgOJQ49UOofLNUSGS0mtnl04k4EHI32I9Rmrxa0uo5dDMFlBOFJ2PhPyNAzRukDZxwaN1z8xWViVU1R4lUc03I9RxFbOnEUWrfS2kn0Ok1isO7kKMDHKOAOx9RUyKjksZBIsbE7Yz8zVM4GWHtOufiSaL4ZZFWQMz4GSN9W3MftU3cSv3SwKiEnVp7zOdtsat+fA1SaURPY5FPq4njWgsiaMDkK5xpWhYK4IYb4IwaPb3hYqobiRn41zyiapk3T6r6Uj/qbe4UNThmXvSm+3ny/Sql/r2c7+It868IGY+E+Ae278FPr18uNdPHFVkwm84HbYlrd9R1HS65xxJKj96DeOkk+g4IOzKeAAIJz8BXnmjijEVsHAYaRvl33z7v7zQFt2E6mYA+E+AbgANt6nj5bUJZpA3ixO91XZHdAsFYHK+0QN/CPdQb13ay+oikYnJYaThQOJPQV0AjjZSykHAOxGDwoXaDNcW0wbUoR0LJnOVyCQPkaJYEmcnbwtGjs6lGxpAPHzNaHZ1uHdWccfZp67aC+hw6BLheJUbMOtLxd7ANIIV28Kn7o+9+1CWBjbnvJywPghyq45vzPu4UndtqULqJzsfIDjTio6xaIgcAYHOsi+WSHCMuroeBIpWM9PqDLpiIGCSynO/ICmoNYtEXB23+dJwPK4aOOMKAu+Tn0rWgkhS3iinhQiM4ZyviweGcY586uKbyTJ0Ah7xpVSNWLtgAD1rWt7JITp+lf5kL4hjK+nWl2vIra3ka0QFyMltRJA99ZUMry3RGqRWcEAjfc4x+daqPsxlN+B++t7m3y8sZ0aSNa7rx60JJsZ55f9KLZ9qyxSSx9+rKoxh9s74xTSr2dfFyAbeVSdTJjScbbjh8MUOLX9Bci08CtncFbqOU/dNGvrouJBnbUDVH7NubY+HTMgHtoeXpxpvsns43U5muU/wAupGFP/MYcvQc/hWd0a0PdjWjqpu5l8TtmFf8A8v2+PSl+2e00iBt4G1EnxN94/sKL2/2o1rDIluQ0uMOeSg8vWudhjkuZVwC8shwB18qhZyx0QFzkhxk8SeNWAk3KP8Gphuzb6P8AmWU4XqE1D5ZqhjVGw3hbowx+dFlFNU+Tu3rxxUrd3ke6TSAjOKt3Z05jf4GqNHIPtk0WFDKds9oR+ETZGeYznnUN2xM4BkjjIwDsoGPlSxWQY2B9a8V28UYPKgVDJ7WCE6oSSM8DW1HHK8CSxzxBXQMAzupGRn0rmiqnBZWBHDfhTUErxQxqk86KMjCsdgOlDCjTZTBJ3lw8U2rkkoJHyoMlxGXLJEQvTUKrALW4nAu76WVANo2Gg/GtQdj9izL4VmQHmsxP71V+yTnz2taEZVW+ND/xSHOyH4GuiH8GdmSgmK6uYwNtyDj40Cb+CIEXWvazBQd9UIP5Gp7ooxD2rHjZPkaqe1lH2D8K37D+FoLV3kkNv2nkYVH+rCdTjO9NXNmsdo6w9gWacydCMPzo7K8CwfNxojjYRMCDwYgah5Z40CNBK2tcgqdgNjVy5EKmRQCqjNWUnckDpXJo9hpNjMALpl1Ovnn86LajEk2OOk/kKiNtEaIwUat8jn61e22lnI5KfyFbwdxOP5Ees8D1vHKzCMbFAHHzx+tNxR/ViRiB3ysWX0TIApaITMyuNu9IT0Bz+xoqyrAxiIY6cCPGxGd62lJRRycfG5ypCK9mz/R1JAEusKyFt8EAg/vTNrAsMjIra8Ll35ahvhfLzqks5LN3soiDMSzkZ2HDYf2aLa3BVpJdRJOFRiANug8+VZdnJUdihHjkmgd/B9FiQhdOtyRniNv/AIoVuuyhcljtgdaPfA3UsMcTx68kFS+Nz+Z415SLfVHE2SdmkB4+Q8q1gvzkx5ZLvgI8YJbXIFyuMblqpaSQxGOdsnUGDL552x1qsgBVhk4K4yNqsRHJb5CYcEBQvDY4zVv0znVp2hq4u1mma5VcBiwAHXC0Xsm37+9SEkgFC23UCkVBFqNQI+tY7jqBitXsSUQdorMSo0xld+pFJqk6GMzdlSK2qOQPjcAnB/akXhcABkYFSwJ8811sV2kjYK59KB2TNFcRXeYiwFzJkc9z0qFyNbG0cvozxLfGvBVB9v411lz2Ra3EZeKNVYjIZDisr6Jf2b4VS6DloDA1a5LJoyDHrOcgmp7kgbKM8zW+FjuY9EsLRE+W1JzdntArOJvCoJOV5Chcq0xuLI7MsGupFm+jakiwpCnAdvMn5/CuhZZiN0TPTX/tWHD/ABFbQQiBSAI9vZJx61P+Paz9XrfVw+qbFZu27D+Gk5m8euLuwMYOvVq61zd5MZ7125cMgcQKfbtNruVoopQuhC7HBGw2I8/Ssu3jElu8mCWzgAGnGPscZOOUWAxJFjf66PiP6hQr/e8n4jEjcvOmI0IUalx9bH/7xVO0kxdzqo2EjfnVRjToqfI5u2MdjdqG0cQTYaFiB4uX7eR5UbtjsaaVbi/tnV4X8Wg518N/ftWIcgnb1ra7F7VeBu4lJZHGkAnGfL16H3VMotZRJhR3pjgWOdRIhOqMNyI4HzFML2jJI2Gkk1EDBzj4Y4V0HaXYVvcdkR29rGCUTFvLzXByFJ65z8TXEK0kUpSRSjKdDq3FGHKujgUZwaWzHktO/B1FrdCWN423fdlPU8a2jZwX9jGs8auunYniPQ8q46CRmUup8S8d/nXXdg3kd1adyTpuIskqftDqK5eaNG0GLf4CsMnfQXDGQZwJAMY92/vrG7UDfSxFMoV1jGQCDxPH5V2jRnOGpC/7KtbxfrY/FykXZh76yU/DLSp2ckryaQjaZI/uuNQ/ce6pgig+koY9cbBs6D41bG+x4j303d9k3Fo4xJHJET7bHSVHmP2oYZIT/l8mT/qsMH/SOXrx9KfWynJA0gEYBuchuIiU+I/iP2fTj6VFxcO5xsSucKNlX+/jVO8BIVcsOLEHBPp+9E7lHGIW34BJPCfceBrZf0yY3aQIihm9rYsx4+yMjyGTwof0hEllWTOxVScbZxk/MmnEBw26gMW3PIA4PyrJx3kXeEga5C2Seu/604EzVqjQDQsjFCPZO4PlSzyLHvFlwXIPwHCvR28sLGTSpQow1g6l4fnQDvZpnj3h/SraTIUawKyQIxUl2DY4cx5j9qiW5it51UnvSyj2VG2Ovn5cqPHGk06xnI1vpJHEZNS9owZpRHrMWF73TkAnOMjqcVnJUaJnjJMq649Crz23FWitgX7+6AkLjIRxnA6nz6DlxoGt1ySoO2oryJ/ajWlyJCWuX0JnLY4n0pxoJX4PL2OolNxZDTHv4W3yeegfvVGcfRp0Ve5k3Dl9znzPv+daM94ZDGkLiNn8KgcI1r13bWENusxBRouB4lz5jmfOqSzgm/ZzZJQB44wHj0kMpyOG/wAadt2HfKyuYSWA0FADxGwPMf7VF7BH3QuYo3jVsgqARvjl5UJXMnaNsnel1WZCNQwRutavOTP+DE9izWtxcnDkMCMLs2X40iDHFPciVJI/aChD7JyNv72rav3P+GNF3ecrk6D7Pj2rGaKNjL/mCjEOWWQb5B4VMRS/ozYdozQjCXHDUQreQrZTtV3s5JIcJIsPeZHAg/rxrBt1lluTL9HSRPEuOA9nlnyFH7OASzv0MZVu4Xjy3FVJJrIk6lgvfHVYM2c5wcmr9lHFxA2AdJzj3UCcg9mnHSj9jD6+Acia5/B0lEvLiO4kSOQqsaZXScEeHOMitFO0r3QNUxdccHww+dY2P8zN/wDb/wD6zTqsAo8YGw5+VKafgrjp7GpL+IsFnsrRzxyI9P8A7SKgy9mSbvBND5xz/owpCVxrBBBOORoch1Rn04URjYSpaNbuLFx9XezJ5SQhh8VNVFlrz3F5ZzFQWKhyjYHkRSERxDjmBTXZqqZ9ZHiAYZ9VNKhZqwMTRzIGXcGrsoCAeZpHs58KU8zT5yYwSNskUNZGhC/IjkhY5IOQQDivRTovsySpn31XtPjCOhNRboHU560/AqyPRdoXUeO67QOOhOKcXti/aIxyLHOuN8NjNZRtwaE9sw3WixdR03t4ntah0yRmqjtK4IIYufLArPHe7qJnUjgM7VCy3EZyWU+4UWFGTkNFoYhlODjqa8rqDjIBFXUBSDzAwD5UJ1G7RKWUYyWrj2es7Qyj6SDnhzpqGTuizMQSy8OOdqQhdSRrLAdRvTX0V3lKw4Lb4Uc/f1pdmngpRjJZNMzjZc7DxKFHsnj8s8POpWZZCrAfWNx8WcnyFZUP1LSRlTqDAM2CRw/PyphbkxNqyC4XiRso/c1quSTwzJcXHFdoj8Vslw2JYu8bJ0qN8k8T64omoxxEFChidAMLnGATjy4VTskzO6mV3SHBMgRj4sb8elFkEKfTHRVCrMunfYAg7Ctkcc3UqQlJcAOQoKux8Tn2iD58vdVodIdRqOx6bUxDFAH7x275DhgCv2iMbjyqqxYYKHDgDcgf3mtoNPBnOLjllWcM0gB3A6VexIVmDnwqDuaCgIjcE+HGwxuDXl4NtWlWYJmhcXTXFnEpQKFfjniQB8KpC2lgwByPOpsyGRywHtkfIUYrGT4ePlTSwOx2z7SkglVjbxso47nPupzsC8EMdz366Sz94AOLEk+H14VjkBfM9KnUV3J3HADlWcoJjTOyglNvbKJca3JYgHmapJdq32K5eK/ukH83V5NvRk7Vmz440b02rL62irRtFu8YKEUZ2FUvgslvIpJ0srHPljb8qBb38Dp4sK52wx4+Xp+dWmYtHISwOVO49Kzp9ivByKTxKS3csrP7WluNaMCK6oqKcnGPrG2zWQwwF3B24itmCaO3t0lUqzBdgF3zjbJroaRGQDultctBbxx+I6GkwcnrRbNCYBpI3J26eppOGNWYSPL9YCfBg8PWt7sVMWiqgHiOSetJukNKtihtnRkkYAaZY84fORrFGu7AvdTkyIoMjcSd960O0IlW2kODlXiI98gpmaGMTuRCDlySSfOsu72aVA5SUIh0FdTdeGaGQNA51tdr2iyoZk2YDcZrKEeV7xN0PEcxWyakjJqng1+xe0yGMFyTIrjBU/a8x/V+eOtA/iPsO6vJh2hYoZkaIavvtp8uZx8celZjNodOXQ+ea6HsftYj6qUagT4wOn3h+o99ZpuEu0dg0mqZxMUrRuskbYYcDyIrXs7hiyz27GOSM580P6in/wCK+xUjX/E7PdZGHeBR7RP2h0PXrx41y8EsscoeNhqXkefka65KPPDtHZjFvjdPR9DsO2YJ4itzphlUZYFsKR1Un8uIpa/7ciQFbMiVvv8A2RWCsglgV1HhYZANMWVqLk4d1ijHGRvyA5muDqkdJRvpN/cADVLI24A4D9h51qx/w/EbYrcyv3rc4+C+Qzx9adtn7NsoO7t5ACfaJBJb1NWbtG1G3eE+i0m5MMGRN/DojGq1nOrmsh2PoaWhtdE2i5BDjB0EVuntK1A4saSvO07SSIoAuRupYjwnr5ValKqZNK8GfI7KkDKNWPsn7WriPeDW3/hdlf26SxKFJHBdiPdWAtwjTW4DBgj5OD5Yra7JuI47lreQgo3iU9DzqmmlaFeRG/7M+gRErIcPldONzt+VZypqhhDuXL7gDjjHX3V28kcEgw7I4HBZV1ChtbWzIFa1iVV2BCggenSkuX2Dj6OJghVbhZCzLocOQw47062P8Mus5A7+M5HHia1bzsVsyTWxjcnGlBsMDj8TSUtndrYTRPAVklmj0KuN+PCq7KQJUYchOQRxG65rP7QSRp1aPaM435Ljma1J7a4jciSCRPVaWKNneMMOYO4I6VXW9BYG3ZiO/QhY1wq6j/e9M3JuGa3V2ZY+Ltpzx6elXaNFtoHKhBHllBbiDsfQ/vRHkU43BUgnA+yBz8qIyaYmkxgXNvc4imTFrGuI488/vHzpSS0P0qA28yyxrICC3truNvPhxqgXbVjKnkeOKjSxOImbvMZQKNx5+lCnQnAVuZTwBmWPWwON+DcjQ2mllSXJRxpckkYIyQc1ptZR6WaC4cO2zJLGRqJOTSd72fNC7M1tpBLZ0HYelbxp6Mpb/QvrWKNMRyRyaidYPEFab7NYy2l65fUVtguDSqx5kVe+IA1bOOGBsPfTFirC2uD4SGtxgqeO/PzpvQlVkT7WHqKP2P4bmEnhkVS5jx2cTnkKv2amJIsnbI3rm8HSBI/zkwAO0fL8BoQIZV8ROkbbcK0Oz30dszHP/Kx8hWm8dtOMywxMfTB+IptvwEWls54kHjx6gYzVdgc7n31tydk2r/y3kiPrqFKS9i3Az3MsUnlnSam5GqfGxET6DsnuzT/Y0xe70lQo8vMGkLi0u4MmW3kA6hcj4imOw2xe8eY2+NFMJdawJ2wKykdHI+ddDZJG1tlva1MMfCufhwZX/wDuN+dbdoxEQ8Ooaj/eaJbMloyu14O7MZycZNRZqe7ZuWcU926PqoRzDHljHlSNmDrKsDkngKGsAnkP5VBzRpYSiahw54r3ckIS3hIGd+dRRViUw07qMnNAn9g5QDfjTMzDTqJ4EUrMRp4753poDCuIS7DEnLCrxJpixEIhZSGVZPaUnjjzqgwd8gqDRFEepSU3GffXKnR6agu1j30aVo5JI1jSAL9Usakk544HXzpSRtJcszDwg4GxFMR3UkFu2ZBEir4GGdXpWYrSXc7nJLtuWbkBxJ6VVJ6M5z6bH4pWeJnEmpS2e7zgD186atz39wdKqHI8TsCB6nz6UpaJqiMQUhtP2GAIHr+1FbSxYoqoqoMgcAPX86OtOyVyOSaY29wqjQhZlB+yNiemamOV3DW5GvvWDZY4wQN/PPnS406AqLg8GJPyFeCyBThQu/tY59M0W27NeOKSo0MOcokmGRdgBkk1ZI5A2R41BwX4A7b+7zpWNigWRQSwBUjjnzoqS60GlmOPLjW3HNt4Mubiil+i2nxMAds4ydhUIjuSEAyTttnNThm3JPHbPSjIqj7JNdq1k8yVXg9FGQg1cQc45UdGz4V+NDwWbSu2OJFX1aPCANqBBlAA6nrUMelVy3dd4TgchVULySBQSM1IyMGiDwDJ48D+1eK6XbDFtOwz1ojogh1HJI2AzUN26KBFiTk1XUcgKcZ244q0Sh5Ap4V6WEmVlUYHCgBZrOUBcRSnw+Lw8D5Y4im1Vvoyrok1Ic6ZB4asnZNwYi6BiMj2aLH2XfsNAhOM8xSteyrt3QCFBGwklU53LAnj0xXQdngwQKvQUpbdjzx4MiLWlFblOnurOUkVJuWxe/ctDPnh3kI/9a03LqaV8nbUfzpftGAx2MrnfVLEeHDxrWkbVi7MAcEk1mxCXcFxuaxLu3azuipyY3PHHA11S27LyFJ9qWYubZlPEDbFVCVMTOTvYyAp4jl8aHBMyOu5VgdmHEGmXUyQNE/toRv186Wa38QNbVaFZ1HZU4vrOa3kUDbBXlny8q5t+y0uJ2w5hmUkE6chvUdfOtT+HpTHf92x9tcZq3aMfcdrSYGFfDDoamLcXgmSTM22twtuimOeQBQFIXT796OUP/QnPk0uP1ok0Y7+RRHcyb6hg4AB3Aofc5G9m5/HN/8A6qd5KKd3z+jD/VN/vXtAH/Jth+Jyas0Q/wD2luPxSZquADslmvnx/SgD3gXnZj3f7V7vEHszWw9EzXu80/8APtl9Frwn5fSx6Kn+9AEGTVsZtS8wsRppGfSjKuWjIZSdiBQU1SnCTTuf6I6dtbG6dSqJISebcflTvAjXtZJHthJHpmjIy0Z4r+tGSVTjuJdDH7EnD40pZWF1AGEugKTnd8EdaN9EOd54h8TWLqy0MLKuSso7p+q7g+tJ9qy/R1hlyjaZFO3DnRlgC7d+D5aD+9DurKK5h7t5nQZB8K9PWiNJ5FK6wZ1v2zP3OLmONmydsnhnYbVNlPDfTTJdWUIAJZWGMhdscOO9XbsK3OSvaNyvloUigTdkCJC0PaumQDYvFj445Vu3xVjZjFct50Kdu21nDaTSqMKF8A18+gH71zUdxPFL3BJCKuoqeVMz3Ul3CqPMzhW1AEYzj9M0exs7f6MXnmAkzuzcPQdaizcVvu0PocIwv1rgY1DZfP3U3YNIyF5Yz3kzArkeIKOZHIfvR0t1Z+9MQyRgA7gCpeSO2fR7UrnLZ6cs9B0FCVvAmxqKMFtZzoTgOJNFWQ5ByemCcg/rSELuEdjISQ2AG3HDNGS6zF3kiFVA3biB+tbJJI5Jud2Flt7WcYlhydzlaSeygtLa4khkOGTSVbYinleOQEq4IHvoV7cLbw6UVZpiOYykfr1PlVNtLYoS7OqM6Z2bs1g2CAOYq/Z7gBHK4C43HWhyg/Qn9K9Z7KB5Vl4OwNDZO1008NzASy6ShJBG1M/R7uJcmIkdUINJyjS2SOPMVaO6kjI0TEEedFsmhoTMPaXB8xiii48QOTsPcaGvaDOMTQrJtjOKuVt5F16ZYQdssu1F+wDpcfdY+40G6cGSBgoDax4sYzUfRJT/AC2SQeR3oeHWWNXXDBxs3ClgDEiGJJOOO8YZ99b/AGbDr7PIIBKytj5VkWsIl1gHjK3510PZ0BVApc7sQVA2PD505DEe3HNxFbSnGNWlSBxodpbgrq3GDuRTXb6OGtlUMwLEggZwele7OXXrViCDxBp/8i8kzRrDCDoLA/ZqAokRtcTxjG+TmnJIzJsw3Q4qygDGR/vUDswL61EaK6HHiGc77UnMoMJ8OG1DNdBeqDFhdjqyBWZewMkBOke0CTVILOGEzDAUDUG92K0NQ+sWPJdE1L4SQT02pe4EkoGcYB2VR+tFjYghWwisMEL15b1xqj0k5RvI1FIhRWlC6SmmSAjOT1JqsJjCMoiBL7nzI4e4dKi4h7tyMOqNuhIxkdR7+dTGNIAUc/fQ21o0jBSWcgIA63DBgHcZGsf3wo0t9J3egDCg6WBGAwIxVJ5I3YoxaVRwUbD486PHIndkgKXwN850+lT1vLKjN/4jokXAR9KK2NXgZgCScfKr999S2HydQyV3IPQcqBuXXSw0/bHMjlirr9V4FUqV9tf1NFB2lFhllbXENMmnkSwPGtBBgYAx5A5pW0Bcd4+kDgMcffTy+SgeldHxcSaMfnRb41JngPKrgEYA2Y/IVcYLb7Dyq0ad4pY7avyruZ5NkArHHsRnlVI8F8MxB66dQ94o4hSkYVb6TN3eZFJ9Mb1nNtLBrwJSlkeDmVMSwhcNsA2QR1qAXjfUj4TTjSRqOeuePuoLC5LYCkLjbGN/jUrE4DNLK3kM5IrC3uzuUIaUQ0ZyAx+zlj68KtLIHRURSAvWohC/Rzp3y2M1OK1ivJwTxKhm1tpBlx3ZyObYpu37LknckyRjJzxzWejadqespzHKDmhpk2b1nYi1iIMhY5HpQLm5+iW/eOXKhm1BdvTNPRNqgBB4sKw+2WljiglhfS4d1PQjNc9WzWLrJb6ZbmOKeaQQux7xY14geZrTjvYWgWYnQGOynj61yElwZHMlxaB35lTgn4Yqz3CThRIkyhBgDVwFX9ZTnFnR9p3cNx2TIYpFbEseQDv/ADFp5O0rU3BhaTQwJGTwO/WuOjMOhVjRgTJHuzb+0KdnjgW/lkMkGoSsfEzNz5il08E3E6oTxS5EUqPjiFYHHwqj8KyOz72ae/ijE8JXcsEi05GPStdgOopVRJzHbEIguw6jCvt/fvpBjXS9q24mtiw9tPEK5uVpNx3r/GtoStEtE2khiu4pMEANxxW3/EEepILlQehI6Hf965rU4OS7H1NdXj6d2BsMlVz8N/3onhpi8GVKFkihkYynimlDjJ4jl0J+FB7kHcWdw34nI/UUW3Ou1lj7zSQNYPpx+Wab7P7L+nAyCaUQA7yMwHw23rNutlIzTDj/APRRjP35B+9Mw9mXcoBWyto1PBnKgfMVuQxW1p4bOPU3/WkOpj6Vn9r9t2/Z7FJD39zj2AfZ9TU9m9DotF2QVx31xCD92CMMfjtR2sreKJ3xM5XC6S+CSfIVx15/EN/cZAlESH7MYwK1P4b7WW2tG+lMWjMpLY3ZW5H4UNMDrIbdYIVMyh5CM6PsL7udWd5GGCTjoNhUxXVtPCHhmV4j7LA7Dyq5iyMo+R6VAxfB86VmunWYxRRhnHEtsBTxjI4lvjQnt0ZtRzq653oAzJ7q4UgPIo8gtUN9cZwJ8Y/8MVptBHrDMqswGNQyp+Ipeex74gmWYkcNThsfHenaAQbtG5++GHmgoMnaLEfWxIfcRTbdly/Zyfh+9Bbsy4+4PewH61SSFZmyy9nSDXcW7IM41DxYPnzoc3ZUTwiWzjLjGUZG2rVPYUsuO+aJF8m1H5VpWNhBYw93GWffUSeZodLQJnM3Mt9O3+Xs1tSQAftDzxS1v2Zfa8vCj6j4sMcn412bQoTnSBUrCvACl2AxI+yVkhxG7CTmvn6Uv/hsyxOhOoHIJVCRW9eoEeMKT3h4gcx1qbx5YFSQkpIYS0nu4E+dWpslxOeTs5Rq8baic6hhSPnVf8NiZzK00hZtydYH6V0UE9l2hCjKlvMxAOPZceW3GhTdmwt/JkeBgMYcagfeN6pcq8i6ejHazt2Qo2CvPxGpS1tYh4UUe4n9aZlsriIHWAU++h1D+/WqpGfsqxPWqwxWyndRDhGCBx8AqwVBwTHuA/Sr6G3yMe/hUBCdgM+6mKyNWOAP/dQLo67d1Kp4tvESaY7mX/ptj8Ne7qNwyXL92h9//wAUAtmIVmt+DMvmrbURL26mwO6NwEOQQMaffwrVe1tmbbtK2VR92Fnb57fKlZ7C0lOmS6ubhRw1AgfCotM0Euz0RWIkurZH1FsFiRueoGBXRWR+pZQythj7DBuQ6VnQWPZkUek2l0/n3uB+VEULC5NtA8YzkZff486G7EdHFaRIVklAaUAjJ4LniBUy20Em5jUN95Rg1hRXdxG2QXJPWTIp2G+lY4nCIeQGTmooYSawkJBibWOnA0JrC4MmoQPw8v3p6K6QY1bedMCUEeHFFsKOc7TtpoIUDppZm8JO49DWVdgm2YsuOG4O1dN24pktFJUsquGYDj5H3Vz1ysf0d9JPLY1pARw0cWoLnJPDSvX1503ddn3drIsbxl2cZAj8WQOn7cudG7OuLWQmJuzg0ir4n15GM8TnhTknaoFr3kZUnLKCc/I8xiuaMVuz0Zu1SRlzCRrlgWLhVAyOCqNgfT5VtXfZEDGJ7CQqjkB43OrSObA8x5Usl21vBGDKiI0eyiIHPr+3pUp2qqTKzoHbhqK6cL7uZpfm/wBGq7UnHBSTsSNVuJo7kqsSEAGM+N+gxnAztWVia0iJa1ePfSzPERgjlXRp2pbvL3ck7W+RnWBkAY5jn8qxO0ZLi6lJmue9jGTEFbw44A45A0SUVohfYL25eNDIwGtgNPPC86vbyL3jPpzqJyKEiFY9Ocb7Lj9aoVlMqtGd/uk1FZL7OKRsRTKsOlF8QwqjkT1ppHY7aWUY+0uKyrRtb+PKcf7862bQtdxqO7bUd8DfA8zVwgm3mmaz53FRfW0thI31AptvtTi7DAFUhsZVf+U23Akbmm1t5MZ0/Ou3jtR/TyeP8mXHLkb41SAjY5rKtiVeTckMeI51um1lI205I23pa27FmjBHegk8whNObTRPDJRlbYqZZS5UIwGNvDnNeCzksXbSOWob1qr2TOB45XwccI8VLdjRsPrJWJ66lH61lR0P5Ed22Z9ucQaM5wxOfWiitCPs62TI70cd8vmri0tguoYJx54+NaJ0jknJNtoz1U5o8YIINPdzbIQCh3OB4fLhuauqQjhGSNugosmx7s24DW+liAVPM8qze02aRmTUGAOVA65P+1MLHq2WA5wef7CpZXUn6pRg74JrPrmyu+DGEMh/5bfCrC3lzjuz7601Z8ZZEUZwMjf141BLhSqMmeQIHWrJ7mcbWU6SFAw6tuehBo0tvJLPI6gAM5b503rb/qEb8qh23ILsQCc78KVB3B2MMtrdLNp1YBGNxxFaDXkx/wCVEvqaUhKGUa8kHhnhTUduiDYNknUSx+VTJK8lJsG11O3OJR0xvWe9nFnLEE9NRrVaBXAygxkEDPAih3FuzR+EDUu+w40JpA7MwWlsOKLj0JpiMpHEwV3EajJC7Cgl+eRvRrOUCYZY4yKtoiyYotc0aQ5V2YKSy8AePDyrevwIbaOCNdKDYAcgOArFvA8MwlWNnZcOB5g/7VvqYO0bVJoyGDLlSDwNYcu0aw0ZF3O1n2Zd3aDMkMRZR5182kkZ3LOxZ2OWJ4k19RKga4plDKwKSKeDA8a465/hSWC7YpODY5ysg3fH3SORHXnSi0Uc+BlgCdzwA4mtvsnsaaVXmn7yCH2Rt4pD7+QrVtLGC2GLeMIebndj761bZQ8RgDDWpLDUeOabl6A5B5Ljsy6eMSvDIrbOp0hxyP8A81pWf8R3CAF0ik6shMbH4bH4Vo3/AGdDdoUuEOobBhsy/wB9K5u67Eu7Yg25Eij7nH4H9KE09jOqtv4ot3OmUyIf649Q+K/tWhH2tZTezLCx6B8H4HFfOkmkglxMCrf1Aj5U/HOr/aQ55E4/Oq6JiO9EsL8A/uGfyrxa34Fip8xXIWV4qjHeeAHFakd/ERhZ/wD1EVLgFm19Vycn3VGqPqf+2sxLxTwnJ/11cToeMn/qpdUO2PGSNfv+5f8Aeq/SIydkkPuApbvY8fzP/XVTcW49qZB6yf70JIBszN9mEA/1Mf0FDkkyPrrtUH3YgB885rPn7R7Pj9q5hz0B1Gs6btyy3EXeSHpGm9PqI2/8SsrNiYYHllHM7nPqf2rB7Z7XubsSI5SGMjJVPtdMnnSDdpXFwxjtoFXfdmbJX15CmEgEgEbEszAAvjct1x08qdIBGCVlOVYgjmDW7Y9tzJhLn61Ov2hWBcW1zaEmaI6P+om6/wC1TBKDgg5B4EVLQzvI2SaMTQPrQ8xxHrREdQCrBFP3u7DVzHZF+9tdJvmN2CuvUE11FxF3cjLnOOFSAzFE0i5juJMf06V/IVEtmxUlppB5mVv0xVuz1JhIzjS3h8qWub8rI0ZBDKcEUldiM28tEVs9+pP3W1HPxNK9wnQA+SitB50ceJMmlWGCcYxWtsVC5t1G4Lg9QcV7TIvAhx8DRfXaoI6b0DBhxnBGD0NXGk8djXiARhvnVDGPssy/MUAE7sGrxs0e2lZF6OP1oAMg6H0qwkPA0BQ6l8sYwbbbyfb51H02POUidfRqWyKgopoEEnvZT7Csp5HVSc8k9xAwks4ZSR7QOD+ho5UDmPeaGzR75KmqWAPnZjbunUShcjfHFhVY21wouoBE4DHEetPzWck7RwQRqkefFITux6ny6UxP2VAoExuktoB4AHzI7nrgefKufqz0nJXkUXv4tWtkDADEbrnI/TblVoEcxv4sPjICtx/XFRcfWXLmKPChRqzxJHE++r2cBJDlDpzndsZqetujoUklZNzHHDaEiOSWYtnW2cKvpwzyzWabg4AKaW6AfKta6e7it2MkwETngHGTz3ArKkt2kulETAGTmTjHqafmjOfZR7JgiC22+B+dMIzMwzx8hRmsXRXIKERIGkLMAdztj16U1Z9kXdx400KmQMsdgDxO1U4STo548sV+myscbTKLdIHdn3yuSSBx0jga7KxtobSMrBE4RwD3crE6fL1pbs6yitoYWaMrcKhViWzjPEDy2pwnccScVvx8VZZy/J+T3/MdBwzHgkQ9Vz+ZryyS5Y5RQOBAXf5VVQW2VCTnc0VYZm8SwHbOxFa0jj7MoXZdxIQTjONs/Co1H7czON+Z2+dG+h3ROpYwMgccUROzrrhqQKc533+VK4oLYqBHnJUkbcqtgcO7Oo5xTi9lTts0mV2xgGiL2O5GXdid98Ypd4+wqTECNYKFNttWTxq67gEBAMYxmnj2bAmO8nVTkHJcCvCHs+NtX0mLIGAA+fypfZEahIosKZGdO56cNvzoixR7AkkbYNGWW030O75+5Ex/SpEqEYS3unA6Jj86zcy+pUDIx49W+AKlrdH30HjueFX1uTtZyZ/rlUVH1x4W9sv4pSfyFT2K6ictkR4k0b4wCaV+jTkaO7X199a2LgcPoq/hiZv1q6xXR2+kED+mAD86pcrRL40Y62tySG0gYP60Q9n3TuxGcEk8DWn9HnJ8c9yR+JV/IVBs4z7Zlf8AHOxo+1h9aM3/AAuf7Rbyzt+dStq0HG6VOoMqitA2dqOMER/EC351RoolHgSNfwxgU+7Y1BCWY873aHltIWx8Ko0UTDwySMR92Fm/MUz9NCOULH04UKafUrFAzvjYFyAaXYroJB0jdlms32+1p0j3gnaiGVVA0WyY5EyD9Kyb2a8Lj6QhjH2ccPjVbeOe4cCOMjkZEGMDz5VpWLJSRqTzNMAjxQkdS5OPhSq3tz2JcI0bBoJRq074G/DfetFHREWMMZGUY8AJNJ9rIZIUl0+FfA4PLpms2/ZokjWTtSy7TVfrBBNjwhzs3lmpJaJijjB5g8/3riXjaJS0ZJTmCOHrT9h25dWoVA+UH2JBqHu5ip6+hnRNbxNun1Z8tx/tWNfJfW129z3DtEBgNEcjA5nHCtG37Zsbk/WqbZzz4offyp5BrGqB1kXkyNmllAYFp/EEMgK3qAFftDpWmhtpxqhmUjof9qLdWVrdjF3aRy+bLg/Eb0i3YFlnME9zARw8WvHx3+dO09iL3FqJE8cSyJ1IDLWbJ2XaHOIgh/oYj5U9/h3aUX/D9oQS9O9Uq3xqSe2EGJrAXCjiY5Ff896pV4YWZf8AhyqSVYn8aBv2qPon/hwn/uX9TT0l4UBE3Z91D5tE2Kp/iFkTjvVXyYkfmKdMVoTa2AG8I/0zkfpQzaIRjuHzy/zPD5VordWLghrpM8sMp/WqmW0HC5U/D96eQtGd9ET7duzHmfpGAfcFqv0OLP8AwkXq0rt+grQM1rnedAPUfvUG4sR7Vxt5Y/en+gwKCyVcFUgX8EP6sTUm1RgQwZx0JwPgMCjm+skbOvUvTO9LXHblrHtHAC34s0qYWGjgOQqLsOAA2FFknhs11kh5seEA7D9/yrLN/f3QAtrWaQHiI4mP6Vb/AATtu8TAsWiDcWmkC/rmn+VsMs3bUa7K3cHBaJTn3Ujd9jxSsZLXEE3NR7D+o5HzFbdl2cYbO3iuJ1LRxqhEYzwHU04ixQnMUahuTN4mHpWNlGN2J2PLGyXfaERiCHKxMd3YcD+H8625JNbljxNWW3uJjnQ2OrbUZhZ9np3l3KuobjP6ClYDVmrJAA6hef8Aua564ufpNzNMmGjLkKfIbZofanbkt830WzUoj7b7FvXoKpDG0UaR7BVGM9aqMayxFs4NWDZqMb7k1RkP4h51QFmeMe0wHrVGkj5N8KgaM40YPmKuCp4ACgAfeDO2/rUlx934GiBejCpKHy91AAPFyQ++p+sPFBj40XBGwPxrwYjqPSgVgwv9QHlioKMPa1MP6TRCM8DVPGPOigsqEgzjT7jmrd3GR4Qo91Q2l9nFUMZGdD+470ws463meFGjKCVsnZTx8s9Ki7Kv3UrGMyg7qnAb8CevlUW4BLZGfAfyrWsY0ktLtpEVjEdKZGcCue20e04JZMLRqc+JQeO/DFGF2Iyo0g6eOTil7z/iJV+yuMDptSelSQCMgGoTfgJUtjt3cQzXLyxAKhwdOeB51aCA3LpGJlhViPGxwCOYB4ZrPjVQxwBTsUjomkHK7+EjIz1wefnTVXkTcpQdYNm6tLDsyASmN7h9YXSzb4PEnHlwztT/AGdf2c1o8ojEWHIKLliOhPLJrm5ppGsMM5OZGz1OkLjJ8smmbAm4jkjm8SIsagcNsj966VyfrB5kuH853Z2XZHaXZ09zJam1mmnQEnC5Gxxge7etpZFH8vsuT1Yov61lfweouexzcT5eYzyRl84JVW8IJ6DlXTRWsGneMH13qHPyzOcUnSEBNPys4E/FP+wqe8uRj/g15bBmrS7qNfZRR7qn0pdiaM9VvHO1yo/BbgfmanuLpiM3N0Rz0hV/StHlVTS7DoR+hFvba5b8VwR+VSOzoPtQxk/1uzU7VGNFsACWMK8I4B6RCiCNYzkORnbCqBVxQpCda78zTywDAKwwS/rmvCKEcviTVRwobMRzpUAfEK/ZX4VBmjXgB7hSTsetQCafUBs3GeFUaVvvUsSetVJPWikAZpnB2ahtdMvtb0M0GTjTAO04ceE4NKSyM2Rk17nXqYzPkZEl1SZxjejtIqRa2dV5At1ofaGyAjjVex0V+zluXGqYlhrO5AB2x0oSBgzb3lyCJ5xHAeq6c+7jTEdpbpH3QWSYf1sQvwFHswJYu8kGpieJpkAcapyeiaQFI2CBS2lANlFJz3P0a4dGTvImJSRG+0K0xvWJ2qMXT48j+Y/QVJSA3dloT6VZs0kGN2HtR+TeXn8ayW7snxDT/Uo2+H7Vo2k8sM4aKRlPlR/4ktoIFt5YYlR5gS+nYE+nCmhsxVU8Y3z+E5okU8sR1DY/eU4PxFJnjngeoo1k7SswkOrHDr8auyTWg7evYjtcuccnAYVpQfxQ5GJreCTzG1c4oDEhgDvVJFAOwopMR16du2EmO9s3j80aml7R7Gl/5rRnzBrhCSoypI99Sk0urGs0uiCzvO8gb/h72Nh+PSRRBE8gwZYXHm4NcVGxbc7mjgkcCR6UvrHZ1jdmK/G1tXz/AEJ+1CbsWE8ezLU5/oWuaE0q8JXH+o1f6ZcrwuJB/qNH1v2KzdPYFmDn/BrXPXux+9W/wO1IH/0i124fVisIX12Btcy/9xrxvLphvczf95o+uXsOx0S9lhNk7Otl/wDLSipZXCnKRRR+YVR+QrkzcTk7zzH/AMw1BZm9p3Pqxo+t+w7HYGCUD626jX1ehstsgzJeRj8O9ciAKpISBxo+r+h2Osa97Ji4ytKfKgP/ABBbQ5+jWmD1auSeWQDAYil2d2O7E0/riFs6O8/iO6lBAmEa9E41kSXMkrFyT5s9CVQI8gb0u7FpcE5FVhaAdsZP833gzhBkk8zkCujIG4yR61zkY02aMuxaYA+YyP3rqb+NIrkrGMA8qmQxbGDuKgnHkaIKgqOGKQA20sMEZoRTHst7j+9Exxr3GgAYJHlRUk3wRiqHgaHkibRnw9KAG9m3z8K9pGKApPdhs75o44UxFSnSqnI4jNEr1MQHwtxFeK7HBqzgYzVATigD/9k="};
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
const FIRMAS_BASE=["firma-1","firma-2","firma-3","firma-4","firma-5"];
const FIRMAS=[...FIRMAS_BASE,"firma-8","firma-9","firma-10","firma-11","firma-12","firma-13","firma-14","firma-15","firma-16","firma-17","firma-18","firma-19","firma-20","firma-21","firma-22"];
const FIRMA_NAMES={"firma-1":"Anillo turquesa","firma-2":"Chevrones de rango","firma-3":"Garras de Talon","firma-4":"Caja legendaria","firma-5":"Alas de valkiria","firma-8":"Escudo de Reinhardt","firma-9":"Shuriken de Genji","firma-10":"Rastro de Tracer","firma-11":"Conejo de D.Va","firma-12":"Luna de Winston","firma-13":"Flecha dragón","firma-14":"Araña de Widowmaker","firma-15":"Ondas de Lúcio","firma-16":"Orbes de Zenyatta","firma-17":"Copo de Mei","firma-18":"Calavera de Sombra","firma-19":"Sombrero Deadlock","firma-20":"Payload","firma-21":"Logo naranja","firma-22":"Cruz de support"};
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
"firma-5":`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 240' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='#0a1428'/><stop offset='.55' stop-color='#16294d'/><stop offset='1' stop-color='#274a7d'/></linearGradient></defs><rect width='800' height='240' fill='url(#g)'/><g fill='none' stroke='#f5e6c4' stroke-linecap='round'><path d='M640 150 Q560 128 512 58' stroke-width='10'/><path d='M646 168 Q578 158 534 104' stroke-width='8' opacity='.75'/><path d='M652 150 Q732 128 780 58' stroke-width='10'/><path d='M646 168 Q714 158 758 104' stroke-width='8' opacity='.75'/></g><g fill='#ffd23f'><path d='M638 84 h16 v22 h22 v16 h-22 v34 h-16 v-34 h-22 v-16 h22 Z'/></g><g fill='#cfe4ff'><circle cx='520' cy='196' r='4'/><circle cx='772' cy='188' r='4'/><rect x='486' y='44' width='9' height='9' transform='rotate(45 490 48)'/></g></svg>`,
"firma-8":`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 240' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='#0d1220'/><stop offset='.55' stop-color='#1a2338'/><stop offset='1' stop-color='#2b3a5c'/></linearGradient></defs><rect width='800' height='240' fill='url(#g)'/><g fill='none' stroke='#c8d6ea' stroke-width='8' stroke-linejoin='round'><path d='M645 34 L724 66 L724 128 Q724 182 645 208 Q566 182 566 128 L566 66 Z'/><path d='M645 58 L700 80 L700 126 Q700 164 645 184 Q590 164 590 126 L590 80 Z' stroke='#7fa8d9' stroke-width='4'/></g><path d='M645 78 L668 122 L645 166 L622 122 Z' fill='#ffb03d'/><path d='M430 240 L560 0 M466 240 L596 0' stroke='#7fa8d9' stroke-width='2' opacity='.16'/><g fill='#c8d6ea'><circle cx='522' cy='56' r='4'/><rect x='764' y='192' width='9' height='9' transform='rotate(45 768 196)'/><g transform='translate(645 120) scale(.72) translate(-645 -120)'></g></g></svg>`,
"firma-9":`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 240' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='#07140c'/><stop offset='.55' stop-color='#0d2a18'/><stop offset='1' stop-color='#14532d'/></linearGradient></defs><rect width='800' height='240' fill='url(#g)'/><path d='M645 120 L628 52 Q660 66 662 104 Q652 118 645 120Z' fill='#7ee787' transform='rotate(0 645 120)'/><path d='M645 120 L628 52 Q660 66 662 104 Q652 118 645 120Z' fill='#7ee787' transform='rotate(120 645 120)'/><path d='M645 120 L628 52 Q660 66 662 104 Q652 118 645 120Z' fill='#7ee787' transform='rotate(240 645 120)'/><circle cx='645' cy='120' r='17' fill='#0d2a18' stroke='#7ee787' stroke-width='5'/><path d='M430 240 L560 0 M466 240 L596 0' stroke='#7ee787' stroke-width='2' opacity='.16'/><g fill='#b7f4c0'><circle cx='522' cy='56' r='4'/><rect x='764' y='192' width='9' height='9' transform='rotate(45 768 196)'/><g transform='translate(645 120) scale(.72) translate(-645 -120)'></g></g></svg>`,
"firma-10":`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 240' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='#120d18'/><stop offset='.55' stop-color='#241433'/><stop offset='1' stop-color='#3b1d52'/></linearGradient></defs><rect width='800' height='240' fill='url(#g)'/><g stroke='#ff9f43' stroke-width='9' stroke-linecap='round'><path d='M470 84 H566'/><path d='M452 120 H552' opacity='.75'/><path d='M470 156 H566' opacity='.5'/></g><circle cx='652' cy='120' r='74' fill='none' stroke='#e8f4ff' stroke-width='10'/><path d='M652 120 L652 76 M652 120 L688 140' stroke='#ff9f43' stroke-width='10' stroke-linecap='round'/><circle cx='652' cy='120' r='9' fill='#e8f4ff'/><g fill='#ffd9ae'><circle cx='522' cy='56' r='4'/><rect x='764' y='192' width='9' height='9' transform='rotate(45 768 196)'/><g transform='translate(645 120) scale(.72) translate(-645 -120)'></g></g></svg>`,
"firma-11":`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 240' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='#180a14'/><stop offset='.55' stop-color='#33102a'/><stop offset='1' stop-color='#52163f'/></linearGradient></defs><rect width='800' height='240' fill='url(#g)'/><g fill='#ff8fc7'><path d='M606 108 Q586 30 618 22 Q642 30 630 104Z'/><path d='M684 108 Q704 30 672 22 Q648 30 660 104Z'/></g><g fill='#ffd3e8'><path d='M612 96 Q602 46 618 40 Q630 48 622 94Z'/><path d='M678 96 Q688 46 672 40 Q660 48 668 94Z'/></g><ellipse cx='645' cy='150' rx='62' ry='52' fill='#ff8fc7'/><circle cx='622' cy='144' r='7' fill='#33102a'/><circle cx='668' cy='144' r='7' fill='#33102a'/><path d='M636 166 Q645 174 654 166' stroke='#33102a' stroke-width='5' fill='none' stroke-linecap='round'/><path d='M430 240 L560 0 M466 240 L596 0' stroke='#ff8fc7' stroke-width='2' opacity='.16'/><g fill='#ffd3e8'><circle cx='522' cy='56' r='4'/><rect x='764' y='192' width='9' height='9' transform='rotate(45 768 196)'/><g transform='translate(645 120) scale(.72) translate(-645 -120)'></g></g></svg>`,
"firma-12":`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 240' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='#0a0f1e'/><stop offset='.55' stop-color='#16223f'/><stop offset='1' stop-color='#24365e'/></linearGradient></defs><rect width='800' height='240' fill='url(#g)'/><path d='M690 44 A82 82 0 1 0 690 196 A64 64 0 1 1 690 44Z' fill='#f2e3b3'/><g fill='#dbe9ff'><circle cx='540' cy='60' r='4'/><circle cx='756' cy='70' r='5'/><circle cx='730' cy='188' r='4'/><rect x='500' y='170' width='10' height='10' transform='rotate(45 505 175)'/><g transform='translate(645 120) scale(.72) translate(-645 -120)'></g><path d='M430 240 L560 0 M466 240 L596 0' stroke='#8fb3e8' stroke-width='2' opacity='.16'/></g></svg>`,
"firma-13":`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 240' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='#081018'/><stop offset='.55' stop-color='#0f2c3d'/><stop offset='1' stop-color='#164e63'/></linearGradient></defs><rect width='800' height='240' fill='url(#g)'/><path d='M520 176 Q600 60 700 92 Q770 114 742 176 Q722 218 668 202' fill='none' stroke='#38bdf8' stroke-width='11' stroke-linecap='round'/><path d='M520 196 Q610 96 700 122' fill='none' stroke='#7dd3fc' stroke-width='6' stroke-linecap='round' opacity='.7'/><g stroke='#e0f2fe' stroke-width='8' stroke-linecap='round'><path d='M560 190 L716 66'/></g><path d='M716 66 L682 70 L706 96Z' fill='#e0f2fe'/><path d='M560 190 L590 186 L572 162Z' fill='#38bdf8'/><g fill='#bae6fd'><circle cx='522' cy='56' r='4'/><rect x='764' y='192' width='9' height='9' transform='rotate(45 768 196)'/><g transform='translate(645 120) scale(.72) translate(-645 -120)'></g></g></svg>`,
"firma-14":`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 240' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='#12081c'/><stop offset='.55' stop-color='#241038'/><stop offset='1' stop-color='#3b1554'/></linearGradient></defs><rect width='800' height='240' fill='url(#g)'/><path d='M645 94 Q575 40 541 31.60000000000001' fill='none' stroke='#c084fc' stroke-width='7' stroke-linecap='round'/><path d='M645 111 Q575 74 541 89.4' fill='none' stroke='#c084fc' stroke-width='7' stroke-linecap='round'/><path d='M645 129 Q575 110 541 150.6' fill='none' stroke='#c084fc' stroke-width='7' stroke-linecap='round'/><path d='M645 146 Q575 144 541 208.39999999999998' fill='none' stroke='#c084fc' stroke-width='7' stroke-linecap='round'/><path d='M645 94 Q715 40 749 31.60000000000001' fill='none' stroke='#c084fc' stroke-width='7' stroke-linecap='round'/><path d='M645 111 Q715 74 749 89.4' fill='none' stroke='#c084fc' stroke-width='7' stroke-linecap='round'/><path d='M645 129 Q715 110 749 150.6' fill='none' stroke='#c084fc' stroke-width='7' stroke-linecap='round'/><path d='M645 146 Q715 144 749 208.39999999999998' fill='none' stroke='#c084fc' stroke-width='7' stroke-linecap='round'/><ellipse cx='645' cy='132' rx='34' ry='46' fill='#7c3aed'/><circle cx='645' cy='84' r='20' fill='#a855f7'/><circle cx='638' cy='80' r='4' fill='#ff4655'/><circle cx='652' cy='80' r='4' fill='#ff4655'/><g fill='#e9d5ff'><circle cx='522' cy='56' r='4'/><rect x='764' y='192' width='9' height='9' transform='rotate(45 768 196)'/><g transform='translate(645 120) scale(.72) translate(-645 -120)'></g></g></svg>`,
"firma-15":`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 240' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='#07150f'/><stop offset='.55' stop-color='#0c2b1c'/><stop offset='1' stop-color='#14532d'/></linearGradient></defs><rect width='800' height='240' fill='url(#g)'/><path d='M607 120 A38 38 0 0 1 683 120' fill='none' stroke='#4ade80' stroke-width='10' stroke-linecap='round' opacity='1'/><path d='M607 138 A38 38 0 0 0 683 138' fill='none' stroke='#facc15' stroke-width='8' stroke-linecap='round' opacity='0.8'/><path d='M583 120 A62 62 0 0 1 707 120' fill='none' stroke='#4ade80' stroke-width='10' stroke-linecap='round' opacity='0.75'/><path d='M583 138 A62 62 0 0 0 707 138' fill='none' stroke='#facc15' stroke-width='8' stroke-linecap='round' opacity='0.6000000000000001'/><path d='M559 120 A86 86 0 0 1 731 120' fill='none' stroke='#4ade80' stroke-width='10' stroke-linecap='round' opacity='0.5'/><path d='M559 138 A86 86 0 0 0 731 138' fill='none' stroke='#facc15' stroke-width='8' stroke-linecap='round' opacity='0.4'/><circle cx='645' cy='129' r='13' fill='#eafff1'/><g fill='#bbf7d0'><circle cx='522' cy='56' r='4'/><rect x='764' y='192' width='9' height='9' transform='rotate(45 768 196)'/><g transform='translate(645 120) scale(.72) translate(-645 -120)'></g></g></svg>`,
"firma-16":`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 240' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='#161006'/><stop offset='.55' stop-color='#2c1f08'/><stop offset='1' stop-color='#453008'/></linearGradient></defs><rect width='800' height='240' fill='url(#g)'/><circle cx='645' cy='48' r='15' fill='#fbbf24' opacity='0.55'/><circle cx='691' cy='65' r='15' fill='#fbbf24' opacity='0.60'/><circle cx='716' cy='107' r='15' fill='#fbbf24' opacity='0.65'/><circle cx='707' cy='156' r='15' fill='#fbbf24' opacity='0.70'/><circle cx='670' cy='188' r='15' fill='#fbbf24' opacity='0.75'/><circle cx='620' cy='188' r='15' fill='#fbbf24' opacity='0.80'/><circle cx='583' cy='156' r='15' fill='#fbbf24' opacity='0.85'/><circle cx='574' cy='107' r='15' fill='#fbbf24' opacity='0.90'/><circle cx='599' cy='65' r='15' fill='#fbbf24' opacity='0.95'/><circle cx='645' cy='120' r='30' fill='none' stroke='#fde68a' stroke-width='5'/><circle cx='645' cy='120' r='10' fill='#fde68a'/><g fill='#fde68a'><circle cx='522' cy='56' r='4'/><rect x='764' y='192' width='9' height='9' transform='rotate(45 768 196)'/><g transform='translate(645 120) scale(.72) translate(-645 -120)'></g></g></svg>`,
"firma-17":`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 240' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='#08141c'/><stop offset='.55' stop-color='#0f2c3d'/><stop offset='1' stop-color='#155e75'/></linearGradient></defs><rect width='800' height='240' fill='url(#g)'/><g transform='rotate(0 645 120)' stroke='#a5f3fc' stroke-width='8' stroke-linecap='round'><path d='M645 44 V196'/><path d='M645 66 L622 48 M645 66 L668 48 M645 174 L622 192 M645 174 L668 192'/></g><g transform='rotate(30 645 120)' stroke='#a5f3fc' stroke-width='8' stroke-linecap='round'><path d='M645 44 V196'/><path d='M645 66 L622 48 M645 66 L668 48 M645 174 L622 192 M645 174 L668 192'/></g><g transform='rotate(60 645 120)' stroke='#a5f3fc' stroke-width='8' stroke-linecap='round'><path d='M645 44 V196'/><path d='M645 66 L622 48 M645 66 L668 48 M645 174 L622 192 M645 174 L668 192'/></g><g transform='rotate(90 645 120)' stroke='#a5f3fc' stroke-width='8' stroke-linecap='round'><path d='M645 44 V196'/><path d='M645 66 L622 48 M645 66 L668 48 M645 174 L622 192 M645 174 L668 192'/></g><g transform='rotate(120 645 120)' stroke='#a5f3fc' stroke-width='8' stroke-linecap='round'><path d='M645 44 V196'/><path d='M645 66 L622 48 M645 66 L668 48 M645 174 L622 192 M645 174 L668 192'/></g><g transform='rotate(150 645 120)' stroke='#a5f3fc' stroke-width='8' stroke-linecap='round'><path d='M645 44 V196'/><path d='M645 66 L622 48 M645 66 L668 48 M645 174 L622 192 M645 174 L668 192'/></g><circle cx='645' cy='120' r='13' fill='#ecfeff'/><g fill='#cffafe'><circle cx='522' cy='56' r='4'/><rect x='764' y='192' width='9' height='9' transform='rotate(45 768 196)'/><g transform='translate(645 120) scale(.72) translate(-645 -120)'></g></g></svg>`,
"firma-18":`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 240' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='#14071c'/><stop offset='.55' stop-color='#2a0a3d'/><stop offset='1' stop-color='#45125e'/></linearGradient></defs><rect width='800' height='240' fill='url(#g)'/><path d='M592 118 Q592 52 645 52 Q698 52 698 118 Q698 150 678 160 L678 188 L612 188 L612 160 Q592 150 592 118Z' fill='#e9d5ff'/><circle cx='620' cy='118' r='15' fill='#2a0a3d'/><circle cx='670' cy='118' r='15' fill='#2a0a3d'/><path d='M645 132 L634 154 H656Z' fill='#2a0a3d'/><g stroke='#2a0a3d' stroke-width='6'><path d='M628 188 V168 M645 188 V168 M662 188 V168'/></g><g fill='#ff5c8a'><rect x='548' y='78' width='52' height='9'/><rect x='692' y='140' width='58' height='9'/><rect x='566' y='168' width='38' height='8' opacity='.7'/></g><g fill='#f5d0fe'><circle cx='522' cy='56' r='4'/><rect x='764' y='192' width='9' height='9' transform='rotate(45 768 196)'/><g transform='translate(645 120) scale(.72) translate(-645 -120)'></g></g></svg>`,
"firma-19":`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 240' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='#171008'/><stop offset='.55' stop-color='#2e1d0c'/><stop offset='1' stop-color='#4a2c10'/></linearGradient></defs><rect width='800' height='240' fill='url(#g)'/><ellipse cx='645' cy='158' rx='118' ry='26' fill='#b45309'/><path d='M588 158 Q592 84 645 80 Q698 84 702 158 Q645 140 588 158Z' fill='#d97706'/><path d='M590 146 Q645 128 700 146 L702 158 Q645 140 588 158Z' fill='#7f1d1d'/><rect x='632' y='118' width='26' height='20' rx='4' fill='#fbbf24'/><path d='M430 240 L560 0 M466 240 L596 0' stroke='#d97706' stroke-width='2' opacity='.16'/><g fill='#fde68a'><circle cx='522' cy='56' r='4'/><rect x='764' y='192' width='9' height='9' transform='rotate(45 768 196)'/><g transform='translate(645 120) scale(.72) translate(-645 -120)'></g></g></svg>`,
"firma-20":`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 240' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='#0d1218'/><stop offset='.55' stop-color='#1c2a38'/><stop offset='1' stop-color='#2c4258'/></linearGradient></defs><rect width='800' height='240' fill='url(#g)'/><path d='M528 196 H762' stroke='#94a3b8' stroke-width='6'/><rect x='566' y='92' width='158' height='78' rx='10' fill='#f97316'/><rect x='566' y='92' width='158' height='26' rx='10' fill='#fdba74'/><path d='M645 128 L676 150 L645 172 L614 150Z' fill='#fff7ed'/><circle cx='606' cy='188' r='17' fill='#334155' stroke='#cbd5e1' stroke-width='6'/><circle cx='690' cy='188' r='17' fill='#334155' stroke='#cbd5e1' stroke-width='6'/><path d='M724 120 H762 M744 104 L764 120 L744 136' stroke='#4ade80' stroke-width='9' fill='none' stroke-linecap='round'/><g fill='#e2e8f0'><circle cx='522' cy='56' r='4'/><rect x='764' y='192' width='9' height='9' transform='rotate(45 768 196)'/><g transform='translate(645 120) scale(.72) translate(-645 -120)'></g></g></svg>`,
"firma-21":`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 240' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='#160d05'/><stop offset='.55' stop-color='#2c1807'/><stop offset='1' stop-color='#4a2405'/></linearGradient></defs><rect width='800' height='240' fill='url(#g)'/><g fill='none' stroke='#ff7a1a'><circle cx='645' cy='120' r='82' stroke-width='11' stroke-dasharray='430 86' transform='rotate(38 645 120)'/><circle cx='645' cy='120' r='60' stroke-width='2' opacity='.45'/></g><polygon points='598,158 645,74 692,158 645,130' fill='#ff7a1a'/><path d='M430 240 L560 0 M466 240 L596 0' stroke='#ff7a1a' stroke-width='2' opacity='.16'/><g fill='#ffd9ae'><circle cx='522' cy='56' r='4'/><rect x='764' y='192' width='9' height='9' transform='rotate(45 768 196)'/><g transform='translate(645 120) scale(.72) translate(-645 -120)'></g></g></svg>`,
"firma-22":`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 240' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='#07150f'/><stop offset='.55' stop-color='#0c2b1c'/><stop offset='1' stop-color='#14532d'/></linearGradient></defs><rect width='800' height='240' fill='url(#g)'/><circle cx='645' cy='120' r='80' fill='none' stroke='#4ade80' stroke-width='7' opacity='.9'/><circle cx='645' cy='120' r='64' fill='none' stroke='#4ade80' stroke-width='2' opacity='.4'/><path d='M628 72 h34 v31 h31 v34 h-31 v31 h-34 v-31 h-31 v-34 h31Z' fill='#eafff1'/><path d='M430 240 L560 0 M466 240 L596 0' stroke='#4ade80' stroke-width='2' opacity='.16'/><g fill='#bbf7d0'><circle cx='522' cy='56' r='4'/><rect x='764' y='192' width='9' height='9' transform='rotate(45 768 196)'/><g transform='translate(645 120) scale(.72) translate(-645 -120)'></g></g></svg>`};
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
  <label>Firma de fondo <button type="button" class="firma-more" onclick="openFirmaPicker('${kind}')">(más...)</button></label>
  <div class="sub-firmas"><button type="button" class="sub-firma-none ${!draft.firma?"on":""}"
    onclick="setSubDraft('${kind}','firma','')">Sin firma</button>
   ${(()=>{const sel=normFirma(draft.firma);return sel&&!FIRMAS_BASE.includes(sel)?[...FIRMAS_BASE.slice(0,4),sel]:FIRMAS_BASE})().map(f=>`<button type="button" class="sub-firma ${normFirma(draft.firma)===f?"on":""}"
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
/* Ventana con las 20 firmas. Capa propia sobre el modal existente
   para no perder el formulario de equipo que hay debajo. */
function openFirmaPicker(kind){
 closeFirmaPicker();
 const d=kind==="team"?teamSubDraft:profileDraft;
 const cur=normFirma(d?.firma||"");
 const el=document.createElement("div");
 el.id="firma-modal";el.className="modal on firma-modal";
 el.innerHTML=`<div class="mbox firma-mbox"><h2>Firma de fondo</h2>
  <p class="mut">Elige una de las 20 firmas. Se aplica a tu ${kind==="team"?"equipo":"tarjeta"} con el nombre a la izquierda.</p>
  <div class="sub-firmas firma-grid">
   ${FIRMAS.map(f=>`<button type="button" class="sub-firma ${cur===f?"on":""}"
    onclick="pickFirma('${kind}','${f}')" title="${FIRMA_NAMES[f]}"><span class="sub-firma-art" style="${firmaStyle(f)}"></span><span class="sub-firma-name">${FIRMA_NAMES[f]}</span></button>`).join("")}
  </div>
  <div class="row"><button type="button" class="btn ghost" onclick="pickFirma('${kind}','')">Sin firma</button>
  <button type="button" class="btn" onclick="closeFirmaPicker()">Cerrar</button></div></div>`;
 el.addEventListener("click",e=>{if(e.target===el)closeFirmaPicker()});
 document.body.appendChild(el);
}
function closeFirmaPicker(){document.querySelector("#firma-modal")?.remove()}
function pickFirma(kind,f){closeFirmaPicker();setSubDraft(kind,"firma",f)}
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
   <button type="button" class="brandrow brandbtn" onclick="go(isAdmin()?'panel':'inicio')"
    title="${isAdmin()?"Panel de administrador":"Ir a Inicio"}">
    <span class="hero-logo-wrap"><img class="hero-logo" src="assets/logo.png" alt="MaykzzzPlay">${madridDay()<="2027-01-06"?`<svg class="hero-hat" viewBox="0 0 100 80" aria-hidden="true"><path d="M14 66 Q20 18 58 8 Q86 2 92 22 Q94 34 82 38 Q60 30 44 44 Q30 56 28 66 Z" fill="#d7263d"/><circle cx="90" cy="24" r="11" fill="#fff"/><rect x="8" y="60" width="58" height="15" rx="7.5" fill="#fff" transform="rotate(-7 37 67)"/></svg>`:""}</span>
    <span><span class="brandname">MAYKZZZ<span>PLAY</span></span>
    <span class="brandtag">Guías y directos de Overwatch. Sígueme en:</span></span>
   </button>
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
 const navTabs=isAdmin()?[...TABS,["heroes","🦸","#ff8a3d","Héroes 🔒"]]:TABS;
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
   quote:"Mira bien la foto: empieza con mucho zoom y cada fallo aleja la cámara. ¿Qué mapa es?",
   hints:[]};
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
   :c.type==="mapa"
   ?`<div class="map-answer"><img src="${MAP_IMAGES[c.answer]||""}" alt="${esc(c.answer)}"><div><b>${esc(c.answer)}</b></div></div>`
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
   :c.type==="mapa"
   ?(()=>{const lv=Math.min(4,st.attempts.length),zooms=[4.2,3.1,2.3,1.65,1.15];
     const fr=seeded(c.day+"-mapa-"+c.answer,1000),fx=32+fr()%37,fy=32+fr()%37;
     const from=lv?zooms[lv-1]:zooms[0];
     return `<div class="map-zoom-box"><img src="${MAP_IMAGES[c.answer]||""}" alt="Foto de un mapa de Overwatch con zoom"
      style="--mz-from:${from};--mz-to:${zooms[lv]};transform-origin:${fx}% ${fy}%"></div>
     <p class="small">${lv>=4?"Último intento: la cámara ya se ha alejado del todo.":"Intento "+(lv+1)+" de 5. Si fallas, la cámara se aleja un poco más."}</p>`})()
   :c.type==="categorias"?categoryRowsHtml(c,st):"";
  body=`<div class="quote">${esc(c.quote)}</div>${visual}
   ${c.type==="categorias"?classicClueHtml(c,st):c.hints.map((hint,i)=>i<shown
     ?(hint[0]==="Imagen"&&c.type==="mapa"
       ?`<div class="hint-row map-hint"><span class="bulb">💡</span><span class="hlab">Imagen</span><img class="map-hint-img" src="${MAP_IMAGES[c.answer]||""}" alt="Foto del mapa a adivinar"></div>`
       :`<div class="hint-row"><span class="bulb">💡</span><span class="hlab">${hint[0]}</span><span>${esc(hint[1])}</span></div>`)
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
   <p class="small">${c.type==="mapa"?"Tienes 5 intentos. Sin pistas de letras: cada fallo aleja la cámara.":"Tienes 5 intentos. Cada fallo desbloquea una pista."}</p>`}`;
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
const RARITIES=[["comun","Común",65,"#9fb3c8",30],["rara","Rara",26,"#3fa9f5",60],
 ["epica","Épica",7,"#b98cff",100],["legendaria","Legendaria",1.5,"#ffd23f",200],
 ["arte","Arte completo",0.5,"#ff7ab6",300]];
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
  y todos los héroes con la misma probabilidad: común 65 %, rara 26 %, épica 7 %, legendaria 1,5 % y arte completo 0,5 %. Las duplicadas dan créditos para crear la carta que te falte.</p>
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
 showChristmasIfDue();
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

/* Tarjeta de Navidad 2026: una sola vez por navegador, hasta el
   27 de diciembre (ese día ya no se muestra a nadie). La de
   bienvenida no se toca: si sale, esta espera a que se cierre. */
const XMAS_KEY="maykzzzplay-navidad-2026-vista";
function closeChristmas(){
 try{localStorage.setItem(XMAS_KEY,"1")}catch(e){}
 document.querySelector("#christmasOverlay")?.remove();
}
function showChristmasIfDue(){
 if(madridDay()>="2026-12-27")return;
 try{if(localStorage.getItem(XMAS_KEY))return}catch(e){return}
 if(document.querySelector("#christmasOverlay"))return;
 if(document.querySelector("#welcomeOverlay"))return;
 const ov=document.createElement("div");
 ov.id="christmasOverlay";ov.className="welcome-overlay xmas-overlay";
 ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");
 ov.setAttribute("aria-label","Feliz Navidad");
 ov.innerHTML=`<div class="welcome-card xmas-card">
  <button class="welcome-x" onclick="closeChristmas()" aria-label="Cerrar">✕</button>
  <div class="xmas-logo-wrap">
   <img class="welcome-logo" src="assets/logo.png" alt="MaykzzzPlay">
   <svg class="xmas-hat" viewBox="0 0 100 80" aria-hidden="true">
    <path d="M14 66 Q20 18 58 8 Q86 2 92 22 Q94 34 82 38 Q60 30 44 44 Q30 56 28 66 Z" fill="#d7263d"/>
    <circle cx="90" cy="24" r="11" fill="#fff"/>
    <rect x="8" y="60" width="58" height="15" rx="7.5" fill="#fff" transform="rotate(-7 37 67)"/>
   </svg>
  </div>
  <div class="welcome-kicker">🎄 MaykzzzPlay 🎄</div>
  <h2 class="welcome-title">¡FELIZ NAVIDAD,<br><span class="welcome-brand">FAMILIA!</span></h2>
  <p class="welcome-text">Quería daros las gracias de corazón por todo el apoyo que está
   recibiendo la página y ver cómo crece cada día gracias a vosotros. 🧡</p>
  <p class="welcome-text" style="margin-top:12px">Esto no lo hago yo solo: <b>la página es vuestra también</b>.
   En Discord podéis proponer todas las ideas que se os ocurran, y entre todos haremos que esta sea
   <b>la mejor página de Overwatch</b>. 🛡️🎮</p>
  <p class="welcome-text" style="margin-top:12px">Os quiero, familia. ¡Nos vemos en directo! 🎅🎁</p>
  <div class="xmas-btns">
   <a class="btn xmas-discord" href="https://discord.gg/5c9yYcn3Sb" target="_blank" rel="noopener"
    onclick="closeChristmas()">${SOC_DC} Entrar al Discord</a>
   <button class="btn welcome-btn" onclick="closeChristmas()">¡A jugar! 🎮</button>
  </div>
 </div>`;
 ov.addEventListener("click",e=>{if(e.target===ov)closeChristmas()});
 document.body.appendChild(ov);
 ov.querySelector(".xmas-discord")?.focus();
}

/* Tema navideño temporal: no cambia botones ni estructura, solo
   nieve cayendo, escarcha en los bordes y luces suaves. Se apaga
   solo el 7 de enero de 2027. */
function initChristmasTheme(){
 if(madridDay()>"2027-01-06")return;
 document.body.classList.add("xmas-theme");
 if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const cv=document.createElement("canvas");
 cv.id="snowCanvas";cv.setAttribute("aria-hidden","true");
 document.body.appendChild(cv);
 const ctx=cv.getContext("2d");
 let W,H,flakes=[];
 function resize(){
  W=cv.width=innerWidth;H=cv.height=innerHeight;
  const n=Math.min(140,Math.max(50,Math.floor(W/11)));
  flakes=Array.from({length:n},()=>({
   x:Math.random()*W,y:Math.random()*H,r:.8+Math.random()*2.6,
   s:.35+Math.random()*1.05,ph:Math.random()*Math.PI*2,
   sw:.3+Math.random()*.9,o:.35+Math.random()*.6}));
 }
 resize();addEventListener("resize",resize);
 let last=0;
 function frame(t){
  if(t-last>33){
   last=t;ctx.clearRect(0,0,W,H);
   for(const f of flakes){
    f.y+=f.s;f.ph+=.012;f.x+=Math.sin(f.ph)*f.sw*.35;
    if(f.y>H+6){f.y=-6;f.x=Math.random()*W}
    if(f.x>W+6)f.x=-6;if(f.x<-6)f.x=W+6;
    ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);
    ctx.fillStyle=`rgba(255,255,255,${f.o})`;ctx.fill();
   }
  }
  requestAnimationFrame(frame);
 }
 requestAnimationFrame(frame);
}

/* ---------------- ARRANQUE ---------------- */
renderChrome();
showWelcomeIfFirst();
showChristmasIfDue();
initChristmasTheme();
VIEWS.inicio();
loadAuth().then(()=>{pullShared();loadFriends();loadDuoMatches();syncTier();loadCommunityTier();fetchMembers().then(()=>renderChrome()).catch(()=>{})});
sharedPullTimer=setInterval(()=>{pullShared();loadFriends();loadDuoMatches()},20000);
setInterval(refreshFlashCount,20000);
document.addEventListener("visibilitychange",()=>{
 if(document.visibilityState==="visible")refreshFlashCount()});
tickCountdowns();
addEventListener("resize",()=>renderChrome());
