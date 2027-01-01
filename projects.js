// ゲームの一覧と、ゲームごとのデータ。キーは ggs- で始め、ゲームごとに分ける。
(function (root, factory) {
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.GuideProjects = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (root) {
  const INDEX_KEY = "ggs-index-v1";
  const PACK_PREFIX = "ggs-pack-";
  const APP = "game-guide-studio";

  function store() {
    return root.__ggsStorage || root.localStorage;
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function storageFor(id) {
    const prefix = "ggs-" + id + "-";
    return {
      state: prefix + "state",
      textEdits: prefix + "text",
      textEditMode: prefix + "text-mode",
      cardEdits: prefix + "cards",
      cardEditMode: prefix + "card-mode",
      chapterFilter: prefix + "chapter",
      theme: prefix + "theme",
      backup: prefix + "backup",
      imagesDb: "ggs-images-" + id,
      imageAliases: prefix + "image-aliases",
      tabScroll: prefix + "tab-scroll",
      mapPanel: prefix + "map-panel",
      editHistory: prefix + "edit-history",
      cardEditorTab: prefix + "card-editor-tab",
      chapterEditorTab: prefix + "chapter-editor-tab"
    };
  }

  function localKeyNames() {
    return ["state", "textEdits", "textEditMode", "cardEdits", "cardEditMode", "chapterFilter", "theme", "backup", "imageAliases", "tabScroll", "mapPanel", "editHistory", "cardEditorTab", "chapterEditorTab"];
  }

  function newId(prefix) {
    return (prefix || "g") + "-" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
  }

  function loadIndex() {
    try {
      const parsed = JSON.parse(store().getItem(INDEX_KEY) || "null");
      if (!parsed || !Array.isArray(parsed.games)) return null;
      return parsed;
    } catch (error) {
      return null;
    }
  }

  function saveIndex(index) {
    store().setItem(INDEX_KEY, JSON.stringify(index));
  }

  function loadPack(id) {
    try {
      const parsed = JSON.parse(store().getItem(PACK_PREFIX + id) || "null");
      if (!parsed || !parsed.game) return null;
      return parsed;
    } catch (error) {
      return null;
    }
  }

  function savePack(id, pack) {
    const next = clone(pack);
    next.game.id = id;
    next.game.storage = storageFor(id);
    next.game.cache = "game-guide-studio-v36";
    if (root.GAME && root.GAME.cacheFiles) next.game.cacheFiles = root.GAME.cacheFiles;
    store().setItem(PACK_PREFIX + id, JSON.stringify(next));
    return next;
  }

  function snapshotFromGlobals() {
    return {
      version: 1,
      preset: "sample",
      game: clone(root.GAME),
      route: clone(root.ROUTE || {}),
      catalogs: clone(root.CATALOGS || {}),
      enemies: clone(root.ENEMIES || []),
      mapFiles: clone(root.MAP_FILES || []),
      templates: clone(root.TEMPLATES || []),
      settings: clone(root.UI_SETTINGS || {}),
      imageFiles: clone(root.IMAGE_FILES || [])
    };
  }

  function applyPack(pack) {
    const game = clone(pack.game);
    game.storage = storageFor(game.id);
    game.cache = "game-guide-studio-v36";
    if (root.GAME && root.GAME.cacheFiles) game.cacheFiles = root.GAME.cacheFiles;
    root.GAME = game;
    root.ROUTE = clone(pack.route || {});
    root.CATALOGS = clone(pack.catalogs || {});
    root.ENEMIES = clone(pack.enemies || []);
    root.MAP_FILES = clone(pack.mapFiles || []);
    root.TEMPLATES = clone(pack.templates || []);
    root.UI_SETTINGS = clone(pack.settings || {});
    root.IMAGE_FILES = clone(pack.imageFiles || []);
  }

  function touch(index, id, title) {
    const games = index.games.slice();
    const at = games.findIndex(game => game.id === id);
    const row = { id: id, title: title, updatedAt: new Date().toISOString() };
    if (at >= 0) games[at] = Object.assign({}, games[at], row);
    else games.push(row);
    index.games = games;
    return index;
  }

  function bundledPacks() {
    const list = root.BUNDLED_GAMES;
    return Array.isArray(list) ? list : [];
  }

  function bundledIds() {
    return bundledPacks().map(pack => pack && pack.game && pack.game.id).filter(Boolean);
  }

  function attachBundledMaps(saved, source) {
    if (!saved || !source || !saved.route || !source.route) return false;
    let changed = false;
    const wanted = {};
    Object.keys(source.route).forEach(track => {
      (source.route[track] || []).forEach(row => {
        (row.sections || []).forEach(section => {
          if (section && section.id && section.map) wanted[section.id] = section.map;
        });
      });
    });
    const sourceItems = {};
    Object.keys(source.route).forEach(track => {
      (source.route[track] || []).forEach(row => {
        (row.items || []).forEach(item => {
          if (item && item.id) sourceItems[item.id] = item;
        });
      });
    });
    Object.keys(saved.route).forEach(track => {
      (saved.route[track] || []).forEach(row => {
        (row.sections || []).forEach(section => {
          if (!section || !section.id || !wanted[section.id]) return;
          if (!section.map || (section.id === "z2-10-town" && section.map === "z2-east" && wanted[section.id] === "z2-maze")) {
            section.map = wanted[section.id];
            changed = true;
          }
        });
        (row.items || []).forEach(item => {
          const from = item && sourceItems[item.id];
          if (!from || !from.map || item.map) return;
          item.map = from.map;
          changed = true;
        });
      });
    });
    saved.mapFiles = saved.mapFiles || [];
    const have = new Set(saved.mapFiles.map(file => file && file.id));
    (source.mapFiles || []).forEach(file => {
      if (!file || !file.id || have.has(file.id)) return;
      saved.mapFiles.push(clone(file));
      have.add(file.id);
      changed = true;
    });
    if (!saved.game) saved.game = {};
    saved.game.maps = saved.game.maps || [];
    const mapIds = new Set(saved.game.maps.map(map => map && map.id));
    ((source.game && source.game.maps) || []).forEach(map => {
      if (!map || !map.id || mapIds.has(map.id)) return;
      saved.game.maps.push(clone(map));
      mapIds.add(map.id);
      changed = true;
    });
    return changed;
  }

  // 同梱チャートの中身の指紋。cache と保存キーは版だけなので含めない。
  const knownBundles = {
    "zelda2": [
      "4cdf51ac02832d090699fd96",
      "31b2a25e23277c8fb5e7deb0",
      "d20b3efb1a0e02e4608921a9",
      "1d9ca48b3ef4a4ac45450449",
      "31247d65c3cad30c13f4db07",
      "11b0a3f88579f63b2b6b8c1e"
    ],
    "zelda2-video": [
      "e0e5904210416add8bd0af68",
      "72516243e71313f42af96b05",
      "401c7c8d19dfa9b87ce7553f",
      "e60dbc468c54f18fc5e50f20",
      "fa7a8a326c4940cd8bffe620",
      "ed76e3264c1d45df042b7344",
      "a113fe5041e62ccddfc7ff56",
      "1e002404796d05e93d526146"
    ],
    "sample": [
      "a024f3d022eb4de3d3d0b74a",
      "c316a2da3bf585816cf17688",
      "18b895a4864bca139dd349ba",
      "f1cf00e239498b19c4fe6d4c",
      "3205c4c5ed4272ba849f6a8b",
      "7da4d2c820a30a2ff65c59e2"
    ]
  };
  let sampleSource = null;

  function stableValue(value) {
    if (Array.isArray(value)) return value.map(stableValue);
    if (!value || typeof value !== "object") return value;
    const out = {};
    Object.keys(value).sort().forEach(key => {
      if (value[key] !== undefined) out[key] = stableValue(value[key]);
    });
    return out;
  }

  function canonicalPack(pack) {
    const game = Object.assign({}, (pack && pack.game) || {});
    delete game.storage;
    delete game.cache;
    delete game.cacheFiles;
    return stableValue({
      version: pack && pack.version || 1,
      preset: (pack && pack.preset) || "",
      game: game,
      route: (pack && pack.route) || {},
      catalogs: (pack && pack.catalogs) || {},
      enemies: (pack && pack.enemies) || [],
      mapFiles: (pack && pack.mapFiles) || [],
      templates: (pack && pack.templates) || [],
      settings: (pack && pack.settings) || {},
      imageFiles: (pack && pack.imageFiles) || []
    });
  }

  function fnv1a(text, seed) {
    let hash = seed >>> 0;
    for (let i = 0; i < text.length; i++) {
      hash ^= text.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    return (hash >>> 0).toString(16).padStart(8, "0");
  }

  function packFingerprint(pack) {
    const text = JSON.stringify(canonicalPack(pack));
    return fnv1a(text, 0x811c9dc5) + fnv1a(text, 0x811c9dc5 ^ 0x9e3779b9) + fnv1a(text, 0x01000193);
  }

  function backupKey(id) {
    return "ggs-pack-backup-" + id;
  }

  function loadBackup(id) {
    try {
      const parsed = JSON.parse(store().getItem(backupKey(id)) || "null");
      return parsed && parsed.game ? parsed : null;
    } catch (error) {
      return null;
    }
  }

  function writeBackup(id, pack) {
    store().setItem(backupKey(id), JSON.stringify(pack));
  }

  function captureSampleSource() {
    if (sampleSource) return sampleSource;
    if (root.GAME && root.GAME.id === "sample" && root.ROUTE) {
      sampleSource = snapshotFromGlobals();
      sampleSource.preset = sampleSource.preset || "sample";
    }
    return sampleSource;
  }

  function bundledSource(id) {
    const found = bundledPacks().find(pack => pack && pack.game && pack.game.id === id);
    if (found) return found;
    const sample = captureSampleSource();
    if (sample && sample.game && sample.game.id === id) return sample;
    return null;
  }

  function knownFingerprints(id, sourceFp) {
    return (knownBundles[id] || []).concat(sourceFp ? [sourceFp] : []);
  }

  function readLocalExtra(id) {
    const extra = {};
    try {
      const cards = store().getItem(storageFor(id).cardEdits);
      if (cards) extra.cards = JSON.parse(cards);
      const state = store().getItem(storageFor(id).state);
      if (state) extra.state = JSON.parse(state);
    } catch (error) {}
    return extra;
  }

  function stampBundle(pack, base, dirty, dismissed) {
    pack.bundle = {
      base: base || "",
      dirty: dirty === true,
      dismissed: dismissed || ""
    };
    return pack;
  }

  function installBundled(id, source, keepBackup) {
    const current = loadPack(id);
    if (keepBackup && current) {
      try {
        writeBackup(id, current);
      } catch (error) {
        if (current.bundle && current.bundle.dirty) throw error;
      }
    }
    const next = clone(source);
    stampBundle(next, packFingerprint(source), false, "");
    return savePack(id, next);
  }

  function rememberGame(index, id, source) {
    if (index.games.some(game => game.id === id)) return false;
    const saved = loadPack(id);
    touch(index, id, (saved && saved.game && saved.game.title) || (source.game && source.game.title) || id);
    const row = index.games.find(game => game.id === id);
    if (row) row.preset = (saved && saved.preset) || source.preset || "bundled";
    return true;
  }

  function syncBundledPack(index, source) {
    if (!source || !source.game || !source.game.id) return false;
    const id = source.game.id;
    const sourceFp = packFingerprint(source);
    let saved = loadPack(id);
    if (!saved) {
      try {
        installBundled(id, source, false);
      } catch (error) {
        return false;
      }
      return rememberGame(index, id, source);
    }
    const savedFp = packFingerprint(saved);
    const meta = saved.bundle || {};
    const known = knownFingerprints(id, sourceFp);
    let dirty = meta.dirty === true;
    if (meta.dirty !== true && !meta.base) dirty = known.indexOf(savedFp) < 0;
    if (savedFp === sourceFp) {
      const dismissed = meta.dismissed === sourceFp ? sourceFp : "";
      if (meta.base !== sourceFp || meta.dirty !== dirty || meta.dismissed !== dismissed || meta.pending) {
        stampBundle(saved, sourceFp, dirty, dismissed);
        try { savePack(id, saved); } catch (error) {}
      }
      return rememberGame(index, id, source);
    }
    if (!dirty) {
      try {
        installBundled(id, source, true);
      } catch (error) {
        return rememberGame(index, id, source);
      }
      const titled = rememberGame(index, id, source);
      const row = index.games.find(game => game.id === id);
      if (row && source.game.title && row.title !== source.game.title) {
        row.title = source.game.title;
        return true;
      }
      return titled;
    }
    stampBundle(saved, meta.base || "", true, meta.dismissed || "");
    saved.bundle.pending = sourceFp;
    const mapsChanged = attachBundledMaps(saved, source);
    try { savePack(id, saved); } catch (error) {}
    return rememberGame(index, id, source) || mapsChanged;
  }

  function ensureBundled(index) {
    const skipped = Array.isArray(index.skippedBundled) ? index.skippedBundled : [];
    let changed = false;
    captureSampleSource();
    const sources = bundledPacks().slice();
    const sample = captureSampleSource();
    if (sample && !sources.some(pack => pack && pack.game && pack.game.id === sample.game.id)) sources.push(sample);
    sources.forEach(source => {
      if (!source || !source.game || !source.game.id) return;
      if (skipped.indexOf(source.game.id) >= 0) return;
      if (syncBundledPack(index, source)) changed = true;
    });
    if (changed) saveIndex(index);
    return index;
  }

  function bundleNotice(id) {
    const index = loadIndex();
    const gameId = id || (index && index.activeId) || "";
    const source = bundledSource(gameId);
    const pack = gameId && loadPack(gameId);
    if (!source || !pack || !pack.bundle || pack.bundle.dirty !== true) return null;
    const sourceFp = packFingerprint(source);
    if (packFingerprint(pack) === sourceFp) return null;
    if (pack.bundle.dismissed === sourceFp) return null;
    return { id: gameId, title: (pack.game && pack.game.title) || source.game.title || "", fingerprint: sourceFp };
  }

  function applyBundledUpdate(id) {
    const source = bundledSource(id);
    const current = loadPack(id);
    if (!source || !current) return { ok: false, reason: "missing" };
    const exported = exportPackage(id, readLocalExtra(id));
    try {
      writeBackup(id, current);
    } catch (error) {
      return { ok: false, reason: "backup", exported: exported };
    }
    const next = clone(source);
    stampBundle(next, packFingerprint(source), false, "");
    savePack(id, next);
    const index = loadIndex();
    if (index) {
      const row = index.games.find(game => game.id === id);
      if (row && source.game && source.game.title) row.title = source.game.title;
      saveIndex(index);
    }
    return { ok: true, exported: exported };
  }

  function dismissBundleUpdate(id) {
    const source = bundledSource(id);
    const pack = loadPack(id);
    if (!source || !pack) return false;
    const sourceFp = packFingerprint(source);
    stampBundle(pack, (pack.bundle && pack.bundle.base) || "", true, sourceFp);
    pack.bundle.pending = sourceFp;
    savePack(id, pack);
    return true;
  }

  function restorePackBackup(id) {
    const backup = loadBackup(id);
    if (!backup) return false;
    const current = loadPack(id);
    const source = bundledSource(id);
    const sourceFp = source ? packFingerprint(source) : "";
    if (current) {
      try { writeBackup(id, current); } catch (error) { return false; }
    }
    stampBundle(backup, (backup.bundle && backup.bundle.base) || "", true, sourceFp);
    savePack(id, backup);
    return true;
  }

  function markEdited(id) {
    const pack = loadPack(id);
    if (!pack) return false;
    const meta = pack.bundle || {};
    if (meta.dirty === true) return true;
    pack.bundle = {
      base: meta.base || "",
      dirty: true,
      dismissed: meta.dismissed || "",
      pending: meta.pending || ""
    };
    savePack(id, pack);
    return true;
  }

  function boot() {
    let index = loadIndex();
    if (!index || !index.games.length) {
      const id = root.GAME && root.GAME.id || "sample";
      if (!loadPack(id) && root.GAME) savePack(id, snapshotFromGlobals());
      const title = (root.GAME && root.GAME.title) || "見本の冒険";
      index = { version: 1, activeId: id, games: [{ id: id, title: title, preset: "sample", updatedAt: new Date().toISOString() }] };
      saveIndex(index);
    }
    index = ensureBundled(index);
    if (!index.games.some(game => game.id === index.activeId)) {
      index.activeId = index.games[0].id;
      saveIndex(index);
    }
    const pack = loadPack(index.activeId);
    if (pack) applyPack(pack);
  }

  function presetsApi() {
    if (root.GuidePresets) return root.GuidePresets;
    if (typeof require === "function") return require("./data/presets.js");
    return null;
  }

  function createGame(presetId, title) {
    const built = presetsApi().build(presetId || "blank");
    const id = newId("g");
    built.game.id = id;
    built.game.title = String(title || built.game.title || "新しいゲーム").trim() || "新しいゲーム";
    savePack(id, built);
    const index = loadIndex() || { version: 1, activeId: id, games: [] };
    touch(index, id, built.game.title);
    index.games = index.games.map(game => game.id === id ? Object.assign(game, { preset: built.preset || presetId || "blank" }) : game);
    saveIndex(index);
    return id;
  }

  function switchGame(id) {
    const index = loadIndex();
    if (!index || !index.games.some(game => game.id === id)) return false;
    if (!loadPack(id)) return false;
    index.activeId = id;
    saveIndex(index);
    return true;
  }

  function renameGame(id, title) {
    const name = String(title || "").trim();
    if (!name) return false;
    const pack = loadPack(id);
    const index = loadIndex();
    if (!pack || !index) return false;
    pack.game.title = name;
    pack.bundle = Object.assign({}, pack.bundle, { dirty: true });
    savePack(id, pack);
    touch(index, id, name);
    saveIndex(index);
    if (root.GAME && root.GAME.id === id) root.GAME.title = name;
    return true;
  }

  function copyLocal(fromId, toId) {
    const from = storageFor(fromId);
    const to = storageFor(toId);
    localKeyNames().forEach(key => {
      const value = store().getItem(from[key]);
      if (value != null) store().setItem(to[key], value);
    });
  }

  function duplicateGame(id) {
    const pack = loadPack(id);
    const index = loadIndex();
    if (!pack || !index) return "";
    const nextId = newId("g");
    const copy = clone(pack);
    copy.game.id = nextId;
    copy.game.title = (pack.game.title || "ゲーム") + " のコピー";
    copy.preset = pack.preset || "copy";
    savePack(nextId, copy);
    copyLocal(id, nextId);
    touch(index, nextId, copy.game.title);
    const row = index.games.find(game => game.id === nextId);
    if (row) row.preset = "copy";
    saveIndex(index);
    return nextId;
  }

  function removeLocal(id) {
    const keys = storageFor(id);
    localKeyNames().forEach(key => store().removeItem(keys[key]));
    store().removeItem(PACK_PREFIX + id);
    store().removeItem(backupKey(id));
  }

  function deleteGame(id) {
    const index = loadIndex();
    if (!index) return { ok: false, reason: "missing" };
    if (!index.games.some(game => game.id === id)) return { ok: false, reason: "missing" };
    removeLocal(id);
    index.games = index.games.filter(game => game.id !== id);
    if (bundledIds().indexOf(id) >= 0) {
      index.skippedBundled = (index.skippedBundled || []).concat(id);
    }
    if (!index.games.length) {
      const skipped = index.skippedBundled || [];
      saveIndex({ version: 1, activeId: "", games: [], skippedBundled: skipped });
      const blankId = createGame("blank", "新しいゲーム");
      const refreshed = loadIndex();
      refreshed.skippedBundled = skipped;
      refreshed.activeId = blankId;
      saveIndex(refreshed);
      return { ok: true, activeId: blankId, createdBlank: true };
    }
    if (index.activeId === id) index.activeId = index.games[0].id;
    saveIndex(index);
    return { ok: true, activeId: index.activeId, createdBlank: false };
  }

  function activeId() {
    const index = loadIndex();
    return index ? index.activeId : "";
  }

  function saveActiveFromGlobals() {
    const id = root.GAME && root.GAME.id;
    if (!id) return false;
    const previous = loadPack(id);
    const pack = snapshotFromGlobals();
    const meta = (previous && previous.bundle) || {};
    pack.bundle = {
      base: meta.base || "",
      dirty: true,
      dismissed: meta.dismissed || "",
      pending: meta.pending || ""
    };
    savePack(id, pack);
    const index = loadIndex();
    if (index) {
      touch(index, id, pack.game.title);
      saveIndex(index);
    }
    return true;
  }

  function exportPackage(id, extra) {
    const pack = loadPack(id);
    if (!pack) return null;
    const payload = {
      app: APP,
      kind: "game",
      version: 1,
      exportedAt: new Date().toISOString(),
      preset: pack.preset || "",
      game: clone(pack.game),
      route: clone(pack.route || {}),
      catalogs: clone(pack.catalogs || {}),
      enemies: clone(pack.enemies || []),
      mapFiles: clone(pack.mapFiles || []),
      templates: clone(pack.templates || []),
      settings: clone(pack.settings || {}),
      imageFiles: clone(pack.imageFiles || [])
    };
    delete payload.game.storage;
    if (extra && extra.cards) payload.cards = extra.cards;
    if (extra && extra.state) payload.state = extra.state;
    return payload;
  }

  function isGamePackage(payload) {
    return !!(payload && payload.game && payload.game.title && payload.route && typeof payload.route === "object" && (payload.kind === "game" || payload.app === APP || payload.app === "ff7r-guide"));
  }

  function importPackage(payload) {
    if (!isGamePackage(payload)) return "";
    const id = newId("g");
    const pack = {
      version: 1,
      preset: payload.preset || "import",
      game: clone(payload.game),
      route: clone(payload.route || {}),
      catalogs: clone(payload.catalogs || {}),
      enemies: clone(payload.enemies || []),
      mapFiles: clone(payload.mapFiles || []),
      templates: clone(payload.templates || []),
      settings: clone(payload.settings || {}),
      imageFiles: clone(payload.imageFiles || [])
    };
    pack.game.id = id;
    if (!pack.game.tracks || !pack.game.tracks.length) pack.game.tracks = [{ id: "main", label: "本編" }];
    if (!pack.game.chapters) pack.game.chapters = {};
    savePack(id, pack);
    if (payload.cards) store().setItem(storageFor(id).cardEdits, JSON.stringify(payload.cards));
    if (payload.state) store().setItem(storageFor(id).state, JSON.stringify(payload.state));
    const index = loadIndex() || { version: 1, activeId: id, games: [] };
    touch(index, id, pack.game.title || "読み込んだゲーム");
    const row = index.games.find(game => game.id === id);
    if (row) row.preset = "import";
    saveIndex(index);
    return id;
  }

  function listGames() {
    const index = loadIndex();
    if (!index) return [];
    return index.games.map(game => Object.assign({}, game, { active: game.id === index.activeId }));
  }

  function ensureRouteRow(pack, trackId, chapter) {
    pack.route = pack.route || {};
    const rows = pack.route[trackId] || [];
    if (!rows.some(row => row && row.chapterId === chapter.id)) {
      rows.push({ chapterId: chapter.id, title: chapter.title, items: [] });
    }
    rows.forEach(row => {
      if (row && row.chapterId === chapter.id) row.title = chapter.title;
    });
    const order = (pack.game.chapters[trackId] || []).map(item => item.id);
    rows.sort((a, b) => order.indexOf(a.chapterId) - order.indexOf(b.chapterId));
    pack.route[trackId] = rows;
  }

  function moveItem(list, id, delta, key) {
    const next = list.slice();
    const at = next.findIndex(item => item && item[key || "id"] === id);
    const to = at + delta;
    if (at < 0 || to < 0 || to >= next.length) return next;
    const item = next.splice(at, 1)[0];
    next.splice(to, 0, item);
    return next;
  }

  function mutate(id, change) {
    const pack = loadPack(id);
    if (!pack) return null;
    change(pack);
    const meta = pack.bundle || {};
    pack.bundle = {
      base: meta.base || "",
      dirty: true,
      dismissed: meta.dismissed || "",
      pending: meta.pending || ""
    };
    const saved = savePack(id, pack);
    if (root.GAME && root.GAME.id === id) applyPack(saved);
    const index = loadIndex();
    if (index) {
      touch(index, id, saved.game.title);
      saveIndex(index);
    }
    return saved;
  }

  function addTrack(id, label) {
    return mutate(id, pack => {
      const trackId = newId("track");
      pack.game.tracks.push({ id: trackId, label: label || "新しい進行" });
      const chapter = { id: newId("ch"), title: "はじめに" };
      pack.game.chapters[trackId] = [chapter];
      ensureRouteRow(pack, trackId, chapter);
    });
  }

  function renameTrack(id, trackId, label) {
    return mutate(id, pack => {
      const track = pack.game.tracks.find(item => item.id === trackId);
      if (track && label) track.label = label;
    });
  }

  function moveTrack(id, trackId, delta) {
    return mutate(id, pack => {
      pack.game.tracks = moveItem(pack.game.tracks, trackId, delta);
    });
  }

  function removeTrack(id, trackId) {
    return mutate(id, pack => {
      if (pack.game.tracks.length <= 1) return;
      pack.game.tracks = pack.game.tracks.filter(item => item.id !== trackId);
    });
  }

  function addChapter(id, trackId, title) {
    return mutate(id, pack => {
      const list = pack.game.chapters[trackId] || [];
      const chapter = { id: newId("ch"), title: title || ("章 " + (list.length + 1)) };
      list.push(chapter);
      pack.game.chapters[trackId] = list;
      ensureRouteRow(pack, trackId, chapter);
    });
  }

  function renameChapter(id, trackId, chapterId, title) {
    return mutate(id, pack => {
      const chapter = (pack.game.chapters[trackId] || []).find(item => item.id === chapterId);
      if (!chapter || !title) return;
      chapter.title = title;
      ensureRouteRow(pack, trackId, chapter);
    });
  }

  function patchSection(id, trackId, chapterId, sectionId, patch) {
    return mutate(id, pack => {
      if (!sectionId || !patch) return;
      pack.route = pack.route || {};
      const rows = pack.route[trackId] || [];
      let row = rows.find(item => item && item.chapterId === chapterId);
      if (!row) {
        row = { chapterId: chapterId, title: "", items: [], sections: [] };
        rows.push(row);
      }
      const sections = Array.isArray(row.sections) ? row.sections : [];
      let section = sections.find(item => item && item.id === sectionId);
      if (!section) {
        section = { id: sectionId, title: "", map: "", note: "" };
        sections.push(section);
      }
      if (patch.title != null) section.title = patch.title;
      if (patch.note != null) section.note = patch.note;
      row.sections = sections;
      pack.route[trackId] = rows;
    });
  }

  function moveChapter(id, trackId, chapterId, delta) {
    return mutate(id, pack => {
      pack.game.chapters[trackId] = moveItem(pack.game.chapters[trackId] || [], chapterId, delta);
      const order = pack.game.chapters[trackId].map(item => item.id);
      (pack.route[trackId] || []).sort((a, b) => order.indexOf(a.chapterId) - order.indexOf(b.chapterId));
    });
  }

  function removeChapter(id, trackId, chapterId) {
    return mutate(id, pack => {
      const list = pack.game.chapters[trackId] || [];
      if (list.length <= 1) return;
      pack.game.chapters[trackId] = list.filter(item => item.id !== chapterId);
    });
  }

  function addFlag(id, label) {
    return mutate(id, pack => {
      pack.game.flags.push({ id: newId("tag"), label: label || "新しいタグ", chip: true, tone: "optional", band: false });
    });
  }

  function updateFlag(id, flagId, patch) {
    return mutate(id, pack => {
      const flag = pack.game.flags.find(item => item.id === flagId);
      if (!flag || !patch) return;
      if (patch.label) flag.label = patch.label;
      if (patch.tone) flag.tone = patch.tone;
      if (patch.band != null) flag.band = patch.band === true;
    });
  }

  function moveFlag(id, flagId, delta) {
    return mutate(id, pack => {
      pack.game.flags = moveItem(pack.game.flags, flagId, delta);
    });
  }

  function removeFlag(id, flagId) {
    return mutate(id, pack => {
      if (pack.game.flags.length <= 1) return;
      pack.game.flags = pack.game.flags.filter(item => item.id !== flagId);
    });
  }

  function addCatalogHub(id, label) {
    return mutate(id, pack => {
      const hubId = newId("hub");
      const name = label || "新しい台帳";
      const hub = { id: hubId, label: name, kind: "catalog", catalog: hubId };
      const at = pack.game.hubs.findIndex(item => item.kind === "enemies" || item.kind === "settings");
      pack.game.hubs.splice(at < 0 ? pack.game.hubs.length : at, 0, hub);
      pack.catalogs[hubId] = { title: name, lead: "", items: [] };
    });
  }

  function renameHub(id, hubId, label) {
    return mutate(id, pack => {
      const hub = pack.game.hubs.find(item => item.id === hubId);
      if (!hub || !label) return;
      hub.label = label;
      if (hub.catalog && pack.catalogs[hub.catalog]) pack.catalogs[hub.catalog].title = label;
    });
  }

  function toggleHub(id, hubId, hidden) {
    return mutate(id, pack => {
      const hub = pack.game.hubs.find(item => item.id === hubId);
      if (!hub || hub.kind === "settings" || hub.kind === "route") return;
      hub.hidden = hidden === true;
    });
  }

  function removeHub(id, hubId) {
    return mutate(id, pack => {
      const hub = pack.game.hubs.find(item => item.id === hubId);
      if (!hub || hub.kind === "route" || hub.kind === "settings" || hub.kind === "enemies") return;
      pack.game.hubs = pack.game.hubs.filter(item => item.id !== hubId);
    });
  }

  function itemHub(pack) {
    return pack.game.hubs.find(hub => hub.kind === "items");
  }

  function addItemCategory(id, label) {
    return mutate(id, pack => {
      const hub = itemHub(pack);
      if (!hub) return;
      const catalogId = newId("cat");
      const name = label || "新しい分類";
      hub.sections = hub.sections || [];
      hub.sections.push({ catalog: catalogId, label: name });
      pack.catalogs[catalogId] = { title: name, lead: "", items: [] };
    });
  }

  function renameItemCategory(id, catalogId, label) {
    return mutate(id, pack => {
      const hub = itemHub(pack);
      const section = hub && (hub.sections || []).find(item => item.catalog === catalogId);
      if (!section || !label) return;
      section.label = label;
      if (pack.catalogs[catalogId]) pack.catalogs[catalogId].title = label;
    });
  }

  function moveItemCategory(id, catalogId, delta) {
    return mutate(id, pack => {
      const hub = itemHub(pack);
      if (!hub) return;
      hub.sections = moveItem(hub.sections || [], catalogId, delta, "catalog");
    });
  }

  function removeItemCategory(id, catalogId) {
    return mutate(id, pack => {
      const hub = itemHub(pack);
      if (!hub || (hub.sections || []).length <= 1) return;
      hub.sections = hub.sections.filter(item => item.catalog !== catalogId);
    });
  }

  function addEnemyField(id, label) {
    return mutate(id, pack => {
      pack.game.enemyFields = pack.game.enemyFields || [];
      pack.game.enemyFields.push({ id: newId("ef"), label: label || "新しい項目", type: "text" });
    });
  }

  function updateEnemyField(id, fieldId, label) {
    return mutate(id, pack => {
      const field = (pack.game.enemyFields || []).find(item => item.id === fieldId);
      if (field && label) field.label = label;
    });
  }

  function moveEnemyField(id, fieldId, delta) {
    return mutate(id, pack => {
      pack.game.enemyFields = moveItem(pack.game.enemyFields || [], fieldId, delta);
    });
  }

  function removeEnemyField(id, fieldId) {
    return mutate(id, pack => {
      pack.game.enemyFields = (pack.game.enemyFields || []).filter(item => item.id !== fieldId);
    });
  }

  function addEnemyKind(id, label) {
    return mutate(id, pack => {
      pack.game.enemyKinds = pack.game.enemyKinds || [];
      pack.game.enemyKinds.push({ id: newId("kind"), label: label || "新しい種類" });
    });
  }

  function renameEnemyKind(id, kindId, label) {
    return mutate(id, pack => {
      const kind = (pack.game.enemyKinds || []).find(item => item.id === kindId);
      if (kind && label) kind.label = label;
    });
  }

  function removeEnemyKind(id, kindId) {
    return mutate(id, pack => {
      if ((pack.game.enemyKinds || []).length <= 1) return;
      pack.game.enemyKinds = pack.game.enemyKinds.filter(item => item.id !== kindId);
    });
  }

  function addMap(id, label) {
    return mutate(id, pack => {
      pack.game.maps = pack.game.maps || [];
      pack.game.maps.push({ id: newId("map"), label: label || "新しい区域" });
    });
  }

  function renameMap(id, mapId, label) {
    return mutate(id, pack => {
      const map = (pack.game.maps || []).find(item => item.id === mapId);
      if (map && label) map.label = label;
    });
  }

  function removeMap(id, mapId) {
    return mutate(id, pack => {
      pack.game.maps = (pack.game.maps || []).filter(item => item.id !== mapId);
    });
  }

  function setMeta(id, patch) {
    return mutate(id, pack => {
      if (patch && patch.title) pack.game.title = patch.title;
      if (patch && patch.subtitle != null) pack.game.subtitle = patch.subtitle;
    });
  }

  return {
    APP: APP,
    INDEX_KEY: INDEX_KEY,
    storageFor: storageFor,
    loadIndex: loadIndex,
    loadPack: loadPack,
    savePack: savePack,
    boot: boot,
    packFingerprint: packFingerprint,
    knownBundles: knownBundles,
    bundleNotice: bundleNotice,
    applyBundledUpdate: applyBundledUpdate,
    dismissBundleUpdate: dismissBundleUpdate,
    restorePackBackup: restorePackBackup,
    loadBackup: loadBackup,
    markEdited: markEdited,
    syncBundled: function () {
      const index = loadIndex();
      if (!index || !index.games) return listGames();
      ensureBundled(index);
      return listGames();
    },
    createGame: createGame,
    switchGame: switchGame,
    renameGame: renameGame,
    duplicateGame: duplicateGame,
    deleteGame: deleteGame,
    activeId: activeId,
    saveActiveFromGlobals: saveActiveFromGlobals,
    exportPackage: exportPackage,
    importPackage: importPackage,
    isGamePackage: isGamePackage,
    listGames: listGames,
    snapshotFromGlobals: snapshotFromGlobals,
    applyPack: applyPack,
    addTrack: addTrack,
    renameTrack: renameTrack,
    moveTrack: moveTrack,
    removeTrack: removeTrack,
    addChapter: addChapter,
    renameChapter: renameChapter,
    patchSection: patchSection,
    moveChapter: moveChapter,
    removeChapter: removeChapter,
    addFlag: addFlag,
    updateFlag: updateFlag,
    moveFlag: moveFlag,
    removeFlag: removeFlag,
    addCatalogHub: addCatalogHub,
    renameHub: renameHub,
    toggleHub: toggleHub,
    removeHub: removeHub,
    addItemCategory: addItemCategory,
    renameItemCategory: renameItemCategory,
    moveItemCategory: moveItemCategory,
    removeItemCategory: removeItemCategory,
    addEnemyField: addEnemyField,
    updateEnemyField: updateEnemyField,
    moveEnemyField: moveEnemyField,
    removeEnemyField: removeEnemyField,
    addEnemyKind: addEnemyKind,
    renameEnemyKind: renameEnemyKind,
    removeEnemyKind: removeEnemyKind,
    addMap: addMap,
    renameMap: renameMap,
    removeMap: removeMap,
    setMeta: setMeta
  };
});

