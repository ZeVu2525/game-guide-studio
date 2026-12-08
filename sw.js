/* 版は data/game.js の GAME.cache と同じ文字列にする。importScripts は使わない。 */
const CACHE = "game-guide-studio-v30";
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
