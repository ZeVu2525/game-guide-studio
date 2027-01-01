/* 版は data/game.js の GAME.cache と同じ文字列にする。importScripts は使わない。 */
const CACHE = "game-guide-studio-v36";
const CORE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./favicon.svg",
  "./theme/zelda/parchment.svg",
  "./theme/zelda/grass.svg",
  "./theme/zelda/hills.svg",
  "./theme/zelda/triforce.svg",
  "./theme/zelda/link.svg",
  "./theme/zelda/link-walk.svg",
  "./theme/zelda/hud.svg",
  "./theme/zelda/heart.svg",
  "./theme/zelda/heart-half.svg",
  "./theme/zelda/heart-empty.svg",
  "./theme/zelda/heart-container.svg",
  "./theme/zelda/rupee-green.svg",
  "./theme/zelda/rupee-blue.svg",
  "./theme/zelda/rupee-red.svg",
  "./theme/zelda/sword.svg",
  "./theme/zelda/shield.svg",
  "./theme/zelda/bow.svg",
  "./theme/zelda/bomb.svg",
  "./theme/zelda/lamp.svg",
  "./theme/zelda/bottle.svg",
  "./theme/zelda/key.svg",
  "./theme/zelda/big-key.svg",
  "./theme/zelda/map.svg",
  "./theme/zelda/compass.svg",
  "./theme/zelda/flourish.svg",
  "./theme-zelda.js",
  "./theme/zelda/link-ready.svg",
  "./theme/zelda/link-guard.svg",
  "./theme/zelda/npc-fairy.svg",
  "./theme/zelda/npc-elder.svg",
  "./theme/zelda/npc-shop.svg",
  "./theme/zelda/boomerang.svg",
  "./theme/zelda/enemy-small.svg",
  "./theme/zelda/enemy-ranged.svg",
  "./theme/zelda/enemy-soldier.svg",
  "./theme/zelda/enemy-flying.svg",
  "./theme/zelda/boss.svg",
  "./theme/zelda/boss-final.svg",
  "./theme/zelda/emblem.svg",
  "./theme/zelda/icon-arms.svg",
  "./theme/zelda/icon-medal.svg",
  "./theme/zelda/icon-path.svg",
  "./theme/zelda/icon-pouch.svg",
  "./theme/zelda/icon-scroll.svg",
  "./theme/zelda/logo.svg",
  "./theme/zelda/dungeon.svg",
  "./theme/zelda/vine.svg",
  "./theme/zelda-nes/link-ready.svg",
  "./theme/zelda-nes/link-guard.svg",
  "./theme/zelda-nes/npc-fairy.svg",
  "./theme/zelda-nes/npc-elder.svg",
  "./theme/zelda-nes/npc-shop.svg",
  "./theme/zelda-nes/boomerang.svg",
  "./theme/zelda-nes/enemy-small.svg",
  "./theme/zelda-nes/enemy-ranged.svg",
  "./theme/zelda-nes/enemy-soldier.svg",
  "./theme/zelda-nes/enemy-flying.svg",
  "./theme/zelda-nes/boss.svg",
  "./theme/zelda-nes/boss-final.svg",
  "./theme/zelda-nes/emblem.svg",
  "./theme/zelda-nes/icon-arms.svg",
  "./theme/zelda-nes/icon-medal.svg",
  "./theme/zelda-nes/icon-path.svg",
  "./theme/zelda-nes/icon-pouch.svg",
  "./theme/zelda-nes/icon-scroll.svg",
  "./theme/zelda-nes/logo.svg",
  "./theme/zelda-nes/dungeon.svg",
  "./theme/zelda-nes/vine.svg",
  "./theme/zelda-2/link-ready.svg",
  "./theme/zelda-2/link-guard.svg",
  "./theme/zelda-2/npc-fairy.svg",
  "./theme/zelda-2/npc-elder.svg",
  "./theme/zelda-2/npc-shop.svg",
  "./theme/zelda-2/boomerang.svg",
  "./theme/zelda-2/enemy-small.svg",
  "./theme/zelda-2/enemy-ranged.svg",
  "./theme/zelda-2/enemy-soldier.svg",
  "./theme/zelda-2/enemy-flying.svg",
  "./theme/zelda-2/boss.svg",
  "./theme/zelda-2/boss-final.svg",
  "./theme/zelda-2/emblem.svg",
  "./theme/zelda-2/icon-arms.svg",
  "./theme/zelda-2/icon-medal.svg",
  "./theme/zelda-2/icon-path.svg",
  "./theme/zelda-2/icon-pouch.svg",
  "./theme/zelda-2/icon-scroll.svg",
  "./theme/zelda-2/logo.svg",
  "./theme/zelda-2/dungeon.svg",
  "./theme/zelda-2/vine.svg",
  "./theme/zelda-awakening/link-ready.svg",
  "./theme/zelda-awakening/link-guard.svg",
  "./theme/zelda-awakening/npc-fairy.svg",
  "./theme/zelda-awakening/npc-elder.svg",
  "./theme/zelda-awakening/npc-shop.svg",
  "./theme/zelda-awakening/boomerang.svg",
  "./theme/zelda-awakening/enemy-small.svg",
  "./theme/zelda-awakening/enemy-ranged.svg",
  "./theme/zelda-awakening/enemy-soldier.svg",
  "./theme/zelda-awakening/enemy-flying.svg",
  "./theme/zelda-awakening/boss.svg",
  "./theme/zelda-awakening/boss-final.svg",
  "./theme/zelda-awakening/emblem.svg",
  "./theme/zelda-awakening/icon-arms.svg",
  "./theme/zelda-awakening/icon-medal.svg",
  "./theme/zelda-awakening/icon-path.svg",
  "./theme/zelda-awakening/icon-pouch.svg",
  "./theme/zelda-awakening/icon-scroll.svg",
  "./theme/zelda-awakening/logo.svg",
  "./theme/zelda-awakening/dungeon.svg",
  "./theme/zelda-awakening/vine.svg",
  "./theme/zelda-nes/parchment.svg",
  "./theme/zelda-nes/grass.svg",
  "./theme/zelda-nes/hills.svg",
  "./theme/zelda-nes/triforce.svg",
  "./theme/zelda-nes/link.svg",
  "./theme/zelda-nes/link-walk.svg",
  "./theme/zelda-nes/hud.svg",
  "./theme/zelda-nes/heart.svg",
  "./theme/zelda-nes/heart-half.svg",
  "./theme/zelda-nes/heart-empty.svg",
  "./theme/zelda-nes/heart-container.svg",
  "./theme/zelda-nes/rupee-green.svg",
  "./theme/zelda-nes/rupee-blue.svg",
  "./theme/zelda-nes/rupee-red.svg",
  "./theme/zelda-nes/sword.svg",
  "./theme/zelda-nes/shield.svg",
  "./theme/zelda-nes/bow.svg",
  "./theme/zelda-nes/bomb.svg",
  "./theme/zelda-nes/lamp.svg",
  "./theme/zelda-nes/bottle.svg",
  "./theme/zelda-nes/key.svg",
  "./theme/zelda-nes/big-key.svg",
  "./theme/zelda-nes/map.svg",
  "./theme/zelda-nes/compass.svg",
  "./theme/zelda-nes/flourish.svg",
  "./theme/zelda-2/parchment.svg",
  "./theme/zelda-2/grass.svg",
  "./theme/zelda-2/hills.svg",
  "./theme/zelda-2/triforce.svg",
  "./theme/zelda-2/link.svg",
  "./theme/zelda-2/link-walk.svg",
  "./theme/zelda-2/hud.svg",
  "./theme/zelda-2/heart.svg",
  "./theme/zelda-2/heart-half.svg",
  "./theme/zelda-2/heart-empty.svg",
  "./theme/zelda-2/heart-container.svg",
  "./theme/zelda-2/rupee-green.svg",
  "./theme/zelda-2/rupee-blue.svg",
  "./theme/zelda-2/rupee-red.svg",
  "./theme/zelda-2/sword.svg",
  "./theme/zelda-2/shield.svg",
  "./theme/zelda-2/bow.svg",
  "./theme/zelda-2/bomb.svg",
  "./theme/zelda-2/lamp.svg",
  "./theme/zelda-2/bottle.svg",
  "./theme/zelda-2/key.svg",
  "./theme/zelda-2/big-key.svg",
  "./theme/zelda-2/map.svg",
  "./theme/zelda-2/compass.svg",
  "./theme/zelda-2/flourish.svg",
  "./theme/zelda-awakening/parchment.svg",
  "./theme/zelda-awakening/grass.svg",
  "./theme/zelda-awakening/hills.svg",
  "./theme/zelda-awakening/triforce.svg",
  "./theme/zelda-awakening/link.svg",
  "./theme/zelda-awakening/link-walk.svg",
  "./theme/zelda-awakening/hud.svg",
  "./theme/zelda-awakening/heart.svg",
  "./theme/zelda-awakening/heart-half.svg",
  "./theme/zelda-awakening/heart-empty.svg",
  "./theme/zelda-awakening/heart-container.svg",
  "./theme/zelda-awakening/rupee-green.svg",
  "./theme/zelda-awakening/rupee-blue.svg",
  "./theme/zelda-awakening/rupee-red.svg",
  "./theme/zelda-awakening/sword.svg",
  "./theme/zelda-awakening/shield.svg",
  "./theme/zelda-awakening/bow.svg",
  "./theme/zelda-awakening/bomb.svg",
  "./theme/zelda-awakening/lamp.svg",
  "./theme/zelda-awakening/bottle.svg",
  "./theme/zelda-awakening/key.svg",
  "./theme/zelda-awakening/big-key.svg",
  "./theme/zelda-awakening/map.svg",
  "./theme/zelda-awakening/compass.svg",
  "./theme/zelda-awakening/flourish.svg",
  "./theme/ss/big-key.svg",
  "./theme/ss/bomb.svg",
  "./theme/ss/boomerang.svg",
  "./theme/ss/boss-final.svg",
  "./theme/ss/boss.svg",
  "./theme/ss/bottle.svg",
  "./theme/ss/bow.svg",
  "./theme/ss/compass.svg",
  "./theme/ss/dungeon.svg",
  "./theme/ss/emblem.svg",
  "./theme/ss/enemy-flying.svg",
  "./theme/ss/enemy-ranged.svg",
  "./theme/ss/enemy-small.svg",
  "./theme/ss/enemy-soldier.svg",
  "./theme/ss/flourish.svg",
  "./theme/ss/grass.svg",
  "./theme/ss/heart-container.svg",
  "./theme/ss/heart-empty.svg",
  "./theme/ss/heart-half.svg",
  "./theme/ss/heart.svg",
  "./theme/ss/hills.svg",
  "./theme/ss/hud.svg",
  "./theme/ss/icon-arms.svg",
  "./theme/ss/icon-medal.svg",
  "./theme/ss/icon-path.svg",
  "./theme/ss/icon-pouch.svg",
  "./theme/ss/icon-scroll.svg",
  "./theme/ss/key.svg",
  "./theme/ss/lamp.svg",
  "./theme/ss/link-guard.svg",
  "./theme/ss/link-ready.svg",
  "./theme/ss/link-walk.svg",
  "./theme/ss/link.svg",
  "./theme/ss/logo.svg",
  "./theme/ss/map.svg",
  "./theme/ss/npc-elder.svg",
  "./theme/ss/npc-fairy.svg",
  "./theme/ss/npc-shop.svg",
  "./theme/ss/parchment.svg",
  "./theme/ss/rupee-blue.svg",
  "./theme/ss/rupee-green.svg",
  "./theme/ss/rupee-red.svg",
  "./theme/ss/shield.svg",
  "./theme/ss/sword.svg",
  "./theme/ss/triforce.svg",
  "./theme/ss/vine.svg",
  "./app.js",
  "./edit-mode.js",
  "./progress.js",
  "./zip-store.js",
  "./image-library.js",
  "./card-edit.js",
  "./projects.js",
  "./studio.js",
  "./data/game.js",
  "./data/route.js",
  "./data/catalogs.js",
  "./data/maps.js",
  "./data/templates.js",
  "./data/settings.js",
  "./data/images.js",
  "./data/enemies.js",
  "./data/presets.js",
  "./data/zelda2.js",
  "./data/zelda2video.js",
  "./data/ff-resonance.js",
    "./data/zelda-oracles.js",
    "./maps/oracles-h.webp",
    "./maps/oracles-hc.webp",
    "./maps/oracles-hq.webp",
    "./maps/oracles-u.webp",
    "./maps/oracles-n.webp",
    "./maps/oracles-p.webp",
    "./maps/oracles-nc.webp",
    "./maps/oracles-pc.webp",
    "./maps/oracles-d1.webp",
    "./maps/oracles-d2.webp",
    "./maps/oracles-d3.webp",
    "./maps/oracles-d4.webp",
    "./maps/oracles-d5.webp",
    "./maps/oracles-d6.webp",
    "./maps/oracles-d7.webp",
    "./maps/oracles-d8.webp",
    "./maps/oracles-d9.webp",
    "./maps/oracles-d10.webp",
    "./maps/oracles-j1.webp",
    "./maps/oracles-j2.webp",
    "./maps/oracles-j3.webp",
    "./maps/oracles-j4.webp",
    "./maps/oracles-j5.webp",
    "./maps/oracles-j6.webp",
    "./maps/oracles-j7.webp",
    "./maps/oracles-j8.webp",
    "./maps/oracles-j9.webp",
    "./maps/oracles-j10.webp",
    "./maps/oracles-ritual.webp",
    "./maps/oracles-s1.webp",
    "./maps/oracles-s2.webp",
    "./maps/oracles-s3.webp",
    "./maps/oracles-s4.webp",
    "./maps/oracles-sea.webp",
    "./maps/oracles-book.webp",
    "./maps/oracles-isle.webp",
    "./maps/oracles-pd1.webp",
    "./maps/oracles-pd3.webp",
    "./maps/oracles-pd5.webp",
    "./maps/oracles-pj2.webp",
    "./maps/oracles-pj3.webp",
    "./maps/oracles-pj5.webp",
    "./maps/oracles-pj7.webp",
    "./maps/oracles-climate.webp",
  "./maps/z2-west.png",
  "./maps/z2-death.png",
  "./maps/z2-maze.png",
  "./maps/z2-east.png",
  "./maps/z2-palace-1.png",
  "./maps/z2-palace-2.png",
  "./maps/z2-palace-3.png",
  "./maps/z2-palace-4.png",
  "./maps/z2-palace-5.png",
  "./maps/z2-palace-6.png",
  "./maps/z2-palace-7.png"
];

