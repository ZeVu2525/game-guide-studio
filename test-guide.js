#!/usr/bin/env node
"use strict";

const assert = require("assert");
const progress = require("./progress.js");
const { loadGuide, validateGuide } = require("./validate-guide.js");

const guide = loadGuide();
const errors = validateGuide(guide);
assert.deepStrictEqual(errors, [], errors.join("\n"));

assert.strictEqual(guide.GAME.storage.state, "ggs-sample-state");
assert.strictEqual(guide.GAME.storage.textEdits, "ggs-sample-text");
assert.strictEqual(guide.GAME.storage.cardEdits, "ggs-sample-cards");
assert.ok(!JSON.stringify(guide.GAME.storage).includes("ff7r"));
assert.strictEqual(guide.GAME.cache, "game-guide-studio-v36");
assert.strictEqual(guide.GAME.themes.find(theme => theme.id === "accent").label, "ゼルダの伝説");
assert.ok(!guide.GAME.themes.some(theme => theme.label === "ハイコントラスト"));
const zeldaTheme = require("./theme-zelda.js");
assert.strictEqual(zeldaTheme.canonicalThemeId("ハイコントラスト"), "accent");
assert.strictEqual(zeldaTheme.canonicalThemeId("high-contrast"), "accent");
assert.strictEqual(zeldaTheme.canonicalThemeId("ゼルダの伝説ver"), "accent");
assert.strictEqual(zeldaTheme.canonicalThemeId("accent"), "accent");
assert.strictEqual(zeldaTheme.canonicalThemeId("light"), "light");
assert.strictEqual(zeldaTheme.canonicalThemeId("dark"), "dark");
assert.strictEqual(zeldaTheme.themeLabel({ id: "accent", label: "ハイコントラスト" }), "ゼルダの伝説");
assert.strictEqual(zeldaTheme.themeLabel({ id: "accent", label: "ゼルダの伝説ver" }), "ゼルダの伝説");
assert.strictEqual(zeldaTheme.themeLabel({ id: "light", label: "読みやすいライト" }), "読みやすいライト");
assert.strictEqual(zeldaTheme.resolve(guide.GAME), "nes");
assert.strictEqual(zeldaTheme.resolve({ title: "The Legend of Zelda" }), "nes");
assert.strictEqual(zeldaTheme.resolve({ title: "ゼルダの伝説" }), "nes");
assert.strictEqual(zeldaTheme.resolve({ title: "The Legend of Zelda (NES)" }), "nes");
assert.strictEqual(zeldaTheme.resolve({ id: "loz", title: "Zelda" }), "nes");
assert.strictEqual(zeldaTheme.resolve({ title: "ゼルダの伝説 ファミコン" }), "nes");
assert.strictEqual(zeldaTheme.resolve({ id: "zelda2", title: "リンクの冒険" }), "zelda2");
assert.strictEqual(zeldaTheme.resolve({ id: "zelda2-video", title: "リンクの冒険（動画ルート）" }), "zelda2");
assert.strictEqual(zeldaTheme.resolve({ title: "Zelda II: The Adventure of Link" }), "zelda2");
assert.strictEqual(zeldaTheme.resolve({ title: "The Adventure of Link" }), "zelda2");
assert.strictEqual(zeldaTheme.resolve({ title: "ゼルダII" }), "zelda2");
assert.strictEqual(zeldaTheme.resolve({ title: "夢をみる島" }), "awakening");
assert.strictEqual(zeldaTheme.resolve({ title: "ゼルダの伝説 夢をみる島" }), "awakening");
assert.strictEqual(zeldaTheme.resolve({ title: "夢を見る島 DX" }), "awakening");
assert.strictEqual(zeldaTheme.resolve({ title: "Link's Awakening" }), "awakening");
assert.strictEqual(zeldaTheme.resolve({ title: "The Legend of Zelda: Link's Awakening DX" }), "awakening");
assert.strictEqual(zeldaTheme.resolve({ title: "ゼルダの伝説 夢をみる島 (Switch)" }), "awakening");
assert.strictEqual(zeldaTheme.resolve({ title: "神々のトライフォース" }), "alttp");
assert.strictEqual(zeldaTheme.resolve({ title: "The Legend of Zelda: A Link to the Past" }), "alttp");
assert.strictEqual(zeldaTheme.resolve({ id: "alttp", title: "ALttP" }), "alttp");
assert.strictEqual(zeldaTheme.resolve({ title: "ゼルダの伝説 神々のトライフォース2" }), "alttp");
assert.strictEqual(zeldaTheme.resolve({ title: "ゼルダの伝説 時のオカリナ" }), "alttp");
assert.strictEqual(zeldaTheme.resolve({ title: "The Legend of Zelda: Breath of the Wild" }), "alttp");
assert.strictEqual(zeldaTheme.resolve({ title: "ティアーズ オブ ザ キングダム" }), "alttp");
assert.strictEqual(zeldaTheme.resolve({ id: "rpg", title: "新しいRPG" }), "alttp");
assert.strictEqual(zeldaTheme.resolve({ title: "ファイナルファンタジー" }), "alttp");
assert.strictEqual(zeldaTheme.resolve({ title: "新しいRPG", zeldaTheme: "awakening" }), "awakening");
assert.strictEqual(zeldaTheme.resolve({ title: "初代ゼルダの伝説", zeldaTheme: "alttp" }), "alttp");
assert.strictEqual(zeldaTheme.resolve({ title: "初代ゼルダの伝説", zeldaTheme: "nope" }), "nes");
assert.strictEqual(zeldaTheme.resolve({ title: "Link's Awakening", theme: "nes" }), "nes");
assert.strictEqual(zeldaTheme.resolve({ title: "ムジュラの仮面", themeVariant: "zelda2" }), "zelda2");
assert.strictEqual(zeldaTheme.assetDir("nes"), "theme/zelda-nes");
assert.strictEqual(zeldaTheme.assetDir("zelda2"), "theme/zelda-2");
assert.strictEqual(zeldaTheme.assetDir("awakening"), "theme/zelda-awakening");
assert.strictEqual(zeldaTheme.assetDir("alttp"), "theme/zelda");
assert.strictEqual(zeldaTheme.assetDir("missing"), "theme/zelda");
const zelda2Game = guide.BUNDLED_GAMES.find(pack => pack.game && pack.game.id === "zelda2").game;
const zelda2Video = guide.BUNDLED_GAMES.find(pack => pack.game && pack.game.id === "zelda2-video").game;
assert.strictEqual(zeldaTheme.resolve(zelda2Game), "zelda2");
assert.strictEqual(zeldaTheme.resolve(zelda2Video), "zelda2");
assert.strictEqual(zelda2Game.themes.find(theme => theme.id === "accent").label, "ゼルダの伝説");
const lightBox = progress.blockHtml([{ type: "container", bg: "#e5f4ff", border: "#1677a8", pad: 12, children: [{ type: "text", html: "TIPS" }] }]);
assert.ok(lightBox.includes("is-light-box"));
assert.ok(!progress.blockHtml([{ type: "container", bg: "#102058", border: "#081028", children: [{ type: "text", html: "x" }] }]).includes("is-light-box"));
assert.strictEqual(progress.APP, "game-guide-studio");

const fresh = progress.emptyState();
assert.strictEqual(fresh.version, 1);
assert.deepStrictEqual(fresh.checks, {});

const kept = progress.normalizeState({
  version: 9,
  checks: { "ch01-01": true, "ch01-02": false, bad: 1, "": true },
  updatedAt: "2026-11-21T00:00:00.000Z",
  route: { "c1-01": true }
});
assert.deepStrictEqual(kept.checks, { "ch01-01": true });
assert.strictEqual(kept.version, 1);
assert.strictEqual(kept.updatedAt, "2026-11-21T00:00:00.000Z");

assert.strictEqual(progress.acceptImport({ app: "xcde-guide", state: { checks: { "ch01-01": true } } }), null);
assert.strictEqual(progress.acceptImport({ app: "ff7r-guide", state: { route: { "ch01-01": true } } }), null);
assert.strictEqual(progress.acceptImport({ app: "other-guide", state: { checks: { a: true } } }), null);
const imported = progress.acceptImport({
  app: "ff7r-guide",
  state: { checks: { "ch01-01": true, "hard-ch01-01": true, "quest-ex-01": false } }
});
assert.deepStrictEqual(imported.checks, { "ch01-01": true, "hard-ch01-01": true });

const band = guide.GAME.flags.filter(flag => flag.band).map(flag => flag.id);
const mainItems = [
  { id: "story-1", flag: "story", flags: ["story"] },
  { id: "band-card", flag: "deadline", flags: ["deadline"] },
  { id: "late-band", flag: "story", flags: ["story", "deadline"] },
  { id: "item-1", flag: "item", flags: ["item"] },
  { id: "battle-1", flag: "battle", flags: ["battle"] },
  { id: "trophy-1", flag: "trophy", flags: ["trophy"], trophy: "ach-depart" }
];
const bandItem = mainItems.find(item => band.includes(item.flag));
assert.ok(bandItem, "期限が1件以上ある");
const before = progress.summarize(mainItems, {}, band);
const after = progress.summarize(mainItems, { [bandItem.id]: true }, band);
assert.ok(before.total >= 4);
assert.strictEqual(after.done, 1);
assert.strictEqual(after.openBand, before.openBand - 1);
assert.ok(before.openBand > 0);
const lateBandCard = mainItems.find(item => item.id === "late-band");
assert.ok(lateBandCard);
assert.deepStrictEqual(Array.from(lateBandCard.flags), ["story", "deadline"]);
assert.ok(lateBandCard.flags[0] !== "deadline");
assert.strictEqual(progress.routeBandSummary([lateBandCard], {}, band).openBand, 1);
assert.strictEqual(progress.routeBandSummary([{ id: lateBandCard.id, flag: lateBandCard.flag }], {}, band).openBand, 0);
assert.strictEqual(progress.summarize([
  { id: "only-first", flag: "story" },
  { id: "later", flag: "story", flags: ["story", "deadline"] }
], {}, ["deadline"]).openBand, 1);
const itemsHubTarget = progress.linkedItemTarget({ id: "item-key", hubId: "items", catalogId: "keyItems", name: "北門の鍵" });
assert.deepStrictEqual(itemsHubTarget, { kind: "items", hub: "items", section: "keyItems", id: "item-key" });
const catalogHubTarget = progress.linkedItemTarget({ id: "q1-wood-sword", hubId: "q1-items", catalogId: "q1Items", name: "木の剣（ソード）" });
assert.deepStrictEqual(catalogHubTarget, { kind: "catalog", hub: "q1-items", id: "q1-wood-sword" });
assert.notStrictEqual(catalogHubTarget.kind, "items");

for (const id of ["trophy", "item", "battle"]) {
  const flag = guide.GAME.flags.find(item => item.id === id);
  assert.ok(flag && flag.chip, id);
  assert.ok(mainItems.some(item => item.flag === id || (item.flags || []).includes(id)), id);
}
assert.ok(!guide.GAME.flags.some(flag => flag.id === "tips" || flag.id === "missable"));
assert.ok(!mainItems.some(item => item.flag === "tips" || item.flag === "missable"));
assert.ok(mainItems.some(item => (item.flags || []).includes("trophy") && item.trophy === "ach-depart"));
assert.ok(guide.BUNDLED_GAMES[0].catalogs.trophies.items.some(item => item.auto === "rest"));
assert.ok(guide.ROUTE.first[0].items.some(item => JSON.stringify(item.blocks || []).includes("TIPS")));

const meta = {
  cardToTrophy: { "card-a": "trophy-one", "card-b": "trophy-one" },
  trophyToCards: { "trophy-one": ["card-a", "card-b"] },
  trophyIds: ["trophy-all", "trophy-one", "trophy-two"],
  platinumId: "trophy-all"
};
let synced = progress.applyToggle({}, "card-a", true, meta);
assert.strictEqual(synced["card-a"], true);
assert.strictEqual(synced["trophy-one"], true);
synced = progress.applyToggle(synced, "card-b", true, meta);
synced = progress.applyToggle(synced, "card-a", false, meta);
assert.strictEqual(synced["trophy-one"], true);
assert.strictEqual(synced["card-b"], true);
synced = progress.applyToggle(synced, "card-b", false, meta);
assert.strictEqual(synced["trophy-one"], undefined);
synced = progress.applyToggle({}, "trophy-one", true, meta);
assert.strictEqual(synced["trophy-one"], true);
assert.strictEqual(synced["card-a"], undefined);
synced = progress.applyToggle(synced, "trophy-two", true, meta);
assert.strictEqual(synced["trophy-all"], true);
synced = progress.applyToggle(synced, "trophy-one", false, meta);
assert.strictEqual(synced["trophy-all"], undefined);
assert.strictEqual(synced["trophy-one"], undefined);

const linked = mainItems.find(item => item.trophy === "ach-depart");
const fromCard = progress.applyToggle({}, linked.id, true, {
  cardToTrophy: { [linked.id]: "ach-depart" },
  trophyToCards: { "ach-depart": [linked.id] },
  trophyIds: ["ach-depart", "ach-extra"],
  platinumId: "ach-all"
});
assert.strictEqual(fromCard[linked.id], true);
assert.strictEqual(fromCard["ach-depart"], true);
assert.strictEqual(fromCard["ach-all"], undefined);

