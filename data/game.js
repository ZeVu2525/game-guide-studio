// 最初に開くゲーム。ルート・台帳・敵は data/route.js ほかのアップロードに合わせる。
var GAME = {
  id: "sample",
  title: "初代ゼルダの伝説",
  subtitle: "表ゼルダ / 裏ゼルダ",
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
  cache: "game-guide-studio-v34",
  cacheFiles: [
    "./",
    "./index.html",
    "./manifest.webmanifest",
    "./favicon.svg",
    "./theme-zelda.js",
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
    "./data/ff-resonance.js",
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
  ],
  themes: [
    { id: "light", label: "読みやすいライト" },
    { id: "dark", label: "シンプルダーク" },
    { id: "accent", label: "ゼルダの伝説" }
  ],
  tracks: [
    { id: "first", label: "表ゼルダ" },
    { id: "second", label: "裏ゼルダ" }
  ],
  chapters: {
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
    { id: "item", label: "入手", chip: true, tone: "item" },
    { id: "battle", label: "戦闘", chip: true, tone: "battle" },
    { id: "trophy", label: "実績", chip: true, tone: "trophy" },
    { id: "dungeon", label: "ダンジョン", chip: true, tone: "story" },
    { id: "heart", label: "ハート", chip: true, tone: "item" },
    { id: "shop", label: "ショップ", chip: true, tone: "optional" },
    { id: "caution", label: "注意", chip: true, tone: "deadline" }
  ],
  hubs: [
    { id: "route", label: "ルート", kind: "route" },
    { id: "items", label: "アイテム", kind: "items", sections: [
      { catalog: "q1Items", label: "表ゼルダ" },
      { catalog: "q2Items", label: "裏ゼルダ" },
      { catalog: "shops", label: "ショップ・洞窟" }
    ] },
    { id: "enemies", label: "エネミー", kind: "enemies" },
    { id: "settings", label: "設定", kind: "settings" }
  ],
  maps: [
    { id: "q1-overworld", label: "地上回収(LEVEL-2前)" },
    { id: "q1-level-1", label: "ゲーム開始からLEVEL-1クリアまで" },
    { id: "q1-level-2", label: "LEVEL-2 ムーン(D13)" },
    { id: "q1-level-3", label: "LEVEL-3 マンジ" },
    { id: "q1-level-4", label: "LEVEL-4 スネーク(E6)" },
    { id: "q1-level-5", label: "LEVEL-5 リザード(A12)" },
    { id: "q1-level-6", label: "LEVEL-6 ドラゴン(C3)" },
    { id: "q1-level-7", label: "LEVEL-7 デーモン(E3)" },
    { id: "q1-level-8", label: "LEVEL-8 ライオン(F14)" },
    { id: "q1-level-9", label: "LEVEL-9 デスマウンテン(A6)" },
    { id: "q2-overworld", label: "ゲーム開始から地上回収(LEVEL-1前)" },
    { id: "q2-level-1", label: "LEVEL-1 E型(D8)" },
    { id: "q2-level-2", label: "LEVEL-2 A型(D5)" },
    { id: "q2-level-3", label: "LEVEL-3 L型(D13)" },
    { id: "q2-level-4", label: "LEVEL-4 D型(B12)" },
    { id: "q2-level-5", label: "LEVEL-5 Z型(E6)" },
    { id: "q2-level-6", label: "LEVEL-6 帽子型(D1)" },
    { id: "q2-level-7", label: "LEVEL-7 渦巻き(G13)" },
    { id: "q2-level-8", label: "LEVEL-8 大渦巻き(B10)" },
    { id: "q2-level-9", label: "LEVEL-9 ガノンの頭(A1)" }
  ],
  enemyKinds: [
    { id: "normal", label: "通常" },
    { id: "mini", label: "小型" },
    { id: "hazard", label: "罠" },
    { id: "boss", label: "ボス" }
  ],
  enemyFields: [
    { id: "durability", label: "耐久", type: "text" },
    { id: "weapon", label: "武器", type: "text" },
    { id: "location", label: "出現", type: "text" },
    { id: "caution", label: "注意", type: "text" }
  ]
};

globalThis.GAME = GAME;