self.addEventListener("install", event => {
  self.skipWaiting();
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(CORE.map(async path => {
      try {
        const response = await fetch(path, { credentials: "same-origin" });
        if (response && response.ok) await cache.put(path, response.clone());
      } catch (error) {}
    }));
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const old = keys.filter(key => key !== CACHE && (key.startsWith("ggs-") || key.startsWith("game-guide-studio")));
    await Promise.all(old.map(key => caches.delete(key)));
    await self.clients.claim();
    if (!old.length) return;
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    windows.forEach(client => client.postMessage({ type: "ggs-reload" }));
  })());
});

self.addEventListener("message", event => {
  if (event.data && event.data.type === "ggs-skip-waiting") self.skipWaiting();
  if (event.data && event.data.type === "ggs-refresh" && event.source) refreshClient(event.source);
});

async function refreshClient(client) {
  if (typeof client.navigate === "function") {
    try {
      const next = new URL(client.url);
      next.searchParams.set("ggs-sw", CACHE);
      await client.navigate(next.href);
      return;
    } catch (error) {}
  }
  client.postMessage({ type: "ggs-reload" });
}

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (/\/(?:maps|images)\/[^/]+\.(?:png|jpe?g|gif|webp)$/i.test(url.pathname)) {
    event.respondWith(cacheFirstImage(event.request));
    return;
  }
  event.respondWith(networkFirst(event.request));
});

function storable(response) {
  if (!response || !response.ok || !response.redirected) return response;
  const headers = new Headers(response.headers);
  return new Response(response.clone().body, { status: response.status, statusText: response.statusText, headers: headers });
}

async function remember(cache, request, response) {
  try {
    await cache.put(request, storable(response).clone());
  } catch (error) {}
}

async function cacheFirstImage(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request.url, { cache: "reload", credentials: "same-origin" });
  if (response && response.ok) await remember(cache, request, response);
  return response;
}

async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const response = await fetch(request.url, { cache: "reload", credentials: "same-origin" });
    if (response && response.ok) await remember(cache, request, response);
    return response;
  } catch (error) {
    const cached = await caches.match(request);
    if (cached) return cached;
    if (request.mode === "navigate") {
      const home = await caches.match("./index.html");
      if (home) return home;
    }
    throw error;
  }
}