const titles = guide.GAME.chapters.first.map(chapter => String(chapter.title));
assert.strictEqual(titles.join("|"), "表ゼルダ");
assert.strictEqual(guide.GAME.chapters.second.map(chapter => chapter.title).join("|"), "裏ゼルダ");
assert.strictEqual(guide.GAME.title, "初代ゼルダの伝説");
assert.strictEqual(guide.ROUTE.first[0].chapterId, "q1-ch01");
assert.strictEqual(guide.ROUTE.first[0].title, "表ゼルダ");
assert.strictEqual(guide.ROUTE.second[0].chapterId, "q2-ch01");
assert.strictEqual(guide.ROUTE.second[0].title, "裏ゼルダ");
const chapterBase = [{ id: "ch01", title: "Chapter 1" }];
const chapterRoute = { main: [{ chapterId: "ch01", items: [{ id: "card-1", flag: "story", title: "t", detail: "d" }], sections: [{ id: "s1", title: "本章", map: "", note: "" }] }] };
const chapterBook = progress.emptyCardBook();
const addedChapter = progress.insertChapter(progress.resolveChapterList(chapterBase, chapterRoute.main, chapterBook, "main"), "ch01");
chapterBook.chapterLists.main = addedChapter.list;
const chapterMerged = progress.mergeTrack(chapterRoute, chapterBase, chapterBook, "main");
assert.strictEqual(chapterMerged.length, 2);
assert.strictEqual(chapterMerged[1].chapterId, addedChapter.id);
assert.strictEqual(chapterMerged[1].title, addedChapter.title);
assert.ok(chapterMerged[1].sections.length >= 1);
const chapterSource = progress.routeModuleSource({ main: chapterMerged });
assert.ok(chapterSource.includes(addedChapter.id));
assert.ok(chapterSource.includes(addedChapter.title));
const chapterGlobal = {};
new Function("globalThis", chapterSource)(chapterGlobal);
const chapterAgain = progress.resolveChapterList(chapterBase, chapterGlobal.ROUTE.main, progress.emptyCardBook(), "main");
assert.deepStrictEqual(chapterAgain.map(chapter => chapter.id), addedChapter.list.map(chapter => chapter.id));
assert.deepStrictEqual(progress.moveChapter(addedChapter.list, addedChapter.id, -1).map(chapter => chapter.id), [addedChapter.id, "ch01"]);
assert.deepStrictEqual(progress.deleteChapter(addedChapter.list, addedChapter.id).map(chapter => chapter.id), ["ch01"]);
const zeldaBase = [{ id: "ch1", title: "Chapter 1" }, { id: "ch2", title: "Chapter 2" }];
const zeldaRoute = [{
  chapterId: "ch1",
  title: "エピソード1",
  sections: [{ id: "s1", title: "（1） はじまり", map: "", note: "木の剣を取る" }],
  items: [{ id: "card-1", flag: "story", title: "t", detail: "d" }]
}, {
  chapterId: "ch2",
  title: "エピソード2",
  sections: [{ id: "s2", title: "洞窟", map: "", note: "鍵を取る" }],
  items: []
}];
assert.strictEqual(progress.mergeTrack({ main: zeldaRoute }, zeldaBase, progress.emptyCardBook(), "main")[0].title, "エピソード1");
const keptCard = progress.normalizeCardBook({ patches: { "card-1": { title: "残すカード" } } });
let zeldaBook = progress.commitChapterTitle(keptCard, zeldaBase, zeldaRoute, "main", "ch1", "始まりの地");
zeldaBook = progress.commitSectionText(zeldaBook, zeldaRoute[0], "main", "ch1", "s1", { title: "広場の準備", note: "北門の前に揃える" });
const zeldaNow = progress.mergeTrack({ main: zeldaRoute }, zeldaBase, zeldaBook, "main");
assert.strictEqual(zeldaNow[0].title, "始まりの地");
assert.strictEqual(zeldaNow[1].title, "エピソード2");
assert.strictEqual(zeldaNow[0].sections[0].title, "広場の準備");
assert.strictEqual(zeldaNow[0].sections[0].note, "北門の前に揃える");
assert.strictEqual(zeldaNow[1].sections[0].note, "鍵を取る");
assert.strictEqual(zeldaNow[0].items[0].title, "残すカード");
const zeldaReloaded = progress.normalizeCardBook(JSON.parse(JSON.stringify(zeldaBook)));
const zeldaAgain = progress.mergeTrack({ main: zeldaRoute }, zeldaBase, zeldaReloaded, "main");
assert.strictEqual(zeldaAgain[0].title, "始まりの地");
assert.strictEqual(zeldaAgain[0].sections[0].title, "広場の準備");
assert.strictEqual(zeldaAgain[0].sections[0].note, "北門の前に揃える");
assert.strictEqual(zeldaAgain[1].title, "エピソード2");
assert.strictEqual(zeldaAgain[0].items[0].title, "残すカード");
assert.strictEqual(progress.commitChapterTitle(zeldaBook, zeldaBase, zeldaRoute, "main", "missing", "無視").chapterLists.main[0].title, "始まりの地");
const aligned = progress.alignChapterList(zeldaBook.chapterLists.main.concat([{ id: "ch-user", title: "追加した章" }]), [
  { id: "ch2", title: "Chapter 2" },
  { id: "ch1", title: "Chapter 1" },
  { id: "ch3", title: "Chapter 3" }
], "");
assert.deepStrictEqual(aligned.map(chapter => chapter.id), ["ch2", "ch1", "ch3", "ch-user"]);
assert.strictEqual(aligned.find(chapter => chapter.id === "ch1").title, "始まりの地");
assert.strictEqual(aligned.find(chapter => chapter.id === "ch2").title, "エピソード2");
assert.strictEqual(aligned.find(chapter => chapter.id === "ch3").title, "Chapter 3");
assert.strictEqual(aligned.find(chapter => chapter.id === "ch-user").title, "追加した章");
const removedChapterList = progress.alignChapterList(aligned, [
  { id: "ch1", title: "Chapter 1" },
  { id: "ch3", title: "Chapter 3" }
], "ch2");
assert.ok(!removedChapterList.some(chapter => chapter.id === "ch2"));
assert.strictEqual(removedChapterList.find(chapter => chapter.id === "ch1").title, "始まりの地");
assert.strictEqual(removedChapterList.find(chapter => chapter.id === "ch-user").title, "追加した章");
assert.strictEqual(progress.alignChapterList(null, zeldaBase, ""), null);
const keptTitle = progress.replaceMapValues({
  main: [{ chapterId: "ch1", title: "始まりの地", sections: [{ id: "s1", title: "広場の準備", note: "北門の前に揃える", map: "" }], items: [{ id: "a", map: "data:image/png;base64,aa" }] }]
}, {}, { "data:image/png;base64,aa": "maps/user-abcdef123456.png" });
assert.strictEqual(keptTitle.route.main[0].title, "始まりの地");
assert.strictEqual(keptTitle.route.main[0].sections[0].note, "北門の前に揃える");
assert.strictEqual(keptTitle.route.main[0].items[0].map, "maps/user-abcdef123456.png");
assert.ok(guide.ROUTE.first[0].items.some(item => item.id === "q1-ch00-02"));
assert.ok(guide.GAME.hubs.find(hub => hub.kind === "items").sections.some(section => section.catalog === "q1Items"));
const sword = guide.CATALOGS.q1Items.items.find(item => item.id === "q1-wood-sword");
assert.ok(sword);
assert.match(sword.name, /木の剣/);
const swordCard = guide.ROUTE.first[0].items.find(item => item.id === "q1-ch00-02");
assert.ok(swordCard.items.some(link => link.id === "q1-wood-sword" && link.qty === 1));
const childCard = guide.ROUTE.first[0].items.find(item => item.parent);
assert.strictEqual(childCard.parent, "q1-ch00-24");
assert.deepStrictEqual(progress.numberCards([
  { id: "a" },
  { id: "b", parent: "a" },
  { id: "c", parent: "a" },
  { id: "d" }
]), { a: "1", b: "1-1", c: "1-2", d: "2" });
assert.deepStrictEqual(progress.numberCards([
  { id: "a" },
  { id: "b", parent: "a" },
  { id: "c", parent: "b" },
  { id: "d" }
]), { a: "1", b: "1-1", c: "1-1-1", d: "2" });
const folded = progress.foldCards({}, "c", { p: ["c"], c: ["g"] }, true);
assert.strictEqual(folded.c, true);
assert.strictEqual(folded.g, true);
assert.strictEqual(folded["kids:c"], true);
assert.strictEqual(folded.p, undefined);
const allFolded = progress.foldAll({}, ["p", "c"], true);
assert.strictEqual(allFolded.p, true);
assert.strictEqual(allFolded.c, true);
assert.strictEqual(allFolded["kids:p"], true);
assert.strictEqual(allFolded["kids:c"], true);
const allOpened = progress.foldAll(allFolded, ["p", "c"], false);
assert.strictEqual(allOpened.p, false);
assert.strictEqual(allOpened["kids:c"], false);
const opened = progress.foldCards(folded, "p", { p: ["c"], c: ["g"] }, false);
assert.strictEqual(opened.p, false);
assert.strictEqual(opened.c, false);
assert.strictEqual(opened.g, false);
const deskMap = progress.defaultMapFrame({ width: 1200, height: 800 });
assert.strictEqual(deskMap.width, 800);
assert.strictEqual(deskMap.height, 580);
assert.ok(deskMap.left + deskMap.width <= 1192);
assert.ok(deskMap.top + deskMap.height <= 792);
const phoneMap = progress.defaultMapFrame({ width: 390, height: 700 });
assert.ok(phoneMap.width <= 260);
assert.ok(phoneMap.left + phoneMap.width <= 382);
assert.ok(phoneMap.top + phoneMap.height <= 692);
const shifted = progress.defaultMapFrame({ width: 1200, height: 800 }, { left: 900, top: 520, right: 1000, bottom: 560 });
assert.ok(!(shifted.left < 1000 && shifted.left + shifted.width > 900 && shifted.top < 560 && shifted.top + shifted.height > 520));
assert.strictEqual(progress.imageKeyFromUrl("https://finalfantasy-jun-site.com/ff7_remake/story/chapter01/01.png"), "maps/jun-ch01-01.png");
assert.strictEqual(progress.imageKeyFromUrl("https://finalfantasy-jun-site.com/ff7_remake/story/chapter03/q01.png"), "maps/jun-ch03-q01.png");
assert.strictEqual(progress.imageKeyFromUrl("https://finalfantasy-jun-site.com/ff7_remake/quest/images/15b.png"), "maps/jun-quest-15b.png");
assert.strictEqual(progress.imageKeyFromUrl("https://finalfantasy-jun-site.com/ff7_remake/field/images/chapter01.png"), "maps/jun-field-chapter01.png");
assert.strictEqual(progress.imageKeyFromUrl("https://finalfantasy-jun-site.com/ff7_remake/enemy/img/001.png"), "enemies/jun-enemy-001.png");
assert.deepStrictEqual(progress.LIBRARY_FOLDERS.map(folder => folder.label), ["MAP", "エネミー", "その他"]);
assert.strictEqual(progress.libraryKey("maps", "Jun-ch01-01.PNG"), "maps/jun-ch01-01.png");
assert.strictEqual(progress.libraryKey("maps/Chapter1", "Photo.PNG"), "maps/Chapter1/photo.png");
assert.strictEqual(progress.isLibraryKey("maps/Chapter1/photo.png"), true);
assert.deepStrictEqual(progress.libraryExportPlan([{ id: "maps/Chapter1/photo.png" }], { includeLibrary: true }).map(file => file.path), ["maps/Chapter1/photo.png"]);
assert.strictEqual(progress.libraryExportPlan([{ id: "maps/Chapter1/jun-a.png" }], { includeLibrary: true }).length, 0);
assert.strictEqual(progress.moveLibraryKey("maps/jun-ch01-01.png", "enemies"), "enemies/jun-ch01-01.png");
assert.strictEqual(progress.normalizeLibraryKey("jun-ch01-01.png"), "maps/jun-ch01-01.png");
assert.strictEqual(progress.isLibraryKey("maps/jun-ch01-01.png"), true);
assert.strictEqual(progress.isLibraryKey("jun-ch01-01.png"), true);
assert.strictEqual(progress.isLibraryKey("https://example.com/a.png"), false);
globalThis.MAP_FILES = [{ file: "maps/01.png" }];
assert.strictEqual(progress.isLibraryKey("maps/01.png"), false);
delete globalThis.MAP_FILES;
const bundledChoice = progress.mapChoice("z2-palace-1", [{ id: "z2-palace-1", file: "maps/z2-palace-1.png", label: "第1神殿" }], []);
assert.strictEqual(bundledChoice.libraryKey, "maps/z2-palace-1.png");
assert.strictEqual(bundledChoice.fallback, "maps/z2-palace-1.png");
assert.strictEqual(bundledChoice.label, "第1神殿");
const presetChoice = progress.mapChoice("q1-overworld", [], [{ id: "q1-overworld", label: "表の地上" }]);
assert.strictEqual(presetChoice.libraryKey, "maps/q1-overworld.png");
assert.strictEqual(presetChoice.fallback, "");
const fileChoice = progress.mapChoice("maps/q1-overworld.png", [], []);
assert.strictEqual(fileChoice.libraryKey, "maps/q1-overworld.png");
assert.strictEqual(fileChoice.fallback, "maps/q1-overworld.png");
const zeldaPack = require("./data/zelda2.js");
const zeldaMapIds = zeldaPack.game.maps.map(entry => entry.id);
assert.strictEqual(zeldaMapIds.length, 112);
assert.strictEqual(new Set(zeldaMapIds).size, 112);
assert.strictEqual(zeldaMapIds.filter(id => /^z2-palace-\d-[a-z]$/.test(id)).length, 38);
assert.strictEqual(zeldaMapIds.filter(id => id.startsWith("z2-town-")).length, 44);
assert.ok(zeldaMapIds.includes("z2-legend"));
assert.strictEqual(zeldaPack.mapFiles.length, 11);
assert.ok(!zeldaPack.mapFiles.some(file => /-a\.png$/.test(file.file) || file.id.startsWith("z2-town-")));
function zeldaCardMap(id) {
  let found = "";
  zeldaPack.route.main.forEach(row => (row.items || []).forEach(item => {
    if (item.id === id) found = item.map || "";
  }));
  return found;
}
function zeldaSectionMap(id) {
  let found = "";
  zeldaPack.route.main.forEach(row => (row.sections || []).forEach(section => {
    if (section.id === id) found = section.map || "";
  }));
  return found;
}
assert.strictEqual(zeldaCardMap("z2-02-enter"), "z2-palace-1-a");
assert.strictEqual(zeldaCardMap("z2-02-route"), "z2-palace-1-b");
assert.strictEqual(zeldaCardMap("z2-02-horse"), "z2-palace-1-d");
assert.strictEqual(zeldaCardMap("z2-07-route"), "z2-palace-2-b");
assert.strictEqual(zeldaCardMap("z2-08-crystal"), "z2-palace-3-e");
assert.strictEqual(zeldaCardMap("z2-11-boots"), "z2-palace-4-d");
assert.strictEqual(zeldaCardMap("z2-12-flute"), "z2-palace-5-c");
assert.strictEqual(zeldaCardMap("z2-14-cross"), "z2-palace-6-e");
assert.strictEqual(zeldaCardMap("z2-15-shadow"), "z2-palace-7-h");
assert.strictEqual(zeldaCardMap("z2-01-shield"), "z2-town-rauru-c");
assert.strictEqual(zeldaCardMap("z2-03-jump"), "z2-town-ruto-c");
assert.strictEqual(zeldaCardMap("z2-04-life"), "z2-town-saria-f");
assert.strictEqual(zeldaCardMap("z2-04-bats"), "z2-town-saria-b");
assert.strictEqual(zeldaCardMap("z2-06-fairy"), "z2-town-mido-b");
assert.strictEqual(zeldaCardMap("z2-09-sail"), "z2-town-nabooru-b");
assert.strictEqual(zeldaCardMap("z2-10-child"), "z2-town-darunia-b");
assert.strictEqual(zeldaCardMap("z2-10-up"), "z2-town-darunia-d");
assert.strictEqual(zeldaCardMap("z2-13-key"), "z2-town-kasuto-new-f");
assert.strictEqual(zeldaCardMap("z2-13-thunder"), "z2-town-kasuto-old-f");
assert.strictEqual(zeldaSectionMap("z2-10-town"), "z2-maze");
assert.strictEqual(zeldaSectionMap("z2-02-in"), "z2-palace-1");
assert.strictEqual(zeldaSectionMap("z2-01-rauru"), "z2-west");
assert.deepStrictEqual(progress.mapSegments("z2-palace-1-b", zeldaPack.game.maps), ["z2-palace-1-a", "z2-palace-1-b", "z2-palace-1-c", "z2-palace-1-d", "z2-palace-1"]);
const newKasuto = progress.mapSegments("z2-town-kasuto-new-e", zeldaPack.game.maps);
assert.strictEqual(newKasuto.length, 6);
assert.ok(newKasuto.every(id => id.startsWith("z2-town-kasuto-new-")));
assert.deepStrictEqual(progress.mapSegments("z2-west", zeldaPack.game.maps), ["z2-west", "z2-legend"]);
assert.deepStrictEqual(progress.mapSegments("z2-death", [{ id: "z2-death" }, { id: "z2-legend" }]), ["z2-death", "z2-legend"]);
const deathCaves = ["z2-dm-cave-06", "z2-dm-cave-07", "z2-dm-cave-08", "z2-dm-cave-11", "z2-dm-cave-12", "z2-dm-cave-13", "z2-dm-cave-14", "z2-dm-cave-15", "z2-dm-cave-16"];
const caveTabs = progress.mapSegments("z2-dm-cave-11", zeldaPack.game.maps);
assert.strictEqual(caveTabs[0], "z2-death");
assert.deepStrictEqual(caveTabs.filter(id => id.startsWith("z2-dm-cave-")), deathCaves);
assert.deepStrictEqual(progress.mapSegments("z2-dm-rock-g", zeldaPack.game.maps), ["z2-dm-rock-a", "z2-dm-rock-b", "z2-dm-rock-c", "z2-dm-rock-d", "z2-dm-rock-e", "z2-dm-rock-f", "z2-dm-rock-g", "z2-dm-rock-under", "z2-dm-rock"]);
assert.deepStrictEqual(progress.mapSegments("z2-dm-rock", []), ["z2-dm-rock"]);
assert.strictEqual(progress.mapTabLabel("z2-dm-cave-06", zeldaPack.game.maps), "洞窟6");
assert.strictEqual(progress.mapTabLabel("z2-dm-cave-11", zeldaPack.game.maps), "洞窟11");
assert.strictEqual(progress.mapTabLabel("z2-dm-rock", zeldaPack.game.maps), "全体");
assert.strictEqual(progress.mapTabLabel("z2-dm-rock-a", zeldaPack.game.maps), "A");
assert.strictEqual(progress.mapTabLabel("z2-dm-rock-g", zeldaPack.game.maps), "G");
assert.strictEqual(progress.mapTabLabel("z2-dm-rock-under", zeldaPack.game.maps), "器の洞窟");
assert.strictEqual(progress.mapTabLabel("z2-death", zeldaPack.game.maps), "地上");
deathCaves.concat(["z2-dm-rock-a", "z2-dm-rock-b", "z2-dm-rock-c", "z2-dm-rock-d", "z2-dm-rock-e", "z2-dm-rock-f", "z2-dm-rock-g", "z2-dm-rock-under", "z2-dm-rock"]).forEach(id => {
  const choice = progress.mapChoice(id, zeldaPack.mapFiles, zeldaPack.game.maps);
  assert.strictEqual(choice.libraryKey, "maps/" + id + ".png");
  assert.strictEqual(choice.fallback, "");
});
assert.strictEqual(zeldaCardMap("z2-05-caves"), "z2-dm-cave-06");
assert.strictEqual(zeldaCardMap("z2-05-hammer"), "z2-dm-rock");
assert.strictEqual(zeldaCardMap("z2-05-magic2"), "z2-dm-rock-under");
assert.strictEqual(zeldaCardMap("z2-05-to-mido"), "z2-dm-cave-16");
assert.strictEqual(progress.mapTabLabel("z2-palace-1", zeldaPack.game.maps), "全体");
assert.strictEqual(progress.mapTabLabel("z2-palace-7-h", zeldaPack.game.maps), "H");
assert.strictEqual(progress.mapTabLabel("z2-legend", zeldaPack.game.maps), "凡例");
assert.strictEqual(progress.mapChoice("z2-palace-1-a", zeldaPack.mapFiles, zeldaPack.game.maps).libraryKey, "maps/z2-palace-1-a.png");
assert.strictEqual(progress.mapChoice("z2-palace-1-a", zeldaPack.mapFiles, zeldaPack.game.maps).fallback, "");
assert.deepStrictEqual(progress.libraryExportPlan([
  { id: "maps/jun-ch01-01.png" },
  { id: "images/photo.png" }
], { includeLibrary: true }).map(file => file.path), ["images/photo.png"]);
assert.deepStrictEqual(progress.libraryExportPlan([
  { id: "images/photo.png" }
]).map(file => file.path), []);
assert.strictEqual(progress.replaceLibraryKey({ map: "maps/a.png", blocks: [{ src: "maps/a.png" }] }, "maps/a.png", "enemies/a.png").blocks[0].src, "enemies/a.png");
assert.strictEqual(progress.hideMapAfterError(true, "blob:map", "blob:map"), false);
assert.strictEqual(progress.hideMapAfterError(false, "blob:old", "blob:map"), false);
assert.strictEqual(progress.hideMapAfterError(false, "blob:map", "blob:map"), true);
assert.deepStrictEqual(progress.excludeLibraryExports([
  { path: "data/route.js" },
  { path: "image-library/jun-ch01-01.png" },
  { path: "ff7r-maps.zip" },
  { path: "maps/own.png" }
]).map(file => file.path), ["data/route.js", "maps/own.png"]);
const zip = require("./zip-store.js");
const packed = zip.zipStore([{ name: "maps/jun-ch01-01.png", bytes: new TextEncoder().encode("png-bytes") }]);
const unpacked = zip.unzip(packed);
assert.strictEqual(unpacked.length, 1);
assert.strictEqual(unpacked[0].name, "maps/jun-ch01-01.png");
assert.strictEqual(new TextDecoder().decode(unpacked[0].bytes), "png-bytes");
const routeSource = require("fs").readFileSync(require("path").join(__dirname, "data/route.js"), "utf8");
const catalogSource = require("fs").readFileSync(require("path").join(__dirname, "data/catalogs.js"), "utf8");
assert.ok(!/finalfantasy-jun-site\.com[^"']+\.png/.test(routeSource + catalogSource));
assert.ok(routeSource.includes("q1-ch01"));
assert.ok(routeSource.includes("TIPS"));
assert.ok(!routeSource.includes("area-01-gate"));
const fitted = progress.fitMapPanel({ left: 20, top: 30, imageWidth: 200, ratio: 2, chrome: 80, padX: 16 }, { width: 1200, height: 800 });
assert.strictEqual(fitted.width, 216);
assert.strictEqual(fitted.height, 180);
assert.strictEqual(fitted.left, 20);
assert.strictEqual(fitted.top, 30);
const fromLeft = progress.fitMapPanel({ anchorRight: 400, top: 40, imageWidth: 200, ratio: 2, chrome: 80, padX: 16 }, { width: 1200, height: 800 });
assert.strictEqual(fromLeft.left + fromLeft.width, 400);
const squeezed = progress.fitMapPanel({ left: 8, top: 8, imageWidth: 5000, ratio: 2, chrome: 80, padX: 16 }, { width: 400, height: 700 });
assert.ok(squeezed.width <= 384);
assert.ok(Math.abs((squeezed.width - 16) / (squeezed.height - 80) - 2) < 0.08);
const shoved = progress.clampMapFrame({ left: 5000, top: -40, width: 9000, height: 20 }, { width: 800, height: 600 });
assert.ok(shoved.left >= 8);
assert.ok(shoved.top >= 8);
assert.ok(shoved.left + shoved.width <= 792);
assert.ok(shoved.width < 800);
const appMap = require("fs").readFileSync(require("path").join(__dirname, "app.js"), "utf8");
assert.ok(appMap.includes("storage.mapPanel"));
assert.ok(appMap.includes("map-pop-resize"));
assert.ok(appMap.includes("GuideProgress.mapChoice"));
assert.ok(appMap.includes("この地図を差し替える"));
assert.ok(appMap.includes("同梱の地図に戻す"));
const mapCss = require("fs").readFileSync(require("path").join(__dirname, "index.html"), "utf8");
assert.ok(mapCss.includes("#map-pop img{display:block;width:auto;height:auto;max-width:100%;max-height:100%;"));
assert.ok(mapCss.includes("このチャートの新しい版があります"));
assert.ok(mapCss.includes("更新する（編集は書き出してから置き換え）"));
assert.ok(mapCss.includes("このまま使う"));
assert.ok(mapCss.includes("ブラウザのデータを消す必要はありません"));
assert.ok(require("fs").readFileSync(require("path").join(__dirname, "studio.js"), "utf8").includes("前の版に戻す"));
assert.ok(mapCss.includes("object-fit:contain"));
assert.ok(!mapCss.includes("object-fit:fill"));
assert.ok(mapCss.includes(".map-pop-stage{position:relative;width:100%;flex:1;min-height:0;overflow:auto;background:#111;border-radius:8px;display:flex;align-items:center;justify-content:center"));
assert.ok(appMap.includes("map-seg-count"));
assert.ok(appMap.includes("id=\"map-expand\""));
assert.ok(appMap.includes('class="subch-num'));
assert.ok(!appMap.includes('subch-num">('));
assert.ok(!appMap.includes("(${index + 1})"));
const cardEditSource = require("fs").readFileSync(require("path").join(__dirname, "card-edit.js"), "utf8");
assert.ok(cardEditSource.includes("${index + 1} "));
assert.ok(!cardEditSource.includes("(${index + 1})"));
const sheetKey = cardEditSource.slice(cardEditSource.indexOf("function sheetHostFromKey"), cardEditSource.indexOf("function clearSheetSelection"));
assert.ok(sheetKey.includes('.blk-sheet-edit table'));
assert.ok(!sheetKey.includes("data-sheet-path"));
assert.ok(cardEditSource.includes("function clearSheetSelection"));
assert.ok(appMap.includes("pointerdown"));
assert.ok(appMap.includes("mapIgnoreClick"));
assert.ok(appMap.includes('map.id !== "map-pop"'));
assert.ok(appMap.includes("if (!next) hideMap();"));
const editMode = require("fs").readFileSync(require("path").join(__dirname, "edit-mode.js"), "utf8");
assert.ok(editMode.includes('addEventListener("dblclick", onInteract, true)'));
assert.ok(!editMode.includes('if (event.type === "click") beginEdit(event)'));
const appSource = require("fs").readFileSync(require("path").join(__dirname, "app.js"), "utf8");
assert.ok(appSource.includes("data-chapter-label"));
assert.ok(appSource.includes("data-section-note"));
assert.ok(appSource.includes("renameDisplayedChapter"));
assert.ok(appSource.includes("commitHeading"));
assert.ok(appSource.includes("#game-structure"));
const editModeSource = require("fs").readFileSync(require("path").join(__dirname, "edit-mode.js"), "utf8");
assert.ok(editModeSource.includes("commitHeading"));
assert.ok(editModeSource.includes("data-section-label"));
const studioSource = require("fs").readFileSync(require("path").join(__dirname, "studio.js"), "utf8");
assert.ok(studioSource.includes("data-schema-section"));
assert.ok(studioSource.includes("alignChapterList"));
assert.ok(!studioSource.includes("book.chapterLists[trackId] = (GAME.chapters"));
const pageSource = require("fs").readFileSync(require("path").join(__dirname, "index.html"), "utf8");
assert.ok(appSource.includes("kids-disclosure"));
assert.ok(appSource.includes("（${kids.length}枚）"));
assert.ok(appSource.includes('aria-controls="kids-'));
assert.ok(pageSource.includes(".kids-panel.is-shut"));
assert.ok(pageSource.includes("prefers-reduced-motion"));
assert.ok(!pageSource.includes("kids-chevron{display:inline-flex"));
assert.ok(guide.CATALOGS.q1Items.items.length >= 1);
assert.ok(guide.CATALOGS.q1Items.items.some(item => item.id === "q1-wood-sword"));
assert.ok(guide.CATALOGS.shops.items.length >= 1);
const roundTrip = progress.exportCatalogs(guide.CATALOGS, progress.emptyCardBook());
Object.keys(guide.CATALOGS).forEach(name => {
  assert.strictEqual(roundTrip[name].items.length, guide.CATALOGS[name].items.length, name);
});
const partialCatalogs = { q1Items: guide.CATALOGS.q1Items };
assert.ok(progress.validateExportBundle(guide.ROUTE, partialCatalogs, guide.CATALOGS).some(line => line.includes("q2Items")));
assert.deepStrictEqual(progress.validateExportBundle(guide.ROUTE, roundTrip, guide.CATALOGS), []);
assert.ok(Array.isArray(guide.CATALOGS.q2Items.items));

const baseRoute = {
  main: [{
    chapterId: "ch01",
    items: [
      { id: "a", flag: "story", title: "A", detail: "da", source: "https://example.com/a" },
      { id: "b", flag: "item", title: "B", detail: "db" }
    ]
  }, {
    chapterId: "ch02",
    items: [
      { id: "c", flag: "story", title: "C", detail: "dc" }
    ]
  }]
};
const baseDefs = {
  main: [
    { id: "ch01", title: "Chapter 1" },
    { id: "ch02", title: "Chapter 2" }
  ]
};
const plain = progress.mergeTrack(baseRoute, baseDefs.main, progress.emptyCardBook(), "main");
assert.deepStrictEqual(plain[0].items.map(item => item.id), ["a", "b"]);

let edited = progress.upsertRouteCard(
  progress.emptyCardBook(),
  baseRoute.main[0].items[0],
  "a",
  { title: "A2", detail: "da", flag: "story", deadline: "", source: "https://example.com/a", trophy: "" },
  "main",
  "ch01",
  ["b", "a"],
  ["a", "b"]
);
let merged = progress.mergeTrack(baseRoute, baseDefs.main, edited, "main");
assert.deepStrictEqual(merged[0].items.map(item => item.id), ["b", "a"]);
assert.strictEqual(merged[0].items[1].title, "A2");
assert.strictEqual(merged[0].items[1].detail, "da");

const grown = {
  main: [{
    chapterId: "ch01",
    items: baseRoute.main[0].items.concat({ id: "d", flag: "tips", title: "D", detail: "dd" })
  }, baseRoute.main[1]]
};
merged = progress.mergeTrack(grown, baseDefs.main, edited, "main");
assert.deepStrictEqual(merged[0].items.map(item => item.id), ["b", "d", "a"]);

edited = progress.removeCard(edited, "b");
merged = progress.mergeTrack(baseRoute, baseDefs.main, edited, "main");
assert.deepStrictEqual(merged[0].items.map(item => item.id), ["a"]);

const newId = progress.createCardId(new Set(["a", "b"]));
assert.match(newId, /^user-[a-z0-9]+-[a-z0-9]+$/);
const added = progress.upsertRouteCard(
  progress.emptyCardBook(),
  null,
  newId,
  { title: "追加", detail: "本文", flag: "tips", deadline: "", source: "", trophy: "" },
  "main",
  "ch02",
  ["c", newId],
  ["c"]
);
merged = progress.mergeTrack(baseRoute, baseDefs.main, added, "main");
assert.deepStrictEqual(merged[1].items.map(item => item.id), ["c", newId]);
assert.strictEqual(merged[1].items[1].title, "追加");

let moved = progress.saveOrder(added, "main:ch02", ["c"], ["c"]);
moved = progress.saveOrder(moved, "main:ch01", ["a", "b", newId], ["a", "b"]);
if (moved.custom[newId]) {
  moved.custom[newId].trackId = "main";
  moved.custom[newId].chapterId = "ch01";
}
merged = progress.mergeTrack(baseRoute, baseDefs.main, moved, "main");
assert.deepStrictEqual(merged[1].items.map(item => item.id), ["c"]);
assert.ok(merged[0].items.some(item => item.id === newId));
assert.deepStrictEqual(progress.orderWithMove(["a", "b", "c"], "a", "c", false), ["b", "a", "c"]);
assert.deepStrictEqual(progress.orderWithMove(["a", "b", "c"], "a", "c", true), ["b", "c", "a"]);
assert.deepStrictEqual(progress.orderWithMove(["a", "b"], "c", null, false), ["a", "b", "c"]);
assert.deepStrictEqual(progress.orderWithMove(["a", "b", "c"], "b", "missing", true), ["a", "c", "b"]);

const emptyBody = progress.validateRouteFields({ title: "t", detail: "", flag: "story" }, ["story"], []);
assert.strictEqual(emptyBody.error, undefined);
assert.strictEqual(emptyBody.value.detail, "");
assert.deepStrictEqual(progress.orderForSave(["p", "c1", "c2"], "c2", "p", "p", ""), ["p", "c1", "c2"]);
assert.deepStrictEqual(progress.orderForSave(["p", "c1", "c2"], "new", "p", "", "c2"), ["p", "c1", "c2", "new"]);
const childRoute = { main: [{ chapterId: "ch01", items: [
  { id: "p", flag: "story", title: "P", detail: "d", source: "https://example.com/p" },
  { id: "c1", flag: "item", title: "C1", detail: "d", parent: "p" },
  { id: "c2", flag: "item", title: "C2", detail: "d", parent: "p" }
] }] };
const childDefs = { main: [{ id: "ch01", title: "Chapter 1" }] };
const childOrder = progress.orderForSave(["p", "c1", "c2"], "c2", "p", "p", "");
const childBook = progress.upsertRouteCard(progress.emptyCardBook(), childRoute.main[0].items[2], "c2", {
  title: "C2b", detail: "d", flag: "item", deadline: "", source: "", trophy: "", map: "", parent: "p", quest: "", items: []
}, "main", "ch01", childOrder, ["p", "c1", "c2"]);
const childMerged = progress.mergeTrack(childRoute, childDefs.main, childBook, "main");
assert.deepStrictEqual(childMerged[0].items.map(item => item.id), ["p", "c1", "c2"]);
assert.strictEqual(childMerged[0].items[2].title, "C2b");
assert.strictEqual(childMerged[0].items[2].parent, "p");
assert.deepStrictEqual(progress.numberCards(childMerged[0].items), { p: "1", c1: "1-1", c2: "1-2" });
assert.deepStrictEqual(progress.numberChapter([
  { id: "a", section: "s1" },
  { id: "a1", section: "s1", parent: "a" },
  { id: "b", section: "s2" },
  { id: "c", section: "s2" },
  { id: "c1", section: "s2", parent: "c" }
], [{ id: "s1" }, { id: "s2" }]), { a: "1", a1: "1-1", b: "2", c: "3", c1: "3-1" });
assert.deepStrictEqual(progress.numberChapter([
  { id: "a", section: "s1" },
  { id: "b", section: "s2" }
], [{ id: "s2" }, { id: "s1" }]), { b: "1", a: "2" });
assert.strictEqual(progress.circledNumber(1), "①");
assert.strictEqual(progress.circledNumber(20), "⑳");
assert.strictEqual(progress.circledNumber(21), "(21)");
assert.deepStrictEqual(progress.templateHeadings([
  { id: "a", template: "tpl-chest" },
  { id: "b", template: "tpl-chest" },
  { id: "c", template: "tpl-look" }
], progress.DEFAULT_TEMPLATES), { a: "宝箱①", b: "宝箱②", c: "調べる①" });
assert.deepStrictEqual(progress.numbersFromTitle("宝箱①②", "宝箱"), [1, 2]);
assert.deepStrictEqual(progress.numbersFromTitle("宝箱①〜③", "宝箱"), [1, 2, 3]);
assert.deepStrictEqual(progress.templateHeadings([
  { id: "free", title: "宝箱①②" },
  { id: "child", template: "tpl-chest", parent: "p" },
  { id: "next", template: "tpl-chest" }
], progress.DEFAULT_TEMPLATES), { child: "宝箱③", next: "宝箱④" });
const discTemplates = progress.DEFAULT_TEMPLATES.concat([{ id: "tpl-disc", label: "ミュージックディスク", scope: "route" }]);
assert.deepStrictEqual(progress.templateHeadings([
  { id: "b", template: "tpl-disc" }
], discTemplates, { "ミュージックディスク": 4 }), { b: "ミュージックディスク⑤" });
assert.deepStrictEqual(progress.templateHeadings([
  { id: "c", template: "tpl-chest" }
], discTemplates, { "宝箱": 4 }), { c: "宝箱①" });
const discChapters = [
  { id: "c1", sections: [{ id: "a" }], items: [
    { id: "chest1", section: "a", template: "tpl-chest" },
    { id: "disc1", section: "a", template: "tpl-disc" }
  ] },
  { id: "c2", sections: [{ id: "b" }], items: [
    { id: "chest2", section: "b", template: "tpl-chest" },
    { id: "disc2", section: "b", template: "tpl-disc" },
    { id: "disc3", section: "b", template: "tpl-disc" }
  ] }
];
assert.deepStrictEqual(progress.routeTemplateHeadings(discChapters, discTemplates), {
  chest1: "宝箱①",
  disc1: "ミュージックディスク①",
  chest2: "宝箱①",
  disc2: "ミュージックディスク②",
  disc3: "ミュージックディスク③"
});
const movedDiscs = [
  { id: "c1", sections: [{ id: "a" }], items: [
    { id: "chest1", section: "a", template: "tpl-chest" },
    { id: "disc1", section: "a", template: "tpl-disc" },
    { id: "disc2", section: "a", template: "tpl-disc" }
  ] },
  { id: "c2", sections: [{ id: "b" }], items: [
    { id: "chest2", section: "b", template: "tpl-chest" },
    { id: "disc3", section: "b", template: "tpl-disc" }
  ] }
];
assert.strictEqual(progress.routeTemplateHeadings(movedDiscs, discTemplates).disc2, "ミュージックディスク②");
assert.strictEqual(progress.routeTemplateHeadings(movedDiscs, discTemplates).disc3, "ミュージックディスク③");
const droppedDisc = [
  { id: "c1", sections: [{ id: "a" }], items: [{ id: "disc2", section: "a", template: "tpl-disc" }] },
  { id: "c2", sections: [{ id: "b" }], items: [{ id: "disc3", section: "b", template: "tpl-disc" }] }
];
assert.strictEqual(progress.routeTemplateHeadings(droppedDisc, discTemplates).disc2, "ミュージックディスク①");
assert.strictEqual(progress.routeTemplateHeadings(droppedDisc, discTemplates).disc3, "ミュージックディスク②");
assert.strictEqual(progress.routeTemplateHeadings([
  { id: "c1", items: [{ id: "free", title: "ミュージックディスク①②" }] },
  { id: "c2", items: [{ id: "next", template: "tpl-disc" }] }
], discTemplates).next, "ミュージックディスク③");
const scopedBook = progress.normalizeCardBook({ templates: [
  { id: "tpl-x", label: "宝箱" },
  { id: "tpl-y", label: "ディスク", scope: "route" },
  { id: "tpl-z", label: "無視", scope: "chapter" }
] });
assert.strictEqual(scopedBook.templates[0].scope, undefined);
assert.strictEqual(scopedBook.templates[1].scope, "route");
assert.strictEqual(scopedBook.templates[2].scope, undefined);
const chapterBody = appSource.slice(appSource.indexOf("function chapterBodyHtml"), appSource.indexOf("function fillLazyChapter"));
assert.ok(!chapterBody.includes("card-edit-chapter-end"));
assert.strictEqual(chapterBody.split("data-section-add").length - 1, 1);
assert.ok(appSource.includes("data-template-scope"));
assert.ok(appSource.includes("routeTemplateHeadings"));
assert.strictEqual(progress.visibleMap({ map: "" }, { map: "chapter01" }), "chapter01");
assert.strictEqual(progress.visibleMap({ map: "chapter01" }, { map: "chapter01" }), "chapter01");
assert.strictEqual(progress.visibleMap({ map: "maps/01.png" }, { map: "chapter01" }), "maps/01.png");
assert.strictEqual(progress.visibleMap({ map: "" }, { map: "" }), "");
const mapPresets = [
  { id: "z2-west" }, { id: "z2-east" }, { id: "z2-legend" }, { id: "z2-death" },
  { id: "z2-dm-cave-06" }, { id: "z2-dm-rock" }, { id: "z2-dm-rock-a" }
];
assert.strictEqual(progress.followSectionMap("z2-west", "z2-east", mapPresets), "");
assert.strictEqual(progress.followSectionMap("z2-dm-cave-06", "z2-death", mapPresets), "z2-dm-cave-06");
assert.strictEqual(progress.followSectionMap("z2-dm-rock", "z2-death", mapPresets), "z2-dm-rock");
assert.strictEqual(progress.followSectionMap("z2-town-rauru-c", "z2-west", mapPresets), "z2-town-rauru-c");
assert.strictEqual(progress.freshLibrarySrc("maps/z2-east.png", "blob:old", "maps/z2-east.png", "blob:new"), "blob:new");
assert.strictEqual(progress.freshLibrarySrc("maps/z2-east.png", "blob:same", "maps/z2-east.png", "blob:same"), "");
const sailBase = {
  id: "z2v-09-sail",
  flag: "story",
  flags: ["story"],
  title: "イカダで東の大陸へ",
  detail: "元の本文",
  section: "z2v-09-sail",
  map: "z2-west"
};
const sailBook = progress.emptyCardBook();
sailBook.patches["z2v-09-sail"] = { detail: "編集した本文", map: "z2-west" };
const sailRoute = { main: [{ chapterId: "z2v-09", title: "東の大陸とナボール", sections: [{ id: "z2v-09-sail", title: "イカダで東へ", map: "z2-east", note: "" }], items: [sailBase] }] };
const sailChapters = [{ id: "z2v-09", title: "東の大陸とナボール" }];
const sailBefore = progress.mergeTrack(sailRoute, sailChapters, sailBook, "main")[0];
const sailItem = sailBefore.items.find(item => item.id === "z2v-09-sail");
const sailSection = sailBefore.sections.find(item => item.id === "z2v-09-sail");
assert.strictEqual(progress.visibleMap(sailItem, sailSection), "z2-west");
const sailFields = {
  title: sailItem.title,
  detail: sailItem.detail,
  flag: "story",
  flags: ["story"],
  deadline: "",
  source: "",
  trophy: "",
  map: progress.followSectionMap(sailItem.map, sailSection.map, mapPresets),
  parent: "",
  quest: "",
  section: "z2v-09-sail",
  template: "",
  location: "",
  items: []
};
const sailSaved = progress.upsertRouteCard(sailBook, sailBase, "z2v-09-sail", sailFields, "main", "z2v-09", ["z2v-09-sail"], ["z2v-09-sail"]);
const sailAfter = progress.mergeTrack(sailRoute, sailChapters, progress.normalizeCardBook(JSON.parse(JSON.stringify(sailSaved))), "main")[0];
const sailShown = sailAfter.items.find(item => item.id === "z2v-09-sail");
assert.strictEqual(sailShown.detail, "編集した本文");
assert.strictEqual(progress.visibleMap(sailShown, sailAfter.sections.find(item => item.id === "z2v-09-sail")), "z2-east");
assert.strictEqual(sailSaved.patches["z2v-09-sail"].detail, "編集した本文");
globalThis.MAP_FILES = [{ id: "z2-east", file: "maps/z2-east.png" }];
const replacedMap = progress.blockHtml([{ type: "image", src: "maps/z2-east.png", caption: "東" }]);
assert.ok(replacedMap.includes('data-lib="maps/z2-east.png"'), replacedMap);
assert.ok(replacedMap.includes('src="maps/z2-east.png"'), replacedMap);
assert.deepStrictEqual(progress.libraryExportPlan([{ id: "maps/z2-east.png" }], { includeLibrary: true }).map(file => file.path), ["maps/z2-east.png"]);
delete globalThis.MAP_FILES;
const blank = progress.validateRouteFields({ title: "", detail: "", flag: "item", template: "tpl-chest" }, ["item"], []);
assert.strictEqual(blank.error, undefined);
assert.strictEqual(blank.value.template, "tpl-chest");
assert.deepStrictEqual(progress.withChildIds(["p"], [
  { id: "p" }, { id: "c", parent: "p" }, { id: "x" }
]), ["p", "c"]);
assert.deepStrictEqual(progress.orderAfterSectionMove(
  ["a", "b", "c"], ["b"], id => id === "a" ? "s1" : "s2", "s1"
), ["a", "b", "c"]);
const ch1 = guide.ROUTE.first.find(row => row.chapterId === "q1-ch01");
assert.ok(ch1.sections && ch1.sections.length >= 1);
const ch1Sections = new Set(ch1.sections.map(section => section.id));
assert.ok(ch1.items.every(item => !item.section || ch1Sections.has(item.section)));
assert.ok(ch1.sections.some(section => section.map));
const firstMap = progress.assignMapFile("abcdef1234567890", "png", []);
const sameMap = progress.assignMapFile("abcdef1234567890", "png", firstMap.manifest);
assert.strictEqual(sameMap.file, firstMap.file);
assert.strictEqual(sameMap.added, null);
const rewritten = progress.replaceMapValues({
  main: [{ chapterId: "ch01", items: [{ id: "a", map: "data:image/png;base64,aa" }] }]
}, {}, { "data:image/png;base64,aa": "maps/user-abcdef123456.png" });
assert.strictEqual(rewritten.route.main[0].items[0].map, "maps/user-abcdef123456.png");
const repoMap = progress.validateRouteFields({ title: "t", detail: "d", flag: "story", map: "maps/user-abcdef123456.png" }, ["story"], []);
assert.strictEqual(repoMap.value.map, "maps/user-abcdef123456.png");
const bad = progress.validateRouteFields({ title: "", detail: "x", flag: "story" }, ["story"], []);
assert.ok(bad.error);
const url = progress.validateRouteFields({ title: "t", detail: "d", flag: "story", source: "http://example.com" }, ["story"], []);
assert.ok(url.error);
const ok = progress.validateRouteFields({
  title: "t",
  detail: "d",
  flag: "trophy",
  source: "https://example.com",
  trophy: "trophy-ch01"
}, ["trophy"], ["trophy-ch01"]);
assert.strictEqual(ok.value.trophy, "trophy-ch01");
const imageMap = progress.validateRouteFields({
  title: "t",
  detail: "d",
  flag: "story",
  map: "data:image/png;base64,aaaa"
}, ["story"], []);
assert.strictEqual(imageMap.value.map, "data:image/png;base64,aaaa");
const badMap = progress.validateRouteFields({ title: "t", detail: "d", flag: "story", map: "javascript:alert(1)" }, ["story"], []);
assert.ok(badMap.error);
const unknownSegment = progress.validateRouteFields({ title: "t", detail: "d", flag: "story", map: "z2-palace-1-a" }, ["story"], []);
assert.ok(unknownSegment.error);
function zeldaItem(id) {
  let found = null;
  zeldaPack.route.main.forEach(row => (row.items || []).forEach(item => {
    if (item.id === id) found = item;
  }));
  return found;
}
const routeFlags = ["story", "item", "battle", "deadline", "request", "optional", "trophy"];
const palaceCard = zeldaItem("z2-02-enter");
const palaceSave = progress.validateRouteFields(palaceCard, routeFlags, [], zeldaPack.game.maps);
assert.ok(!palaceSave.error, palaceSave.error);
assert.strictEqual(palaceSave.value.map, "z2-palace-1-a");
assert.strictEqual(palaceSave.value.title, palaceCard.title);
const townCard = zeldaItem("z2-01-shield");
const townSave = progress.validateRouteFields(townCard, routeFlags, [], zeldaPack.game.maps);
assert.ok(!townSave.error, townSave.error);
assert.strictEqual(townSave.value.map, "z2-town-rauru-c");
const multi = progress.validateRouteFields({
  title: "並び",
  detail: "d",
  flag: "story",
  map: "z2-palace-1-b",
  maps: ["z2-palace-1-a", "z2-palace-1-b", "z2-palace-1-c", "z2-palace-1-d", "z2-palace-1"]
}, ["story"], [], zeldaPack.game.maps);
assert.ok(!multi.error, multi.error);
assert.strictEqual(multi.value.map, "z2-palace-1-b");
const listedMaps = progress.validateRouteFields({
  title: "並び",
  detail: "d",
  flag: "story",
  map: ["z2-town-rauru-c", "z2-town-rauru-a", "z2-town-rauru-d"]
}, ["story"], [], zeldaPack.game.maps);
assert.ok(!listedMaps.error, listedMaps.error);
assert.strictEqual(listedMaps.value.map, "z2-town-rauru-c");
const legend = progress.validateRouteFields({ title: "凡例", detail: "d", flag: "story", map: "z2-legend" }, ["story"], [], zeldaPack.game.maps);
assert.strictEqual(legend.value.map, "z2-legend");
const zelda1Map = progress.validateRouteFields({ title: "t", detail: "d", flag: "story", map: "q1-overworld" }, ["story"], [], guide.GAME.maps);
assert.ok(!zelda1Map.error, zelda1Map.error);
assert.strictEqual(zelda1Map.value.map, "q1-overworld");
const previousGame = globalThis.GAME;
globalThis.GAME = { maps: zeldaPack.game.maps };
const viaGame = progress.validateRouteFields(palaceCard, routeFlags, []);
assert.ok(!viaGame.error, viaGame.error);
assert.strictEqual(viaGame.value.map, palaceCard.map);
globalThis.GAME = previousGame;
const questBase = { items: [{ id: "q", name: "Q", detail: "d", map: "https://example.com/a.png", steps: ["s"] }] };
const questBook = progress.upsertCatalogCard(progress.emptyCardBook(), questBase.items[0], "q", {
  name: "Q",
  detail: "d",
  area: "",
  source: "",
  missable: false,
  map: "https://example.com/b.png"
}, "quests", ["q"], ["q"]);
const questMerged = progress.mergeCatalog(questBase, questBook, "quests");
assert.strictEqual(questMerged[0].map, "https://example.com/b.png");
assert.deepStrictEqual(questMerged[0].steps, ["s"]);
const bundle = progress.acceptBundle({
  app: "ff7r-guide",
  cards: added,
  state: { checks: { "ch01-01": true } }
});
assert.strictEqual(bundle.state.checks["ch01-01"], true);
assert.strictEqual(bundle.cards.custom[newId].title, "追加");
const source = progress.routeModuleSource(progress.mergedRoute(baseRoute, baseDefs, added));
assert.ok(source.startsWith("var ROUTE = "));
assert.ok(source.includes("追加"));
assert.ok(source.includes("globalThis.ROUTE = ROUTE;"));
assert.strictEqual(progress.sectionName("(1) 壱番魔晄炉"), "壱番魔晄炉");
assert.strictEqual(progress.sectionName("（12） 陥没道路"), "陥没道路");
assert.strictEqual(progress.sectionName("3. 本章"), "本章");
assert.strictEqual(progress.sectionName("新しい区分"), "新しい区分");
assert.deepStrictEqual(progress.orderInsertGroup(["a", "b", "c", "d"], ["b", "d"], "c", false), ["a", "b", "d", "c"]);
assert.deepStrictEqual(progress.orderInsertGroup(["a", "b", "c"], ["a", "c"], "b", true), ["b", "a", "c"]);
const labeled = progress.normalizeCardBook({ labels: { "delete": "消す", "empty": "  " }, templates: [{ id: "tpl-x", label: "宝箱" }] });
assert.strictEqual(labeled.labels.delete, "消す");
assert.strictEqual(labeled.labels.empty, undefined);
assert.strictEqual(progress.labelText(labeled, "delete"), "消す");
assert.strictEqual(progress.labelText(labeled, "copy"), "コピー");
const named = progress.resolveSections({ sections: [{ id: "s", title: "(2) 六番街", map: "", note: "" }] }, progress.emptyCardBook(), "main", "ch09");
assert.strictEqual(named[0].title, "六番街");
const broken = progress.blocksFromDetail("1行目\n2行目<script>alert(1)</script>");
assert.ok(broken[0].html.includes("<br>"));
assert.ok(!broken[0].html.includes("<script"));
assert.ok(progress.blockHtml(broken).includes("1行目<br>2行目"));
const rich = progress.sanitizeRich('<b onclick="x">太</b><span style="color:red;background-color:#fff3bf;font-size:1.25em;font-family:serif">字</span><i>斜</i>');
assert.strictEqual(rich.includes("onclick"), false);
assert.ok(rich.includes("<b>太</b>"));
assert.ok(rich.includes("background-color:#fff3bf"));
assert.ok(rich.includes("font-size:1.25em"));
assert.ok(rich.includes("font-family:serif"));
assert.ok(!rich.includes("color:red"));
let amped = "MATERIA&amp;EQUIPMENT";
for (let cycle = 0; cycle < 5; cycle += 1) amped = progress.sanitizeRich(amped);
assert.strictEqual(amped, "MATERIA&amp;EQUIPMENT");
assert.strictEqual(progress.sanitizeRich("MATERIA&amp;amp;amp;amp;amp;amp;amp;amp;EQUIPMENT"), "MATERIA&amp;EQUIPMENT");
assert.strictEqual(progress.sanitizeRich("<b>チョコボ&amp;モーグリ</b>"), "<b>チョコボ&amp;モーグリ</b>");
assert.strictEqual(progress.sanitizeRich("A &lt; B"), "A &lt; B");
assert.strictEqual(progress.sanitizeRich("&quot;quote&quot;"), "&quot;quote&quot;");
assert.ok(!progress.sanitizeRich("<script>alert(1)</script>MATERIA&amp;EQUIPMENT").includes("<script"));
let ampedBlocks = [{ type: "text", html: "MATERIA&amp;amp;amp;amp;amp;amp;amp;amp;EQUIPMENT" }];
for (let cycle = 0; cycle < 5; cycle += 1) ampedBlocks = progress.normalizeBlocks(ampedBlocks);
assert.strictEqual(ampedBlocks[0].html, "MATERIA&amp;EQUIPMENT");
assert.ok(!progress.blockHtml(ampedBlocks).includes("&amp;amp;"));
const ampedList = progress.normalizeBlocks([{ type: "list", heading: "チョコボ&amp;amp;モーグリ", items: ["A &amp;amp;lt; B"] }]);
assert.strictEqual(ampedList[0].heading, "チョコボ&モーグリ");
assert.strictEqual(ampedList[0].items[0], "A < B");
assert.deepStrictEqual(progress.normalizeBlocks([{ type: "image", src: "javascript:alert(1)" }]), []);
const columns = progress.normalizeBlocks([{
  type: "columns",
  count: 2,
  arrow: true,
  columns: [[{ type: "text", html: "左" }], [{ type: "image", src: "https://example.com/a.png", width: "l", align: "left" }]]
}]);
assert.strictEqual(columns[0].type, "row");
assert.strictEqual(columns[0].children[1].type, "text");
assert.strictEqual(columns[0].children[2].type, "column");
assert.strictEqual(columns[0].children[2].children[0].width, "l");
const untouched = progress.upsertRouteCard(progress.emptyCardBook(), { id: "a", title: "t", detail: "そのまま", flag: "story" }, "a", {
  title: "t", detail: "そのまま", flag: "story", deadline: "", source: "", trophy: "", map: "", parent: "", quest: "", section: "", template: "", items: [],
  blocks: progress.blocksFromDetail("そのまま")
}, "main", "ch01", ["a"], ["a"]);
assert.strictEqual(untouched.patches.a, undefined);
const imageFile = progress.assignImageFile("abc123abc123", "png", []);
assert.strictEqual(imageFile.file, "images/user-abc123abc123.png");
const again = progress.assignImageFile("abc123abc123", "png", imageFile.manifest);
assert.strictEqual(again.added, null);

assert.deepStrictEqual(progress.cardFlags({ flag: "story" }), ["story"]);
assert.deepStrictEqual(progress.cardFlags({ flag: "story", flags: ["tips", "battle"] }), ["battle"]);
assert.deepStrictEqual(progress.cardFlags({ flag: "missable" }), ["deadline"]);
assert.deepStrictEqual(progress.cardFlags({ flags: ["deadline", "missable"] }), ["deadline"]);
assert.strictEqual(progress.deadlineNoteText({ deadline: "先に進む前", missableNote: "衣装が決まる" }), "先に進む前\n衣装が決まる");
assert.strictEqual(progress.blockTemplateList(progress.emptyCardBook())[0].id, "builtin-tips");
assert.strictEqual(progress.blockTemplateList(progress.emptyCardBook())[0].block.type, "container");
const tagged = progress.normalizeCardBook({ customTags: [{ id: "tag-boss", label: "ボス", tone: "battle", chip: true }], tagEdits: { deadline: { label: "締切", tone: "deadline" } }, hiddenTags: ["optional"] });
assert.strictEqual(tagged.customTags[0].label, "ボス");
assert.strictEqual(tagged.tagEdits.deadline.label, "締切");
assert.deepStrictEqual(tagged.hiddenTags, ["optional"]);
const visibleTags = progress.activeTags(tagged, guide.GAME.flags);
assert.ok(visibleTags.some(flag => flag.id === "tag-boss"));
assert.ok(visibleTags.some(flag => flag.id === "deadline" && flag.label === "締切"));
assert.ok(!visibleTags.some(flag => flag.id === "optional" || flag.id === "tips" || flag.id === "missable"));
assert.strictEqual(progress.countTagUsers([{ flag: "missable" }, { flags: ["deadline"] }, { missable: true, flag: "story" }], "deadline"), 3);
const multiFlags = progress.validateRouteFields({
  title: "t", detail: "d", flags: ["story", "battle"], enemies: ["e001"], trophy: "trophy-ch01"
}, ["story", "battle", "trophy", "item"], ["trophy-ch01"]);
assert.strictEqual(multiFlags.error, undefined);
assert.deepStrictEqual(multiFlags.value.flags, ["story", "battle"]);
assert.deepStrictEqual(multiFlags.value.enemies, ["e001"]);
assert.strictEqual(multiFlags.value.trophy, "trophy-ch01");
const listed = progress.normalizeBlocks([{
  type: "list",
  heading: " 第一段階で使用するアクション ",
  columns: 2,
  items: ["98式機関砲", "電磁フィールド", "ジャンプ", "電磁ブレス", "スコーピオンテイル", "クローアーム", "ターゲットサーチ", "なぎはらい", "99式小型ミサイル", ""]
}]);
assert.strictEqual(listed[0].heading, "第一段階で使用するアクション");
assert.strictEqual(listed[0].columns, 2);
assert.strictEqual(listed[0].items.length, 9);
const longListItem = "あ".repeat(1000);
const longList = progress.normalizeBlocks([{ type: "list", heading: "見".repeat(120), items: [longListItem, "短い"] }]);
assert.strictEqual(longList[0].items[0], longListItem);
assert.strictEqual(longList[0].heading.length, 120);
assert.ok(progress.blockHtml(longList).includes(longListItem));
const grandHeads = progress.templateHeadings(progress.displayItems([
  { id: "p", template: "tpl-chest" },
  { id: "c", parent: "p", template: "tpl-chest" },
  { id: "g", parent: "c", template: "tpl-chest" }
], [{ id: "" }]), progress.DEFAULT_TEMPLATES);
assert.deepStrictEqual(grandHeads, { p: "宝箱①", c: "宝箱②", g: "宝箱③" });
const routeGrand = progress.routeTemplateHeadings([
  { id: "c1", items: [{ id: "p", template: "tpl-disc" }, { id: "c", parent: "p", template: "tpl-disc" }, { id: "g", parent: "c", template: "tpl-disc" }] },
  { id: "c2", items: [{ id: "n", template: "tpl-disc" }] }
], [{ id: "tpl-disc", label: "ディスク", scope: "route" }]);
assert.strictEqual(routeGrand.g, "ディスク③");
assert.strictEqual(routeGrand.n, "ディスク④");
const grouped = progress.groupBlockRange([{ type: "text", html: "左" }, { type: "divider" }, { type: "text", html: "右" }], 0, 1);
assert.strictEqual(grouped[0].type, "group");
assert.strictEqual(grouped[0].children.length, 2);
assert.strictEqual(grouped.length, 2);
const ungrouped = progress.ungroupBlock(grouped, 0);
assert.strictEqual(ungrouped[0].html, "左");
assert.strictEqual(ungrouped[1].type, "divider");
const groupHtml = progress.blockHtml(progress.normalizeBlocks([{ type: "group", children: [{ type: "text", html: "中の文章" }] }]));
assert.ok(groupHtml.includes("中の文章"));
assert.ok(!groupHtml.includes("blk-stack"));
assert.ok(!groupHtml.includes("まとまり"));
assert.deepStrictEqual(progress.templatePickPaths(["1", "0"]), ["0", "1"]);
assert.deepStrictEqual(progress.templatePickPaths(["0", "0.0", "0.1"]), ["0"]);
assert.deepStrictEqual(progress.templatePickPaths(["0.0", "1"]), ["0.0", "1"]);
assert.deepStrictEqual(progress.templatePickPaths(["1.0", "0.1"]), ["0.1", "1.0"]);
const visualGroup = progress.groupRootSelection(
  [{ type: "text", html: "A" }, { type: "text", html: "B" }, { type: "text", html: "C" }],
  ["b:0", "b:2", "b:1"],
  [0, 2]
);
assert.strictEqual(visualGroup.blocks[visualGroup.groupIndex].children[0].html, "A");
assert.strictEqual(visualGroup.blocks[visualGroup.groupIndex].children[1].html, "C");
assert.strictEqual(visualGroup.blocks.find(block => block.type !== "group").html, "B");
assert.strictEqual(visualGroup.flow[0], "b:" + visualGroup.groupIndex);
assert.strictEqual(progress.groupRootSelection(
  [{ type: "text", html: "A" }, { type: "text", html: "B" }],
  ["b:0", "s:enemies", "b:1"],
  [0, 1]
), null);
const savedTemplates = progress.normalizeCardBook({ blockTemplates: [{
  id: "bt1",
  name: "手順",
  block: { type: "group", children: [{ type: "text", html: "残す" }, { type: "image", src: "data:image/png;base64,AAAA", caption: "埋込" }, { type: "image", src: "maps/photo.png", caption: "参照" }] }
}] });
assert.strictEqual(savedTemplates.blockTemplates[0].name, "手順");
assert.strictEqual(savedTemplates.blockTemplates[0].block.children[1].src, "");
assert.strictEqual(savedTemplates.blockTemplates[0].block.children[2].src, "maps/photo.png");
const multiTemplate = progress.normalizeCardBook({ blockTemplates: [{ id: "bt-multi", name: "手順", blocks: [{ type: "text", html: "先" }, { type: "text", html: "後" }] }] });
assert.strictEqual(progress.templateBlocks(multiTemplate.blockTemplates[0]).length, 2);
assert.strictEqual(multiTemplate.blockTemplates[0].block.type, "group");
assert.strictEqual(progress.blockHtml([{ type: "text", html: "そのまま" }]), '<div class="blk-text" data-bpath="0">そのまま</div>');
assert.ok(progress.blockHtml([{ type: "text", html: "ヒント", icon: { kind: "badge", label: "TIPS", color: "#1677a8", bg: "#e5f4ff" } }]).includes("blk-badge"));
assert.ok(progress.blockHtml([{ type: "text", html: "注意", icon: { kind: "svg", id: "alert" } }]).includes("blk-svg"));
assert.ok(progress.blockHtml([{ type: "list", heading: "手順", items: ["a"], icon: { kind: "svg", id: "check" } }]).includes("blk-lead"));
const iconBook = progress.normalizeCardBook({ customIcons: [{ id: "icon-star1", kind: "emoji", text: "⭐", name: "星" }] });
assert.strictEqual(iconBook.customIcons[0].text, "⭐");
assert.deepStrictEqual(progress.listColumns(listed[0].items, 2).map(col => col.length), [5, 4]);
assert.deepStrictEqual(progress.listColumns(listed[0].items, 3).map(col => col.length), [3, 3, 3]);
assert.deepStrictEqual(progress.listColumns(listed[0].items, 1).map(col => col.length), [9]);
const nestedList = progress.normalizeBlocks([{
  type: "columns",
  count: 2,
  columns: [[{ type: "text", html: "左" }, { type: "list", heading: "手順", items: ["A", "B"] }], [{ type: "image", src: "https://example.com/a.png" }]]
}]);
assert.strictEqual(nestedList[0].type, "row");
assert.strictEqual(nestedList[0].children[0].children[1].type, "list");
const listHtml = progress.blockHtml(listed);
assert.ok(listHtml.includes("blk-list-head"));
assert.ok(listHtml.includes("98式機関砲"));
assert.ok(listHtml.includes("99式小型ミサイル"));
assert.ok(!listHtml.includes("is-numbered"));
assert.ok(listHtml.includes("<p>"));
const plainList = progress.blockHtml([{ type: "list", heading: "手順", items: ["東", "西"], columns: 1 }]);
assert.strictEqual(plainList, '<section class="blk-list c1" data-bpath="0"><h4 class="blk-list-head"><i aria-hidden="true"></i>手順</h4><div class="blk-list-grid"><div class="blk-list-col"><p>東</p><p>西</p></div></div></section>');
const ordered = progress.normalizeBlocks([{ type: "list", heading: "手順", items: ["東", "西", "北", "南"], columns: 2, numbered: true }]);
assert.strictEqual(ordered[0].numbered, true);
assert.ok(!Object.prototype.hasOwnProperty.call(progress.normalizeBlocks([{ type: "list", heading: "手順", items: ["東"], numbered: false }])[0], "numbered"));
assert.ok(!Object.prototype.hasOwnProperty.call(progress.normalizeBlocks([{ type: "list", heading: "手順", items: ["東"], numbered: "yes" }])[0], "numbered"));
const orderedHtml = progress.blockHtml(ordered);
assert.ok(orderedHtml.includes('class="blk-list is-numbered c1"'));
assert.ok(orderedHtml.includes('<ol class="blk-list-col" start="1"><li>東</li><li>西</li><li>北</li><li>南</li></ol>'));
assert.ok(!orderedHtml.includes('start="3"'));
assert.ok(mapCss.includes(".blk-list.is-numbered .blk-list-grid"));
const nestedNumbered = progress.normalizeBlocks([{ type: "column", children: [{ type: "list", heading: "手順", items: ["A"], columns: 1, numbered: true }] }]);
assert.strictEqual(nestedNumbered[0].children[0].numbered, true);
assert.ok(progress.blockHtml(nestedNumbered).includes("is-numbered"));
const numberedBook = progress.normalizeCardBook({
  patches: { "card-num": { blocks: [{ type: "list", heading: "手順", items: ["一", "二"], columns: 1, numbered: true }] } }
});
assert.strictEqual(numberedBook.patches["card-num"].blocks[0].numbered, true);
assert.strictEqual(progress.normalizeCardBook(JSON.parse(JSON.stringify(numberedBook))).patches["card-num"].blocks[0].numbered, true);
assert.ok(progress.routeModuleSource({
  main: [{ chapterId: "ch01", items: [{ id: "a", title: "店", flag: "story", detail: "d", blocks: numberedBook.patches["card-num"].blocks }] }]
}).includes("numbered: true"));
{
  let sampleBlocks = null;
  Object.keys(guide.ROUTE).forEach(trackId => {
    (guide.ROUTE[trackId] || []).forEach(row => {
      (row.items || []).forEach(item => {
        if (!sampleBlocks && JSON.stringify(item.blocks || []).includes('"list"')) sampleBlocks = item.blocks;
      });
    });
  });
  assert.ok(sampleBlocks);
  const sampleHtml = progress.blockHtml(sampleBlocks);
  assert.ok(!sampleHtml.includes("is-numbered"));
  assert.ok(sampleHtml.includes("<p>"));
  const zeldaCard = (guide.BUNDLED_GAMES[0].route.main || []).flatMap(row => row.items || []).find(item => JSON.stringify(item.blocks || []).includes('"list"'));
  assert.ok(zeldaCard);
  assert.ok(!progress.blockHtml(zeldaCard.blocks).includes("is-numbered"));
}
assert.strictEqual(progress.plainInsertHtml("太字\n<b>次</b>"), "太字<br>&lt;b&gt;次&lt;/b&gt;");
const textBlock = { type: "text", html: "98式機関砲<br>電磁フィールド" };
const asList = progress.convertBlock(textBlock, "list");
assert.strictEqual(asList.loss, false);
assert.deepStrictEqual(asList.block.items, ["98式機関砲", "電磁フィールド"]);
const backText = progress.convertBlock(asList.block, "text");
assert.ok(backText.block.html.includes("98式機関砲"));
assert.ok(backText.block.html.includes("電磁フィールド"));
const callout = progress.convertBlock(textBlock, "container");
assert.strictEqual(callout.loss, false);
assert.strictEqual(callout.block.type, "container");
assert.ok(callout.block.children[0].html.includes("98式機関砲"));
const groupMoved = progress.groupMovePlan(
  [{ id: "a", section: "s1" }, { id: "b", section: "s1", parent: "a" }, { id: "c", section: "s2" }],
  ["a"],
  { same: true, sourceOrder: ["a", "b", "c"], destOrder: ["a", "b", "c"], beforeId: "c", after: false, sectionId: "s2", neighborParent: "", mode: "card" }
);
assert.deepStrictEqual(groupMoved.moving, ["a", "b"]);
assert.deepStrictEqual(groupMoved.order, ["a", "b", "c"]);
assert.strictEqual(groupMoved.sections.a, "s2");
assert.strictEqual(groupMoved.sections.b, "s2");
assert.strictEqual(groupMoved.parents.b, "a");
assert.strictEqual(groupMoved.parents.a, "");
const nestMoved = progress.groupMovePlan(
  [{ id: "child", section: "s1", parent: "old" }, { id: "old", section: "s1" }, { id: "parent", section: "s2" }, { id: "sib", section: "s2", parent: "parent" }],
  ["child"],
  { same: true, sourceOrder: ["child", "old", "parent", "sib"], destOrder: ["child", "old", "parent", "sib"], beforeId: "parent", sectionId: "s2", mode: "nest", nestUnder: "parent" }
);
assert.strictEqual(nestMoved.parents.child, "parent");
assert.strictEqual(nestMoved.sections.child, "s2");
assert.deepStrictEqual(nestMoved.order, ["old", "parent", "sib", "child"]);
const sheet = progress.normalizeBlocks([{
  type: "table",
  header: true,
  rows: [
    { cells: [{ text: "回" }, { text: "敵" }, { text: "数" }] },
    { cells: [{ text: "1回戦", rowspan: 2 }, { text: "警備兵" }, { text: "2" }] },
    { cells: [{ skip: true }, { text: "ガードハウンド" }, { text: "1" }] }
  ]
}]);
assert.strictEqual(sheet[0].rows[1].cells[0].rowspan, 2);
const sheetHtml = progress.blockHtml(sheet);
assert.ok(sheetHtml.includes('rowspan="2"'));
assert.ok(sheetHtml.includes("ガードハウンド"));
assert.ok(!sheetHtml.includes("skip"));
const toImage = progress.convertBlock(textBlock, "image");
assert.strictEqual(toImage.loss, true);
assert.strictEqual(toImage.block.caption, "98式機関砲");
const headed = progress.headerCopyFields({ title: "宝箱", flag: "story", flags: ["story", "item"], section: "s1", map: "maps/01.png", blocks: [{ type: "image", src: "maps/01.png" }] });
assert.strictEqual(headed.title, "宝箱");
assert.deepStrictEqual(headed.flags, ["story", "item"]);
assert.deepStrictEqual(headed.blocks, [{ type: "text", html: "" }]);
assert.strictEqual(headed.map, "");
assert.strictEqual(progress.headerCopyFields({ title: "子", parent: "p", flag: "story" }).parent, "p");
const headedSaved = progress.upsertRouteCard(progress.emptyCardBook(), null, "user-head", progress.headerCopyFields({ title: "子", parent: "p", flag: "story", section: "s1" }), "main", "ch01", ["p", "user-head"], []);
assert.deepStrictEqual(headedSaved.custom["user-head"].blocks, [{ type: "text", html: "" }]);
assert.strictEqual(headedSaved.custom["user-head"].parent, "p");
assert.ok(!headedSaved.custom["user-head"].checks);
const copyItems = [
  { id: "p" },
  { id: "c", parent: "p" },
  { id: "g", parent: "c" },
  { id: "s", parent: "p" }
];
const copyOrder = ["p", "c", "g", "s"];
const childCopy = progress.planCardCopy(copyOrder, copyItems, "c", true);
assert.strictEqual(childCopy.parents.c, "p");
assert.deepStrictEqual(childCopy.sources, ["c", "g"]);
assert.strictEqual(childCopy.anchor, 3);
const headerChild = progress.planCardCopy(copyOrder, copyItems, "c", false);
assert.strictEqual(headerChild.parents.c, "p");
assert.deepStrictEqual(headerChild.sources, ["c"]);
assert.strictEqual(headerChild.anchor, 3);
const parentCopy = progress.planCardCopy(copyOrder, copyItems, "p", true);
assert.strictEqual(parentCopy.parents.p, "");
assert.deepStrictEqual(parentCopy.sources, ["p", "c", "s"]);
assert.strictEqual(parentCopy.anchor, 1);
const nest = progress.nestMany(["b", "c"], [
  { id: "a" },
  { id: "b" },
  { id: "c" },
  { id: "d", parent: "a" }
], "a");
assert.deepStrictEqual(nest.order, ["a", "d", "b", "c"]);
assert.deepStrictEqual(nest.parents, { b: "a", c: "a" });
const nestedParent = progress.nestMany(["p"], [{ id: "p" }, { id: "k", parent: "p" }, { id: "t" }], "t");
assert.strictEqual(nestedParent.parents.p, "t");
assert.ok(nestedParent.order.indexOf("p") >= 0);
assert.strictEqual(progress.nestMany(["p"], [{ id: "t" }, { id: "c", parent: "t" }, { id: "p" }, { id: "k", parent: "p" }], "c"), null);
assert.strictEqual(progress.cardDepth([{ id: "p" }, { id: "c", parent: "p" }, { id: "g", parent: "c" }], "g"), 2);
assert.strictEqual(progress.cardSpan([{ id: "p" }, { id: "c", parent: "p" }, { id: "g", parent: "c" }], "p"), 2);
const movedGrand = progress.groupMovePlan(
  [{ id: "p", section: "s1" }, { id: "c", section: "s1", parent: "p" }, { id: "g", section: "s1", parent: "c" }],
  ["g"],
  { same: false, sourceOrder: ["p", "c", "g"], destOrder: ["p2", "c2"], extraItems: [{ id: "p2", section: "s2" }, { id: "c2", section: "s2", parent: "p2" }], beforeId: "c2", after: true, sectionId: "s2", neighborParent: "p2", mode: "card" }
);
assert.strictEqual(movedGrand.parents.g, "p2");
assert.strictEqual(movedGrand.sections.g, "s2");
assert.deepStrictEqual(movedGrand.order, ["p2", "c2", "g"]);
const nestGrand = progress.groupMovePlan(
  [{ id: "g", section: "s1", parent: "c" }],
  ["g"],
  { same: false, sourceOrder: ["g"], destOrder: ["p2", "c2"], extraItems: [{ id: "p2", section: "s2" }, { id: "c2", section: "s2", parent: "p2" }], beforeId: "c2", after: true, sectionId: "s2", mode: "nest", nestUnder: "c2" }
);
assert.strictEqual(nestGrand.parents.g, "c2");
assert.strictEqual(nestGrand.sections.g, "s2");
const savedSections = progress.saveSections(progress.emptyCardBook(), "main:ch01", [
  { id: "a", title: "子" },
  { id: "b", title: "孫", parent: "a" },
  { id: "c", title: "ひ孫", parent: "b" },
  { id: "d", title: "迷子", parent: "missing" }
]);
const savedList = savedSections.chapters["main:ch01"].sections;
assert.strictEqual(savedList[1].parent, "a");
assert.strictEqual(savedList[2].parent, undefined);
assert.strictEqual(savedList[3].parent, undefined);
const sectionRows = [
  { id: "a", title: "A" },
  { id: "a1", title: "A1", parent: "a" },
  { id: "b", title: "B" },
  { id: "c", title: "C" }
];
const sectionNest = progress.planSectionMove(sectionRows, sectionRows, "c", { same: true, targetId: "b", mode: "nest" });
assert.strictEqual(sectionNest.dest.find(item => item.id === "c").parent, "b");
assert.ok(sectionNest.dest.findIndex(item => item.id === "c") > sectionNest.dest.findIndex(item => item.id === "b"));
assert.strictEqual(progress.planSectionMove(sectionRows, sectionRows, "a", { same: true, targetId: "b", mode: "nest" }), null);
assert.strictEqual(progress.planSectionMove(sectionRows, sectionRows, "c", { same: true, targetId: "a1", mode: "nest" }), null);
const sectionOut = progress.planSectionMove(sectionNest.dest, sectionNest.dest, "c", { same: true, targetId: "b", mode: "insert", after: true, unnest: true });
assert.strictEqual(sectionOut.dest.find(item => item.id === "c").parent, undefined);
const sectionShift = progress.planSectionMove(sectionRows, sectionRows, "c", { same: true, targetId: "a", mode: "insert", after: false });
assert.strictEqual(sectionShift.dest[0].id, "c");
assert.ok(!appSource.includes("data-section-grand"));
assert.ok(!appSource.includes("data-card-add-child"));
assert.ok(appSource.includes("data-section-drag"));
const childClosed = progress.foldChildDetails({ p: false, "kids:p": false }, "p", { p: ["c"], c: ["g"] });
assert.strictEqual(childClosed.p, false);
assert.strictEqual(childClosed["kids:p"], false);
assert.strictEqual(childClosed.c, true);
assert.strictEqual(childClosed.g, true);
const childToggle = progress.toggleChildDetails({ p: false, "kids:p": false, c: true, g: true }, "p", { p: ["c"], c: ["g"] });
assert.strictEqual(childToggle.closed, false);
assert.strictEqual(childToggle.flags.c, false);
assert.strictEqual(childToggle.flags.g, false);
assert.strictEqual(childToggle.flags.p, false);
assert.strictEqual(childToggle.flags["kids:p"], false);
const childClose = progress.toggleChildDetails(childToggle.flags, "p", { p: ["c"], c: ["g"] });
assert.strictEqual(childClose.closed, true);
assert.strictEqual(childClose.flags.c, true);
assert.deepStrictEqual(progress.achieveTagList({}), ["trophy", "deadline", "request", "item"]);
assert.deepStrictEqual(progress.achieveTagList({ achieveTags: ["trophy", "nope"] }, ["trophy", "story"]), ["trophy"]);
assert.strictEqual(progress.hasAchievementTag({ flags: ["story", "request"] }, progress.DEFAULT_ACHIEVE_TAGS), true);
assert.strictEqual(progress.hasAchievementTag({ flag: "story" }, progress.DEFAULT_ACHIEVE_TAGS), false);
const counted = [{ id: "a", flags: ["trophy"] }, { id: "b", flag: "story" }].filter(item => progress.hasAchievementTag(item, progress.DEFAULT_ACHIEVE_TAGS));
assert.deepStrictEqual(progress.summarize(counted, { a: true }, []), { total: 1, done: 1, openBand: 0 });
const tagsBefore = JSON.stringify({ book: progress.emptyCardBook() });
const tagsAfter = JSON.stringify({ book: Object.assign(progress.emptyCardBook(), { achieveTags: ["trophy"] }) });
assert.strictEqual(progress.toHalfWidth("Ａ１！　、。「」・"), "A1!　、。「」・");
assert.strictEqual(progress.toHalfWidth("カタカナ"), "カタカナ");
assert.strictEqual(progress.toHalfWidth("かｋ"), "かk");
let placeBook = progress.rememberPlace(progress.emptyCardBook(), "しんじゅく", 10);
placeBook = progress.rememberPlace(placeBook, "シンジュク", 30);
assert.strictEqual(Object.keys(placeBook.places).length, 1);
assert.strictEqual(placeBook.places[progress.placeKey("しんじゅく")].name, "シンジュク");
assert.strictEqual(placeBook.places[progress.placeKey("しんじゅく")].usedAt, 30);
placeBook = progress.rememberPlace(placeBook, "スラム", 20);
assert.strictEqual(progress.suggestPlaces(placeBook.places, "")[0].name, "シンジュク");
assert.strictEqual(progress.suggestPlaces(placeBook.places, "しん").length, 1);
assert.strictEqual(progress.suggestPlaces(placeBook.places, "スラ").length, 1);
placeBook = progress.rememberPlace(placeBook, "ＡＢＣ通り", 40);
assert.strictEqual(progress.suggestPlaces(placeBook.places, "abc").length, 1);
assert.strictEqual(progress.suggestPlaces(placeBook.places, "", 2).length, 2);
const placed = progress.upsertRouteCard(progress.emptyCardBook(), null, "user-place", Object.assign(progress.headerCopyFields({ title: "店", flag: "story" }), { location: "スラム" }), "main", "ch01", ["user-place"], []);
assert.strictEqual(placed.custom["user-place"].location, "スラム");
assert.ok(progress.routeModuleSource({ main: [{ chapterId: "ch01", items: [{ id: "a", title: "店", flag: "story", detail: "d", location: "スラム" }] }] }).includes("location"));
const placeBase = { id: "c1", title: "親", detail: "本文", flag: "story" };
const placeRoute = { main: [{ chapterId: "ch01", sections: [{ id: "s", title: "区分" }], items: [placeBase, { id: "c2", title: "子", detail: "子", flag: "story", parent: "c1", section: "s" }] }] };
const placeDefs = [{ id: "ch01", title: "Chapter 1" }];
const placeSaved = progress.upsertRouteCard(progress.emptyCardBook(), placeBase, "c1", {
  title: "親", detail: "本文", flag: "story", flags: ["story"], location: "壱番魔晄炉"
}, "main", "ch01", ["c1", "c2"], ["c1", "c2"]);
assert.strictEqual(placeSaved.patches.c1.location, "壱番魔晄炉");
const placeChild = progress.upsertRouteCard(placeSaved, placeRoute.main[0].items[1], "c2", {
  title: "子", detail: "子", flag: "story", flags: ["story"], parent: "c1", section: "s", location: "七番街"
}, "main", "ch01", ["c1", "c2"], ["c1", "c2"]);
const placeMerged = progress.mergeTrack(placeRoute, placeDefs, placeChild, "main");
assert.strictEqual(placeMerged[0].items.find(item => item.id === "c1").location, "壱番魔晄炉");
assert.strictEqual(placeMerged[0].items.find(item => item.id === "c2").location, "七番街");
const placeCustom = progress.upsertRouteCard(progress.emptyCardBook(), null, "made", {
  title: "追加", detail: "", flag: "story", flags: ["story"], location: "スラム", section: "s"
}, "main", "ch01", ["made"], []);
assert.strictEqual(progress.mergeTrack({ main: [{ chapterId: "ch01", sections: [], items: [] }] }, placeDefs, placeCustom, "main")[0].items[0].location, "スラム");
const placeRound = progress.acceptBundle({ app: progress.APP, cards: placeChild });
assert.strictEqual(progress.mergeTrack(placeRoute, placeDefs, placeRound.cards, "main")[0].items.find(item => item.id === "c1").location, "壱番魔晄炉");
const questBaseItem = { id: "q1", name: "依頼", detail: "内容" };
const questSaved = progress.upsertCatalogCard(progress.emptyCardBook(), questBaseItem, "q1", {
  name: "依頼", detail: "内容", location: "ウォールマーケット"
}, "quests", ["q1"], ["q1"]);
assert.strictEqual(progress.mergeCatalog({ items: [questBaseItem] }, questSaved, "quests")[0].location, "ウォールマーケット");
const questCustom = progress.upsertCatalogCard(progress.emptyCardBook(), null, "qnew", {
  name: "新しい依頼", detail: "説明", location: "神羅ビル"
}, "quests", ["qnew"], []);
assert.strictEqual(progress.mergeCatalog({ items: [] }, questCustom, "quests")[0].location, "神羅ビル");
["app.js", "card-edit.js", "edit-mode.js"].forEach(file => {
  const source = require("fs").readFileSync(require("path").join(__dirname, file), "utf8");
  ["input", "keydown", "paste"].forEach(name => {
    let from = 0;
    const token = 'addEventListener("' + name + '"';
    while (source.indexOf(token, from) >= 0) {
      const start = source.indexOf(token, from);
      const next = source.indexOf("addEventListener(", start + token.length);
      const end = next < 0 ? start + token.length : next;
      assert.ok(!source.slice(start, end).includes("toHalfWidth"), file + " " + name);
      from = start + token.length;
    }
  });
});
const enemyBase = [{ id: "e001", name: "警備兵", kind: "normal", tactic: "近い" }];
const enemyMerged = progress.mergeEnemies(enemyBase, { enemyEdits: { patches: { e001: { name: "兵" } }, deleted: {}, custom: { e9: { id: "e9", name: "追加", kind: "boss" } }, order: ["e9", "e001"] } });
assert.strictEqual(enemyMerged[0].name, "追加");
assert.strictEqual(enemyMerged[1].name, "兵");
assert.strictEqual(enemyMerged[1].tactic, "近い");
assert.strictEqual(progress.mergeEnemies(enemyBase, { enemyEdits: { deleted: { e001: true }, patches: {}, custom: {}, order: [] } }).length, 0);
assert.ok(progress.validateEnemies([]).some(line => line.includes("空")));
const colored = progress.saveSections(progress.emptyCardBook(), "main:ch01", [{ id: "s", title: "見出し", note: "小", map: "", bg: "#abc", border: "rgb(1, 2, 3)" }]);
assert.strictEqual(colored.chapters["main:ch01"].sections[0].bg, "#aabbcc");
assert.strictEqual(colored.chapters["main:ch01"].sections[0].border, "#010203");
assert.strictEqual(colored.chapters["main:ch01"].sections[0].note, "小");
assert.strictEqual(progress.describeEdit(tagsBefore, tagsAfter), "達成表示するタグ");
assert.ok(progress.plainFromBlocks(listed).includes("第一段階で使用するアクション"));
const historyBefore = JSON.stringify({ book: progress.emptyCardBook() });
const historyDeleted = JSON.stringify({ book: progress.removeCard(progress.emptyCardBook(), "card-a") });
assert.strictEqual(progress.describeEdit(historyBefore, historyDeleted), "カード削除");
const historyAdded = progress.emptyCardBook();
historyAdded.custom.card = { kind: "route", id: "card", title: "追加" };
assert.strictEqual(progress.describeEdit(historyBefore, JSON.stringify({ book: historyAdded })), "カード追加");
const historyOrder = progress.emptyCardBook();
historyOrder.chapters["main:ch01"] = { order: ["b", "a"], known: ["a", "b"] };
const historyOrderNext = progress.emptyCardBook();
historyOrderNext.chapters["main:ch01"] = { order: ["a", "b"], known: ["a", "b"] };
assert.strictEqual(progress.describeEdit(JSON.stringify({ book: historyOrder }), JSON.stringify({ book: historyOrderNext })), "並べ替え");
const historyMap = progress.emptyCardBook();
historyMap.patches.card = { map: "maps/01.png" };
assert.strictEqual(progress.describeEdit(historyBefore, JSON.stringify({ book: historyMap })), "地図");
const historyReset = progress.emptyCardBook();
historyReset.deleted.card = true;
assert.strictEqual(progress.describeEdit(JSON.stringify({ book: historyReset }), historyBefore), "編集をすべて戻す");
let edits = progress.emptyEditHistory(2);
edits = progress.pushEditHistory(edits, { before: "1", after: "2", label: "カード削除" }, 1000);
edits = progress.pushEditHistory(edits, { before: "2", after: "3", label: "並べ替え" }, 2000);
edits = progress.pushEditHistory(edits, { before: "3", after: "4", label: "本文" }, 3000);
assert.strictEqual(edits.undo.length, 2);
assert.strictEqual(edits.undo[0].label, "並べ替え");
const undone = progress.undoEditHistory(edits);
assert.strictEqual(undone.entry.label, "本文");
assert.strictEqual(undone.entry.before, "3");
const redone = progress.redoEditHistory(undone.history);
assert.strictEqual(redone.entry.after, "4");
const branched = progress.pushEditHistory(undone.history, { before: "3", after: "9", label: "タグ" }, 4000);
assert.strictEqual(branched.redo.length, 0);
const typed = progress.pushEditHistory(progress.pushEditHistory(progress.emptyEditHistory(), { before: "a", after: "ab", label: "ボタン名", coalesce: true }, 5000), { before: "a", after: "abc", label: "ボタン名", coalesce: true }, 5400);
assert.strictEqual(typed.undo.length, 1);
assert.strictEqual(typed.undo[0].after, "abc");
assert.strictEqual(progress.pushEditHistory(progress.emptyEditHistory(), { before: "same", after: "same", label: "編集" }).undo.length, 0);
const sized = progress.normalizeBlocks([{ type: "image", src: "https://example.com/a.png", pct: 33, width: "m", align: "left" }]);
assert.strictEqual(sized[0].pct, 35);

assert.deepStrictEqual(progress.suggestMatches([
  { no: "001", name: "警備兵" },
  { no: "002", name: "上級警備兵" },
  { no: "015", name: "ガードハウンド" }
], "警備", 8).map(item => item.no), ["001", "002"]);
assert.strictEqual(progress.statForMode({ easy: "10", normal: "20", hard: "30" }, "hard").value, "30");
assert.strictEqual(progress.statForMode({ normal: "20" }, "hard").note, "NORMALの値");
assert.strictEqual(progress.normalizeCardBook({ difficulty: "hard" }).difficulty, "hard");
const cardEdit = require("fs").readFileSync(require("path").join(__dirname, "card-edit.js"), "utf8");
assert.ok(cardEdit.includes("refreshEnemyPick"));
assert.ok(cardEdit.includes("compositionstart"));
assert.ok(!cardEdit.includes("editing.enemyQuery = query.value; paintBattle()"));

const appSrc = require("fs").readFileSync(require("path").join(__dirname, "app.js"), "utf8");
const editSrc = require("fs").readFileSync(require("path").join(__dirname, "card-edit.js"), "utf8");
assert.ok(appSrc.includes("storage.tabScroll"));
assert.ok(appSrc.includes("scrollRestoration"));
assert.ok(appSrc.includes("localStorage.setItem(TAB_SCROLL_KEY"));
assert.ok(appSrc.includes("data-section-insert"));
assert.ok(appSrc.includes("チャプターを追加しますが、よろしいですか？"));
assert.ok(appSrc.includes("confirm-cancel"));
{
  const addAt = appSrc.indexOf('closest("[data-chapter-add]")');
  const insertAt = appSrc.indexOf("GuideProgress.insertChapter");
  assert.ok(addAt >= 0 && insertAt > addAt);
  assert.ok(appSrc.slice(addAt, insertAt).includes("askChapterAdd"));
}
assert.ok(editSrc.includes("id=\"tag-pop\"") || editSrc.includes('pop.id = "tag-pop"'));

assert.ok(require("fs").readFileSync(require("path").join(__dirname, "card-edit.js"), "utf8").includes('return [{ type: "text", html: "" }]'));
assert.ok(editSrc.includes('data-rt-menu="${kind}"'));
assert.ok(editSrc.includes('richMenu("size"'));
assert.ok(editSrc.includes('richMenu("font"'));
{
  const chapterFn = editSrc.slice(editSrc.indexOf("function openChapterEdit"), editSrc.indexOf("function saveChapterEdit"));
  const sectionFn = editSrc.slice(editSrc.indexOf("function openSectionEdit"), editSrc.indexOf("function saveSectionEdit"));
  assert.ok(chapterFn.includes('label: "メイン"'));
  assert.ok(!chapterFn.includes('label: "MAP"'));
  assert.ok(sectionFn.includes('label: "メイン"') && sectionFn.includes('label: "MAP"') && sectionFn.includes("mapFields"));
  assert.ok(editSrc.includes("chapterEditorTab"));
  assert.ok(editSrc.includes('field("画像ライブラリ"'));
  assert.ok(!editSrc.includes('field("掲載元の地図"') && !editSrc.includes('field("保存した地図"') && !editSrc.includes('field("地図の画像"'));
  assert.ok(editSrc.includes('name="mapUrl"'));
}
assert.ok(appSrc.includes("＋ カードを追加"));
assert.ok(appSrc.includes("data-card-section"));
assert.ok(editSrc.includes('add.getAttribute("data-card-section")'));
assert.ok(editSrc.includes('label: "その他"') || editSrc.includes('id: "other", label: "その他"'));
assert.ok(editSrc.includes("function showRich"));
assert.ok(editSrc.includes("blk-text"));
assert.ok(editSrc.includes("選択中のブロックをまとめてテンプレとして保存します"));
assert.ok(editSrc.includes("テンプレから追加"));
assert.ok(editSrc.includes("先頭アイコンを設定"));
assert.ok(editSrc.includes("番号を振る"));
assert.ok(editSrc.includes("data-list-numbered"));
assert.ok(editSrc.includes("まとまり（"));
assert.ok(editSrc.includes("件のブロックをまとめました"));
assert.ok(editSrc.includes("templatePickPaths"));
assert.ok(!editSrc.includes('window.alert("同じ階層のブロックを選んでください。")'));
const many = progress.normalizeBlocks(Array.from({ length: 30 }, (_, index) => ({ type: "text", html: String(index) })));
assert.strictEqual(many.length, 30);
assert.deepStrictEqual(progress.normalizeFlow(["s:enemies", "b:0", "b:1"], 2, ["enemies"]), ["s:enemies", "b:0", "b:1"]);
assert.strictEqual(progress.normalizeFlow(["b:0", "b:1", "s:enemies"], 2, ["enemies"]), null);
const keptFlow = progress.validateRouteFields({
  title: "t",
  detail: "d",
  flag: "battle",
  flags: ["battle"],
  enemies: ["e001"],
  blocks: [{ type: "text", html: "本文" }],
  flow: ["s:enemies", "b:0"]
}, ["battle"], []);
assert.deepStrictEqual(keptFlow.value.flow, ["s:enemies", "b:0"]);
const flowBase = { id: "c", title: "t", detail: "d", flag: "battle", enemies: ["e001"] };
const flowRoute = { main: [{ chapterId: "ch01", items: [flowBase] }] };
const flowDefs = [{ id: "ch01", title: "Chapter 1" }];
const flowBook = progress.upsertRouteCard(progress.emptyCardBook(), flowBase, "c", keptFlow.value, "main", "ch01", ["c"], ["c"]);
assert.deepStrictEqual(progress.mergeTrack(flowRoute, flowDefs, flowBook, "main")[0].items[0].flow, ["s:enemies", "b:0"]);
const cleared = progress.validateRouteFields({ title: "t", detail: "d", flag: "story", blocks: [{ type: "text", html: "本文" }], flow: null }, ["story"], []);
assert.strictEqual(cleared.value.flow, null);
const clearedBook = progress.upsertRouteCard(flowBook, Object.assign({}, flowBase, { flow: ["s:enemies", "b:0"] }), "c", cleared.value, "main", "ch01", ["c"], ["c"]);
assert.strictEqual(progress.mergeTrack(flowRoute, flowDefs, clearedBook, "main")[0].items[0].flow, undefined);
assert.ok(editSrc.includes("block-drag-ghost"));
assert.ok(editSrc.includes("data-pick-icon"));
assert.ok(appSource.includes("icon-badge-add"));
{
  const base = { id: "c", title: "t", detail: "d", flag: "story" };
  const route = { main: [{ chapterId: "ch01", items: [base] }] };
  const defs = [{ id: "ch01", title: "Chapter 1" }];
  ["story,item", "item,story"].forEach(order => {
    const flags = order.split(",");
    const book = progress.upsertRouteCard(progress.emptyCardBook(), base, "c", {
      title: "t", detail: "d", flag: flags[0], flags, items: [{ id: "potion", qty: 2 }, { name: "５０ギル", qty: 1 }]
    }, "main", "ch01", ["c"], ["c"]);
    const card = progress.mergeTrack(route, defs, book, "main")[0].items[0];
    assert.deepStrictEqual(card.flags, flags);
    assert.ok(card.items.some(link => link.id === "potion" && link.qty === 2));
    assert.ok(card.items.some(link => link.name === "50ギル" && link.qty === 1));
  });
  const trophyBook = progress.upsertRouteCard(progress.emptyCardBook(), base, "c", {
    title: "t", detail: "d", flag: "story", flags: ["story", "trophy"], trophy: "trophy-ch01"
  }, "main", "ch01", ["c"], ["c"]);
  assert.strictEqual(progress.mergeTrack(route, defs, trophyBook, "main")[0].items[0].trophy, "trophy-ch01");
  const names = ["quests", "trophies", "summons", "materia", "weapons", "keyItems", "consumables", "accessories", "armor"];
  const catalogs = {};
  names.forEach(name => { catalogs[name] = { items: [{ id: name + "-1", name: "n", detail: "d" }] }; });
  const freeErrors = progress.validateExportBundle({
    main: [{ chapterId: "ch01", items: [{ id: "c", items: [{ name: "50ギル", qty: 1 }, { id: "missing-item", qty: 1 }] }] }]
  }, catalogs, catalogs);
  assert.ok(freeErrors.some(line => line.includes("missing-item")));
  assert.ok(!freeErrors.some(line => line.includes("50ギル")));
}
{
  const saveRoute = editSrc.slice(editSrc.indexOf("function saveRoute"), editSrc.indexOf("function saveCatalog"));
  const validateCall = saveRoute.slice(saveRoute.indexOf("validateRouteFields("), saveRoute.indexOf(", flagIds"));
  assert.ok(validateCall.includes("location: data.get(\"location\")"));
  assert.ok(editSrc.includes("data-map-preset"));
  assert.ok(editSrc.includes("登録された地図"));
}
assert.ok(!editSrc.includes('<select data-rt="size">'));
assert.ok(!editSrc.includes('<select data-rt="font">'));
function mockFetch(handler) {
  return async (url, options) => {
    const hit = await handler(url, options || {});
    return { ok: hit.status < 300, status: hit.status, text: async () => JSON.stringify(hit.body) };
  };
}
const fs = require("fs");
const legacyBook = progress.normalizeCardBook({
  achieveTags: ["trophy", "item", "deadline", "missable"],
  places: { "いちばんがい": { name: "壱番街", usedAt: 5 } },
  patches: {
    "area-01-gate": {
      location: "壱番街",
      items: [{ name: "ポーション" }, { id: "cons-001", qty: 2 }],
      flags: ["item", "story"],
      blocks: [
        { type: "callout", html: "古い囲み" },
        { type: "columns", arrow: true, count: 2, widths: [50, 50], columns: [[{ type: "text", html: "左の手順" }], [{ type: "text", html: "右の手順" }]] },
        { type: "tiles", items: [{ src: "maps/01.png", label: "入口" }] },
        { type: "text", get html() { throw new Error("bad block"); } }
      ]
    }
  },
  custom: {
    "user-legacy-card": {
      kind: "route",
      trackId: "main",
      chapterId: "area-01",
      title: "入手(1)〜(400000)",
      detail: "古い詳細",
      flag: "item",
      section: "ch01-sec-1",
      location: "壱番街",
      blocks: [{ type: "callout", html: "<b>レガシー</b>" }]
    },
    "user-broken-card": {
      kind: "route",
      trackId: "main",
      chapterId: "area-01",
      flag: "story",
      get title() { throw new Error("bad card"); }
    }
  }
});
assert.strictEqual(legacyBook.achieveTags.indexOf("item") >= 0, true);
assert.ok(legacyBook.places[progress.placeKey("壱番街")]);
assert.ok(!JSON.stringify(legacyBook.patches["area-01-gate"].blocks).includes('"callout"'));
assert.ok(legacyBook.patches["area-01-gate"].blocks.some(block => block.type === "container"));
assert.ok(legacyBook.patches["area-01-gate"].blocks.some(block => block.type === "row"));
assert.strictEqual(legacyBook.custom["user-broken-card"].title, "このカードを表示できません。");
const started = Date.now();
const legacyRoute = progress.mergeTrack(guide.ROUTE, [{ id: "area-01", title: "はじまりの村" }], legacyBook, "main");
const first = legacyRoute.find(chapter => chapter.chapterId === "area-01");
assert.ok(first.items.some(item => item.id === "user-legacy-card"));
assert.ok(first.items.some(item => item.id === "user-broken-card" && item.title === "このカードを表示できません。"));
const headings = progress.templateHeadings(progress.displayItems(first.items, first.sections), progress.DEFAULT_TEMPLATES);
assert.ok(headings);
const pageHtml = progress.blockHtml(legacyBook.patches["area-01-gate"].blocks) + "\n" + first.items.map(item => progress.blockHtml(item.blocks && item.blocks.length ? item.blocks : progress.blocksFromDetail(item.detail))).join("\n");
assert.ok(pageHtml.includes("古い囲み"));
assert.ok(pageHtml.includes("左の手順"));
assert.ok(pageHtml.includes("レガシー"));
assert.ok(first.items.length >= 2);
assert.ok(Date.now() - started < 2000);
const sw = fs.readFileSync("sw.js", "utf8");
const activate = sw.slice(sw.indexOf('addEventListener("activate"'), sw.indexOf('addEventListener("message"'));
assert.ok(activate.includes("clients.claim"));
assert.ok(!activate.includes("client.navigate"));
assert.ok(sw.includes("client.navigate"));
assert.ok(sw.includes("ggs-sw"));
const boot = fs.readFileSync("index.html", "utf8");
assert.ok(boot.includes("ggsShowBootError"));
assert.ok(boot.includes("キャッシュを消して読み直す"));
assert.ok(boot.includes("caches.delete"));
assert.ok(boot.includes("unregister"));
assert.ok(!boot.includes("localStorage.clear"));
assert.ok(!boot.includes("localStorage.removeItem"));
assert.ok(boot.includes("content-visibility:auto"));
assert.ok(boot.includes("data/enemies.js?v=" + guide.GAME.cache));
assert.ok(boot.includes("edit-mode.js?v=" + guide.GAME.cache));
assert.ok(boot.includes("card-edit.js?v=" + guide.GAME.cache));
const rowHtml = progress.blockHtml([{ type: "row", children: [{ type: "text", html: "左" }, { type: "text", html: "右" }] }]);
assert.ok(rowHtml.includes("左") && rowHtml.includes("右"));
assert.ok(progress.blockHtml([{ type: "image", src: "images/a.png", caption: "" }]).includes('loading="lazy"'));
const cardSrc = fs.readFileSync("card-edit.js", "utf8");
assert.ok(cardSrc.includes('["row", "横並び"]'));
assert.ok(cardSrc.includes("data-make-table"));
assert.ok(cardSrc.includes("makeTable(3, 3)"));
assert.ok(!cardSrc.includes("表（3列）"));
assert.ok(!cardSrc.includes("横2列"));
const routeApp = fs.readFileSync("app.js", "utf8");
assert.ok(routeApp.includes("ensureEditors"));
assert.ok(routeApp.includes('class="deadline-note"'));
assert.ok(!routeApp.includes("deadline-badge"));
const deadlineHead = routeApp.slice(routeApp.indexOf('class="imeta"'), routeApp.indexOf("route-item-content"));
assert.ok(deadlineHead.includes("${deadlineNote}"));
assert.ok(!deadlineHead.includes("deadline-badge"));
assert.ok(deadlineHead.indexOf("</div>") < deadlineHead.indexOf("${deadlineNote}"));
assert.ok(routeApp.includes("flushBook"));
assert.ok(routeApp.includes("else if (narrowScreen()) releaseLazyChapter"));
const grid = {
  type: "table",
  widths: [34, 33, 33],
  heights: [0, 0, 0],
  rows: [
    { cells: [{ text: "A" }, { text: "B" }, { text: "C" }] },
    { cells: [{ text: "D" }, { text: "E" }, { text: "F" }] },
    { cells: [{ text: "G" }, { text: "H" }, { text: "I" }] }
  ]
};
progress.mergeSheetRange(grid, 0, 0, 1, 1);
assert.strictEqual(grid.rows[0].cells[0].rowspan, 2);
assert.strictEqual(grid.rows[0].cells[0].colspan, 2);
assert.ok(grid.rows[0].cells[0].text.includes("A") && grid.rows[0].cells[0].text.includes("E"));
assert.strictEqual(grid.rows[1].cells[0].skip, true);
assert.strictEqual(grid.rows[1].cells[1].skip, true);
assert.strictEqual(grid.rows[0].cells[2].text, "C");
const overlap = {
  rows: [
    { cells: [{ text: "1回戦", rowspan: 2 }, { text: "警備兵" }, { text: "2" }] },
    { cells: [{ skip: true }, { text: "ガードハウンド" }, { text: "1" }] }
  ]
};
progress.mergeSheetRange(overlap, 1, 0, 1, 1);
assert.strictEqual(overlap.rows[0].cells[0].rowspan, 2);
assert.strictEqual(overlap.rows[0].cells[0].colspan, 2);
assert.ok(overlap.rows[0].cells[0].text.includes("1回戦"));
assert.ok(overlap.rows[0].cells[0].text.includes("警備兵"));
assert.strictEqual(overlap.rows[0].cells[1].skip, true);
assert.strictEqual(overlap.rows[1].cells[1].skip, true);
const movedRows = {
  widths: [40, 30, 30],
  heights: [20, 30, 40],
  rows: [
    { cells: [{ text: "A", rowspan: 2 }, { text: "B" }] },
    { cells: [{ skip: true }, { text: "E" }] },
    { cells: [{ text: "G" }, { text: "H" }] }
  ]
};
progress.moveSheetRow(movedRows, 0, 2);
assert.strictEqual(movedRows.rows[0].cells[0].text, "G");
assert.strictEqual(movedRows.rows[1].cells[0].text, "A");
assert.strictEqual(movedRows.rows[1].cells[0].rowspan, 2);
assert.strictEqual(movedRows.rows[2].cells[0].skip, true);
assert.deepStrictEqual(movedRows.heights, [40, 20, 30]);
const movedCols = {
  widths: [50, 30, 20],
  rows: [
    { cells: [{ text: "A", colspan: 2 }, { skip: true }, { text: "C" }] },
    { cells: [{ text: "D" }, { text: "E" }, { text: "F" }] }
  ]
};
progress.moveSheetColumn(movedCols, 0, 2);
assert.strictEqual(movedCols.rows[0].cells[0].text, "C");
assert.strictEqual(movedCols.rows[0].cells[1].colspan, 2);
assert.strictEqual(movedCols.rows[0].cells[1].text, "A");
assert.strictEqual(movedCols.rows[0].cells[2].skip, true);
assert.deepStrictEqual(movedCols.widths, [20, 50, 30]);
const sheetSized = progress.normalizeBlocks([{ type: "table", heights: [0, 36], widths: [50, 50], rows: [{ cells: [{ text: "上" }, { text: "右" }] }, { cells: [{ text: "下" }, { text: "端" }] }] }]);
assert.strictEqual(sheetSized[0].heights[1], 36);
assert.ok(progress.blockHtml(sheetSized).includes("height:36px"));
assert.ok(progress.blockHtml(sheetSized).includes("blk-sheet"));
const edged = progress.absorbSheetEdge([50, 50], 100, 200, -40);
assert.ok(edged.width < 100 && edged.width >= 20);
assert.strictEqual(edged.widths.reduce((sum, n) => sum + n, 0), 100);
const wide = progress.normalizeBlocks([{ type: "table", width: 80, widths: [60, 40], rows: [{ cells: [{ text: "あ" }, { text: "い" }] }] }]);
assert.strictEqual(wide[0].width, 80);
assert.strictEqual(wide[0].wide, undefined);
assert.ok(progress.blockHtml(wide).includes('style="width:80%"'));
assert.ok(!progress.blockHtml(wide).includes("is-cardwide"));
const cardWide = progress.normalizeBlocks([{ type: "table", wide: true, widths: [50, 50], rows: [{ cells: [{ text: "あ" }, { text: "い" }] }] }]);
assert.strictEqual(cardWide[0].wide, true);
assert.ok(progress.blockHtml(cardWide).includes("is-cardwide"));
assert.ok(progress.blockHtml(cardWide).includes("--sheet-span:100"));
const cardWideBox = progress.blockHtml([{ type: "container", pad: 12, children: [{ type: "text", html: "見出し" }, { type: "table", wide: true, width: 80, widths: [50, 50], rows: [{ cells: [{ text: "あ" }, { text: "い" }] }] }] }]);
assert.ok(cardWideBox.includes("blk-box is-cardwide"));
assert.ok(cardWideBox.includes("--sheet-box:80"));
assert.ok(cardWideBox.includes("--sheet-span:80"));
assert.ok(progress.blockHtml([{ type: "column", children: [{ type: "table", wide: true, widths: [50, 50], rows: [{ cells: [{ text: "a" }, { text: "b" }] }] }] }]).includes("blk-stack is-cardwide"));
assert.ok(progress.blockHtml([{ type: "row", children: [{ type: "table", wide: true, widths: [50, 50], rows: [{ cells: [{ text: "a" }, { text: "b" }] }] }] }]).includes("blk-hrow is-cardwide"));
const pastColumn = progress.placeSheetEdge([50, 50], 100, false, 700, 1100, 200);
assert.strictEqual(pastColumn.wide, true);
assert.ok(pastColumn.width > 70 && pastColumn.width <= 100);
const stayColumn = progress.placeSheetEdge([50, 50], 80, false, 700, 1100, -20);
assert.strictEqual(stayColumn.wide, false);
assert.ok(stayColumn.width <= 100);
const atCard = progress.placeSheetEdge([50, 50], 100, true, 700, 1100, 400);
assert.strictEqual(atCard.wide, true);
assert.strictEqual(atCard.width, 100);
const fullWidth = progress.normalizeBlocks([{ type: "table", width: 140, widths: [50, 50], rows: [{ cells: [{ text: "" }, { text: "" }] }] }]);
assert.strictEqual(fullWidth[0].width, undefined);
assert.deepStrictEqual(progress.itemLinks([{ name: "手榴弾×2×2", qty: 2 }]), [{ name: "手榴弾", qty: 2 }]);
assert.deepStrictEqual(progress.itemLinks([{ name: "手榴弾×2" }]), [{ name: "手榴弾", qty: 2 }]);
assert.deepStrictEqual(progress.itemLinks([{ name: "ポーション", qty: 1 }, { id: "cons-001", qty: 2 }]), [
  { name: "ポーション", qty: 1 },
  { id: "cons-001", qty: 2 }
]);
assert.strictEqual(progress.itemQtySuffix(1), "");
assert.strictEqual(progress.itemQtySuffix(""), "");
assert.strictEqual(progress.itemQtySuffix(2), " ×2");
assert.strictEqual(progress.sheetCoveredHeight([20, 30, 40, 24], 1, 3), 94);
assert.strictEqual(progress.sheetCoveredHeight([0, 0, 0], 0, 3), 0);
const sheetSource = fs.readFileSync("card-edit.js", "utf8");
assert.ok(sheetSource.includes('data-row-index="${r}"'));
assert.ok(!sheetSource.includes('data-sheet-row="${r}"'));
assert.ok(sheetSource.includes("compositionstart"));
assert.ok(sheetSource.includes('event.key === "F2"'));
assert.ok(sheetSource.includes("th.sheet-rowhead{position:relative}"));
assert.ok(sheetSource.includes("sheetCellNode"));
assert.ok(sheetSource.includes("caretRangeFromPoint"));
assert.deepStrictEqual(progress.stripBakedQty("手榴弾 ×2 ×2"), { name: "手榴弾", baked: 2 });
const pageCss = fs.readFileSync("index.html", "utf8");
assert.ok(pageCss.includes("table.sheet.blk-sheet{min-width:0;width:100%;border:1px solid var(--line);border-collapse:collapse"));
assert.ok(pageCss.includes("container-type:inline-size"));
assert.ok(pageCss.includes(".deadline-note{width:100%;max-width:100%;margin:6px 0 0;"));
assert.ok(pageCss.includes(".imeta .tag{max-width:16em;min-width:0;overflow-wrap:anywhere}"));
assert.ok(pageCss.includes("1cqi"));
assert.ok(pageCss.includes("table.sheet.blk-sheet.is-cardwide{min-width:42rem}"));
assert.ok(sheetSource.includes("data-sheet-wide"));
assert.ok(sheetSource.includes("カード幅いっぱい"));
assert.ok(sheetSource.includes("placeSheetEdge"));
assert.ok(pageCss.includes("table.sheet.blk-sheet th,table.sheet.blk-sheet td{border:1px solid var(--line)"));
const editorCss = fs.readFileSync("card-edit.js", "utf8");
assert.ok(editorCss.includes(".blk-sheet-edit table.sheet td,.blk-sheet-edit table.sheet th{min-width:3em;padding:4px 6px;border:1px solid var(--line)"));
assert.ok(editorCss.includes("GuideProgress.itemQtySuffix"));
assert.ok(editorCss.includes("スクリーンショットを Ctrl+V で貼り付けできます"));
assert.ok(editorCss.includes("pastedImageFile"));
assert.ok(!/lando/i.test(require("fs").readFileSync(require("path").join(__dirname, "data/route.js"), "utf8")));
assert.ok(!/lando/i.test(require("fs").readFileSync(require("path").join(__dirname, "data/catalogs.js"), "utf8")));
assert.ok(!/lando/i.test(require("fs").readFileSync(require("path").join(__dirname, "data/enemies.js"), "utf8")));
assert.ok(!editorCss.includes('label + " ×" + link.qty'));

const nine = Array.from({ length: 9 }, (_, index) => "e" + index);
assert.strictEqual(progress.enemyLinks(nine).length, 9);
const freshCard = progress.upsertRouteCard(progress.emptyCardBook(), null, "card-new-1", {
  title: "新しいカード",
  detail: "本文",
  flag: "item",
  flags: ["item"],
  items: [{ name: "たいまつ", qty: 1 }],
  blocks: [{ type: "text", html: "本文" }],
  flow: ["s:items", "b:0"]
}, "main", "ch01", ["card-new-1"], []);
const freshMerged = progress.mergeTrack({ main: [{ chapterId: "ch01", items: [] }] }, [{ id: "ch01", title: "章" }], freshCard, "main");
assert.deepStrictEqual(freshMerged[0].items[0].flow, ["s:items", "b:0"]);
assert.strictEqual(freshMerged[0].items[0].title, "新しいカード");
let ampedCycle = "MATERIA&amp;EQUIPMENT";
for (let cycle = 0; cycle < 5; cycle += 1) ampedCycle = progress.sanitizeRich(ampedCycle);
assert.strictEqual(ampedCycle, "MATERIA&amp;EQUIPMENT");

function memoryStorage() {
  const map = new Map();
  return {
    getItem: key => map.has(key) ? map.get(key) : null,
    setItem: (key, value) => map.set(key, String(value)),
    removeItem: key => map.delete(key)
  };
}
globalThis.__ggsStorage = memoryStorage();
const projects = require("./projects.js");
assert.ok((projects.knownBundles.sample || []).includes("a024f3d022eb4de3d3d0b74a"));
const sampleId = "sample";
projects.savePack(sampleId, {
  version: 1,
  game: Object.assign({}, guide.GAME, { id: sampleId, title: "見本の冒険" }),
  route: guide.ROUTE,
  catalogs: guide.CATALOGS,
  enemies: guide.ENEMIES,
  mapFiles: [],
  templates: [],
  settings: {},
  imageFiles: []
});
projects.savePack = projects.savePack;
const index = { version: 1, activeId: sampleId, games: [{ id: sampleId, title: "見本の冒険" }] };
globalThis.__ggsStorage.setItem(projects.INDEX_KEY, JSON.stringify(index));
const made = projects.createGame("rpg", "試験のRPG");
assert.notStrictEqual(made, sampleId);
assert.ok(projects.loadPack(made).game.tracks.some(track => track.id === "main"));
assert.ok(projects.loadPack(made).game.enemyFields.some(field => field.id === "hp"));
assert.ok(projects.switchGame(made));
assert.strictEqual(projects.activeId(), made);
projects.addTrack(made, "外伝");
projects.addChapter(made, "main", "海辺");
projects.addFlag(made, "収集");
projects.addItemCategory(made, "食材");
projects.addEnemyField(made, "属性");
projects.renameGame(made, "試験のRPG改");
const editedPack = projects.loadPack(made);
assert.strictEqual(editedPack.game.title, "試験のRPG改");
assert.ok(editedPack.game.tracks.some(track => track.label === "外伝"));
assert.ok(editedPack.game.chapters.main.some(chapter => chapter.title === "海辺"));
assert.ok(editedPack.game.flags.some(flag => flag.label === "収集"));
assert.ok(editedPack.game.hubs.find(hub => hub.kind === "items").sections.some(section => section.label === "食材"));
assert.ok(editedPack.game.enemyFields.some(field => field.label === "属性"));
const removedChapter = editedPack.game.chapters.main[0].id;
const beforeRoute = JSON.stringify(editedPack.route);
projects.removeChapter(made, "main", removedChapter);
const afterRemove = projects.loadPack(made);
assert.ok(!afterRemove.game.chapters.main.some(chapter => chapter.id === removedChapter));
assert.ok(JSON.stringify(afterRemove.route).length >= beforeRoute.length - 80);
const copied = projects.duplicateGame(made);
assert.ok(copied && copied !== made);
assert.strictEqual(projects.loadPack(copied).game.tracks.length, projects.loadPack(made).game.tracks.length);
const numberedCards = { version: 1, patches: { "card-a": { blocks: [{ type: "list", heading: "手順", items: ["東", "西"], columns: 1, numbered: true }] } } };
const exported = projects.exportPackage(made, { state: { version: 1, checks: { "card-a": true }, updatedAt: null }, cards: numberedCards });
assert.strictEqual(exported.app, "game-guide-studio");
assert.strictEqual(exported.kind, "game");
assert.strictEqual(exported.cards.patches["card-a"].blocks[0].numbered, true);
const numberedZip = zip.zipStore([{ name: "game.json", bytes: new TextEncoder().encode(JSON.stringify(exported)) }]);
const numberedFromZip = JSON.parse(new TextDecoder().decode(zip.unzip(numberedZip).find(entry => entry.name === "game.json").bytes));
assert.strictEqual(numberedFromZip.cards.patches["card-a"].blocks[0].numbered, true);
const importedId = projects.importPackage(exported);
assert.ok(importedId && importedId !== made);
const importedPack = projects.loadPack(importedId);
assert.strictEqual(importedPack.game.title, "試験のRPG改");
assert.strictEqual(JSON.parse(globalThis.__ggsStorage.getItem(projects.storageFor(importedId).state)).checks["card-a"], true);
const importedCards = JSON.parse(globalThis.__ggsStorage.getItem(projects.storageFor(importedId).cardEdits));
assert.strictEqual(importedCards.patches["card-a"].blocks[0].numbered, true);
assert.strictEqual(progress.normalizeCardBook(importedCards).patches["card-a"].blocks[0].numbered, true);
assert.ok(projects.loadPack(sampleId), "見本は残る");
const doomed = projects.createGame("blank", "消すゲーム");
const result = projects.deleteGame(doomed);
assert.strictEqual(result.ok, true);
assert.strictEqual(projects.loadPack(doomed), null);
assert.ok(projects.loadPack(sampleId));
assert.ok(projects.loadPack(made));
assert.strictEqual(projects.importPackage({ app: "ff7r-guide", state: { checks: { a: true } } }), "");
assert.ok(projects.isGamePackage({ app: "ff7r-guide", kind: "game", game: { title: "古いガイド" }, route: { main: [] } }));
const bundled = guide.BUNDLED_GAMES && guide.BUNDLED_GAMES[0];
assert.ok(bundled && bundled.game.id === "zelda2");
assert.strictEqual(guide.BUNDLED_GAMES.length, 4);
{
  const pack = guide.BUNDLED_GAMES.find(p => p.game.id === "zelda-oracles");
  const maps = new Set(pack.game.maps.map(m => m.id));
  const cards = Object.values(pack.route).flat().flatMap(ch => ch.items);
  assert.strictEqual(cards.length, 414);
  assert.strictEqual(new Set(cards.map(c => c.id)).size, cards.length);
  assert.strictEqual(pack.catalogs.rings.items.length, 64);
  assert.strictEqual(pack.catalogs.quests.items.length, 20);
  assert.strictEqual(pack.game.tracks.length, 4);
  assert.strictEqual(maps.size, 44);
  assert.strictEqual(pack.mapFiles.length, maps.size);
  assert.ok(guide.GAME.cacheFiles.includes("./data/zelda-oracles.js"));
  for (const c of cards) assert.ok(maps.has(c.map), c.id);
  for (const m of pack.mapFiles) {
    assert.ok(maps.has(m.id) && cards.some(c => c.map === m.id), m.id);
    assert.ok(guide.GAME.cacheFiles.includes("./" + m.file), m.file);
    const bytes = require("fs").readFileSync(require("path").join(__dirname, m.file));
    assert.strictEqual(bytes.toString("ascii", 8, 12), "WEBP");
  }
  assert.strictEqual(progress.mapSegments("oracles-p", pack.game.maps).length, 16);
  assert.strictEqual(cards.filter(c => c.id.endsWith("-key")).length, 32);
  assert.deepStrictEqual(Array.from(progress.mapSegments("oracles-pj7", pack.game.maps)), ["oracles-j7", "oracles-pj7"]);
  for (const track of ["ages-linked", "ages-hero"]) {
    const items = pack.route[track].flatMap(ch => ch.items);
    const sea = items.findIndex(c => c.id.endsWith("-sea"));
    const books = items.findIndex(c => c.map === "oracles-book");
    assert.ok(sea >= 0 && sea < books && books < items.findIndex(c => c.map === "oracles-pj7"));
    assert.strictEqual(items[books].blocks.find(b => b.type === "table").rows.length, 7);
  }
  assert.strictEqual(progress.mapTabLabel("oracles-p", pack.game.maps), "昔");
  assert.strictEqual(progress.mapSegments("oracles-j6", pack.game.maps).length, 1);
}
assert.ok(guide.BUNDLED_GAMES.some(pack => pack.game && pack.game.id === "ff-resonance"));
assert.ok(guide.BUNDLED_GAMES.some(pack => pack.game && pack.game.id === "zelda2-video" && pack.game.title === "リンクの冒険（動画ルート）"));
const videoPack = guide.BUNDLED_GAMES.find(pack => pack.game && pack.game.id === "zelda2-video");
assert.strictEqual((videoPack.route.main || []).length, 16);
assert.strictEqual((videoPack.route.main || []).reduce((count, row) => count + ((row.items || []).length), 0), 60);
const videoPalace = (videoPack.route.main || []).flatMap(row => row.items || []).find(item => item.id === "z2v-02-enter");
assert.strictEqual(videoPalace.map, "z2-palace-1-a");
const videoSaved = progress.validateRouteFields(videoPalace, ["story", "item", "battle", "deadline", "request", "optional", "trophy"], [], videoPack.game.maps);
assert.ok(!videoSaved.error, videoSaved.error);
assert.strictEqual(videoSaved.value.map, "z2-palace-1-a");
assert.strictEqual(progress.mapSegments("z2-palace-1-a", videoPack.game.maps).slice(0, 4).join(","), "z2-palace-1-a,z2-palace-1-b,z2-palace-1-c,z2-palace-1-d");
const videoCaves = progress.mapSegments("z2-dm-cave-11", videoPack.game.maps);
assert.strictEqual(videoCaves[0], "z2-death");
assert.deepStrictEqual(videoCaves.filter(id => id.startsWith("z2-dm-cave-")), deathCaves);
assert.deepStrictEqual(progress.mapSegments("z2-dm-rock-g", videoPack.game.maps), ["z2-dm-rock-a", "z2-dm-rock-b", "z2-dm-rock-c", "z2-dm-rock-d", "z2-dm-rock-e", "z2-dm-rock-f", "z2-dm-rock-g", "z2-dm-rock-under", "z2-dm-rock"]);
assert.deepStrictEqual(progress.mapSegments("z2-west", videoPack.game.maps), ["z2-west", "z2-legend"]);
assert.strictEqual(progress.mapTabLabel("z2-dm-cave-06", videoPack.game.maps), "洞窟6");
assert.strictEqual(progress.mapTabLabel("z2-dm-cave-11", videoPack.game.maps), "洞窟11");
assert.strictEqual(progress.mapTabLabel("z2-dm-rock", videoPack.game.maps), "全体");
assert.strictEqual(progress.mapTabLabel("z2-dm-rock-g", videoPack.game.maps), "G");
assert.strictEqual(progress.mapTabLabel("z2-dm-rock-under", videoPack.game.maps), "器の洞窟");
assert.strictEqual(progress.mapTabLabel("z2-death", videoPack.game.maps), "地上");
deathCaves.concat(["z2-dm-rock-a", "z2-dm-rock-g", "z2-dm-rock-under", "z2-dm-rock"]).forEach(id => {
  const choice = progress.mapChoice(id, videoPack.mapFiles, videoPack.game.maps);
  assert.strictEqual(choice.libraryKey, "maps/" + id + ".png");
  assert.strictEqual(choice.fallback, "");
});
const videoById = id => (videoPack.route.main || []).flatMap(row => row.items || []).find(item => item.id === id);
assert.strictEqual(videoById("z2v-06-caves").map, "z2-dm-cave-06");
assert.strictEqual(videoById("z2v-06-hammer").map, "z2-dm-rock");
assert.strictEqual(videoById("z2v-06-magic2").map, "z2-dm-rock-under");
const bootStorage = memoryStorage();
const previousStorage = globalThis.__ggsStorage;
const previousBundled = globalThis.BUNDLED_GAMES;
globalThis.__ggsStorage = bootStorage;
globalThis.BUNDLED_GAMES = guide.BUNDLED_GAMES;
projects.boot();
const booted = projects.listGames();
assert.ok(booted.some(game => game.id === "sample" && game.active));
assert.strictEqual(booted.filter(game => game.title === "リンクの冒険").length, 1);
assert.ok(booted.some(game => game.id === "zelda2" && game.title === "リンクの冒険"));
assert.ok(!booted.some(game => game.id === "link-no-bouken"));
assert.strictEqual(projects.loadPack("zelda2").route.main.length >= 15, true);
projects.boot();
assert.strictEqual(projects.listGames().filter(game => game.id === "zelda2").length, 1);
assert.strictEqual(projects.deleteGame("zelda2").ok, true);
projects.boot();
assert.ok(!projects.listGames().some(game => game.id === "zelda2"));
assert.ok(!projects.listGames().some(game => game.id === "link-no-bouken"));
globalThis.__ggsStorage = previousStorage;
globalThis.BUNDLED_GAMES = previousBundled;
delete globalThis.__ggsStorage;

{
  globalThis.__ggsStorage = memoryStorage();
  globalThis.GAME = guide.GAME;
  globalThis.ROUTE = guide.ROUTE;
  globalThis.BUNDLED_GAMES = guide.BUNDLED_GAMES;
  const store = globalThis.__ggsStorage;
  store.setItem(projects.INDEX_KEY, JSON.stringify({
    version: 1,
    activeId: "sample",
    games: [{ id: "sample", title: "初代ゼルダの伝説", preset: "sample", updatedAt: "2026-12-01T00:00:00.000Z" }],
    skippedBundled: ["link-no-bouken"]
  }));
  store.setItem("ggs-pack-sample", JSON.stringify({
    version: 1,
    game: { id: "sample", title: "初代ゼルダの伝説", tracks: [{ id: "main", label: "本編" }], chapters: { main: [{ id: "q1", title: "表" }] }, hubs: [], flags: [], themes: [] },
    route: { main: [{ chapterId: "q1", title: "表", items: [{ id: "keep-me", flag: "story", title: "残すカード", detail: "d" }] }] }
  }));
  store.setItem("ggs-sample-state", JSON.stringify({ version: 1, checks: { "keep-me": true } }));
  store.setItem("ggs-pack-link-no-bouken", JSON.stringify({
    version: 1,
    game: { id: "link-no-bouken", title: "リンクの冒険", tracks: [{ id: "main", label: "本編" }], chapters: { main: [] }, hubs: [], flags: [], themes: [] },
    route: { main: [{ chapterId: "ln", title: "旧", items: [{ id: "old", flag: "story", title: "古い同梱", detail: "d" }] }] }
  }));
  projects.boot();
  const returning = projects.listGames();
  assert.ok(returning.some(game => game.id === "sample" && game.title === "初代ゼルダの伝説"));
  assert.strictEqual(returning.filter(game => game.id === "zelda2").length, 1);
  assert.strictEqual(returning.filter(game => game.id === "zelda2-video" && game.title === "リンクの冒険（動画ルート）").length, 1);
  assert.ok(returning.some(game => game.id === "sample" && game.active));
  assert.strictEqual(JSON.parse(store.getItem("ggs-sample-state")).checks["keep-me"], true);
  assert.strictEqual(JSON.parse(store.getItem("ggs-pack-sample")).route.main[0].items[0].title, "残すカード");
  assert.strictEqual(JSON.parse(store.getItem("ggs-pack-link-no-bouken")).route.main[0].items[0].title, "古い同梱");
  const keptZelda = JSON.parse(JSON.stringify(guide.BUNDLED_GAMES[0]));
  keptZelda.route.main[0].items[0].title = "残したカード";
  keptZelda.route.main.forEach(row => (row.sections || []).forEach(section => { delete section.map; }));
  keptZelda.mapFiles = [];
  keptZelda.game.maps = [];
  store.setItem("ggs-pack-zelda2", JSON.stringify(keptZelda));
  store.setItem("ggs-zelda2-state", JSON.stringify({ version: 1, checks: { "z2-01-edition": true } }));
  projects.boot();
  const filled = projects.loadPack("zelda2");
  assert.strictEqual(filled.route.main[0].items[0].title, "残したカード");
  assert.ok(filled.route.main.every(row => (row.sections || []).every(section => section.map && section.map.indexOf("z2-") === 0)));
  assert.ok(filled.mapFiles.some(file => file.file === "maps/z2-west.png"));
  assert.strictEqual(JSON.parse(store.getItem("ggs-zelda2-state")).checks["z2-01-edition"], true);
  const kept = JSON.parse(store.getItem(projects.INDEX_KEY));
  kept.games = kept.games.filter(game => game.id !== "zelda2");
  kept.skippedBundled = ["link-no-bouken", "zelda2"];
  store.setItem(projects.INDEX_KEY, JSON.stringify(kept));
  store.removeItem("ggs-pack-zelda2");
  projects.boot();
  assert.ok(!projects.listGames().some(game => game.id === "zelda2"));
  assert.ok(projects.listGames().some(game => game.title === "初代ゼルダの伝説"));
  delete globalThis.__ggsStorage;
}

{
  const store = memoryStorage();
  const previousStorage = globalThis.__ggsStorage;
  const previousBundled = globalThis.BUNDLED_GAMES;
  const previousGame = globalThis.GAME;
  const previousRoute = globalThis.ROUTE;
  globalThis.__ggsStorage = store;
  globalThis.BUNDLED_GAMES = guide.BUNDLED_GAMES;
  globalThis.GAME = guide.GAME;
  globalThis.ROUTE = guide.ROUTE;
  const video = guide.BUNDLED_GAMES.find(pack => pack.game && pack.game.id === "zelda2-video");
  const oldVideo = JSON.parse(JSON.stringify(video));
  oldVideo.route.main[0].items[0].title = "番号リストのない古い版";
  const oldFp = projects.packFingerprint(oldVideo);
  projects.knownBundles["zelda2-video"].push(oldFp);
  try {
    store.setItem(projects.INDEX_KEY, JSON.stringify({
      version: 1,
      activeId: "zelda2-video",
      games: [{ id: "zelda2-video", title: oldVideo.game.title, preset: "zelda2-video" }]
    }));
    store.setItem("ggs-pack-zelda2-video", JSON.stringify(oldVideo));
    store.setItem("ggs-zelda2-video-state", JSON.stringify({ version: 1, checks: { "z2v-02-candle": true } }));
    store.setItem("ggs-zelda2-video-cards", JSON.stringify({ version: 1, patches: { "keep-edit": { title: "残す編集" } }, deleted: {} }));
    projects.boot();
    const updated = projects.loadPack("zelda2-video");
    assert.strictEqual(updated.route.main[0].items[0].title, video.route.main[0].items[0].title);
    const candle = updated.route.main.flatMap(row => row.items || []).find(item => item.id === "z2v-02-candle");
    assert.ok(candle && (candle.blocks || []).some(block => block.type === "list" && block.numbered === true));
    assert.strictEqual(JSON.parse(store.getItem("ggs-zelda2-video-state")).checks["z2v-02-candle"], true);
    assert.strictEqual(JSON.parse(store.getItem("ggs-zelda2-video-cards")).patches["keep-edit"].title, "残す編集");
    assert.strictEqual(projects.loadBackup("zelda2-video").route.main[0].items[0].title, "番号リストのない古い版");
    assert.strictEqual(projects.bundleNotice("zelda2-video"), null);

    const edited = JSON.parse(JSON.stringify(oldVideo));
    edited.route.main[0].items[0].title = "手元で直した手順";
    delete edited.bundle;
    store.setItem("ggs-pack-zelda2-video", JSON.stringify(edited));
    projects.boot();
    assert.strictEqual(projects.loadPack("zelda2-video").route.main[0].items[0].title, "手元で直した手順");
    const notice = projects.bundleNotice();
    assert.ok(notice && notice.id === "zelda2-video");
    assert.strictEqual(JSON.parse(store.getItem("ggs-zelda2-video-state")).checks["z2v-02-candle"], true);

    projects.dismissBundleUpdate("zelda2-video");
    assert.strictEqual(projects.bundleNotice("zelda2-video"), null);
    projects.boot();
    assert.strictEqual(projects.loadPack("zelda2-video").route.main[0].items[0].title, "手元で直した手順");

    store.setItem("ggs-pack-zelda2-video", JSON.stringify(edited));
    projects.boot();
    const applied = projects.applyBundledUpdate("zelda2-video");
    assert.strictEqual(applied.ok, true);
    assert.strictEqual(applied.exported.route.main[0].items[0].title, "手元で直した手順");
    assert.strictEqual(applied.exported.state.checks["z2v-02-candle"], true);
    assert.strictEqual(applied.exported.cards.patches["keep-edit"].title, "残す編集");
    assert.strictEqual(projects.loadPack("zelda2-video").route.main[0].items[0].title, video.route.main[0].items[0].title);
    assert.strictEqual(projects.loadBackup("zelda2-video").route.main[0].items[0].title, "手元で直した手順");
    assert.strictEqual(JSON.parse(store.getItem("ggs-zelda2-video-state")).checks["z2v-02-candle"], true);
    assert.strictEqual(projects.restorePackBackup("zelda2-video"), true);
    assert.strictEqual(projects.loadPack("zelda2-video").route.main[0].items[0].title, "手元で直した手順");
    projects.boot();
    assert.strictEqual(projects.loadPack("zelda2-video").route.main[0].items[0].title, "手元で直した手順");
    assert.strictEqual(projects.bundleNotice("zelda2-video"), null);
    assert.strictEqual(JSON.parse(store.getItem("ggs-zelda2-video-state")).checks["z2v-02-candle"], true);
  } finally {
    projects.knownBundles["zelda2-video"].pop();
    globalThis.__ggsStorage = previousStorage;
    globalThis.BUNDLED_GAMES = previousBundled;
    globalThis.GAME = previousGame;
    globalThis.ROUTE = previousRoute;
  }
}

function bootGuideDom() {
  const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
  function decode(text) {
    return String(text).replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (all, body) => {
      if (body === "amp") return "&";
      if (body === "lt") return "<";
      if (body === "gt") return ">";
      if (body === "quot") return "\"";
      if (body === "apos") return "'";
      if (body[0] === "#") {
        const hex = body[1] === "x" || body[1] === "X";
        const code = parseInt(body.slice(hex ? 2 : 1), hex ? 16 : 10);
        return Number.isFinite(code) ? String.fromCharCode(code) : all;
      }
      return all;
    });
  }
  function dataAttr(key) {
    return "data-" + String(key).replace(/[A-Z]/g, ch => "-" + ch.toLowerCase());
  }
  function splitCommas(selector) {
    const out = [];
    let current = "";
    let quote = "";
    let bracket = 0;
    for (const ch of String(selector)) {
      if (quote) {
        current += ch;
        if (ch === quote) quote = "";
        continue;
      }
      if (ch === "\"" || ch === "'") { quote = ch; current += ch; continue; }
      if (ch === "[") bracket += 1;
      if (ch === "]") bracket = Math.max(0, bracket - 1);
      if (ch === "," && !bracket) {
        if (current.trim()) out.push(current);
        current = "";
        continue;
      }
      current += ch;
    }
    if (current.trim()) out.push(current);
    return out;
  }
  function tokenizeSelector(selector) {
    const tokens = [];
    const s = String(selector).trim();
    let i = 0;
    while (i < s.length) {
      if (s[i] === " " || s[i] === ">") {
        let comb = " ";
        while (i < s.length && (s[i] === " " || s[i] === ">")) {
          if (s[i] === ">") comb = ">";
          i += 1;
        }
        tokens.push({ type: "comb", value: comb });
        continue;
      }
      const start = i;
      while (i < s.length && s[i] !== " " && s[i] !== ">") {
        if (s[i] === "[") {
          const end = s.indexOf("]", i);
          i = end < 0 ? s.length : end + 1;
        } else i += 1;
      }
      tokens.push({ type: "comp", value: s.slice(start, i) });
    }
    return tokens;
  }
  class TextNode {
    constructor(doc, text) {
      this.nodeType = 3;
      this.textContent = text;
      this.ownerDocument = doc;
      this.parentElement = null;
      this.parentNode = null;
    }
  }
  class El {
    constructor(doc, tag) {
      this.nodeType = 1;
      this.tagName = String(tag || "div").toUpperCase();
      this.ownerDocument = doc;
      this.parentElement = null;
      this.parentNode = null;
      this.childNodes = [];
      this.children = [];
      this._attrs = Object.create(null);
      this._listeners = Object.create(null);
      this.style = {};
      this.id = "";
      this._className = "";
      this._hidden = false;
      this._value = "";
      this.disabled = false;
      this.checked = false;
      this.tabIndex = 0;
      this.type = "";
      const node = this;
      this.dataset = new Proxy(node, {
        get(target, key) {
          if (typeof key !== "string") return undefined;
          const value = target.getAttribute(dataAttr(key));
          return value == null ? undefined : value;
        },
        set(target, key, value) {
          target.setAttribute(dataAttr(key), value);
          return true;
        },
        deleteProperty(target, key) {
          target.removeAttribute(dataAttr(key));
          return true;
        }
      });
      this.classList = {
        contains: cls => node._className.split(/\s+/).filter(Boolean).includes(cls),
        add: (...list) => {
          const names = node._className.split(/\s+/).filter(Boolean);
          list.forEach(cls => { if (cls && !names.includes(cls)) names.push(cls); });
          node._className = names.join(" ");
          node._attrs.class = node._className;
        },
        remove: (...list) => {
          const drop = new Set(list);
          node._className = node._className.split(/\s+/).filter(cls => cls && !drop.has(cls)).join(" ");
          node._attrs.class = node._className;
        },
        toggle: (cls, force) => {
          const has = node.classList.contains(cls);
          const next = force === undefined ? !has : !!force;
          if (next) node.classList.add(cls);
          else node.classList.remove(cls);
          return next;
        }
      };
      const tagName = this.tagName;
      if (tagName === "INPUT" || tagName === "TEXTAREA") {
        Object.defineProperty(this, "value", {
          configurable: true,
          get() { return node._value; },
          set(value) { node._value = value == null ? "" : String(value); }
        });
      } else if (tagName === "SELECT") {
        Object.defineProperty(this, "value", {
          configurable: true,
          get() { return node._value; },
          set(value) { node._value = value == null ? "" : String(value); }
        });
        Object.defineProperty(this, "options", {
          configurable: true,
          get() { return node.querySelectorAll("option"); }
        });
      } else if (tagName === "OPTION") {
        Object.defineProperty(this, "value", {
          configurable: true,
          get() { return node.hasAttribute("value") ? node.getAttribute("value") : node.textContent; },
          set(value) { node.setAttribute("value", value == null ? "" : String(value)); }
        });
      }
    }
    get className() { return this._className; }
    set className(value) {
      this._className = value == null ? "" : String(value);
      this._attrs.class = this._className;
    }
    get hidden() { return this._hidden; }
    set hidden(value) {
      this._hidden = !!value;
      if (value) this._attrs.hidden = "";
      else delete this._attrs.hidden;
    }
    get textContent() {
      return this.childNodes.map(child => child.textContent || "").join("");
    }
    set textContent(value) {
      this.childNodes.slice().forEach(child => this.removeChild(child));
      if (value) this.appendChild(new TextNode(this.ownerDocument, String(value)));
    }
    get innerHTML() { return this.childNodes.map(serializeNode).join(""); }
    set innerHTML(value) {
      this.childNodes.slice().forEach(child => this.removeChild(child));
      parseFragment(value, this.ownerDocument).forEach(child => this.appendChild(child));
    }
    getAttribute(name) {
      return Object.prototype.hasOwnProperty.call(this._attrs, name) ? this._attrs[name] : null;
    }
    setAttribute(name, value) {
      const text = value == null ? "" : String(value);
      this._attrs[name] = text;
      if (name === "id") this.id = text;
      if (name === "class") this._className = text;
      if (name === "hidden") this._hidden = true;
      if (name === "type") this.type = text;
      if (name === "value" && (this.tagName === "INPUT" || this.tagName === "TEXTAREA")) this._value = text;
      if (name === "checked") this.checked = true;
      if (name === "disabled") this.disabled = true;
    }
    removeAttribute(name) {
      delete this._attrs[name];
      if (name === "hidden") this._hidden = false;
      if (name === "class") this._className = "";
      if (name === "disabled") this.disabled = false;
    }
    hasAttribute(name) { return Object.prototype.hasOwnProperty.call(this._attrs, name); }
    appendChild(child) {
      if (child.parentElement) child.parentElement.removeChild(child);
      child.parentElement = this;
      child.parentNode = this;
      child.ownerDocument = this.ownerDocument;
      this.childNodes.push(child);
      if (child.nodeType === 1) this.children.push(child);
      return child;
    }
    removeChild(child) {
      this.childNodes = this.childNodes.filter(node => node !== child);
      this.children = this.children.filter(node => node !== child);
      child.parentElement = null;
      child.parentNode = null;
      return child;
    }
    remove() { if (this.parentElement) this.parentElement.removeChild(this); }
    addEventListener(type, fn, options) {
      const capture = options === true || !!(options && options.capture);
      if (!this._listeners[type]) this._listeners[type] = [];
      this._listeners[type].push({ fn, capture });
    }
    removeEventListener(type, fn) {
      const list = this._listeners[type] || [];
      this._listeners[type] = list.filter(entry => entry.fn !== fn);
    }
    querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
    querySelectorAll(selector) { return queryAll(this, selector, false); }
    closest(selector) { return closestNode(this, selector); }
    matches(selector) { return splitCommas(selector).some(part => elementMatches(this, part.trim())); }
    contains(node) {
      let current = node;
      while (current) {
        if (current === this) return true;
        current = current.parentElement;
      }
      return false;
    }
    focus() {}
    click() { dispatch(this, "click"); }
    scrollIntoView() {}
    getBoundingClientRect() { return { left: 0, top: 0, right: 0, bottom: 0, width: 0, height: 0, x: 0, y: 0 }; }
    get offsetWidth() { return 120; }
    get offsetHeight() { return 40; }
  }
  function serializeNode(node) {
    if (node.nodeType === 3) return node.textContent;
    const attrs = Object.keys(node._attrs).map(name => " " + name + "=\"" + node._attrs[name] + "\"").join("");
    if (VOID.has(node.tagName.toLowerCase())) return "<" + node.tagName.toLowerCase() + attrs + ">";
    return "<" + node.tagName.toLowerCase() + attrs + ">" + node.childNodes.map(serializeNode).join("") + "</" + node.tagName.toLowerCase() + ">";
  }
  function applyAttrs(el, raw) {
    const re = /([^\s=/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>=]+)))?/g;
    let match;
    while ((match = re.exec(raw))) {
      const name = match[1];
      if (!name || name === "/") continue;
      const value = match[2] != null ? decode(match[2]) : match[3] != null ? decode(match[3]) : match[4] != null ? decode(match[4]) : "";
      el.setAttribute(name, value);
    }
  }
  function parseFragment(html, doc) {
    const root = new El(doc, "fragment");
    const stack = [root];
    const s = String(html || "");
    let i = 0;
    while (i < s.length) {
      if (s[i] !== "<") {
        const next = s.indexOf("<", i);
        const end = next < 0 ? s.length : next;
        const text = decode(s.slice(i, end));
        if (text) stack[stack.length - 1].appendChild(new TextNode(doc, text));
        i = end;
        continue;
      }
      if (s.startsWith("<!--", i)) {
        const end = s.indexOf("-->", i);
        i = end < 0 ? s.length : end + 3;
        continue;
      }
      if (s.startsWith("<!", i) || s.startsWith("<?", i)) {
        const end = s.indexOf(">", i);
        i = end < 0 ? s.length : end + 1;
        continue;
      }
      const closing = s[i + 1] === "/";
      const start = closing ? i + 2 : i + 1;
      const tag = /^([a-zA-Z][\w:-]*)/.exec(s.slice(start));
      if (!tag) { i += 1; continue; }
      const name = tag[1].toLowerCase();
      const gt = s.indexOf(">", start);
      if (gt < 0) break;
      const raw = s.slice(start + tag[1].length, gt).replace(/\/\s*$/, "");
      const self = /\/\s*$/.test(s.slice(start, gt)) || VOID.has(name);
      i = gt + 1;
      if (closing) {
        while (stack.length > 1 && stack[stack.length - 1].tagName.toLowerCase() !== name) stack.pop();
        if (stack.length > 1) stack.pop();
        continue;
      }
      const el = new El(doc, name);
      applyAttrs(el, raw);
      stack[stack.length - 1].appendChild(el);
      if (!self) stack.push(el);
    }
    return root.childNodes.slice();
  }
  function walk(root) {
    const out = [];
    const visit = node => {
      if (!node || node.nodeType !== 1) return;
      out.push(node);
      node.children.forEach(visit);
    };
    visit(root);
    return out;
  }
  function matchCompound(el, compound) {
    if (!el || el.nodeType !== 1) return false;
    if (!compound || compound === "*") return true;
    let i = 0;
    let tag = "";
    let id = "";
    const classes = [];
    const attrs = [];
    while (i < compound.length) {
      if (compound.startsWith(":scope", i)) { i += 6; continue; }
      if (compound[i] === "*") { i += 1; continue; }
      if (compound[i] === "#") {
        const found = /^#([\w-]+)/.exec(compound.slice(i));
        id = found[1];
        i += found[0].length;
        continue;
      }
      if (compound[i] === ".") {
        const found = /^\.([\w-]+)/.exec(compound.slice(i));
        classes.push(found[1]);
        i += found[0].length;
        continue;
      }
      if (compound[i] === "[") {
        const end = compound.indexOf("]", i);
        const body = compound.slice(i + 1, end < 0 ? compound.length : end);
        const eq = body.indexOf("=");
        if (eq < 0) attrs.push({ name: body.trim(), value: null });
        else {
          let raw = body.slice(eq + 1).trim();
          if ((raw.startsWith("\"") && raw.endsWith("\"")) || (raw.startsWith("'") && raw.endsWith("'"))) raw = raw.slice(1, -1);
          attrs.push({ name: body.slice(0, eq).trim(), value: decode(raw) });
        }
        i = end < 0 ? compound.length : end + 1;
        continue;
      }
      const found = /^[a-zA-Z][\w-]*/.exec(compound.slice(i));
      if (found) {
        tag = found[0].toLowerCase();
        i += found[0].length;
        continue;
      }
      i += 1;
    }
    if (tag && el.tagName.toLowerCase() !== tag) return false;
    if (id && el.id !== id) return false;
    if (classes.some(cls => !el.classList.contains(cls))) return false;
    if (attrs.some(attr => {
      if (!el.hasAttribute(attr.name)) return true;
      if (attr.value == null) return false;
      return el.getAttribute(attr.name) !== attr.value;
    })) return false;
    return true;
  }
  function elementMatches(el, selector) {
    const tokens = tokenizeSelector(selector);
    const compounds = tokens.filter(token => token.type === "comp").map(token => token.value);
    const combs = tokens.filter(token => token.type === "comb").map(token => token.value);
    if (!compounds.length || !matchCompound(el, compounds[compounds.length - 1])) return false;
    let current = el;
    for (let index = compounds.length - 2; index >= 0; index -= 1) {
      const comb = combs[index] || " ";
      let found = null;
      if (comb === ">") {
        const parent = current.parentElement;
        if (parent && matchCompound(parent, compounds[index])) found = parent;
      } else {
        let parent = current.parentElement;
        while (parent) {
          if (matchCompound(parent, compounds[index])) { found = parent; break; }
          parent = parent.parentElement;
        }
      }
      if (!found) return false;
      current = found;
    }
    return true;
  }
  function closestNode(el, selector) {
    const parts = splitCommas(selector);
    let node = el;
    while (node && node.nodeType === 1) {
      if (parts.some(part => elementMatches(node, part.trim()))) return node;
      node = node.parentElement;
    }
    return null;
  }
  function queryAll(root, selector, fromDocument) {
    const found = [];
    const seen = new Set();
    splitCommas(selector).forEach(part => {
      const tokens = tokenizeSelector(part);
      if (!tokens.length) return;
      let nodes = [];
      let index = 0;
      const first = tokens[0];
      if (first.type === "comp" && first.value.includes(":scope")) {
        nodes = matchCompound(root, first.value) ? [root] : [];
        index = 1;
        if (tokens[index] && tokens[index].type === "comb") index += 1;
      } else if (fromDocument) {
        nodes = walk(root).filter(el => matchCompound(el, first.value));
        index = 1;
        if (tokens[index] && tokens[index].type === "comb") index += 1;
      } else {
        nodes = walk(root).filter(el => el !== root && matchCompound(el, first.value));
        index = 1;
        if (tokens[index] && tokens[index].type === "comb") index += 1;
      }
      while (index < tokens.length) {
        const comb = tokens[index] && tokens[index].type === "comb" ? tokens[index++].value : " ";
        const comp = tokens[index++];
        if (!comp) break;
        const next = [];
        nodes.forEach(node => {
          const pool = comb === ">" ? node.children : walk(node).filter(el => el !== node);
          pool.forEach(el => { if (matchCompound(el, comp.value)) next.push(el); });
        });
        nodes = next;
      }
      nodes.forEach(node => {
        if (!seen.has(node)) {
          seen.add(node);
          found.push(node);
        }
      });
    });
    return found;
  }
  function dispatch(target, type, extra) {
    const event = Object.assign({
      type,
      target,
      bubbles: true,
      cancelable: true,
      defaultPrevented: false,
      preventDefault() { this.defaultPrevented = true; },
      stopPropagation() { this._stop = true; },
      stopImmediatePropagation() { this._stop = true; this._stopNow = true; },
      key: "",
      clientX: 0,
      clientY: 0,
      pointerId: 1,
      pointerType: "mouse",
      button: 0,
      metaKey: false,
      ctrlKey: false,
      shiftKey: false,
      altKey: false,
      deltaY: 0
    }, extra || {});
    const chain = [];
    let node = target;
    while (node) {
      chain.push(node);
      node = node.parentElement || null;
    }
    if (target && target.ownerDocument) chain.push(target.ownerDocument);
    for (const current of chain) {
      event.currentTarget = current;
      const list = (current._listeners && current._listeners[type] ? current._listeners[type] : []).slice();
      for (const entry of list) {
        if (!entry.capture) continue;
        entry.fn.call(current, event);
        if (event._stopNow) return event;
      }
      if (event._stop) return event;
    }
    for (const current of chain) {
      event.currentTarget = current;
      const list = (current._listeners && current._listeners[type] ? current._listeners[type] : []).slice();
      for (const entry of list) {
        if (entry.capture) continue;
        entry.fn.call(current, event);
        if (event._stopNow) return event;
      }
      if (event._stop) break;
    }
    return event;
  }
  function createDocument(html) {
    const doc = {
      nodeType: 9,
      _listeners: Object.create(null),
      readyState: "complete",
      visibilityState: "visible",
      hidden: false
    };
    doc.createElement = tag => new El(doc, tag);
    doc.createTextNode = text => new TextNode(doc, text);
    doc.addEventListener = El.prototype.addEventListener;
    doc.removeEventListener = El.prototype.removeEventListener;
    const nodes = parseFragment(html, doc);
    doc.documentElement = nodes.find(node => node.tagName === "HTML") || nodes[0];
    doc.head = doc.documentElement.querySelector("head");
    doc.body = doc.documentElement.querySelector("body");
    doc.getElementById = id => walk(doc.documentElement).find(el => el.id === id) || null;
    doc.querySelector = selector => queryAll(doc.documentElement, selector, true)[0] || null;
    doc.querySelectorAll = selector => queryAll(doc.documentElement, selector, true);
    return doc;
  }
  const html = `<!DOCTYPE html><html><head><meta name="theme-color" content="#0b2438"></head><body>
    <h1 id="site-title">ガイド</h1>
    <div id="progress" role="progressbar"><i id="pbar"></i></div>
    <div id="ptxt">0 / 0</div>
    <input id="guide-search" type="search">
    <span id="guide-search-count"></span>
    <button type="button" id="open-howto">使い方</button>
    <select id="theme-select"></select>
    <div id="guide-search-results" hidden></div>
    <nav id="tabs"></nav>
    <input id="edit-toggle" type="checkbox">
    <button type="button" id="tag-manager-open"></button>
    <button type="button" id="edit-undo"></button>
    <button type="button" id="edit-redo"></button>
    <button type="button" id="dash">読み込み中</button>
    <div id="boot-error" hidden><p id="boot-error-text"></p><button type="button" id="boot-reset">読み直す</button></div>
    <main id="main"></main>
    <input id="import-file" type="file">
    <div id="progress-toast" hidden><span id="progress-toast-text"></span><button type="button" id="toast-undo"></button><button type="button" id="progress-toast-close"></button></div>
    <div id="howto" hidden><h2 id="howto-title">使い方</h2><button type="button" id="howto-close">閉じる</button></div>
    <div id="confirm-dialog" hidden><p id="confirm-text"></p><button type="button" id="confirm-ok">追加</button><button type="button" id="confirm-cancel">キャンセル</button></div>
  </body></html>`;
  const document = createDocument(html);
  const storage = () => {
    const map = new Map();
    return {
      getItem: key => map.has(key) ? map.get(key) : null,
      setItem: (key, value) => map.set(key, String(value)),
      removeItem: key => map.delete(key),
      clear: () => map.clear()
    };
  };
  const location = {
    href: "http://127.0.0.1:8765/",
    protocol: "http:",
    hash: "",
    pathname: "/",
    search: "",
    host: "127.0.0.1:8765",
    origin: "http://127.0.0.1:8765"
  };
  const listeners = Object.create(null);
  const sandbox = {
    console,
    setTimeout,
    clearTimeout,
    queueMicrotask,
    URL,
    URLSearchParams,
    TextEncoder,
    TextDecoder,
    Uint8Array,
    Map,
    Set,
    WeakMap,
    Promise,
    document,
    location,
    navigator: { userAgent: "guide-test" },
    history: {
      replaceState: (state, title, url) => {
        if (url == null) return;
        const next = String(url);
        if (next.startsWith("#")) location.hash = next;
        else {
          const parsed = new URL(next, location.href);
          location.href = parsed.href;
          location.hash = parsed.hash;
          location.search = parsed.search;
          location.pathname = parsed.pathname;
        }
      },
      pushState() {}
    },
    localStorage: storage(),
    sessionStorage: storage(),
    innerWidth: 1440,
    innerHeight: 900,
    scrollY: 0,
    pageYOffset: 0,
    scrollTo() {},
    requestAnimationFrame: fn => { fn(0); return 1; },
    cancelAnimationFrame() {},
    matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }),
    getComputedStyle: () => new Proxy({}, { get: () => "0" }),
    IntersectionObserver: class {
      constructor(callback) { this.callback = callback; }
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() { return []; }
    },
    confirm: () => false,
    alert() {},
    getSelection: () => ({ isCollapsed: true, toString: () => "" }),
    addEventListener(type, fn, options) {
      const capture = options === true || !!(options && options.capture);
      if (!listeners[type]) listeners[type] = [];
      listeners[type].push({ fn, capture });
    },
    removeEventListener() {},
    _listeners: listeners
  };
  sandbox.window = sandbox;
  sandbox.self = sandbox;
  sandbox.globalThis = sandbox;
  const vm = require("vm");
  const fs = require("fs");
  const path = require("path");
  const context = vm.createContext(sandbox);
  [
    "data/game.js",
    "data/route.js",
    "data/catalogs.js",
    "data/maps.js",
    "data/templates.js",
    "data/settings.js",
    "data/images.js",
    "data/enemies.js",
    "data/presets.js",
    "progress.js",
    "app.js"
  ].forEach(file => {
    vm.runInContext(fs.readFileSync(path.join(__dirname, file), "utf8"), context, { filename: file });
  });
  return { document, sandbox, dispatch };
}

