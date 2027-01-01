// 進行JSONの形。画面と、ブラウザを使わないテストの両方がこれを使う。
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.GuideProgress = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const APP = "game-guide-studio";
  const KNOWN_APPS = { "game-guide-studio": true, "ff7r-guide": true };

  function knownApp(payload) {
    return !payload.app || KNOWN_APPS[payload.app] === true;
  }

  function emptyState() {
    return { version: 1, checks: {}, updatedAt: null };
  }

  function cleanChecks(value) {
    const out = {};
    if (!value || typeof value !== "object" || Array.isArray(value)) return out;
    for (const key of Object.keys(value)) {
      if (key && value[key] === true) out[key] = true;
    }
    return out;
  }

  function normalizeState(value) {
    const src = value && typeof value === "object" && !Array.isArray(value) ? value : {};
    return {
      version: 1,
      checks: cleanChecks(src.checks),
      updatedAt: typeof src.updatedAt === "string" ? src.updatedAt : null
    };
  }

  function acceptBundle(payload) {
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) return null;
    if (!knownApp(payload)) return null;
    let state = null;
    if (payload.state && typeof payload.state === "object" && payload.state.checks && typeof payload.state.checks === "object") {
      state = normalizeState(payload.state);
    }
    let cards = null;
    if (payload.cards && typeof payload.cards === "object") cards = normalizeCardBook(payload.cards);
    if (!state && !cards) return null;
    return { state, cards };
  }

  function acceptImport(payload) {
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) return null;
    if (!knownApp(payload)) return null;
    const state = payload.state && typeof payload.state === "object" && !Array.isArray(payload.state)
      ? payload.state
      : payload;
    if (!state.checks || typeof state.checks !== "object" || Array.isArray(state.checks)) return null;
    return normalizeState(state);
  }

  function reconcileChecks(checks, meta) {
    const next = Object.assign({}, checks && typeof checks === "object" ? checks : {});
    const trophyToCards = meta && meta.trophyToCards || {};
    for (const trophyId of Object.keys(trophyToCards)) {
      const cards = trophyToCards[trophyId] || [];
      if (cards.some(cardId => next[cardId] === true)) next[trophyId] = true;
    }
    const platinumId = meta && meta.platinumId;
    const trophyIds = meta && meta.trophyIds || [];
    if (platinumId) {
      const rest = trophyIds.filter(id => id !== platinumId);
      if (rest.length && rest.every(id => next[id] === true)) next[platinumId] = true;
      else delete next[platinumId];
    }
    return next;
  }

  function applyToggle(checks, id, on, meta) {
    const next = Object.assign({}, checks && typeof checks === "object" ? checks : {});
    const cardToTrophy = meta && meta.cardToTrophy || {};
    const trophyToCards = meta && meta.trophyToCards || {};
    if (on) next[id] = true;
    else delete next[id];
    const trophyId = cardToTrophy[id];
    if (!on && trophyId) {
      const cards = trophyToCards[trophyId] || [];
      if (!cards.some(cardId => next[cardId] === true)) delete next[trophyId];
    }
    const linkedCards = trophyToCards[id];
    if (!on && linkedCards) {
      for (const cardId of linkedCards) delete next[cardId];
    }
    return reconcileChecks(next, meta);
  }

  function summarize(items, checks, bandFlags) {
    const list = (items || []).filter(item => item && item.id);
    const doneMap = checks && typeof checks === "object" ? checks : {};
    const band = new Set(bandFlags || []);
    let done = 0;
    let openBand = 0;
    for (const item of list) {
      const on = doneMap[item.id] === true;
      if (on) done += 1;
      else if (cardFlags(item).some(flag => band.has(flag))) openBand += 1;
    }
    return { total: list.length, done, openBand };
  }

  function routeBandSummary(items, checks, bandFlags) {
    const list = (items || []).filter(item => item && item.id).map(item => ({
      id: item.id,
      flag: item.flag,
      flags: cardFlags(item)
    }));
    return summarize(list, checks, bandFlags);
  }

  function linkedItemTarget(record) {
    if (!record || !record.id) return null;
    if (record.hubId === "items") {
      return { kind: "items", hub: "items", section: record.catalogId || "", id: record.id };
    }
    if (record.hubId) return { kind: "catalog", hub: record.hubId, id: record.id };
    return null;
  }

  const CARD_FIELDS = ["title", "detail", "flag", "deadline", "source", "trophy", "map", "parent", "quest", "section", "template", "location"];
  const DEFAULT_ACHIEVE_TAGS = ["trophy", "deadline", "request", "item"];
  const TAG_TONES = ["story", "deadline", "request", "optional", "trophy", "item", "battle", "tips"];
  const DEFAULT_TEMPLATES = [
    { id: "tpl-chest", label: "宝箱" },
    { id: "tpl-look", label: "調べる" },
    { id: "tpl-get", label: "入手" }
  ];
  const CATALOG_FIELDS = ["name", "detail", "area", "source", "missable", "map", "obtain", "buy", "sell", "use", "ability", "client", "place", "when", "condition", "clear", "level", "location"];
  const ENEMY_FIELDS = ["name", "no", "kind", "tactic", "source", "image"];
  const CALLOUT_DEFAULT = { bg: "#e8f4ff", border: "#5b9bd5" };

  function emptyEnemyEdits() {
    return { deleted: {}, patches: {}, custom: {}, order: [] };
  }

  function emptyCardBook() {
    return { version: 1, deleted: {}, patches: {}, custom: {}, chapters: {}, chapterLists: {}, templates: [], blockTemplates: [], labels: {}, difficulty: "normal", enemyEdits: emptyEnemyEdits(), callout: {}, places: {}, customTags: [], tagEdits: {}, hiddenTags: [], customIcons: [] };
  }

  function placeKey(value) {
    return toHalfWidth(value).trim().replace(/\s+/g, " ").replace(/[\u30a1-\u30f6]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60)).toLowerCase();
  }

  function placeName(value) {
    return toHalfWidth(value).trim().replace(/\s+/g, " ");
  }

  function rememberPlace(book, name, now) {
    const next = book || emptyCardBook();
    const shown = placeName(name);
    const key = placeKey(shown);
    if (!key) return next;
    next.places = next.places || {};
    const prev = next.places[key];
    next.places[key] = { name: shown, usedAt: now || Date.now() };
    if (prev && prev.usedAt && !now) next.places[key].usedAt = Math.max(prev.usedAt, next.places[key].usedAt);
    return next;
  }

  function forgetPlace(book, name) {
    const next = book || emptyCardBook();
    const key = placeKey(name);
    if (next.places && key) delete next.places[key];
    return next;
  }

  function suggestPlaces(places, query, limit) {
    const cap = limit || 10;
    const list = Object.keys(places || {}).map(key => places[key]).filter(item => item && item.name);
    const needle = placeKey(query || "");
    const matched = needle ? list.filter(item => placeKey(item.name).indexOf(needle) >= 0) : list;
    matched.sort((a, b) => (b.usedAt || 0) - (a.usedAt || 0) || String(a.name).localeCompare(String(b.name), "ja"));
    return (needle ? matched : matched.slice(0, cap)).slice(0, cap);
  }

  function toHalfWidth(value) {
    return String(value == null ? "" : value).replace(/[\uFF01-\uFF5E]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0xFEE0));
  }

  function halfWalk(value) {
    if (typeof value === "string") return toHalfWidth(value);
    if (Array.isArray(value)) return value.map(halfWalk);
    if (!value || typeof value !== "object") return value;
    const out = {};
    Object.keys(value).forEach(key => { out[key] = halfWalk(value[key]); });
    return out;
  }

  function asObject(value) {
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  }

  function stringList(value) {
    if (!Array.isArray(value)) return [];
    return value.filter(item => typeof item === "string" && item);
  }

  function suggestMatches(items, query, limit) {
    const needle = String(query || "").trim().toLowerCase();
    const cap = limit || 8;
    const list = (items || []).filter(item => item && (item.name || item.id));
    if (!needle) return list.slice(0, cap);
    return list.filter(item => ((item.no || "") + " " + (item.name || item.id)).toLowerCase().includes(needle)).slice(0, cap);
  }

  function statForMode(group, mode) {
    const key = mode === "easy" || mode === "hard" ? mode : "normal";
    if (!group || typeof group !== "object") return { value: "", note: "" };
    if (group[key]) return { value: String(group[key]), note: "" };
    for (const fallback of ["normal", "easy", "hard"]) {
      if (group[fallback]) return { value: String(group[fallback]), note: fallback.toUpperCase() + "の値" };
    }
    return { value: "", note: "" };
  }

  function achieveTagList(book, knownIds) {
    const known = Array.isArray(knownIds) && knownIds.length ? knownIds : DEFAULT_ACHIEVE_TAGS;
    if (book && Array.isArray(book.achieveTags)) return book.achieveTags.filter(id => known.indexOf(id) >= 0);
    return DEFAULT_ACHIEVE_TAGS.filter(id => known.indexOf(id) >= 0);
  }

  function hasAchievementTag(item, tags, catalogId) {
    const list = tags || DEFAULT_ACHIEVE_TAGS;
    if (catalogId === "quests") return list.indexOf("request") >= 0;
    if (catalogId === "trophies") return list.indexOf("trophy") >= 0;
    return cardFlags(item).some(flag => list.indexOf(flag) >= 0);
  }

  function cardFlags(item) {
    const listed = item && Array.isArray(item.flags) ? item.flags.filter(id => typeof id === "string" && id) : [];
    const source = listed.length ? listed : (item && item.flag ? [item.flag] : []);
    const out = [];
    source.forEach(id => {
      if (id === "tips") return;
      const next = id === "missable" ? "deadline" : id;
      if (out.indexOf(next) < 0) out.push(next);
    });
    return out;
  }

  function deadlineNoteText(item) {
    const main = String(item && item.deadline || "").trim();
    const extra = String(item && (item.missableNote || item.missableText) || "").trim();
    if (main && extra && extra !== main) return main + "\n" + extra;
    return main || extra;
  }

  function countTagUsers(items, tagId) {
    return (items || []).reduce((count, item) => {
      if (!item) return count;
      const flags = cardFlags(item);
      if (flags.indexOf(tagId) >= 0) return count + 1;
      if (tagId === "deadline" && item.missable === true) return count + 1;
      return count;
    }, 0);
  }

  function tipsBlockTemplate() {
    return {
      id: "builtin-tips",
      name: "TIPS",
      block: {
        type: "container",
        bg: "#e5f4ff",
        border: "#1677a8",
        pad: 12,
        children: [
          { type: "text", html: "<b>TIPS</b>" },
          { type: "text", html: "ここにヒントを書く" }
        ]
      }
    };
  }

  function blockTemplateList(book) {
    const saved = (book && book.blockTemplates) || [];
    const custom = saved.filter(item => item.id !== "builtin-tips");
    const override = saved.find(item => item.id === "builtin-tips");
    return [override || tipsBlockTemplate()].concat(custom);
  }

  function activeTags(book, baseFlags) {
    const hidden = new Set((book && book.hiddenTags) || []);
    const edits = (book && book.tagEdits) || {};
    const base = (Array.isArray(baseFlags) ? baseFlags : (globalThis.GAME && globalThis.GAME.flags) || []).filter(flag => flag && flag.id && !hidden.has(flag.id));
    const builtin = base.map(flag => {
      const edit = edits[flag.id] || {};
      return {
        id: flag.id,
        label: edit.label || flag.label,
        tone: edit.tone || flag.tone || flag.id,
        chip: edit.chip != null ? edit.chip !== false : flag.chip !== false,
        band: edit.band != null ? edit.band === true : flag.band === true
      };
    });
    const custom = ((book && book.customTags) || []).filter(tag => tag && tag.id && !hidden.has(tag.id));
    return builtin.concat(custom);
  }

  function enemyLinks(value) {
    if (!Array.isArray(value)) return [];
    const out = [];
    const seen = new Set();
    for (const entry of value) {
      const id = typeof entry === "string" ? entry : entry && entry.id;
      if (typeof id !== "string" || !/^[a-z][a-z0-9-]+$/.test(id) || seen.has(id)) continue;
      seen.add(id);
      out.push(id);
    }
    return out;
  }

  function itemQtySuffix(qty) {
    const n = Math.round(Number(qty));
    return n > 1 ? " ×" + n : "";
  }

  function stripBakedQty(name) {
    let current = String(name || "").trim();
    let baked = 0;
    let match;
    while ((match = /^(.*?)(?:\s*×\s*(\d+))\s*$/.exec(current)) && match[1].trim()) {
      baked = Math.max(baked, Number(match[2]) || 0);
      current = match[1].trim();
    }
    return { name: current, baked: baked };
  }

  function itemLinks(value) {
    if (!Array.isArray(value)) return [];
    const out = [];
    const seen = new Set();
    for (const entry of value) {
      if (!entry || typeof entry !== "object") continue;
      let qty = Math.max(1, Math.min(99, Math.round(Number(entry.qty) || 1)));
      const split = stripBakedQty(toHalfWidth(entry.name || "").trim().replace(/\s+/g, " "));
      const named = split.name;
      if (split.baked > 1 && !(Number(entry.qty) > 1)) qty = Math.max(1, Math.min(99, split.baked));
      if (named && typeof entry.id !== "string") {
        const key = "name:" + named;
        if (seen.has(key)) continue;
        seen.add(key);
        out.push({ name: named, qty });
        continue;
      }
      if (typeof entry.id !== "string" || !/^[a-z][a-z0-9-]+$/.test(entry.id) || seen.has(entry.id)) continue;
      seen.add(entry.id);
      out.push({ id: entry.id, qty });
    }
    return out;
  }

  function normalizeCardBook(value) {
    const src = asObject(value);
    const book = emptyCardBook();
    for (const id of Object.keys(asObject(src.deleted))) {
      if (src.deleted[id] === true) book.deleted[id] = true;
    }
    for (const id of Object.keys(asObject(src.patches))) {
      try {
      const patch = {};
      const raw = asObject(src.patches[id]);
      for (const key of ["title", "detail", "flag", "deadline", "source", "trophy", "name", "area", "map", "parent", "quest", "section", "template", "location"]) {
        if (Object.prototype.hasOwnProperty.call(raw, key) && (typeof raw[key] === "string" || raw[key] == null)) {
          patch[key] = raw[key] == null ? "" : String(raw[key]);
        }
      }
      if (Object.prototype.hasOwnProperty.call(raw, "missable")) patch.missable = raw.missable === true;
      if (Array.isArray(raw.items)) patch.items = itemLinks(raw.items);
      if (Array.isArray(raw.blocks)) patch.blocks = normalizeBlocks(raw.blocks);
      if (Array.isArray(raw.flags)) patch.flags = raw.flags.filter(id => typeof id === "string" && id).slice(0, 64);
      if (Array.isArray(raw.enemies)) patch.enemies = enemyLinks(raw.enemies);
      if (Array.isArray(raw.flow)) patch.flow = raw.flow.filter(token => typeof token === "string").slice(0, 500);
      if (typeof raw.enemyNote === "string") patch.enemyNote = raw.enemyNote;
      if (typeof raw.enemyImage === "string") patch.enemyImage = raw.enemyImage;
      if (Object.keys(patch).length) book.patches[id] = patch;
      } catch (error) {}
    }
    for (const id of Object.keys(asObject(src.custom))) {
      try {
      const raw = asObject(src.custom[id]);
      if (raw.kind !== "route" && raw.kind !== "catalog") continue;
      const card = { kind: raw.kind, id };
      if (raw.kind === "route") {
        for (const key of CARD_FIELDS) card[key] = raw[key] == null ? "" : String(raw[key]);
        card.trackId = typeof raw.trackId === "string" ? raw.trackId : "";
        card.chapterId = typeof raw.chapterId === "string" ? raw.chapterId : "";
        card.map = typeof raw.map === "string" ? raw.map : "";
        card.items = itemLinks(raw.items);
        if (Array.isArray(raw.blocks)) card.blocks = normalizeBlocks(raw.blocks);
        if (Array.isArray(raw.flags)) card.flags = raw.flags.filter(id => typeof id === "string" && id).slice(0, 64);
        if (Array.isArray(raw.enemies)) card.enemies = enemyLinks(raw.enemies);
        if (Array.isArray(raw.flow)) card.flow = raw.flow.filter(token => typeof token === "string").slice(0, 500);
        if (typeof raw.enemyNote === "string") card.enemyNote = raw.enemyNote;
        if (typeof raw.enemyImage === "string") card.enemyImage = raw.enemyImage;
      } else {
        card.catalogId = typeof raw.catalogId === "string" ? raw.catalogId : "";
        card.name = raw.name == null ? "" : String(raw.name);
        card.detail = raw.detail == null ? "" : String(raw.detail);
        card.area = raw.area == null ? "" : String(raw.area);
        card.source = raw.source == null ? "" : String(raw.source);
        card.map = typeof raw.map === "string" ? raw.map : "";
        card.missable = raw.missable === true;
        CATALOG_FIELDS.forEach(key => {
          if (key === "missable" || key === "name" || key === "detail" || key === "area" || key === "source" || key === "map") return;
          if (typeof raw[key] === "string") card[key] = raw[key];
        });
        if (raw.auto === "rest") card.auto = "rest";
      }
      book.custom[id] = card;
      } catch (error) {
        const failed = asObject(src.custom[id]);
        book.custom[id] = {
          kind: failed.kind === "catalog" ? "catalog" : "route",
          id: id,
          trackId: typeof failed.trackId === "string" ? failed.trackId : "",
          chapterId: typeof failed.chapterId === "string" ? failed.chapterId : "",
          catalogId: typeof failed.catalogId === "string" ? failed.catalogId : "",
          title: "このカードを表示できません。",
          name: "このカードを表示できません。",
          detail: "",
          flag: "story",
          flags: ["story"]
        };
      }
    }
    for (const key of Object.keys(asObject(src.chapters))) {
      const raw = asObject(src.chapters[key]);
      const chapter = { order: stringList(raw.order), known: stringList(raw.known) };
      if (Array.isArray(raw.sections)) {
        chapter.sections = raw.sections.filter(item => item && item.id).map(item => sectionRecord(item));
      }
      book.chapters[key] = chapter;
    }
    if (Array.isArray(src.templates)) {
      book.templates = src.templates.filter(item => item && item.id && item.label).map(item => {
        const row = { id: String(item.id), label: String(item.label) };
        if (item.scope === "route") row.scope = "route";
        return row;
      });
    }
    book.blockTemplates = normalizeBlockTemplates(src.blockTemplates);
    const labels = asObject(src.labels);
    book.labels = {};
    Object.keys(labels).forEach(key => {
      if (typeof labels[key] === "string" && labels[key].trim()) book.labels[key] = labels[key].trim();
    });
    book.difficulty = src.difficulty === "easy" || src.difficulty === "hard" ? src.difficulty : "normal";
    if (Array.isArray(src.achieveTags)) {
      const nextTags = [];
      src.achieveTags.forEach(id => {
        if (typeof id !== "string" || !id || id === "tips") return;
        const mapped = id === "missable" ? "deadline" : id;
        if (nextTags.indexOf(mapped) < 0) nextTags.push(mapped);
      });
      book.achieveTags = nextTags;
    }
    book.customTags = normalizeCustomTags(src.customTags);
    book.tagEdits = normalizeTagEdits(src.tagEdits);
    book.hiddenTags = stringList(src.hiddenTags).filter(id => id !== "tips" && id !== "missable").slice(0, 40);
    book.customIcons = normalizeCustomIcons(src.customIcons);
    book.places = {};
    Object.keys(asObject(src.places)).forEach(key => {
      const raw = asObject(src.places[key]);
      const name = typeof raw.name === "string" ? raw.name.trim() : "";
      const id = placeKey(name);
      if (!id) return;
      const usedAt = Number(raw.usedAt) || 0;
      if (!book.places[id] || usedAt >= (book.places[id].usedAt || 0)) book.places[id] = { name: name, usedAt: usedAt };
    });
    book.chapterLists = {};
    const lists = asObject(src.chapterLists);
    Object.keys(lists).forEach(trackId => {
      if (!Array.isArray(lists[trackId])) return;
      book.chapterLists[trackId] = lists[trackId].filter(chapter => chapter && chapter.id).map(chapter => ({
        id: String(chapter.id),
        title: chapter.title == null ? "" : String(chapter.title)
      }));
    });
    book.enemyEdits = normalizeEnemyEdits(src.enemyEdits);
    const callout = asObject(src.callout);
    book.callout = {};
    const calloutBg = colorValue(callout.bg);
    const calloutBorder = colorValue(callout.border);
    if (calloutBg) book.callout.bg = calloutBg;
    if (calloutBorder) book.callout.border = calloutBorder;
    return halfWalk(book);
  }

  function normalizeCustomTags(list) {
    const seen = new Set();
    return (Array.isArray(list) ? list : []).map(item => {
      if (!item || typeof item.id !== "string" || !/^tag-[a-z0-9]+$/.test(item.id) || seen.has(item.id)) return null;
      const label = String(item.label || "").trim().slice(0, 24);
      if (!label) return null;
      seen.add(item.id);
      const tag = { id: item.id, label: label, tone: TAG_TONES.indexOf(item.tone) >= 0 ? item.tone : "optional", chip: item.chip !== false };
      if (item.band === true) tag.band = true;
      return tag;
    }).filter(Boolean).slice(0, 40);
  }

  function normalizeTagEdits(value) {
    const out = {};
    Object.keys(asObject(value)).forEach(id => {
      if (!/^[a-z][a-z0-9-]*$/.test(id) || id === "tips" || id === "missable") return;
      const raw = asObject(value[id]);
      const edit = {};
      if (typeof raw.label === "string" && raw.label.trim()) edit.label = raw.label.trim().slice(0, 24);
      if (TAG_TONES.indexOf(raw.tone) >= 0) edit.tone = raw.tone;
      if (raw.band === true || raw.band === false) edit.band = raw.band === true;
      if (raw.chip === true || raw.chip === false) edit.chip = raw.chip === true;
      if (Object.keys(edit).length) out[id] = edit;
    });
    return out;
  }

  function sectionRecord(item) {
    const section = {
      id: String(item.id),
      title: item.title == null ? "" : String(item.title),
      map: item.map == null ? "" : String(item.map),
      note: item.note == null ? "" : String(item.note)
    };
    const bg = colorValue(item.bg);
    const border = colorValue(item.border);
    if (bg) section.bg = bg;
    if (border) section.border = border;
    if (item.parent) section.parent = String(item.parent);
    return section;
  }

  function cleanSections(sections) {
    const list = (sections || []).map(item => {
      const section = sectionRecord(item);
      section.title = sectionName(section.title || "");
      return section;
    });
    const ids = new Set(list.map(section => section.id));
    list.forEach(section => {
      if (!section.parent || section.parent === section.id || !ids.has(section.parent)) delete section.parent;
    });
    const byId = {};
    list.forEach(section => { byId[section.id] = section; });
    list.forEach(section => {
      const parent = section.parent && byId[section.parent];
      if (parent && parent.parent) delete section.parent;
    });
    return list;
  }

  function normalizeEnemyEdits(value) {
    const src = asObject(value);
    const edits = emptyEnemyEdits();
    Object.keys(asObject(src.deleted)).forEach(id => { if (src.deleted[id] === true) edits.deleted[id] = true; });
    Object.keys(asObject(src.patches)).forEach(id => {
      const patch = enemyFields(src.patches[id]);
      if (Object.keys(patch).length) edits.patches[id] = patch;
    });
    Object.keys(asObject(src.custom)).forEach(id => {
      const card = enemyFields(src.custom[id]);
      if (!card.name) return;
      card.id = id;
      edits.custom[id] = card;
    });
    edits.order = stringList(src.order);
    return edits;
  }

  function enemyFields(raw) {
    const src = asObject(raw);
    const card = {};
    ENEMY_FIELDS.forEach(key => {
      if (typeof src[key] !== "string") return;
      if (key === "kind" && !/^[a-z][a-z0-9-]{0,40}$/.test(src[key])) return;
      card[key] = src[key];
    });
    if (src.attrs && typeof src.attrs === "object" && !Array.isArray(src.attrs)) {
      card.attrs = {};
      Object.keys(src.attrs).forEach(key => {
        if (typeof src.attrs[key] === "string") card.attrs[key] = src.attrs[key];
      });
    }
    if (typeof src.notes === "string") card.notes = src.notes;
    if (Array.isArray(src.tags)) card.tags = src.tags.filter(tag => typeof tag === "string" && tag).slice(0, 24);
    return card;
  }

  function calloutColors(book, section) {
    const global = book && book.callout || {};
    return {
      bg: colorValue(section && section.bg) || colorValue(global.bg) || CALLOUT_DEFAULT.bg,
      border: colorValue(section && section.border) || colorValue(global.border) || CALLOUT_DEFAULT.border
    };
  }

  function resolveSections(row, book, trackId, chapterId) {
    const saved = book.chapters[chapterKey(trackId, chapterId)];
    const base = row && Array.isArray(row.sections) ? row.sections : [];
    const list = saved && saved.sections && saved.sections.length ? saved.sections : base;
    if (list.length) return cleanSections(list);
    return [{ id: chapterId + "-sec-1", title: "本章", map: "", note: "" }];
  }

  function cloneBook(book) {
    return normalizeCardBook(JSON.parse(JSON.stringify(book || emptyCardBook())));
  }

  function chapterKey(trackId, chapterId) {
    return trackId + ":" + chapterId;
  }

  function catalogKey(catalogId) {
    return "catalog:" + catalogId;
  }

  function applyPatch(item, patch) {
    const out = Object.assign({}, item);
    if (!patch) return out;
    for (const key of CARD_FIELDS) {
      if (Object.prototype.hasOwnProperty.call(patch, key)) out[key] = patch[key];
    }
    if (Object.prototype.hasOwnProperty.call(patch, "blocks")) out.blocks = normalizeBlocks(patch.blocks);
    if (Object.prototype.hasOwnProperty.call(patch, "flags")) out.flags = patch.flags.slice();
    if (Object.prototype.hasOwnProperty.call(patch, "items")) out.items = itemLinks(patch.items);
    if (Object.prototype.hasOwnProperty.call(patch, "enemies")) out.enemies = enemyLinks(patch.enemies);
    if (Object.prototype.hasOwnProperty.call(patch, "enemyNote")) out.enemyNote = patch.enemyNote || "";
    if (Object.prototype.hasOwnProperty.call(patch, "enemyImage")) out.enemyImage = patch.enemyImage || "";
    if (Object.prototype.hasOwnProperty.call(patch, "flow")) {
      if (Array.isArray(patch.flow) && patch.flow.length) out.flow = patch.flow.slice();
      else delete out.flow;
    }
    if (cardFlags(out).indexOf("trophy") < 0 || !out.trophy) delete out.trophy;
    if (cardFlags(out).indexOf("item") < 0) delete out.items;
    if (!out.map) delete out.map;
    return out;
  }

  function indexRoute(route) {
    const byId = new Map();
    const home = new Map();
    for (const trackId of Object.keys(route || {})) {
      for (const row of route[trackId] || []) {
        for (const item of row.items || []) {
          if (!item || !item.id) continue;
          byId.set(item.id, item);
          home.set(item.id, { trackId, chapterId: row.chapterId });
        }
      }
    }
    return { byId, home };
  }

  function ownedElsewhere(book, id, key) {
    for (const other of Object.keys(book.chapters || {})) {
      if (other === key) continue;
      if ((book.chapters[other].order || []).indexOf(id) >= 0) return true;
    }
    return false;
  }

  function insertNew(result, baseIds, id) {
    const baseIndex = baseIds.indexOf(id);
    let at = result.length;
    for (let i = baseIndex - 1; i >= 0; i -= 1) {
      const prev = result.indexOf(baseIds[i]);
      if (prev >= 0) {
        at = prev + 1;
        break;
      }
    }
    if (at === result.length) {
      for (let i = baseIndex + 1; i < baseIds.length; i += 1) {
        const next = result.indexOf(baseIds[i]);
        if (next >= 0) {
          at = next;
          break;
        }
      }
    }
    result.splice(at, 0, id);
  }

  function mergeIdList(baseIds, book, key) {
    const entry = book.chapters[key];
    const deleted = book.deleted || {};
    if (!entry) {
      return baseIds.filter(id => !deleted[id] && !ownedElsewhere(book, id, key));
    }
    const known = new Set(entry.known || []);
    const result = [];
    const used = new Set();
    for (const id of entry.order || []) {
      if (deleted[id] || used.has(id)) continue;
      result.push(id);
      used.add(id);
    }
    baseIds.forEach(id => {
      if (used.has(id) || deleted[id] || known.has(id) || ownedElsewhere(book, id, key)) return;
      insertNew(result, baseIds, id);
      used.add(id);
    });
    return result.filter(id => !deleted[id]);
  }

  function resolveRouteCard(id, routeIndex, book) {
    if (book.deleted && book.deleted[id]) return null;
    const custom = book.custom && book.custom[id];
    if (custom && custom.kind === "route") {
      const card = {
        id,
        flag: custom.flag,
        title: custom.title,
        detail: custom.detail,
        deadline: custom.deadline || "",
        source: custom.source || "",
        custom: true
      };
      if (cardFlags(custom).indexOf("trophy") >= 0 && custom.trophy) card.trophy = custom.trophy;
      if (custom.map) card.map = custom.map;
      if (custom.parent) card.parent = custom.parent;
        if (custom.quest) card.quest = custom.quest;
        if (custom.section) card.section = custom.section;
        if (custom.template) card.template = custom.template;
        if (custom.location) card.location = custom.location;
        if (cardFlags(custom).indexOf("item") >= 0 && custom.items && custom.items.length) card.items = itemLinks(custom.items);
        if (custom.blocks && custom.blocks.length) card.blocks = normalizeBlocks(custom.blocks);
        if (custom.flags && custom.flags.length) card.flags = custom.flags.slice();
        if (custom.enemies && custom.enemies.length) card.enemies = enemyLinks(custom.enemies);
        if (custom.enemyNote) card.enemyNote = custom.enemyNote;
        if (custom.enemyImage) card.enemyImage = custom.enemyImage;
        if (Array.isArray(custom.flow) && custom.flow.length) card.flow = custom.flow.slice();
      return card;
    }
    const base = routeIndex.byId.get(id);
    if (!base) return null;
    const card = applyPatch(base, book.patches && book.patches[id]);
    card.custom = false;
    return card;
  }

  function resolveChapterList(baseChapters, routeRows, book, trackId) {
    const base = (baseChapters || []).filter(chapter => chapter && chapter.id).map(chapter => ({
      id: String(chapter.id),
      title: chapter.title == null ? "" : String(chapter.title)
    }));
    const saved = book && book.chapterLists && book.chapterLists[trackId];
    if (Array.isArray(saved)) {
      return saved.filter(chapter => chapter && chapter.id).map(chapter => ({
        id: String(chapter.id),
        title: chapter.title == null ? "" : String(chapter.title)
      }));
    }
    const rows = routeRows || [];
    const authored = rows.some(row => row && Object.prototype.hasOwnProperty.call(row, "title"));
    if (!authored) return base;
    const baseById = new Map(base.map(chapter => [chapter.id, chapter]));
    const list = [];
    const seen = new Set();
    rows.forEach(row => {
      if (!row || !row.chapterId || seen.has(row.chapterId)) return;
      seen.add(row.chapterId);
      const known = baseById.get(row.chapterId);
      const title = row.title != null && row.title !== "" ? String(row.title) : ((known && known.title) || "");
      list.push({ id: String(row.chapterId), title: title });
    });
    return list;
  }

  function createChapterId(list) {
    const used = new Set((list || []).map(chapter => chapter.id));
    for (let attempt = 0; attempt < 30; attempt += 1) {
      const id = "ch-user-" + Date.now().toString(36) + "-" + attempt.toString(36);
      if (!used.has(id)) return id;
    }
    return "ch-user-" + Date.now().toString(36);
  }

  function nextChapterTitle(list) {
    let max = 0;
    (list || []).forEach((chapter, index) => {
      const match = /^Chapter\s+(\d+)$/.exec(chapter.title || "");
      const number = match ? Number(match[1]) : index + 1;
      if (number > max) max = number;
    });
    return "Chapter " + (max + 1);
  }

  function insertChapter(list, afterId) {
    const next = (list || []).map(chapter => ({ id: chapter.id, title: chapter.title || "" }));
    const id = createChapterId(next);
    const title = nextChapterTitle(next);
    let at = next.findIndex(chapter => chapter.id === afterId);
    if (at < 0) at = next.length - 1;
    next.splice(at + 1, 0, { id: id, title: title });
    return { list: next, id: id, title: title };
  }

  function renameChapter(list, id, title) {
    return (list || []).map(chapter => chapter.id === id ? { id: chapter.id, title: title } : { id: chapter.id, title: chapter.title || "" });
  }

  function commitChapterTitle(book, baseChapters, routeRows, trackId, chapterId, title) {
    const safe = normalizeCardBook(book);
    const list = resolveChapterList(baseChapters, routeRows, safe, trackId);
    const nextTitle = String(title || "").trim();
    if (!nextTitle || !list.some(chapter => chapter.id === chapterId)) return safe;
    safe.chapterLists = Object.assign({}, safe.chapterLists, {
      [trackId]: renameChapter(list, chapterId, nextTitle)
    });
    return safe;
  }

  function commitSectionText(book, routeRow, trackId, chapterId, sectionId, patch) {
    const safe = normalizeCardBook(book);
    const sections = resolveSections(routeRow, safe, trackId, chapterId).map(section => Object.assign({}, section));
    const section = sections.find(item => item.id === sectionId);
    if (!section) return safe;
    const src = patch || {};
    if (src.title != null) {
      const nextTitle = String(src.title).trim();
      if (nextTitle) section.title = nextTitle;
    }
    if (src.note != null) section.note = String(src.note).trim();
    saveSections(safe, chapterKey(trackId, chapterId), sections);
    return safe;
  }

  function alignChapterList(savedList, gameList, removedId) {
    if (!Array.isArray(savedList)) return null;
    const titles = new Map(savedList.filter(chapter => chapter && chapter.id).map(chapter => [chapter.id, chapter.title || ""]));
    const next = [];
    const seen = new Set();
    (gameList || []).forEach(chapter => {
      if (!chapter || !chapter.id || chapter.id === removedId) return;
      seen.add(chapter.id);
      next.push({ id: chapter.id, title: titles.has(chapter.id) ? titles.get(chapter.id) : (chapter.title || "") });
    });
    savedList.forEach(chapter => {
      if (!chapter || !chapter.id || seen.has(chapter.id) || chapter.id === removedId) return;
      next.push({ id: chapter.id, title: chapter.title || "" });
    });
    return next;
  }

  function moveChapter(list, id, delta) {
    const next = (list || []).map(chapter => ({ id: chapter.id, title: chapter.title || "" }));
    const at = next.findIndex(chapter => chapter.id === id);
    const to = at + delta;
    if (at < 0 || to < 0 || to >= next.length) return next;
    const item = next.splice(at, 1)[0];
    next.splice(to, 0, item);
    return next;
  }

  function deleteChapter(list, id) {
    return (list || []).filter(chapter => chapter.id !== id).map(chapter => ({ id: chapter.id, title: chapter.title || "" }));
  }

  function mergeTrack(route, chapterDefs, book, trackId) {
    const safeBook = normalizeCardBook(book);
    const routeIndex = indexRoute(route || {});
    const rows = (route && route[trackId]) || [];
    const list = resolveChapterList(chapterDefs, rows, safeBook, trackId);
    const byChapter = new Map(rows.map(row => [row.chapterId, row.items || []]));
    return list.map(chapter => {
      const baseItems = byChapter.get(chapter.id) || [];
      const ids = mergeIdList(baseItems.map(item => item && item.id).filter(Boolean), safeBook, chapterKey(trackId, chapter.id));
      for (const id of Object.keys(safeBook.custom)) {
        const custom = safeBook.custom[id];
        if (custom.kind !== "route" || custom.trackId !== trackId || custom.chapterId !== chapter.id) continue;
        if (safeBook.deleted[id] || ids.indexOf(id) >= 0 || ownedElsewhere(safeBook, id, chapterKey(trackId, chapter.id))) continue;
        ids.push(id);
      }
      const baseRow = rows.find(row => row.chapterId === chapter.id);
      return {
        chapterId: chapter.id,
        title: chapter.title || "",
        sections: resolveSections(baseRow, safeBook, trackId, chapter.id),
        items: ids.map(id => {
          try {
            return resolveRouteCard(id, routeIndex, safeBook);
          } catch (error) {
            return { id: id, flag: "story", title: "このカードを表示できません。", detail: "", source: "" };
          }
        }).filter(Boolean)
      };
    });
  }

  function resolveCatalogCard(id, baseById, book) {
    if (book.deleted && book.deleted[id]) return null;
    const custom = book.custom && book.custom[id];
    if (custom && custom.kind === "catalog") {
      const card = {
        id,
        name: custom.name,
        detail: custom.detail,
        area: custom.area || "",
        source: custom.source || "",
        map: custom.map || "",
        missable: custom.missable === true,
        custom: true
      };
      if (custom.location) card.location = custom.location;
      if (custom.auto === "rest") card.auto = "rest";
      return card;
    }
    const base = baseById.get(id);
    if (!base) return null;
    const patch = book.patches && book.patches[id];
    const card = Object.assign({}, base, { custom: false });
    if (patch) {
      for (const key of CATALOG_FIELDS) {
        if (Object.prototype.hasOwnProperty.call(patch, key)) card[key] = key === "missable" ? patch[key] === true : patch[key];
      }
    }
    return card;
  }

  function mergeCatalog(catalog, book, catalogId) {
    const safeBook = normalizeCardBook(book);
    const baseItems = catalog && Array.isArray(catalog.items) ? catalog.items : [];
    const baseById = new Map(baseItems.filter(item => item && item.id).map(item => [item.id, item]));
    const ids = mergeIdList([...baseById.keys()], safeBook, catalogKey(catalogId));
    for (const id of Object.keys(safeBook.custom)) {
      const custom = safeBook.custom[id];
      if (custom.kind !== "catalog" || custom.catalogId !== catalogId) continue;
      if (safeBook.deleted[id] || ids.indexOf(id) >= 0 || ownedElsewhere(safeBook, id, catalogKey(catalogId))) continue;
      ids.push(id);
    }
    return ids.map(id => resolveCatalogCard(id, baseById, safeBook)).filter(Boolean);
  }

  function exportCatalogs(baseCatalogs, book) {
    const base = baseCatalogs || {};
    const safe = normalizeCardBook(book);
    const names = new Set(Object.keys(base));
    for (const id of Object.keys(safe.custom || {})) {
      const custom = safe.custom[id];
      if (custom && custom.kind === "catalog" && custom.catalogId) names.add(custom.catalogId);
    }
    const catalogs = {};
    names.forEach(name => {
      const source = base[name] && typeof base[name] === "object" ? base[name] : { items: [] };
      catalogs[name] = Object.assign({}, source, {
        items: mergeCatalog(source, safe, name).map(item => {
          const copy = Object.assign({}, item);
          delete copy.custom;
          return copy;
        })
      });
    });
    return catalogs;
  }

  function validateExportBundle(route, catalogs, baseCatalogs) {
    const errors = [];
    const base = baseCatalogs || {};
    Object.keys(base).forEach(name => {
      const baseCount = (base[name] && base[name].items || []).length;
      const nextCount = (catalogs && catalogs[name] && catalogs[name].items || []).length;
      if (baseCount > 0 && nextCount === 0) errors.push(name + " の台帳が落ちています");
    });
    const ids = new Set();
    Object.keys(catalogs || {}).forEach(name => {
      (catalogs[name].items || []).forEach(item => { if (item && item.id) ids.add(item.id); });
    });
    const seen = new Set();
    Object.keys(route || {}).forEach(trackId => {
      (route[trackId] || []).forEach(row => {
        (row.items || []).forEach(item => {
          (item && item.items || []).forEach(link => {
            if (link && link.name && !link.id && link.qty >= 1) return;
            if (link && ids.has(link.id) && link.qty >= 1) return;
            const key = (item && item.id || "") + ":" + (link && link.id || "");
            if (seen.has(key)) return;
            seen.add(key);
            errors.push((item && item.id || "カード") + " の " + (link && link.id || "アイテム") + " が台帳にありません");
          });
        });
      });
    });
    return errors;
  }

  function orderWithMove(ids, movingId, beforeId, after) {
    const next = (Array.isArray(ids) ? ids : []).filter(id => id && id !== movingId);
    if (!beforeId) {
      next.push(movingId);
      return next;
    }
    let at = next.indexOf(beforeId);
    if (at < 0) at = next.length;
    else if (after) at += 1;
    next.splice(at, 0, movingId);
    return next;
  }

  function saveOrder(book, key, order, baseIds) {
    const prev = book.chapters[key];
    const known = new Set(prev && prev.known && prev.known.length ? prev.known : baseIds);
    for (const id of baseIds) {
      if (order.indexOf(id) >= 0) known.add(id);
    }
    book.chapters[key] = { order: order.slice(), known: [...known] };
    if (prev && prev.sections) book.chapters[key].sections = prev.sections;
    return book;
  }

  function saveSections(book, key, sections) {
    const prev = book.chapters[key] || { order: [], known: [] };
    book.chapters[key] = Object.assign({}, prev, {
      sections: cleanSections(sections)
    });
    return book;
  }

  function diffFields(base, next, fields) {
    const patch = {};
    const from = base || {};
    for (const key of fields) {
      const before = from[key] == null ? "" : from[key];
      const after = next[key] == null ? "" : next[key];
      if (key === "missable") {
        if ((from.missable === true) !== (next.missable === true)) patch.missable = next.missable === true;
        continue;
      }
      if (String(before) !== String(after)) patch[key] = after == null ? "" : after;
    }
    return patch;
  }

  function rememberRouteCustom(book, id, fields, trackId, chapterId) {
    book.custom[id] = {
      kind: "route",
      id,
      trackId,
      chapterId,
      title: fields.title,
      detail: fields.detail,
      flag: fields.flag,
      deadline: fields.deadline || "",
      source: fields.source || "",
      trophy: cardFlags(fields).indexOf("trophy") >= 0 ? fields.trophy || "" : "",
      map: fields.map || "",
      parent: fields.parent || "",
      quest: fields.quest || "",
      section: fields.section || "",
      template: fields.template || "",
      location: placeName(fields.location),
      items: itemLinks(fields.items),
      blocks: normalizeBlocks(fields.blocks),
      flags: cardFlags(fields),
      enemies: enemyLinks(fields.enemies),
      enemyNote: fields.enemyNote || "",
      enemyImage: fields.enemyImage || ""
    };
    if (Array.isArray(fields.flow) && fields.flow.length) book.custom[id].flow = fields.flow.slice();
  }

  function upsertRouteCard(book, baseItem, id, fields, trackId, chapterId, order, baseIds) {
    const next = cloneBook(book);
    if (next.custom[id] && next.custom[id].kind === "route") {
      rememberRouteCustom(next, id, fields, trackId, chapterId);
    } else if (baseItem) {
      const patch = diffFields(baseItem, fields, CARD_FIELDS);
      const nextItems = itemLinks(fields.items);
      const prevItems = itemLinks(baseItem && baseItem.items);
      if (JSON.stringify(nextItems) !== JSON.stringify(prevItems)) patch.items = nextItems;
      const nextFlags = cardFlags(fields);
      if (JSON.stringify(nextFlags) !== JSON.stringify(cardFlags(baseItem))) {
        patch.flags = nextFlags;
        patch.flag = nextFlags[0] || "";
      }
      const nextEnemies = enemyLinks(fields.enemies);
      if (JSON.stringify(nextEnemies) !== JSON.stringify(enemyLinks(baseItem && baseItem.enemies))) patch.enemies = nextEnemies;
      if (String(fields.enemyNote || "") !== String(baseItem.enemyNote || "")) patch.enemyNote = fields.enemyNote || "";
      if (String(fields.enemyImage || "") !== String(baseItem.enemyImage || "")) patch.enemyImage = fields.enemyImage || "";
      const nextFlow = Array.isArray(fields.flow) && fields.flow.length ? fields.flow : null;
      const prevFlow = Array.isArray(baseItem.flow) && baseItem.flow.length ? baseItem.flow : null;
      if (JSON.stringify(nextFlow) !== JSON.stringify(prevFlow)) patch.flow = nextFlow || [];
      const nextBlocks = blockPatchFor(baseItem, fields);
      if (nextBlocks) patch.blocks = nextBlocks;
      if (nextBlocks) {
        const plain = plainFromBlocks(nextBlocks);
        if (plain !== String(baseItem.detail || "")) patch.detail = plain;
      }
      if (Object.keys(patch).length) next.patches[id] = patch;
      else delete next.patches[id];
    } else {
      rememberRouteCustom(next, id, fields, trackId, chapterId);
    }
    delete next.deleted[id];
    return saveOrder(next, chapterKey(trackId, chapterId), order, baseIds);
  }

  function upsertCatalogCard(book, baseItem, id, fields, catalogId, order, baseIds) {
    const next = cloneBook(book);
    if (!baseItem || (next.custom[id] && next.custom[id].kind === "catalog")) {
      const custom = {
        kind: "catalog",
        id,
        catalogId,
        name: fields.name,
        detail: fields.detail,
        area: fields.area || "",
        source: fields.source || "",
        map: fields.map || "",
        missable: fields.missable === true
      };
      CATALOG_FIELDS.forEach(key => {
        if (custom[key] != null || fields[key] == null || key === "missable") return;
        custom[key] = fields[key];
      });
      next.custom[id] = custom;
    } else {
      const patch = diffFields(baseItem, fields, CATALOG_FIELDS.filter(key => key === "missable" || fields[key] != null));
      if (Object.keys(patch).length) next.patches[id] = patch;
      else delete next.patches[id];
    }
    delete next.deleted[id];
    return saveOrder(next, catalogKey(catalogId), order, baseIds);
  }

  function removeFromOrders(book, id) {
    for (const key of Object.keys(book.chapters)) {
      book.chapters[key].order = (book.chapters[key].order || []).filter(item => item !== id);
    }
  }

  function removeCard(book, id) {
    const next = cloneBook(book);
    next.deleted[id] = true;
    delete next.custom[id];
    delete next.patches[id];
    removeFromOrders(next, id);
    return next;
  }

  function createCardId(used) {
    const alphabet = "abcdefghijklmnopqrstuvwxyz0123456789";
    const taken = used || new Set();
    for (let attempt = 0; attempt < 30; attempt += 1) {
      let tail = "";
      for (let i = 0; i < 4; i += 1) tail += alphabet[Math.floor(Math.random() * alphabet.length)];
      const id = "user-" + Date.now().toString(36) + "-" + tail;
      if (!taken.has(id) && /^[a-z][a-z0-9]*(?:-[a-z0-9]+)+$/.test(id)) return id;
    }
    return "user-card-" + Date.now().toString(36);
  }

  function numberCards(items) {
    const list = Array.isArray(items) ? items.filter(item => item && item.id) : [];
    const ids = new Set(list.map(item => item.id));
    const kids = {};
    for (const item of list) {
      if (!item.parent || !ids.has(item.parent) || item.parent === item.id) continue;
      const chain = new Set([item.id]);
      let cursor = item.parent;
      let loop = false;
      while (cursor && ids.has(cursor)) {
        if (chain.has(cursor)) { loop = true; break; }
        chain.add(cursor);
        const parent = list.find(entry => entry.id === cursor);
        cursor = parent && parent.parent;
      }
      if (loop) continue;
      if (!kids[item.parent]) kids[item.parent] = [];
      kids[item.parent].push(item);
    }
    const childIds = new Set();
    Object.keys(kids).forEach(id => kids[id].forEach(child => childIds.add(child.id)));
    const numbers = {};
    const seen = new Set();
    const assign = (item, label) => {
      if (!item || seen.has(item.id)) return;
      seen.add(item.id);
      numbers[item.id] = label;
      (kids[item.id] || []).forEach((child, index) => assign(child, label + "-" + (index + 1)));
    };
    list.filter(item => !childIds.has(item.id)).forEach((item, index) => assign(item, String(index + 1)));
    return numbers;
  }

  function foldCards(flags, id, childrenOf, closed) {
    const next = Object.assign(Object.create(null), flags || {});
    const seen = new Set();
    const visit = current => {
      if (!current || seen.has(current)) return;
      seen.add(current);
      next[current] = closed === true;
      next["kids:" + current] = closed === true;
      const children = childrenOf && childrenOf[current];
      if (children) children.forEach(visit);
    };
    visit(id);
    return next;
  }

  function childDetailIds(id, childrenOf) {
    const out = [];
    const seen = new Set();
    const visit = current => {
      if (!current || seen.has(current)) return;
      seen.add(current);
      out.push(current);
      const children = childrenOf && childrenOf[current];
      if (children) children.forEach(visit);
    };
    const children = childrenOf && childrenOf[id];
    if (children) children.forEach(visit);
    return out;
  }

  function foldChildDetails(flags, id, childrenOf) {
    const next = Object.assign(Object.create(null), flags || {});
    childDetailIds(id, childrenOf).forEach(child => { next[child] = true; });
    return next;
  }

  function toggleChildDetails(flags, id, childrenOf) {
    const ids = childDetailIds(id, childrenOf);
    const close = ids.some(child => !flags || flags[child] !== true);
    const next = Object.assign(Object.create(null), flags || {});
    ids.forEach(child => { next[child] = close; });
    return { flags: next, closed: close };
  }

  function foldAll(flags, ids, closed) {
    const next = Object.assign(Object.create(null), flags || {});
    (ids || []).forEach(id => {
      if (!id) return;
      next[id] = closed === true;
      next["kids:" + id] = closed === true;
    });
    return next;
  }

  function clampMapFrame(frame, viewport) {
    const box = viewport || { width: 0, height: 0 };
    const viewWidth = Math.max(0, Number(box.width) || 0);
    const viewHeight = Math.max(0, Number(box.height) || 0);
    const maxWidth = Math.max(96, viewWidth - 16);
    const maxHeight = Math.max(96, viewHeight - 16);
    const width = Math.min(maxWidth, Math.max(Math.min(160, maxWidth), Number(frame && frame.width) || maxWidth));
    const height = Math.min(maxHeight, Math.max(Math.min(120, maxHeight), Number(frame && frame.height) || maxHeight));
    const left = Math.min(Math.max(8, Number(frame && frame.left) || 8), Math.max(8, viewWidth - width - 8));
    const top = Math.min(Math.max(8, Number(frame && frame.top) || 8), Math.max(8, viewHeight - height - 8));
    return { left: left, top: top, width: width, height: height };
  }

  function fitMapPanel(request, viewport) {
    const ratio = Number(request && request.ratio) > 0 ? Number(request.ratio) : 1;
    const padX = Number(request && request.padX) >= 0 ? Number(request.padX) : 16;
    const chrome = Number(request && request.chrome) >= 0 ? Number(request.chrome) : 48;
    const viewW = Math.max(0, Number(viewport && viewport.width) || 0);
    const viewH = Math.max(0, Number(viewport && viewport.height) || 0);
    const minImage = 96;
    const maxImageW = Math.max(minImage, viewW - 16 - padX);
    const maxImageH = Math.max(minImage / ratio, viewH - 16 - chrome);
    let imageWidth = Number(request && request.imageWidth) || Math.min(800, maxImageW);
    let imageHeight = imageWidth / ratio;
    if (imageWidth > maxImageW) {
      imageWidth = maxImageW;
      imageHeight = imageWidth / ratio;
    }
    if (imageHeight > maxImageH) {
      imageHeight = maxImageH;
      imageWidth = imageHeight * ratio;
    }
    if (imageWidth < minImage && minImage <= maxImageW && minImage / ratio <= maxImageH) {
      imageWidth = minImage;
      imageHeight = imageWidth / ratio;
    }
    const width = Math.round(imageWidth + padX);
    const height = Math.round(imageHeight + chrome);
    let left = request && request.anchorRight != null ? Number(request.anchorRight) - width : Number(request && request.left);
    let top = request && request.anchorBottom != null ? Number(request.anchorBottom) - height : Number(request && request.top);
    if (!Number.isFinite(left)) left = 8;
    if (!Number.isFinite(top)) top = 8;
    left = Math.min(Math.max(8, left), Math.max(8, viewW - width - 8));
    top = Math.min(Math.max(8, top), Math.max(8, viewH - height - 8));
    return {
      left: Math.round(left),
      top: Math.round(top),
      width: width,
      height: height,
      imageWidth: Math.round(width - padX)
    };
  }

  function defaultMapFrame(viewport, anchor) {
    const box = viewport || { width: 0, height: 0 };
    const mobile = (Number(box.width) || 0) < 720;
    const width = mobile ? Math.min(260, Math.max(96, (Number(box.width) || 0) - 24)) : 800;
    const height = mobile ? 200 : 580;
    const placed = clampMapFrame({
      left: (Number(box.width) || 0) - width - 12,
      top: (Number(box.height) || 0) - height - 12,
      width: width,
      height: height
    }, box);
    const hits = frame => anchor && frame.left < anchor.right && frame.left + frame.width > anchor.left && frame.top < anchor.bottom && frame.top + frame.height > anchor.top;
    if (!hits(placed)) return placed;
    const above = clampMapFrame({ left: placed.left, top: 12, width: placed.width, height: placed.height }, box);
    if (!hits(above)) return above;
    return clampMapFrame({ left: 12, top: placed.top, width: placed.width, height: placed.height }, box);
  }

  function avoidMapFrame(frame, viewport, anchor) {
    const placed = clampMapFrame(frame, viewport);
    if (!anchor || anchor.left == null) return placed;
    const button = {
      left: Number(anchor.left) || 0,
      top: Number(anchor.top) || 0,
      right: Number(anchor.right != null ? anchor.right : (Number(anchor.left) || 0) + (Number(anchor.width) || 0)),
      bottom: Number(anchor.bottom != null ? anchor.bottom : (Number(anchor.top) || 0) + (Number(anchor.height) || 0))
    };
    const hits = box => box.left < button.right && box.left + box.width > button.left && box.top < button.bottom && box.top + box.height > button.top;
    if (!hits(placed)) return placed;
    const viewW = Math.max(0, Number(viewport && viewport.width) || 0);
    const viewH = Math.max(0, Number(viewport && viewport.height) || 0);
    const candidates = [
      { left: button.right, top: button.top },
      { left: button.left - placed.width, top: button.top },
      { left: button.left, top: button.bottom },
      { left: button.left, top: button.top - placed.height },
      { left: 8, top: 8 },
      { left: viewW - placed.width - 8, top: 8 },
      { left: 8, top: viewH - placed.height - 8 },
      { left: viewW - placed.width - 8, top: viewH - placed.height - 8 }
    ];
    for (let i = 0; i < candidates.length; i += 1) {
      const next = clampMapFrame({ left: candidates[i].left, top: candidates[i].top, width: placed.width, height: placed.height }, viewport);
      if (!hits(next)) return next;
    }
    const below = clampMapFrame({ left: 8, top: button.bottom, width: placed.width, height: Math.max(120, viewH - button.bottom - 8) }, viewport);
    if (!hits(below)) return below;
    const above = clampMapFrame({ left: 8, top: 8, width: placed.width, height: Math.max(120, button.top - 16) }, viewport);
    if (!hits(above)) return above;
    return placed;
  }

  function numberChapter(items, sections) {
    return numberCards(displayItems(items, sections));
  }

  const CIRCLED = "①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳";

  function circledNumber(value) {
    const number = Number(value);
    if (number >= 1 && number <= CIRCLED.length) return CIRCLED.charAt(number - 1);
    return "(" + number + ")";
  }

  function tokenNumber(token) {
    const circled = CIRCLED.indexOf(token);
    if (circled >= 0) return circled + 1;
    const match = /^\((\d+)\)$/.exec(token || "");
    return match ? Number(match[1]) : 0;
  }

  function numbersFromTitle(title, label) {
    if (!title || !label || title.indexOf(label) !== 0) return [];
    let rest = title.slice(label.length).replace(/\s+/g, "");
    if (!rest) return [];
    const piece = "(?:[①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳]|\\(\\d+\\))";
    const pattern = new RegExp("^(" + piece + ")(?:[〜~\\-－](" + piece + "))?");
    const nums = [];
    while (rest) {
      const match = rest.match(pattern);
      if (!match) break;
      const start = tokenNumber(match[1]);
      const end = match[2] ? tokenNumber(match[2]) : start;
      if (!start || !end) break;
      const low = Math.min(start, end);
      const high = Math.max(start, end);
      for (let n = low; n <= high && nums.length < 24; n += 1) nums.push(n);
      if (!match[0]) break;
      rest = rest.slice(match[0].length);
    }
    return nums;
  }

  function headingPass(items, templates, seed) {
    const list = (templates || []).filter(item => item && item.id && item.label).slice().sort((a, b) => b.label.length - a.label.length);
    const byId = {};
    const scopeByLabel = {};
    list.forEach(item => {
      byId[item.id] = item.label;
      scopeByLabel[item.label] = item.scope === "route" ? "route" : "chapter";
    });
    const used = {};
    if (seed) {
      Object.keys(seed).forEach(label => {
        if (scopeByLabel[label] === "route") used[label] = seed[label];
      });
    }
    const headings = {};
    for (const item of items || []) {
      if (!item) continue;
      if (item.template && byId[item.template]) {
        const label = byId[item.template];
        const next = (used[label] || 0) + 1;
        used[label] = next;
        headings[item.id] = label + circledNumber(next);
        continue;
      }
      const title = item.title || "";
      for (const template of list) {
        const nums = numbersFromTitle(title, template.label);
        if (!nums.length) continue;
        used[template.label] = Math.max(used[template.label] || 0, nums.reduce((max, n) => Math.max(max, n), 0));
        break;
      }
    }
    return { headings, used };
  }

  function templateHeadings(items, templates, seed) {
    return headingPass(items, templates, seed).headings;
  }

  function routeTemplateHeadings(chapters, templates) {
    const headings = {};
    const list = (templates || []).filter(item => item && item.id && item.label);
    let carry = {};
    (chapters || []).forEach(chapter => {
      if (!chapter) return;
      const pass = headingPass(displayItems(chapter.items, chapter.sections), templates, carry);
      Object.assign(headings, pass.headings);
      const next = {};
      list.forEach(template => {
        if (template.scope === "route" && pass.used[template.label]) next[template.label] = pass.used[template.label];
      });
      carry = next;
    });
    return headings;
  }

  function visibleMap(item, section) {
    const shared = section && section.map ? section.map : "";
    const own = item && item.map ? item.map : "";
    if (own && own !== shared) return own;
    return shared;
  }

  function overworldMap(id) {
    return id === "z2-west" || id === "z2-east" || id === "z2-maze" || id === "z2-death";
  }

  // 子チャプターの地図を保存したとき、カード側の古い地上図だけを外す。
  // 神殿・洞窟・メガネ岩のタブと、町の中の地図はそのまま残す。
  function followSectionMap(itemMap, sectionMap, presets) {
    const own = String(itemMap || "");
    const shared = String(sectionMap || "");
    if (!own || own === shared) return "";
    if (!shared) return own;
    const group = mapSegments(shared, presets);
    if (group.indexOf(own) >= 0) return own;
    if (overworldMap(own)) return "";
    return own;
  }

  function freshLibrarySrc(readyKey, currentSrc, key, url) {
    if (!url) return "";
    const current = String(currentSrc || "");
    if (String(readyKey || "") === String(key || "") && (current === url || (url && current.slice(-url.length) === url))) return "";
    return url;
  }

  function displayItems(items, sections) {
    const groups = sections && sections.length ? sections : [{ id: "" }];
    const known = new Set(groups.map(section => section.id));
    const sectionOf = item => item && item.section && known.has(item.section) ? item.section : groups[0].id;
    const out = [];
    groups.forEach(section => {
      const mine = (items || []).filter(item => sectionOf(item) === section.id);
      const ids = new Set(mine.map(item => item.id));
      const kids = {};
      const tops = [];
      mine.forEach(item => {
        if (item.parent && ids.has(item.parent) && item.parent !== item.id) {
          if (!kids[item.parent]) kids[item.parent] = [];
          kids[item.parent].push(item);
        } else tops.push(item);
      });
      const seen = new Set();
      const append = item => {
        if (!item || seen.has(item.id)) return;
        seen.add(item.id);
        out.push(item);
        (kids[item.id] || []).forEach(append);
      };
      tops.forEach(append);
    });
    return out;
  }

  function withChildIds(ids, items) {
    const wanted = new Set(ids || []);
    (items || []).forEach(item => {
      if (item && item.parent && wanted.has(item.parent)) wanted.add(item.id);
    });
    return (items || []).filter(item => item && wanted.has(item.id)).map(item => item.id);
  }

  function orderAfterSectionMove(order, movingIds, sectionOf, targetSection) {
    const moving = new Set(movingIds || []);
    const kept = (order || []).filter(id => !moving.has(id));
    const moved = (order || []).filter(id => moving.has(id));
    let at = kept.length;
    for (let i = kept.length - 1; i >= 0; i -= 1) {
      if (sectionOf(kept[i]) === targetSection) {
        at = i + 1;
        break;
      }
    }
    return kept.slice(0, at).concat(moved, kept.slice(at));
  }

  function orderInsertGroup(order, movingIds, beforeId, after) {
    const moving = new Set(movingIds || []);
    const rest = (order || []).filter(id => !moving.has(id));
    const block = (order || []).filter(id => moving.has(id));
    let at = beforeId ? rest.indexOf(beforeId) : rest.length;
    if (at < 0) at = rest.length;
    else if (after) at += 1;
    return rest.slice(0, at).concat(block, rest.slice(at));
  }

  function groupMovePlan(sourceItems, movingIds, options) {
    const opts = options || {};
    const items = [];
    const seen = new Set();
    (sourceItems || []).concat(opts.extraItems || []).forEach(item => {
      if (!item || !item.id || seen.has(item.id)) return;
      seen.add(item.id);
      items.push(item);
    });
    const moving = withChildIds(movingIds, items).filter(id => id && id !== opts.beforeId);
    const baseOrder = opts.same ? (opts.sourceOrder || []) : (opts.destOrder || []).concat(moving);
    let beforeId = opts.beforeId || "";
    let after = !!opts.after;
    if (opts.mode === "nest" && beforeId) {
      let anchor = beforeId;
      const scan = opts.same ? (opts.sourceOrder || []) : (opts.destOrder || []);
      items.forEach(item => {
        if (!item || item.parent !== beforeId || moving.indexOf(item.id) >= 0) return;
        if (scan.indexOf(item.id) > scan.indexOf(anchor)) anchor = item.id;
      });
      beforeId = anchor;
      after = true;
    }
    const order = orderInsertGroup(baseOrder, moving, beforeId, after);
    const parents = {};
    const sections = {};
    moving.forEach(id => {
      const item = items.find(entry => entry && entry.id === id) || {};
      let parent = item.parent || "";
      const internal = parent && moving.indexOf(parent) >= 0;
      if (internal) parent = item.parent || "";
      else if (opts.mode === "nest") parent = opts.nestUnder || opts.beforeId || "";
      else if (opts.unnest || opts.mode === "section") parent = "";
      else if (opts.neighborParent != null) parent = items.some(entry => entry && entry.parent === id) && opts.neighborParent ? "" : opts.neighborParent;
      else if (parent && !opts.same) parent = "";
      parents[id] = parent;
      sections[id] = opts.sectionId || item.section || "";
    });
    return { moving, order, parents, sections };
  }

  const UI_LABELS = {
    "delete": "削除",
    "add": "＋追加",
    "copy": "コピー",
    "pick": "選択",
    "moveSelected": "選択を移動",
    "export": "書き出す",
    "up": "上へ",
    "down": "下へ",
    "edit": "編集",
    "move": "移動",
    "detail": "詳細",
    "map": "MAP",
    "kids": "中のカード",
    "addCard": "カードを追加",
    "addSection": "子チャプターを追加",
    "rename": "名前",
    "hint": "ヒント",
    "save": "保存",
    "cancel": "キャンセル",
    "templates": "定型文",
    "import": "読み込む",
    "resetEdits": "編集をすべて戻す",
    "endEdit": "編集を終了",
    "openSettings": "設定",
    "tab-route": "ルート",
    "tab-quests": "依頼",
    "tab-trophies": "トロフィー",
    "tab-items": "アイテム",
    "tab-settings": "設定",
    "tab-enemies": "エネミー"
  };

  function labelText(book, key, fallback) {
    const custom = book && book.labels && typeof book.labels[key] === "string" ? book.labels[key].trim() : "";
    if (custom) return custom;
    if (UI_LABELS[key]) return UI_LABELS[key];
    return fallback || key;
  }

  function sectionName(title) {
    return String(title || "").replace(/^\s*(?:[（(]\s*\d+\s*[)）]|[0-9０-９]+\s*[.．、])\s*/, "").trim();
  }

  function activeTemplates(book, defaults) {
    const custom = book && Array.isArray(book.templates) ? book.templates : [];
    return custom.length ? custom : (defaults || DEFAULT_TEMPLATES);
  }

  function escapeRichText(value) {
    return String(value || "").replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
  }

  function collapseEntities(value) {
    let text = String(value || "");
    for (let pass = 0; pass < 12; pass += 1) {
      const next = text.replace(/&(?:amp|lt|gt|quot|apos|#0*39|#x0*27|#0*38|#x0*26|#0*60|#x0*3c|#0*62|#x0*3e|#0*34|#x0*22);/gi, entity => {
        const body = entity.slice(1, -1).toLowerCase().replace(/^#x0+/, "#x").replace(/^#0+/, "#");
        if (body === "amp" || body === "#38" || body === "#x26") return "&";
        if (body === "lt" || body === "#60" || body === "#x3c") return "<";
        if (body === "gt" || body === "#62" || body === "#x3e") return ">";
        if (body === "quot" || body === "#34" || body === "#x22") return '"';
        if (body === "apos" || body === "#39" || body === "#x27") return "'";
        return entity;
      });
      if (next === text) return text;
      text = next;
    }
    return text;
  }

  function colorValue(value) {
    const raw = String(value || "").trim();
    const hex = raw.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
    if (hex) {
      let h = hex[1].toLowerCase();
      if (h.length === 3) h = h.split("").map(ch => ch + ch).join("");
      return "#" + h;
    }
    const rgb = raw.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
    if (!rgb) return "";
    return "#" + rgb.slice(1, 4).map(part => Math.max(0, Math.min(255, Number(part))).toString(16).padStart(2, "0")).join("");
  }

  function spanAttrs(raw) {
    const attr = String(raw || "");
    const styleMatch = attr.match(/style\s*=\s*"([^"]*)"|style\s*=\s*'([^']*)'/i);
    const parts = [];
    if (styleMatch) {
      String(styleMatch[1] || styleMatch[2] || "").split(";").forEach(bit => {
        const splitAt = bit.indexOf(":");
        if (splitAt < 0) return;
        const key = bit.slice(0, splitAt).trim().toLowerCase();
        const val = bit.slice(splitAt + 1).trim();
        if (key === "color" || key === "background-color") {
          const color = colorValue(val);
          if (color) parts.push(key + ":" + color);
        } else if (key === "font-size" && /^(?:0\.85em|1em|1\.25em)$/i.test(val)) {
          parts.push("font-size:" + val.toLowerCase());
        } else if (key === "font-family") {
          const fam = val.toLowerCase();
          if (fam.includes("mono")) parts.push("font-family:ui-monospace,monospace");
          else if (fam.includes("serif") && !fam.includes("sans")) parts.push("font-family:serif");
        }
      });
    }
    const colorAttr = attr.match(/\scolor\s*=\s*"([^"]*)"|\scolor\s*=\s*'([^']*)'/i);
    if (colorAttr && !parts.some(part => part.startsWith("color:"))) {
      const color = colorValue(colorAttr[1] || colorAttr[2]);
      if (color) parts.push("color:" + color);
    }
    return parts.length ? ' style="' + parts.join(";") + '"' : "";
  }

  function sanitizeRich(input) {
    const html = String(input || "").replace(/<!--[\s\S]*?-->/g, "");
    const out = [];
    const stack = [];
    const re = /<\/?([a-zA-Z0-9]+)([^<>]*)>|[^<]+/g;
    let match;
    while ((match = re.exec(html))) {
      if (match[0][0] !== "<") {
        out.push(escapeRichText(collapseEntities(match[0])));
        continue;
      }
      const name = match[1].toLowerCase();
      const closing = match[0][1] === "/";
      if (name === "br") {
        if (!closing) out.push("<br>");
        continue;
      }
      if (name === "div" || name === "p") {
        if (closing && out.length && out[out.length - 1] !== "<br>") out.push("<br>");
        continue;
      }
      const mapped = { b: "b", strong: "b", i: "i", em: "i", u: "u", s: "s", strike: "s", span: "span", font: "span" }[name];
      if (!mapped) continue;
      if (closing) {
        const at = stack.lastIndexOf(mapped);
        if (at < 0) continue;
        while (stack.length > at) out.push("</" + stack.pop() + ">");
        continue;
      }
      if (mapped === "span") {
        const attrs = spanAttrs(match[2] || "");
        if (!attrs) continue;
        out.push("<span" + attrs + ">");
      } else out.push("<" + mapped + ">");
      stack.push(mapped);
    }
    while (stack.length) out.push("</" + stack.pop() + ">");
    return out.join("").replace(/(?:<br>)+$/g, "");
  }

  const LIBRARY_FOLDERS = [
    { id: "maps", label: "MAP" },
    { id: "enemies", label: "エネミー" },
    { id: "images", label: "その他" }
  ];

  function libraryFolderId(value) {
    const id = String(value || "").trim().replace(/[\\/:*?"<>|]+/g, "").replace(/\s+/g, "-").replace(/^\.+/, "").slice(0, 40);
    return id === "." || id === ".." ? "" : id;
  }

  function libraryFileName(name) {
    const base = String(name || "image.png").split(/[\\/]/).pop().toLowerCase();
    const clean = base.replace(/[^a-z0-9._-]+/g, "-").replace(/^-+/, "");
    if (/^[a-z0-9][a-z0-9._-]*\.(?:png|jpe?g|gif|webp)$/.test(clean)) return clean;
    return "image.png";
  }

  function libraryFolderPath(value) {
    return String(value || "").split(/[\\/]+/).map(libraryFolderId).filter(Boolean).join("/");
  }

  function libraryKey(folder, name) {
    const id = libraryFolderPath(folder) || "images";
    return id + "/" + libraryFileName(name);
  }

  function bareImageKey(url) {
    const match = String(url || "").match(/finalfantasy-jun-site\.com\/ff7_remake\/([^?#]+)/i);
    if (!match) return "";
    const path = match[1];
    const story = path.match(/^story\/chapter(\d+)\/([^/]+)$/i);
    if (story) return "jun-ch" + String(story[1]).padStart(2, "0") + "-" + story[2].toLowerCase();
    const quest = path.match(/^quest\/images\/([^/]+)$/i);
    if (quest) return "jun-quest-" + quest[1].toLowerCase();
    const field = path.match(/^field\/images\/([^/]+)$/i);
    if (field) return "jun-field-" + field[1].toLowerCase();
    const enemy = path.match(/^enemy\/img\/([^/]+)$/i);
    if (enemy) return "jun-enemy-" + enemy[1].toLowerCase();
    const base = path.split("/").pop();
    return base ? "jun-" + base.toLowerCase() : "";
  }

  function imageKeyFromUrl(url, folder) {
    const file = bareImageKey(url);
    if (!file) return "";
    const dir = folder || (String(url).indexOf("/enemy/img/") >= 0 ? "enemies" : "maps");
    return libraryKey(dir, file);
  }

  function isRepoImagePath(value) {
    const path = String(value || "").trim();
    const lists = [];
    if (typeof globalThis !== "undefined" && globalThis) {
      if (Array.isArray(globalThis.MAP_FILES)) lists.push.apply(lists, globalThis.MAP_FILES);
      if (Array.isArray(globalThis.IMAGE_FILES)) lists.push.apply(lists, globalThis.IMAGE_FILES);
    }
    return lists.some(entry => entry && entry.file === path);
  }

  function mapSegments(mapId, presets) {
    const ids = (presets || []).map(entry => entry && entry.id).filter(Boolean);
    const id = String(mapId || "");
    if (/^oracles-/.test(id)) {
      const entry = (presets || []).find(m => m && m.id === id);
      if (entry && entry.atlas) return presets.filter(m => m && m.atlas === entry.atlas && m.id).map(m => m.id);
    }
    const palace = id.match(/^(z2-palace-\d+)(?:-[a-z])?$/);
    if (palace) {
      const prefix = palace[1];
      const segs = ids.filter(item => item.indexOf(prefix + "-") === 0 && item.length === prefix.length + 2).sort();
      if (ids.indexOf(prefix) >= 0) segs.push(prefix);
      return segs.length ? segs : [id];
    }
    const town = id.match(/^(z2-town-.+)-[a-z]$/);
    if (town) {
      const prefix = town[1];
      const segs = ids.filter(item => item.indexOf(prefix + "-") === 0 && item.length === prefix.length + 2).sort();
      return segs.length ? segs : [id];
    }
    if (id === "z2-death" || /^z2-dm-cave-\d+$/.test(id)) {
      const list = ["z2-death"];
      if (ids.indexOf("z2-legend") >= 0) list.push("z2-legend");
      ids.forEach(item => {
        if (/^z2-dm-cave-/.test(item)) list.push(item);
      });
      return list;
    }
    if (/^z2-dm-rock(?:-[a-z]+)?$/.test(id)) {
      const segs = [];
      ids.forEach(item => {
        if (/^z2-dm-rock-[a-z]+$/.test(item)) segs.push(item);
      });
      if (ids.indexOf("z2-dm-rock") >= 0) segs.push("z2-dm-rock");
      return segs.length ? segs : [id];
    }
    if (id === "z2-west" || id === "z2-east" || id === "z2-maze" || id === "z2-legend") {
      const primary = id === "z2-legend" ? "z2-west" : id;
      const list = [primary];
      if (ids.indexOf("z2-legend") >= 0) list.push("z2-legend");
      return list;
    }
    return id ? [id] : [];
  }

  function mapTabLabel(id, presets) {
    const text = String(id || "");
    if (/^z2-palace-\d+$/.test(text) || text === "z2-dm-rock") return "全体";
    if (text === "z2-legend") return "凡例";
    if (text === "z2-death") return "地上";
    if (text === "z2-dm-rock-under") return "器の洞窟";
    const cave = text.match(/^z2-dm-cave-(\d+)$/);
    if (cave) return "洞窟" + String(Number(cave[1]));
    const rock = text.match(/^z2-dm-rock-([a-g])$/);
    if (rock) return rock[1].toUpperCase();
    const letter = text.match(/^(?:z2-palace-\d+|z2-town-.+)-([a-z])$/);
    if (letter) return letter[1].toUpperCase();
    const preset = (presets || []).find(entry => entry && entry.id === text);
    return (preset && (preset.tabLabel || preset.label)) || text || "地図";
  }

  function mapChoice(map, files, presets) {
    const list = files || [];
    const repo = list.find(entry => entry && (entry.id === map || entry.file === map));
    const preset = (presets || []).find(entry => entry && entry.id === map);
    let key = "";
    let fallback = "";
    let label = "";
    if (repo) {
      fallback = repo.file || "";
      key = repo.file && /^maps\//.test(repo.file) ? repo.file : libraryKey("maps", (repo.id || "map") + ".png");
      label = repo.label || "";
    } else if (preset) {
      key = libraryKey("maps", preset.id + ".png");
      label = preset.label || "";
    } else {
      const text = String(map || "").trim();
      if (/^maps\/.+\.(?:png|jpe?g|gif|webp)$/i.test(text)) {
        key = text;
        fallback = text;
      } else if (isLibraryKey(text)) key = text;
      else {
        const hot = imageKeyFromUrl(text, "maps");
        if (hot) key = hot;
        else fallback = text;
      }
    }
    return { libraryKey: key, fallback: fallback, label: label };
  }

  function isLibraryKey(value) {
    const text = String(value || "").trim();
    if (isRepoImagePath(text)) return false;
    if (/^jun-[a-z0-9._-]+\.(?:png|jpe?g|gif|webp)$/i.test(text)) return true;
    const parts = text.split("/");
    if (parts.length < 2) return false;
    const file = parts.pop();
    if (!parts.every(part => part && libraryFolderId(part) === part)) return false;
    return /^[a-z0-9][a-z0-9._-]*\.(?:png|jpe?g|gif|webp)$/i.test(file);
  }

  function normalizeLibraryKey(value, folder) {
    const text = String(value || "").trim();
    if (!text) return "";
    if (text.indexOf("/") > 0 && isLibraryKey(text)) return text;
    if (/^jun-[a-z0-9._-]+\.(?:png|jpe?g|gif|webp)$/i.test(text)) return libraryKey(folder || "maps", text);
    return text;
  }

  function moveLibraryKey(path, folder) {
    const current = normalizeLibraryKey(path);
    const file = current.split("/").pop();
    return libraryKey(folder, file);
  }

  function emptyEditHistory(limit) {
    return { undo: [], redo: [], limit: limit || 100 };
  }

  function editBook(snapshot) {
    if (!snapshot) return {};
    const parsed = typeof snapshot === "string" ? JSON.parse(snapshot) : snapshot;
    return parsed && parsed.book ? parsed : { book: parsed, text: {} };
  }

  function describeEdit(before, after) {
    const left = editBook(before);
    const right = editBook(after);
    if (JSON.stringify(left.text || {}) !== JSON.stringify(right.text || {}) && JSON.stringify(left.book || {}) === JSON.stringify(right.book || {})) return "表示文";
    const a = left.book || {};
    const b = right.book || {};
    const filled = book => ["deleted", "patches", "custom", "chapters", "chapterLists", "labels", "places", "tagEdits"].some(key => book[key] && Object.keys(book[key]).length) || (book.templates && book.templates.length) || (book.blockTemplates && book.blockTemplates.length) || (book.customTags && book.customTags.length) || (book.customIcons && book.customIcons.length) || (book.hiddenTags && book.hiddenTags.length) || (book.difficulty && book.difficulty !== "normal") || enemyEditsFilled(book.enemyEdits) || !!(book.callout && (book.callout.bg || book.callout.border));
    if (!filled(b) && filled(a)) return "編集をすべて戻す";
    if (Object.keys(b.deleted || {}).some(id => !(a.deleted || {})[id])) return "カード削除";
    if (Object.keys(a.deleted || {}).some(id => !(b.deleted || {})[id])) return "カードの復帰";
    if (Object.keys(b.custom || {}).some(id => !(a.custom || {})[id])) return "カード追加";
    if (JSON.stringify(a.chapterLists || {}) !== JSON.stringify(b.chapterLists || {})) return "チャプター";
    if (JSON.stringify(a.templates || []) !== JSON.stringify(b.templates || [])) return "定型文";
    if (JSON.stringify(a.blockTemplates || []) !== JSON.stringify(b.blockTemplates || [])) return "ブロックテンプレート";
    if (JSON.stringify(a.customTags || []) !== JSON.stringify(b.customTags || []) || JSON.stringify(a.tagEdits || {}) !== JSON.stringify(b.tagEdits || {}) || JSON.stringify(a.hiddenTags || []) !== JSON.stringify(b.hiddenTags || [])) return "タグ";
    if (JSON.stringify(a.customIcons || []) !== JSON.stringify(b.customIcons || [])) return "アイコン";
    if (JSON.stringify(a.labels || {}) !== JSON.stringify(b.labels || {})) return "ボタン名";
    if (JSON.stringify(a.achieveTags || null) !== JSON.stringify(b.achieveTags || null)) return "達成表示するタグ";
    if ((a.difficulty || "normal") !== (b.difficulty || "normal")) return "難易度";
    if (JSON.stringify(a.callout || {}) !== JSON.stringify(b.callout || {})) return "小見出しの色";
    if (JSON.stringify(a.enemyEdits || {}) !== JSON.stringify(b.enemyEdits || {})) return "エネミー";
    const sectionChanged = JSON.stringify(a.chapters || {}) !== JSON.stringify(b.chapters || {});
    if (sectionChanged) {
      const orderOnly = JSON.stringify(Object.keys(a.chapters || {}).sort().map(key => ({ key, order: (a.chapters[key] || {}).order }))) !== JSON.stringify(Object.keys(b.chapters || {}).sort().map(key => ({ key, order: (b.chapters[key] || {}).order })))
        && JSON.stringify(Object.keys(a.chapters || {}).sort().map(key => (a.chapters[key] || {}).sections || null)) === JSON.stringify(Object.keys(b.chapters || {}).sort().map(key => (b.chapters[key] || {}).sections || null));
      if (orderOnly) return "並べ替え";
      return "小見出し";
    }
    const kinds = new Set();
    const ids = new Set(Object.keys(a.patches || {}).concat(Object.keys(b.patches || {})));
    ids.forEach(id => {
      const prev = (a.patches || {})[id] || {};
      const next = (b.patches || {})[id] || {};
      Object.keys(prev).concat(Object.keys(next)).forEach(key => {
        if (JSON.stringify(prev[key]) === JSON.stringify(next[key])) return;
        if (key === "map") kinds.add("地図");
        else if (key === "blocks" || key === "detail") kinds.add("本文");
        else if (key === "flags" || key === "flag") kinds.add("タグ");
        else if (key === "parent") kinds.add("入れ子");
        else if (key === "title") kinds.add("見出し");
        else if (key === "location") kinds.add("場所");
        else kinds.add("カードの編集");
      });
    });
    if (kinds.size === 1) return [...kinds][0];
    if (kinds.size > 1) return "カードの編集";
    if (JSON.stringify(a.places || {}) !== JSON.stringify(b.places || {})) return "場所";
    return "編集";
  }

  function pushEditHistory(history, entry, now) {
    const source = history || emptyEditHistory();
    const limit = source.limit || 100;
    const at = now || Date.now();
    if ((entry.kind || "book") !== "image" && entry.before === entry.after) return source;
    const undo = source.undo.slice();
    const last = undo[undo.length - 1];
    if (entry.coalesce && last && last.label === entry.label && at - (last.at || 0) < 800) {
      last.after = entry.after;
      last.at = at;
      return { undo, redo: [], limit };
    }
    undo.push({
      kind: entry.kind || "book",
      before: entry.before,
      after: entry.after,
      label: entry.label || "編集",
      image: entry.image || null,
      at: at
    });
    if (undo.length > limit) undo.splice(0, undo.length - limit);
    return { undo, redo: [], limit };
  }

  function undoEditHistory(history) {
    const source = history || emptyEditHistory();
    if (!source.undo.length) return { history: source, entry: null };
    const entry = source.undo[source.undo.length - 1];
    return {
      history: { undo: source.undo.slice(0, -1), redo: source.redo.concat([entry]), limit: source.limit || 100 },
      entry: entry
    };
  }

  function redoEditHistory(history) {
    const source = history || emptyEditHistory();
    if (!source.redo.length) return { history: source, entry: null };
    const entry = source.redo[source.redo.length - 1];
    return {
      history: { undo: source.undo.concat([entry]), redo: source.redo.slice(0, -1), limit: source.limit || 100 },
      entry: entry
    };
  }

  function hideMapAfterError(dragging, failedSrc, currentSrc) {
    if (dragging) return false;
    if (!currentSrc || !failedSrc || failedSrc !== currentSrc) return false;
    return true;
  }

  function excludeLibraryExports(files) {
    return (files || []).filter(file => {
      const path = String(file && file.path || "");
      if (!path || path === "ff7r-maps.zip" || path === "ggs-maps.zip") return false;
      if (/^image-library\//.test(path)) return false;
      return true;
    });
  }

  function libraryExportPlan(records, options) {
    const include = !!(options && options.includeLibrary);
    return (records || []).reduce((out, row) => {
      const path = normalizeLibraryKey(row && (row.path || row.id) || "");
      if (!isLibraryKey(path) && !isRepoImagePath(path)) return out;
      if (/\/jun-|^jun-/.test(path)) return out;
      if (!include) return out;
      out.push({ path: path });
      return out;
    }, []);
  }

  function replaceLibraryKey(value, from, to) {
    if (value === from) return to;
    if (Array.isArray(value)) return value.map(item => replaceLibraryKey(item, from, to));
    if (value && typeof value === "object") {
      const next = {};
      Object.keys(value).forEach(key => { next[key] = replaceLibraryKey(value[key], from, to); });
      return next;
    }
    return value;
  }

  function validImageValue(src) {
    const value = String(src || "").trim();
    return /^https:\/\//i.test(value) || /^data:image\/(?:png|jpeg|gif|webp);base64,/i.test(value) || /^(?:maps|images)\/[a-z0-9][a-z0-9._-]*\.(?:png|jpe?g|gif|webp)$/i.test(value) || isLibraryKey(value);
  }

  function blockPathParts(path) {
    return String(path || "").split(".").map(part => Number(part)).filter(part => !isNaN(part));
  }

  function compareBlockPaths(a, b) {
    const left = blockPathParts(a);
    const right = blockPathParts(b);
    const length = Math.max(left.length, right.length);
    for (let index = 0; index < length; index += 1) {
      if (index >= left.length) return -1;
      if (index >= right.length) return 1;
      if (left[index] !== right[index]) return left[index] - right[index];
    }
    return 0;
  }

  function templatePickPaths(paths) {
    const list = (Array.isArray(paths) ? paths : []).map(path => String(path || "")).filter(path => path && path.indexOf("s:") !== 0);
    const kept = list.filter(path => !list.some(other => path !== other && path.indexOf(other + ".") === 0));
    kept.sort(compareBlockPaths);
    return kept;
  }

  function groupRootSelection(blocks, flow, indexes) {
    const list = Array.isArray(blocks) ? blocks.slice() : [];
    const tokens = Array.isArray(flow) && flow.length ? flow.slice() : list.map((_, index) => "b:" + index);
    const selected = new Set((indexes || []).map(index => "b:" + index));
    const positions = [];
    tokens.forEach((token, index) => { if (selected.has(token)) positions.push(index); });
    if (positions.length < 2) return null;
    const lo = positions[0];
    const hi = positions[positions.length - 1];
    for (let index = lo; index <= hi; index += 1) if (!selected.has(tokens[index])) return null;
    const children = [];
    for (let index = lo; index <= hi; index += 1) children.push(list[Number(String(tokens[index]).slice(2))]);
    if (children.some(block => !block)) return null;
    const nextBlocks = [];
    const indexMap = new Map();
    list.forEach((block, index) => {
      if (selected.has("b:" + index)) return;
      indexMap.set(index, nextBlocks.length);
      nextBlocks.push(block);
    });
    const groupIndex = nextBlocks.length;
    nextBlocks.push({ type: "group", children: children });
    const nextFlow = [];
    let placed = false;
    tokens.forEach(token => {
      if (selected.has(token)) {
        if (!placed) {
          nextFlow.push("b:" + groupIndex);
          placed = true;
        }
        return;
      }
      if (String(token).startsWith("b:")) {
        const mapped = indexMap.get(Number(String(token).slice(2)));
        if (mapped !== undefined) nextFlow.push("b:" + mapped);
      } else nextFlow.push(token);
    });
    return { blocks: nextBlocks, flow: nextFlow, groupIndex: groupIndex };
  }

  function groupBlockRange(blocks, start, end) {
    const list = (blocks || []).slice();
    const lo = Math.min(start, end);
    const hi = Math.max(start, end);
    if (lo < 0 || hi >= list.length || hi <= lo) return null;
    const children = list.slice(lo, hi + 1);
    const next = list.slice();
    next.splice(lo, children.length, { type: "group", children: children });
    return next;
  }

  function ungroupBlock(blocks, index) {
    const list = (blocks || []).slice();
    const block = list[index];
    if (!block || block.type !== "group") return null;
    const next = list.slice();
    next.splice(index, 1, ...(block.children || []));
    return next;
  }

  function sanitizeTemplateBlock(block) {
    const copy = JSON.parse(JSON.stringify(block || null));
    const walk = node => {
      if (!node || typeof node !== "object") return;
      if (node.type === "image" && /^data:/i.test(String(node.src || ""))) node.src = "";
      (node.children || []).forEach(walk);
    };
    walk(copy);
    return copy;
  }

  function normalizeBlockTemplates(list) {
    return (Array.isArray(list) ? list : []).filter(item => item && item.id && item.name && (item.block || (Array.isArray(item.blocks) && item.blocks.length))).map(item => {
      const source = Array.isArray(item.blocks) && item.blocks.length ? item.blocks : [item.block];
      const blocks = normalizeBlocks(source.map(block => sanitizeTemplateBlock(block)));
      if (!blocks.length) return null;
      return {
        id: String(item.id),
        name: String(item.name).trim().slice(0, 40),
        blocks: blocks,
        block: blocks.length === 1 ? blocks[0] : { type: "group", children: blocks }
      };
    }).filter(item => item && item.name);
  }

  function templateBlocks(item) {
    if (!item) return [];
    if (Array.isArray(item.blocks) && item.blocks.length) return item.blocks;
    return item.block ? [item.block] : [];
  }

  function normalizeBlocks(value) {
    if (!Array.isArray(value)) return [];
    return value.map(block => normalizeBlock(block)).filter(Boolean);
  }

  function tableCell(cell) {
    if (!cell || cell.skip) return { skip: true };
    const text = collapseEntities(String(cell.text != null ? cell.text : (cell.type === "text" ? plainFromHtml(cell.html || "") : ""))).replace(/\s+/g, " ").trim().slice(0, 200);
    const out = { text: text };
    const rowspan = Math.max(1, Math.min(12, Math.round(Number(cell.rowspan) || 1)));
    const colspan = Math.max(1, Math.min(8, Math.round(Number(cell.colspan) || 1)));
    if (rowspan > 1) out.rowspan = rowspan;
    if (colspan > 1) out.colspan = colspan;
    return out;
  }

  function normalizeTable(block, level) {
    let source = Array.isArray(block.rows) ? block.rows : null;
    if (!source && Array.isArray(block.children)) {
      source = block.children.filter(row => row && (row.type === "row" || Array.isArray(row.cells) || Array.isArray(row.children))).map(row => ({
        cells: (row.cells || row.children || []).map(cell => cell && cell.type === "text" ? { text: plainFromHtml(cell.html || "") } : { text: cell && cell.text || "" })
      }));
    }
    const rows = (source || []).map(row => ({ cells: (row.cells || []).map(tableCell).slice(0, 8) })).filter(row => row.cells.length).slice(0, 24);
    const safeRows = rows.length ? rows : [{ cells: [{ text: "" }, { text: "" }] }];
    const widthCount = safeRows.reduce((max, row) => Math.max(max, row.cells.length), 1);
    let widths = Array.isArray(block.widths) ? block.widths.map(n => Number(n)).filter(n => n > 0).slice(0, widthCount) : [];
    if (widths.length !== widthCount) widths = Array.from({ length: widthCount }, () => Math.round(100 / widthCount));
    const heights = safeRows.map((_, index) => {
      const value = Math.round(Number(block.heights && block.heights[index]) || 0);
      return value >= 18 ? Math.min(280, value) : 0;
    });
    const table = { type: "table", header: block.header === true, widths: widths, heights: heights, rows: safeRows };
    const width = sheetTableWidth(block);
    if (width < 100) table.width = width;
    if (block.wide === true) table.wide = true;
    return table;
  }

  function sheetTableWidth(block) {
    const value = Math.round(Number(block && block.width) || 100);
    if (value >= 100) return 100;
    return Math.max(20, value);
  }

  function absorbSheetEdge(widths, tableWidth, containerPx, deltaPx) {
    const cols = (widths || []).map(n => Number(n) || 0);
    if (!cols.length) return { width: 100, widths: [] };
    const container = Math.max(1, Number(containerPx) || 1);
    const startPct = sheetTableWidth({ width: tableWidth });
    const startPx = container * startPct / 100;
    const pixels = cols.map(n => startPx * n / 100);
    const minCol = 24;
    pixels[pixels.length - 1] = Math.max(minCol, pixels[pixels.length - 1] + (Number(deltaPx) || 0));
    let sum = pixels.reduce((total, n) => total + n, 0);
    if (sum > container) {
      pixels[pixels.length - 1] = Math.max(minCol, pixels[pixels.length - 1] - (sum - container));
      sum = pixels.reduce((total, n) => total + n, 0);
    }
    const width = Math.max(20, Math.min(100, Math.round(sum / container * 100)));
    const actual = container * width / 100;
    const next = pixels.map(px => Math.max(4, Math.round(px / actual * 100)));
    const drift = 100 - next.reduce((total, n) => total + n, 0);
    next[next.length - 1] = Math.max(4, next[next.length - 1] + drift);
    return { width: width, widths: next };
  }

  function placeSheetEdge(widths, tableWidth, wide, columnPx, cardPx, deltaPx) {
    const card = Math.max(1, Math.round(Number(cardPx) || 1));
    const column = Math.max(1, Math.min(card, Math.round(Number(columnPx) || card)));
    const pct = sheetTableWidth({ width: tableWidth });
    const startPx = (wide ? card : column) * pct / 100;
    const asPct = Math.max(20, Math.min(100, Math.round(startPx / card * 100)));
    const next = absorbSheetEdge(widths, asPct, card, deltaPx);
    const px = card * next.width / 100;
    const useCard = card > column + 1 ? px > column + 1 : !!wide;
    if (!useCard) {
      return { width: Math.max(20, Math.min(100, Math.round(px / column * 100))), widths: next.widths, wide: false };
    }
    return { width: next.width, widths: next.widths, wide: true };
  }

  function sheetCardSpan(block) {
    let span = 0;
    const walk = node => {
      if (!node || typeof node !== "object") return;
      if (node.type === "table" && node.wide === true) span = Math.max(span, sheetTableWidth(node));
      (node.children || []).forEach(walk);
    };
    (block && block.children || []).forEach(walk);
    return span;
  }

  function fitSheetEdge(widths, tableWidth, containerPx, fitPercent) {
    const cols = (widths || []).map(n => Number(n) || 0);
    if (cols.length < 2) return absorbSheetEdge(cols.length ? cols : [100], tableWidth, containerPx, 0);
    const share = Math.max(8, Math.min(80, Math.round(Number(fitPercent) || 8)));
    const container = Math.max(1, Number(containerPx) || 1);
    const startPx = container * sheetTableWidth({ width: tableWidth }) / 100;
    const pixels = cols.map(n => startPx * n / 100);
    const others = pixels.slice(0, -1).reduce((total, n) => total + n, 0);
    const lastPx = others * share / Math.max(10, 100 - share);
    return absorbSheetEdge(cols, tableWidth, container, lastPx - pixels[pixels.length - 1]);
  }

  function sheetCoveredHeight(heights, start, span) {
    let total = 0;
    let any = false;
    const count = Math.max(1, span || 1);
    for (let i = 0; i < count; i += 1) {
      const value = Math.round(Number(heights && heights[start + i]) || 0);
      if (value >= 18) {
        total += value;
        any = true;
      }
    }
    return any ? total : 0;
  }

  function sheetColumnCount(table) {
    return (table.rows || []).reduce((max, row) => Math.max(max, (row.cells || []).length), 0);
  }

  function sheetMergeCovering(table, r, c) {
    const rows = table.rows || [];
    for (let rr = 0; rr < rows.length; rr += 1) {
      const cells = (rows[rr] && rows[rr].cells) || [];
      for (let cc = 0; cc < cells.length; cc += 1) {
        const cell = cells[cc];
        if (!cell || cell.skip) continue;
        const rs = cell.rowspan || 1;
        const cs = cell.colspan || 1;
        if (r >= rr && r < rr + rs && c >= cc && c < cc + cs) return { r: rr, c: cc, rs: rs, cs: cs, cell: cell };
      }
    }
    return null;
  }

  function expandSheetRange(table, r0, c0, r1, c1) {
    let top = Math.min(r0, r1);
    let bottom = Math.max(r0, r1);
    let left = Math.min(c0, c1);
    let right = Math.max(c0, c1);
    const rows = (table.rows || []).length;
    const cols = sheetColumnCount(table);
    top = Math.max(0, Math.min(top, rows - 1));
    bottom = Math.max(0, Math.min(bottom, rows - 1));
    left = Math.max(0, Math.min(left, cols - 1));
    right = Math.max(0, Math.min(right, cols - 1));
    let grew = true;
    while (grew) {
      grew = false;
      for (let r = top; r <= bottom; r += 1) {
        for (let c = left; c <= right; c += 1) {
          const hit = sheetMergeCovering(table, r, c);
          if (!hit) continue;
          const nextTop = Math.min(top, hit.r);
          const nextBottom = Math.max(bottom, hit.r + hit.rs - 1);
          const nextLeft = Math.min(left, hit.c);
          const nextRight = Math.max(right, hit.c + hit.cs - 1);
          if (nextTop !== top || nextBottom !== bottom || nextLeft !== left || nextRight !== right) {
            top = nextTop;
            bottom = nextBottom;
            left = nextLeft;
            right = nextRight;
            grew = true;
          }
        }
      }
    }
    return { r0: top, c0: left, r1: bottom, c1: right };
  }

  function mergeSheetRange(table, r0, c0, r1, c1) {
    const box = expandSheetRange(table, r0, c0, r1, c1);
    if (box.r0 === box.r1 && box.c0 === box.c1) return table;
    const texts = [];
    for (let r = box.r0; r <= box.r1; r += 1) {
      for (let c = box.c0; c <= box.c1; c += 1) {
        const cell = table.rows[r] && table.rows[r].cells[c];
        if (cell && !cell.skip && cell.text) texts.push(String(cell.text));
      }
    }
    const origin = { text: texts.join(" ") };
    if (box.r1 > box.r0) origin.rowspan = box.r1 - box.r0 + 1;
    if (box.c1 > box.c0) origin.colspan = box.c1 - box.c0 + 1;
    for (let r = box.r0; r <= box.r1; r += 1) {
      for (let c = box.c0; c <= box.c1; c += 1) {
        table.rows[r].cells[c] = r === box.r0 && c === box.c0 ? origin : { skip: true };
      }
    }
    return table;
  }

  function unmergeSheetCell(table, r, c) {
    const hit = sheetMergeCovering(table, r, c);
    if (!hit || (hit.rs === 1 && hit.cs === 1)) return table;
    delete hit.cell.rowspan;
    delete hit.cell.colspan;
    for (let rr = hit.r; rr < hit.r + hit.rs; rr += 1) {
      for (let cc = hit.c; cc < hit.c + hit.cs; cc += 1) {
        if (rr === hit.r && cc === hit.c) continue;
        if (table.rows[rr] && table.rows[rr].cells) table.rows[rr].cells[cc] = { text: "" };
      }
    }
    return table;
  }

  function sheetRowGroup(table, index) {
    const set = new Set([index]);
    let grew = true;
    while (grew) {
      grew = false;
      (table.rows || []).forEach((row, r) => {
        (row.cells || []).forEach(cell => {
          if (!cell || cell.skip) return;
          const rs = cell.rowspan || 1;
          if (rs <= 1) return;
          let touches = false;
          for (let i = r; i < r + rs; i += 1) if (set.has(i)) touches = true;
          if (!touches) return;
          for (let i = r; i < r + rs; i += 1) {
            if (!set.has(i)) { set.add(i); grew = true; }
          }
        });
      });
    }
    return [...set].sort((a, b) => a - b);
  }

  function sheetColGroup(table, index) {
    const set = new Set([index]);
    let grew = true;
    while (grew) {
      grew = false;
      (table.rows || []).forEach(row => {
        (row.cells || []).forEach((cell, c) => {
          if (!cell || cell.skip) return;
          const cs = cell.colspan || 1;
          if (cs <= 1) return;
          let touches = false;
          for (let i = c; i < c + cs; i += 1) if (set.has(i)) touches = true;
          if (!touches) return;
          for (let i = c; i < c + cs; i += 1) {
            if (!set.has(i)) { set.add(i); grew = true; }
          }
        });
      });
    }
    return [...set].sort((a, b) => a - b);
  }

  function sheetInsertAt(group, to) {
    if (group.indexOf(to) >= 0) return -1;
    if (to > group[group.length - 1]) return to - group.length + 1;
    return to;
  }

  function moveSheetRow(table, from, to) {
    const group = sheetRowGroup(table, from);
    const insert = sheetInsertAt(group, to);
    if (insert < 0) return table;
    const heights = (table.heights || []).slice();
    while (heights.length < table.rows.length) heights.push(0);
    const moving = group.map(index => ({ row: table.rows[index], height: heights[index] || 0 }));
    const rest = [];
    table.rows.forEach((row, index) => {
      if (group.indexOf(index) < 0) rest.push({ row: row, height: heights[index] || 0 });
    });
    rest.splice(Math.max(0, Math.min(rest.length, insert)), 0, ...moving);
    table.rows = rest.map(item => item.row);
    table.heights = rest.map(item => item.height);
    return table;
  }

  function moveSheetColumn(table, from, to) {
    const group = sheetColGroup(table, from);
    const insert = sheetInsertAt(group, to);
    if (insert < 0) return table;
    const count = sheetColumnCount(table);
    const widths = (table.widths || []).slice();
    while (widths.length < count) widths.push(Math.round(100 / count));
    table.rows.forEach(row => {
      const cells = row.cells || [];
      const moving = group.map(index => cells[index]);
      const rest = cells.filter((_, index) => group.indexOf(index) < 0);
      rest.splice(Math.max(0, Math.min(rest.length, insert)), 0, ...moving);
      row.cells = rest;
    });
    const movingW = group.map(index => widths[index]);
    const restW = widths.filter((_, index) => group.indexOf(index) < 0);
    restW.splice(Math.max(0, Math.min(restW.length, insert)), 0, ...movingW);
    table.widths = restW;
    return table;
  }

  function insertSheetRow(table, at) {
    const cols = sheetColumnCount(table) || 1;
    const crossings = [];
    (table.rows || []).forEach((row, r) => {
      (row.cells || []).forEach((cell, c) => {
        if (!cell || cell.skip) return;
        const rs = cell.rowspan || 1;
        if (r < at && r + rs > at) crossings.push({ r: r, c: c, cs: cell.colspan || 1 });
      });
    });
    table.rows.splice(at, 0, { cells: Array.from({ length: cols }, () => ({ text: "" })) });
    const heights = table.heights || [];
    heights.splice(at, 0, 0);
    table.heights = heights;
    crossings.forEach(item => {
      const cell = table.rows[item.r].cells[item.c];
      cell.rowspan = (cell.rowspan || 1) + 1;
      for (let c = item.c; c < item.c + item.cs; c += 1) table.rows[at].cells[c] = { skip: true };
    });
    return table;
  }

  function deleteSheetRow(table, at) {
    if (!table.rows || table.rows.length <= 1 || at < 0 || at >= table.rows.length) return table;
    table.rows.forEach((row, r) => {
      (row.cells || []).forEach((cell, c) => {
        if (!cell || cell.skip) return;
        const rs = cell.rowspan || 1;
        const cs = cell.colspan || 1;
        if (at < r || at >= r + rs || rs === 1) return;
        if (r === at) {
          const next = table.rows[at + 1];
          if (!next) return;
          const moved = Object.assign({}, cell);
          if (rs - 1 > 1) moved.rowspan = rs - 1;
          else delete moved.rowspan;
          next.cells[c] = moved;
          for (let k = 1; k < cs; k += 1) next.cells[c + k] = { skip: true };
        } else {
          cell.rowspan = rs - 1;
          if (cell.rowspan <= 1) delete cell.rowspan;
        }
      });
    });
    table.rows.splice(at, 1);
    if (table.heights) table.heights.splice(at, 1);
    return table;
  }

  function insertSheetColumn(table, at) {
    const crossings = [];
    (table.rows || []).forEach((row, r) => {
      (row.cells || []).forEach((cell, c) => {
        if (!cell || cell.skip) return;
        const cs = cell.colspan || 1;
        if (c < at && c + cs > at) crossings.push({ r: r, c: c, rs: cell.rowspan || 1 });
      });
    });
    table.rows.forEach(row => row.cells.splice(at, 0, { text: "" }));
    const widths = table.widths || [];
    widths.splice(at, 0, Math.round(100 / ((widths.length || 1) + 1)));
    table.widths = widths;
    crossings.forEach(item => {
      const cell = table.rows[item.r].cells[item.c];
      cell.colspan = (cell.colspan || 1) + 1;
      for (let r = item.r; r < item.r + item.rs; r += 1) table.rows[r].cells[at] = { skip: true };
    });
    return table;
  }

  function deleteSheetColumn(table, at) {
    const count = sheetColumnCount(table);
    if (count <= 1 || at < 0 || at >= count) return table;
    table.rows.forEach(row => {
      (row.cells || []).forEach((cell, c) => {
        if (!cell || cell.skip) return;
        const rs = cell.rowspan || 1;
        const cs = cell.colspan || 1;
        if (at < c || at >= c + cs || cs === 1) return;
        if (c === at) {
          const moved = Object.assign({}, cell);
          if (cs - 1 > 1) moved.colspan = cs - 1;
          else delete moved.colspan;
          row.cells[at + 1] = moved;
          for (let k = 1; k < rs; k += 1) {
            const below = table.rows[table.rows.indexOf(row) + k];
            if (below) below.cells[at + 1] = { skip: true };
          }
        } else {
          cell.colspan = cs - 1;
          if (cell.colspan <= 1) delete cell.colspan;
        }
      });
    });
    table.rows.forEach(row => row.cells.splice(at, 1));
    if (table.widths) table.widths.splice(at, 1);
    return table;
  }

  function renderTable(block, path) {
    const widths = block.widths || [];
    const cols = widths.length ? '<colgroup>' + widths.map(n => '<col style="width:' + n + '%">').join("") + "</colgroup>" : "";
    const body = (block.rows || []).map((row, index) => {
      const tag = block.header && index === 0 ? "th" : "td";
      const height = block.heights && Number(block.heights[index]);
      const cells = (row.cells || []).filter(cell => cell && !cell.skip).map(cell => {
        const span = (cell.rowspan > 1 ? ' rowspan="' + cell.rowspan + '"' : "") + (cell.colspan > 1 ? ' colspan="' + cell.colspan + '"' : "");
        return "<" + tag + span + ">" + escapeRichText(cell.text || "") + "</" + tag + ">";
      }).join("");
      return "<tr" + (height >= 18 ? ' style="height:' + height + 'px"' : "") + ">" + cells + "</tr>";
    }).join("");
    const width = sheetTableWidth(block);
    const wide = block.wide === true;
    const box = wide ? ' class="table-scroll is-cardwide" style="--sheet-span:' + width + '"' : ' class="table-scroll"' + (width < 100 ? ' style="width:' + width + '%"' : "");
    return "<div" + box + pathAttr(path) + ">" + moveHandle(path) + '<table class="sheet blk-sheet' + (wide ? " is-cardwide" : "") + '">' + cols + "<tbody>" + body + "</tbody></table></div>";
  }

  function layoutChildren(list, depth) {
    return (Array.isArray(list) ? list : []).map(child => normalizeBlock(child, depth + 1)).filter(Boolean);
  }

  function normalizeBlock(block, depth) {
    try {
      return normalizeOneBlock(block, depth);
    } catch (error) {
      return null;
    }
  }

  function normalizeOneBlock(block, depth) {
    if (!block || typeof block !== "object") return null;
    const level = depth || 0;
    if (level > 8) return null;
    const type = block.type;
    if (type === "callout") {
      return normalizeBlock({
        type: "container",
        bg: "#fff6d8",
        border: "#e0b000",
        pad: 12,
        children: [{ type: "text", html: block.html || "" }]
      }, level);
    }
    if (type === "columns") {
      const cols = (Array.isArray(block.columns) ? block.columns : []).map(col => ({ type: "column", children: col || [] }));
      const children = block.arrow === true && cols.length >= 2
        ? [cols[0], { type: "text", html: "→" }, cols[1]].concat(cols.slice(2))
        : cols;
      return normalizeBlock({ type: "row", gap: 12, align: "center", children }, level);
    }
    if (type === "tiles") {
      return normalizeBlock({
        type: "row",
        gap: 10,
        wrap: true,
        children: (Array.isArray(block.items) ? block.items : []).map(item => ({
          type: "image",
          src: item && item.src || "",
          caption: item && item.label || "",
          width: "s",
          align: "center"
        }))
      }, level);
    }
    if (type === "text") {
      const text = { type: "text", html: sanitizeRich(block.html || "") };
      const icon = normalizeLeadIcon(block.icon);
      if (icon) text.icon = icon;
      return text;
    }
    if (type === "image") {
      const src = String(block.src || "").trim();
      if (src && !validImageValue(src)) return null;
      const width = ["s", "m", "l", "full"].indexOf(block.width) >= 0 ? block.width : "m";
      const align = ["left", "center", "right"].indexOf(block.align) >= 0 ? block.align : "center";
      const image = { type: "image", src, caption: collapseEntities(String(block.caption || "")).slice(0, 200), width, align };
      const pct = Math.round(Number(block.pct) / 5) * 5;
      if (pct >= 20 && pct <= 100) image.pct = pct;
      if (Number(block.flex) > 0) image.flex = Math.max(1, Math.min(4, Math.round(Number(block.flex))));
      return image;
    }
    if (type === "list") {
      const heading = collapseEntities(String(block.heading || "")).replace(/\s+/g, " ").trim();
      const source = Array.isArray(block.items) ? block.items : String(block.items || "").split("\n");
      const items = source.map(item => collapseEntities(String(item || "")).replace(/\s+/g, " ").trim()).filter(Boolean).slice(0, 24);
      const columns = block.columns === 1 || block.columns === 3 ? block.columns : 2;
      if (!heading && !items.length) return null;
      const list = { type: "list", heading, items, columns };
      if (block.numbered === true) list.numbered = true;
      const icon = normalizeLeadIcon(block.icon);
      if (icon) list.icon = icon;
      return list;
    }
    if (type === "step") {
      const text = collapseEntities(String(block.text != null ? block.text : plainFromHtml(block.html || ""))).replace(/\s+/g, " ").trim().slice(0, 400);
      return { type: "step", text: text };
    }
    if (type === "steps") {
      const heading = collapseEntities(String(block.heading || "")).replace(/\s+/g, " ").trim().slice(0, 120);
      let children = layoutChildren(block.children, level);
      if (!children.length && Array.isArray(block.items)) {
        children = block.items.map(item => normalizeBlock({ type: "step", text: String(item || "") }, level + 1)).filter(Boolean);
      }
      if (!children.length) children = [{ type: "step", text: "" }];
      children = children.slice(0, 40);
      const steps = { type: "steps", heading: heading, children: children };
      const icon = normalizeLeadIcon(block.icon);
      if (icon) steps.icon = icon;
      return steps;
    }
    if (type === "group") return { type: "group", children: layoutChildren(block.children, level) };
    if (type === "column" || type === "container") {
      const next = { type, children: layoutChildren(block.children, level) };
      const gap = Math.max(0, Math.min(48, Math.round(Number(block.gap) || (type === "column" ? 8 : 0))));
      if (type === "column") next.gap = gap;
      if (type === "container") {
        next.bg = colorValue(block.bg) || "#fff6d8";
        next.border = colorValue(block.border) || "#e0b000";
        next.pad = Math.max(0, Math.min(48, Math.round(Number(block.pad) || 12)));
        if (block.grouped === false) next.grouped = false;
      }
      return next;
    }
    if (type === "row") {
      const align = ["start", "center", "end", "stretch"].indexOf(block.align) >= 0 ? block.align : "start";
      const justify = ["start", "center", "end", "between"].indexOf(block.justify) >= 0 ? block.justify : "start";
      return {
        type: "row",
        gap: Math.max(0, Math.min(48, Math.round(Number(block.gap) || 12))),
        align,
        justify,
        wrap: block.wrap !== false,
        children: layoutChildren(block.children, level)
      };
    }
    if (type === "table") return normalizeTable(block, level);
    if (type === "divider") return { type: "divider" };
    if (type === "spacer") return { type: "spacer", size: Math.max(4, Math.min(80, Math.round(Number(block.size) || 16))) };
    return null;
  }

  function blockPlain(block) {
    if (!block) return "";
    if (block.type === "text") return plainFromHtml(block.html);
    if (block.type === "list") return [block.heading].concat(block.items || []).filter(Boolean).join("\n");
    if (block.type === "step") return block.text || "";
    if (block.type === "steps") {
      const lines = [];
      if (block.heading) lines.push(block.heading);
      (block.children || []).forEach(child => {
        const line = blockPlain(child);
        if (line) lines.push(line);
      });
      return lines.join("\n");
    }
    if (block.type === "image") return block.caption || "";
    if (block.type === "column" || block.type === "row" || block.type === "container" || block.type === "group") {
      return (block.children || []).map(blockPlain).filter(Boolean).join("\n");
    }
    if (block.type === "table") {
      return (block.rows || []).map(row => (row.cells || []).filter(cell => cell && !cell.skip).map(cell => cell.text || "").filter(Boolean).join(" ")).filter(Boolean).join("\n");
    }
    return "";
  }

  function stepsFromList(block) {
    const current = block && (block.type === "callout" || block.type === "columns" || block.type === "tiles") ? normalizeBlock(block) : block;
    if (current && current.type === "steps") return normalizeBlock(current);
    const fromList = current && current.type === "list";
    const items = fromList
      ? (current.items || []).slice()
      : blockPlain(current).split("\n").map(line => line.trim()).filter(Boolean);
    const children = (items.length ? items : [""]).slice(0, 40).map(item => ({ type: "step", text: String(item || "") }));
    const steps = { type: "steps", heading: fromList ? (current.heading || "") : "", children: children };
    if (fromList && current.icon) steps.icon = current.icon;
    return normalizeBlock(steps);
  }

  function convertBlock(block, type) {
    const allowed = ["text", "image", "list", "steps", "step", "column", "row", "table", "container", "group", "divider", "spacer"];
    const nextType = allowed.indexOf(type) >= 0 ? type : "text";
    const current = block && (block.type === "callout" || block.type === "columns" || block.type === "tiles") ? normalizeBlock(block) : block;
    if (!current || current.type === nextType) return { block: current, loss: false };
    const lines = blockPlain(current).split("\n").map(line => line.trim()).filter(Boolean);
    const family = kind => kind === "text" || kind === "list" || kind === "container" || kind === "steps" || kind === "step";
    const html = current.type === "text" ? (current.html || "") : lines.join("<br>");
    let next;
    if (nextType === "text") next = { type: "text", html };
    else if (nextType === "list") next = { type: "list", heading: current.type === "steps" ? (current.heading || "") : "", items: lines, columns: 2 };
    else if (nextType === "steps") next = stepsFromList(current);
    else if (nextType === "step") next = { type: "step", text: lines[0] || "" };
    else if (nextType === "image") next = { type: "image", src: current.type === "image" ? current.src : "", caption: lines[0] || "", width: "m", align: "center" };
    else if (nextType === "column") next = { type: "column", gap: 8, children: [{ type: "text", html }] };
    else if (nextType === "row") next = { type: "row", gap: 12, align: "start", justify: "start", wrap: true, children: [{ type: "text", html }, { type: "text", html: "" }] };
    else if (nextType === "container") next = { type: "container", bg: "#fff6d8", border: "#e0b000", pad: 12, children: [{ type: "text", html }] };
    else if (nextType === "group") next = { type: "group", children: current && current.type === "group" ? (current.children || []) : [{ type: "text", html }] };
    else if (nextType === "table") next = { type: "table", rows: [{ cells: [{ text: lines[0] || "" }, { text: "" }] }] };
    else if (nextType === "divider") next = { type: "divider" };
    else next = { type: "spacer", size: 16 };
    const richSteps = current.type === "steps" && nextType !== "steps" && (current.children || []).some(child => child && child.type !== "step");
    return { block: normalizeBlock(next), loss: richSteps || !(family(current.type) && family(nextType)) };
  }

  function headerCopyFields(item) {
    const flags = cardFlags(item);
    return {
      title: item && item.title || "",
      detail: "",
      flag: flags[0] || "story",
      flags: flags.length ? flags : ["story"],
      deadline: "",
      source: item && item.source || "",
      trophy: "",
      map: "",
      parent: item && item.parent || "",
      quest: "",
      section: item && item.section || "",
      template: item && item.template || "",
      items: [],
      blocks: [{ type: "text", html: "" }],
      enemies: [],
      enemyNote: "",
      enemyImage: ""
    };
  }

  function cardDepth(items, id) {
    const byId = {};
    (items || []).forEach(item => { if (item && item.id) byId[item.id] = item; });
    let depth = 0;
    let cursor = id;
    const seen = new Set();
    while (cursor && !seen.has(cursor)) {
      seen.add(cursor);
      const item = byId[cursor];
      if (!item || !item.parent || item.parent === cursor || !byId[item.parent]) break;
      depth += 1;
      cursor = item.parent;
      if (depth > 4) break;
    }
    return depth;
  }

  function planSectionMove(sourceSections, destSections, movingId, options) {
    const opts = options || {};
    const source = (sourceSections || []).map(section => Object.assign({}, section));
    const same = opts.same !== false && sourceSections === destSections;
    const destBase = same ? source : (destSections || []).map(section => Object.assign({}, section));
    const moving = source.find(section => section.id === movingId);
    if (!moving) return null;
    const familyIds = [movingId].concat(source.filter(section => section.parent === movingId).map(section => section.id));
    if (opts.targetId && familyIds.indexOf(opts.targetId) >= 0) return null;
    const family = source.filter(section => familyIds.indexOf(section.id) >= 0);
    const hasKids = family.length > 1;
    const target = (same ? source : destBase).find(section => section.id === opts.targetId);
    let parent = "";
    if (opts.mode === "nest") {
      if (!target || target.parent || hasKids) return null;
      parent = target.id;
    } else {
      parent = opts.unnest || !target || !target.parent ? "" : target.parent;
      if (parent && hasKids) return null;
      const host = parent && (same ? source : destBase).find(section => section.id === parent);
      if (host && host.parent) return null;
    }
    const dropIds = new Set(familyIds);
    const sourceLeft = source.filter(section => !dropIds.has(section.id));
    const dest = (same ? sourceLeft : destBase.filter(section => !dropIds.has(section.id))).slice();
    const moved = family.map(section => {
      const copy = Object.assign({}, section);
      if (section.id === movingId) {
        if (parent) copy.parent = parent;
        else delete copy.parent;
      }
      return copy;
    });
    let at = opts.targetId ? dest.findIndex(section => section.id === opts.targetId) : dest.length;
    if (at < 0) at = dest.length;
    if (opts.mode === "nest") {
      at += 1;
      while (at < dest.length && dest[at].parent === parent) at += 1;
    } else if (opts.targetId && opts.after) {
      at += 1;
      const hostId = target && !target.parent ? target.id : "";
      if (hostId) while (at < dest.length && dest[at].parent === hostId) at += 1;
    }
    dest.splice(at, 0, ...moved);
    return { source: same ? dest : sourceLeft, dest: dest, parent: parent };
  }

  function cardSpan(items, id, guard) {
    const seen = guard || new Set();
    if (!id || seen.has(id)) return 0;
    seen.add(id);
    const kids = (items || []).filter(item => item && item.parent === id);
    if (!kids.length) return 0;
    return 1 + kids.reduce((max, kid) => Math.max(max, cardSpan(items, kid.id, seen)), 0);
  }

  function descendantIds(items, rootId) {
    const byParent = {};
    (items || []).forEach(item => {
      if (!item || !item.id || !item.parent) return;
      if (!byParent[item.parent]) byParent[item.parent] = [];
      byParent[item.parent].push(item.id);
    });
    const out = [];
    const walk = id => {
      (byParent[id] || []).forEach(child => {
        out.push(child);
        walk(child);
      });
    };
    walk(rootId);
    return out;
  }

  function planCardCopy(order, items, sourceId, deep) {
    const list = (items || []).filter(item => item && item.id);
    const source = list.find(item => item.id === sourceId);
    if (!source) return null;
    const ids = Array.isArray(order) ? order.slice() : list.map(item => item.id);
    const child = !!source.parent;
    const pool = !deep ? [] : (child ? descendantIds(list, sourceId) : list.filter(item => item.parent === sourceId).map(item => item.id));
    const ordered = ids.filter(id => pool.indexOf(id) >= 0);
    pool.forEach(id => { if (ordered.indexOf(id) < 0) ordered.push(id); });
    const belong = new Set(child ? descendantIds(list, sourceId) : []);
    belong.add(sourceId);
    let anchor = ids.length;
    if (child) {
      let found = false;
      ids.forEach((id, index) => {
        if (belong.has(id)) { anchor = index + 1; found = true; }
      });
      if (!found) anchor = ids.length;
    } else {
      const at = ids.indexOf(sourceId);
      anchor = at < 0 ? ids.length : at + 1;
    }
    const parents = {};
    parents[sourceId] = source.parent || "";
    const byId = {};
    list.forEach(item => { byId[item.id] = item; });
    ordered.forEach(id => { parents[id] = byId[id] && byId[id].parent || ""; });
    return { anchor: anchor, sources: [sourceId].concat(ordered), parents: parents };
  }

  function nestMany(ids, items, targetId) {
    const list = (items || []).filter(item => item && item.id);
    const target = list.find(item => item.id === targetId);
    const moving = (ids || []).filter(id => id && id !== targetId);
    if (!target || !moving.length) return null;
    const depth = cardDepth(list, targetId);
    if (depth >= 2) return null;
    if (moving.some(id => depth + 1 + cardSpan(list, id) > 2)) return null;
    const order = list.map(item => item.id).filter(id => moving.indexOf(id) < 0);
    let insertAt = order.indexOf(targetId);
    insertAt = insertAt < 0 ? order.length : insertAt + 1;
    list.forEach(item => {
      if (item.parent !== targetId || moving.indexOf(item.id) >= 0) return;
      const pos = order.indexOf(item.id);
      if (pos >= insertAt) insertAt = pos + 1;
    });
    const placed = order.slice();
    placed.splice(insertAt, 0, ...moving);
    const parents = {};
    moving.forEach(id => { parents[id] = targetId; });
    return { order: placed, parents: parents };
  }

  function blocksFromDetail(detail) {
    const text = String(detail || "");
    if (!text) return [];
    const html = sanitizeRich(text.replace(/\r\n/g, "\n").replace(/\n/g, "<br>"));
    return html ? [{ type: "text", html }] : [];
  }

  function plainFromHtml(html) {
    return collapseEntities(String(html || "").replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, ""));
  }

  function plainFromBlocks(blocks) {
    const parts = [];
    normalizeBlocks(blocks).forEach(block => {
      if (block.type === "text") parts.push(plainFromHtml(block.html));
      if (block.type === "image" && block.caption) parts.push(block.caption);
      if (block.type === "column" || block.type === "row" || block.type === "container" || block.type === "group") parts.push(plainFromBlocks(block.children));
      if (block.type === "table") parts.push(blockPlain(block));
      if (block.type === "list") {
        if (block.heading) parts.push(block.heading);
        if (block.items.length) parts.push(block.items.join("\n"));
      }
      if (block.type === "step" && block.text) parts.push(block.text);
      if (block.type === "steps") parts.push(blockPlain(block));
      if (block.type === "tiles") block.items.forEach(item => { if (item.label) parts.push(item.label); });
    });
    return parts.filter(part => part && part.trim()).join("\n");
  }

  function blockPatchFor(baseItem, fields) {
    if (!fields || !Object.prototype.hasOwnProperty.call(fields, "blocks")) return null;
    const nextBlocks = normalizeBlocks(fields.blocks);
    const prevBlocks = normalizeBlocks(baseItem && baseItem.blocks);
    if (!prevBlocks.length && JSON.stringify(nextBlocks) === JSON.stringify(blocksFromDetail(baseItem && baseItem.detail || ""))) return null;
    if (JSON.stringify(nextBlocks) === JSON.stringify(prevBlocks)) return null;
    return nextBlocks;
  }

  const SLOT_ORDER = ["items", "enemies", "quest", "place", "deadline", "map"];

  function presentSlots(item) {
    const flags = cardFlags(item || {});
    const has = {
      items: flags.indexOf("item") >= 0 && item && Array.isArray(item.items) && item.items.length > 0,
      enemies: flags.indexOf("battle") >= 0 && item && (enemyLinks(item.enemies).length > 0 || String(item.enemyNote || "").trim()),
      quest: !!(item && String(item.quest || "").trim()),
      place: !!(item && String(item.location || "").trim()),
      deadline: flags.indexOf("deadline") >= 0 && !!(item && String(item.deadline || item.missableNote || item.missableText || "").trim()),
      map: !!(item && String(item.map || "").trim())
    };
    return SLOT_ORDER.filter(id => has[id]);
  }

  function canonicalFlow(count, slots) {
    const flow = [];
    for (let index = 0; index < count; index += 1) flow.push("b:" + index);
    (slots || []).forEach(id => flow.push("s:" + id));
    return flow;
  }

  function normalizeFlow(flow, count, slots) {
    const model = canonicalFlow(count, slots);
    const allowed = new Set(model);
    const out = [];
    (Array.isArray(flow) ? flow : []).forEach(token => {
      if (typeof token === "string" && allowed.has(token) && out.indexOf(token) < 0) out.push(token);
    });
    model.forEach(token => {
      if (out.indexOf(token) < 0) out.push(token);
    });
    if (JSON.stringify(out) === JSON.stringify(model)) return null;
    return out;
  }

  function flowAfterRemoval(flow, index) {
    if (!Array.isArray(flow) || !flow.length) return null;
    if (!(index >= 0)) return flow.slice();
    const next = [];
    flow.forEach(token => {
      if (typeof token !== "string" || token.indexOf("b:") !== 0) {
        next.push(token);
        return;
      }
      const n = Number(token.slice(2));
      if (n === index) return;
      next.push("b:" + (n > index ? n - 1 : n));
    });
    return next;
  }

  function flowAfterInsert(flow, index, neighborIndex, side) {
    if (!Array.isArray(flow) || !flow.length) return null;
    const next = flow.map(token => {
      if (typeof token !== "string" || token.indexOf("b:") !== 0) return token;
      const n = Number(token.slice(2));
      return "b:" + (n >= index ? n + 1 : n);
    });
    const token = "b:" + index;
    let at = next.length;
    if (neighborIndex != null && neighborIndex >= 0 && (side === "before" || side === "after")) {
      const pos = next.indexOf("b:" + neighborIndex);
      if (pos >= 0) at = side === "before" ? pos : pos + 1;
    } else {
      const slot = next.findIndex(item => typeof item === "string" && item.indexOf("s:") === 0);
      if (slot >= 0) at = slot;
    }
    next.splice(at, 0, token);
    return next;
  }

  function takeByPath(blocks, path) {
    const parts = String(path || "").split(".").map(Number);
    let list = blocks;
    for (let i = 0; i < parts.length - 1; i += 1) {
      const parent = list && list[parts[i]];
      if (!parent || !Array.isArray(parent.children)) return null;
      list = parent.children;
    }
    const index = parts[parts.length - 1];
    if (!list || index < 0 || !list[index]) return null;
    return { list: list, index: index, block: list[index] };
  }

  function findBlockHolder(blocks, target) {
    const walk = list => {
      for (let i = 0; i < list.length; i += 1) {
        if (list[i] === target) return { list: list, index: i };
        if (list[i] && Array.isArray(list[i].children)) {
          const found = walk(list[i].children);
          if (found) return found;
        }
      }
      return null;
    };
    return walk(blocks);
  }

  function parentOfList(blocks, list) {
    if (list === blocks) return null;
    const walk = nodes => {
      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];
        if (node && node.children === list) return node;
        if (node && Array.isArray(node.children)) {
          const found = walk(node.children);
          if (found) return found;
        }
      }
      return null;
    };
    return walk(blocks);
  }

  function canHoldChildren(block) {
    return !!(block && (block.type === "container" || block.type === "column" || block.type === "group" || block.type === "steps" || block.type === "row"));
  }

  function placedBlock(block, parent) {
    if (block && block.type === "step" && (!parent || parent.type !== "steps")) {
      return { type: "text", html: plainInsertHtml(block.text || "") };
    }
    return block;
  }

  function planBlockRelocate(spec) {
    const same = !!spec.same;
    const fromPath = String(spec.fromPath || "");
    const toPath = spec.toPath == null ? "" : String(spec.toPath);
    const side = spec.side || "after";
    if (!fromPath) return null;
    if (same && toPath && (toPath === fromPath || toPath.indexOf(fromPath + ".") === 0)) return null;
    const source = JSON.parse(JSON.stringify(spec.sourceBlocks || []));
    const target = same ? source : JSON.parse(JSON.stringify(spec.targetBlocks || []));
    const fromTop = fromPath.indexOf(".") < 0;
    let anchor = null;
    if (toPath) {
      const pre = takeByPath(target, toPath);
      anchor = pre && pre.block;
      if (!anchor) return null;
      if (same && anchor === (takeByPath(source, fromPath) || {}).block) return null;
    }
    const removedIndex = fromTop ? Number(fromPath) : -1;
    const fromSpot = takeByPath(source, fromPath);
    if (!fromSpot || !fromSpot.block) return null;
    const moving = fromSpot.list.splice(fromSpot.index, 1)[0];
    if (!moving) return null;
    if (anchor && findBlockHolder([moving], anchor)) return null;
    let sourceFlow = flowAfterRemoval(spec.sourceFlow, removedIndex);
    let targetFlow = same ? sourceFlow : (Array.isArray(spec.targetFlow) && spec.targetFlow.length ? spec.targetFlow.slice() : null);
    let insertedTop = false;
    let insertIndex = null;
    let neighborIndex = null;
    const deliver = parent => placedBlock(moving, parent);
    if (!anchor) {
      insertIndex = target.length;
      target.push(deliver(null));
      insertedTop = true;
    } else if (side === "into" && canHoldChildren(anchor)) {
      if (!Array.isArray(anchor.children)) anchor.children = [];
      anchor.children.push(deliver(anchor));
    } else if (side === "left" || side === "right") {
      const spot = findBlockHolder(target, anchor);
      if (!spot) return null;
      const parent = parentOfList(target, spot.list);
      const block = deliver(parent);
      const row = { type: "row", gap: 12, align: "start", justify: "start", wrap: true, children: side === "left" ? [block, anchor] : [anchor, block] };
      spot.list.splice(spot.index, 1, row);
    } else {
      const spot = findBlockHolder(target, anchor);
      if (!spot) return null;
      const parent = parentOfList(target, spot.list);
      const at = spot.index + (side === "after" ? 1 : 0);
      spot.list.splice(at, 0, deliver(parent));
      if (spot.list === target) {
        insertedTop = true;
        insertIndex = at;
        neighborIndex = side === "before" ? at + 1 : at - 1;
      }
    }
    if (insertedTop) targetFlow = flowAfterInsert(same ? sourceFlow : targetFlow, insertIndex, neighborIndex, anchor ? side : "end");
    if (same) sourceFlow = targetFlow;
    return {
      sourceBlocks: source,
      targetBlocks: same ? source : target,
      sourceFlow: sourceFlow,
      targetFlow: same ? sourceFlow : targetFlow
    };
  }

  let blockChrome = false;
  let renderLock = false;
  let renderInBox = false;

  function moveHandle(path) {
    if (!blockChrome || renderLock || renderInBox) return "";
    return '<button type="button" class="blk-move" data-bmove="' + path + '" aria-label="ドラッグして移動" title="ドラッグして移動">⋮⋮</button>';
  }

  function pathAttr(path) {
    if (renderLock) return "";
    return ' data-bpath="' + path + '"';
  }

  function bundleBar(path, grouped) {
    if (!blockChrome || renderLock) return "";
    const label = grouped ? "まとまり解除" : "まとまりにする";
    const action = grouped ? "off" : "on";
    const pressed = grouped ? "true" : "false";
    return '<button type="button" class="blk-bundle" data-bundle="' + action + '" data-bundle-path="' + path + '" aria-pressed="' + pressed + '" title="' + label + '" aria-label="' + label + '"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><rect x="1.2" y="5" width="8" height="8" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="6.8" y="3" width="8" height="8" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></button>';
  }

  function blockHtml(blocks, start, chrome) {
    const previous = blockChrome;
    blockChrome = chrome === true;
    const origin = Number(start) || 0;
    try {
      return normalizeBlocks(blocks).map((block, index) => {
        try {
          return renderBlock(block, String(origin + index));
        } catch (error) {
          return '<p class="card-broken">この部分を表示できません。</p>';
        }
      }).join("");
    } finally {
      blockChrome = previous;
    }
  }

  function listColumns(items, count) {
    const list = (items || []).map(item => String(item || "").trim()).filter(Boolean);
    const columns = count === 1 || count === 3 ? count : 2;
    if (!list.length) return [];
    const size = Math.ceil(list.length / columns);
    const out = [];
    for (let index = 0; index < columns; index += 1) {
      const slice = list.slice(index * size, (index + 1) * size);
      if (slice.length) out.push(slice);
    }
    return out;
  }

  function plainInsertHtml(text) {
    return escapeRichText(String(text || "").replace(/\r\n/g, "\n").replace(/\r/g, "\n")).replace(/\n/g, "<br>");
  }

  function svgLead(body) {
    return '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + body + "</svg>";
  }

  const LEAD_ICONS = [
    { id: "badge-tips", kind: "badge", label: "TIPS", color: "#1677a8", bg: "#e5f4ff" },
    { id: "badge-caution", kind: "badge", label: "注意", color: "#b72d38", bg: "#fff0f1" },
    { id: "badge-important", kind: "badge", label: "重要", color: "#b45309", bg: "#fff4e5" },
    { id: "badge-point", kind: "badge", label: "POINT", color: "#0c6a38", bg: "#e7f6ee" },
    { id: "badge-memo", kind: "badge", label: "メモ", color: "#5b4b8a", bg: "#f3eefe" },
    { id: "alert", kind: "svg", label: "注意", svg: svgLead('<path d="M12 4 2.5 20h19z"/><path d="M12 10v4"/><path d="M12 17h.01"/>') },
    { id: "info", kind: "svg", label: "情報", svg: svgLead('<circle cx="12" cy="12" r="8"/><path d="M12 11v5"/><path d="M12 8h.01"/>') },
    { id: "bulb", kind: "svg", label: "電球", svg: svgLead('<path d="M9 18h6"/><path d="M10 21h4"/><path d="M8 14a5 5 0 1 1 8 0c-.7.8-1.2 1.6-1.4 2.5h-5.2C9.2 15.6 8.7 14.8 8 14z"/>') },
    { id: "star", kind: "svg", label: "星", svg: svgLead('<path d="m12 3 2.4 5.2 5.6.6-4.2 3.8 1.2 5.5L12 15.8 7 18.1 8.2 12.6 4 8.8l5.6-.6z"/>') },
    { id: "flag", kind: "svg", label: "旗", svg: svgLead('<path d="M6 21V4"/><path d="M6 4h11l-2 4 2 4H6"/>') },
    { id: "sword", kind: "svg", label: "戦闘", svg: svgLead('<path d="m14 4 6 6"/><path d="m13 5 6 6-8 8-3 1 1-3z"/><path d="m5 19 4-4"/>') },
    { id: "shield", kind: "svg", label: "盾", svg: svgLead('<path d="M12 3 5 6v6c0 4.2 2.8 7.2 7 9 4.2-1.8 7-4.8 7-9V6z"/>') },
    { id: "chest", kind: "svg", label: "宝箱", svg: svgLead('<path d="M4 10h16v9H4z"/><path d="M4 10c0-3 3-5 8-5s8 2 8 5"/><path d="M12 10v9"/>') },
    { id: "music", kind: "svg", label: "音符", svg: svgLead('<path d="M9 18a2 2 0 1 1-2-2 2 2 0 0 1 2 2z"/><path d="M9 18V6l10-2v10"/><path d="M19 14a2 2 0 1 1-2-2 2 2 0 0 1 2 2z"/>') },
    { id: "pin", kind: "svg", label: "地点", svg: svgLead('<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2"/>') },
    { id: "book", kind: "svg", label: "本", svg: svgLead('<path d="M4 5h7a3 3 0 0 1 3 3v12H7a3 3 0 0 0-3 3z"/><path d="M20 5h-7a3 3 0 0 0-3 3v12h7a3 3 0 0 1 3 3z"/>') },
    { id: "clock", kind: "svg", label: "期限", svg: svgLead('<circle cx="12" cy="12" r="8"/><path d="M12 8v5l3 2"/>') },
    { id: "check", kind: "svg", label: "確認", svg: svgLead('<circle cx="12" cy="12" r="8"/><path d="m8.5 12.5 2.2 2.2 4.8-5"/>') },
    { id: "arrow", kind: "svg", label: "矢印", svg: svgLead('<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>') }
  ];

  function normalizeLeadIcon(icon) {
    if (!icon || typeof icon !== "object") return null;
    if (icon.kind === "badge") {
      const label = String(icon.label || "").trim().slice(0, 12);
      if (!label) return null;
      return { kind: "badge", label: label, color: colorValue(icon.color) || "#1677a8", bg: colorValue(icon.bg) || "#e5f4ff" };
    }
    if (icon.kind === "svg") {
      const known = LEAD_ICONS.find(item => item.kind === "svg" && item.id === icon.id);
      if (!known) return null;
      return { kind: "svg", id: known.id };
    }
    if (icon.kind === "emoji") {
      const text = String(icon.text || "").trim().slice(0, 8);
      if (!text) return null;
      return { kind: "emoji", text: text };
    }
    if (icon.kind === "image") {
      const src = String(icon.src || "");
      if (!/^data:image\/(png|jpeg|gif|webp|svg\+xml);base64,[a-z0-9+/=]+$/i.test(src) || src.length > 60000) return null;
      return { kind: "image", src: src };
    }
    return null;
  }

  function normalizeCustomIcons(list) {
    const seen = new Set();
    return (Array.isArray(list) ? list : []).map(item => {
      if (!item || typeof item.id !== "string" || !/^icon-[a-z0-9]+$/.test(item.id) || seen.has(item.id)) return null;
      const icon = normalizeLeadIcon(item);
      if (!icon) return null;
      seen.add(item.id);
      icon.id = item.id;
      if (typeof item.name === "string" && item.name.trim()) icon.name = item.name.trim().slice(0, 24);
      return icon;
    }).filter(Boolean).slice(0, 80);
  }

  function leadIconName(icon) {
    const safe = normalizeLeadIcon(icon);
    if (!safe) return "";
    if (safe.kind === "badge") return safe.label;
    if (safe.kind === "emoji") return safe.text;
    if (safe.kind === "image") return "画像";
    const known = LEAD_ICONS.find(item => item.id === safe.id);
    return known ? known.label : "";
  }

  function leadHtml(icon) {
    const safe = normalizeLeadIcon(icon);
    if (!safe) return "";
    if (safe.kind === "badge") return '<span class="blk-lead blk-badge" style="color:' + safe.color + ";background:" + safe.bg + ";border-color:" + safe.color + '">' + escapeRichText(safe.label) + "</span>";
    if (safe.kind === "emoji") return '<span class="blk-lead">' + escapeRichText(safe.text) + "</span>";
    if (safe.kind === "image") return '<span class="blk-lead"><img alt="" src="' + escapeRichText(safe.src) + '"></span>';
    const known = LEAD_ICONS.find(item => item.id === safe.id);
    return known ? '<span class="blk-lead blk-svg" title="' + escapeRichText(known.label) + '">' + known.svg + "</span>" : "";
  }

  function renderList(block, path) {
    const numbered = block.numbered === true;
    const cols = listColumns(block.items, numbered ? 1 : block.columns);
    const heading = block.heading ? '<h4 class="blk-list-head">' + (block.icon ? leadHtml(block.icon) : '<i aria-hidden="true"></i>') + escapeRichText(block.heading) + "</h4>" : "";
    let index = 0;
    const body = cols.map(col => {
      if (!numbered) return '<div class="blk-list-col">' + col.map(item => "<p>" + escapeRichText(item) + "</p>").join("") + "</div>";
      const start = index + 1;
      const items = col.map(item => {
        index += 1;
        return "<li>" + escapeRichText(item) + "</li>";
      }).join("");
      return '<ol class="blk-list-col" start="' + start + '">' + items + "</ol>";
    }).join("");
    const cls = numbered ? "blk-list is-numbered c" : "blk-list c";
    const count = numbered ? 1 : (block.columns || cols.length || 1);
    return '<section class="' + cls + count + '"' + pathAttr(path) + ">" + moveHandle(path) + heading + '<div class="blk-list-grid">' + body + "</div></section>";
  }

  function renderStep(block, path, number) {
    return '<div class="blk-step"' + pathAttr(path) + ">" + moveHandle(path) + '<span class="blk-step-num">' + number + '</span><div class="blk-step-text">' + escapeRichText(block.text || "") + "</div></div>";
  }

  function renderSteps(block, path) {
    let count = 0;
    const body = (block.children || []).map((child, index) => {
      const childPath = path + "." + index;
      if (child.type === "step") {
        count += 1;
        return renderStep(child, childPath, count);
      }
      return renderBlock(child, childPath);
    }).join("");
    const heading = block.heading
      ? '<h4 class="blk-list-head">' + (block.icon ? leadHtml(block.icon) : '<i aria-hidden="true"></i>') + escapeRichText(block.heading) + "</h4>"
      : "";
    return '<section class="blk-steps"' + pathAttr(path) + ">" + moveHandle(path) + heading + '<div class="blk-steps-body">' + body + "</div></section>";
  }

  function lightSurface(bg) {
    const hex = String(bg || "").trim();
    const match = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex);
    if (!match) return false;
    let raw = match[1];
    if (raw.length === 3) raw = raw.split("").map(ch => ch + ch).join("");
    const n = parseInt(raw, 16);
    const r = (n >> 16) & 255;
    const g = (n >> 8) & 255;
    const b = n & 255;
    return (r * 299 + g * 587 + b * 114) / 1000 >= 170;
  }

  function renderBlock(block, path) {
    const attr = pathAttr(path);
    if (block.type === "text") {
      const lead = leadHtml(block.icon);
      const handle = moveHandle(path);
      if (!lead) return '<div class="blk-text"' + attr + ">" + handle + block.html + "</div>";
      return '<div class="blk-text has-icon"' + attr + ">" + handle + lead + '<div class="blk-text-body">' + block.html + "</div></div>";
    }
    if (block.type === "image") return renderImage(block, false, path);
    if (block.type === "list") return renderList(block, path);
    if (block.type === "steps") return renderSteps(block, path);
    if (block.type === "step") return renderStep(block, path, 1);
    if (block.type === "divider") {
      if (!blockChrome) return '<hr class="blk-divider"' + attr + ">";
      return '<div class="blk-divider-wrap"' + attr + ">" + moveHandle(path) + '<hr class="blk-divider"></div>';
    }
    if (block.type === "spacer") return '<div class="blk-spacer"' + attr + ' style="height:' + (block.size || 16) + 'px">' + moveHandle(path) + "</div>";
    const kids = (block.children || []).map((child, index) => renderBlock(child, path + "." + index)).join("");
    if (block.type === "group") return kids;
    const span = sheetCardSpan(block);
    const wideCls = span ? " is-cardwide" : "";
    const wideStyle = span ? "--sheet-box:" + span + ";" : "";
    if (block.type === "column") return '<div class="blk-stack' + wideCls + '"' + attr + ' style="' + wideStyle + "gap:" + (block.gap || 0) + 'px">' + moveHandle(path) + kids + "</div>";
    if (block.type === "container") {
      const bundled = block.grouped !== false;
      const prevLock = renderLock;
      const style = wideStyle + "background:" + (block.bg || "transparent") + ";border:1px solid " + (block.border || "transparent") + ";padding:" + (block.pad || 0) + "px";
      const mark = (span ? " is-cardwide" : "") + (lightSurface(block.bg) ? " is-light-box" : "") + (prevLock ? "" : (bundled ? " is-bundle" : " is-loose"));
      const prevBox = renderInBox;
      if (block.grouped !== false) renderLock = true;
      renderInBox = true;
      const inner = (block.children || []).map((child, index) => renderBlock(child, path + "." + index)).join("");
      renderLock = prevLock;
      renderInBox = prevBox;
      const boxAttr = prevLock ? "" : ' data-bpath="' + path + '"';
      return '<div class="blk-box' + mark + '"' + boxAttr + ' style="' + style + '">' + bundleBar(path, block.grouped !== false) + inner + "</div>";
    }
    if (block.type === "row") {
      const align = { start: "flex-start", center: "center", end: "flex-end", stretch: "stretch" }[block.align] || "flex-start";
      const justify = { start: "flex-start", center: "center", end: "flex-end", between: "space-between" }[block.justify] || "flex-start";
      const cells = (block.children || []).map((child, index) => '<div class="blk-cell" style="flex:' + (child.flex || 1) + '">' + renderBlock(child, path + "." + index) + "</div>").join("");
      return '<div class="blk-hrow' + wideCls + '"' + attr + ' style="' + wideStyle + "gap:" + (block.gap || 0) + "px;align-items:" + align + ";justify-content:" + justify + '">' + moveHandle(path) + cells + "</div>";
    }
    if (block.type === "table") return renderTable(block, path);
    return "";
  }

  function renderImage(block, bare, path) {
    const src = escapeRichText(block.src);
    const caption = escapeRichText(block.caption || "");
    const width = block.width || "m";
    const align = block.align || "center";
    const pct = block.pct ? ' style="width:' + block.pct + '%"' : "";
    const librarySrc = normalizeLibraryKey(block.src);
    const repo = isRepoImagePath(librarySrc);
    const library = isLibraryKey(librarySrc) || repo;
    const fallback = repo ? ' src="' + escapeRichText(librarySrc) + '"' : "";
    const image = library
      ? '<button type="button" class="blk-zoom" data-zoom-src="' + escapeRichText(librarySrc) + '" data-zoom-label="' + (caption || escapeRichText(block.label || "")) + '"><img data-lib="' + escapeRichText(librarySrc) + '"' + fallback + ' alt="' + (caption || "画像が未登録") + '" loading="lazy" decoding="async"></button>'
      : '<button type="button" class="blk-zoom" data-zoom-src="' + src + '" data-zoom-label="' + (caption || escapeRichText(block.label || "")) + '"><img src="' + src + '" alt="' + (caption || escapeRichText(block.label || "")) + '" loading="lazy" decoding="async"></button>';
    if (bare) return image;
    const resize = renderLock ? "" : '<i class="blk-resize" data-bpath="' + path + '"></i>';
    return '<figure class="blk-img w-' + width + " align-" + align + '"' + pathAttr(path) + pct + ">" + moveHandle(path) + image + resize + (caption ? "<figcaption>" + caption + "</figcaption>" : "") + "</figure>";
  }

  function validateRouteFields(fields, flagIds, trophyIds, catalog) {
    const title = toHalfWidth(fields && fields.title).trim();
    const detail = toHalfWidth(fields && fields.detail).trim();
    const flags = cardFlags(fields).filter(id => !flagIds || flagIds.indexOf(id) >= 0);
    const flag = flags[0] || "";
    const source = String(fields && fields.source || "").trim();
    const deadline = String(fields && fields.deadline || "").trim();
    const trophy = String(fields && fields.trophy || "").trim();
    const template = String(fields && fields.template || "").trim();
    if (!title && !template) return { error: "見出しが空です。" };
    if (!flags.length) return { error: "タグを1つ以上選んでください。" };
    if (source && !/^https:\/\//i.test(source)) return { error: "出典は https:// から始めるか、空にします。" };
    if (flags.indexOf("trophy") >= 0 && !trophy) return { error: "トロフィーを選んでください。" };
    if (trophy && trophyIds && trophyIds.indexOf(trophy) < 0) return { error: "選んだトロフィーが台帳にありません。" };
    const map = storedMapValue(fields && fields.map, fields && fields.maps, catalog);
    if (map === null) return { error: "地図は章のID、https:// の画像、または画像ファイルにしてください。" };
    const parent = String(fields && fields.parent || "").trim();
    const quest = String(fields && fields.quest || "").trim();
    const section = String(fields && fields.section || "").trim();
    const items = itemLinks(fields && fields.items);
    const enemies = enemyLinks(fields && fields.enemies);
    const enemyNote = String(fields && fields.enemyNote || "").slice(0, 400);
    const enemyImage = String(fields && fields.enemyImage || "").trim();
    if (enemyImage && !validImageValue(enemyImage)) return { error: "戦闘用の画像は https:// か、画像ファイルにしてください。" };
    const blocks = normalizeBlocks(fields && fields.blocks);
    const plain = blocks.length ? plainFromBlocks(blocks) : "";
    const location = placeName(fields && fields.location);
    const value = { title, detail: plain || detail, flag, flags, source, deadline, trophy, map, parent, quest, section, template, location, items, blocks, enemies, enemyNote, enemyImage };
    if (Array.isArray(fields.flow) || fields.flow === null) value.flow = fields.flow;
    return { value };
  }

  function validateCatalogFields(fields, catalog) {
    const name = toHalfWidth(fields && fields.name).trim();
    const detail = toHalfWidth(fields && fields.detail).trim();
    const area = toHalfWidth(fields && fields.area).trim();
    const source = String(fields && fields.source || "").trim();
    if (!name) return { error: "名前が空です。" };
    if (!detail) return { error: "説明が空です。" };
    if (source && !/^https:\/\//i.test(source)) return { error: "出典は https:// から始めるか、空にします。" };
    const map = storedMapValue(fields && fields.map, fields && fields.maps, catalog);
    if (map === null) return { error: "地図は章のID、https:// の画像、または画像ファイルにしてください。" };
    const value = { name, detail, area, source, map, location: placeName(fields && fields.location), missable: !!(fields && fields.missable) };
    CATALOG_FIELDS.forEach(key => {
      if (value[key] != null || fields[key] == null || key === "missable") return;
      value[key] = toHalfWidth(fields[key]).trim();
    });
    return { value: value };
  }

  function mergeEnemies(base, book) {
    const safe = normalizeCardBook(book);
    const edits = safe.enemyEdits;
    const baseList = (Array.isArray(base) ? base : []).filter(item => item && item.id);
    const baseById = new Map(baseList.map(item => [item.id, item]));
    let ids = edits.order.length ? edits.order.slice() : baseList.map(item => item.id);
    baseList.forEach(item => {
      if (!edits.deleted[item.id] && ids.indexOf(item.id) < 0) ids.push(item.id);
    });
    Object.keys(edits.custom).forEach(id => {
      if (!edits.deleted[id] && ids.indexOf(id) < 0) ids.push(id);
    });
    ids = ids.filter(id => !edits.deleted[id]);
    return ids.map(id => {
      if (edits.custom[id]) return Object.assign({ kind: "normal", no: "", tactic: "", source: "", image: "" }, edits.custom[id]);
      const baseItem = baseById.get(id);
      if (!baseItem) return null;
      return Object.assign({}, baseItem, edits.patches[id] || {});
    }).filter(Boolean);
  }

  function exportEnemies(base, book) {
    return mergeEnemies(base, book).map(item => {
      const copy = Object.assign({}, item);
      delete copy.custom;
      return copy;
    });
  }

  function upsertEnemy(book, baseItem, id, fields, order) {
    const next = cloneBook(book);
    const value = enemyFields(fields);
    value.name = toHalfWidth(fields && fields.name).trim();
    if (fields && fields.kind) value.kind = fields.kind;
    if (!baseItem || next.enemyEdits.custom[id]) {
      value.id = id;
      next.enemyEdits.custom[id] = value;
      delete next.enemyEdits.patches[id];
    } else {
      const patch = {};
      ENEMY_FIELDS.forEach(key => {
        const before = baseItem[key] == null ? "" : String(baseItem[key]);
        const after = value[key] == null ? before : String(value[key]);
        if (before !== after) patch[key] = after;
      });
      if (JSON.stringify(value.attrs || {}) !== JSON.stringify(baseItem.attrs || {})) patch.attrs = value.attrs || {};
      if (String(value.notes || "") !== String(baseItem.notes || "")) patch.notes = value.notes || "";
      if (JSON.stringify(value.tags || []) !== JSON.stringify(baseItem.tags || [])) patch.tags = value.tags || [];
      if (Object.keys(patch).length) next.enemyEdits.patches[id] = patch;
      else delete next.enemyEdits.patches[id];
    }
    delete next.enemyEdits.deleted[id];
    const existing = (order || next.enemyEdits.order || []).filter(item => item);
    if (fields && fields.insertAfter) {
      const ids = existing.filter(item => item !== id);
      const at = ids.indexOf(fields.insertAfter);
      ids.splice(at < 0 ? ids.length : at + 1, 0, id);
      next.enemyEdits.order = ids;
    } else if (existing.indexOf(id) >= 0) {
      next.enemyEdits.order = existing;
    } else {
      next.enemyEdits.order = existing.concat(id);
    }
    return next;
  }

  function removeEnemy(book, id) {
    const next = cloneBook(book);
    next.enemyEdits.deleted[id] = true;
    delete next.enemyEdits.custom[id];
    delete next.enemyEdits.patches[id];
    next.enemyEdits.order = (next.enemyEdits.order || []).filter(item => item !== id);
    return next;
  }

  function saveEnemyOrder(book, order) {
    const next = cloneBook(book);
    next.enemyEdits.order = (order || []).slice();
    return next;
  }

  function enemyEditsFilled(edits) {
    if (!edits) return false;
    return Object.keys(edits.deleted || {}).length > 0 || Object.keys(edits.patches || {}).length > 0 || Object.keys(edits.custom || {}).length > 0 || (edits.order && edits.order.length > 0);
  }

  function validateEnemies(list) {
    const errors = [];
    if (!Array.isArray(list) || !list.length) errors.push("エネミーの台帳が空です");
    const seen = new Set();
    (list || []).forEach(item => {
      if (!item || !item.id || !item.name) errors.push("エネミーに名前のない行があります");
      else if (seen.has(item.id)) errors.push("エネミー " + item.id + " が重複しています");
      else seen.add(item.id);
    });
    return errors;
  }

  function enemiesModuleSource(list) {
    return "var ENEMIES = " + sourceValue(list || [], 0) + ";\n\nglobalThis.ENEMIES = ENEMIES;\n";
  }

  function registeredMapIds(extra) {
    const ids = new Set();
    const add = list => {
      (list || []).forEach(entry => {
        if (!entry) return;
        if (typeof entry === "string") ids.add(entry);
        else {
          if (entry.id) ids.add(String(entry.id));
          if (entry.file) ids.add(String(entry.file));
        }
      });
    };
    add(extra);
    if (typeof globalThis !== "undefined" && globalThis) {
      if (globalThis.GAME) add(globalThis.GAME.maps);
      add(globalThis.MAP_FILES);
    }
    return ids;
  }

  function validMapToken(map, extra) {
    const text = String(map || "").trim();
    if (!text) return false;
    if (registeredMapIds(extra).has(text)) return true;
    return /^chapter[0-9-]+$/.test(text) || /^https:\/\//i.test(text) || /^data:image\/(?:png|jpeg|gif|webp);base64,/i.test(text) || /^maps\/[a-z0-9][a-z0-9._-]*\.(?:png|jpe?g|gif|webp)$/i.test(text) || isLibraryKey(text);
  }

  function mapTokens(map, extra) {
    if (Array.isArray(map)) return map.map(item => String(item || "").trim()).filter(Boolean);
    const text = String(map || "").trim();
    if (!text) return [];
    if (validMapToken(text, extra)) return [text];
    if (text.indexOf(",") >= 0) {
      const parts = text.split(",").map(part => part.trim()).filter(Boolean);
      if (parts.length > 1 && parts.every(part => validMapToken(part, extra))) return parts;
    }
    return [text];
  }

  function validMapValue(map, extra) {
    const tokens = mapTokens(map, extra);
    return tokens.length > 0 && tokens.every(token => validMapToken(token, extra));
  }

  function storedMapValue(map, maps, catalog) {
    if (Array.isArray(maps) && maps.some(item => String(item || "").trim() && !validMapToken(item, catalog))) return null;
    const text = Array.isArray(map) ? map.join(",") : String(map || "").trim();
    if (!text) return "";
    if (!validMapValue(map, catalog)) return null;
    return mapTokens(map, catalog)[0] || "";
  }

  function orderForSave(ids, id, parentId, previousParent, insertAfter) {
    const list = (Array.isArray(ids) ? ids : []).filter(item => item);
    const exists = list.indexOf(id) >= 0;
    const parent = parentId || "";
    const previous = previousParent || "";
    if (exists && parent === previous) return list.slice();
    const without = list.filter(item => item !== id);
    if (insertAfter) {
      const at = without.indexOf(insertAfter);
      without.splice(at < 0 ? without.length : at + 1, 0, id);
      return without;
    }
    if (parent) {
      const at = without.indexOf(parent);
      without.splice(at < 0 ? without.length : at + 1, 0, id);
      return without;
    }
    without.push(id);
    return without;
  }

  function assignMapFile(hash, ext, manifest) {
    const list = Array.isArray(manifest) ? manifest.slice() : [];
    const found = list.find(item => item && item.hash === hash);
    if (found) return { manifest: list, file: found.file, added: null };
    const safeExt = /^(png|jpe?g|gif|webp)$/i.test(ext) ? ext.toLowerCase().replace("jpeg", "jpg") : "png";
    const id = "user-" + String(hash || "").slice(0, 12);
    const file = "maps/" + id + "." + safeExt;
    const entry = { id, label: "追加した地図", file, hash };
    list.push(entry);
    return { manifest: list, file, added: entry };
  }

  function assignImageFile(hash, ext, manifest) {
    const list = Array.isArray(manifest) ? manifest.slice() : [];
    const found = list.find(item => item && item.hash === hash);
    if (found) return { manifest: list, file: found.file, added: null };
    const safeExt = /^(png|jpe?g|gif|webp)$/i.test(ext) ? ext.toLowerCase().replace("jpeg", "jpg") : "png";
    const id = "user-" + String(hash || "").slice(0, 12);
    const file = "images/" + id + "." + safeExt;
    const entry = { id, label: "追加した画像", file, hash };
    list.push(entry);
    return { manifest: list, file, added: entry };
  }

  function mapBlockImages(blocks, mapOf) {
    return normalizeBlocks(blocks).map(block => {
      if (block.type === "image") {
        const src = /^data:image\//i.test(block.src) ? (mapOf(block.src) || block.src) : block.src;
        return Object.assign({}, block, { src });
      }
      if (block.children) return Object.assign({}, block, { children: mapBlockImages(block.children, mapOf) });
      return block;
    });
  }

  function replaceMapValues(route, catalogs, lookup) {
    const mapOf = typeof lookup === "function" ? lookup : (value => lookup[value] || value);
    const nextRoute = {};
    for (const trackId of Object.keys(route || {})) {
      nextRoute[trackId] = (route[trackId] || []).map(row => {
        const copy = {
          chapterId: row.chapterId,
          sections: row.sections || [],
          items: (row.items || []).map(item => {
            if (!item) return item;
            let next = item;
            if (item.map && /^data:image\//i.test(item.map)) {
              const file = mapOf(item.map);
              next = Object.assign({}, next, { map: file || item.map });
            }
            if (next.blocks && next.blocks.length) next = Object.assign({}, next, { blocks: mapBlockImages(next.blocks, mapOf) });
            return next;
          })
        };
        if (row.title != null && row.title !== "") copy.title = row.title;
        return copy;
      });
    }
    const nextCatalogs = {};
    for (const name of Object.keys(catalogs || {})) {
      const catalog = catalogs[name] || {};
      nextCatalogs[name] = Object.assign({}, catalog, {
        items: (catalog.items || []).map(item => {
          if (!item || !item.map || !/^data:image\//i.test(item.map)) return item;
          const file = mapOf(item.map);
          return Object.assign({}, item, { map: file || item.map });
        })
      });
    }
    return { route: nextRoute, catalogs: nextCatalogs };
  }

  function sourceValue(value, indent) {
    const pad = " ".repeat(indent);
    const padIn = " ".repeat(indent + 2);
    if (typeof value === "string") return JSON.stringify(value);
    if (typeof value === "number" || typeof value === "boolean") return String(value);
    if (Array.isArray(value)) {
      if (!value.length) return "[]";
      return "[\n" + value.map(item => padIn + sourceValue(item, indent + 2)).join(",\n") + "\n" + pad + "]";
    }
    const keys = Object.keys(value || {}).filter(key => value[key] !== undefined && value[key] !== "");
    if (!keys.length) return "{}";
    return "{\n" + keys.map(key => padIn + key + ": " + sourceValue(value[key], indent + 2)).join(",\n") + "\n" + pad + "}";
  }

  function routeModuleSource(route) {
    const clean = {};
    for (const trackId of Object.keys(route || {})) {
      clean[trackId] = (route[trackId] || []).map(row => ({
        chapterId: row.chapterId,
        title: row.title || "",
        sections: (row.sections || []).map(section => {
          const copy = {
            id: section.id,
            title: section.title || "",
            map: section.map || "",
            note: section.note || ""
          };
          if (section.bg) copy.bg = section.bg;
          if (section.border) copy.border = section.border;
          if (section.parent) copy.parent = section.parent;
          return copy;
        }),
        items: (row.items || []).map(item => {
          const copy = Object.assign({}, item);
          delete copy.custom;
          if (!copy.trophy) delete copy.trophy;
          if (!copy.deadline) delete copy.deadline;
          if (!copy.source) delete copy.source;
          if (!copy.map) delete copy.map;
          if (!copy.parent) delete copy.parent;
          if (!copy.quest) delete copy.quest;
          if (!copy.section) delete copy.section;
          if (!copy.template) delete copy.template;
          if (!copy.items || !copy.items.length) delete copy.items;
          if (!copy.blocks || !copy.blocks.length) delete copy.blocks;
          if (!copy.flags || copy.flags.length < 2) delete copy.flags;
          if (!copy.enemies || !copy.enemies.length) delete copy.enemies;
          if (!copy.enemyNote) delete copy.enemyNote;
          if (!copy.enemyImage) delete copy.enemyImage;
          if (!copy.location) delete copy.location;
          return copy;
        })
      }));
    }
    return "var ROUTE = " + sourceValue(clean, 0) + ";\n\nglobalThis.ROUTE = ROUTE;\n";
  }

  function catalogsModuleSource(catalogs) {
    return "var CATALOGS = " + sourceValue(catalogs, 0) + ";\n\nglobalThis.CATALOGS = CATALOGS;\n";
  }

  function utf8ToBase64(text) {
    return btoa(unescape(encodeURIComponent(String(text))));
  }

  function base64ToUtf8(value) {
    return decodeURIComponent(escape(atob(String(value || "").replace(/\s/g, ""))));
  }

  async function githubApi(fetchImpl, token, method, path, payload) {
    const res = await fetchImpl("https://api.github.com" + path, {
      method: method,
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: "Bearer " + token,
        "Content-Type": "application/json",
        "X-GitHub-Api-Version": "2022-11-28"
      },
      body: payload == null ? undefined : JSON.stringify(payload)
    });
    const raw = await res.text();
    let body = null;
    try { body = raw ? JSON.parse(raw) : null; } catch (error) { body = { message: String(raw).slice(0, 180) }; }
    return { ok: res.ok, status: res.status, body: body };
  }

  async function githubTest(fetchImpl, token, owner, repo) {
    const res = await githubApi(fetchImpl, token, "GET", "/repos/" + owner + "/" + repo);
    if (!res.ok) return { ok: false, push: false, error: (res.body && res.body.message) || ("HTTP " + res.status) };
    const push = !!(res.body && res.body.permissions && res.body.permissions.push === true);
    return { ok: push, push: push, fullName: res.body.full_name || "" };
  }

  async function githubCommitOnce(fetchImpl, token, spec) {
    const base = "/repos/" + spec.owner + "/" + spec.repo;
    const ref = await githubApi(fetchImpl, token, "GET", base + "/git/ref/heads/" + spec.branch);
    if (!ref.ok) throw new Error((ref.body && ref.body.message) || "ブランチを読めませんでした");
    const head = ref.body.object.sha;
    const parent = await githubApi(fetchImpl, token, "GET", base + "/git/commits/" + head);
    if (!parent.ok) throw new Error("直前のコミットを読めませんでした");
    const items = [];
    for (const file of spec.files) {
      const blob = await githubApi(fetchImpl, token, "POST", base + "/git/blobs", { content: file.base64, encoding: "base64" });
      if (!blob.ok) throw new Error((file.path || "blob") + " を送れませんでした");
      items.push({ path: file.path, mode: "100644", type: "blob", sha: blob.body.sha });
    }
    const tree = await githubApi(fetchImpl, token, "POST", base + "/git/trees", { base_tree: parent.body.tree.sha, tree: items });
    if (!tree.ok) throw new Error("ツリーを作れませんでした");
    const made = await githubApi(fetchImpl, token, "POST", base + "/git/commits", { message: spec.message, tree: tree.body.sha, parents: [head] });
    if (!made.ok) throw new Error("コミットを作れませんでした");
    const updated = await githubApi(fetchImpl, token, "PATCH", base + "/git/refs/heads/" + spec.branch, { sha: made.body.sha });
    return { updated: updated, sha: made.body.sha, url: made.body.html_url || ("https://github.com/" + spec.owner + "/" + spec.repo + "/commit/" + made.body.sha) };
  }

  async function githubCommit(fetchImpl, token, spec) {
    const first = await githubCommitOnce(fetchImpl, token, spec);
    const message = first.updated.body && first.updated.body.message || "";
    if (first.updated.status === 409 || /fast[- ]forward/i.test(message)) {
      const second = await githubCommitOnce(fetchImpl, token, spec);
      if (!second.updated.ok) throw new Error((second.updated.body && second.updated.body.message) || "main が先に更新されていたため、書き出せませんでした");
      return { sha: second.sha, url: second.url };
    }
    if (!first.updated.ok) throw new Error(message || "main を更新できませんでした");
    return { sha: first.sha, url: first.url };
  }

  const GITHUB_STORE = "ggs-github-admin-v1";

  async function githubReadFiles(fetchImpl, token, owner, repo, branch, paths) {
    const out = {};
    for (const path of paths) {
      const res = await githubApi(fetchImpl, token, "GET", "/repos/" + owner + "/" + repo + "/contents/" + path + "?ref=" + encodeURIComponent(branch));
      if (res.status === 404) continue;
      if (!res.ok) throw new Error(path + " を読めませんでした");
      out[path] = base64ToUtf8(res.body.content || "");
    }
    return out;
  }

  function mergedRoute(route, chapterMap, book) {
    const out = {};
    for (const trackId of Object.keys(chapterMap || {})) {
      out[trackId] = mergeTrack(route, chapterMap[trackId] || [], book, trackId);
    }
    return out;
  }

  return {
    APP,
    emptyState,
    normalizeState,
    acceptImport,
    acceptBundle,
    summarize,
    reconcileChecks,
    applyToggle,
    emptyCardBook,
    normalizeCardBook,
    mergeTrack,
    resolveChapterList,
    insertChapter,
    renameChapter,
    commitChapterTitle,
    commitSectionText,
    alignChapterList,
    moveChapter,
    deleteChapter,
    mergeCatalog,
    exportCatalogs,
    validateExportBundle,
    mergedRoute,
    cardFlags,
    routeBandSummary,
    linkedItemTarget,
    deadlineNoteText,
    countTagUsers,
    tipsBlockTemplate,
    blockTemplateList,
    activeTags,
    TAG_TONES,
    suggestMatches,
    statForMode,
    utf8ToBase64,
    base64ToUtf8,
    githubTest,
    githubCommit,
    githubReadFiles,
    GITHUB_STORE,
    enemyLinks,
    itemLinks,
    itemQtySuffix,
    stripBakedQty,
    numberCards,
    foldCards,
    foldChildDetails,
    toggleChildDetails,
    DEFAULT_ACHIEVE_TAGS,
    achieveTagList,
    hasAchievementTag,
    foldAll,
    convertBlock,
    headerCopyFields,
    planCardCopy,
    nestMany,
    LIBRARY_FOLDERS,
    libraryFolderId,
    libraryFolderPath,
    libraryFileName,
    libraryKey,
    imageKeyFromUrl,
    isLibraryKey,
    mapChoice,
    mapSegments,
    mapTabLabel,
    normalizeLibraryKey,
    moveLibraryKey,
    emptyEditHistory,
    describeEdit,
    pushEditHistory,
    undoEditHistory,
    redoEditHistory,
    hideMapAfterError,
    excludeLibraryExports,
    libraryExportPlan,
    replaceLibraryKey,
    clampMapFrame,
    fitMapPanel,
    defaultMapFrame,
    avoidMapFrame,
    numberChapter,
    circledNumber,
    templateHeadings,
    routeTemplateHeadings,
    groupBlockRange,
    groupRootSelection,
    templatePickPaths,
    ungroupBlock,
    normalizeBlockTemplates,
    templateBlocks,
    presentSlots,
    canonicalFlow,
    normalizeFlow,
    flowAfterRemoval,
    flowAfterInsert,
    planBlockRelocate,
    stepsFromList,
    LEAD_ICONS,
    leadHtml,
    leadIconName,
    normalizeLeadIcon,
    sheetTableWidth,
    absorbSheetEdge,
    placeSheetEdge,
    fitSheetEdge,
    cardDepth,
    cardSpan,
    planSectionMove,
    UI_LABELS,
    labelText,
    sectionName,
    toHalfWidth,
    placeKey,
    rememberPlace,
    forgetPlace,
    suggestPlaces,
    calloutColors,
    CALLOUT_DEFAULT,
    mergeEnemies,
    exportEnemies,
    upsertEnemy,
    removeEnemy,
    saveEnemyOrder,
    validateEnemies,
    enemiesModuleSource,
    resolveSections,
    orderInsertGroup,
    groupMovePlan,
    numbersFromTitle,
    visibleMap,
    followSectionMap,
    freshLibrarySrc,
    displayItems,
    withChildIds,
    orderAfterSectionMove,
    activeTemplates,
    DEFAULT_TEMPLATES,
    orderWithMove,
    orderForSave,
    assignMapFile,
    assignImageFile,
    sanitizeRich,
    normalizeBlocks,
    sheetCoveredHeight,
    mergeSheetRange,
    expandSheetRange,
    unmergeSheetCell,
    moveSheetRow,
    moveSheetColumn,
    insertSheetRow,
    deleteSheetRow,
    insertSheetColumn,
    deleteSheetColumn,
    blocksFromDetail,
    plainFromBlocks,
    blockHtml,
    listColumns,
    plainInsertHtml,
    validImageValue,
    replaceMapValues,
    saveOrder,
    saveSections,
    upsertRouteCard,
    upsertCatalogCard,
    removeCard,
    createCardId,
    validateRouteFields,
    validateCatalogFields,
    routeModuleSource,
    catalogsModuleSource,
    diffFields
  };
});
