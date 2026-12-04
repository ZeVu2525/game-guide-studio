// 最初に開く見本。あとから画面で変える。保存キーはゲームごとに分かれる。
var GAME = {
  id: "sample",
  title: "見本の冒険",
  subtitle: "はじめてのチャート",
  storage: {
    state: "ggs-sample-state",
    textEdits: "ggs-sample-text",
    textEditMode: "ggs-sample-text-mode",
    cardEdits: "ggs-sample-cards",
    cardEditMode: "ggs-sample-card-mode",
    chapterFilter: "ggs-sample-chapter",
    theme: "ggs-sample-theme",
    backup: "ggs-sample-backup",
    imagesDb: "ggs-images-sample",
    imageAliases: "ggs-sample-image-aliases",
    tabScroll: "ggs-sample-tab-scroll",
    mapPanel: "ggs-sample-map-panel",
    editHistory: "ggs-sample-edit-history",
    cardEditorTab: "ggs-sample-card-editor-tab",
    chapterEditorTab: "ggs-sample-chapter-editor-tab"
  },
  cache: "game-guide-studio-v3",
  cacheFiles: [
    "./",
    "./index.html",
    "./manifest.webmanifest",
    "./favicon.svg",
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
    "./data/link.js",
    "./data/zelda2.js"
  ],
  themes: [
    { id: "light", label: "読みやすいライト" },
    { id: "dark", label: "シンプルダーク" },
    { id: "accent", label: "ハイコントラスト" }
  ],
  tracks: [
    { id: "main", label: "本編" },
    { id: "extra", label: "やり込み" },
    { id: "first", label: "表ゼルダ" },
    { id: "second", label: "裏ゼルダ" }
  ],
  chapters: {
    main: [
      { id: "area-01", title: "はじまりの村" },
      { id: "area-02", title: "古い森" }
    ],
    extra: [
      { id: "extra-01", title: "隠しほこら" }
    ],
    first: [
      { id: "q1-ch01", title: "表ゼルダ" }
    ],
    second: [
      { id: "q2-ch01", title: "裏ゼルダ" }
    ]
  },
  flags: [
    { id: "story", label: "進行", chip: true, tone: "story" },
    { id: "deadline", label: "期限", chip: true, tone: "deadline", band: true },
    { id: "request", label: "依頼", chip: true, tone: "request" },
    { id: "optional", label: "任意", chip: true, tone: "optional" },
    { id: "trophy", label: "実績", chip: true, tone: "trophy" },
    { id: "item", label: "入手", chip: true, tone: "item" },
    { id: "battle", label: "戦闘", chip: true, tone: "battle" }
  ],
  hubs: [
    { id: "route", label: "ルート", kind: "route" },
    { id: "quests", label: "クエスト", kind: "catalog", catalog: "quests" },
    { id: "trophies", label: "実績", kind: "catalog", catalog: "trophies" },
    { id: "items", label: "アイテム", kind: "items", sections: [
      { catalog: "keyItems", label: "だいじなもの" },
      { catalog: "consumables", label: "消耗品" },
      { catalog: "gear", label: "装備" },
      { catalog: "q1Items", label: "表ゼルダ" },
      { catalog: "q2Items", label: "裏ゼルダ" },
      { catalog: "shops", label: "店" }
    ] },
    { id: "enemies", label: "エネミー", kind: "enemies" },
    { id: "settings", label: "設定", kind: "settings" }
  ],
  maps: [
    { id: "village", label: "はじまりの村" },
    { id: "forest", label: "古い森" },
    { id: "q1-overworld", label: "表ゼルダの地上" },
    { id: "q1-level-1", label: "表 LEVEL-1" },
    { id: "q1-level-2", label: "表 LEVEL-2" },
    { id: "q1-level-3", label: "表 LEVEL-3" },
    { id: "q1-level-4", label: "表 LEVEL-4" },
    { id: "q1-level-5", label: "表 LEVEL-5" },
    { id: "q1-level-6", label: "表 LEVEL-6" },
    { id: "q1-level-7", label: "表 LEVEL-7" },
    { id: "q1-level-8", label: "表 LEVEL-8" },
    { id: "q1-level-9", label: "表 LEVEL-9" },
    { id: "q2-overworld", label: "裏ゼルダの地上" },
    { id: "q2-level-1", label: "裏 LEVEL-1" },
    { id: "q2-level-2", label: "裏 LEVEL-2" },
    { id: "q2-level-3", label: "裏 LEVEL-3" },
    { id: "q2-level-4", label: "裏 LEVEL-4" },
    { id: "q2-level-5", label: "裏 LEVEL-5" },
    { id: "q2-level-6", label: "裏 LEVEL-6" },
    { id: "q2-level-7", label: "裏 LEVEL-7" },
    { id: "q2-level-8", label: "裏 LEVEL-8" },
    { id: "q2-level-9", label: "裏 LEVEL-9" }
  ],
  enemyKinds: [
    { id: "normal", label: "通常" },
    { id: "mini", label: "小型" },
    { id: "hazard", label: "罠" },
    { id: "boss", label: "ボス" }
  ],
  enemyFields: [
    { id: "hp", label: "HP", type: "text" },
    { id: "weak", label: "弱点", type: "text" },
    { id: "resist", label: "耐性", type: "text" },
    { id: "drop", label: "ドロップ", type: "text" },
    { id: "location", label: "出現", type: "text" },
    { id: "weapon", label: "有効な武器", type: "text" },
    { id: "durability", label: "耐久", type: "text" },
    { id: "caution", label: "注意", type: "text" }
  ]
};

globalThis.GAME = GAME;