{
  const dom = bootGuideDom();
  const doc = dom.document;
  const app = dom.sandbox.GuideApp;
  assert.strictEqual(typeof app.renderItems, "function");
  assert.strictEqual(doc.getElementById("boot-error").hidden, true);
  assert.ok(doc.getElementById("dash").textContent.includes("0"));
  assert.ok(doc.getElementById("dash").textContent.includes("期限"));
  assert.ok(doc.getElementById("site-title").textContent.includes("初代ゼルダの伝説"));
  assert.ok(doc.getElementById("route").textContent.includes("表ゼルダ"));
  assert.ok(doc.getElementById("route").textContent.includes("木の剣"));
  app.showHub("items");
  assert.ok(doc.getElementById("item-subtabs").textContent.includes("表ゼルダ"));
  dom.sandbox.GAME.hubs.splice(dom.sandbox.GAME.hubs.findIndex(hub => hub.kind === "enemies"), 0, { id: "relics", label: "遺物", kind: "catalog", catalog: "relics" });
  dom.sandbox.CATALOGS.relics = { title: "遺物", lead: "祠の品。", items: [{ id: "relic-orb", name: "光のオーブ", detail: "森の祠で光る。", area: "祠", obtain: "古い森" }] };
  dom.sandbox.ROUTE.first[0].items.push({
    id: "area-02-relic",
    flag: "item",
    flags: ["item"],
    title: "光のオーブを拾う",
    detail: "祠の台座から取る。",
    items: [{ id: "relic-orb", qty: 1 }]
  });
  app.setCardBook(dom.sandbox.GuideProgress.emptyCardBook());
  app.rebuild();
  doc.querySelector('[data-filter="all"]').click();
  doc.querySelector('[data-open-item="relic-orb"]').click();
  assert.strictEqual(doc.querySelector('#tabs [data-hub="relics"]').getAttribute("aria-selected"), "true");
  const relic = doc.querySelector('#list-relics [data-id="relic-orb"]');
  assert.ok(relic);
  assert.ok(relic.textContent.includes("光のオーブ"));
  assert.ok(relic.classList.contains("is-target"));
  assert.notStrictEqual(doc.querySelector('#tabs [data-hub="items"]').getAttribute("aria-selected"), "true");
}

