(function () {
  const storage = GAME.storage;
  function activeTagList() {
    return GuideProgress.activeTags(cardBook);
  }

  function bandFlagSet() {
    return new Set(activeTagList().filter(flag => flag.band).map(flag => flag.id));
  }

  function flagRecord(flagId) {
    return activeTagList().find(flag => flag.id === flagId) || null;
  }

  const ui = {
    trackId: (GAME.tracks[0] && GAME.tracks[0].id) || "main",
    flag: "all",
    query: "",
    chapterId: "",
    catalogQuery: Object.create(null),
    catalogFacet: Object.create(null),
    itemSection: "keyItems",
    itemSort: { key: "name", dir: 1 },
    itemGot: "all",
    collapsed: Object.create(null),
    hub: "route",
    enemyId: "",
    enemyKind: "normal",
    settingsTab: "view"
  };
  globalThis.GuideSelect = globalThis.GuideSelect || new Set();
  let chapterFilter = {};
  try {
    const saved = JSON.parse(localStorage.getItem(storage.chapterFilter) || "{}");
    if (saved && typeof saved === "object") chapterFilter = saved;
  } catch (error) {
    chapterFilter = {};
  }
    if (typeof chapterFilter[ui.trackId] === "string") ui.chapterId = chapterFilter[ui.trackId];

  let state = GuideProgress.emptyState();
  let cardBook = GuideProgress.emptyCardBook();
  try {
    state = GuideProgress.normalizeState(JSON.parse(localStorage.getItem(storage.state) || "null"));
  } catch (error) {
    state = GuideProgress.emptyState();
  }
  try {
    cardBook = GuideProgress.normalizeCardBook(JSON.parse(localStorage.getItem(storage.cardEdits) || "null"));
  } catch (error) {
    cardBook = GuideProgress.emptyCardBook();
  }
  if (!localStorage.getItem(storage.cardEdits) && globalThis.UI_SETTINGS) {
    cardBook = GuideProgress.normalizeCardBook(Object.assign({}, cardBook, {
      labels: UI_SETTINGS.labels || {},
      difficulty: UI_SETTINGS.difficulty || "normal"
    }, Array.isArray(UI_SETTINGS.achieveTags) ? { achieveTags: UI_SETTINGS.achieveTags } : {}));
  }
  for (const id of Object.keys(state.checks)) {
    if (cardBook.deleted[id]) delete state.checks[id];
  }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, ch => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  function save() {
    state.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(storage.state, JSON.stringify(state));
      return true;
    } catch (error) {
      setStatus("このブラウザには進行を保存できなかった。", true);
      return false;
    }
  }

  function undoAvailable() {
    try { return !!localStorage.getItem(storage.backup); } catch (error) { return false; }
  }

  function setStatus(message, isError, offerUndo) {
    const toast = document.getElementById("progress-toast");
    if (!toast) return;
    toast.hidden = false;
    toast.classList.toggle("is-error", !!isError);
    const text = document.getElementById("progress-toast-text");
    if (text) text.textContent = message;
    const undo = document.getElementById("toast-undo");
    if (undo) undo.hidden = !(offerUndo && undoAvailable());
    updateRestore();
  }

  function checked(id) {
    return state.checks[id] === true;
  }

  function currentAchieveTags() {
    return GuideProgress.achieveTagList(cardBook, activeTagList().map(flag => flag.id));
  }

  function achievementItems(items) {
    const tags = currentAchieveTags();
    return (items || []).filter(item => GuideProgress.hasAchievementTag(item, tags));
  }

  function selectBox(item) {
    if (!cardEditing() || !item) return "";
    return `<input type="checkbox" data-card-pick="${esc(item.id)}" aria-label="選択" title="選択"${globalThis.GuideSelect && GuideSelect.has(item.id) ? " checked" : ""}>`;
  }

  function achievementMark(item, catalogId) {
    if (cardEditing() || !item) return "";
    if (!GuideProgress.hasAchievementTag(item, currentAchieveTags(), catalogId)) return "";
    const on = checked(item.id);
    return `<span class="achieve${on ? " is-done" : ""}" data-achieve="${esc(item.id)}">${on ? "達成" : "未達成"}</span>`;
  }

  function backup() {
    try {
      localStorage.setItem(storage.backup, JSON.stringify(state));
      updateRestore();
      return true;
    } catch (error) {
      setStatus("自動の控えを作れなかった。", true);
      return false;
    }
  }

  function updateRestore() {
    const row = document.getElementById("progress-undo-row");
    if (row) row.hidden = !undoAvailable();
  }

  function cardEditing() {
    return document.body.classList.contains("is-card-edit");
  }

  let bookTimer = 0;
  let bookDirty = false;

  function saveBook() {
    bookDirty = true;
    clearTimeout(bookTimer);
    bookTimer = setTimeout(flushBook, 250);
  }

  function flushBook() {
    if (!bookDirty) return;
    bookDirty = false;
    clearTimeout(bookTimer);
    try {
      localStorage.setItem(storage.cardEdits, JSON.stringify(cardBook));
      if (globalThis.GuideProjects && GuideProjects.markEdited && globalThis.GAME && GAME.id) GuideProjects.markEdited(GAME.id);
    } catch (error) {
      setStatus("カードの編集を保存できなかった。", true);
    }
  }

  const chapterMemo = new WeakMap();
  const headingMemo = new WeakMap();

  function headingsFor(trackId) {
    let memo = headingMemo.get(cardBook);
    if (!memo) {
      memo = Object.create(null);
      try { headingMemo.set(cardBook, memo); } catch (error) { memo = null; }
    }
    if (memo && memo[trackId]) return memo[trackId];
    const headings = GuideProgress.routeTemplateHeadings(chaptersFor(trackId), GuideProgress.activeTemplates(cardBook, globalThis.TEMPLATES));
    if (memo) memo[trackId] = headings;
    return headings;
  }

  function chaptersFor(trackId) {
    let memo = chapterMemo.get(cardBook);
    if (!memo) {
      memo = Object.create(null);
      try { chapterMemo.set(cardBook, memo); } catch (error) { memo = null; }
    }
    if (memo && memo[trackId]) return memo[trackId];
    const merged = GuideProgress.mergeTrack(ROUTE, GAME.chapters[trackId] || [], cardBook, trackId);
    const list = merged.map((row, index) => ({
      id: row.chapterId,
      title: row.title || ("Chapter " + (index + 1)),
      items: row.items || [],
      sections: row.sections || []
    }));
    if (memo) memo[trackId] = list;
    return list;
  }

  function storeChapterList(trackId, list) {
    const next = JSON.parse(JSON.stringify(cardBook));
    next.chapterLists = Object.assign({}, next.chapterLists, { [trackId]: list });
    setCardBook(next);
  }

  function renameDisplayedChapter(trackId, chapterId, title) {
    const nextTitle = GuideProgress.toHalfWidth(title || "").trim();
    if (!nextTitle) return;
    const list = GuideProgress.resolveChapterList(GAME.chapters[trackId] || [], ROUTE[trackId] || [], cardBook, trackId);
    const current = list.find(chapter => chapter.id === chapterId);
    if (!current || current.title === nextTitle) return;
    const next = GuideProgress.commitChapterTitle(cardBook, GAME.chapters[trackId] || [], ROUTE[trackId] || [], trackId, chapterId, nextTitle);
    if (globalThis.GuideProjects && GuideProjects.renameChapter && GAME.id) {
      GuideProjects.renameChapter(GAME.id, trackId, chapterId, nextTitle);
    }
    setCardBook(next, "チャプター");
  }

  function sectionPlace(sectionId) {
    for (const track of GAME.tracks) {
      for (const chapter of chaptersFor(track.id)) {
        if ((chapter.sections || []).some(section => section.id === sectionId)) {
          return { trackId: track.id, chapterId: chapter.id, sections: chapter.sections };
        }
      }
    }
    return null;
  }

  function updateDisplayedSection(sectionId, patch) {
    const place = sectionPlace(sectionId);
    if (!place || !patch) return;
    const routeRow = (ROUTE[place.trackId] || []).find(row => row && row.chapterId === place.chapterId) || { sections: place.sections };
    const next = GuideProgress.commitSectionText(cardBook, routeRow.sections ? routeRow : { sections: place.sections }, place.trackId, place.chapterId, sectionId, patch);
    const saved = next.chapters[place.trackId + ":" + place.chapterId];
    const section = saved && (saved.sections || []).find(item => item.id === sectionId);
    if (!section) return;
    if (globalThis.GuideProjects && GuideProjects.patchSection && GAME.id) {
      GuideProjects.patchSection(GAME.id, place.trackId, place.chapterId, sectionId, {
        title: section.title,
        note: section.note
      });
    }
    setCardBook(next, "小見出し");
  }

  function commitHeading(element, raw) {
    if (!element) return;
    const value = GuideProgress.toHalfWidth(raw || "");
    if (element.hasAttribute("data-chapter-label")) {
      const host = element.closest("section.ch");
      const trackId = (host && host.getAttribute("data-card-track")) || ui.trackId;
      renameDisplayedChapter(trackId, element.getAttribute("data-chapter-label"), value);
      return;
    }
    if (element.hasAttribute("data-section-label")) {
      updateDisplayedSection(element.getAttribute("data-section-label"), { title: value });
      return;
    }
    if (element.hasAttribute("data-section-note")) {
      updateDisplayedSection(element.getAttribute("data-section-note"), { note: value });
    }
  }

  function baseItems(trackId, chapterId) {
    const row = (ROUTE[trackId] || []).find(item => item.chapterId === chapterId);
    return row && row.items ? row.items.filter(item => item && item.id) : [];
  }

  function routeItems(trackId) {
    return chaptersFor(trackId).flatMap(chapter => chapter.items.map(item => ({
      trackId,
      chapterId: chapter.id,
      chapterTitle: chapter.title,
      kind: "route",
      id: item.id,
      flag: item.flag,
      flags: Array.isArray(item.flags) ? item.flags.filter(id => typeof id === "string" && id) : undefined,
      example: item.example,
      title: item.title,
      detail: item.detail,
      deadline: item.deadline,
      source: item.source,
      trophy: item.trophy || "",
      step: item.step || 0,
      map: item.map || "",
      parent: item.parent || "",
      quest: item.quest || "",
      items: Array.isArray(item.items) ? item.items : []
    })));
  }

  function trophyItems() {
    return (CATALOGS.trophies && CATALOGS.trophies.items) || [];
  }

  function trophyById(id) {
    return trophyItems().find(item => item.id === id) || null;
  }

  function trophyMeta() {
    const cardToTrophy = Object.create(null);
    const trophyToCards = Object.create(null);
    for (const track of GAME.tracks) {
      for (const item of routeItems(track.id)) {
        if (!item.trophy) continue;
        cardToTrophy[item.id] = item.trophy;
        if (!trophyToCards[item.trophy]) trophyToCards[item.trophy] = [];
        trophyToCards[item.trophy].push(item.id);
      }
    }
    const platinum = trophyItems().find(item => item.auto === "rest");
    return {
      cardToTrophy,
      trophyToCards,
      trophyIds: trophyItems().map(item => item.id),
      platinumId: platinum ? platinum.id : null
    };
  }

  function cardsForTrophy(trophyId) {
    const found = [];
    for (const track of GAME.tracks) {
      for (const item of routeItems(track.id)) {
        if (item.trophy === trophyId) found.push(item);
      }
    }
    return found;
  }

  function catalogItems(catalogId) {
    const catalog = CATALOGS[catalogId];
    if (!catalog) return [];
    return GuideProgress.mergeCatalog(catalog, cardBook, catalogId).map(item => Object.assign({ kind: "catalog", catalogId }, item));
  }

  function matchesQuery(item, query) {
    if (!query) return true;
    const hay = [item.title, item.name, item.detail, item.deadline, item.area, item.id, item.chapterTitle, item.trophy]
      .filter(Boolean)
      .join("\n")
      .toLowerCase();
    return hay.includes(query.toLowerCase());
  }

  function itemVisible(item) {
    const flags = GuideProgress.cardFlags(item);
    if (ui.flag === "todo" && checked(item.id)) return false;
    if (ui.flag === "band" && !flags.some(flag => bandFlagSet().has(flag))) return false;
    if (ui.flag !== "all" && ui.flag !== "todo" && ui.flag !== "band" && flags.indexOf(ui.flag) < 0) return false;
    return matchesQuery(item, ui.query);
  }

  function chapterKey(id) {
    return "chapter:" + ui.trackId + ":" + id;
  }

  function sourceLine() {
    return "";
  }

  function flagTag(flagId) {
    const flag = flagRecord(flagId);
    if (!flag) return "";
    return `<span class="tag tone-${esc(flag.tone || flag.id)}">${esc(flag.label)}</span>`;
  }

  function flagTags(item) {
    return GuideProgress.cardFlags(item).map(flagTag).join("");
  }

  function hasFlag(item, id) {
    return GuideProgress.cardFlags(item).indexOf(id) >= 0;
  }

  function exampleMark(item) {
    return item.example ? '<span class="example-mark">例</span>' : "";
  }

  function itemSections() {
    const hub = GAME.hubs.find(item => item.kind === "items");
    return hub && hub.sections || [];
  }

  function findEntry(id) {
    for (const track of GAME.tracks) {
      for (const item of routeItems(track.id)) {
        if (item.id === id) return { hub: "route", trackId: track.id, chapterId: item.chapterId };
      }
    }
    for (const hub of GAME.hubs) {
      if (hub.kind !== "catalog") continue;
      for (const item of catalogItems(hub.catalog)) {
        if (item.id === id) return { hub: hub.id };
      }
    }
    for (const section of itemSections()) {
      for (const item of catalogItems(section.catalog)) {
        if (item.id === id) return { hub: "items", section: section.catalog };
      }
    }
    return null;
  }

  function cardElement(id) {
    const cards = document.querySelectorAll("[data-id]");
    for (const card of cards) {
      if (card.getAttribute("data-id") === id) return card;
    }
    return null;
  }

  function themeChoices() {
    const list = Array.isArray(GAME.themes) ? GAME.themes : [];
    if (typeof GuideZeldaTheme === "undefined") return list;
    return list.filter(theme => theme && theme.id).map(theme => ({
      id: theme.id,
      label: GuideZeldaTheme.themeLabel(theme)
    }));
  }

  function renderHeader() {
    document.title = GAME.title + " — 攻略ガイド";
    document.getElementById("site-title").innerHTML = `${esc(GAME.title)}<span>${esc(GAME.subtitle || "")}</span>`;
    document.getElementById("theme-select").innerHTML = themeChoices()
      .map(theme => `<option value="${esc(theme.id)}">${esc(theme.label)}</option>`)
      .join("");
  }

  function renderTabs() {
    document.getElementById("tabs").innerHTML = GAME.hubs.filter(hub => !hub.hidden || hub.kind === "settings").map(hub => {
      const on = hub.id === ui.hub;
      const text = GuideProgress.labelText(cardBook, "tab-" + hub.id, hub.label);
      return `<button type="button" id="tab-${esc(hub.id)}" role="tab" data-hub="${esc(hub.id)}" aria-selected="${on ? "true" : "false"}" aria-controls="p-${esc(hub.id)}" tabindex="${on ? "0" : "-1"}" class="${on ? "on" : ""}">${esc(text)}</button>`;
    }).join("");
  }

  function renderDash() {
    const items = routeItems(ui.trackId);
    const summary = GuideProgress.routeBandSummary(items, state.checks, [...bandFlagSet()]);
    const progress = GuideProgress.summarize(achievementItems(items), state.checks, []);
    const track = GAME.tracks.find(item => item.id === ui.trackId);
    const trackLabel = track ? track.label : "";
    const dash = document.getElementById("dash");
    const bootError = document.getElementById("boot-error");
    if (bootError) bootError.hidden = true;
    dash.hidden = false;
    dash.className = "dash " + (summary.openBand ? "danger" : "ok");
    dash.innerHTML = summary.openBand
      ? `<span class="big2">${summary.openBand}</span><span><b>期限</b>が${esc(trackLabel)}に残っている</span><span class="hint">帯を押すと、そのカードだけを表示</span>`
      : `<span class="big2">0</span><span><b>期限</b>の未チェックはない</span><span class="hint">${esc(trackLabel)}</span>`;
    const pct = progress.total ? Math.round(progress.done / progress.total * 100) : 0;
    document.getElementById("pbar").style.width = pct + "%";
    const bar = document.getElementById("progress");
    bar.setAttribute("aria-valuenow", String(pct));
    document.getElementById("ptxt").textContent = progress.done + " / " + progress.total;
  }

  function saveChapterFilter() {
    chapterFilter[ui.trackId] = ui.chapterId || "";
    try { localStorage.setItem(storage.chapterFilter, JSON.stringify(chapterFilter)); } catch (error) {}
  }

  function catalogRecordById(id) {
    for (const hub of GAME.hubs) {
      if (hub.kind !== "catalog") continue;
      const found = catalogItems(hub.catalog).find(item => item.id === id);
      if (found) return Object.assign({ hubId: hub.id, hubLabel: hub.label }, found);
    }
    for (const section of itemSections()) {
      const found = catalogItems(section.catalog).find(item => item.id === id);
      if (found) return Object.assign({ hubId: "items", hubLabel: section.label, catalogId: section.catalog }, found);
    }
    return null;
  }

  function cardsForItem(itemId) {
    const found = [];
    for (const track of GAME.tracks) {
      for (const item of routeItems(track.id)) {
        if ((item.items || []).some(link => link.id === itemId)) found.push(item);
      }
    }
    return found;
  }

  function itemLine(item) {
    if (!hasFlag(item, "item") || !item.items || !item.items.length) return "";
    const links = item.items.map(link => {
      const extra = GuideProgress.itemQtySuffix(link.qty);
      if (link.name && !link.id) return `<span class="item-free">${esc(link.name)}${esc(extra)}</span>`;
      const found = catalogRecordById(link.id);
      const name = found ? found.name : link.id;
      return `<button type="button" class="linkish${found ? "" : " is-missing-item"}" data-open-item="${esc(link.id)}">${esc(name)}${esc(extra)}</button>`;
    }).join("");
    return `<p class="item-links">${links}</p>`;
  }

  function enemyById(id) {
    return enemyRecords().find(enemy => enemy && enemy.id === id) || null;
  }

  function enemyFieldDefs() {
    return (GAME.enemyFields || []).filter(field => field && field.id);
  }

  function enemyAttrText(enemy, field) {
    const attrs = enemy && enemy.attrs || {};
    if (typeof attrs[field.id] === "string" && attrs[field.id].trim()) return attrs[field.id];
    if (field.id === "hp" && enemy.hp) return GuideProgress.statForMode(enemy.hp, playDifficulty()).value;
    if (field.id === "drop" && enemy.items) return enemy.items.drop || "";
    if (field.id === "steal" && enemy.items) return enemy.items.steal || "";
    if (field.id === "note" && enemy.notes) return enemy.notes;
    return "";
  }

  function playDifficulty() {
    return cardBook && (cardBook.difficulty === "easy" || cardBook.difficulty === "hard") ? cardBook.difficulty : "normal";
  }

  function linkedLoot(text) {
    const raw = String(text || "").trim();
    if (!raw || raw === "-") return "—";
    const name = raw.replace(/（[^）]*）/g, "").replace(/\([^)]*\)/g, "").trim();
    const found = findItemByName(name);
    if (!found) return esc(raw);
    return `<button type="button" class="linkish" data-open-item="${esc(found.id)}">${esc(raw)}</button>`;
  }

  function weakNames(enemy) {
    return (enemy.elements || []).filter(row => row.damage && (/×\s*[2-9]/.test(row.damage) || /×\s*1\.[1-9]/.test(row.damage) || row.damage === "弱点")).map(row => row.name.replace(/属性/, "")).join("・") || "—";
  }

  function enemyLine(item) {
    if (!hasFlag(item, "battle")) return "";
    const ids = GuideProgress.enemyLinks(item.enemies);
    if (!ids.length && !item.enemyNote) return "";
    const cards = ids.map(id => {
      const enemy = enemyById(id);
      if (!enemy) return `<p class="enemy-mini"><button type="button" data-open-enemy="${esc(id)}">${esc(id)}</button></p>`;
      const stat = (label, value) => `<div class="enemy-stat"><span>${esc(label)}</span><b>${value}</b></div>`;
      const fields = enemyFieldDefs().map(field => stat(field.label, esc(enemyAttrText(enemy, field) || "—"))).join("");
      const tags = (enemy.tags || []).length ? stat("タグ", esc(enemy.tags.join("、"))) : "";
      return `<div class="enemy-mini"><div class="enemy-stats">${[
        stat("エネミー名", `<button type="button" class="linkish" data-open-enemy="${esc(enemy.id)}">${esc(enemy.name)}</button>`),
        fields,
        tags
      ].join("")}</div><p class="enemy-tactic"><span>解説</span>${esc(enemy.tactic || "")}</p>${enemy.notes ? `<p class="enemy-tactic"><span>メモ</span>${esc(enemy.notes)}</p>` : ""}</div>`;
    }).join("");
    const note = item.enemyNote ? `<p class="enemy-note">${esc(item.enemyNote)}</p>` : "";
    return `<div class="enemy-card">${cards}${note}</div>`;
  }

  function mapParts(map, id, label) {
    const choice = GuideProgress.mapChoice(map, globalThis.MAP_FILES || [], (GAME && GAME.maps) || []);
    const libraryKey = choice.libraryKey || "";
    const fallback = choice.fallback || "";
    return {
      key: libraryKey || id || map || "custom",
      src: fallback,
      libraryKey: libraryKey,
      href: "",
      label: choice.label || label || "地図",
      library: !!libraryKey
    };
  }

  function mapButton(item, owner) {
    if (!item || !item.map) return "";
    const parts = mapParts(item.map, item.id, "地図");
    const href = parts.href ? ` data-map-href="${esc(parts.href)}"` : "";
    const lib = parts.libraryKey ? ` data-map-lib="${esc(parts.libraryKey)}"` : "";
    const set = GuideProgress.mapSegments(item.map, (GAME && GAME.maps) || []);
    const group = set.length ? ` data-map-id="${esc(item.map)}" data-map-set="${esc(set.join(","))}"` : "";
    return `<button type="button" class="map-open" data-map-owner="${esc(owner || "card")}" data-owner-id="${esc(item.id)}" data-map="${esc(parts.key)}" data-map-src="${esc(parts.src)}"${lib}${group}${href} data-map-label="${esc(parts.label)}">${esc(GuideProgress.labelText(cardBook, "map"))}</button>`;
  }

  function routeCard(item, ord, numbers, headings, section, kidsMap, seen, depth) {
    const guard = seen || new Set();
    if (!item || guard.has(item.id)) return "";
    guard.add(item.id);
    const on = checked(item.id);
    const collapsed = ui.collapsed[item.id] === true;
    const kids = ((kidsMap && kidsMap[item.id]) || []).filter(child => child && !guard.has(child.id));
    const kidsOpen = ui.collapsed["kids:" + item.id] !== true;
    const childOpen = (function walk(list, seen) {
      const guardWalk = seen || new Set();
      return (list || []).some(child => {
        if (!child || guardWalk.has(child.id)) return false;
        guardWalk.add(child.id);
        return ui.collapsed[child.id] !== true || walk((kidsMap && kidsMap[child.id]) || [], guardWalk);
      });
    })(kids);
    const blocks = item.blocks && item.blocks.length ? item.blocks : GuideProgress.blocksFromDetail(item.detail);
    const flow = GuideProgress.normalizeFlow(item.flow, blocks.length, GuideProgress.presentSlots(item));
    const lastBlock = flow ? flow.reduce((at, token, index) => token.startsWith("b:") ? index : at, -1) : -1;
    const chromeStays = id => {
      if (!flow) return true;
      const at = flow.indexOf("s:" + id);
      return at < 0 || at > lastBlock;
    };
    const questLink = item.quest && chromeStays("quest") ? `<button type="button" class="linkish" data-open-quest="${esc(item.quest)}">依頼の詳細</button>` : "";
    const deadlineText = GuideProgress.deadlineNoteText(item);
    const deadlineNote = chromeStays("deadline") && hasFlag(item, "deadline") && deadlineText ? `<p class="deadline-note">${esc(deadlineText)}</p>` : "";
    const flags = GuideProgress.cardFlags(item);
    return `<article class="it ${flags.map(flag => "flag-" + esc(flag)).join(" ")}${item.example ? " is-example" : ""}${on ? " done" : ""}${collapsed ? " is-collapsed" : ""}" data-id="${esc(item.id)}">
      <span class="ord">${esc(ord || "")}</span>
      ${dragHandle(item.id)}
      ${selectBox(item)}
      <div class="ibody">
        <div class="ihead">
          <div class="ihead-main"><span class="tag-spot" data-tag-spot="${esc(item.id)}">${flagTags(item)}</span>${exampleMark(item)}<span class="it-title" data-edit-text>${esc((headings && headings[item.id]) || item.title || item.id)}</span>${chromeStays("place") ? placeLabel(item) : ""}${achievementMark(item)}</div>
          <div class="imeta">
            ${hasFlag(item, "trophy") && item.trophy && trophyById(item.trophy) ? `<span class="tag tone-trophy">${esc(trophyById(item.trophy).name)}</span>` : ""}
            ${questLink}
            <button type="button" class="route-item-toggle" data-toggle-item="${esc(item.id)}" aria-expanded="${collapsed ? "false" : "true"}">${esc(GuideProgress.labelText(cardBook, "detail"))}</button>
            ${chromeStays("map") ? mapButton(shownMap(item, section) ? { id: item.id, map: shownMap(item, section) } : null) : ""}
          </div>
        </div>
        ${deadlineNote}
        <div class="route-item-content"${collapsed ? " hidden" : ""}>
          ${cardBody(item, section, flow, blocks)}
          ${sourceLine(item.source)}
          ${cardTools(item)}
        </div>
        ${kids.length ? `<div class="kids-wrap"><div class="kids-bar"><button type="button" class="kids-disclosure" data-toggle-kids="${esc(item.id)}" aria-expanded="${kidsOpen ? "true" : "false"}" aria-controls="kids-${esc(item.id)}" aria-label="${esc(GuideProgress.labelText(cardBook, "kids"))}（${kids.length}枚）"><svg class="kids-chevron" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4.5 7.5 10 13 15.5 7.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"></path></svg></button><button type="button" class="kids-fold" data-fold-kids="${esc(item.id)}" title="${childOpen ? "子カードの詳細をすべて閉じる" : "子カードの詳細をすべて開く"}" aria-label="${childOpen ? "子カードの詳細をすべて閉じる" : "子カードの詳細をすべて開く"}">${childOpen ? "⊟" : "⊞"}</button></div><div class="kids-panel${kidsOpen ? "" : " is-shut"}" id="kids-${esc(item.id)}"><div class="kids">${kids.map(child => { try { return routeCard(child, numbers[child.id], numbers, headings, section, kidsMap, guard, (depth || 0) + 1); } catch (error) { return brokenCard(child); } }).join("")}</div></div></div>` : ""}
      </div>
    </article>`;
  }

  function emptySection(section, chapterId) {
    const message = '<p class="empty-chapter">この区分にはカードがありません。</p>';
    if (!cardEditing()) return message;
    return message + `<p class="card-edit-chapter"><button type="button" data-card-add="1" data-card-track="${esc(ui.trackId)}" data-card-chapter="${esc(chapterId)}" data-card-section="${esc(section.id || "")}">＋ カードを追加</button></p>`;
  }

  function chapterBlocks(items, sections, chapterId) {
    const groups = sections && sections.length ? sections : [{ id: "", title: "本章", map: "", note: "" }];
    const known = new Set(groups.map(section => section.id));
    const sectionOf = item => item.section && known.has(item.section) ? item.section : groups[0].id;
    const headings = headingsFor(ui.trackId);
    const numbers = GuideProgress.numberChapter(items, groups);
    let visible = 0;
    const tops = groups.filter(section => !section.parent || !known.has(section.parent));
    const renderSection = (section, number) => {
      const mine = items.filter(item => sectionOf(item) === section.id);
      const built = blockCards(mine, headings, section, numbers);
      visible += built.visible;
      const closed = ui.collapsed["section:" + ui.trackId + ":" + section.id] === true;
      const name = GuideProgress.sectionName(section.title);
      const grand = !!(section.parent && known.has(section.parent));
      const colors = GuideProgress.calloutColors(cardBook, section);
      const callout = section.note ? `<p class="subhead-callout" data-edit-text data-section-note="${esc(section.id)}" style="background:${colors.bg};border-color:${colors.border}">${esc(section.note)}</p>` : "";
      const badge = grand ? "" : `<span class="subch-num${number >= 10 ? " is-wide" : ""}"><span>${number}</span></span>`;
      const tools = cardEditing() ? `<span class="subch-tools">
        <button type="button" class="icon-edit" data-section-edit="${esc(section.id)}" title="${esc(L("edit"))}" aria-label="${esc(L("edit"))}">✎</button>
        <button type="button" data-section-insert="${esc(section.id)}">${esc(L("addSection"))}</button>
        <button type="button" data-section-up="${esc(section.id)}">${esc(GuideProgress.labelText(cardBook, "up"))}</button>
        <button type="button" data-section-down="${esc(section.id)}">${esc(GuideProgress.labelText(cardBook, "down"))}</button>
        <button type="button" data-move-here="${esc(section.id)}"${GuideSelect.size ? "" : " disabled"}>${esc(GuideProgress.labelText(cardBook, "moveSelected"))}</button>
        <button type="button" data-section-delete="${esc(section.id)}">${esc(GuideProgress.labelText(cardBook, "delete"))}</button>
      </span>` : "";
      const kids = groups.filter(item => item.parent === section.id).map(item => renderSection(item, 0)).join("");
      return `<section class="subch${grand ? " is-grand" : ""}${closed ? " closed" : ""}" data-section="${esc(section.id)}" style="--badge-line:${colors.border}">
        <div class="subch-bar">
          ${cardEditing() && section.id ? `<button type="button" class="section-drag" data-section-drag="${esc(section.id)}" aria-label="ドラッグして移動" title="ドラッグして移動">⋮⋮</button>` : ""}
          <button type="button" class="subch-toggle" data-toggle-section="${esc(section.id)}" aria-expanded="${closed ? "false" : "true"}"><span class="caret" aria-hidden="true">▼</span><span class="subch-heading">${badge}${name ? `<span class="subch-name" data-edit-text data-section-label="${esc(section.id)}">${esc(name)}</span>` : ""}</span></button>
          ${mapButton({ id: section.id, map: section.map }, "section")}
          ${tools}
        </div>
        ${callout}
        <div class="subch-body"${closed ? " hidden" : ""}>${built.html || emptySection(section, chapterId)}</div>
        ${kids ? `<div class="subch-kids">${kids}</div>` : ""}
      </section>`;
    };
    let ordinal = 0;
    const html = tops.map(section => {
      ordinal += 1;
      return renderSection(section, ordinal);
    }).join("");
    return { html, visible, numbers: {} };
  }

  function brokenCard(item) {
    return `<article class="it is-broken" data-id="${esc(item && item.id || "")}"><div class="ibody"><p class="card-broken">このカードを表示できません。</p></div></article>`;
  }

  const bodyMemo = new WeakMap();

  function slotFragment(item, id, section) {
    if (id === "items") return itemLine(item);
    if (id === "enemies") return enemyLine(item);
    if (id === "quest" && item.quest) return `<p class="slot-line"><button type="button" class="linkish" data-open-quest="${esc(item.quest)}">依頼の詳細</button></p>`;
    if (id === "place") {
      const label = placeLabel(item);
      return label ? `<p class="slot-line">${label}</p>` : "";
    }
    if (id === "deadline") {
      const text = GuideProgress.deadlineNoteText(item);
      return hasFlag(item, "deadline") && text ? `<p class="deadline-note">${esc(text)}</p>` : "";
    }
    if (id === "map") {
      const map = shownMap(item, section);
      return map ? `<p class="slot-line">${mapButton({ id: item.id, map: map })}</p>` : "";
    }
    return "";
  }

  function cardBody(item, section, flow, blocks) {
    try {
      const list = blocks || (item.blocks && item.blocks.length ? item.blocks : GuideProgress.blocksFromDetail(item.detail));
      const chrome = cardEditing();
      if (!flow) {
        const html = GuideProgress.blockHtml(list, 0, chrome) + itemLine(item) + enemyLine(item);
        const body = html ? `<div class="blocks">${html}</div>` : "";
        if (item && bodyMemo) bodyMemo.set(item, body);
        return body;
      }
      const lastBlock = flow.reduce((at, token, index) => token.startsWith("b:") ? index : at, -1);
      const html = flow.map(token => {
        if (token.startsWith("b:")) {
          const index = Number(token.slice(2));
          return list[index] ? GuideProgress.blockHtml([list[index]], index, chrome) : "";
        }
        const id = token.slice(2);
        if ((id === "place" || id === "quest" || id === "map" || id === "deadline") && flow.indexOf(token) > lastBlock) return "";
        return slotFragment(item, id, section);
      }).join("");
      return html ? `<div class="blocks">${html}</div>` : "";
    } catch (error) {
      return '<p class="card-broken">このカードを表示できません。</p>';
    }
  }

  function shownMap(item, section) {
    return GuideProgress.visibleMap(item, section);
  }

  function blockCards(items, headings, section, numbers) {
    if (!numbers) numbers = GuideProgress.numberCards(items);
    const ids = new Set(items.map(item => item.id));
    const kids = {};
    for (const item of items) {
      if (!item.parent || !ids.has(item.parent) || item.parent === item.id) continue;
      const chain = new Set([item.id]);
      let cursor = item.parent;
      let loop = false;
      while (cursor && ids.has(cursor)) {
        if (chain.has(cursor)) { loop = true; break; }
        chain.add(cursor);
        const parent = items.find(entry => entry.id === cursor);
        cursor = parent && parent.parent;
      }
      if (loop) continue;
      if (!kids[item.parent]) kids[item.parent] = [];
      kids[item.parent].push(item);
    }
    const childIds = new Set();
    Object.keys(kids).forEach(id => kids[id].forEach(child => childIds.add(child.id)));
    const tops = items.filter(item => !childIds.has(item.id));
    const filtering = ui.flag !== "all" || !!ui.query;
    let visible = 0;
    const branch = item => {
      const children = (kids[item.id] || []).map(branch).filter(Boolean);
      const self = !filtering || itemVisible(item);
      if (!self && !children.length) return null;
      if (self) visible += 1;
      return { item, children };
    };
    const paint = node => {
      const nested = {};
      const walk = current => {
        nested[current.item.id] = current.children.map(child => child.item);
        current.children.forEach(walk);
      };
      walk(node);
      return routeCard(node.item, numbers[node.item.id], numbers, headings, section, nested, new Set());
    };
    const html = tops.map(branch).filter(Boolean).map(node => {
      try {
        return paint(node);
      } catch (error) {
        return brokenCard(node && node.item);
      }
    }).join("");
    return { html, visible, numbers };
  }

  function childIndex(card) {
    const index = {};
    const walk = node => {
      const id = node.getAttribute("data-id");
      const children = node.querySelectorAll(":scope > .ibody > .kids-wrap > .kids-panel > .kids > article.it");
      index[id] = Array.from(children).map(child => child.getAttribute("data-id"));
      children.forEach(walk);
    };
    if (card) walk(card);
    return index;
  }

  function paintFold(card) {
    if (!card) return;
    const id = card.getAttribute("data-id");
    const collapsed = ui.collapsed[id] === true;
    card.classList.toggle("is-collapsed", collapsed);
    const body = card.querySelector(":scope > .ibody > .route-item-content");
    if (body) body.hidden = collapsed;
    const detail = card.querySelector(":scope > .ibody > .ihead .route-item-toggle");
    if (detail) detail.setAttribute("aria-expanded", collapsed ? "false" : "true");
    const kidsClosed = ui.collapsed["kids:" + id] === true;
    setKidsOpen(card, !kidsClosed);
    card.querySelectorAll(":scope > .ibody > .kids-wrap > .kids-panel > .kids > article.it").forEach(paintFold);
  }

  function setKidsOpen(card, open) {
    const disclosure = card.querySelector(":scope > .ibody > .kids-wrap .kids-disclosure");
    const panel = card.querySelector(":scope > .ibody > .kids-wrap > .kids-panel");
    if (disclosure) disclosure.setAttribute("aria-expanded", open ? "true" : "false");
    if (panel) panel.classList.toggle("is-shut", !open);
  }

  function dragHandle(id) {
    if (!cardEditing()) return "";
    return `<button type="button" class="card-drag-handle" data-card-drag="${esc(id)}" aria-label="ドラッグして移動" title="ドラッグして移動">⋮⋮</button>`;
  }

  function placeLabel(item) {
    const name = item && item.location;
    if (!name) return "";
    return `<span class="place-label" title="${esc(name)}"><svg class="place-pin" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"></path></svg><span>${esc(name)}</span></span>`;
  }

  function L(key) {
    return GuideProgress.labelText(cardBook, key);
  }

  function catalogAdder(catalogId) {
    if (!cardEditing() || !catalogId) return "";
    return `<p class="card-edit-chapter"><button type="button" data-catalog-add="${esc(catalogId)}">項目を追加</button></p>`;
  }

  function cardTools(item) {
    if (!cardEditing()) return "";
    return `<div class="card-edit-tools">
      <button type="button" data-card-up="${esc(item.id)}" title="${esc(L("up"))}" aria-label="${esc(L("up"))}">△</button>
      <button type="button" data-card-down="${esc(item.id)}" title="${esc(L("down"))}" aria-label="${esc(L("down"))}">▽</button>
      <button type="button" data-card-edit="${esc(item.id)}" title="${esc(L("edit"))}" aria-label="${esc(L("edit"))}">✎</button>
      <button type="button" data-card-add-after="${esc(item.id)}" title="${esc(L("add"))}" aria-label="${esc(L("add"))}">＋</button>
      <button type="button" data-card-delete="${esc(item.id)}" title="${esc(L("delete"))}" aria-label="${esc(L("delete"))}">✕</button>
    </div>`;
  }

  function routeAnythingOpen() {
    const chapters = chaptersFor(ui.trackId);
    if (chapters.some(chapter => ui.collapsed[chapterKey(chapter.id)] !== true)) return true;
    return chapters.some(chapter => (chapter.items || []).some(item => item && (ui.collapsed[item.id] !== true || ui.collapsed["kids:" + item.id] !== true)));
  }

  function paintExpandLabel() {
    const expand = document.getElementById("expand");
    if (!expand) return;
    const open = routeAnythingOpen();
    expand.textContent = open ? "すべて折りたたむ" : "すべて開く";
    expand.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function narrowScreen() {
    return window.matchMedia("(max-width: 720px)").matches;
  }

  function cssName(value) {
    const text = String(value || "");
    if (window.CSS && CSS.escape) return CSS.escape(text);
    return text.replace(/"/g, "");
  }

  function captureViewAnchor() {
    const cards = document.querySelectorAll("#route article.it[data-id], #main article.it[data-id]");
    const limit = Math.min(180, Math.max(72, window.innerHeight * 0.28));
    let best = null;
    cards.forEach(node => {
      const rect = node.getBoundingClientRect();
      if (rect.bottom < 48 || rect.top > window.innerHeight) return;
      const record = { id: node.getAttribute("data-id"), top: rect.top };
      if (!best || (rect.top <= limit && (best.top > limit || rect.top > best.top))) best = record;
      if (!best) best = record;
    });
    if (best) return best;
    const chapter = document.querySelector("#route section.ch");
    if (chapter) return { chapter: chapter.getAttribute("data-chapter"), top: chapter.getBoundingClientRect().top };
    return { y: window.scrollY || document.documentElement.scrollTop || 0 };
  }

  function restoreViewAnchor(anchor) {
    if (!anchor) return;
    if (anchor.id) {
      let node = document.querySelector('#route article.it[data-id="' + cssName(anchor.id) + '"], #main article.it[data-id="' + cssName(anchor.id) + '"]');
      if (!node) {
        const sections = [...document.querySelectorAll("#route section.ch")];
        for (let i = 0; i < sections.length && !node; i += 1) {
          fillLazyChapter(sections[i]);
          node = document.querySelector('#route article.it[data-id="' + cssName(anchor.id) + '"]');
        }
      }
      if (node) {
        const delta = node.getBoundingClientRect().top - anchor.top;
        if (Math.abs(delta) > 1) window.scrollBy(0, delta);
        return;
      }
    }
    if (anchor.chapter) {
      const section = document.querySelector('#route section.ch[data-chapter="' + cssName(anchor.chapter) + '"]');
      if (section) {
        fillLazyChapter(section);
        const delta = section.getBoundingClientRect().top - anchor.top;
        if (Math.abs(delta) > 1) window.scrollBy(0, delta);
        return;
      }
    }
    if (typeof anchor.y === "number") window.scrollTo(0, anchor.y);
  }

  function chapterBodyHtml(chapter) {
    let built;
    try {
      built = chapterBlocks(chapter.items, chapter.sections, chapter.id);
    } catch (error) {
      return { html: '<p class="card-broken">この章を表示できません。</p>', visible: 0 };
    }
    const tools = cardEditing() ? `<p class="card-edit-chapter"><button type="button" data-card-add="1" data-card-track="${esc(ui.trackId)}" data-card-chapter="${esc(chapter.id)}">${esc(L("addCard"))}</button><button type="button" data-section-add="${esc(chapter.id)}" data-card-track="${esc(ui.trackId)}">${esc(L("addSection"))}</button><button type="button" data-move-selected="${esc(chapter.id)}" data-card-track="${esc(ui.trackId)}"${GuideSelect.size ? "" : " disabled"}>${esc(L("moveSelected"))}</button></p>` : "";
    return { html: tools + (built.html || '<p class="empty-chapter">項目はまだありません。</p>'), visible: built.visible };
  }

  let lazyObserver = null;

  function fillLazyChapter(section) {
    if (!section || section.dataset.ready === "1") return;
    const chapter = chaptersFor(ui.trackId).find(item => item.id === section.dataset.chapter);
    if (!chapter) return;
    const body = section.querySelector(".chb");
    if (body) body.innerHTML = chapterBodyHtml(chapter).html;
    if (globalThis.GuideImages) GuideImages.hydrate(section);
    section.style.minHeight = "";
    section.dataset.ready = "1";
    delete section.dataset.lazy;
  }

  function releaseLazyChapter(section) {
    if (!section || section.dataset.ready !== "1" || cardEditing()) return;
    const height = Math.round(section.getBoundingClientRect().height);
    if (height > 0) section.style.minHeight = height + "px";
    const body = section.querySelector(".chb");
    if (body) body.innerHTML = "";
    delete section.dataset.ready;
    section.dataset.lazy = "1";
    if (globalThis.GuideImages && GuideImages.releaseUnused) GuideImages.releaseUnused();
  }

  function bindLazyChapters() {
    if (lazyObserver) lazyObserver.disconnect();
    lazyObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) fillLazyChapter(entry.target);
        else if (narrowScreen()) releaseLazyChapter(entry.target);
      });
    }, { rootMargin: "900px 0px" });
    document.querySelectorAll("#route section.ch").forEach(section => {
      if (section.dataset.lazy === "1" || section.dataset.ready === "1") lazyObserver.observe(section);
    });
  }

  function fillLazyUntil(y) {
    const sections = [...document.querySelectorAll("#route section.ch[data-lazy]")];
    for (const section of sections) {
      fillLazyChapter(section);
      if (document.documentElement.scrollHeight >= y + window.innerHeight) break;
    }
  }

  function renderRoute() {
    try {
      renderRouteBody();
    } catch (error) {
      const host = document.getElementById("route");
      const dash = document.getElementById("dash");
      if (host && (!dash || dash.textContent.indexOf("読み込み中") >= 0)) host.innerHTML = '<p class="card-broken">この進行を表示できません。</p>';
      if (dash && dash.textContent.indexOf("読み込み中") >= 0 && window.ggsShowBootError) window.ggsShowBootError();
    }
  }

  function renderRouteBody() {
    const chapters = chaptersFor(ui.trackId);
    if (ui.chapterId && !chapters.some(chapter => chapter.id === ui.chapterId)) ui.chapterId = "";
    const shown = ui.chapterId ? chapters.filter(chapter => chapter.id === ui.chapterId) : chapters;
    const filtering = ui.flag !== "all" || !!ui.query;
    const lazy = !cardEditing() && !filtering && !ui.chapterId;
    let visible = 0;
    let total = 0;
    const host = document.getElementById("route");
    host.innerHTML = shown.map(chapter => {
      total += chapter.items.length;
      const matched = chapter.items.filter(itemVisible).length;
      visible += matched;
      const counted = achievementItems(chapter.items);
      const done = counted.filter(item => checked(item.id)).length;
      const closed = ui.chapterId ? false : ui.collapsed[chapterKey(chapter.id)] === true;
      const hide = filtering && matched === 0;
      const chapterTools = cardEditing() ? `<span class="chapter-tools">
          <button type="button" class="icon-edit" data-chapter-edit="${esc(chapter.id)}" data-card-track="${esc(ui.trackId)}" title="${esc(L("edit"))}" aria-label="${esc(L("edit"))}">✎</button>
          <button type="button" data-chapter-up="${esc(chapter.id)}">上へ</button>
          <button type="button" data-chapter-down="${esc(chapter.id)}">下へ</button>
          <button type="button" data-chapter-add="${esc(chapter.id)}">チャプターを追加</button>
          <button type="button" data-chapter-delete="${esc(chapter.id)}">削除</button>
        </span>` : "";
      const body = lazy ? "" : chapterBodyHtml(chapter).html;
      const estimate = !closed && lazy ? Math.max(64, 56 + chapter.items.length * 84) : 0;
      return `<section class="ch${closed ? " closed" : ""}${hide ? " hide" : ""}" id="chapter-${esc(ui.trackId)}-${esc(chapter.id)}" data-chapter="${esc(chapter.id)}" data-card-track="${esc(ui.trackId)}"${lazy ? ` data-lazy="1"${estimate ? ` style="min-height:${estimate}px"` : ""}` : ""}>
        <h2 class="chapter-heading"><button type="button" class="chh" data-toggle-chapter="${esc(chapter.id)}" aria-expanded="${closed ? "false" : "true"}">
          <span class="caret" aria-hidden="true">▼</span>
          <span class="cht" data-edit-text data-chapter-label="${esc(chapter.id)}">${esc(chapter.title)}</span>
          <span class="chl"><span class="cnt${counted.length && done === counted.length ? " done" : ""}">${done}/${counted.length}</span></span>
        </button>${chapterTools}</h2>
        <div class="chb" data-card-track="${esc(ui.trackId)}">${body}</div>
      </section>`;
    }).join("") + (cardEditing() ? `<p class="card-edit-chapter"><button type="button" data-chapter-add="" data-card-track="${esc(ui.trackId)}">チャプターを追加</button></p>` : "");
    if (lazy) {
      const y = window.scrollY || 0;
      [...host.querySelectorAll("section.ch[data-lazy]")].slice(0, 2).forEach(fillLazyChapter);
      bindLazyChapters();
      if (y) fillLazyUntil(y);
    } else if (lazyObserver) {
      lazyObserver.disconnect();
    }
    if (globalThis.GuideImages) GuideImages.hydrate(host);
    document.getElementById("route-count").textContent = visible + " / " + total + " 件を表示";
    const jump = document.getElementById("chapter-jump");
    const previous = jump.value;
    jump.innerHTML = '<option value="">すべて表示</option>' + chapters
      .map(chapter => `<option value="${esc(chapter.id)}">${esc(chapter.title)}</option>`)
      .join("");
    jump.value = [...jump.options].some(option => option.value === ui.chapterId) ? ui.chapterId : "";
    if (previous && previous !== jump.value && !ui.chapterId) jump.value = "";
    paintExpandLabel();
    renderDash();
  }

  function renderCatalog(hub) {
    if (!hub) return;
    if (hub.catalog === "quests") {
      renderQuests(hub);
      return;
    }
    const host = document.getElementById("list-" + hub.id);
    const count = document.getElementById("count-" + hub.id);
    const items = catalogItems(hub.catalog);
    const query = ui.catalogQuery[hub.id] || "";
    const facet = ui.catalogFacet[hub.id] || "";
    const visible = items.filter(item => {
      if (!matchesQuery(item, query)) return false;
      if (!facet) return true;
      return item.area === facet;
    });
    const achieveOn = GuideProgress.hasAchievementTag(null, currentAchieveTags(), hub.catalog);
    const counted = achieveOn ? items : [];
    const done = counted.filter(item => checked(item.id)).length;
    if (count) count.textContent = achieveOn ? (done + " / " + items.length) : String(items.length);
    if (!host) return;
    if (!items.length && !cardEditing()) {
      host.innerHTML = `<p class="empty-chapter">まだ項目がありません。編集をオンにして追加できます。</p>`;
      return;
    }
    const areas = [...new Set(items.map(item => item.area).filter(Boolean))];
    const facetButtons = areas.length ? `<div class="facet-switch" role="group" aria-label="絞り込み">${["", ...areas].map(area => {
      const on = facet === area;
      const label = area || "すべて";
      return `<button type="button" class="chip${on ? " on" : ""}" data-facet="${esc(area)}" data-facet-hub="${esc(hub.id)}" aria-pressed="${on ? "true" : "false"}">${esc(label)}</button>`;
    }).join("")}</div>` : "";
    const adder = catalogAdder(hub.catalog);
    host.innerHTML = facetButtons + adder + (visible.map(item => {
      const on = checked(item.id);
      return `<article class="it${item.example ? " is-example" : ""}${on ? " done" : ""}" data-id="${esc(item.id)}" data-catalog="${esc(hub.catalog)}">
        ${dragHandle(item.id)}
        ${selectBox(item)}
        <div class="ibody">
          <div class="ihead">
            <div class="ihead-main">${exampleMark(item)}${item.missable ? `<span class="tag tone-deadline">${esc((flagRecord("deadline") || { label: "期限" }).label)}</span>` : ""}<span class="it-title">${esc(item.name || item.id)}</span>${placeLabel(item)}${achievementMark(item, hub.catalog)}</div>
          </div>
          ${item.area ? `<p class="area">${esc(item.area)}</p>` : ""}
          ${itemObtained(item)}
          ${item.detail ? `<div class="det">${esc(item.detail)}</div>` : ""}
          ${itemSourceLine(item)}
          ${trophyLinkLine(item)}
          ${sourceLine(item.source)}
          ${cardTools(item)}
        </div>
      </article>`;
    }).join("") || '<p class="empty-chapter">一致する項目がありません。</p>');
  }

  function itemObtained(item) {
    const cards = cardsForItem(item.id);
    if (!cards.length) return "";
    return cards.some(card => checked(card.id)) ? '<p class="area"><span class="tag tone-item">入手済み</span></p>' : "";
  }

  function itemSourceLine(item) {
    const cards = cardsForItem(item.id);
    if (!cards.length) return "";
    const links = cards.map(card => `<button type="button" class="linkish" data-open-hit="${esc(card.id)}">${esc(card.chapterTitle)}「${esc(card.title)}」</button>`).join("、");
    return `<p class="area">入手: ${links}</p>`;
  }

  function trophyLinkLine(item) {
    if (!item || item.id == null || !trophyItems().some(entry => entry.id === item.id)) return "";
    if (item.auto === "rest") {
      return `<p class="area">ほかのトロフィーがすべてオンになると、ここもオンになる。</p>`;
    }
    const cards = cardsForTrophy(item.id);
    if (!cards.length) return `<p class="area">進行カードとは結んでいない。この画面で直接チェックする。</p>`;
    const links = cards.map(card => `<button type="button" class="linkish" data-open-hit="${esc(card.id)}">${esc(card.chapterTitle)}「${esc(card.title)}」</button>`).join("、");
    return `<p class="area">進行: ${links}</p>`;
  }

  const ITEM_COLUMNS = [
    ["detail", "説明"],
    ["obtain", "入手方法"],
    ["buy", "買値"],
    ["sell", "売値"],
    ["use", "用途"],
    ["ability", "効果"],
    ["area", "分類"]
  ];

  function itemAcquired(item) {
    if (!item) return false;
    const cards = cardsForItem(item.id);
    if (cards.length) return cards.some(card => checked(card.id));
    return checked(item.id);
  }

  function itemFieldText(item, key) {
    const value = item && item[key];
    return value == null ? "" : String(value).trim();
  }

  function itemSearchMatch(item, query) {
    if (matchesQuery(item, query)) return true;
    if (!query) return true;
    const hay = ITEM_COLUMNS.map(column => itemFieldText(item, column[0])).join("\n").toLowerCase();
    return hay.includes(query.toLowerCase());
  }

  function sortItemRows(items) {
    const key = ui.itemSort.key || "name";
    const dir = ui.itemSort.dir || 1;
    const value = item => {
      if (key === "got") return itemAcquired(item) ? "1" : "0";
      if (key === "name") return item.name || item.title || item.id || "";
      return itemFieldText(item, key);
    };
    return items.slice().sort((a, b) => value(a).localeCompare(value(b), "ja") * dir || String(a.id).localeCompare(String(b.id), "ja"));
  }

  function itemSourceButtons(item) {
    const cards = cardsForItem(item.id);
    if (!cards.length) return "—";
    return `<span class="item-links-cell">${cards.map(card => `<button type="button" class="linkish" data-open-hit="${esc(card.id)}">${esc(card.title || card.id)}</button>`).join("")}</span>`;
  }

  function acquiredButton(item) {
    const on = itemAcquired(item);
    return `<button type="button" class="chip item-got${on ? " on" : ""}" data-item-acquired="${esc(item.id)}" aria-pressed="${on ? "true" : "false"}">${on ? "入手済み" : "未入手"}</button>`;
  }

  function itemGotFilters() {
    const options = [["all", "すべて"], ["got", "入手済み"], ["miss", "未入手"]];
    return `<div class="facet-switch" role="group" aria-label="入手状態">${options.map(pair => {
      const on = (ui.itemGot || "all") === pair[0];
      return `<button type="button" class="chip${on ? " on" : ""}" data-item-got="${pair[0]}" aria-pressed="${on ? "true" : "false"}">${pair[1]}</button>`;
    }).join("")}</div>`;
  }

  function itemTableRow(id) {
    const host = document.getElementById("list-items");
    if (!host || !host.querySelectorAll) return null;
    const rows = host.querySelectorAll("tr[data-id]");
    for (const row of rows) {
      if (row.getAttribute("data-id") === id) return row;
    }
    return null;
  }

  function focusEntry(id, asRow) {
    const node = asRow ? itemTableRow(id) : cardElement(id);
    if (!node) return;
    const run = () => {
      if (typeof node.scrollIntoView === "function") node.scrollIntoView({ behavior: "smooth", block: "center" });
      if (node.classList) node.classList.add("is-target");
      setTimeout(() => { if (node.classList) node.classList.remove("is-target"); }, 1600);
    };
    if (typeof requestAnimationFrame === "function") requestAnimationFrame(() => requestAnimationFrame(run));
    else run();
  }

  function renderWeaponDetail(item) {
    if (!item) return `<p class="empty-chapter">この項目は見つかりません。</p><p><button type="button" data-weapon-back>一覧へ戻る</button></p>`;
    const fields = ITEM_COLUMNS.map(column => {
      const text = itemFieldText(item, column[0]);
      return text ? `<tr><th>${esc(column[1])}</th><td>${esc(text)}</td></tr>` : "";
    }).join("");
    return `<article class="enemy-page" data-id="${esc(item.id)}">
      <p><button type="button" data-weapon-back>一覧へ戻る</button></p>
      <h2>${esc(item.name || item.id)}</h2>
      ${acquiredButton(item)}
      ${fields ? `<table class="sheet item-sheet"><tbody>${fields}</tbody></table>` : ""}
      ${itemSourceLine(item)}
      ${cardTools(item)}
    </article>`;
  }

  function renderItems() {
    const tabs = document.getElementById("item-subtabs");
    const host = document.getElementById("list-items");
    const count = document.getElementById("count-items");
    if (!host) return;
    const sections = itemSections().filter(section => section && section.catalog);
    if (tabs) {
      tabs.innerHTML = sections.map(section => {
        const on = section.catalog === ui.itemSection;
        return `<button type="button" class="chip${on ? " on" : ""}" role="tab" data-item-section="${esc(section.catalog)}" aria-selected="${on ? "true" : "false"}">${esc(section.label || section.catalog)}</button>`;
      }).join("");
    }
    if (!sections.length) {
      host.innerHTML = `<p class="empty-chapter">分類がありません。</p>`;
      if (count) count.textContent = "0";
      return;
    }
    if (ui.weaponId) {
      const weapon = catalogRecordById(ui.weaponId);
      host.innerHTML = renderWeaponDetail(weapon);
      if (count) count.textContent = weapon ? "1" : "0";
      return;
    }
    if (ui.asideNote) {
      const note = ui.asideNote;
      host.innerHTML = `<article class="it" data-id="${esc(note.id || "")}"><div class="ibody"><h2>${esc(note.name || note.title || "メモ")}</h2>${note.detail ? `<div class="det">${esc(note.detail)}</div>` : ""}</div></article>`;
      if (count) count.textContent = "1";
      return;
    }
    if (!sections.some(section => section.catalog === ui.itemSection)) ui.itemSection = sections[0].catalog;
    if (tabs) {
      tabs.querySelectorAll("[data-item-section]").forEach(button => {
        const on = button.getAttribute("data-item-section") === ui.itemSection;
        button.classList.toggle("on", on);
        button.setAttribute("aria-selected", on ? "true" : "false");
      });
    }
    const items = catalogItems(ui.itemSection);
    const query = ui.catalogQuery.items || "";
    const columns = ITEM_COLUMNS.filter(column => items.some(item => itemFieldText(item, column[0])));
    const shown = sortItemRows(items.filter(item => {
      if (!itemSearchMatch(item, query)) return false;
      const got = itemAcquired(item);
      if (ui.itemGot === "got") return got;
      if (ui.itemGot === "miss") return !got;
      return true;
    }));
    const gotCount = items.filter(itemAcquired).length;
    if (count) count.textContent = "入手 " + gotCount + " / " + items.length;
    const head = [`<th><button type="button" data-sort="name">名前${ui.itemSort.key === "name" ? (ui.itemSort.dir < 0 ? " ↓" : " ↑") : ""}</button></th>`]
      .concat(columns.map(column => `<th><button type="button" data-sort="${esc(column[0])}">${esc(column[1])}${ui.itemSort.key === column[0] ? (ui.itemSort.dir < 0 ? " ↓" : " ↑") : ""}</button></th>`))
      .concat(`<th><button type="button" data-sort="got">状態${ui.itemSort.key === "got" ? (ui.itemSort.dir < 0 ? " ↓" : " ↑") : ""}</button></th>`, "<th>入手カード</th>")
      .join("");
    const body = shown.map(item => `<tr data-id="${esc(item.id)}" data-catalog="${esc(ui.itemSection)}">
      <td>${dragHandle(item.id)}${selectBox(item)}${exampleMark(item)}${item.missable ? `<span class="tag tone-deadline">${esc((flagRecord("deadline") || { label: "期限" }).label)}</span>` : ""}<span class="it-title">${esc(item.name || item.id)}</span>${cardTools(item)}</td>
      ${columns.map(column => `<td>${esc(itemFieldText(item, column[0]))}</td>`).join("")}
      <td>${acquiredButton(item)}</td>
      <td>${itemSourceButtons(item)}</td>
    </tr>`).join("");
    const empty = items.length
      ? `<p class="empty-chapter">一致する項目がありません。</p>`
      : `<p class="empty-chapter">この分類には、まだ項目がありません。</p>`;
    host.innerHTML = itemGotFilters() + catalogAdder(ui.itemSection) + (shown.length
      ? `<div class="table-scroll"><table class="sheet item-sheet"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`
      : empty);
  }

  function toggleItemAcquired(itemId) {
    if (!itemId) return;
    const cards = cardsForItem(itemId);
    const ids = cards.length ? cards.map(card => card.id) : [itemId];
    const next = !ids.every(id => checked(id));
    ids.forEach(id => {
      state.checks = GuideProgress.applyToggle(state.checks, id, next, trophyMeta());
    });
    save();
    renderItems();
    renderDash();
  }

  function openLinkedItem(id) {
    const record = catalogRecordById(id);
    if (!record) return false;
    const target = GuideProgress.linkedItemTarget(record);
    if (!target) return false;
    if (target.kind === "items") {
      if (record.aside) {
        ui.asideNote = record;
        ui.weaponId = "";
      } else {
        ui.asideNote = null;
        ui.weaponId = "";
        if (target.section) ui.itemSection = target.section;
        ui.catalogQuery.items = "";
        ui.itemGot = "all";
        const input = document.querySelector('[data-catalog-search="items"]');
        if (input) input.value = "";
      }
      showHub("items");
      focusEntry(record.id, !record.aside);
      return true;
    }
    ui.asideNote = null;
    ui.catalogQuery[target.hub] = "";
    ui.catalogFacet[target.hub] = "";
    const input = document.querySelector('[data-catalog-search="' + target.hub + '"]');
    if (input) input.value = "";
    showHub(target.hub);
    const hub = GAME.hubs.find(entry => entry.id === target.hub);
    if (hub && hub.kind === "catalog") renderCatalog(hub);
    focusEntry(record.id, false);
    return true;
  }

  const builtHubs = new Set();

  function renderCatalogs() {
    GAME.hubs.forEach(hub => {
      if (hub.kind !== "catalog" && hub.kind !== "items") return;
      if (hub.id !== ui.hub && !builtHubs.has(hub.id)) return;
      if (hub.kind === "items") renderItems();
      else renderCatalog(hub);
    });
  }

  function renderQuestArticle(item) {
    const open = ui.openQuest === item.id;
    const rewards = (item.rewards || []).map(reward => `<tr><td>${esc(reward.mode || "")}</td><td>${esc(reward.reward || "")}</td></tr>`).join("");
    const steps = (item.steps || []).map((step, index) => `<li><span class="ord">${index + 1}</span>${esc(step)}</li>`).join("");
    const after = (item.after || []).map(line => `<li>${esc(line)}</li>`).join("");
    const hp = ((item.enemies && item.enemies.hp) || []).map(row => `<tr><td>${esc(row.mode)}</td><td>${esc(row.hp)}</td></tr>`).join("");
    const weak = ((item.enemies && item.enemies.weak) || []).map(line => `<li>${esc(line)}</li>`).join("");
    const actions = ((item.enemies && item.enemies.actions) || []).map(row => `<tr><td>${esc(row.name)}</td><td>${esc(row.type)}</td></tr>`).join("");
    const reports = (item.reports || []).map(report => `<tr><td>${esc(report.no)}</td><td>${esc(report.title)}</td><td>${esc(report.topic)}</td><td>${esc(report.condition)}</td><td>${esc(report.materia)}</td></tr>`).join("");
    const card = item.card ? `<button type="button" class="linkish" data-open-hit="${esc(item.card)}">進行カードを開く</button>` : "";
    const parts = item.map ? mapParts(item.map, item.id, item.name) : null;
    const map = parts ? `<button type="button" class="map-open" data-map="${esc(parts.key)}" data-map-src="${esc(parts.src)}"${parts.href ? ` data-map-href="${esc(parts.href)}"` : ""} data-map-label="${esc(parts.label)}">MAP</button>` : "";
    const edit = cardTools(item);
    const mark = achievementMark(item, "quests");
    return `<article class="quest${checked(item.id) ? " done" : ""}" id="quest-${esc(item.id)}" data-id="${esc(item.id)}">
      <button type="button" class="quest-toggle" data-toggle-quest="${esc(item.id)}" aria-expanded="${open ? "true" : "false"}"><span class="caret" aria-hidden="true">▼</span>${esc(item.name)}${placeLabel(item)}</button>${mark}
      <div class="quest-body"${open ? "" : " hidden"}>
        <p>${esc(item.detail || "")} ${card} ${map}</p>
        ${edit}
        <div class="table-scroll"><table class="sheet"><tbody>
          ${item.client ? `<tr><th>依頼人</th><td>${esc(item.client)}</td></tr>` : ""}
          ${item.place ? `<tr><th>受注場所</th><td>${esc(item.place)}</td></tr>` : ""}
          ${item.when ? `<tr><th>時期</th><td>${esc(item.when)}</td></tr>` : ""}
          ${item.condition ? `<tr><th>条件</th><td>${esc(item.condition)}</td></tr>` : ""}
          ${item.clear ? `<tr><th>クリア</th><td>${esc(item.clear)}</td></tr>` : ""}
          ${item.level ? `<tr><th>レベル</th><td>${esc(item.level)}</td></tr>` : ""}
        </tbody></table></div>
        ${rewards ? `<h3>報酬</h3><div class="table-scroll"><table class="sheet"><thead><tr><th>モード</th><th>報酬</th></tr></thead><tbody>${rewards}</tbody></table></div>` : ""}
        ${steps ? `<h3>攻略手順</h3><ol class="quest-steps">${steps}</ol>` : ""}
        ${after ? `<h3>終えたあと</h3><ul>${after}</ul>` : ""}
        ${hp ? `<h3>対象の敵</h3><div class="table-scroll"><table class="sheet"><thead><tr><th>モード</th><th>最大HP</th></tr></thead><tbody>${hp}</tbody></table></div>` : ""}
        ${weak ? `<p>効きやすい属性: </p><ul>${weak}</ul>` : ""}
        ${actions ? `<div class="table-scroll"><table class="sheet"><thead><tr><th>行動</th><th>種類</th></tr></thead><tbody>${actions}</tbody></table></div>` : ""}
        ${reports ? `<h3>記録</h3><div class="table-scroll"><table class="sheet"><thead><tr><th>No.</th><th>タイトル</th><th>調査</th><th>達成条件</th><th>メモ</th></tr></thead><tbody>${reports}</tbody></table></div>` : ""}
        ${sourceLine(item.source)}
      </div>
    </article>`;
  }

  function renderQuests(hub) {
    const host = document.getElementById("list-" + hub.id);
    const count = document.getElementById("count-" + hub.id);
    const items = catalogItems(hub.catalog);
    const query = ui.catalogQuery[hub.id] || "";
    const visible = items.filter(item => !query || [item.name, item.place, item.location, item.client, item.clear, item.detail].join("\n").toLowerCase().includes(query.toLowerCase()));
    const achieveOn = GuideProgress.hasAchievementTag(null, currentAchieveTags(), "quests");
    if (count) count.textContent = achieveOn ? (items.filter(item => checked(item.id)).length + " / " + items.length) : (visible.length + " / " + items.length);
    if (host) host.innerHTML = catalogAdder("quests") + (visible.map(renderQuestArticle).join("") || '<p class="empty-chapter">一致する依頼がありません。</p>');
  }

  function paintTracks() {
    document.querySelectorAll("[data-track]").forEach(button => {
      const on = button.dataset.track === ui.trackId;
      button.classList.toggle("on", on);
      button.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function paintFlags() {
    document.querySelectorAll("[data-filter]").forEach(button => {
      const value = button.dataset.filter;
      const on = ui.flag === "band" ? bandFlagSet().has(value) : value === ui.flag;
      button.classList.toggle("on", on);
      button.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function shell() {
    const tracks = GAME.tracks.map(track => {
      const on = track.id === ui.trackId;
      return `<button type="button" class="chip track${on ? " on" : ""}" data-track="${esc(track.id)}" aria-pressed="${on ? "true" : "false"}">${esc(track.label)}</button>`;
    }).join("");
    const flags = [`<button type="button" class="chip${ui.flag === "all" ? " on" : ""}" data-filter="all" aria-pressed="${ui.flag === "all" ? "true" : "false"}">すべて</button>`]
      .concat(activeTagList().filter(flag => flag.chip).map(flag => {
        const on = ui.flag === flag.id;
        return `<button type="button" class="chip tone-${esc(flag.tone || flag.id)}${on ? " on" : ""}" data-filter="${esc(flag.id)}" aria-pressed="${on ? "true" : "false"}">${esc(flag.label)}</button>`;
      }))
      .concat(`<button type="button" class="chip${ui.flag === "todo" ? " on" : ""}" data-filter="todo" aria-pressed="${ui.flag === "todo" ? "true" : "false"}">未チェックのみ</button>`)
      .join("");
    const itemsHub = GAME.hubs.find(hub => hub.kind === "items" && !hub.hidden);
    const itemsPanel = itemsHub ? `<section class="panel" id="p-items" role="tabpanel" aria-labelledby="tab-items" hidden>
        <h2>アイテム</h2>
        <p class="lead">分類はゲームごとに変えられます。名前、説明、入手、入手カードを一覧にします。</p>
        <div class="subtabs" id="item-subtabs" role="tablist"></div>
        <div class="toolbar catalog-tools">
          <input type="search" data-catalog-search="items" aria-label="アイテムを検索" placeholder="この表を検索" enterkeyhint="search">
          <span class="lookup-count" id="count-items"></span>
        </div>
        <div id="list-items"></div>
      </section>` : "";
    const catalogs = GAME.hubs.filter(hub => hub.kind === "catalog" && !hub.hidden).map(hub => {
      const catalog = CATALOGS[hub.catalog] || { title: hub.label, lead: "" };
      return `<section class="panel" id="p-${esc(hub.id)}" role="tabpanel" aria-labelledby="tab-${esc(hub.id)}" hidden>
        <h2>${esc(catalog.title || hub.label)}</h2>
        <p class="lead">${esc(catalog.lead || "")}</p>
        <div class="toolbar catalog-tools">
          <input type="search" data-catalog-search="${esc(hub.id)}" aria-label="${esc((catalog.title || hub.label) + "を検索")}" placeholder="この画面を検索" enterkeyhint="search">
          <span class="lookup-count" id="count-${esc(hub.id)}"></span>
        </div>
        <div class="list" id="list-${esc(hub.id)}"></div>
      </section>`;
    }).join("");
    document.getElementById("main").innerHTML = `
      <section class="panel on" id="p-route" role="tabpanel" aria-labelledby="tab-route">
        <div class="toolbar" id="route-tools">
          <div class="track-switch" role="group" aria-label="進行">${tracks}</div>
          <div class="flag-switch" role="group" aria-label="絞り込み">${flags}</div>
          <input type="search" id="q" aria-label="ルートを検索" placeholder="この進行を検索" enterkeyhint="search">
          <label class="chapter-jump">章へ移動<select id="chapter-jump" aria-label="章へ移動"></select></label>
          <button type="button" class="ghost" id="expand" aria-expanded="true">すべて折りたたむ</button>
        </div>
        <p class="route-safety-key"><span class="red">赤</span>は期限です。チェックは、今開いている進行ごとに別々に残ります。</p>
        <div class="lookup-count" id="route-count" aria-live="polite"></div>
        <div id="route"></div>
      </section>
      ${itemsPanel}
      ${catalogs}
      <section class="panel" id="p-enemies" role="tabpanel" aria-labelledby="tab-enemies" hidden>
        <h2>エネミー</h2>
        <p class="lead">敵とボスの項目は、設定の「ゲームの構成」で変えられます。画像はこのブラウザのライブラリに残ります。</p>
        <div class="subtabs" id="enemy-subtabs" role="tablist"></div>
        <div class="toolbar catalog-tools">
          <input type="search" id="enemy-q" aria-label="エネミーを検索" placeholder="名前か番号で検索">
        </div>
        <div id="enemy-list"></div>
      </section>
      <section class="panel" id="p-settings" role="tabpanel" aria-labelledby="tab-settings" hidden>
        <h2>設定</h2>
        <p class="lead">ボタンの名前、タブの名前、見出しの定型文をここで変える。チェックの保存もここです。変更はこのブラウザに残り、「書き出す」から取り出せる。</p>
        <div id="settings-body"></div>
      </section>`;
    document.getElementById("expand").addEventListener("click", () => {
      const chapters = chaptersFor(ui.trackId);
      const ids = [];
      chapters.forEach(chapter => {
        ids.push(chapterKey(chapter.id));
        (chapter.items || []).forEach(item => { if (item && item.id) ids.push(item.id); });
      });
      ui.collapsed = GuideProgress.foldAll(ui.collapsed, ids, routeAnythingOpen());
      renderRoute();
    });
    document.getElementById("chapter-jump").addEventListener("change", event => {
      ui.chapterId = event.target.value;
      saveChapterFilter();
      if (ui.chapterId) ui.collapsed[chapterKey(ui.chapterId)] = false;
      renderRoute();
      const section = ui.chapterId && document.getElementById("chapter-" + ui.trackId + "-" + ui.chapterId);
      if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    bindSearch(document.getElementById("q"), event => {
      ui.query = event.target.value.trim();
      renderRoute();
    });
    const enemyQuery = document.getElementById("enemy-q");
    if (enemyQuery) bindSearch(enemyQuery, () => {
      ui.enemyQuery = enemyQuery.value;
      if (ui.hub === "enemies") renderEnemies();
    });
    document.querySelectorAll("[data-catalog-search]").forEach(input => {
      bindSearch(input, () => {
        ui.catalogQuery[input.dataset.catalogSearch] = input.value.trim();
        if (input.dataset.catalogSearch === "items") {
          renderItems();
          return;
        }
        const hub = GAME.hubs.find(item => item.id === input.dataset.catalogSearch);
        if (hub) renderCatalog(hub);
      });
    });
    renderRoute();
    updateRestore();
  }

  const TAB_SCROLL_KEY = storage.tabScroll;
  const tabScroll = {};
  let savedPlace = { hash: "", trackId: "", enemyId: "", itemSection: "", collapsed: {} };
  try {
    const raw = localStorage.getItem(TAB_SCROLL_KEY) || sessionStorage.getItem(TAB_SCROLL_KEY);
    const parsed = JSON.parse(raw || "null");
    if (parsed && typeof parsed === "object") {
      Object.keys(parsed).forEach(key => {
        if (typeof parsed[key] === "number" && parsed[key] >= 0) tabScroll[key] = parsed[key];
      });
      if (parsed.scrolls && typeof parsed.scrolls === "object") {
        Object.keys(parsed.scrolls).forEach(key => {
          const y = Number(parsed.scrolls[key]);
          if (key && y >= 0) tabScroll[key] = y;
        });
      }
      if (typeof parsed.hash === "string") savedPlace.hash = parsed.hash;
      if (typeof parsed.trackId === "string") savedPlace.trackId = parsed.trackId;
      if (typeof parsed.enemyId === "string") savedPlace.enemyId = parsed.enemyId;
      if (typeof parsed.itemSection === "string") savedPlace.itemSection = parsed.itemSection;
      if (parsed.collapsed && typeof parsed.collapsed === "object") savedPlace.collapsed = parsed.collapsed;
    }
  } catch (error) {}

  function currentScrollY() {
    const root = document.scrollingElement;
    if (root && root !== document.documentElement && root.scrollHeight > root.clientHeight + 8) return root.scrollTop || 0;
    return window.scrollY || (document.documentElement && document.documentElement.scrollTop) || (document.body && document.body.scrollTop) || 0;
  }

  function routeKey() {
    if (ui.hub === "route") return "route:" + (ui.trackId || "") + ":" + (ui.chapterId || "");
    if (ui.hub === "enemies") return ui.enemyId ? "enemies/" + ui.enemyId : "enemies";
    if (ui.hub === "items") return "items:" + (ui.itemSection || "");
    return ui.hub || "route";
  }

  function scrollForCurrent() {
    const key = routeKey();
    if (typeof tabScroll[key] === "number") return tabScroll[key];
    return Number(tabScroll[ui.hub]) || 0;
  }

  let persistTimer = 0;
  function persistView() {
    const collapsed = {};
    Object.keys(ui.collapsed || {}).slice(0, 400).forEach(key => {
      if (ui.collapsed[key] === true || ui.collapsed[key] === false) collapsed[key] = ui.collapsed[key] === true;
    });
    const payload = {
      hash: location.hash || "",
      trackId: ui.trackId || "",
      enemyId: ui.enemyId || "",
      itemSection: ui.itemSection || "",
      scrolls: tabScroll,
      collapsed: collapsed
    };
    const text = JSON.stringify(payload);
    try { localStorage.setItem(TAB_SCROLL_KEY, text); } catch (error) {}
    try { sessionStorage.setItem(TAB_SCROLL_KEY, text); } catch (error) {}
  }

  function rememberTabScroll() {
    persistView();
  }

  function rememberScroll() {
    const y = currentScrollY();
    tabScroll[routeKey()] = y;
    tabScroll[ui.hub] = y;
    if (persistTimer) return;
    persistTimer = setTimeout(() => {
      persistTimer = 0;
      persistView();
    }, 250);
  }

  let pinToken = 0;
  let applyingScroll = false;
  function stickScroll(y) {
    const token = ++pinToken;
    const target = Math.max(0, Number(y) || 0);
    let frames = 0;
    const apply = () => {
      if (token !== pinToken) return;
      frames += 1;
      if (ui.hub === "route") {
        try { fillLazyUntil(target); } catch (error) {}
      }
      applyingScroll = true;
      try {
        if (typeof window.scrollTo === "function") window.scrollTo(0, target);
        if (document.documentElement) document.documentElement.scrollTop = target;
        if (document.body) document.body.scrollTop = target;
      } catch (error) {}
      applyingScroll = false;
      const now = currentScrollY();
      if (frames < 6 && Math.abs(now - target) > 2 && typeof requestAnimationFrame === "function") requestAnimationFrame(apply);
    };
    if (typeof requestAnimationFrame === "function") requestAnimationFrame(() => requestAnimationFrame(apply));
    else apply();
    [120, 360, 800].forEach(ms => setTimeout(() => {
      if (token !== pinToken) return;
      frames = 0;
      apply();
    }, ms));
  }

  function restoreTabScroll() {
    stickScroll(scrollForCurrent());
  }

  function releasePin() {
    pinToken += 1;
  }
  window.addEventListener("wheel", releasePin, { passive: true });
  window.addEventListener("touchmove", releasePin, { passive: true });
  window.addEventListener("keydown", event => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "PageDown" || event.key === "PageUp" || event.key === "Home" || event.key === "End" || event.key === " ") releasePin();
  });

  let scrollFrame = 0;
  window.addEventListener("scroll", () => {
    if (applyingScroll) return;
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = 0;
      rememberScroll();
    });
  }, { passive: true });

  let viewReady = false;
  function showHub(id) {
    const visibleHubs = GAME.hubs.filter(item => !item.hidden || item.kind === "settings");
    const hub = visibleHubs.some(item => item.id === id) ? id : "route";
    if (viewReady) rememberScroll();
    if (!ui.keepEnemy) ui.enemyId = "";
    ui.hub = hub;
    builtHubs.add(hub);
    document.querySelectorAll("#tabs [data-hub]").forEach(button => {
      const on = button.dataset.hub === hub;
      button.classList.toggle("on", on);
      button.setAttribute("aria-selected", on ? "true" : "false");
      button.tabIndex = on ? 0 : -1;
    });
    document.querySelectorAll(".panel").forEach(panel => {
      const on = panel.id === "p-" + hub;
      panel.classList.toggle("on", on);
      panel.hidden = !on;
    });
    const next = hub === "enemies" && ui.enemyId ? "#/enemies/" + ui.enemyId : "#/" + hub;
    if (location.hash !== next) history.replaceState(null, "", next);
    if (hub === "settings") renderSettings();
    else if (hub === "enemies") renderEnemies();
    else if (hub === "items") renderItems();
    else if (hub !== "route") {
      const found = GAME.hubs.find(item => item.id === hub);
      if (found && found.kind === "catalog") renderCatalog(found);
    }
    viewReady = true;
    restoreTabScroll();
    persistView();
  }

  function enemyRecords() {
    return GuideProgress.mergeEnemies(globalThis.ENEMIES || [], cardBook);
  }

  function renderEnemies() {
    const root = document.getElementById("enemy-list");
    const tabs = document.getElementById("enemy-subtabs");
    if (!root || !tabs) return;
    const current = ui.enemyId && enemyById(ui.enemyId);
    if (current) {
      tabs.innerHTML = `<button type="button" id="enemy-back">一覧へ戻る</button>`;
      root.innerHTML = enemyPage(current);
      if (globalThis.GuideImages) GuideImages.hydrate(root);
      document.getElementById("enemy-back").addEventListener("click", () => showHub("enemies"));
      return;
    }
    const kinds = (GAME.enemyKinds && GAME.enemyKinds.length) ? GAME.enemyKinds : [{ id: "normal", label: "通常" }, { id: "boss", label: "ボス" }];
    if (!kinds.some(kind => kind.id === ui.enemyKind)) ui.enemyKind = kinds[0].id;
    tabs.innerHTML = kinds.map(kind => `<button type="button" class="chip${ui.enemyKind === kind.id ? " on" : ""}" data-enemy-kind="${esc(kind.id)}">${esc(kind.label)}</button>`).join("");
    const query = (document.getElementById("enemy-q") && document.getElementById("enemy-q").value || ui.enemyQuery || "").trim().toLowerCase();
    const rows = enemyRecords().filter(enemy => enemy.kind === ui.enemyKind && (!query || (enemy.no + " " + enemy.name).toLowerCase().includes(query)));
    const adder = cardEditing() ? `<p class="card-edit-chapter"><button type="button" data-enemy-add="${esc(ui.enemyKind)}">敵を追加</button></p>` : "";
    root.innerHTML = adder + (rows.map(enemy => `<div class="enemy-row" data-id="${esc(enemy.id)}"><button type="button" class="enemy-open" data-open-enemy="${esc(enemy.id)}"><span>${esc(enemy.no ? "No." + enemy.no : "ボス")}</span><strong>${esc(enemy.name)}</strong><span>${esc((enemy.places && enemy.places[0] && enemy.places[0].where) || "")}</span></button>${cardTools(enemy)}</div>`).join("") || "<p>一致する敵がいません。</p>");
    tabs.querySelectorAll("[data-enemy-kind]").forEach(button => {
      button.addEventListener("click", () => {
        ui.enemyKind = button.getAttribute("data-enemy-kind");
        renderEnemies();
      });
    });
  }

  function enemyPage(enemy) {
    const fields = enemyFieldDefs().map(field => {
      const text = enemyAttrText(enemy, field);
      return text ? `<tr><th>${esc(field.label)}</th><td>${esc(text)}</td></tr>` : "";
    }).join("");
    const tags = (enemy.tags || []).length ? `<p>タグ: ${esc(enemy.tags.join("、"))}</p>` : "";
    const legacy = enemy.hp && typeof enemy.hp === "object"
      ? `<h3>モード別</h3><table class="enemy-table"><tbody>${["easy", "normal", "hard"].filter(key => enemy.hp[key]).map(key => `<tr><th>${esc(key)}</th><td>${esc(enemy.hp[key])}</td></tr>`).join("")}</tbody></table>`
      : "";
    const enemySrc = GuideProgress.normalizeLibraryKey(enemy.image, "enemies");
    const image = enemy.image
      ? (GuideProgress.isLibraryKey(enemySrc)
        ? `<p><img class="enemy-hero" alt="" data-lib="${esc(enemySrc)}" decoding="async"></p>`
        : `<p><img class="enemy-hero" alt="" src="${esc(enemy.image)}" loading="lazy"></p>`)
      : "";
    const source = enemy.source ? `<p><a href="${esc(enemy.source)}" target="_blank" rel="noopener noreferrer">出典</a></p>` : "";
    const kind = (GAME.enemyKinds || []).find(item => item.id === enemy.kind);
    return `<article class="enemy-page" data-id="${esc(enemy.id)}">${source}${cardTools(enemy)}${image}<h2>${esc(enemy.no ? "No." + enemy.no + " " : "")}${esc(enemy.name)}</h2>
      <p>${esc(kind ? kind.label : enemy.kind || "")}</p>
      ${fields ? `<table class="enemy-table"><tbody>${fields}</tbody></table>` : ""}
      ${tags}
      ${legacy}
      ${enemy.notes ? `<h3>メモ</h3><p>${esc(enemy.notes)}</p>` : ""}
      <h3>攻略</h3><p>${esc(enemy.tactic || "")}</p></article>`;
  }

  function lootCell(text) {
    const name = String(text || "").replace(/（[^）]*）/g, "").replace(/\([^)]*\)/g, "").trim();
    const found = name && catalogRecordById && findItemByName(name);
    if (!found) return esc(text);
    return `<button type="button" class="linkish" data-open-item="${esc(found.id)}">${esc(text)}</button>`;
  }

  function findItemByName(name) {
    for (const section of itemSections()) {
      const found = catalogItems(section.catalog).find(item => item && item.name === name);
      if (found) return found;
    }
    for (const id of ["summons"]) {
      if (!CATALOGS[id]) continue;
      const found = (CATALOGS[id].items || []).find(item => item && item.name === name);
      if (found) return found;
    }
    return null;
  }

  function paintChecks() {
    document.querySelectorAll("[data-achieve]").forEach(node => {
      const on = checked(node.getAttribute("data-achieve"));
      node.textContent = on ? "達成" : "未達成";
      node.classList.toggle("is-done", on);
      const card = node.closest(".it, .quest");
      if (card) card.classList.toggle("done", on);
    });
  }

  function refreshVisibleCounts() {
    if (ui.hub === "route") {
      document.querySelectorAll("#route section.ch").forEach(section => {
        const chapter = chaptersFor(ui.trackId).find(item => item.id === section.dataset.chapter);
        if (!chapter) return;
        const counted = achievementItems(chapter.items);
        const done = counted.filter(item => checked(item.id)).length;
        const cnt = section.querySelector(".cnt");
        if (!cnt) return;
        cnt.textContent = done + "/" + counted.length;
        cnt.classList.toggle("done", counted.length > 0 && done === counted.length);
      });
      const chapters = chaptersFor(ui.trackId);
      const visible = chapters.reduce((sum, chapter) => sum + chapter.items.filter(itemVisible).length, 0);
      const total = chapters.reduce((sum, chapter) => sum + chapter.items.length, 0);
      const count = document.getElementById("route-count");
      if (count) count.textContent = visible + " / " + total + " 件を表示";
      renderDash();
      return;
    }
    const hub = GAME.hubs.find(item => item.id === ui.hub);
    if (hub && hub.kind === "catalog") renderCatalog(hub);
    if (hub && hub.kind === "settings") renderSettings();
  }

  function bytesLabel(size) {
    if (size < 1024) return size + " B";
    if (size < 1024 * 1024) return (size / 1024).toFixed(1) + " KB";
    return (size / (1024 * 1024)).toFixed(1) + " MB";
  }

  let libraryView = "maps";
  const libraryOpen = new Set(["maps", "enemies", "images"]);

  function libraryPath(file) {
    return String((file && (file.webkitRelativePath || file.name)) || "");
  }

  function libraryTarget(file, fallback) {
    const parts = libraryPath(file).split(/[\\/]+/).filter(Boolean);
    const name = parts.pop() || "image.png";
    if (parts.some(part => part === "__MACOSX") || name.indexOf(".") === 0) return null;
    if (!/\.(png|jpe?g|gif|webp)$/i.test(name)) return null;
    const rel = parts.map(part => GuideProgress.libraryFolderId(part)).filter(Boolean);
    const base = fallback || libraryView || "images";
    const rooted = rel.length && ["maps", "enemies", "images"].indexOf(rel[0]) >= 0;
    const folder = rooted ? rel.join("/") : [base].concat(rel).filter(Boolean).join("/");
    return { folder: folder || "images", name };
  }

  function walkEntry(entry, prefix) {
    return new Promise(resolve => {
      if (!entry) { resolve([]); return; }
      if (entry.isFile) {
        entry.file(file => resolve([{ file, relative: prefix + file.name }]));
        return;
      }
      if (!entry.isDirectory) { resolve([]); return; }
      const reader = entry.createReader();
      const all = [];
      const read = () => {
        reader.readEntries(batch => {
          if (!batch.length) { resolve(all); return; }
          Promise.all(batch.map(child => walkEntry(child, prefix + entry.name + "/"))).then(groups => {
            groups.forEach(group => all.push.apply(all, group));
            read();
          });
        });
      };
      read();
    });
  }

  async function importLibraryEntries(entries, fallback) {
    const planned = [];
    let skipped = 0;
    for (const entry of entries) {
      const file = entry.file || entry;
      const relative = entry.relative || libraryPath(file);
      const target = libraryTarget({ name: file.name, webkitRelativePath: relative }, fallback);
      if (!target) { skipped += 1; continue; }
      planned.push({ blob: entry.blob || file, name: target.name, folder: target.folder, key: GuideProgress.libraryKey(target.folder, target.name) });
    }
    const have = new Set((await GuideImages.list()).map(row => row.id));
    const duplicates = planned.filter(item => have.has(item.key));
    const overwrite = duplicates.length ? window.confirm(duplicates.length + "件は同じ場所にあります。上書きしますか？キャンセルすると、その分は飛ばします。") : false;
    const status = document.getElementById("image-library-progress");
    let added = 0;
    let overwritten = 0;
    let duplicate = 0;
    for (let index = 0; index < planned.length; index += 1) {
      const item = planned[index];
      if (status) status.textContent = "読み込み中 " + (index + 1) + " / " + planned.length;
      if (have.has(item.key) && !overwrite) { duplicate += 1; continue; }
      await GuideImages.ensurePath(item.folder);
      const existed = have.has(item.key);
      await GuideImages.putFile(item.key, item.blob, item.name, item.folder);
      have.add(item.key);
      if (existed) overwritten += 1;
      else added += 1;
    }
    const summary = "追加 " + added + "、上書き " + overwritten + "、重複を飛ばした " + duplicate + "、対象外 " + skipped + "。";
    if (status) status.textContent = summary;
    return { added, overwritten, duplicate, skipped };
  }

  function folderOptions(folders, current) {
    const children = {};
    folders.forEach(folder => {
      const parent = folder.parent || "";
      children[parent] = children[parent] || [];
      children[parent].push(folder);
    });
    const lines = [];
    const walk = (parent, depth) => {
      (children[parent] || []).forEach(folder => {
        lines.push(`<option value="${esc(folder.id)}"${folder.id === current ? " selected" : ""}>${"　".repeat(depth)}${esc(folder.label)}</option>`);
        walk(folder.id, depth + 1);
      });
    };
    walk("", 0);
    return lines.join("");
  }

  function folderTree(folders, parent) {
    const kids = folders.filter(folder => (folder.parent || "") === parent);
    if (!kids.length) return "";
    return `<ul class="lib-tree">${kids.map(folder => {
      const open = libraryOpen.has(folder.id);
      const nested = folders.some(item => item.parent === folder.id);
      return `<li><div class="lib-tree-row${folder.id === libraryView ? " on" : ""}" data-lib-folder="${esc(folder.id)}" draggable="true">${nested ? `<button type="button" data-lib-toggle="${esc(folder.id)}" aria-label="${open ? "閉じる" : "開く"}">${open ? "▾" : "▸"}</button>` : `<span class="lib-tree-gap"></span>`}<button type="button" data-lib-folder="${esc(folder.id)}">${esc(folder.label)}</button></div>${open ? folderTree(folders, folder.id) : ""}</li>`;
    }).join("")}</ul>`;
  }

  function folderCrumb(folders) {
    const byId = {};
    folders.forEach(folder => { byId[folder.id] = folder; });
    const chain = [];
    let cursor = libraryView;
    while (cursor && byId[cursor]) {
      chain.unshift(byId[cursor]);
      cursor = byId[cursor].parent || "";
    }
    return `<nav class="lib-crumb" aria-label="フォルダ">${chain.map(folder => `<button type="button" data-lib-folder="${esc(folder.id)}">${esc(folder.label)}</button>`).join("<span>/</span>")}</nav>`;
  }

  async function paintImageLibrary() {
    const usage = document.getElementById("image-library-usage");
    const list = document.getElementById("image-library-list");
    const folderHost = document.getElementById("image-library-folders");
    const moveTarget = document.getElementById("image-library-move-target");
    if (!list || !globalThis.GuideImages) return;
    const folders = await GuideImages.folders();
    if (!folders.some(folder => folder.id === libraryView)) libraryView = "maps";
    const rows = await GuideImages.list();
    const used = rows.reduce((sum, row) => sum + row.size, 0);
    if (usage) usage.textContent = "保存中 " + rows.length + " 件、" + bytesLabel(used) + "。";
    if (folderHost) folderHost.innerHTML = folderTree(folders, "") + folderCrumb(folders);
    if (moveTarget) moveTarget.innerHTML = folderOptions(folders, libraryView);
    const childFolders = folders.filter(folder => (folder.parent || "") === libraryView);
    const visible = rows.filter(row => row.folder === libraryView);
    const folderRows = childFolders.map(folder => `<div class="image-lib-row is-folder" draggable="true" data-lib-folder-row="${esc(folder.id)}"><span>📁 ${esc(folder.label)}</span><button type="button" data-lib-folder="${esc(folder.id)}">開く</button><button type="button" data-lib-folder-rename="${esc(folder.id)}">名前</button><button type="button" data-lib-folder-delete="${esc(folder.id)}">削除</button></div>`).join("");
    list.innerHTML = folderRows + (visible.map(row => `<div class="image-lib-row" draggable="true" data-lib-id="${esc(row.id)}"><input type="checkbox" data-lib-check="${esc(row.id)}" aria-label="選択"><img data-lib="${esc(row.id)}" alt=""><span>${esc(row.name)} <small>${esc(bytesLabel(row.size))}</small></span><button type="button" data-lib-rename="${esc(row.id)}">名前</button><button type="button" data-lib-delete="${esc(row.id)}">削除</button></div>`).join("") || (childFolders.length ? "" : "<p>このフォルダには画像がありません。</p>"));
    GuideImages.hydrate(list);
  }

  function rememberLibraryMoves(pairs) {
    beginEdit("画像の移動");
    (pairs || []).forEach(pair => {
      const from = pair[0];
      const to = pair[1];
      if (!from || !to || from === to) return;
      cardBook = GuideProgress.replaceLibraryKey(cardBook, from, to);
      ["main", "hard", "intermission"].forEach(trackId => {
        chaptersFor(trackId).forEach(chapter => {
          if ((chapter.sections || []).some(section => section.map === from)) {
            const saved = chapter.sections.map(item => item.map === from ? Object.assign({}, item, { map: to }) : item);
            cardBook = GuideProgress.saveSections(cardBook, trackId + ":" + chapter.id, saved);
          }
          (chapter.items || []).forEach(item => {
            if (!item || !item.id) return;
            const next = GuideProgress.replaceLibraryKey(item, from, to);
            if (JSON.stringify(next) === JSON.stringify(item)) return;
            const patch = Object.assign({}, cardBook.patches[item.id] || {});
            if (next.map !== item.map) patch.map = next.map || "";
            if (next.enemyImage !== item.enemyImage) patch.enemyImage = next.enemyImage || "";
            if (JSON.stringify(next.blocks || []) !== JSON.stringify(item.blocks || [])) patch.blocks = next.blocks || [];
            cardBook.patches[item.id] = patch;
          });
        });
      });
    });
    setCardBook(cardBook);
  }

  async function storeImageFiles(fileList, fallback) {
    const files = [...(fileList || [])].map(file => ({ file, relative: file.webkitRelativePath || file.name }));
    const summary = await importLibraryEntries(files, fallback);
    return summary.added + summary.overwritten;
  }

  async function inflateRaw(bytes) {
    if (typeof DecompressionStream !== "function") return null;
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }

  async function storeZip(file) {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const entries = GuideZip.unzip(bytes);
    const planned = [];
    for (const entry of entries) {
      let raw = entry.bytes;
      if (entry.method === 8) raw = await inflateRaw(entry.bytes);
      if (!raw || (entry.method && entry.method !== 0 && entry.method !== 8)) continue;
      const blob = new Blob([raw], { type: "image/png" });
      planned.push({ file: { name: entry.name.split("/").pop(), webkitRelativePath: entry.name }, blob, relative: entry.name });
    }
    return importLibraryEntries(planned, libraryView);
  }

  function renderSettings() {
    const root = document.getElementById("settings-body");
    if (!root) return;
    const labels = GuideProgress.UI_LABELS;
    const rows = Object.keys(labels).map(key => {
      const value = cardBook.labels && cardBook.labels[key] ? cardBook.labels[key] : labels[key];
      return `<label class="setting-row"><span>${esc(labels[key])}</span><input data-label-key="${esc(key)}" value="${esc(value)}"><button type="button" data-label-reset="${esc(key)}">初期値</button></label>`;
    }).join("");
    const templates = GuideProgress.activeTemplates(cardBook, globalThis.TEMPLATES || []);
    const difficulty = playDifficulty();
    const settingsTab = ui.settingsTab || "view";
    const settingsOn = id => settingsTab === id ? " on" : "";
    const settingsHidden = id => settingsTab === id ? "" : " hidden";
    const callout = GuideProgress.calloutColors(cardBook, null);
    root.innerHTML = `<div class="subtabs" id="settings-tabs" role="tablist">
        <button type="button" class="chip${settingsOn("view")}" data-settings-tab="view">表示</button>
        <button type="button" class="chip${settingsOn("achieve")}" data-settings-tab="achieve">達成タグ</button>
        <button type="button" class="chip${settingsOn("progress")}" data-settings-tab="progress">進行データ</button>
        <button type="button" class="chip${settingsOn("images")}" data-settings-tab="images">画像ライブラリ</button>
        <button type="button" class="chip${settingsOn("github")}" data-settings-tab="github">GitHub管理</button>
        <button type="button" class="chip${settingsOn("other")}" data-settings-tab="other">その他</button>
      </div>
      <div data-settings-pane="progress"${settingsHidden("progress")}><h3>進行データ（チェックの保存）</h3>
      <div class="progress-actions">
        <div class="progress-action"><button type="button" class="ghost safe" id="export">進行を書き出す</button><p>機種変更やブラウザのデータ削除に備えて、チェック状況をファイルに保存します。</p></div>
        <div class="progress-action"><button type="button" class="ghost safe" id="import">進行を読み込む</button><p>保存したファイルから、このブラウザのチェックを戻します。</p></div>
        <div class="progress-action" id="progress-undo-row"${undoAvailable() ? "" : " hidden"}><button type="button" class="ghost safe" id="restore">直前のリセットを戻す</button><p>直前に消したチェックを、このブラウザに戻します。</p></div>
        <div class="progress-action"><button type="button" class="ghost" id="reset">進行をすべて消す</button><p>このブラウザのチェックを消します。消す前に確認します。</p></div>
      </div></div>
      <div data-settings-pane="view"${settingsHidden("view")}>
      <h3>難易度</h3><p class="lead">今進めているチャートの難易度です。敵の数値が難易度別のときは、この列を使います。</p><label class="setting-row"><span>難易度</span><select id="settings-difficulty"><option value="easy"${difficulty === "easy" ? " selected" : ""}>EASY</option><option value="normal"${difficulty === "normal" ? " selected" : ""}>NORMAL</option><option value="hard"${difficulty === "hard" ? " selected" : ""}>HARD</option></select></label>
      <h3>ボタンとタブの名前</h3><div class="setting-list">${rows}</div>
      <h3>見出しの定型文</h3>
      <p class="lead">1行が1つの定型文です。カードの見出しで選ぶと、宝箱① のように番号が付きます。親チャプター内は、その章の中だけで数えます。ルート全体は、進行表の先頭から通し番号です。</p>
      <div id="settings-templates">${templates.map(item => templateSettingRow(item)).join("")}${templateSettingRow({ id: "", label: "", scope: "chapter" })}</div>
      <p><button type="button" id="settings-templates-add">行を足す</button> <button type="button" id="settings-templates-save">定型文を保存</button></p>
      <h3>小見出し</h3>
      <p class="lead">子チャプターの小見出しの、背景と枠の初期色です。チャプターの編集で、区分ごとに変えられます。</p>
      <label class="setting-row"><span>背景</span><input id="callout-bg" type="color" value="${esc(callout.bg)}"></label>
      <label class="setting-row"><span>枠</span><input id="callout-border" type="color" value="${esc(callout.border)}"></label>
      <h3>アイコン</h3>
      <p class="lead">文章とリストの見出しの先頭に出せます。ここで足したアイコンは、このブラウザと書き出しに残ります。画像は公開の原稿には入りません。</p>
      <div id="settings-icons">${(cardBook.customIcons || []).map(icon => `<div class="setting-row"><span>${GuideProgress.leadHtml(icon)}</span><span>${esc(icon.name || GuideProgress.leadIconName(icon))}</span><button type="button" data-icon-delete="${esc(icon.id)}">削除</button></div>`).join("") || "<p>追加したアイコンはまだありません。</p>"}</div>
      <div class="setting-row"><input id="icon-badge-label" placeholder="バッジの文字" aria-label="バッジの文字"><input id="icon-badge-color" type="color" value="#1677a8" aria-label="バッジの色"><button type="button" id="icon-badge-add">バッジを追加</button></div>
      <div class="setting-row"><input id="icon-emoji" placeholder="絵文字" aria-label="絵文字" maxlength="8"><button type="button" id="icon-emoji-add">絵文字を追加</button></div>
      <div class="setting-row"><input id="icon-file" type="file" accept="image/png,image/jpeg,image/gif,image/webp,image/svg+xml" aria-label="アイコン画像"><button type="button" id="icon-file-add">画像を追加</button></div>
      </div>
      <div data-settings-pane="achieve"${settingsHidden("achieve")}>
      <h3>達成表示するタグ</h3>
      <p class="lead">選んだタグのカードだけ、見出しの右に「達成」「未達成」を出します。進行の数も、このタグが付いたカードだけを数えます。初期値はトロフィー、期限、依頼、アイテム入手です。</p>
      <div class="achieve-tags">${activeTagList().map(flag => `<label class="pick-label"><input type="checkbox" data-achieve-tag value="${esc(flag.id)}"${currentAchieveTags().indexOf(flag.id) >= 0 ? " checked" : ""}>${esc(flag.label)}</label>`).join("")}</div>
      </div>
      <div data-settings-pane="images"${settingsHidden("images")}>
      <h3>画像ライブラリ</h3>
      <p class="lead">地図とカードの画像は、このブラウザの中だけに保存します。キーは maps/village.png のように、フォルダとファイル名です。最初のフォルダは MAP、エネミー、その他です。ゲームのZIP書き出しには画像を含められます。</p>
      <p id="image-library-usage" class="lead"></p>
      <p id="image-library-progress" class="lead" aria-live="polite"></p>
      <div id="image-library-folders" class="image-lib-folders"></div>
      <p>
        <button type="button" id="image-library-add">画像を追加</button>
        <button type="button" id="image-library-zip">画像をまとめて読み込む</button>
        <button type="button" id="image-library-folder-open">フォルダから読み込む</button>
        <button type="button" id="image-library-export">画像をまとめて書き出す</button>
        <button type="button" id="image-library-folder-add">フォルダを作る</button>
        <button type="button" id="image-library-folder-rename">フォルダ名を変える</button>
        <button type="button" id="image-library-folder-delete">フォルダを削除</button>
      </p>
      <p><select id="image-library-move-target" aria-label="移動先"></select> <button type="button" id="image-library-move">選択を移動</button></p>
      <p class="lead" id="image-library-drop" tabindex="0">ここに画像やフォルダをドロップするか、この欄を選んで貼り付けできます。選んでいるフォルダの下に、フォルダの階層ごと入ります。zip も階層を残します。地図の zip で maps/ から始まるものは、その場所のままです。</p>
      <input id="image-library-file" type="file" accept="image/png,image/jpeg,image/gif,image/webp" multiple hidden>
      <input id="image-library-bundle" type="file" accept=".zip,image/png,image/jpeg,image/gif,image/webp,application/zip" multiple hidden>
      <input id="image-library-folder" type="file" webkitdirectory multiple hidden>
      <div id="image-library-list"></div>
      </div>
      <div data-settings-pane="github"${settingsHidden("github")}>
      <h3>GitHub連携（管理者）</h3>
      <p class="lead">Fine-grained の Personal Access Token を、このリポジトリだけに、Contents は Read and write だけにして作ってください。トークンはこのブラウザの中だけに残り、書き出すファイルには入りません。</p>
      <label class="setting-row"><span>トークン</span><input id="github-token" type="password" autocomplete="off" placeholder="github_pat_..."></label>
      <label class="setting-row"><span>所有者</span><input id="github-owner" value="ZeVu2525" autocomplete="off"></label>
      <label class="setting-row"><span>リポジトリ</span><input id="github-repo" value="game-guide-studio" autocomplete="off"></label>
      <label class="setting-row"><span>ブランチ</span><input id="github-branch" value="main" autocomplete="off"></label>
      <p><button type="button" id="github-save">保存</button> <button type="button" id="github-forget">削除</button> <button type="button" id="github-test">接続テスト</button></p>
      <p id="github-status" class="lead"></p>
      </div>
      <div data-settings-pane="other"${settingsHidden("other")}>
      <h3>今後の設定</h3>
      <p class="lead">表示や操作で、あとから設定が必要になったものはこの画面に足します。</p>
      </div>`;
    root.querySelectorAll("[data-settings-tab]").forEach(button => {
      button.addEventListener("click", () => {
        ui.settingsTab = button.getAttribute("data-settings-tab");
        renderSettings();
      });
    });
    const calloutBg = document.getElementById("callout-bg");
    const calloutBorder = document.getElementById("callout-border");
    const saveCallout = () => {
      const next = JSON.parse(JSON.stringify(cardBook));
      next.callout = { bg: calloutBg.value, border: calloutBorder.value };
      setCardBook(next, "小見出しの色");
    };
    if (calloutBg) calloutBg.addEventListener("change", saveCallout);
    if (calloutBorder) calloutBorder.addEventListener("change", saveCallout);
    paintImageLibrary();
    const libraryDrop = document.getElementById("image-library-drop");
    document.getElementById("image-library-add").addEventListener("click", () => document.getElementById("image-library-file").click());
    document.getElementById("image-library-zip").addEventListener("click", () => document.getElementById("image-library-bundle").click());
    document.getElementById("image-library-folder-open").addEventListener("click", () => document.getElementById("image-library-folder").click());
    document.getElementById("image-library-file").addEventListener("change", async event => {
      await storeImageFiles(event.target.files);
      event.target.value = "";
      paintImageLibrary();
      if (globalThis.GuideImages) GuideImages.hydrate(document);
    });
    document.getElementById("image-library-folder").addEventListener("change", async event => {
      await storeImageFiles(event.target.files);
      event.target.value = "";
      paintImageLibrary();
      if (globalThis.GuideImages) GuideImages.hydrate(document);
    });
    document.getElementById("image-library-bundle").addEventListener("change", async event => {
      for (const file of [...event.target.files]) {
        if (/\.zip$/i.test(file.name)) await storeZip(file);
        else await storeImageFiles([file]);
      }
      event.target.value = "";
      paintImageLibrary();
      if (globalThis.GuideImages) GuideImages.hydrate(document);
    });
    document.getElementById("image-library-export").addEventListener("click", async () => {
      const rows = await GuideImages.allBlobs();
      const files = [];
      for (const row of rows) files.push({ name: row.id, bytes: new Uint8Array(await row.blob.arrayBuffer()) });
      const zip = GuideZip.zipStore(files);
      const blob = new Blob([zip], { type: "application/zip" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "ggs-images.zip";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    });
    document.getElementById("image-library-folder-add").addEventListener("click", async () => {
      const label = window.prompt("フォルダの名前");
      if (!label) return;
      libraryView = await GuideImages.createFolder(label, libraryView) || libraryView;
      libraryOpen.add(libraryView.split("/").slice(0, -1).join("/") || libraryView);
      paintImageLibrary();
    });
    document.getElementById("image-library-folder-rename").addEventListener("click", async () => {
      const folders = await GuideImages.folders();
      const current = folders.find(folder => folder.id === libraryView);
      const label = window.prompt("フォルダの名前", current ? current.label : "");
      if (!label) return;
      const result = await GuideImages.renameFolder(libraryView, label);
      rememberLibraryMoves(result.moved);
      libraryView = result.id || libraryView;
      paintImageLibrary();
    });
    document.getElementById("image-library-folder-delete").addEventListener("click", async () => {
      if (!window.confirm("このフォルダを消します。中の画像とフォルダは、上のフォルダへ移します。")) return;
      const folders = await GuideImages.folders();
      const current = folders.find(folder => folder.id === libraryView);
      const result = await GuideImages.deleteFolder(libraryView);
      if (!result.ok) {
        window.alert("MAP、エネミー、その他は削除できません。");
        return;
      }
      rememberLibraryMoves(result.moved);
      libraryView = current && current.parent ? current.parent : "images";
      paintImageLibrary();
    });
    document.getElementById("image-library-move").addEventListener("click", async () => {
      const folder = document.getElementById("image-library-move-target").value;
      const picked = [...document.querySelectorAll("[data-lib-check]:checked")].map(input => input.getAttribute("data-lib-check"));
      const moved = [];
      for (const id of picked) {
        const next = await GuideImages.move(id, folder);
        if (next && next !== id) moved.push([id, next]);
      }
      rememberLibraryMoves(moved);
      libraryView = folder || libraryView;
      paintImageLibrary();
    });
    if (libraryDrop) {
      libraryDrop.addEventListener("dragover", event => event.preventDefault());
      libraryDrop.addEventListener("drop", async event => {
        event.preventDefault();
        const items = [...(event.dataTransfer.items || [])];
        const entries = items.map(item => item.webkitGetAsEntry && item.webkitGetAsEntry()).filter(Boolean);
        if (entries.length) {
          const files = [];
          for (const entry of entries) files.push.apply(files, await walkEntry(entry, ""));
          await importLibraryEntries(files, libraryView);
        } else {
          await storeImageFiles(event.dataTransfer.files);
        }
        paintImageLibrary();
      });
      libraryDrop.addEventListener("paste", async event => {
        const files = [...(event.clipboardData && event.clipboardData.files || [])];
        if (!files.length) return;
        event.preventDefault();
        await storeImageFiles(files);
        paintImageLibrary();
      });
    }
    const libraryList = document.getElementById("image-library-list");
    libraryList.addEventListener("click", async event => {
      const openFolder = event.target.closest("[data-lib-folder]");
      if (openFolder && !event.target.closest("[data-lib-folder-rename], [data-lib-folder-delete]")) {
        libraryView = openFolder.getAttribute("data-lib-folder");
        libraryOpen.add(libraryView);
        paintImageLibrary();
        return;
      }
      const folderRename = event.target.closest("[data-lib-folder-rename]");
      if (folderRename) {
        const id = folderRename.getAttribute("data-lib-folder-rename");
        const folders = await GuideImages.folders();
        const current = folders.find(folder => folder.id === id);
        const label = window.prompt("フォルダの名前", current ? current.label : "");
        if (!label) return;
        const result = await GuideImages.renameFolder(id, label);
        rememberLibraryMoves(result.moved);
        if (libraryView === id) libraryView = result.id || id;
        paintImageLibrary();
        return;
      }
      const folderDelete = event.target.closest("[data-lib-folder-delete]");
      if (folderDelete) {
        const id = folderDelete.getAttribute("data-lib-folder-delete");
        if (!window.confirm("このフォルダを消します。中の画像とフォルダは、上のフォルダへ移します。")) return;
        const result = await GuideImages.deleteFolder(id);
        if (!result.ok) window.alert("MAP、エネミー、その他は削除できません。");
        else rememberLibraryMoves(result.moved);
        paintImageLibrary();
        return;
      }
      const rename = event.target.closest("[data-lib-rename]");
      const remove = event.target.closest("[data-lib-delete]");
      if (rename) {
        const nextName = window.prompt("ファイル名", rename.dataset.libRename.split("/").pop());
        if (nextName) {
          const next = await GuideImages.rename(rename.dataset.libRename, nextName);
          if (next && next !== rename.dataset.libRename) rememberLibraryMoves([[rename.dataset.libRename, next]]);
        }
      }
      if (remove) {
        const record = await GuideImages.getRecord(remove.dataset.libDelete);
        await GuideImages.remove(remove.dataset.libDelete);
        if (record && record.blob) {
          editHistory = GuideProgress.pushEditHistory(editHistory, {
            kind: "image",
            label: "画像削除",
            before: editSnapshot(),
            after: editSnapshot(),
            image: { id: record.id, name: record.name, type: record.type, blob: record.blob, folder: record.folder }
          });
          persistEditHistory();
          paintUndo();
        }
      }
      if (rename || remove) paintImageLibrary();
    });
    libraryList.addEventListener("dragstart", event => {
      const folderRow = event.target.closest("[data-lib-folder-row]");
      const row = event.target.closest("[data-lib-id]");
      if (!event.dataTransfer) return;
      if (folderRow) event.dataTransfer.setData("text/plain", "folder:" + folderRow.getAttribute("data-lib-folder-row"));
      else if (row) event.dataTransfer.setData("text/plain", row.getAttribute("data-lib-id"));
      else return;
      event.dataTransfer.effectAllowed = "move";
    });
    const folderHost = document.getElementById("image-library-folders");
    folderHost.addEventListener("click", event => {
      const toggle = event.target.closest("[data-lib-toggle]");
      if (toggle) {
        const id = toggle.getAttribute("data-lib-toggle");
        if (libraryOpen.has(id)) libraryOpen.delete(id);
        else libraryOpen.add(id);
        paintImageLibrary();
        return;
      }
      const chip = event.target.closest("[data-lib-folder]");
      if (!chip) return;
      libraryView = chip.getAttribute("data-lib-folder");
      libraryOpen.add(libraryView);
      paintImageLibrary();
    });
    folderHost.addEventListener("dragstart", event => {
      const row = event.target.closest("[data-lib-folder]");
      if (!row || !event.dataTransfer || event.target.closest("[data-lib-toggle]")) return;
      event.dataTransfer.setData("text/plain", "folder:" + row.getAttribute("data-lib-folder"));
      event.dataTransfer.effectAllowed = "move";
    });
    folderHost.addEventListener("dragover", event => {
      const chip = event.target.closest("[data-lib-folder]");
      if (!chip) return;
      event.preventDefault();
      chip.classList.add("is-drop");
    });
    folderHost.addEventListener("dragleave", event => {
      const chip = event.target.closest("[data-lib-folder]");
      if (chip) chip.classList.remove("is-drop");
    });
    folderHost.addEventListener("drop", async event => {
      const chip = event.target.closest("[data-lib-folder]");
      if (!chip) return;
      event.preventDefault();
      chip.classList.remove("is-drop");
      const folder = chip.getAttribute("data-lib-folder");
      const payload = event.dataTransfer.getData("text/plain");
      if (payload.indexOf("folder:") === 0) {
        const result = await GuideImages.moveFolder(payload.slice(7), folder);
        rememberLibraryMoves(result.moved);
      } else if (payload.indexOf("/") > 0) {
        const next = await GuideImages.move(payload, folder);
        if (next && next !== payload) rememberLibraryMoves([[payload, next]]);
      } else {
        const items = [...(event.dataTransfer.items || [])];
        const entries = items.map(item => item.webkitGetAsEntry && item.webkitGetAsEntry()).filter(Boolean);
        if (entries.length) {
          const files = [];
          for (const entry of entries) files.push.apply(files, await walkEntry(entry, ""));
          await importLibraryEntries(files, folder);
        } else if (event.dataTransfer.files && event.dataTransfer.files.length) {
          await storeImageFiles(event.dataTransfer.files, folder);
        }
      }
      libraryView = folder;
      libraryOpen.add(folder);
      paintImageLibrary();
    });
    const githubStatus = document.getElementById("github-status");
    const savedGithub = (() => {
      try { return JSON.parse(localStorage.getItem(GuideProgress.GITHUB_STORE) || "null"); } catch (error) { return null; }
    })();
    if (githubStatus && savedGithub && savedGithub.push) githubStatus.textContent = "管理者として接続済みです。編集バーに書き出しと読み込みが出ます。";
    const saveGithub = document.getElementById("github-save");
    if (saveGithub) saveGithub.addEventListener("click", () => {
      const token = document.getElementById("github-token").value.trim();
      const storedNow = (() => { try { return JSON.parse(localStorage.getItem(GuideProgress.GITHUB_STORE) || "null"); } catch (error) { return null; } })();
      const nextToken = token || (storedNow && storedNow.token);
      if (!nextToken) { githubStatus.textContent = "トークンを入れてください。"; return; }
      localStorage.setItem(GuideProgress.GITHUB_STORE, JSON.stringify({
        token: nextToken,
        owner: document.getElementById("github-owner").value.trim() || "ZeVu2525",
        repo: document.getElementById("github-repo").value.trim() || "game-guide-studio",
        branch: document.getElementById("github-branch").value.trim() || "main",
        push: false
      }));
      document.getElementById("github-token").value = "";
      if (globalThis.GuideCardEdit && GuideCardEdit.paintGithub) GuideCardEdit.paintGithub();
      renderSettings();
      const status = document.getElementById("github-status");
      if (status) status.textContent = "保存しました。接続テストで、書き込み権限を確認してください。";
    });
    const forgetGithub = document.getElementById("github-forget");
    if (forgetGithub) forgetGithub.addEventListener("click", () => {
      localStorage.removeItem(GuideProgress.GITHUB_STORE);
      if (globalThis.GuideCardEdit && GuideCardEdit.paintGithub) GuideCardEdit.paintGithub();
      renderSettings();
      const status = document.getElementById("github-status");
      if (status) status.textContent = "トークンを削除しました。";
    });
    const testGithub = document.getElementById("github-test");
    if (testGithub) testGithub.addEventListener("click", async () => {
      const typed = document.getElementById("github-token").value.trim();
      const stored = (() => { try { return JSON.parse(localStorage.getItem(GuideProgress.GITHUB_STORE) || "null"); } catch (error) { return null; } })();
      const token = typed || (stored && stored.token);
      const owner = document.getElementById("github-owner").value.trim() || "ZeVu2525";
      const repo = document.getElementById("github-repo").value.trim() || "game-guide-studio";
      const branch = document.getElementById("github-branch").value.trim() || "main";
      if (!token) { githubStatus.textContent = "トークンを入れてください。"; return; }
      githubStatus.textContent = "接続を確認しています。";
      try {
        const result = await GuideProgress.githubTest(fetch, token, owner, repo);
        localStorage.setItem(GuideProgress.GITHUB_STORE, JSON.stringify({ token, owner, repo, branch, push: result.push === true }));
        document.getElementById("github-token").value = "";
        githubStatus.textContent = result.push ? "書き込みできます。編集バーにボタンが出ます。" : "接続できましたが、書き込み権限がありません。";
      } catch (error) {
        githubStatus.textContent = "接続できませんでした。";
      }
      if (globalThis.GuideCardEdit && GuideCardEdit.paintGithub) GuideCardEdit.paintGithub();
    });
    const exportProgressButton = document.getElementById("export");
    if (exportProgressButton) exportProgressButton.addEventListener("click", exportProgress);
    const importProgressButton = document.getElementById("import");
    if (importProgressButton) importProgressButton.addEventListener("click", () => document.getElementById("import-file").click());
    const restoreButton = document.getElementById("restore");
    if (restoreButton) restoreButton.addEventListener("click", restoreProgress);
    const resetButton = document.getElementById("reset");
    if (resetButton) resetButton.addEventListener("click", resetProgress);
    const difficultySelect = document.getElementById("settings-difficulty");
    if (difficultySelect) difficultySelect.addEventListener("change", () => {
      const next = JSON.parse(JSON.stringify(cardBook));
      next.difficulty = difficultySelect.value === "easy" || difficultySelect.value === "hard" ? difficultySelect.value : "normal";
      setCardBook(next);
    });
    root.querySelectorAll("[data-label-key]").forEach(input => {
      input.addEventListener("change", () => {
        const key = input.getAttribute("data-label-key");
        const next = JSON.parse(JSON.stringify(cardBook));
        next.labels = Object.assign({}, next.labels);
        const text = GuideProgress.toHalfWidth(input.value).trim();
        if (!text || text === labels[key]) delete next.labels[key];
        else next.labels[key] = text;
        setCardBook(next);
      });
    });
    root.querySelectorAll("[data-label-reset]").forEach(button => {
      button.addEventListener("click", () => {
        const key = button.getAttribute("data-label-reset");
        const next = JSON.parse(JSON.stringify(cardBook));
        next.labels = Object.assign({}, next.labels);
        delete next.labels[key];
        setCardBook(next);
      });
    });
    root.querySelectorAll("[data-achieve-tag]").forEach(input => {
      input.addEventListener("change", () => {
        const picked = [...root.querySelectorAll("[data-achieve-tag]:checked")].map(box => box.value);
        const next = JSON.parse(JSON.stringify(cardBook));
        next.achieveTags = picked;
        setCardBook(next, "達成表示するタグ");
      });
    });
    const addTemplate = document.getElementById("settings-templates-add");
    if (addTemplate) addTemplate.addEventListener("click", () => {
      const host = document.getElementById("settings-templates");
      if (host) host.insertAdjacentHTML("beforeend", templateSettingRow({ id: "", label: "", scope: "chapter" }));
    });
    const saveTemplates = document.getElementById("settings-templates-save");
    if (saveTemplates) saveTemplates.addEventListener("click", () => {
      const current = GuideProgress.activeTemplates(cardBook, globalThis.TEMPLATES || []);
      const seen = new Set();
      const next = JSON.parse(JSON.stringify(cardBook));
      next.templates = [...document.querySelectorAll("#settings-templates .template-row")].map(row => {
        const input = row.querySelector("[data-template-label]");
        const scope = row.querySelector("[data-template-scope]");
        const label = GuideProgress.toHalfWidth(input && input.value || "").trim();
        if (!label || seen.has(label)) return null;
        seen.add(label);
        const id = input.getAttribute("data-template-id");
        const found = current.find(item => id && item.id === id) || current.find(item => item.label === label);
        const saved = { id: found ? found.id : ("tpl-" + Date.now().toString(36) + "-" + label.length), label };
        if (scope && scope.value === "route") saved.scope = "route";
        return saved;
      }).filter(Boolean);
      setCardBook(next);
    });
    bindIconSettings(root);
  }

  function saveCustomIcon(icon, label) {
    const next = JSON.parse(JSON.stringify(cardBook));
    next.customIcons = (next.customIcons || []).concat([icon]);
    setCardBook(next, label || "アイコン");
  }

  function bindIconSettings(root) {
    const badge = document.getElementById("icon-badge-add");
    if (badge) badge.addEventListener("click", () => {
      const label = (document.getElementById("icon-badge-label").value || "").trim().slice(0, 12);
      const color = document.getElementById("icon-badge-color").value || "#1677a8";
      if (!label) return;
      saveCustomIcon({ id: "icon-" + Date.now().toString(36), kind: "badge", label: label, name: label, color: color, bg: "#f7f8fa" }, "アイコン追加");
    });
    const emoji = document.getElementById("icon-emoji-add");
    if (emoji) emoji.addEventListener("click", () => {
      const text = (document.getElementById("icon-emoji").value || "").trim().slice(0, 8);
      if (!text) return;
      saveCustomIcon({ id: "icon-" + Date.now().toString(36), kind: "emoji", text: text, name: text }, "アイコン追加");
    });
    const fileAdd = document.getElementById("icon-file-add");
    if (fileAdd) fileAdd.addEventListener("click", () => {
      const input = document.getElementById("icon-file");
      const file = input && input.files && input.files[0];
      if (!file) return;
      if (file.size > 40000) {
        window.alert("アイコン画像は40KB以下にしてください。");
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        let src = String(reader.result || "");
        if (/^data:image\/svg\+xml/.test(src)) {
          const text = decodeURIComponent(escape(atob(src.split(",")[1] || "")));
          if (/<script|foreignObject|on\w+\s*=|javascript:/i.test(text)) {
            window.alert("このSVGは使えません。");
            return;
          }
        }
        if (!/^data:image\/(png|jpeg|gif|webp|svg\+xml);base64,/.test(src) || src.length > 60000) {
          window.alert("PNG、JPEG、GIF、WebP、小さなSVGにしてください。");
          return;
        }
        saveCustomIcon({ id: "icon-" + Date.now().toString(36), kind: "image", src: src, name: file.name.replace(/\.[^.]+$/, "").slice(0, 24) || "画像" }, "アイコン追加");
      };
      reader.readAsDataURL(file);
    });
    root.querySelectorAll("[data-icon-delete]").forEach(button => {
      button.addEventListener("click", () => {
        const id = button.getAttribute("data-icon-delete");
        const icon = (cardBook.customIcons || []).find(item => item.id === id);
        const name = icon ? (icon.name || GuideProgress.leadIconName(icon)) : "このアイコン";
        const ask = GuideApp.askConfirm ? GuideApp.askConfirm("「" + name + "」をアイコン一覧から消します。すでにカードへ付けたアイコンは残ります。実行しますか？", "削除する") : Promise.resolve(window.confirm("「" + name + "」を削除しますか？"));
        ask.then(yes => {
          if (!yes) return;
          const next = JSON.parse(JSON.stringify(cardBook));
          next.customIcons = (next.customIcons || []).filter(item => item.id !== id);
          setCardBook(next, "アイコン削除");
        });
      });
    });
    if (globalThis.GuideStudio && GuideStudio.mountSettings) GuideStudio.mountSettings(root);
  }

  function templateSettingRow(item) {
    const scope = item && item.scope === "route" ? "route" : "chapter";
    return `<div class="template-row"><input data-template-label data-template-id="${esc(item && item.id || "")}" value="${esc(item && item.label || "")}" placeholder="新しい定型文" aria-label="定型文"><select data-template-scope aria-label="番号の範囲"><option value="chapter"${scope === "chapter" ? " selected" : ""}>親チャプター内</option><option value="route"${scope === "route" ? " selected" : ""}>ルート全体</option></select></div>`;
  }

  function exportProgress() {
    const payload = { app: GuideProgress.APP, exportedAt: new Date().toISOString(), state, cards: cardBook };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "ggs-progress-" + new Date().toISOString().slice(0, 10) + ".json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    setStatus("進行をファイルに保存した。");
  }

  async function importProgress(event) {
    const file = event.target.files && event.target.files[0];
    event.target.value = "";
    if (!file) return;
    try {
      const bundle = GuideProgress.acceptBundle(JSON.parse(await file.text()));
      if (!bundle) throw new Error("rejected");
      backup();
      if (bundle.state) state = bundle.state;
      if (bundle.cards) cardBook = bundle.cards;
      for (const id of Object.keys(state.checks)) {
        if (cardBook.deleted[id]) delete state.checks[id];
      }
      state.checks = GuideProgress.reconcileChecks(state.checks, trophyMeta());
      save();
      saveBook();
      renderRoute();
      renderCatalogs();
      if (ui.hub === "settings") renderSettings();
      setStatus("進行を読み込んだ。直前のチェックは戻せます。", false, true);
    } catch (error) {
      setStatus("読み込めなかった。ゲームガイドのJSONか確認する。", true);
    }
  }

  function restoreProgress() {
    try {
      const raw = localStorage.getItem(storage.backup);
      if (!raw) throw new Error("empty");
      state = GuideProgress.normalizeState(JSON.parse(raw));
      state.checks = GuideProgress.reconcileChecks(state.checks, trophyMeta());
      localStorage.removeItem(storage.backup);
      save();
      renderRoute();
      renderCatalogs();
      if (ui.hub === "settings") renderSettings();
      setStatus("直前のチェックを戻した。");
    } catch (error) {
      setStatus("戻せる控えがない。", true);
    }
  }

  function resetProgress() {
    if (!window.confirm("このブラウザに保存した進行を消します。直前の状態は一度だけ戻せます。")) return;
    backup();
    state = GuideProgress.emptyState();
    save();
    renderRoute();
    renderCatalogs();
    if (ui.hub === "settings") renderSettings();
    setStatus("進行を消した。直前のチェックを戻せます。", false, true);
  }

  function openHit(id) {
    const entry = findEntry(id);
    if (!entry) return;
    if (entry.trackId) {
      ui.trackId = entry.trackId;
      ui.flag = "all";
      ui.query = "";
      ui.chapterId = entry.chapterId || "";
      saveChapterFilter();
      ui.collapsed[chapterKey(entry.chapterId)] = false;
    }
    if (entry.section) ui.itemSection = entry.section;
    if (entry.hub !== "route") {
      ui.catalogQuery[entry.hub] = "";
      const input = document.querySelector('[data-catalog-search="' + entry.hub + '"]');
      if (input) input.value = "";
    }
    const routeSearch = document.getElementById("q");
    if (routeSearch) routeSearch.value = "";
    paintTracks();
    paintFlags();
    if (entry.hub === "route") renderRoute();
    else if (entry.hub === "items") renderItems();
    else {
      const hub = GAME.hubs.find(item => item.id === entry.hub);
      if (hub) renderCatalog(hub);
    }
    showHub(entry.hub);
    if (entry.hub === "route" && entry.chapterId) fillLazyChapter(document.getElementById("chapter-" + entry.trackId + "-" + entry.chapterId));
    document.getElementById("guide-search-results").hidden = true;
    const card = cardElement(id);
    if (!card) return;
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    card.classList.add("is-target");
    setTimeout(() => card.classList.remove("is-target"), 1600);
  }

  function searchHits(query) {
    const hits = [];
    const needle = query.toLowerCase();
    for (const track of GAME.tracks) {
      for (const item of routeItems(track.id)) {
        const linked = item.trophy && trophyById(item.trophy);
        const text = [item.title, item.detail, item.deadline, item.location, item.id, item.chapterTitle, linked && linked.name].join("\n");
        if (!text.toLowerCase().includes(needle)) continue;
        hits.push({ id: item.id, label: item.title || item.id, where: track.label + " · " + item.chapterTitle });
      }
    }
    for (const hub of GAME.hubs) {
      if (hub.kind !== "catalog") continue;
      for (const item of catalogItems(hub.catalog)) {
        const text = [item.name, item.detail, item.area, item.location, item.id].join("\n");
        if (!text.toLowerCase().includes(needle)) continue;
        hits.push({ id: item.id, label: item.name || item.id, where: hub.label });
      }
    }
    for (const section of itemSections()) {
      for (const item of catalogItems(section.catalog)) {
        const text = [item.name, item.detail, item.area, item.obtain, item.location, item.id].join("\n");
        if (!text.toLowerCase().includes(needle)) continue;
        hits.push({ id: item.id, label: item.name || item.id, where: "アイテム · " + section.label });
      }
    }
    return hits;
  }

  document.addEventListener("click", event => {
    const addImage = event.target.closest("[data-lib-add]");
    if (addImage && globalThis.GuideImages) {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = "image/png,image/jpeg,image/gif,image/webp";
      input.addEventListener("change", async () => {
        const file = input.files && input.files[0];
        if (!file) return;
        await GuideImages.putFile(addImage.dataset.libAdd, file, addImage.dataset.libAdd);
        const note = addImage.closest(".lib-missing");
        const image = note && note.previousElementSibling;
        if (image) delete image.dataset.libReady;
        if (note) note.remove();
        GuideImages.hydrate(document);
      });
      input.click();
      return;
    }
    const hub = event.target.closest("#tabs [data-hub]");
    if (hub) {
      showHub(hub.dataset.hub);
      return;
    }
    const track = event.target.closest("[data-track]");
    if (track && !event.target.closest("#game-structure")) {
      rememberScroll();
      ui.trackId = track.dataset.track;
      ui.chapterId = typeof chapterFilter[ui.trackId] === "string" ? chapterFilter[ui.trackId] : "";
      paintTracks();
      renderRoute();
      restoreTabScroll();
      persistView();
      return;
    }
    const filter = event.target.closest("[data-filter]");
    if (filter) {
      ui.flag = filter.dataset.filter;
      paintFlags();
      renderRoute();
      return;
    }
    const sub = event.target.closest("[data-toggle-section]");
    if (sub) {
      const id = sub.getAttribute("data-toggle-section");
      const box = sub.closest(".subch");
      const closed = box && !box.classList.contains("closed");
      if (box) box.classList.toggle("closed", closed);
      const body = box && box.querySelector(".subch-body");
      if (body) body.hidden = !!closed;
      ui.collapsed["section:" + ui.trackId + ":" + id] = !!closed;
      sub.setAttribute("aria-expanded", closed ? "false" : "true");
      return;
    }
    const chapterAdd = event.target.closest("[data-chapter-add]");
    if (chapterAdd) {
      const trackId = ui.trackId;
      const afterId = chapterAdd.getAttribute("data-chapter-add");
      askChapterAdd().then(yes => {
        if (!yes) return;
        const current = GuideProgress.resolveChapterList(GAME.chapters[trackId] || [], ROUTE[trackId] || [], cardBook, trackId);
        const added = GuideProgress.insertChapter(current, afterId);
        storeChapterList(trackId, added.list);
        const section = document.getElementById("chapter-" + trackId + "-" + added.id);
        if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      return;
    }
    const chapterRename = event.target.closest("[data-chapter-rename]");
    if (chapterRename) return;
    const chapterUp = event.target.closest("[data-chapter-up]");
    if (chapterUp) {
      const current = GuideProgress.resolveChapterList(GAME.chapters[ui.trackId] || [], ROUTE[ui.trackId] || [], cardBook, ui.trackId);
      storeChapterList(ui.trackId, GuideProgress.moveChapter(current, chapterUp.getAttribute("data-chapter-up"), -1));
      return;
    }
    const chapterDown = event.target.closest("[data-chapter-down]");
    if (chapterDown) {
      const current = GuideProgress.resolveChapterList(GAME.chapters[ui.trackId] || [], ROUTE[ui.trackId] || [], cardBook, ui.trackId);
      storeChapterList(ui.trackId, GuideProgress.moveChapter(current, chapterDown.getAttribute("data-chapter-down"), 1));
      return;
    }
    const chapterDelete = event.target.closest("[data-chapter-delete]");
    if (chapterDelete) {
      const id = chapterDelete.getAttribute("data-chapter-delete");
      const chapter = chaptersFor(ui.trackId).find(item => item.id === id);
      const count = chapter && chapter.items ? chapter.items.length : 0;
      const message = count ? "このチャプターと、中のカードを削除します。" : "このチャプターを削除します。";
      if (!window.confirm(message)) return;
      const current = GuideProgress.resolveChapterList(GAME.chapters[ui.trackId] || [], ROUTE[ui.trackId] || [], cardBook, ui.trackId);
      const next = JSON.parse(JSON.stringify(cardBook));
      next.chapterLists = Object.assign({}, next.chapterLists, { [ui.trackId]: GuideProgress.deleteChapter(current, id) });
      (chapter && chapter.items || []).forEach(item => {
        next.deleted[item.id] = true;
        if (next.custom) delete next.custom[item.id];
        if (next.patches) delete next.patches[item.id];
        delete state.checks[item.id];
      });
      if (next.chapters) delete next.chapters[ui.trackId + ":" + id];
      save();
      if (ui.chapterId === id) ui.chapterId = "";
      setCardBook(next);
      return;
    }
    const chapter = event.target.closest("[data-toggle-chapter]");
    if (chapter) {
      const id = chapter.dataset.toggleChapter;
      const section = chapter.closest("section.ch");
      const closed = !section.classList.contains("closed");
      section.classList.toggle("closed", closed);
      ui.collapsed[chapterKey(id)] = closed;
      chapter.setAttribute("aria-expanded", closed ? "false" : "true");
      if (!closed) fillLazyChapter(section);
      paintExpandLabel();
      return;
    }
    const toggle = event.target.closest("[data-toggle-item]");
    if (toggle) {
      const id = toggle.dataset.toggleItem;
      const card = toggle.closest(".it");
      const collapsed = ui.collapsed[id] !== true;
      ui.collapsed = GuideProgress.foldCards(ui.collapsed, id, childIndex(card), collapsed);
      paintFold(card);
      paintExpandLabel();
      return;
    }
    const questToggle = event.target.closest("[data-toggle-quest]");
    if (questToggle) {
      const id = questToggle.getAttribute("data-toggle-quest");
      ui.openQuest = ui.openQuest === id ? "" : id;
      renderCatalog(GAME.hubs.find(hub => hub.id === "quests"));
      return;
    }
    const foldKids = event.target.closest("[data-fold-kids]");
    if (foldKids) {
      const id = foldKids.getAttribute("data-fold-kids");
      const items = chaptersFor(ui.trackId).flatMap(chapter => chapter.items || []);
      const kids = {};
      items.forEach(item => {
        if (!item || !item.parent) return;
        kids[item.parent] = kids[item.parent] || [];
        kids[item.parent].push(item.id);
      });
      const toggled = GuideProgress.toggleChildDetails(ui.collapsed, id, kids);
      ui.collapsed = toggled.flags;
      const card = foldKids.closest("article.it");
      if (card) {
        paintFold(card);
        card.querySelectorAll("article.it").forEach(paintFold);
      }
      paintExpandLabel();
      return;
    }
    const kidsToggle = event.target.closest("[data-toggle-kids]");
    if (kidsToggle) {
      const id = kidsToggle.getAttribute("data-toggle-kids");
      const closed = ui.collapsed["kids:" + id] !== true;
      ui.collapsed["kids:" + id] = closed;
      const card = kidsToggle.closest("article.it");
      if (card) setKidsOpen(card, !closed);
      paintExpandLabel();
      return;
    }
    const questLink = event.target.closest("[data-open-quest]");
    if (questLink) {
      ui.openQuest = questLink.getAttribute("data-open-quest");
      renderCatalog(GAME.hubs.find(hub => hub.id === "quests"));
      showHub("quests");
      const card = document.getElementById("quest-" + ui.openQuest);
      if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    const hit = event.target.closest("[data-open-hit]");
    if (hit) openHit(hit.getAttribute("data-open-hit"));
    const facet = event.target.closest("[data-facet]");
    if (facet) {
      ui.catalogFacet[facet.getAttribute("data-facet-hub")] = facet.getAttribute("data-facet") || "";
      const hub = GAME.hubs.find(item => item.id === facet.getAttribute("data-facet-hub"));
      if (hub) renderCatalog(hub);
      return;
    }
    const enemyOpen = event.target.closest("[data-open-enemy]");
    if (enemyOpen) {
      event.preventDefault();
      ui.enemyId = enemyOpen.getAttribute("data-open-enemy");
      ui.keepEnemy = true;
      showHub("enemies");
      ui.keepEnemy = false;
      return;
    }
    const itemLink = event.target.closest("[data-open-item]");
    if (itemLink) {
      openLinkedItem(itemLink.getAttribute("data-open-item"));
      return;
    }
    const weaponOpen = event.target.closest("[data-open-weapon]");
    if (weaponOpen) {
      ui.weaponId = weaponOpen.getAttribute("data-open-weapon");
      ui.itemSection = "weapons";
      renderItems();
      const view = document.getElementById("list-items");
      if (view) view.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (event.target.closest("[data-weapon-back]")) {
      ui.weaponId = "";
      renderItems();
      return;
    }
    const gotFilter = event.target.closest("[data-item-got]");
    if (gotFilter) {
      ui.itemGot = gotFilter.getAttribute("data-item-got") || "all";
      renderItems();
      return;
    }
    const acquiredToggle = event.target.closest("[data-item-acquired]");
    if (acquiredToggle) {
      toggleItemAcquired(acquiredToggle.getAttribute("data-item-acquired"));
      return;
    }
    const sectionTab = event.target.closest("[data-item-section]");
    if (sectionTab) {
      rememberScroll();
      ui.itemSection = sectionTab.getAttribute("data-item-section");
      ui.asideNote = null;
      ui.weaponId = "";
      renderItems();
      restoreTabScroll();
      persistView();
      return;
    }
    const sortHeader = event.target.closest("[data-sort]");
    if (sortHeader) {
      const key = sortHeader.getAttribute("data-sort");
      if (ui.itemSort.key === key) ui.itemSort.dir *= -1;
      else ui.itemSort = { key, dir: 1 };
      renderItems();
      return;
    }
    const zoom = event.target.closest("[data-zoom-src]");
    if (zoom && document.body.classList.contains("is-card-edit") && zoom.classList.contains("blk-zoom")) return;
    if (zoom) {
      event.preventDefault();
      openZoom(zoom.getAttribute("data-zoom-src"), "", zoom.getAttribute("data-zoom-label") || "", zoom.classList.contains("blk-zoom"));
      return;
    }
    const map = event.target.closest("[data-map]");
    if (map && map.id !== "map-pop") {
      event.preventDefault();
      event.stopPropagation();
      toggleMap(map, false);
      return;
    }
    if (mapPinned || mapDrag) return;
    if (mapPop.dataset.pin !== "1" && !event.target.closest("#map-pop") && !event.target.closest("#map-zoom")) hideMap(true);
  });

  function achievementTarget(event) {
    if (cardEditing()) return "";
    if (event.target.closest("button, a, input, textarea, select, .map-open, .kids-disclosure, .kids-fold, .kids-chevron")) return "";
    const card = event.target.closest("article.it[data-id], article.quest[data-id]");
    if (!card) return "";
    const id = card.getAttribute("data-id");
    const catalog = card.getAttribute("data-catalog") || (card.classList.contains("quest") ? "quests" : "");
    if (!GuideProgress.hasAchievementTag(catalog ? null : { flags: flagIdsOf(id) }, currentAchieveTags(), catalog || undefined)) return "";
    return id;
  }

  function flagIdsOf(id) {
    const item = routeItems(ui.trackId).find(entry => entry.id === id);
    return item ? GuideProgress.cardFlags(item) : [];
  }

  function toggleAchievement(id) {
    if (!id) return;
    state.checks = GuideProgress.applyToggle(state.checks, id, !checked(id), trophyMeta());
    save();
    paintChecks();
    if (ui.hub === "route" && (ui.flag === "todo" || ui.flag === "band")) renderRoute();
    else refreshVisibleCounts();
    const currentHub = GAME.hubs.find(hub => hub.id === ui.hub);
    if (currentHub && currentHub.kind === "catalog") renderCatalog(currentHub);
    if (ui.hub === "items") renderItems();
  }

  document.addEventListener("dblclick", event => {
    const sel = window.getSelection && window.getSelection();
    if (sel && !sel.isCollapsed && (sel.toString().includes("\n") || sel.toString().length > 48)) return;
    const id = achievementTarget(event);
    if (!id) return;
    event.preventDefault();
    toggleAchievement(id);
  });

  let achievePress = 0;
  document.addEventListener("pointerdown", event => {
    if (event.pointerType === "mouse" || cardEditing()) return;
    const id = achievementTarget(event);
    if (!id) return;
    const startX = event.clientX;
    const startY = event.clientY;
    achievePress = window.setTimeout(() => toggleAchievement(id), 550);
    const cancel = move => {
      if (Math.hypot(move.clientX - startX, move.clientY - startY) > 10) window.clearTimeout(achievePress);
    };
    const end = () => {
      window.clearTimeout(achievePress);
      document.removeEventListener("pointermove", cancel);
      document.removeEventListener("pointerup", end);
    };
    document.addEventListener("pointermove", cancel);
    document.addEventListener("pointerup", end);
  });

  document.addEventListener("change", event => {
    const box = event.target.closest("input[data-check]");
    if (!box) return;
    const id = box.getAttribute("data-check");
    state.checks = GuideProgress.applyToggle(state.checks, id, box.checked, trophyMeta());
    save();
    paintChecks();
    if (ui.hub === "route" && (ui.flag === "todo" || ui.flag === "band")) renderRoute();
    else refreshVisibleCounts();
    if (ui.hub !== "trophies") renderCatalog(GAME.hubs.find(hub => hub.id === "trophies"));
    const currentHub = GAME.hubs.find(hub => hub.id === ui.hub);
    if (currentHub && currentHub.kind === "catalog" && currentHub.id !== "trophies") renderCatalog(currentHub);
    if (ui.hub === "items") renderItems();
  });

  document.getElementById("dash").addEventListener("click", () => {
    showHub("route");
    ui.flag = "band";
    paintFlags();
    renderRoute();
  });

  const searchInput = document.getElementById("guide-search");
  const searchResults = document.getElementById("guide-search-results");

  function placeSearch() {
    const rect = searchInput.getBoundingClientRect();
    const width = Math.min(640, window.innerWidth - 24);
    const left = Math.max(12, Math.min(rect.left, window.innerWidth - width - 12));
    const below = window.innerHeight - rect.bottom;
    searchResults.style.left = left + "px";
    searchResults.style.width = width + "px";
    if (below < 200 && rect.top > below) {
      searchResults.style.top = "auto";
      searchResults.style.bottom = (window.innerHeight - rect.top + 6) + "px";
      searchResults.style.maxHeight = Math.max(120, rect.top - 18) + "px";
    } else {
      searchResults.style.bottom = "auto";
      searchResults.style.top = (rect.bottom + 6) + "px";
      searchResults.style.maxHeight = Math.max(120, below - 18) + "px";
    }
  }

  function renderSearch() {
    const query = searchInput.value.trim();
    const count = document.getElementById("guide-search-count");
    if (!query) {
      searchResults.hidden = true;
      searchResults.innerHTML = "";
      count.textContent = "";
      return;
    }
    const hits = searchHits(query).slice(0, 12);
    count.textContent = hits.length + "件";
    searchResults.hidden = false;
    placeSearch();
    searchResults.innerHTML = hits.length
      ? hits.map(hit => `<button type="button" class="search-hit" data-open-hit="${esc(hit.id)}"><b>${esc(hit.label)}</b><small>${esc(hit.where)}</small></button>`).join("")
      : '<p class="search-empty">一致する項目がありません。</p>';
  }

  bindSearch(searchInput, renderSearch);

  function bindSearch(input, apply) {
    if (!input) return;
    let composing = false;
    input.addEventListener("compositionstart", () => { composing = true; });
    input.addEventListener("compositionend", event => { composing = false; apply(event); });
    input.addEventListener("input", event => { if (!composing) apply(event); });
  }
  window.addEventListener("resize", () => { if (!searchResults.hidden) placeSearch(); });
  document.addEventListener("click", event => {
    if (event.target.closest("#guide-search, #guide-search-results, .global-search")) return;
    searchResults.hidden = true;
  });
  window.addEventListener("hashchange", () => {
    const id = location.hash.replace(/^#\//, "");
    if (id && id !== ui.hub) showHub(id);
  });

  function setTheme(value, persist) {
    const choices = themeChoices();
    const known = new Set(choices.map(theme => theme.id));
    const requested = typeof GuideZeldaTheme !== "undefined" ? GuideZeldaTheme.canonicalThemeId(value) : value;
    const theme = known.has(requested) ? requested : (choices[0] ? choices[0].id : "light");
    const root = document.documentElement;
    root.dataset.theme = theme;
    if (theme === "accent" && typeof GuideZeldaTheme !== "undefined") root.dataset.zelda = GuideZeldaTheme.resolve(typeof GAME === "undefined" ? {} : GAME);
    else delete root.dataset.zelda;
    const select = document.getElementById("theme-select");
    if (select) select.value = theme;
    const accentChrome = typeof GuideZeldaTheme !== "undefined" ? GuideZeldaTheme.chromeColor(root.dataset.zelda || "alttp") : "#f6f1e4";
    const chrome = { light: "#0b2438", dark: "#090f14", accent: accentChrome };
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", chrome[theme] || chrome.light);
    if (persist) {
      try { localStorage.setItem(storage.theme, theme); } catch (error) {}
    }
  }

  function askConfirm(message, okLabel) {
    const dialog = document.getElementById("confirm-dialog");
    const ok = document.getElementById("confirm-ok");
    const cancel = document.getElementById("confirm-cancel");
    if (!dialog || !dialog.hidden) return Promise.resolve(false);
    document.getElementById("confirm-text").textContent = message;
    ok.textContent = okLabel || "実行する";
    dialog.hidden = false;
    cancel.focus();
    return new Promise(resolve => {
      const finish = yes => {
        dialog.hidden = true;
        ok.textContent = "追加";
        ok.removeEventListener("click", onOk);
        cancel.removeEventListener("click", onCancel);
        dialog.removeEventListener("keydown", onKey);
        dialog.removeEventListener("click", onBackdrop);
        resolve(!!yes);
      };
      const onOk = () => finish(true);
      const onCancel = () => finish(false);
      const onKey = event => {
        if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          finish(false);
          return;
        }
        if (event.key === "Enter" && (document.activeElement === ok || document.activeElement === cancel)) {
          event.preventDefault();
          event.stopPropagation();
          document.activeElement.click();
          return;
        }
        if (event.key !== "Tab") return;
        const buttons = [ok, cancel];
        const index = buttons.indexOf(document.activeElement);
        event.preventDefault();
        buttons[(index + (event.shiftKey ? -1 : 1) + buttons.length) % buttons.length].focus();
      };
      const onBackdrop = event => {
        if (event.target === dialog) finish(false);
      };
      ok.addEventListener("click", onOk);
      cancel.addEventListener("click", onCancel);
      dialog.addEventListener("keydown", onKey);
      dialog.addEventListener("click", onBackdrop);
    });
  }

  function askChapterAdd() {
    return askConfirm("チャプターを追加しますが、よろしいですか？", "追加");
  }

  const howto = document.getElementById("howto");
  document.getElementById("open-howto").addEventListener("click", () => {
    howto.hidden = false;
    document.getElementById("howto-close").focus();
  });
  document.getElementById("howto-close").addEventListener("click", () => {
    howto.hidden = true;
    document.getElementById("open-howto").focus();
  });
  howto.addEventListener("click", event => { if (event.target === howto) howto.hidden = true; });
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    if (!howto.hidden) {
      howto.hidden = true;
      document.getElementById("open-howto").focus();
      return;
    }
    const cardDialog = document.getElementById("card-edit-dialog");
    const confirmDialog = document.getElementById("confirm-dialog");
    const zoom = document.getElementById("map-zoom");
    if ((cardDialog && !cardDialog.hidden) || (confirmDialog && !confirmDialog.hidden)) return;
    if (zoom && !zoom.hidden) {
      closeZoom();
      return;
    }
    if (mapPop && !mapPop.hidden) {
      event.preventDefault();
      hideMap(true);
    }
  });

  const scriptLoads = Object.create(null);

  function loadScript(src) {
    if (!src) return Promise.resolve();
    if (scriptLoads[src]) return scriptLoads[src];
    scriptLoads[src] = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error(src));
      document.body.appendChild(script);
    });
    return scriptLoads[src];
  }

  let editorsLoading = null;

  function ensureEditors() {
    if (globalThis.GuideCardEdit && globalThis.GuideText) return Promise.resolve();
    if (editorsLoading) return editorsLoading;
    const lazy = window.GGS_LAZY || {};
    editorsLoading = loadScript(lazy.edit).then(() => loadScript(lazy.cards)).catch(() => {});
    return editorsLoading;
  }

  function editorsWanted() {
    try {
      if (localStorage.getItem(storage.cardEditMode) === "1") return true;
      if (localStorage.getItem(storage.textEditMode) === "1") return true;
      const text = localStorage.getItem(storage.textEdits);
      if (text && text !== "{}" && text !== "null") return true;
      const params = new URL(location.href).searchParams;
      if (params.get("cards") === "1" || params.get("edit") === "1") return true;
    } catch (error) {}
    const toggle = document.getElementById("edit-toggle");
    return !!(toggle && toggle.checked);
  }

  function scheduleHeavy() {
    const lazy = window.GGS_LAZY || {};
    const run = () => {
      if (lazy.enemies && !globalThis.ENEMIES) {
        loadScript(lazy.enemies).then(() => {
          if (ui.hub === "enemies") renderEnemies();
          else if (ui.hub === "route") {
            const open = [...document.querySelectorAll("#route section.ch")].filter(section => section.dataset.ready === "1").map(section => section.dataset.chapter);
            const y = window.scrollY || 0;
            renderRoute();
            open.forEach(id => {
              const section = document.querySelector('#route section.ch[data-chapter="' + id + '"]');
              if (section) fillLazyChapter(section);
            });
            if (y) window.scrollTo(0, y);
          }
        }).catch(() => {});
      }
      if (editorsWanted()) ensureEditors();
    };
    if (ui.hub === "enemies") run();
    else setTimeout(run, 0);
  }

  document.getElementById("edit-toggle").addEventListener("change", () => {
    ensureEditors();
  });

  try {
  state.checks = GuideProgress.reconcileChecks(state.checks, trophyMeta());
  renderHeader();
  let savedTheme = GAME.themes[0].id;
  try { savedTheme = localStorage.getItem(storage.theme) || savedTheme; } catch (error) {}
  setTheme(savedTheme, false);
  document.getElementById("theme-select").addEventListener("change", event => setTheme(event.target.value, true));

  try { history.scrollRestoration = "manual"; } catch (error) {}
  if (savedPlace.trackId && GAME.tracks.some(track => track.id === savedPlace.trackId)) {
    ui.trackId = savedPlace.trackId;
    if (typeof chapterFilter[ui.trackId] === "string") ui.chapterId = chapterFilter[ui.trackId];
  }
  if (savedPlace.itemSection) ui.itemSection = savedPlace.itemSection;
  Object.keys(savedPlace.collapsed || {}).forEach(key => {
    if (savedPlace.collapsed[key] === true) ui.collapsed[key] = true;
  });
  const bareHash = !location.hash || location.hash === "#" || location.hash === "#/";
  if (bareHash && /^#\/[A-Za-z0-9_.:~%/-]{1,120}$/.test(savedPlace.hash || "")) {
    try { history.replaceState(null, "", savedPlace.hash); } catch (error) {}
  }
  const initial = location.hash.replace(/^#\//, "");
  const enemyHash = initial.match(/^enemies\/(.+)$/);
  if (enemyHash) {
    ui.hub = "enemies";
    ui.enemyId = decodeURIComponent(enemyHash[1]);
  } else if (GAME.hubs.some(hub => hub.id === initial)) ui.hub = initial;
  renderTabs();
  shell();
  document.getElementById("import-file").addEventListener("change", importProgress);
  document.getElementById("toast-undo").addEventListener("click", restoreProgress);
  document.getElementById("progress-toast-close").addEventListener("click", () => {
    document.getElementById("progress-toast").hidden = true;
  });
  if (ui.enemyId) ui.keepEnemy = true;
  showHub(ui.hub);
  ui.keepEnemy = false;
  scheduleHeavy();
  } catch (error) {
    if (window.ggsShowBootError) window.ggsShowBootError();
  }
  function flushPlace() {
    if (persistTimer) {
      clearTimeout(persistTimer);
      persistTimer = 0;
    }
    rememberScroll();
    persistView();
  }
  window.addEventListener("pagehide", () => {
    flushBook();
    flushPlace();
  });
  window.addEventListener("beforeunload", () => {
    flushPlace();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      flushBook();
      flushPlace();
    }
  });

  let editHistory = GuideProgress.emptyEditHistory(100);
  let historyLock = false;
  let pendingEdit = null;
  let editToastTimer = 0;

  function textSnapshot() {
    return globalThis.GuideText && GuideText.snapshot ? GuideText.snapshot() : {};
  }

  let snapshotCache = "";
  let snapshotBook = null;
  let snapshotText = "";

  function editSnapshot() {
    const text = textSnapshot();
    const textJson = JSON.stringify(text);
    if (snapshotBook === cardBook && snapshotText === textJson) return snapshotCache;
    snapshotBook = cardBook;
    snapshotText = textJson;
    snapshotCache = JSON.stringify({ book: cardBook, text: text });
    return snapshotCache;
  }

  function persistEditHistory() {
    try {
      const slim = {
        limit: editHistory.limit,
        undo: editHistory.undo.filter(entry => entry.kind !== "image").map(entry => ({ kind: entry.kind, before: entry.before, after: entry.after, label: entry.label, at: entry.at })),
        redo: editHistory.redo.filter(entry => entry.kind !== "image").map(entry => ({ kind: entry.kind, before: entry.before, after: entry.after, label: entry.label, at: entry.at }))
      };
      const text = JSON.stringify(slim);
      if (text.length < 1800000) sessionStorage.setItem(storage.editHistory, text);
    } catch (error) {}
  }

  function loadEditHistory() {
    try {
      const parsed = JSON.parse(sessionStorage.getItem(storage.editHistory) || "null");
      if (parsed && Array.isArray(parsed.undo) && Array.isArray(parsed.redo)) editHistory = { undo: parsed.undo, redo: parsed.redo, limit: parsed.limit || 100 };
    } catch (error) {}
  }

  function paintUndo() {
    const editing = cardEditing();
    const undo = document.getElementById("edit-undo");
    const redo = document.getElementById("edit-redo");
    if (undo) {
      undo.hidden = !editing;
      undo.disabled = !editHistory.undo.length;
    }
    if (redo) {
      redo.hidden = !editing;
      redo.disabled = !editHistory.redo.length;
    }
    const tags = document.getElementById("tag-manager-open");
    if (tags) tags.hidden = !editing;
  }

  function editToast(text) {
    let node = document.getElementById("edit-toast");
    if (!node) {
      node = document.createElement("div");
      node.id = "edit-toast";
      node.className = "edit-toast";
      node.setAttribute("role", "status");
      document.body.appendChild(node);
    }
    node.textContent = text;
    node.hidden = false;
    clearTimeout(editToastTimer);
    editToastTimer = setTimeout(() => { node.hidden = true; }, 2200);
  }

  function applySnapshot(raw) {
    const parsed = JSON.parse(raw);
    const book = parsed && parsed.book ? parsed.book : parsed;
    if (globalThis.GuideText && GuideText.restore) GuideText.restore(parsed && parsed.text ? parsed.text : {});
    cardBook = GuideProgress.normalizeCardBook(book);
    for (const id of Object.keys(state.checks)) {
      if (cardBook.deleted[id]) delete state.checks[id];
    }
    state.checks = GuideProgress.reconcileChecks(state.checks, trophyMeta());
    save();
    saveBook();
    renderRoute();
    renderCatalogs();
    if (ui.hub === "settings") renderSettings();
    if (ui.hub === "enemies") renderEnemies();
    if (globalThis.GuideCardEdit && GuideCardEdit.paintGithub) GuideCardEdit.paintGithub();
  }

  function recordEdit(before, after, label, extra) {
    if (historyLock || before === after && !(extra && extra.kind === "image")) return;
    const name = label || GuideProgress.describeEdit(before, after);
    editHistory = GuideProgress.pushEditHistory(editHistory, Object.assign({
      before: before,
      after: after,
      label: name,
      coalesce: name === "ボタン名" || name === "表示文"
    }, extra || {}));
    persistEditHistory();
    paintUndo();
  }

  function beginEdit(label) {
    pendingEdit = { before: editSnapshot(), label: label || "" };
  }

  async function undoEdit() {
    const step = GuideProgress.undoEditHistory(editHistory);
    if (!step.entry) return;
    editHistory = step.history;
    historyLock = true;
    if (step.entry.kind === "image" && step.entry.image && globalThis.GuideImages) {
      await GuideImages.putFile(step.entry.image.id, step.entry.image.blob, step.entry.image.name, step.entry.image.folder);
      if (ui.hub === "settings") renderSettings();
    } else if (step.entry.before) applySnapshot(step.entry.before);
    historyLock = false;
    persistEditHistory();
    paintUndo();
    editToast("元に戻しました：" + step.entry.label);
  }

  async function redoEdit() {
    const step = GuideProgress.redoEditHistory(editHistory);
    if (!step.entry) return;
    editHistory = step.history;
    historyLock = true;
    if (step.entry.kind === "image" && step.entry.image && globalThis.GuideImages) {
      await GuideImages.remove(step.entry.image.id);
      if (ui.hub === "settings") renderSettings();
    } else if (step.entry.after) applySnapshot(step.entry.after);
    historyLock = false;
    persistEditHistory();
    paintUndo();
    editToast("やり直しました：" + step.entry.label);
  }

  function setCardBook(book, label) {
    const before = pendingEdit ? pendingEdit.before : editSnapshot();
    const named = (typeof label === "string" && label) || (pendingEdit && pendingEdit.label) || "";
    pendingEdit = null;
    cardBook = GuideProgress.normalizeCardBook(book);
    for (const id of Object.keys(state.checks)) {
      if (cardBook.deleted[id]) delete state.checks[id];
    }
    state.checks = GuideProgress.reconcileChecks(state.checks, trophyMeta());
    save();
    saveBook();
    renderRoute();
    renderCatalogs();
    if (ui.hub === "settings") renderSettings();
    if (ui.hub === "enemies") renderEnemies();
    recordEdit(before, editSnapshot(), named);
  }

  function dropCard(id) {
    setCardBook(GuideProgress.removeCard(cardBook, id), "カード削除");
  }

  loadEditHistory();
  paintUndo();
  document.getElementById("edit-undo").addEventListener("click", () => undoEdit());
  document.getElementById("tag-manager-open").addEventListener("click", () => {
    ensureEditors().then(() => {
      if (globalThis.GuideCardEdit && GuideCardEdit.openTagManager) GuideCardEdit.openTagManager();
    });
  });
  document.getElementById("edit-redo").addEventListener("click", () => redoEdit());
  document.addEventListener("keydown", event => {
    if (!cardEditing()) return;
    const key = event.key.toLowerCase();
    const mod = event.metaKey || event.ctrlKey;
    if (!mod) return;
    const undo = key === "z" && !event.shiftKey;
    const redo = key === "y" || (key === "z" && event.shiftKey);
    if (!undo && !redo) return;
    const field = document.activeElement;
    const typing = field && (field.isContentEditable || (field.closest && field.closest("textarea, [contenteditable='true']")) || (field.tagName === "INPUT" && ["text", "search", "url", "password", "email", "number", ""].indexOf((field.getAttribute("type") || "text").toLowerCase()) >= 0));
    if (typing) return;
    event.preventDefault();
    if (undo) undoEdit();
    else redoEdit();
  });

  globalThis.GuideApp = {
    setCardBook,
    captureViewAnchor,
    restoreViewAnchor,
    beginEdit,
    editSnapshot,
    paintUndo,
    undoEdit,
    redoEdit,
    recordEdit,
    showHub,
    renderItems,
    openLinkedItem,
    dropCard,
    getBook: () => cardBook,
    askConfirm,
    baseItems,
    baseCatalogItems(catalogId) {
      const catalog = CATALOGS[catalogId];
      return catalog && catalog.items ? catalog.items.filter(item => item && item.id) : [];
    },
    findBaseRoute(id) {
      for (const trackId of Object.keys(ROUTE)) {
        for (const row of ROUTE[trackId] || []) {
          for (const item of row.items || []) {
            if (item && item.id === id) return { trackId, chapterId: row.chapterId, item };
          }
        }
      }
      return null;
    },
    chapterList(trackId) {
      return GuideProgress.resolveChapterList(GAME.chapters[trackId] || [], ROUTE[trackId] || [], cardBook, trackId);
    },
    renameDisplayedChapter,
    updateDisplayedSection,
    commitHeading,
    currentEnemyIds() {
      return enemyRecords().map(item => item.id);
    },
    findBaseCatalog(id) {
      for (const catalogId of Object.keys(CATALOGS)) {
        for (const item of CATALOGS[catalogId].items || []) {
          if (item && item.id === id) return { catalogId, item };
        }
      }
      return null;
    },
    currentIds(trackId, chapterId) {
      const chapter = chaptersFor(trackId).find(item => item.id === chapterId);
      return chapter ? chapter.items.map(item => item.id) : [];
    },
    currentCatalogIds(catalogId) {
      return catalogItems(catalogId).map(item => item.id);
    },
    trophyChoices() {
      return trophyItems().map(item => ({ id: item.id, name: item.name }));
    },
    itemChoices() {
      const choices = [];
      for (const section of itemSections()) {
        for (const item of catalogItems(section.catalog)) {
          choices.push({ id: item.id, name: item.name, area: item.area || "", hubId: section.catalog, hubLabel: section.label });
        }
      }
      return choices;
    },
    rebuild() {
      if (!GAME.tracks.some(track => track.id === ui.trackId)) ui.trackId = (GAME.tracks[0] && GAME.tracks[0].id) || "main";
      const visible = GAME.hubs.filter(hub => !hub.hidden || hub.kind === "settings");
      if (!visible.some(hub => hub.id === ui.hub)) ui.hub = "route";
      renderHeader();
      renderTabs();
      shell();
      showHub(ui.hub || "route");
    },
    importBundle(bundle) {
      if (!bundle) return;
      backup();
      if (bundle.state) state = bundle.state;
      if (bundle.cards) cardBook = bundle.cards;
      state.checks = GuideProgress.reconcileChecks(state.checks, trophyMeta());
      save();
      saveBook();
      renderRoute();
      renderCatalogs();
      if (ui.hub === "settings") renderSettings();
      setStatus("進行を読み込んだ。直前のチェックは戻せます。", false, true);
    }
  };

  const MAP_PANEL_KEY = storage.mapPanel;
  const mapPop = document.createElement("div");
  mapPop.id = "map-pop";
  mapPop.hidden = true;
  mapPop.setAttribute("role", "dialog");
  mapPop.setAttribute("aria-modal", "false");
  mapPop.setAttribute("aria-labelledby", "map-pop-title");
  mapPop.innerHTML = '<div class="map-pop-bar" id="map-pop-handle"><span id="map-pop-title">地図</span><span id="map-seg" hidden><button type="button" id="map-seg-prev" aria-label="前の地図">◀</button><span id="map-seg-count">1/1</span><button type="button" id="map-seg-next" aria-label="次の地図">▶</button></span><button type="button" id="map-expand">拡大</button><button type="button" id="map-replace" hidden>この地図を差し替える</button><button type="button" id="map-revert" hidden>同梱の地図に戻す</button><button type="button" id="map-pop-pin" aria-pressed="false" aria-label="地図を固定する" title="地図を固定する">📍<span class="map-pin-label">固定中</span></button><button type="button" id="map-pop-close" aria-label="閉じる">×</button></div><div id="map-seg-tabs" class="map-seg-tabs" hidden></div><div class="map-pop-body"><div class="map-pop-stage"><img alt="" decoding="async"><span id="map-zoom-pct" class="map-zoom-pct">100%</span><p class="map-missing" hidden>地図画像が未登録 <button type="button" id="map-missing-add">この地図を追加</button></p><p class="map-fallback" hidden>画像を表示できないので、ファイルを選び直してください。</p></div><p class="map-actions"><a target="_blank" rel="noopener noreferrer">地図のページを開く</a></p></div><button type="button" class="map-pop-resize" data-resize="n" aria-label="上の辺"></button><button type="button" class="map-pop-resize" data-resize="e" aria-label="右の辺"></button><button type="button" class="map-pop-resize" data-resize="s" aria-label="下の辺"></button><button type="button" class="map-pop-resize" data-resize="w" aria-label="左の辺"></button><button type="button" class="map-pop-resize" data-resize="nw" aria-label="左上"></button><button type="button" class="map-pop-resize" data-resize="ne" aria-label="右上"></button><button type="button" class="map-pop-resize" data-resize="sw" aria-label="左下"></button><button type="button" class="map-pop-resize" data-resize="se" aria-label="右下"></button><input id="map-missing-file" type="file" accept="image/png,image/jpeg,image/gif,image/webp" hidden>';
  document.body.appendChild(mapPop);
  function mapViewport() {
    return { width: window.innerWidth, height: window.innerHeight };
  }
  function readMapMemory() {
    try {
      const parsed = JSON.parse(localStorage.getItem(MAP_PANEL_KEY) || "null");
      if (parsed && typeof parsed.left === "number") return parsed;
    } catch (error) {}
    return null;
  }
  function readMapFrame(anchor) {
    const saved = readMapMemory();
    if (saved) return GuideProgress.clampMapFrame(saved, mapViewport());
    return GuideProgress.defaultMapFrame(mapViewport(), anchor);
  }
  function writeMapFrame(frame) {
    try {
      const saved = readMapMemory() || {};
      localStorage.setItem(MAP_PANEL_KEY, JSON.stringify({
        left: frame.left,
        top: frame.top,
        width: frame.width,
        height: frame.height,
        imageWidth: frame.imageWidth || saved.imageWidth
      }));
    } catch (error) {}
  }
  function mapPadX() {
    const body = mapPop.querySelector(".map-pop-body");
    const bodyStyle = body ? getComputedStyle(body) : null;
    const popStyle = getComputedStyle(mapPop);
    const pad = bodyStyle ? (parseFloat(bodyStyle.paddingLeft) || 0) + (parseFloat(bodyStyle.paddingRight) || 0) : 16;
    return pad + (parseFloat(popStyle.borderLeftWidth) || 0) + (parseFloat(popStyle.borderRightWidth) || 0);
  }
  function mapChrome() {
    const bar = mapPop.querySelector(".map-pop-bar");
    const actions = mapPop.querySelector(".map-actions");
    const body = mapPop.querySelector(".map-pop-body");
    const style = body ? getComputedStyle(body) : null;
    const popStyle = getComputedStyle(mapPop);
    const pad = style ? (parseFloat(style.paddingTop) || 0) + (parseFloat(style.paddingBottom) || 0) : 16;
    const border = (parseFloat(popStyle.borderTopWidth) || 0) + (parseFloat(popStyle.borderBottomWidth) || 0);
    const tabs = mapPop.querySelector("#map-seg-tabs");
    const tabsH = tabs && !tabs.hidden ? tabs.offsetHeight : 0;
    return (bar ? bar.offsetHeight : 40) + (actions ? actions.offsetHeight : 0) + pad + border + tabsH;
  }
  function placeMapFrame(frame) {
    const next = frame.imageWidth ? frame : GuideProgress.clampMapFrame(frame, mapViewport());
    mapPop.style.left = next.left + "px";
    mapPop.style.top = next.top + "px";
    mapPop.style.width = next.width + "px";
    mapPop.style.height = next.height + "px";
    const stage = mapPop.querySelector(".map-pop-stage");
    if (stage && mapPop.dataset.expand === "1") stage.style.height = "";
    else if (stage && next.imageWidth && next.height) stage.style.height = Math.max(1, next.height - mapChrome()) + "px";
    return next;
  }
  function rememberedImageWidth() {
    const saved = readMapMemory();
    if (saved && saved.imageWidth > 0) return saved.imageWidth;
    if (saved && saved.width > 0) return Math.max(96, saved.width - mapPadX());
    return 0;
  }
  function applyMapFit() {
    const image = mapPop.querySelector("img");
    const stage = mapPop.querySelector(".map-pop-stage");
    if (!image || !stage || !image.naturalWidth || !image.naturalHeight) return;
    const sw = stage.clientWidth || 1;
    const sh = stage.clientHeight || 1;
    if (image.naturalWidth / image.naturalHeight >= sw / sh) {
      image.style.width = "100%";
      image.style.height = "auto";
      image.style.maxWidth = "100%";
      image.style.maxHeight = "none";
    } else {
      image.style.width = "auto";
      image.style.height = "100%";
      image.style.maxWidth = "100%";
      image.style.maxHeight = "100%";
    }
  }
  function refitMapToImage() {
    const image = mapPop.querySelector("img");
    if (!image || !image.naturalWidth || !image.naturalHeight || mapPop.hidden) return;
    applyMapFit();
  }
  mapPop.querySelector("img").addEventListener("load", () => refitMapToImage());
  mapPop.querySelector("img").addEventListener("error", () => {
    const image = mapPop.querySelector("img");
    const failed = image.currentSrc || image.src;
    if (image.naturalWidth > 0) return;
    if (!GuideProgress.hideMapAfterError(!!mapDrag, failed, image.dataset.shown || failed)) return;
    image.hidden = true;
    mapPop.querySelector(".map-fallback").hidden = false;
  });

  let mapPinned = false;
  let mapEngaged = false;
  let mapSource = null;

  let mapExpandRestore = null;
  let mapShowToken = 0;

  function paintMapPin() {
    const button = mapPop.querySelector("#map-pop-pin");
    const on = !!mapPinned;
    mapPop.dataset.pin = on ? "1" : "0";
    if (button) {
      button.setAttribute("aria-pressed", on ? "true" : "false");
      button.setAttribute("aria-label", on ? "固定を外す" : "地図を固定する");
      button.title = on ? "固定を外す" : "地図を固定する";
    }
    document.querySelectorAll(".map-open.is-map-source").forEach(node => node.classList.remove("is-map-source"));
    if (!mapPop.hidden && mapSource && mapSource.classList) mapSource.classList.add("is-map-source");
  }

  function hideMap(force) {
    if (!force && mapPinned) return;
    mapPop.hidden = true;
    mapPinned = false;
    mapEngaged = false;
    mapSource = null;
    mapPop.dataset.pin = "0";
    mapPop.dataset.expand = "0";
    mapExpandRestore = null;
    const expand = mapPop.querySelector("#map-expand");
    if (expand) expand.textContent = "拡大";
    paintMapPin();
  }

  function anchorBox(button) {
    const rect = button.getBoundingClientRect();
    return { left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom };
  }

  function placeMapClearOf(button) {
    if (!button) return;
    const anchor = anchorBox(button);
    let frame;
    if (!mapPop.hidden && mapPop.offsetWidth > 40 && mapPop.style.left) {
      const rect = mapPop.getBoundingClientRect();
      frame = { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
    } else {
      frame = readMapFrame(anchor);
    }
    placeMapFrame(GuideProgress.avoidMapFrame(frame, mapViewport(), anchor));
    mapSource = button;
    paintMapPin();
  }

  function mapOverrideButtons(libraryKey, showingLibrary, hasFallback) {
    const replace = mapPop.querySelector("#map-replace");
    const revert = mapPop.querySelector("#map-revert");
    if (replace) {
      replace.hidden = !libraryKey;
      replace.dataset.key = libraryKey || "";
    }
    if (revert) {
      revert.hidden = !(libraryKey && showingLibrary && hasFallback);
      revert.dataset.key = libraryKey || "";
    }
  }

  async function showPinnedMap(image, src, libraryKey) {
    const key = libraryKey || mapPop.dataset.lib || "";
    const file = src || mapPop.dataset.src || "";
    image.dataset.shown = key || file || "";
    const missing = mapPop.querySelector(".map-missing");
    if (missing) missing.hidden = true;
    if (key && globalThis.GuideImages) {
      const url = await GuideImages.objectUrl(key);
      if (url) {
        image.hidden = false;
        image.src = url;
        image.dataset.shown = url;
        mapOverrideButtons(key, true, !!file);
        if (image.complete) refitMapToImage();
        return;
      }
    }
    if (file && !GuideProgress.isLibraryKey(file)) {
      image.hidden = false;
      image.src = file;
      image.dataset.shown = file;
      mapOverrideButtons(key, false, false);
      if (missing) missing.dataset.key = key;
      if (image.complete) refitMapToImage();
      return;
    }
    image.removeAttribute("src");
    image.hidden = true;
    mapOverrideButtons(key, false, false);
    if (missing) {
      missing.hidden = false;
      missing.dataset.key = key;
    }
  }

  function paintMapSegments() {
    const ids = (mapPop.dataset.set || "").split(",").filter(Boolean);
    const at = Number(mapPop.dataset.seg) || 0;
    const bar = mapPop.querySelector("#map-seg");
    const tabs = mapPop.querySelector("#map-seg-tabs");
    const count = mapPop.querySelector("#map-seg-count");
    const many = ids.length > 1;
    if (bar) bar.hidden = !many;
    if (tabs) tabs.hidden = !many;
    if (count) count.textContent = (Math.min(at, Math.max(ids.length - 1, 0)) + 1) + "/" + Math.max(ids.length, 1);
    if (!tabs) return;
    const presets = (GAME && GAME.maps) || [];
    tabs.innerHTML = ids.map((mapId, index) => {
      const label = GuideProgress.mapTabLabel(mapId, presets);
      return `<button type="button" data-seg-index="${index}" class="${index === at ? "on" : ""}">${esc(label)}</button>`;
    }).join("");
  }

  async function showMapSegment(index) {
    const ids = (mapPop.dataset.set || "").split(",").filter(Boolean);
    if (!ids.length) return;
    const at = Math.min(ids.length - 1, Math.max(0, index));
    mapPop.dataset.seg = String(at);
    const mapId = ids[at];
    const choice = GuideProgress.mapChoice(mapId, globalThis.MAP_FILES || [], (GAME && GAME.maps) || []);
    const token = ++mapShowToken;
    mapPop.dataset.src = choice.fallback || "";
    mapPop.dataset.lib = choice.libraryKey || "";
    paintMapSegments();
    const title = mapPop.querySelector("#map-pop-title");
    if (title) title.textContent = choice.label || "地図";
    const image = mapPop.querySelector("img");
    image.alt = (choice.label || "地図") + "の地図";
    mapPop.querySelector(".map-fallback").hidden = true;
    resetMapView();
    await showPinnedMap(image, choice.fallback, choice.libraryKey);
    if (token !== mapShowToken) return;
  }

  function toggleMapExpand() {
    const button = mapPop.querySelector("#map-expand");
    if (mapPop.dataset.expand === "1" && mapExpandRestore) {
      mapPop.dataset.expand = "0";
      placeMapFrame(mapExpandRestore);
      writeMapFrame(mapExpandRestore);
      mapExpandRestore = null;
      if (button) button.textContent = "拡大";
    } else {
      const rect = mapPop.getBoundingClientRect();
      mapExpandRestore = { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
      const view = mapViewport();
      mapPop.dataset.expand = "1";
      placeMapFrame(GuideProgress.clampMapFrame({ left: 8, top: 8, width: Math.max(160, view.width - 16), height: Math.max(120, view.height - 16) }, view));
      if (button) button.textContent = "戻す";
    }
    applyMapFit();
  }

  function toggleMap(button, fromHover) {
    if (fromHover && (mapPinned || mapEngaged)) return;
    const id = button.getAttribute("data-map") || button.getAttribute("data-map-src") || "";
    const previousMap = mapPop.dataset.map || "";
    if (!fromHover && !mapPop.hidden && mapPop.dataset.map === id) {
      mapEngaged = true;
      mapSource = button;
      placeMapClearOf(button);
      return;
    }
    const label = button.getAttribute("data-map-label") || "地図";
    const image = mapPop.querySelector("img");
    const link = mapPop.querySelector("a");
    const src = button.getAttribute("data-map-src") || "";
    const href = button.getAttribute("data-map-href") || "";
    const lib = button.getAttribute("data-map-lib") || "";
    const mapId = button.getAttribute("data-map-id") || "";
    let set = (button.getAttribute("data-map-set") || "").split(",").filter(Boolean);
    if (!set.length && mapId) set = GuideProgress.mapSegments(mapId, (GAME && GAME.maps) || []);
    if (previousMap !== id) resetMapView();
    if (fromHover) {
      mapEngaged = false;
      mapPinned = false;
    } else {
      mapEngaged = true;
    }
    mapSource = button;
    mapPop.dataset.map = id;
    mapPop.dataset.src = src;
    mapPop.dataset.href = href;
    mapPop.dataset.lib = lib;
    mapPop.dataset.set = set.join(",");
    mapPop.dataset.seg = String(Math.max(0, set.indexOf(mapId)));
    paintMapPin();
    image.hidden = false;
    mapPop.querySelector(".map-fallback").hidden = true;
    const missing = mapPop.querySelector(".map-missing");
    if (missing) missing.hidden = true;
    image.alt = label + "の地図";
    if (set.length) showMapSegment(Number(mapPop.dataset.seg) || 0);
    else showPinnedMap(image, src, lib);
    if (href) {
      link.hidden = false;
      link.href = href;
      link.textContent = label + "の地図ページを開く";
    } else {
      link.hidden = true;
      link.removeAttribute("href");
    }
    const title = mapPop.querySelector("#map-pop-title");
    if (title) title.textContent = label;
    const wasHidden = mapPop.hidden;
    mapPop.hidden = false;
    if (mapPop.dataset.expand !== "1") {
      const anchor = anchorBox(button);
      const base = wasHidden || !mapPop.style.left ? readMapFrame(anchor) : {
        left: mapPop.getBoundingClientRect().left,
        top: mapPop.getBoundingClientRect().top,
        width: mapPop.offsetWidth,
        height: mapPop.offsetHeight
      };
      placeMapFrame(GuideProgress.avoidMapFrame(base, mapViewport(), anchor));
    }
    mapSource = button;
    paintMapPin();
    refitMapToImage();
  }

  const mapZoom = document.createElement("div");
  mapZoom.id = "map-zoom";
  mapZoom.hidden = true;
  mapZoom.innerHTML = '<div class="map-zoom-bar"><span id="map-zoom-label"></span><button type="button" id="map-zoom-close">閉じる</button></div><div id="map-zoom-stage"><img alt=""></div><p><a id="map-zoom-link" target="_blank" rel="noopener noreferrer">地図のページを開く</a></p>';
  document.body.appendChild(mapZoom);
  const zoomState = { scale: 1, x: 0, y: 0, pointers: new Map(), start: null };
  const zoomImg = mapZoom.querySelector("#map-zoom-stage img");
  function applyZoom() {
    zoomImg.style.transform = "translate(" + zoomState.x + "px," + zoomState.y + "px) scale(" + zoomState.scale + ")";
  }
  async function openZoom(src, href, label, fromBlock) {
    zoomState.scale = 1;
    zoomState.x = 0;
    zoomState.y = 0;
    zoomState.pointers.clear();
    const lib = fromBlock ? "" : (mapPop.dataset.lib || "");
    let shown = "";
    if (lib && globalThis.GuideImages) shown = await GuideImages.objectUrl(lib) || "";
    if (!shown) {
      const key = globalThis.GuideImages ? GuideImages.resolve(src) : src;
      if (key && GuideProgress.isLibraryKey(key) && globalThis.GuideImages) shown = await GuideImages.objectUrl(key) || "";
      else shown = src || "";
    }
    if (shown) zoomImg.src = shown;
    zoomImg.alt = (label || "地図") + "の拡大";
    mapZoom.querySelector("#map-zoom-label").textContent = label || "地図";
    const link = mapZoom.querySelector("#map-zoom-link");
    if (href && /^https?:\/\//i.test(href)) {
      link.hidden = false;
      link.href = href;
    } else {
      link.hidden = true;
      link.removeAttribute("href");
    }
    mapZoom.hidden = false;
    applyZoom();
  }
  function closeZoom() {
    mapZoom.hidden = true;
    zoomState.pointers.clear();
  }
  mapZoom.querySelector("#map-zoom-close").addEventListener("click", closeZoom);
  function mapFileKey() {
    return mapPop.dataset.lib || (mapPop.querySelector(".map-missing") && mapPop.querySelector(".map-missing").dataset.key) || "";
  }
  mapPop.querySelector("#map-missing-add").addEventListener("click", () => mapPop.querySelector("#map-missing-file").click());
  mapPop.querySelector("#map-expand").addEventListener("click", event => {
    event.stopPropagation();
    toggleMapExpand();
  });
  mapPop.querySelector("#map-seg-prev").addEventListener("click", event => {
    event.stopPropagation();
    const ids = (mapPop.dataset.set || "").split(",").filter(Boolean);
    if (ids.length < 2) return;
    const at = Number(mapPop.dataset.seg) || 0;
    showMapSegment((at - 1 + ids.length) % ids.length);
  });
  mapPop.querySelector("#map-seg-next").addEventListener("click", event => {
    event.stopPropagation();
    const ids = (mapPop.dataset.set || "").split(",").filter(Boolean);
    if (ids.length < 2) return;
    const at = Number(mapPop.dataset.seg) || 0;
    showMapSegment((at + 1) % ids.length);
  });
  mapPop.querySelector("#map-seg-tabs").addEventListener("click", event => {
    const tab = event.target.closest("[data-seg-index]");
    if (!tab) return;
    event.stopPropagation();
    showMapSegment(Number(tab.getAttribute("data-seg-index")) || 0);
  });
  mapPop.querySelector("#map-replace").addEventListener("click", () => mapPop.querySelector("#map-missing-file").click());
  mapPop.querySelector("#map-revert").addEventListener("click", async () => {
    const key = mapFileKey();
    if (!key || !globalThis.GuideImages) return;
    await GuideImages.remove(key);
    const image = mapPop.querySelector("img");
    showPinnedMap(image, mapPop.dataset.src, key);
  });
  mapPop.querySelector("#map-missing-file").addEventListener("change", async event => {
    const file = event.target.files && event.target.files[0];
    const key = mapFileKey();
    event.target.value = "";
    if (!file || !key || !globalThis.GuideImages) return;
    await GuideImages.putFile(key, file, key);
    const image = mapPop.querySelector("img");
    image.hidden = false;
    showPinnedMap(image, mapPop.dataset.src, key);
  });
  document.addEventListener("ggs-library-put", event => {
    const key = event.detail && event.detail.key;
    if (!key || mapPop.hidden) return;
    const current = mapPop.dataset.lib || "";
    const resolved = globalThis.GuideImages && GuideImages.resolve ? GuideImages.resolve(current) : current;
    if (current !== key && resolved !== key) return;
    const image = mapPop.querySelector("img");
    if (image) showPinnedMap(image, mapPop.dataset.src, current || key);
  });
  const mapImage = mapPop.querySelector("img");
  const mapView = { scale: 1, x: 0, y: 0, drag: null, pointers: new Map() };
  function resetMapView() {
    mapView.scale = 1;
    mapView.x = 0;
    mapView.y = 0;
    mapView.drag = null;
    applyMapView();
  }
  function clampMapView() {
    const stage = mapPop.querySelector(".map-pop-stage");
    if (!stage) return;
    if (mapView.scale <= 1.001) {
      mapView.scale = 1;
      mapView.x = 0;
      mapView.y = 0;
      return;
    }
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    mapView.x = Math.min(0, Math.max(width * (1 - mapView.scale), mapView.x));
    mapView.y = Math.min(0, Math.max(height * (1 - mapView.scale), mapView.y));
  }
  function applyMapView() {
    const pct = mapPop.querySelector("#map-zoom-pct");
    mapImage.style.transform = "translate(" + mapView.x + "px," + mapView.y + "px) scale(" + mapView.scale + ")";
    mapImage.classList.toggle("is-pan", mapView.scale > 1.001);
    if (pct) pct.textContent = Math.round(mapView.scale * 100) + "%";
  }
  function zoomMapAt(clientX, clientY, nextScale) {
    const stage = mapPop.querySelector(".map-pop-stage");
    const rect = stage.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    const next = Math.min(6, Math.max(1, nextScale));
    const ratio = next / (mapView.scale || 1);
    mapView.x = px - (px - mapView.x) * ratio;
    mapView.y = py - (py - mapView.y) * ratio;
    mapView.scale = next;
    clampMapView();
    applyMapView();
  }
  mapPop.addEventListener("wheel", event => {
    if (mapPop.hidden) return;
    event.preventDefault();
    const factor = event.deltaY < 0 ? 1.12 : 1 / 1.12;
    zoomMapAt(event.clientX, event.clientY, mapView.scale * factor);
  }, { passive: false });
  mapImage.addEventListener("dblclick", event => {
    event.preventDefault();
    event.stopPropagation();
    openZoom(mapPop.dataset.src, mapPop.dataset.href, mapImage.alt.replace(/の地図$/, ""));
  });
  mapImage.addEventListener("pointerdown", event => {
    if (mapView.scale <= 1.001 || event.button !== 0) return;
    event.stopPropagation();
    event.preventDefault();
    try { mapImage.setPointerCapture(event.pointerId); } catch (error) {}
    mapView.drag = { id: event.pointerId, x: event.clientX - mapView.x, y: event.clientY - mapView.y, moved: false, sx: event.clientX, sy: event.clientY };
  });
  mapImage.addEventListener("pointermove", event => {
    if (!mapView.drag || mapView.drag.id !== event.pointerId) return;
    if (Math.hypot(event.clientX - mapView.drag.sx, event.clientY - mapView.drag.sy) > 4) mapView.drag.moved = true;
    mapView.x = event.clientX - mapView.drag.x;
    mapView.y = event.clientY - mapView.drag.y;
    clampMapView();
    applyMapView();
  });
  function endMapImagePan(event) {
    if (!mapView.drag || mapView.drag.id !== event.pointerId) return;
    if (mapView.drag.moved) {
      mapIgnoreClick = true;
      setTimeout(() => { mapIgnoreClick = false; }, 0);
    }
    mapView.drag = null;
  }
  mapImage.addEventListener("pointerup", endMapImagePan);
  mapImage.addEventListener("pointercancel", endMapImagePan);
  const mapStage = mapPop.querySelector(".map-pop-stage");
  mapStage.addEventListener("pointerdown", event => {
    if (event.target.closest("button")) return;
    mapView.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (mapView.pointers.size === 2) {
      const pts = [...mapView.pointers.values()];
      mapView.pinch = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
      mapView.pinchScale = mapView.scale;
    }
  });
  mapStage.addEventListener("pointermove", event => {
    if (!mapView.pointers.has(event.pointerId) || mapView.pointers.size < 2) return;
    mapView.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const pts = [...mapView.pointers.values()];
    const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
    const midX = (pts[0].x + pts[1].x) / 2;
    const midY = (pts[0].y + pts[1].y) / 2;
    zoomMapAt(midX, midY, mapView.pinchScale * (dist / mapView.pinch));
  });
  function endMapPinch(event) {
    mapView.pointers.delete(event.pointerId);
  }
  mapStage.addEventListener("pointerup", endMapPinch);
  mapStage.addEventListener("pointercancel", endMapPinch);
  mapPop.querySelector("#map-pop-pin").addEventListener("click", event => {
    event.stopPropagation();
    mapPinned = !mapPinned;
    if (mapPinned) mapEngaged = true;
    paintMapPin();
  });
  mapPop.querySelector("#map-pop-close").addEventListener("click", event => {
    event.stopPropagation();
    hideMap(true);
  });
  const mapHandle = mapPop.querySelector("#map-pop-handle");
  let mapDrag = null;
  let mapIgnoreClick = false;
  document.addEventListener("click", event => {
    if (!mapIgnoreClick) return;
    mapIgnoreClick = false;
    event.preventDefault();
    event.stopPropagation();
  }, true);
  mapHandle.addEventListener("pointerdown", event => {
    if (event.target.closest("button, a")) return;
    try { mapHandle.setPointerCapture(event.pointerId); } catch (error) {}
    const rect = mapPop.getBoundingClientRect();
    mapDrag = { id: event.pointerId, kind: "move", dx: event.clientX - rect.left, dy: event.clientY - rect.top, originX: event.clientX, originY: event.clientY, moved: false };
  });
  mapPop.querySelectorAll("[data-resize]").forEach(handle => {
    handle.addEventListener("pointerdown", event => {
      if (!mapPinned) return;
      event.stopPropagation();
      event.preventDefault();
      try { handle.setPointerCapture(event.pointerId); } catch (error) {}
      const rect = mapPop.getBoundingClientRect();
      const image = mapPop.querySelector("img");
      const ratio = image && image.naturalWidth && image.naturalHeight ? image.naturalWidth / image.naturalHeight : 1;
      mapDrag = {
        id: event.pointerId,
        kind: "resize",
        edge: handle.getAttribute("data-resize"),
        left: rect.left,
        top: rect.top,
        right: rect.right,
        bottom: rect.bottom,
        x: event.clientX,
        y: event.clientY,
        imageWidth: Math.max(96, rect.width - mapPadX()),
        ratio: ratio,
        chrome: mapChrome(),
        originX: event.clientX,
        originY: event.clientY,
        moved: false
      };
    });
  });
  function resizedImageWidth(drag, event) {
    const edge = drag.edge || "se";
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    const signedDx = edge.indexOf("w") >= 0 ? -dx : dx;
    const signedDy = edge.indexOf("n") >= 0 ? -dy : dy;
    const widthDrag = edge.indexOf("e") >= 0 || edge.indexOf("w") >= 0;
    const heightDrag = edge.indexOf("n") >= 0 || edge.indexOf("s") >= 0;
    if (widthDrag && heightDrag) {
      if (Math.abs(signedDx) >= Math.abs(signedDy)) return drag.imageWidth + signedDx;
      return (drag.imageWidth / drag.ratio + signedDy) * drag.ratio;
    }
    if (widthDrag) return drag.imageWidth + signedDx;
    return (drag.imageWidth / drag.ratio + signedDy) * drag.ratio;
  }
  function moveMapPanel(event) {
    if (!mapDrag || mapDrag.id !== event.pointerId) return;
    if (Math.hypot(event.clientX - mapDrag.originX, event.clientY - mapDrag.originY) > 4) mapDrag.moved = true;
    if (mapDrag.kind === "resize") {
      const edge = mapDrag.edge || "se";
      const fitted = GuideProgress.fitMapPanel({
        left: edge.indexOf("w") >= 0 ? undefined : mapDrag.left,
        top: edge.indexOf("n") >= 0 ? undefined : mapDrag.top,
        anchorRight: edge.indexOf("w") >= 0 ? mapDrag.right : undefined,
        anchorBottom: edge.indexOf("n") >= 0 ? mapDrag.bottom : undefined,
        imageWidth: resizedImageWidth(mapDrag, event),
        ratio: mapDrag.ratio,
        chrome: mapDrag.chrome,
        padX: mapPadX()
      }, mapViewport());
      placeMapFrame(fitted);
      return;
    }
    const view = mapViewport();
    const width = mapPop.offsetWidth;
    const height = mapPop.offsetHeight;
    const left = Math.min(Math.max(8, event.clientX - mapDrag.dx), Math.max(8, view.width - width - 8));
    const top = Math.min(Math.max(8, event.clientY - mapDrag.dy), Math.max(8, view.height - height - 8));
    mapPop.style.left = left + "px";
    mapPop.style.top = top + "px";
  }
  function endMapPanel(event) {
    if (!mapDrag || mapDrag.id !== event.pointerId) return;
    const dragged = !!mapDrag.moved && event.type !== "pointercancel";
    mapDrag = null;
    if (dragged) {
      mapIgnoreClick = true;
      setTimeout(() => { mapIgnoreClick = false; }, 0);
    }
    const rect = mapPop.getBoundingClientRect();
    const image = mapPop.querySelector("img");
    const ratio = image && image.naturalWidth && image.naturalHeight ? image.naturalWidth / image.naturalHeight : 0;
    if (ratio) {
      const fitted = GuideProgress.fitMapPanel({
        left: rect.left,
        top: rect.top,
        imageWidth: Math.max(96, rect.width - mapPadX()),
        ratio: ratio,
        chrome: mapChrome(),
        padX: mapPadX()
      }, mapViewport());
      writeMapFrame(placeMapFrame(fitted));
      return;
    }
    writeMapFrame({ left: rect.left, top: rect.top, width: rect.width, height: rect.height, imageWidth: rememberedImageWidth() });
  }
  mapHandle.addEventListener("pointermove", moveMapPanel);
  mapHandle.addEventListener("pointerup", endMapPanel);
  mapHandle.addEventListener("pointercancel", endMapPanel);
  mapPop.querySelectorAll("[data-resize]").forEach(handle => {
    handle.addEventListener("pointermove", moveMapPanel);
    handle.addEventListener("pointerup", endMapPanel);
    handle.addEventListener("pointercancel", endMapPanel);
  });
  window.addEventListener("resize", () => {
    if (mapPop.hidden) return;
    refitMapToImage();
  });
  const stage = mapZoom.querySelector("#map-zoom-stage");
  stage.addEventListener("wheel", event => {
    event.preventDefault();
    const next = Math.min(6, Math.max(1, zoomState.scale * (event.deltaY < 0 ? 1.12 : 0.9)));
    zoomState.scale = next;
    applyZoom();
  }, { passive: false });
  stage.addEventListener("pointerdown", event => {
    try { stage.setPointerCapture(event.pointerId); } catch (error) {}
    zoomState.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (zoomState.pointers.size === 1) zoomState.start = { x: event.clientX - zoomState.x, y: event.clientY - zoomState.y, pinch: 0, scale: zoomState.scale };
    if (zoomState.pointers.size === 2) {
      const pts = [...zoomState.pointers.values()];
      zoomState.start.pinch = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
      zoomState.start.scale = zoomState.scale;
    }
  });
  stage.addEventListener("pointermove", event => {
    if (!zoomState.pointers.has(event.pointerId)) return;
    zoomState.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (zoomState.pointers.size === 1 && zoomState.start) {
      zoomState.x = event.clientX - zoomState.start.x;
      zoomState.y = event.clientY - zoomState.start.y;
      applyZoom();
    } else if (zoomState.pointers.size === 2 && zoomState.start && zoomState.start.pinch) {
      const pts = [...zoomState.pointers.values()];
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
      zoomState.scale = Math.min(6, Math.max(1, zoomState.start.scale * (dist / zoomState.start.pinch)));
      applyZoom();
    }
  });
  function endPointer(event) {
    zoomState.pointers.delete(event.pointerId);
    if (zoomState.pointers.size === 1) {
      const left = [...zoomState.pointers.values()][0];
      zoomState.start = { x: left.x - zoomState.x, y: left.y - zoomState.y, pinch: 0, scale: zoomState.scale };
    }
  }
  stage.addEventListener("pointerup", endPointer);
  stage.addEventListener("pointercancel", endPointer);

  document.addEventListener("mouseover", event => {
    const button = event.target.closest && event.target.closest("[data-map]");
    if (!button || button.id === "map-pop" || !window.matchMedia("(hover: hover)").matches || mapPinned || mapEngaged || mapDrag) return;
    toggleMap(button, true);
  });
  document.addEventListener("mouseout", event => {
    if (mapPinned || mapEngaged || mapDrag) return;
    const fromMap = event.target.closest && (event.target.closest("[data-map]") || event.target.closest("#map-pop"));
    if (!fromMap) return;
    const next = event.relatedTarget && event.relatedTarget.closest && (event.relatedTarget.closest("[data-map]") || event.relatedTarget.closest("#map-pop"));
    if (!next) hideMap();
  });

  try {
    const current = new URL(location.href);
    if (current.searchParams.has("ggs-sw")) {
      current.searchParams.delete("ggs-sw");
      history.replaceState(null, "", current.pathname + current.search + current.hash);
    }
  } catch (error) {}

  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    let reloading = false;
    const reloadOnce = () => {
      if (reloading) return;
      reloading = true;
      try {
        const next = new URL(location.href);
        next.searchParams.set("ggs-sw", (globalThis.GAME && GAME.cache) || String(Date.now()));
        location.replace(next.href);
      } catch (error) {
        location.reload();
      }
    };
    navigator.serviceWorker.addEventListener("message", event => {
      if (event.data && event.data.type === "ggs-reload") reloadOnce();
    });
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).then(registration => {
        registration.update().catch(() => {});
        const showUpdate = () => {
          const banner = document.getElementById("sw-update");
          if (banner) banner.hidden = false;
        };
        if (registration.waiting && navigator.serviceWorker.controller) showUpdate();
        registration.addEventListener("updatefound", () => {
          const worker = registration.installing;
          if (!worker) return;
          worker.addEventListener("statechange", () => {
            if (worker.state === "installed" && navigator.serviceWorker.controller) showUpdate();
          });
        });
        const button = document.getElementById("sw-update-reload");
        if (button) {
          button.addEventListener("click", () => {
            const waiting = registration.waiting;
            if (waiting) waiting.postMessage({ type: "ggs-skip-waiting" });
            else reloadOnce();
          });
        }
        document.addEventListener("visibilitychange", () => {
          if (document.visibilityState === "visible") registration.update().catch(() => {});
        });
      }).catch(() => {});
    });
  }
})();
