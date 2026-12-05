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
  cache: "game-guide-studio-v4",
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
    "./data/zelda2.js"
  ],
  themes: [
    { id: "light", label: "読みやすいライト" },
    { id: "dark", label: "シンプルダーク" },
    { id: "accent", label: "ハイコントラスト" }
  ],
  tracks: [
    { id: "main", label: "本編" },
    { id: "extra", label: "やり込み" }
  ],
  chapters: {
    main: [
      { id: "area-01", title: "はじまりの村" },
      { id: "area-02", title: "古い森" }
    ],
    extra: [
      { id: "extra-01", title: "隠しほこら" }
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
      { catalog: "gear", label: "装備" }
    ] },
    { id: "enemies", label: "エネミー", kind: "enemies" },
    { id: "settings", label: "設定", kind: "settings" }
  ],
  maps: [
    { id: "village", label: "はじまりの村" },
    { id: "forest", label: "古い森" }
  ],
  enemyKinds: [
    { id: "normal", label: "通常" },
    { id: "boss", label: "ボス" }
  ],
  enemyFields: [
    { id: "hp", label: "HP", type: "text" },
    { id: "weak", label: "弱点", type: "text" },
    { id: "resist", label: "耐性", type: "text" },
    { id: "drop", label: "ドロップ", type: "text" },
    { id: "location", label: "出現", type: "text" }
  ]
};

globalThis.GAME = GAME;