const stepBlocks = progress.normalizeBlocks([{
  type: "steps",
  heading: "手順",
  children: [
    { type: "step", text: "北へ進む" },
    { type: "step", text: "カギを取る" },
    { type: "container", bg: "#e5f4ff", border: "#1677a8", pad: 12, children: [{ type: "text", html: "<b>TIPS</b>" }] },
    { type: "step", text: "ボス部屋へ" }
  ]
}]);
const stepHtml = progress.blockHtml(stepBlocks);
assert.ok(stepHtml.includes('class="blk-steps"'));
assert.ok(stepHtml.includes("blk-step-num\">1"));
assert.ok(stepHtml.includes("blk-step-num\">2"));
assert.ok(stepHtml.includes("blk-step-num\">3"));
assert.ok(stepHtml.indexOf("blk-step-num\">2") < stepHtml.indexOf("<b>TIPS</b>"));
assert.ok(stepHtml.indexOf("<b>TIPS</b>") < stepHtml.indexOf("blk-step-num\">3"));
assert.ok(!stepHtml.includes("blk-step-num\">4"));
const plainListStill = progress.blockHtml([{ type: "list", heading: "手順", items: ["東", "西"], columns: 1 }]);
assert.strictEqual(plainListStill, '<section class="blk-list c1" data-bpath="0"><h4 class="blk-list-head"><i aria-hidden="true"></i>手順</h4><div class="blk-list-grid"><div class="blk-list-col"><p>東</p><p>西</p></div></div></section>');
const oldList = progress.normalizeBlocks([{ type: "list", heading: "手順", items: ["東", "西"], columns: 1 }]);
assert.strictEqual(oldList[0].type, "list");
assert.deepStrictEqual(oldList[0].items, ["東", "西"]);
const asSteps = progress.stepsFromList(oldList[0]);
assert.strictEqual(asSteps.type, "steps");
assert.strictEqual(asSteps.heading, "手順");
assert.deepStrictEqual(asSteps.children.map(child => child.text), ["東", "西"]);
const stepsRound = progress.normalizeCardBook({ patches: { "card-steps": { blocks: stepBlocks } } });
assert.strictEqual(stepsRound.patches["card-steps"].blocks[0].type, "steps");
assert.strictEqual(stepsRound.patches["card-steps"].blocks[0].children[2].type, "container");
assert.strictEqual(stepsRound.patches["card-steps"].blocks[0].children[3].text, "ボス部屋へ");
const movedGroup = progress.planBlockRelocate({
  same: false,
  sourceBlocks: [
    { type: "text", html: "前" },
    { type: "container", bg: "#fff6d8", border: "#e0b000", pad: 12, children: [{ type: "text", html: "内1" }, { type: "text", html: "内2" }] }
  ],
  targetBlocks: [{ type: "text", html: "先" }, { type: "text", html: "後" }],
  sourceFlow: ["b:0", "b:1"],
  targetFlow: ["s:items", "b:0", "b:1"],
  fromPath: "1",
  toPath: "1",
  side: "before"
});
assert.strictEqual(movedGroup.sourceBlocks.length, 1);
assert.strictEqual(movedGroup.sourceBlocks[0].html, "前");
assert.strictEqual(movedGroup.targetBlocks[1].type, "container");
assert.strictEqual(movedGroup.targetBlocks[1].children.length, 2);
assert.strictEqual(movedGroup.targetBlocks[1].children[0].html, "内1");
assert.strictEqual(movedGroup.targetBlocks[1].children[1].html, "内2");
assert.deepStrictEqual(movedGroup.targetFlow, ["s:items", "b:0", "b:1", "b:2"]);
assert.strictEqual(movedGroup.targetBlocks[1].type, "container");
assert.strictEqual(movedGroup.targetBlocks[2].html, "後");
const nestedIn = progress.planBlockRelocate({
  same: false,
  sourceBlocks: [{ type: "text", html: "外" }],
  targetBlocks: [{ type: "container", bg: "#fff", border: "#000", pad: 8, children: [{ type: "text", html: "中" }] }],
  fromPath: "0",
  toPath: "0.0",
  side: "after"
});
assert.strictEqual(nestedIn.targetBlocks[0].children[1].html, "外");
assert.strictEqual(nestedIn.sourceBlocks.length, 0);
const pulledOut = progress.planBlockRelocate({
  same: true,
  sourceBlocks: [{ type: "container", bg: "#fff", border: "#000", pad: 8, children: [{ type: "text", html: "中" }, { type: "text", html: "外す" }] }, { type: "text", html: "下" }],
  fromPath: "0.1",
  toPath: "1",
  side: "before"
});
assert.strictEqual(pulledOut.sourceBlocks[0].children.length, 1);
assert.strictEqual(pulledOut.sourceBlocks[1].html, "外す");
const keptOrder = progress.planBlockRelocate({
  same: true,
  sourceBlocks: [{ type: "text", html: "A" }, { type: "text", html: "B" }, { type: "text", html: "C" }],
  sourceFlow: null,
  fromPath: "2",
  toPath: "0",
  side: "before"
});
assert.deepStrictEqual(keptOrder.sourceBlocks.map(block => block.html), ["C", "A", "B"]);
assert.strictEqual(keptOrder.sourceFlow, null);
const avoid = progress.avoidMapFrame({ left: 100, top: 80, width: 220, height: 160 }, { width: 1440, height: 900 }, { left: 140, top: 100, right: 210, bottom: 140 });
assert.ok(!(avoid.left < 210 && avoid.left + avoid.width > 140 && avoid.top < 140 && avoid.top + avoid.height > 100));
assert.ok(fs.readFileSync("card-edit.js", "utf8").includes("進行リストにする"));
assert.ok(fs.readFileSync("card-edit.js", "utf8").includes("commitBlockMove"));
assert.ok(fs.readFileSync("app.js", "utf8").includes("captureViewAnchor"));
assert.ok(fs.readFileSync("app.js", "utf8").includes('id="map-pop-pin"'));
assert.ok(fs.readFileSync("app.js", "utf8").includes("地図を固定する"));
const bundledCallout = progress.normalizeBlocks([{ type: "container", bg: "#e5f4ff", border: "#1677a8", pad: 12, children: [{ type: "text", html: "<b>TIPS</b>" }, { type: "text", html: "中身" }] }]);
assert.ok(!Object.prototype.hasOwnProperty.call(bundledCallout[0], "grouped"));
assert.strictEqual(bundledCallout[0].children.length, 2);
const bundledHtml = progress.blockHtml(bundledCallout);
assert.ok(bundledHtml.includes("is-bundle"));
assert.ok(bundledHtml.includes("<b>TIPS</b>"));
assert.ok(!bundledHtml.includes('data-bpath="0.0"'));
assert.ok(!bundledHtml.includes("まとまり解除"));
const bundledEdit = progress.blockHtml(bundledCallout, 0, true);
assert.ok(bundledEdit.includes('aria-label="まとまり解除"'));
assert.ok(bundledEdit.includes('aria-pressed="true"'));
assert.ok(!bundledEdit.includes("blk-bundle-mark"));
assert.ok(!bundledEdit.includes("blk-move"));
assert.ok(!bundledEdit.includes('data-bpath="0.0"'));
const looseCallout = progress.normalizeBlocks([{ type: "container", grouped: false, bg: "#fff6d8", border: "#e0b000", pad: 12, children: [{ type: "text", html: "ひとつ" }, { type: "text", html: "ふたつ" }] }]);
assert.strictEqual(looseCallout[0].grouped, false);
assert.strictEqual(looseCallout[0].children[1].html, "ふたつ");
const looseEdit = progress.blockHtml(looseCallout, 0, true);
assert.ok(looseEdit.includes("is-loose"));
assert.ok(looseEdit.includes('aria-label="まとまりにする"'));
assert.ok(looseEdit.includes('aria-pressed="false"'));
assert.ok(looseEdit.includes('data-bpath="0.0"'));
assert.ok(looseEdit.includes('data-bpath="0.1"'));
assert.ok(!looseEdit.includes("blk-move"));
const looseBook = progress.normalizeCardBook({ patches: { "card-loose": { blocks: looseCallout } } });
assert.strictEqual(looseBook.patches["card-loose"].blocks[0].grouped, false);
assert.strictEqual(looseBook.patches["card-loose"].blocks[0].children.length, 2);
assert.ok(fs.readFileSync("index.html", "utf8").includes("重なった四角"));
assert.ok(fs.readFileSync("index.html", "utf8").includes("進行リスト"));
assert.ok(fs.readFileSync("index.html", "utf8").includes("固定中"));

