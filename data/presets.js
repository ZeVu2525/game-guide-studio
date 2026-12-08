// 新しいゲームの型。画面の「新しいゲーム」から選ぶ。中身のカードは空。
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.GuidePresets = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const TONES = ["story", "deadline", "request", "optional", "trophy", "item", "battle", "tips"];

  function themes() {
    return [
      { id: "light", label: "読みやすいライト" },
      { id: "dark", label: "シンプルダーク" },
      { id: "accent", label: "ゼルダの伝説ver" }
    ];
  }

  function flag(id, label, tone, band) {
    return { id: id, label: label, chip: true, tone: tone || id, band: band === true };
  }

  function standardFlags() {
    return [
      flag("story", "進行", "story"),
      flag("deadline", "期限", "deadline", true),
      flag("request", "依頼", "request"),
      flag("optional", "任意", "optional"),
      flag("trophy", "実績", "trophy"),
      flag("item", "入手", "item"),
      flag("battle", "戦闘", "battle")
    ];
  }

  function field(id, label) {
    return { id: id, label: label, type: "text" };
  }

  function rpgFields() {
    return [
      field("hp", "HP"),
      field("weak", "弱点"),
      field("resist", "耐性"),
      field("drop", "ドロップ"),
      field("location", "出現")
    ];
  }

  function kinds(extra) {
    const list = [
      { id: "normal", label: "通常" },
      { id: "boss", label: "ボス" }
    ];
    return extra ? list.concat(extra) : list;
  }

  function chapter(id, title) {
    return { id: id, title: title };
  }

  function emptyRoute(chapters) {
    const route = {};
    Object.keys(chapters).forEach(trackId => {
      route[trackId] = (chapters[trackId] || []).map(row => ({
        chapterId: row.id,
        title: row.title,
        items: []
      }));
    });
    return route;
  }

  function catalogsFor(entries) {
    const catalogs = {};
    entries.forEach(entry => {
      catalogs[entry.id] = { title: entry.title || entry.label, lead: entry.lead || "", items: [] };
    });
    return catalogs;
  }

  function pack(spec) {
    const id = spec.id || "game";
    const chapters = spec.chapters;
    const catalogEntries = spec.catalogs || [];
    const itemSections = spec.items || [];
    const hubs = [{ id: "route", label: "ルート", kind: "route" }];
    catalogEntries.forEach(entry => {
      if (entry.hub === false) return;
      hubs.push({ id: entry.id, label: entry.label, kind: "catalog", catalog: entry.id });
    });
    if (itemSections.length) {
      hubs.push({
        id: "items",
        label: spec.itemsLabel || "アイテム",
        kind: "items",
        sections: itemSections.map(section => ({ catalog: section.catalog, label: section.label }))
      });
    }
    hubs.push({ id: "enemies", label: spec.enemiesLabel || "エネミー", kind: "enemies" });
    hubs.push({ id: "settings", label: "設定", kind: "settings" });
    const game = {
      id: id,
      title: spec.title,
      subtitle: spec.subtitle || "攻略チャート",
      themes: themes(),
      tracks: spec.tracks,
      chapters: chapters,
      flags: spec.flags || standardFlags(),
      hubs: hubs,
      maps: spec.maps || [],
      enemyKinds: spec.enemyKinds || kinds(),
      enemyFields: spec.enemyFields || [field("note", "メモ")],
      cache: "game-guide-studio-v28"
    };
    return {
      version: 1,
      preset: spec.preset,
      game: game,
      route: emptyRoute(chapters),
      catalogs: catalogsFor(catalogEntries.concat(itemSections.map(section => ({
        id: section.catalog,
        title: section.label,
        lead: section.lead || ""
      })))),
      enemies: [],
      mapFiles: [],
      templates: [
        { id: "tpl-chest", label: "宝箱" },
        { id: "tpl-get", label: "入手" },
        { id: "tpl-look", label: "調べる" }
      ],
      settings: { difficulty: "normal", labels: {}, callout: {}, places: {} },
      imageFiles: []
    };
  }

  function rpg() {
    return pack({
      preset: "rpg",
      title: "新しいRPG",
      subtitle: "攻略チャート",
      tracks: [
        { id: "main", label: "本編" },
        { id: "post", label: "クリア後" }
      ],
      chapters: {
        main: [chapter("ch-01", "序章"), chapter("ch-02", "中盤"), chapter("ch-03", "終盤")],
        post: [chapter("post-01", "クリア後")]
      },
      catalogs: [
        { id: "quests", label: "クエスト", title: "クエスト", lead: "依頼とサブイベント。" },
        { id: "trophies", label: "実績", title: "実績", lead: "実績とトロフィー。" }
      ],
      items: [
        { catalog: "keyItems", label: "だいじなもの" },
        { catalog: "consumables", label: "消耗品" },
        { catalog: "gear", label: "装備" }
      ],
      enemyFields: rpgFields(),
      maps: [{ id: "map-start", label: "開始地点" }]
    });
  }

  function action() {
    return pack({
      preset: "action",
      title: "新しいアクション",
      subtitle: "攻略チャート",
      tracks: [
        { id: "main", label: "ストーリー" },
        { id: "collect", label: "収集" }
      ],
      chapters: {
        main: [chapter("st-01", "序盤"), chapter("st-02", "中盤"), chapter("st-03", "終盤")],
        collect: [chapter("col-01", "収集リスト")]
      },
      flags: [
        flag("story", "進行", "story"),
        flag("deadline", "期限", "deadline", true),
        flag("optional", "任意", "optional"),
        flag("item", "収集", "item"),
        flag("battle", "ボス", "battle"),
        flag("trophy", "実績", "trophy")
      ],
      catalogs: [
        { id: "trophies", label: "実績", title: "実績", lead: "チャプター実績と収集実績。" }
      ],
      items: [
        { catalog: "collectibles", label: "収集品" },
        { catalog: "consumables", label: "消耗品" }
      ],
      enemyFields: [field("hp", "体力"), field("weak", "弱点"), field("drop", "ドロップ")],
      maps: [{ id: "map-stage", label: "ステージ" }]
    });
  }

  function metroidvania() {
    return pack({
      preset: "metroidvania",
      title: "新しい探索アクション",
      subtitle: "攻略チャート",
      tracks: [{ id: "main", label: "探索" }],
      chapters: {
        main: [chapter("zone-01", "始まりの地"), chapter("zone-02", "第二エリア"), chapter("zone-03", "最深部")]
      },
      flags: [
        flag("story", "進行", "story"),
        flag("deadline", "戻り", "deadline", true),
        flag("optional", "任意", "optional"),
        flag("item", "能力", "item"),
        flag("battle", "ボス", "battle"),
        flag("trophy", "実績", "trophy")
      ],
      catalogs: [
        { id: "quests", label: "目印", title: "目印", lead: "行って戻るときの目印。" },
        { id: "trophies", label: "実績", title: "実績", lead: "" }
      ],
      items: [
        { catalog: "abilities", label: "能力" },
        { catalog: "collectibles", label: "収集品" }
      ],
      enemyFields: [field("hp", "体力"), field("weak", "弱点"), field("drop", "ドロップ")],
      maps: [
        { id: "map-a", label: "エリアA" },
        { id: "map-b", label: "エリアB" }
      ]
    });
  }

  function blank() {
    return pack({
      preset: "blank",
      title: "新しいゲーム",
      subtitle: "攻略チャート",
      tracks: [{ id: "main", label: "本編" }],
      chapters: { main: [chapter("ch-01", "はじめに")] },
      flags: [
        flag("story", "進行", "story"),
        flag("deadline", "期限", "deadline", true),
        flag("optional", "任意", "optional"),
        flag("item", "入手", "item"),
        flag("battle", "戦闘", "battle")
      ],
      catalogs: [],
      items: [{ catalog: "items", label: "アイテム" }],
      enemyFields: [field("note", "メモ")],
      maps: []
    });
  }

  const BUILDERS = { blank: blank, rpg: rpg, action: action, metroidvania: metroidvania };

  function list() {
    return [
      { id: "blank", label: "空のゲーム" },
      { id: "rpg", label: "RPG" },
      { id: "action", label: "アクションアドベンチャー" },
      { id: "metroidvania", label: "メトロイドヴァニア" }
    ];
  }

  function build(presetId) {
    const make = BUILDERS[presetId] || blank;
    return make();
  }

  return { list: list, build: build, TONES: TONES, themes: themes };
});
