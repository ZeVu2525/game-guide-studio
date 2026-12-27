#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const progress = require("./progress.js");

const root = __dirname;

function loadGuide() {
  const sandbox = { console };
  sandbox.globalThis = sandbox;
  const context = vm.createContext(sandbox);
  for (const file of ["data/game.js", "data/route.js", "data/catalogs.js", "data/maps.js", "data/templates.js", "data/enemies.js", "data/presets.js", "data/zelda2.js", "data/zelda2video.js", "data/hogwarts.js"]) {
    vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
  }
  return {
    GAME: sandbox.GAME,
    ROUTE: sandbox.ROUTE,
    CATALOGS: sandbox.CATALOGS,
    MAP_FILES: sandbox.MAP_FILES,
    ENEMIES: sandbox.ENEMIES,
    GuidePresets: sandbox.GuidePresets,
    BUNDLED_GAMES: sandbox.BUNDLED_GAMES
  };
}

function validateGuide(guide) {
  const errors = [];
  const fail = message => errors.push(message);
  const { GAME, ROUTE, CATALOGS, ENEMIES } = guide;
  if (!GAME || !ROUTE || !CATALOGS) {
    fail("見本のデータを読めなかった");
    return errors;
  }
  if (GAME.id !== "sample") fail("見本の id が sample ではない");
  if (!GAME.storage || !String(GAME.storage.state).startsWith("ggs-sample-")) fail("見本の保存キーが ggs-sample- ではない");
  Object.keys(GAME.storage).forEach(key => {
    if (String(GAME.storage[key]).indexOf("ff7r") >= 0) fail("保存キーに ff7r が残っている: " + key);
  });
  if (GAME.cache !== "game-guide-studio-v34") fail("キャッシュ名が game-guide-studio-v34 ではない");
  if (!Array.isArray(GAME.enemyFields) || GAME.enemyFields.length < 3) fail("エネミー項目が足りない");
  if (!Array.isArray(GAME.enemyKinds) || GAME.enemyKinds.length < 2) fail("エネミーの種類が足りない");
  if (!guide.GuidePresets || guide.GuidePresets.list().length < 4) fail("ゲームの型が足りない");
  ["blank", "rpg", "action", "metroidvania"].forEach(id => {
    const built = guide.GuidePresets.build(id);
    if (!built.game.tracks.length || !built.route[built.game.tracks[0].id]) fail("型のルートがない: " + id);
  });

  const sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const progress = fs.readFileSync(path.join(root, "progress.js"), "utf8");
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const projects = fs.readFileSync(path.join(root, "projects.js"), "utf8");
  const studio = fs.readFileSync(path.join(root, "studio.js"), "utf8");
  if (!sw.includes(GAME.cache)) fail("sw.js のキャッシュ名が GAME.cache と違う");
  if (sw.includes("importScripts(")) fail("sw.js が importScripts を使っている");
  if (!sw.includes("async function networkFirst") || !sw.includes("async function cacheFirstImage")) fail("sw.js の取得戦略が足りない");
  if (!sw.includes('cache: "reload"') || !sw.includes("skipWaiting") || !sw.includes("clients.claim") || !sw.includes("client.navigate") || !sw.includes("ggs-sw")) {
    fail("sw.js が更新時に画面を置き換えない");
  }
  for (const file of GAME.cacheFiles) {
    if (!sw.includes(file)) fail("sw.js の対象に " + file + " がない");
    if (file !== "./" && !fs.existsSync(path.join(root, file.replace(/^\.\//, "")))) fail("キャッシュ対象のファイルがない: " + file);
  }
  if (!html.includes("GuideProjects.boot()") || !html.includes("studio.js?v=" + GAME.cache) || !html.includes("projects.js?v=" + GAME.cache)) {
    fail("index.html がゲーム管理を読んでいない");
  }
  if (!html.includes("id=\"game-switcher\"") || !studio.includes("新しいゲーム") || !projects.includes("deleteGame")) {
    fail("ゲームの切り替えが画面にない");
  }
  if (html.includes("localStorage.clear") || app.includes("localStorage.clear")) fail("起動時に保存を消す処理がある");
  const bundled = [html, app, studio, projects, fs.readFileSync(path.join(root, "manifest.webmanifest"), "utf8"), fs.readFileSync(path.join(root, "README.md"), "utf8")].join("\n");
  if (/FINAL FANTASY|INTERmission|神羅|マテリア|魔晄/.test(bundled)) fail("画面か説明に、特定タイトルの文言が残っている");
  if (/(^|[^a-z])ff7r-/.test(app + studio + html + sw.replace("ff7r-", ""))) fail("画面のコードに ff7r- のキーが残っている");
  if (!progress.includes('const APP = "game-guide-studio"') || !progress.includes('"ff7r-guide"')) fail("進行JSONが現行と旧形式の両方を見ていない");
  if (progress.includes("return out.slice(0, 8)")) fail("カードに結べる敵が8体で止まっている");
  if (!progress.includes("custom.flow")) fail("新しいカードの flow を表示に戻していない");
  if (!fs.existsSync(path.join(root, ".nojekyll"))) fail(".nojekyll がない");

  const flagIds = new Set((GAME.flags || []).map(flag => flag.id));
  if (!(GAME.flags || []).some(flag => flag.band)) fail("帯になるタグがない");
  ["story", "deadline", "item", "battle"].forEach(id => {
    if (!flagIds.has(id)) fail("見本のタグがない: " + id);
  });
  ["route.js:ROUTE", "catalogs.js:CATALOGS", "enemies.js:ENEMIES"].forEach(pair => {
    const parts = pair.split(":");
    const src = fs.readFileSync(path.join(root, "data", parts[0]), "utf8");
    if (!src.includes("var " + parts[1] + " =")) fail(parts[1] + " は var で宣言する。const だとゲームを切り替えても中身が画面に出ない");
  });
  if (!Array.isArray(ROUTE.first) || !ROUTE.first.length || ROUTE.first[0].title !== "表ゼルダ") fail("表ゼルダのルートがない");
  if (!Array.isArray(ROUTE.second) || !ROUTE.second.length || ROUTE.second[0].title !== "裏ゼルダ") fail("裏ゼルダのルートがない");
  const cards = [];
  Object.keys(ROUTE).forEach(trackId => {
    (ROUTE[trackId] || []).forEach(row => {
      (row.items || []).forEach(item => cards.push(item));
    });
  });
  const withTips = cards.filter(item => JSON.stringify(item.blocks || []).includes('"container"') && JSON.stringify(item.blocks || []).includes("TIPS"));
  if (!withTips.length) fail("見本に TIPS の囲みがない");
  if (!cards.some(item => item.items && item.items.length)) fail("見本に入手がない");
  if (!cards.some(item => item.enemies && item.enemies.length)) fail("見本に敵の結びつきがない");
  if (!cards.some(item => JSON.stringify(item.blocks || []).includes('"list"'))) fail("見本にチェックリストがない");
  if (!cards.some(item => Array.isArray(item.flow) && item.flow.some(token => token.indexOf("s:") === 0))) fail("見本の flow がスロット順を示していない");
  if (!ENEMIES || ENEMIES.length < 2) fail("見本の敵が足りない");
  if (!ENEMIES.some(enemy => enemy.kind === "boss" && enemy.attrs)) fail("見本のボスに項目値がない");
  const ids = new Map();
  function claim(id, where) {
    if (typeof id !== "string" || !id) {
      fail(where + " に id がない");
      return;
    }
    if (ids.has(id)) fail("id が重複: " + id);
    else ids.set(id, where);
  }
  cards.forEach(item => claim(item.id, "card"));
  Object.keys(CATALOGS).forEach(name => {
    (CATALOGS[name].items || []).forEach(item => claim(item.id, name));
  });
  ENEMIES.forEach(enemy => claim(enemy.id, "enemy"));
  validateZelda(guide, fail);
  validateHogwarts(guide, fail);
  validateListNumbers(guide, fail);
  return errors;
}

function walkListBlocks(node, fail, where) {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) {
    node.forEach(item => walkListBlocks(item, fail, where));
    return;
  }
  if (node.type === "list" && Object.prototype.hasOwnProperty.call(node, "numbered") && typeof node.numbered !== "boolean") {
    fail(where + " のリストにある numbered は true か false だけにする");
  }
  Object.keys(node).forEach(key => walkListBlocks(node[key], fail, where));
}

function validateListNumbers(guide, fail) {
  const kept = progress.normalizeBlocks([{ type: "list", heading: "手順", items: ["A", "B"], columns: 1, numbered: true }]);
  if (!kept[0] || kept[0].numbered !== true) fail("番号付きリストを保存できない");
  const plain = progress.normalizeBlocks([{ type: "list", heading: "手順", items: ["A", "B"], columns: 1 }]);
  if (!plain[0] || Object.prototype.hasOwnProperty.call(plain[0], "numbered")) fail("番号なしのリストに番号フラグが付く");
  const off = progress.normalizeBlocks([{ type: "list", heading: "手順", items: ["A"], numbered: false }]);
  if (!off[0] || Object.prototype.hasOwnProperty.call(off[0], "numbered")) fail("番号を外したリストに番号フラグが残る");
  const html = progress.blockHtml(kept);
  if (!html.includes("is-numbered") || !html.includes("<ol") || !html.includes('start="1"')) fail("番号付きリストが番号付きで表示されない");
  const plainHtml = progress.blockHtml(plain);
  if (plainHtml.includes("is-numbered") || plainHtml.includes("<ol")) fail("番号なしのリストの見た目が変わる");
  const cardEdit = fs.readFileSync(path.join(root, "card-edit.js"), "utf8");
  if (!cardEdit.includes("番号を振る") || !cardEdit.includes("data-list-numbered")) fail("リスト編集に番号を振るチェックがない");
  walkListBlocks(guide.ROUTE, fail, "見本");
  walkListBlocks(guide.BUNDLED_GAMES, fail, "同梱");
}

function validateZelda(guide, fail) {
  const packs = guide.BUNDLED_GAMES || [];
  const pack = packs.find(item => item && item.game && item.game.id === "zelda2");
  const video = packs.find(item => item && item.game && item.game.id === "zelda2-video");
  if (!pack || !video || packs.length !== 3) {
    fail("同梱ゲームは zelda2 と zelda2-video と hogwarts の3つではない");
    return;
  }
  if (pack.game.title !== "リンクの冒険") fail("zelda2 のタイトルが違う");
  const rows = (pack.route && pack.route.main) || [];
  if (rows.length < 15) fail("zelda2 の章が足りない");
  const blob = JSON.stringify(pack);
  if (/出典|zeldacentral|01nintendo|https?:\/\//i.test(blob)) fail("zelda2 のチャートに出典やリンクがある");
  if (blob.indexOf("通常版として進める") < 0) fail("zelda2 の先頭カードがない");
  if (!blob.includes('"table"') || !blob.includes("deadline")) fail("zelda2 に表か期限がない");
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  if (!html.includes("data/zelda2.js")) fail("画面が zelda2 を読んでいない");
  if (html.includes("data/link.js")) fail("画面が link.js をまだ読んでいる");
  const zeldaSrc = fs.readFileSync(path.join(root, "data/zelda2.js"), "utf8");
  if (!zeldaSrc.includes("function list(heading, items, numbered)")) fail("zelda2 のリストに番号フラグを渡せない");
  const files = new Map((pack.mapFiles || []).map(file => [file.id, file.file]));
  if (files.size < 11) fail("zelda2 の地図が足りない");
  rows.forEach(row => {
    (row.sections || []).forEach(section => {
      const file = files.get(section.map);
      if (!file) fail("区分に地図がない: " + (section && section.id));
      else if (!fs.existsSync(path.join(root, file))) fail("地図ファイルがない: " + file);
    });
  });
  ["maps/z2-west.png", "maps/z2-palace-7.png"].forEach(file => {
    if (!guide.GAME.cacheFiles.includes("./" + file)) fail("キャッシュに " + file + " がない");
  });
  if (video.game.title !== "リンクの冒険（動画ルート）") fail("動画ルートのタイトルが違う");
  const videoRows = (video.route && video.route.main) || [];
  if (videoRows.length !== 16) fail("動画ルートの章が16ではない");
  const videoSteps = videoRows.reduce((count, row) => count + ((row.items || []).length), 0);
  if (videoSteps !== 60) fail("動画ルートの手順が60ではない");
  const videoBlob = JSON.stringify(video);
  if (/出典|zeldacentral|01nintendo|https?:\/\//i.test(videoBlob)) fail("動画ルートに出典やリンクがある");
  const videoMapIds = new Set((video.game.maps || []).map(map => map && map.id));
  videoRows.forEach(row => {
    (row.sections || []).forEach(section => {
      if (!videoMapIds.has(section.map)) fail("動画ルートの区分に地図がない: " + (section && section.id));
    });
    (row.items || []).forEach(item => {
      if (item && item.map && !videoMapIds.has(item.map)) fail("動画ルートの手順に地図がない: " + item.id);
    });
  });
  const videoFiles = new Map((video.mapFiles || []).map(file => [file.id, file.file]));
  if (videoFiles.size < 11) fail("動画ルートの同梱地図が足りない");
  videoFiles.forEach(file => {
    if (!fs.existsSync(path.join(root, file))) fail("動画ルートの地図ファイルがない: " + file);
  });
  const videoSrc = fs.readFileSync(path.join(root, "data/zelda2video.js"), "utf8");
  if (!videoSrc.includes("ZELDA2_VIDEO_PACK")) fail("動画ルートの公開名がない");
  if (!html.includes("data/zelda2video.js")) fail("画面が動画ルートを読んでいない");
  if (!guide.GAME.cacheFiles.includes("./data/zelda2video.js")) fail("キャッシュに動画ルートがない");
  const themeNames = fs.readdirSync(path.join(root, "theme/zelda")).filter(name => name.endsWith(".svg")).sort();
  ["zelda-nes", "zelda-2", "zelda-awakening"].forEach(dir => {
    const names = fs.readdirSync(path.join(root, "theme", dir)).filter(name => name.endsWith(".svg")).sort();
    if (names.join("\n") !== themeNames.join("\n")) fail("theme/" + dir + " のファイル名が theme/zelda と違う");
    if (!fs.existsSync(path.join(root, "theme", dir, "README.md"))) fail("theme/" + dir + " の README がない");
  });
  if (!html.includes("theme-zelda.js") || !html.includes('data-zelda="nes"') || !html.includes('data-zelda="zelda2"') || !html.includes('data-zelda="awakening"')) {
    fail("作品ごとのゼルダの見た目が画面にない");
  }
  const appSrc = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const swSrc = fs.readFileSync(path.join(root, "sw.js"), "utf8");
  if (!appSrc.includes("GuideZeldaTheme.resolve") || !appSrc.includes("canonicalThemeId")) fail("保存した表示テーマを作品に合わせていない");
  if (!swSrc.includes("./theme-zelda.js") || !swSrc.includes("./theme/zelda-nes/link.svg") || !swSrc.includes("./theme/zelda-awakening/hills.svg")) {
    fail("作品の絵がキャッシュにない");
  }
  if (guide.GAME.themes.find(theme => theme.id === "accent").label !== "ゼルダの伝説") fail("表示名がゼルダの伝説ではない");
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "theme/zelda/assets.json"), "utf8"));
  const folders = Object.values(manifest.folders || {});
  if (folders.length !== 4) fail("テーマのフォルダが4つではない");
  (manifest.slots || []).forEach(slot => {
    if (!slot.file || !slot.width || !slot.height) fail("絵の一覧に幅か高さがない");
    folders.forEach(dir => {
      if (!fs.existsSync(path.join(root, dir, slot.file))) fail("絵がない: " + dir + "/" + slot.file);
    });
    const token = "--z-" + String(slot.file).replace(/\.svg$/, "");
    if (!html.includes(token)) fail("画面が " + slot.file + " を使っていない");
  });
  if (!html.includes("zelda-cast") || !html.includes("data-slot=\"link-ready\"") || !html.includes("data-slot=\"boss-final\"")) {
    fail("作品の絵の並びが画面にない");
  }
}

function validateHogwarts(guide, fail) {
  const pack = (guide.BUNDLED_GAMES || []).find(item => item && item.game && item.game.id === "hogwarts");
  if (!pack) {
    fail("同梱ゲームに hogwarts がない");
    return;
  }
  const rows = pack.route.main;
  if (rows.length !== 13) fail("hogwarts の章が13ではない");
  const counts = {
    quests: 137, trophies: 45, floos: 83, revelio: 150, pages: 85, chests: 168, butterflies: 15, statues: 33,
    merlin: 95, hotspots: 20, astronomy: 15, landing: 20, balloons: 32, keys: 16
  };
  Object.keys(counts).forEach(name => {
    const size = pack.catalogs[name] ? pack.catalogs[name].items.length : 0;
    if (size !== counts[name]) fail("hogwarts の " + name + " が " + counts[name] + " ではない: " + size);
  });
  const kinds = {};
  pack.catalogs.quests.items.forEach(item => {
    const kind = item.name.split("：")[0];
    kinds[kind] = (kinds[kind] || 0) + 1;
  });
  if (kinds["メイン"] !== 43 || kinds["サイド"] !== 58 || kinds["人間関係"] !== 24 || kinds["課題"] !== 12) fail("hogwarts のクエストの内訳が違う");
  const enemyCount = kind => pack.enemies.filter(enemy => enemy.kind === kind).length;
  if (enemyCount("normal") !== 34 || enemyCount("foe") !== 21) fail("hogwarts の敵の数が違う");

  const ids = new Set();
  const claim = id => {
    if (!id || ids.has(id)) fail("hogwarts の id がないか重複: " + id);
    ids.add(id);
  };
  const cards = rows.flatMap(row => row.items);
  cards.forEach(card => claim(card.id));
  Object.values(pack.catalogs).forEach(catalog => catalog.items.forEach(item => claim(item.id)));
  pack.enemies.forEach(enemy => claim(enemy.id));

  const flags = new Set(pack.game.flags.map(flag => flag.id));
  const quests = new Set(pack.catalogs.quests.items.map(item => item.id));
  const trophies = new Set(pack.catalogs.trophies.items.map(item => item.id));
  rows.forEach(row => {
    const sections = new Set(row.sections.map(section => section.id));
    row.items.forEach(card => {
      if (!sections.has(card.section)) fail("hogwarts のカードに区分がない: " + card.id);
      if (card.flags.some(flag => !flags.has(flag))) fail("hogwarts のカードに知らないタグがある: " + card.id);
      if (card.quest && !quests.has(card.quest)) fail("hogwarts のカードのクエストがない: " + card.id);
      if (card.trophy && !trophies.has(card.trophy)) fail("hogwarts のカードの実績がない: " + card.id);
      (function walk(blocks) {
        blocks.forEach(block => {
          if (block.type === "list" && (!block.items.length || block.items.length > 24)) fail("hogwarts のリストが空か24件を超える: " + card.id);
          if (block.type === "table" && new Set(block.rows.map(line => line.cells.length)).size !== 1) fail("hogwarts の表の列が揃っていない: " + card.id);
          if (block.children) walk(block.children);
        });
      })(card.blocks);
    });
  });
  // カードに結ばれていない実績は、画面でチェックできない。
  trophies.forEach(id => {
    if (!cards.some(card => card.trophy === id)) fail("hogwarts の実績に対応するカードがない: " + id);
  });
  pack.catalogs.quests.items.forEach(item => {
    if (!item.card || !ids.has(item.card)) fail("hogwarts のクエストが進行にない: " + item.id);
  });
  const blob = JSON.stringify(pack);
  if (/undefined|出典|https?:\/\//i.test(blob)) fail("hogwarts のチャートに空の値か出典かリンクがある");
  if (!guide.GAME.cacheFiles.includes("./data/hogwarts.js")) fail("キャッシュに hogwarts がない");
  if (!fs.readFileSync(path.join(root, "index.html"), "utf8").includes("data/hogwarts.js")) fail("画面が hogwarts を読んでいない");
  if (!fs.readFileSync(path.join(root, "studio.js"), "utf8").includes("data/hogwarts.js")) fail("ゲーム一覧が hogwarts を読んでいない");
}

function main() {
  const errors = validateGuide(loadGuide());
  if (errors.length) {
    for (const error of errors) console.error("error: " + error);
    process.exit(1);
  }
  console.log("validate-guide: ok");
}

if (require.main === module) main();

module.exports = { loadGuide, validateGuide };