(async () => {
  const denied = await progress.githubTest(mockFetch(async () => ({ status: 200, body: { permissions: { push: false }, full_name: "ZeVu2525/ff7-remake-guide" } })), "secret-token", "ZeVu2525", "ff7-remake-guide");
  assert.strictEqual(denied.push, false);
  let patches = 0;
  const calls = [];
  const fetchImpl = mockFetch(async (url, options) => {
    const method = options.method || "GET";
    calls.push(method + " " + url);
    assert.ok(!String(options.body || "").includes("secret-token"));
    if (method === "GET" && url.endsWith("/repos/ZeVu2525/ff7-remake-guide")) return { status: 200, body: { permissions: { push: true }, full_name: "ZeVu2525/ff7-remake-guide" } };
    if (method === "GET" && url.includes("/git/ref/heads/main")) return { status: 200, body: { object: { sha: "head" + calls.length } } };
    if (method === "GET" && url.includes("/git/commits/")) return { status: 200, body: { tree: { sha: "base-tree" } } };
    if (method === "POST" && url.endsWith("/git/blobs")) return { status: 201, body: { sha: "blob" } };
    if (method === "POST" && url.endsWith("/git/trees")) return { status: 201, body: { sha: "tree" } };
    if (method === "POST" && url.endsWith("/git/commits")) return { status: 201, body: { sha: "commitsha", html_url: "https://github.com/ZeVu2525/ff7-remake-guide/commit/commitsha" } };
    if (method === "PATCH" && url.includes("/git/refs/heads/main")) {
      patches += 1;
      if (patches === 1) return { status: 409, body: { message: "not a fast forward" } };
      return { status: 200, body: {} };
    }
    if (method === "GET" && url.includes("/contents/data/route.js")) return { status: 200, body: { content: progress.utf8ToBase64("const ROUTE = {};\n") } };
    return { status: 404, body: { message: "missing" } };
  });
  const allowed = await progress.githubTest(fetchImpl, "secret-token", "ZeVu2525", "ff7-remake-guide");
  assert.strictEqual(allowed.push, true);
  const committed = await progress.githubCommit(fetchImpl, "secret-token", {
    owner: "ZeVu2525", repo: "ff7-remake-guide", branch: "main", message: "編集内容を書き出し",
    files: [{ path: "data/route.js", base64: progress.utf8ToBase64("const ROUTE = {};\n") }]
  });
  assert.strictEqual(patches, 2);
  assert.strictEqual(committed.sha, "commitsha");
  assert.ok(!JSON.stringify(committed).includes("secret-token"));
  const read = await progress.githubReadFiles(fetchImpl, "secret-token", "ZeVu2525", "ff7-remake-guide", "main", ["data/route.js"]);
  assert.strictEqual(read["data/route.js"], "const ROUTE = {};\n");

  globalThis.GAME = guide.GAME;
  globalThis.ROUTE = guide.ROUTE;
  globalThis.CATALOGS = guide.CATALOGS;
  globalThis.ENEMIES = guide.ENEMIES;
  globalThis.MAP_FILES = [];
  globalThis.TEMPLATES = [];
  globalThis.UI_SETTINGS = {};
  globalThis.IMAGE_FILES = [];
  globalThis.BUNDLED_GAMES = guide.BUNDLED_GAMES;
  globalThis.__ggsStorage = memoryStorage();
  projects.boot();
  const listed = projects.listGames();
  assert.ok(listed.some(game => game.id === "sample" && game.active));
  assert.strictEqual(listed.filter(game => game.title === "リンクの冒険").length, 1);
  assert.ok(listed.some(game => game.id === "zelda2" && game.title === "リンクの冒険"));
  assert.ok(listed.some(game => game.id === "zelda2-video" && game.title === "リンクの冒険（動画ルート）"));
  assert.ok(listed.some(game => game.id === "sample" && game.active));
  assert.ok(!listed.some(game => game.id === "link-no-bouken"));
  assert.strictEqual(projects.loadPack("sample").route.first[0].title, "表ゼルダ");
  assert.strictEqual(projects.activeId(), "sample");
  assert.strictEqual(projects.loadPack("sample").game.title, "初代ゼルダの伝説");
  assert.strictEqual(projects.loadPack("sample").route.second[0].title, "裏ゼルダ");
  assert.ok(projects.switchGame("zelda2"));
  const zelda = projects.loadPack("zelda2");
  assert.strictEqual(zelda.game.title, "リンクの冒険");
  assert.ok(zelda.route.main.length >= 15);
  assert.strictEqual(zelda.route.main[0].items[0].title, "通常版として進める");
  assert.ok(zelda.route.main.some(row => row.title.indexOf("大神殿") >= 0));
  const removedZelda = projects.deleteGame("zelda2");
  assert.strictEqual(removedZelda.ok, true);
  projects.boot();
  assert.ok(!projects.listGames().some(game => game.id === "zelda2"));
  assert.ok(!projects.listGames().some(game => game.title === "リンクの冒険"));
  assert.strictEqual(projects.loadPack("sample").route.first[0].title, "表ゼルダ");

  console.log("test-guide: ok");
})().catch(error => { console.error(error); process.exit(1); });

