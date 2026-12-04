#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = __dirname;

function loadGuide() {
  const sandbox = { console };
  sandbox.globalThis = sandbox;
  const context = vm.createContext(sandbox);
  for (const file of ["data/game.js", "data/route.js", "data/catalogs.js", "data/maps.js", "data/templates.js", "data/enemies.js", "data/presets.js"]) {
    vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
  }
  return {
    GAME: sandbox.GAME,
    ROUTE: sandbox.ROUTE,
    CATALOGS: sandbox.CATALOGS,
    MAP_FILES: sandbox.MAP_FILES,
    ENEMIES: sandbox.ENEMIES,
    GuidePresets: sandbox.GuidePresets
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
  if (GAME.cache !== "game-guide-studio-v3") fail("キャッシュ名が game-guide-studio-v3 ではない");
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
  if (!Array.isArray(ROUTE.main) || !ROUTE.main.length) fail("見本のルートがない");
  const cards = [];
  Object.keys(ROUTE).forEach(trackId => {
    (ROUTE[trackId] || []).forEach(row => {
      (row.items || []).forEach(item => cards.push(item));
    });
  });
  const withTips = cards.filter(item => JSON.stringify(item.blocks || []).includes('"container"') && JSON.stringify(item.blocks || []).includes("TIPS"));
  if (!withTips.length) fail("見本に TIPS の囲みがない");
  if (!cards.some(item => item.deadline)) fail("見本に期限がない");
  if (!cards.some(item => item.items && item.items.length)) fail("見本に入手がない");
  if (!cards.some(item => item.enemies && item.enemies.length)) fail("見本に敵の結びつきがない");
  if (!cards.some(item => JSON.stringify(item.blocks || []).includes('"table"'))) fail("見本に表がない");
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
  validateZelda(fail);
  return errors;
}

function validateZelda(fail) {
  const sandbox = { console };
  sandbox.globalThis = sandbox;
  const context = vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(root, "data/zelda2.js"), "utf8"), context, { filename: "data/zelda2.js" });
  const pack = sandbox.ZELDA2_PACK;
  if (!pack || !pack.game || pack.game.id !== "zelda2") {
    fail("リンクの冒険のパックがない");
    return;
  }
  if (sandbox.GAME || sandbox.ROUTE) fail("リンクの冒険が見本のデータを置き換えている");
  if (pack.game.title !== "リンクの冒険") fail("リンクの冒険のタイトルが違う");
  const chapters = pack.game.chapters.main || [];
  const rows = pack.route.main || [];
  if (chapters.length < 15 || rows.length !== chapters.length) fail("リンクの冒険の章が足りない");
  chapters.forEach((chapter, index) => {
    if (!rows[index] || rows[index].chapterId !== chapter.id) fail("リンクの冒険の章順が違う: " + chapter.id);
  });
  const blob = JSON.stringify(pack);
  if (/出典|zeldacentral|01nintendo|https?:\/\//i.test(blob)) fail("リンクの冒険のチャートに出典やリンクがある");
  [
    "通常版", "シールド", "ジャンプ", "ライフ", "フェアリー", "ファイア", "リフレックス", "スペル", "サンダー",
    "ローソク", "ハンマー", "聖なるグローブ", "イカダ", "聖なるブーツ", "笛", "十字架", "マジカルキー",
    "女神像", "鏡", "聖なる水", "バグ", "下突き", "上突き",
    "マズラ", "ジャーマフェンサ", "レボナック", "カロック", "ジャーマフェンサⅡ", "バルバジア", "ボルバ", "リンクの影",
    "カスト", "デスマウンテン", "迷路島", "死の谷", "大神殿", "ハートの器", "マジックの器", "人形", "グーマ"
  ].forEach(word => {
    if (blob.indexOf(word) < 0) fail("リンクの冒険に「" + word + "」がない");
  });
  const ids = new Set();
  rows.forEach(row => {
    (row.items || []).forEach(item => {
      if (!item.id || !item.title || !item.detail) fail("リンクの冒険のカードが足りない");
      if (ids.has(item.id)) fail("リンクの冒険の id が重複: " + item.id);
      ids.add(item.id);
    });
  });
  if (ids.size < 60) fail("リンクの冒険のカードが少ない");
  ["z2-heart-1", "z2-heart-2", "z2-heart-3", "z2-heart-4", "z2-magic-1", "z2-magic-2", "z2-magic-3", "z2-magic-4"].forEach(id => {
    if (!pack.catalogs.containers.items.some(item => item.id === id)) fail("器がない: " + id);
  });
  for (let doll = 1; doll <= 6; doll += 1) {
    if (!blob.includes("z2-doll-" + doll)) fail("人形がない: " + doll);
  }
  if (!fs.readFileSync(path.join(root, "index.html"), "utf8").includes("data/zelda2.js")) fail("画面がリンクの冒険を読んでいない");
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
