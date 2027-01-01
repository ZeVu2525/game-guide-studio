// ふしぎの木の実　両順プレイ。地図は maps/oracles-*.webp を参照。
(function (root) {
  const pack = {
  "version": 1,
  "preset": "zelda-oracles",
  "game": {
    "id": "zelda-oracles",
    "title": "ゼルダの伝説 ふしぎの木の実",
    "subtitle": "大地の章・時空の章｜両順100%・一本道",
    "themes": [
      {
        "id": "light",
        "label": "読みやすいライト"
      },
      {
        "id": "dark",
        "label": "シンプルダーク"
      },
      {
        "id": "accent",
        "label": "ゼルダの伝説"
      }
    ],
    "tracks": [
      {
        "id": "seasons",
        "label": "① 大地"
      },
      {
        "id": "ages-linked",
        "label": "② 時空・連動"
      },
      {
        "id": "ages-hero",
        "label": "③ 時空・おもいで"
      },
      {
        "id": "seasons-linked",
        "label": "④ 大地・連動"
      }
    ],
    "chapters": {
      "seasons": [
        {
          "id": "or1-00",
          "title": "始める前に"
        },
        {
          "id": "or1-01",
          "title": "01　ホロン村とねっこのダンジョン"
        },
        {
          "id": "or1-02",
          "title": "02　冬の力と蛇のなきがら"
        },
        {
          "id": "or1-03",
          "title": "03　スプール沼とどくがの巣穴"
        },
        {
          "id": "or1-04",
          "title": "04　コッコ山と龍の舞うダンジョン"
        },
        {
          "id": "or1-05",
          "title": "05　秋の力と一角獣の洞窟"
        },
        {
          "id": "or1-06",
          "title": "06　迷いの森と古代の遺跡"
        },
        {
          "id": "or1-07",
          "title": "07　海賊船と冒険者の墓"
        },
        {
          "id": "or1-08",
          "title": "08　神殿跡と剣と盾のダンジョン"
        },
        {
          "id": "or1-09",
          "title": "09　ゴルゴン城"
        }
      ],
      "ages-linked": [
        {
          "id": "or2-01",
          "title": "01　マカの幼木と魂の墓"
        },
        {
          "id": "or2-02",
          "title": "02　時のたてごとと翼のダンジョン"
        },
        {
          "id": "or2-03",
          "title": "03　漂流と月影のほこら"
        },
        {
          "id": "or2-04",
          "title": "04　シメトリ村とどくろダンジョン"
        },
        {
          "id": "or2-05",
          "title": "05　剣の修理と王冠のダンジョン"
        },
        {
          "id": "or2-06",
          "title": "06　ゴロンの試練と人魚の洞窟"
        },
        {
          "id": "or2-07",
          "title": "07　ネール救出とジャブジャブ様のお腹"
        },
        {
          "id": "or2-08",
          "title": "08　あらしの海といにしえの墓"
        },
        {
          "id": "or2-09",
          "title": "09　暗黒の塔"
        }
      ],
      "ages-hero": [
        {
          "id": "or3-01",
          "title": "01　マカの幼木と魂の墓"
        },
        {
          "id": "or3-02",
          "title": "02　時のたてごとと翼のダンジョン"
        },
        {
          "id": "or3-03",
          "title": "03　漂流と月影のほこら"
        },
        {
          "id": "or3-04",
          "title": "04　シメトリ村とどくろダンジョン"
        },
        {
          "id": "or3-05",
          "title": "05　剣の修理と王冠のダンジョン"
        },
        {
          "id": "or3-06",
          "title": "06　ゴロンの試練と人魚の洞窟"
        },
        {
          "id": "or3-07",
          "title": "07　ネール救出とジャブジャブ様のお腹"
        },
        {
          "id": "or3-08",
          "title": "08　あらしの海といにしえの墓"
        },
        {
          "id": "or3-09",
          "title": "09　暗黒の塔"
        }
      ],
      "seasons-linked": [
        {
          "id": "or4-01",
          "title": "01　ホロン村とねっこのダンジョン"
        },
        {
          "id": "or4-02",
          "title": "02　冬の力と蛇のなきがら"
        },
        {
          "id": "or4-03",
          "title": "03　スプール沼とどくがの巣穴"
        },
        {
          "id": "or4-04",
          "title": "04　コッコ山と龍の舞うダンジョン"
        },
        {
          "id": "or4-05",
          "title": "05　秋の力と一角獣の洞窟"
        },
        {
          "id": "or4-06",
          "title": "06　迷いの森と古代の遺跡"
        },
        {
          "id": "or4-07",
          "title": "07　海賊船と冒険者の墓"
        },
        {
          "id": "or4-08",
          "title": "08　神殿跡と剣と盾のダンジョン"
        },
        {
          "id": "or4-09",
          "title": "09　ゴルゴン城"
        },
        {
          "id": "or4-10",
          "title": "完全クリアの照合"
        }
      ]
    },
    "flags": [
      {
        "id": "story",
        "label": "進行",
        "chip": true,
        "tone": "story"
      },
      {
        "id": "deadline",
        "label": "期限",
        "chip": true,
        "tone": "deadline",
        "band": true
      },
      {
        "id": "request",
        "label": "依頼",
        "chip": true,
        "tone": "request"
      },
      {
        "id": "optional",
        "label": "任意",
        "chip": true,
        "tone": "optional"
      },
      {
        "id": "trophy",
        "label": "実績",
        "chip": true,
        "tone": "trophy"
      },
      {
        "id": "item",
        "label": "入手",
        "chip": true,
        "tone": "item"
      },
      {
        "id": "battle",
        "label": "戦闘",
        "chip": true,
        "tone": "battle"
      },
      {
        "id": "heart",
        "label": "かけら",
        "chip": true,
        "tone": "item"
      },
      {
        "id": "secret",
        "label": "合言葉",
        "chip": true,
        "tone": "request"
      },
      {
        "id": "ring",
        "label": "指輪",
        "chip": true,
        "tone": "optional"
      },
      {
        "id": "trade",
        "label": "わらしべ",
        "chip": true,
        "tone": "request"
      }
    ],
    "hubs": [
      {
        "id": "route",
        "label": "ルート",
        "kind": "route"
      },
      {
        "id": "quests",
        "label": "合言葉",
        "kind": "catalog",
        "catalog": "quests"
      },
      {
        "id": "trophies",
        "label": "達成記録",
        "kind": "catalog",
        "catalog": "trophies"
      },
      {
        "id": "items",
        "label": "アイテム",
        "kind": "items",
        "sections": [
          {
            "catalog": "keyItems",
            "label": "装備・道具"
          },
          {
            "catalog": "containers",
            "label": "ハートのかけら"
          },
          {
            "catalog": "rings",
            "label": "指輪"
          },
          {
            "catalog": "gems",
            "label": "宝石"
          }
        ]
      },
      {
        "id": "enemies",
        "label": "ボス",
        "kind": "enemies"
      },
      {
        "id": "settings",
        "label": "設定",
        "kind": "settings"
      }
    ],
    "maps": [
      {
        "id": "oracles-h",
        "label": "ホロドラム　冒険の道順",
        "atlas": "oracles-world",
        "tabLabel": "大地"
      },
      {
        "id": "oracles-hc",
        "label": "ホロドラム　かけら・宝石・交換",
        "atlas": "oracles-world",
        "tabLabel": "大地の収集"
      },
      {
        "id": "oracles-u",
        "label": "ウーラ世界　火山と四季の神殿",
        "atlas": "oracles-world",
        "tabLabel": "ウーラ"
      },
      {
        "id": "oracles-n",
        "label": "ラブレンヌ　今の世界",
        "atlas": "oracles-world",
        "tabLabel": "今"
      },
      {
        "id": "oracles-p",
        "label": "ラブレンヌ　昔の世界",
        "atlas": "oracles-world",
        "tabLabel": "昔"
      },
      {
        "id": "oracles-nc",
        "label": "ラブレンヌ　今の寄り道",
        "atlas": "oracles-world",
        "tabLabel": "今の収集"
      },
      {
        "id": "oracles-pc",
        "label": "ラブレンヌ　昔の寄り道",
        "atlas": "oracles-world",
        "tabLabel": "昔の収集"
      },
      {
        "id": "oracles-d1",
        "label": "大地の章 Lv1 ねっこのダンジョン",
        "atlas": "oracles-d1",
        "tabLabel": "階別・回収"
      },
      {
        "id": "oracles-d2",
        "label": "大地の章 Lv2 蛇のなきがら"
      },
      {
        "id": "oracles-d3",
        "label": "大地の章 Lv3 どくがの巣穴",
        "atlas": "oracles-d3",
        "tabLabel": "階別・回収"
      },
      {
        "id": "oracles-d4",
        "label": "大地の章 Lv4 龍の舞うダンジョン"
      },
      {
        "id": "oracles-d5",
        "label": "大地の章 Lv5 一角獣の洞くつ",
        "atlas": "oracles-d5",
        "tabLabel": "階別・回収"
      },
      {
        "id": "oracles-d6",
        "label": "大地の章 Lv6 古代の遺跡"
      },
      {
        "id": "oracles-d7",
        "label": "大地の章 Lv7 冒険者の墓"
      },
      {
        "id": "oracles-d8",
        "label": "大地の章 Lv8 剣と盾のダンジョン"
      },
      {
        "id": "oracles-d9",
        "label": "大地の章 ゴルゴン城"
      },
      {
        "id": "oracles-d10",
        "label": "大地の章 勇者の洞くつ"
      },
      {
        "id": "oracles-j1",
        "label": "時空の章 Lv1 魂の墓"
      },
      {
        "id": "oracles-j2",
        "label": "時空の章 Lv2 翼のダンジョン",
        "atlas": "oracles-j2",
        "tabLabel": "階別・回収"
      },
      {
        "id": "oracles-j3",
        "label": "時空の章 Lv3 月影のほこら",
        "atlas": "oracles-j3",
        "tabLabel": "階別・回収"
      },
      {
        "id": "oracles-j4",
        "label": "時空の章 Lv4 どくろダンジョン"
      },
      {
        "id": "oracles-j5",
        "label": "時空の章 Lv5 王冠のダンジョン",
        "atlas": "oracles-j5",
        "tabLabel": "階別・回収"
      },
      {
        "id": "oracles-j6",
        "label": "時空の章 Lv6 人魚の洞窟"
      },
      {
        "id": "oracles-j7",
        "label": "時空の章 Lv7 ジャブジャブ様のお腹",
        "atlas": "oracles-j7",
        "tabLabel": "階別・回収"
      },
      {
        "id": "oracles-j8",
        "label": "時空の章 Lv8 いにしえの墓"
      },
      {
        "id": "oracles-j9",
        "label": "時空の章 暗黒の塔"
      },
      {
        "id": "oracles-j10",
        "label": "時空の章 勇者の洞くつ"
      },
      {
        "id": "oracles-ritual",
        "label": "儀式の間　最後の戦い"
      },
      {
        "id": "oracles-hq",
        "label": "ホロドラム　連動・栽培・山道",
        "atlas": "oracles-world",
        "tabLabel": "連動・山道"
      },
      {
        "id": "oracles-s1",
        "label": "冬の森とメガネ池　｜　Lv2 → Lv5",
        "atlas": "oracles-world",
        "tabLabel": "森・池"
      },
      {
        "id": "oracles-s2",
        "label": "コッコ山　｜　春の花・冬の雪・夏のツタ",
        "atlas": "oracles-world",
        "tabLabel": "コッコ山"
      },
      {
        "id": "oracles-s3",
        "label": "スプール沼と迷いの森　｜　Lv3 → Lv6",
        "atlas": "oracles-world",
        "tabLabel": "沼・遺跡"
      },
      {
        "id": "oracles-s4",
        "label": "墓地と神殿跡　｜　Lv7 → Lv8",
        "atlas": "oracles-world",
        "tabLabel": "墓地・神殿"
      },
      {
        "id": "oracles-sea",
        "label": "ゾーラ海　｜　水面・海底と二つの時代",
        "atlas": "oracles-world",
        "tabLabel": "ゾーラ海"
      },
      {
        "id": "oracles-book",
        "label": "昔の図書館　｜　封印の本と見えない足場",
        "atlas": "oracles-world",
        "tabLabel": "透明床"
      },
      {
        "id": "oracles-isle",
        "label": "ミカヅキ島とあらしの海　｜　潜水の分岐",
        "atlas": "oracles-world",
        "tabLabel": "海底水路"
      },
      {
        "id": "oracles-pd1",
        "label": "ねっこのダンジョン　｜　四隅のブロックと宝箱",
        "atlas": "oracles-d1",
        "tabLabel": "仕掛け"
      },
      {
        "id": "oracles-pd3",
        "label": "どくがの巣穴　｜　石像とボス鍵",
        "atlas": "oracles-d3",
        "tabLabel": "仕掛け"
      },
      {
        "id": "oracles-pd5",
        "label": "一角獣の洞くつ　｜　連動する像と4個の宝箱",
        "atlas": "oracles-d5",
        "tabLabel": "仕掛け"
      },
      {
        "id": "oracles-pj2",
        "label": "翼のダンジョン　｜　色パネルと石像",
        "atlas": "oracles-j2",
        "tabLabel": "仕掛け"
      },
      {
        "id": "oracles-pj3",
        "label": "月影のほこら　｜　隠し鍵と燭台",
        "atlas": "oracles-j3",
        "tabLabel": "仕掛け"
      },
      {
        "id": "oracles-pj5",
        "label": "王冠のダンジョン　｜　杖と連動する像",
        "atlas": "oracles-j5",
        "tabLabel": "仕掛け"
      },
      {
        "id": "oracles-pj7",
        "label": "ジャブジャブ様のお腹　｜　水位とフック",
        "atlas": "oracles-j7",
        "tabLabel": "仕掛け"
      },
      {
        "id": "oracles-climate",
        "label": "四季のロッド　｜　足場の変化",
        "atlas": "oracles-world",
        "tabLabel": "四季の足場"
      }
    ],
    "enemyKinds": [
      {
        "id": "normal",
        "label": "通常"
      },
      {
        "id": "boss",
        "label": "ボス"
      }
    ],
    "enemyFields": [
      {
        "id": "weak",
        "label": "攻め方",
        "type": "text"
      },
      {
        "id": "location",
        "label": "出現",
        "type": "text"
      },
      {
        "id": "phase",
        "label": "区分",
        "type": "text"
      }
    ],
    "cache": "game-guide-studio-v36",
    "cacheFiles": [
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
    ]
  },
  "route": {
    "seasons": [
      {
        "chapterId": "or1-00",
        "title": "始める前に",
        "items": [
          {
            "id": "or1-00-01",
            "title": "最初のデータを残して進める",
            "detail": "初回は大地の章を合言葉なしで始める。クリア後も各データを残す。",
            "section": "or1-00-s1",
            "location": "ファイル選択",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_02.html",
            "blocks": [
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "進行"
                      },
                      {
                        "text": "開始時の入力"
                      },
                      {
                        "text": "終わったら"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "① 大地"
                      },
                      {
                        "text": "新規"
                      },
                      {
                        "text": "ラブレンヌへ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "② 時空"
                      },
                      {
                        "text": "①の合言葉"
                      },
                      {
                        "text": "おもいでを記録"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "③ 時空"
                      },
                      {
                        "text": "②のおもいで"
                      },
                      {
                        "text": "ホロドラムへ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "④ 大地"
                      },
                      {
                        "text": "③の合言葉"
                      },
                      {
                        "text": "全指輪を照合"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "スタジオ上の進行も①→②→③→④の順です。章ごとにチェックを進め、次の進行は画面の切り替えから開きます。"
                  }
                ]
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or1-00-02",
            "title": "かけらと指輪の集め方を決める",
            "detail": "地上のA01は左上。横は英字、縦は数字。Rは鑑定屋での指輪番号。",
            "section": "or1-00-s1",
            "location": "収集の準備",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_02.html",
            "blocks": [
              {
                "type": "text",
                "html": "目標は両順の真エンド、かけら各12種、装備強化、わらしべ、合言葉20件、両方の勇者の洞窟と指輪です。全宝箱、会話や成長の全分岐は含みません。"
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "ショップアドバンスが開かず、対応する引継ぎもない環境ではR15とR52を除く62種が目標です。取得済みの指輪は再回収不要です。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "地上は A01 が北西。地図のタブで四季、海底、仕掛けに切り替えます。ダンジョンは左下の訪問順と右の回収番号を照合。飛び番号の間には通路があります。"
              },
              {
                "type": "text",
                "html": "<b>検証範囲</b>　「動画で部分確認」の表示は該当場面のみ。ほかは攻略資料を基にした手順です。抽選品は入手後の再抽選不要。全通し・最短時間は未検証です。"
              }
            ],
            "map": "oracles-hc"
          },
          {
            "id": "or1-00-03",
            "title": "最初のタネを植える",
            "detail": "敵を倒す移動を栽培とメイプルの両方に使う。看板と累計記録は①に集める。",
            "section": "or1-00-s1",
            "location": "やわらかい土",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_13.html",
            "blocks": [
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "目的"
                      },
                      {
                        "text": "通常"
                      },
                      {
                        "text": "指輪装備"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "ガチャの実"
                      },
                      {
                        "text": "40体"
                      },
                      {
                        "text": "R59で20体"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "メイプル"
                      },
                      {
                        "text": "30体"
                      },
                      {
                        "text": "R16で15体"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "ガチャとメイプルのかけらはそれぞれ1個。出た時点で第9章の該当カードにチェックします。鑑定した指輪を持ち越すときは、赤いヘビから聞いた15文字を相手側の赤いヘビに伝えます。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　連動・山道 12　C03・高ランクの土"
              }
            ],
            "map": "oracles-hq"
          }
        ],
        "sections": [
          {
            "id": "or1-00-s1",
            "title": "両方の章をつなぐ",
            "note": "各ソフトでセーブ枠を2つずつ確保。",
            "map": "oracles-h"
          }
        ]
      },
      {
        "chapterId": "or1-01",
        "title": "01　ホロン村とねっこのダンジョン",
        "items": [
          {
            "id": "or1-01-01",
            "title": "ディンと踊り、勇者の洞窟へ",
            "detail": "ディンと踊り、事件後は西の勇者の洞窟 E14 でウッドソードを入手。",
            "section": "or1-01-s1",
            "location": "ホロン村 E14",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd1.html",
            "blocks": [
              {
                "type": "text",
                "html": "ディンと踊り、事件後は西の勇者の洞窟 E14 でウッドソードを入手。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 1　E14・勇者の洞窟"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or1-01-02",
            "title": "マカの木を起こす",
            "detail": "J14 の門を斬ってマカの木を起こし、ねっこのカギを受領。",
            "section": "or1-01-s1",
            "location": "ホロン村 J14",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd1.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "J14 の門を斬ってマカの木を起こし、ねっこのカギを受領",
                  "I15 で小箱と R01、G15 で木の盾を確保",
                  "村でペック夫妻の子に名前を付ける"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 2　J14・マカの木の門"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or1-01-03",
            "title": "大地のアドバンスゆびわを買う",
            "detail": "GBA判定時は F13 の店で R52 を100ルピーで購入。",
            "section": "or1-01-s1",
            "location": "ホロン村 F13",
            "flag": "optional",
            "flags": [
              "optional"
            ],
            "source": "https://i-njoy.net/zd7_cd1.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "GBA判定時は F13 の店で R52 を100ルピーで購入",
                  "所持済みなら省略"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　連動・山道 1　F13・ショップアドバンス"
              }
            ],
            "map": "oracles-hq"
          },
          {
            "id": "or1-01-04",
            "title": "ねっこのカギを使う",
            "detail": "G10の入口でねっこのカギを使う。",
            "section": "or1-01-s2",
            "location": "ねっこの入口 G10",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd1.html",
            "blocks": [
              {
                "type": "text",
                "html": "G10の入口でねっこのカギを使う。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 5　G10・Lv1・ねっこ"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or1-01-05",
            "title": "木の実ぶくろを取る",
            "detail": "D6 から北へ。右上のブロックを下から押す。東 E5 の小鍵で D5 の西扉を開け、C5 で地図を取る。",
            "section": "or1-01-s3",
            "location": "ねっこのダンジョン",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_d01.html",
            "blocks": [
              {
                "type": "text",
                "html": "<b>仕掛けの図</b>　「階別・回収」タブで地図と番号を照合できます。"
              },
              {
                "type": "list",
                "heading": "地図 01〜16",
                "numbered": true,
                "items": [
                  "D6 から北へ。右上のブロックを下から押す。東 E5 の小鍵で D5 の西扉を開け、C5 で地図を取る。",
                  "C4 のトロッコで B3 へ。高台から C3 でレバーを切り替え、B3 に戻る。敵を全滅させて中央を押し、A3 の種。",
                  "東の E3 で床スイッチ。D3 の爆弾で北壁を開き、中ボスの西 C1 で左端のブロックを上へ。階段の先で袋。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "03"
                      },
                      {
                        "text": "1F E5"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "05"
                      },
                      {
                        "text": "1F C5"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "08"
                      },
                      {
                        "text": "1F C3"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "10"
                      },
                      {
                        "text": "1F A3"
                      },
                      {
                        "text": "箱　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "12"
                      },
                      {
                        "text": "1F E3"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "13"
                      },
                      {
                        "text": "1F D3"
                      },
                      {
                        "text": "箱　爆弾10個"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "16"
                      },
                      {
                        "text": "1F C1"
                      },
                      {
                        "text": "取　木の実ぶくろ"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>動画で部分確認　大地 13:14〜13:29</b>　四隅の右上を押して東へ進み、小鍵を持って戻る場面。"
              }
            ],
            "items": [
              {
                "id": "d1",
                "qty": 1
              }
            ],
            "map": "oracles-pd1"
          },
          {
            "id": "or1-01-05-key",
            "title": "ボス鍵と残りの宝箱を回収する",
            "detail": "D1 のワープで C4 に戻る。燭台2本を点けて西へ。B4 で全滅させボス鍵を取る。",
            "section": "or1-01-s3",
            "location": "大地の章 Lv1 ねっこのダンジョン",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_d01.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 17〜22",
                "numbered": true,
                "items": [
                  "D1 のワープで C4 に戻る。燭台2本を点けて西へ。B4 で全滅させボス鍵を取る。",
                  "E5 へ戻り燭台を2本点火。北の E4 で R41、F4 を通って北のボスへ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "19"
                      },
                      {
                        "text": "1F B4"
                      },
                      {
                        "text": "箱　ボス鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "21"
                      },
                      {
                        "text": "1F E4"
                      },
                      {
                        "text": "箱　ゆびわ"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-d1"
          },
          {
            "id": "or1-01-06",
            "title": "アクオメンタスを倒す",
            "detail": "突進を横にかわし、振り向く前に角を斬る。",
            "section": "or1-01-s3",
            "location": "ねっこのダンジョン F3",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_d01.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "突進を横にかわし、振り向く前に角を斬る",
                  "角が光ったら火の玉の間に入る"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で1つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-d1"
            ],
            "trophy": "or1-01-06-goal",
            "map": "oracles-d1"
          },
          {
            "id": "or1-01-07",
            "title": "村の木を燃やし、図鑑をもらう（かけら1）",
            "detail": "ホロン村 I14 の木を燃やす。",
            "section": "or1-01-s4",
            "location": "村と牧場 I14",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd1.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "ホロン村 I14 の木を燃やす",
                  "J16 で燭台に点火し教授から図鑑をもらう"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地の収集 1　I14・♥01・木を燃やす"
              }
            ],
            "map": "oracles-hc",
            "items": [
              {
                "id": "seasons-h01",
                "qty": 1
              }
            ]
          },
          {
            "id": "or1-01-08",
            "title": "たまごを人形に替える",
            "detail": "I09 マロンに図鑑を渡し、たまごを持ってメイプルに接触。",
            "section": "or1-01-s4",
            "location": "村と牧場 I09",
            "flag": "trade",
            "flags": [
              "trade"
            ],
            "source": "https://i-njoy.net/zd7_cd1.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "I09 マロンに図鑑を渡し、たまごを持ってメイプルに接触",
                  "人形を受け取るまで、移動中も敵を倒す"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "たまごを渡す接触は交換イベントです。かけらが出るまでここで待つ必要はありません。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地の収集 22　I09・ロンロンたまご"
              }
            ],
            "map": "oracles-hc"
          }
        ],
        "sections": [
          {
            "id": "or1-01-s1",
            "title": "ホロン村",
            "note": "ディンと踊り、勇者の洞窟へ。",
            "map": "oracles-h"
          },
          {
            "id": "or1-01-s2",
            "title": "ねっこの入口",
            "note": "ねっこのカギを使う。",
            "map": "oracles-h"
          },
          {
            "id": "or1-01-s3",
            "title": "Lv1　ねっこのダンジョン",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-pd1"
          },
          {
            "id": "or1-01-s4",
            "title": "村と牧場",
            "note": "村の木を燃やし、図鑑をもらう。",
            "map": "oracles-hc"
          }
        ]
      },
      {
        "chapterId": "or1-02",
        "title": "02　冬の力と蛇のなきがら",
        "items": [
          {
            "id": "or1-02-01",
            "title": "ウララを追い、冬の力を得る",
            "detail": "L13 からウララを尾行し K10 でウーラへ。",
            "section": "or1-02-s1",
            "location": "ウーラ世界と冬の森 L13",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd1.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "L13 からウララを尾行し K10 でウーラへ",
                  "E03 のダンスでブーメランを取ったら一旦終了",
                  "J01 の神殿でロッドと冬の力を得る"
                ]
              },
              {
                "type": "text",
                "html": "切り株の上でロッドを振る。力を得た季節だけが選べる。氷は止まらずに渡り、深い雪はスコップで掘る。"
              }
            ],
            "map": "oracles-climate"
          },
          {
            "id": "or1-02-02",
            "title": "煙突からホーリーの家に入る",
            "detail": "L10 で池を凍らせ、O08 でも冬にする。",
            "section": "or1-02-s1",
            "location": "ウーラ世界と冬の森 L10",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd1.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "L10 で池を凍らせ、O08 でも冬にする",
                  "雪から煙突へ入り P08 でスコップ"
                ]
              },
              {
                "type": "text",
                "html": "<b>動画で部分確認　大地 31:57〜32:19</b>　冬の切り株と P11 の氷。南岸右下のかけらは岩の先。今は通過し、腕輪の後に戻る。"
              }
            ],
            "map": "oracles-s1"
          },
          {
            "id": "or1-02-03",
            "title": "蛇のなきがらへ入る",
            "detail": "冬のO11を抜けてN09へ向かう。",
            "section": "or1-02-s1",
            "location": "ウーラ世界と冬の森 O11",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd1.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "O11 の切り株で冬にし、細くなった木の横を通る。フシギの実を補給。",
                  "冬のO11を抜けてN09へ向かう",
                  "爆弾とブーメランを用意する"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 8　N09・Lv2・蛇のなきがら"
              },
              {
                "type": "text",
                "html": "<b>動画で部分確認　大地 34:42</b>　Lv2 前の木でフシギの実を取得。"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or1-02-04",
            "title": "パワーブレスレットを取る",
            "detail": "入口から西へ。B7 の小鍵で入口の先へ。D7 は全滅後にブロックを動かす。",
            "section": "or1-02-s2",
            "location": "蛇のなきがら",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_d02.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 01〜09",
                "numbered": true,
                "items": [
                  "入口から西へ。B7 の小鍵で入口の先へ。D7 は全滅後にブロックを動かす。",
                  "C5 から西の B5 に爆弾を持ち込む。爆風で敵を全滅させ、腕輪の箱を開ける。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "02"
                      },
                      {
                        "text": "1F B8"
                      },
                      {
                        "text": "箱　5ルピー"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "03"
                      },
                      {
                        "text": "1F B7"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "06"
                      },
                      {
                        "text": "1F D7"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "09"
                      },
                      {
                        "text": "1F B5"
                      },
                      {
                        "text": "箱　パワーブレスレット"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "d2",
                "qty": 1
              }
            ],
            "map": "oracles-d2"
          },
          {
            "id": "or1-02-04-key",
            "title": "ボス鍵と残りの宝箱を回収する",
            "detail": "C5 の地図を回収して D6 で全滅後にブロックを動かし、E6 の鍵を取る。",
            "section": "or1-02-s2",
            "location": "大地の章 Lv2 蛇のなきがら",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_d02.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 10〜27",
                "numbered": true,
                "items": [
                  "C5 の地図を回収して D6 で全滅後にブロックを動かし、E6 の鍵を取る。",
                  "E7 から A7、A6 はひびのあるブロックを爆破。F6 の地下から B1 に抜けて C2 の中ボスへ。",
                  "D2 → E2 → F2 → F3 と回り F2 のボス鍵へ。柵の切れ目から下り、D2 のツボ3個の壁を爆破。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "10"
                      },
                      {
                        "text": "1F C5"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "13"
                      },
                      {
                        "text": "1F E6"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "16"
                      },
                      {
                        "text": "1F A6"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "18"
                      },
                      {
                        "text": "1F B1"
                      },
                      {
                        "text": "箱　10ルピー"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "23"
                      },
                      {
                        "text": "1F F2"
                      },
                      {
                        "text": "箱　ボス鍵"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-d2"
          },
          {
            "id": "or1-02-05",
            "title": "ドドンゴを倒す",
            "detail": "息を吸う口に爆弾を入れる。",
            "section": "or1-02-s2",
            "location": "蛇のなきがら F4",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_d02.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "息を吸う口に爆弾を入れる",
                  "爆発で止まったら腕輪で持ち上げ、中央のトゲに4回落とす"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で2つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-d2"
            ],
            "trophy": "or1-02-05-goal",
            "map": "oracles-d2"
          },
          {
            "id": "or1-02-06",
            "title": "森の岩を持ち上げる（かけら2）",
            "detail": "P11 の岩を持ち上げる。",
            "section": "or1-02-s2",
            "location": "Lv2　蛇のなきがら P11",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd1.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "P11 の岩を持ち上げる",
                  "蛇のなきがら東の R44 も捜す"
                ]
              }
            ],
            "map": "oracles-climate",
            "items": [
              {
                "id": "seasons-h02",
                "qty": 1
              }
            ]
          },
          {
            "id": "or1-02-07",
            "title": "積もった雪を渡る（かけら3）",
            "detail": "L14 で冬の雪を渡り K15 の洞窟へ。",
            "section": "or1-02-s2",
            "location": "Lv2　蛇のなきがら L14",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd1.html",
            "blocks": [
              {
                "type": "text",
                "html": "L14 で冬の雪を渡り K15 の洞窟へ。"
              }
            ],
            "map": "oracles-s1",
            "items": [
              {
                "id": "seasons-h03",
                "qty": 1
              }
            ]
          }
        ],
        "sections": [
          {
            "id": "or1-02-s1",
            "title": "ウーラ世界と冬の森",
            "note": "ウララを追い、冬の力を得る。",
            "map": "oracles-climate"
          },
          {
            "id": "or1-02-s2",
            "title": "Lv2　蛇のなきがら",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-d2"
          }
        ]
      },
      {
        "chapterId": "or1-03",
        "title": "03　スプール沼とどくがの巣穴",
        "items": [
          {
            "id": "or1-03-01",
            "title": "グローブを取りリッキーを仲間にする",
            "detail": "笛は買わずダンスの景品でも取らない。",
            "section": "or1-03-s1",
            "location": "ホロドラム平原 I08",
            "flag": "story",
            "flags": [
              "story",
              "deadline"
            ],
            "source": "https://i-njoy.net/zd7_cd1.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "笛は買わずダンスの景品でも取らない",
                  "I08 でグローブを取り E06 のリッキーに渡して仲間にする"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 10　E06・リッキー"
              }
            ],
            "map": "oracles-h",
            "deadline": "リッキーと合流する前に、店やダンスで別の笛を取らない。"
          },
          {
            "id": "or1-03-02",
            "title": "鉄のナベを受け取り水門を開く",
            "detail": "D11 で人形を鉄のナベに交換。",
            "section": "or1-03-s1",
            "location": "ホロドラム平原 D11",
            "flag": "trade",
            "flags": [
              "trade"
            ],
            "source": "https://i-njoy.net/zd7_cd1.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "D11 で人形を鉄のナベに交換",
                  "C08 でサッサの実を補給",
                  "C07 のレバーで鍵を出し B09 で開門"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 12　B09・水門"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or1-03-03",
            "title": "砂浜を掘ってリボンを買う",
            "detail": "A12 からウーラへ。",
            "section": "or1-03-s2",
            "location": "ウーラマーケット A12",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd1.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "A12 からウーラへ",
                  "砂浜でホシの鉄を掘り、F05 でリボンに交換する"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　ウーラ 6　H08・ウララ"
              }
            ],
            "map": "oracles-u"
          },
          {
            "id": "or1-03-04",
            "title": "マーケットでかけらと爆弾を交換する（かけら4）",
            "detail": "F05 でクズ鉄20＋アチチ10を支払う。",
            "section": "or1-03-s2",
            "location": "ウーラマーケット F05",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd1.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "F05 でクズ鉄20＋アチチ10を支払う",
                  "爆弾10＋クズ鉄50の爆弾強化も済ませる"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "両方合わせてクズ鉄70個、アチチ10個、爆弾10個です。リボンを先に受け取ります。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　ウーラ 5　F05・♥04・マーケット"
              }
            ],
            "map": "oracles-u",
            "items": [
              {
                "id": "seasons-h04",
                "qty": 1
              }
            ]
          },
          {
            "id": "or1-03-05",
            "title": "ウララと扉を開けて夏を迎える",
            "detail": "H08 でウララにリボンを渡し F04 の扉を開け、夏の力を取得。",
            "section": "or1-03-s2",
            "location": "ウーラマーケット H08",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd1.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "H08 でウララにリボンを渡し F04 の扉を開け、夏の力を取得",
                  "H06 から戻り A08 で夏にしてツタを登る"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　ウーラ 7　F04・鍵を使う扉"
              }
            ],
            "map": "oracles-u"
          },
          {
            "id": "or1-03-06",
            "title": "夏のツタでどくがの巣穴へ",
            "detail": "夏のA08からツタを登り、A07の入口へ。",
            "section": "or1-03-s2",
            "location": "ウーラマーケット A08",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd1.html",
            "blocks": [
              {
                "type": "text",
                "html": "夏のA08からツタを登り、A07の入口へ。"
              }
            ],
            "map": "oracles-s3"
          },
          {
            "id": "or1-03-07",
            "title": "ロック鳥の羽根を取る",
            "detail": "地下 D5 で鍵を取って E4 の階段へ。1F E4 のブロックを押し、北で爆弾と地図を回収。",
            "section": "or1-03-s3",
            "location": "どくがの巣穴",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_d03.html",
            "blocks": [
              {
                "type": "text",
                "html": "<b>仕掛けの図</b>　「階別・回収」タブで地図と番号を照合できます。"
              },
              {
                "type": "list",
                "heading": "地図 01〜13",
                "numbered": true,
                "items": [
                  "地下 D5 で鍵を取って E4 の階段へ。1F E4 のブロックを押し、北で爆弾と地図を回収。",
                  "D4 の南側の像を北と同じ青3・赤3に並べる。A3 で解錠し A2 を全滅させる。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "06"
                      },
                      {
                        "text": "B1F D5"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "09"
                      },
                      {
                        "text": "1F E3"
                      },
                      {
                        "text": "箱　爆弾10個"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "10"
                      },
                      {
                        "text": "1F E2"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "13"
                      },
                      {
                        "text": "1F A2"
                      },
                      {
                        "text": "箱　ロック鳥の羽根"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "d3",
                "qty": 1
              }
            ],
            "map": "oracles-pd3"
          },
          {
            "id": "or1-03-07-key",
            "title": "ボス鍵と残りの宝箱を回収する",
            "detail": "地下 A3 の30ルピーを拾い、D3 の動く足場から東の階段へ。1F D1 で鍵、B1 でコンパス。",
            "section": "or1-03-s3",
            "location": "大地の章 Lv3 どくがの巣穴",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_d03.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 14〜27",
                "numbered": true,
                "items": [
                  "地下 A3 の30ルピーを拾い、D3 の動く足場から東の階段へ。1F D1 で鍵、B1 でコンパス。",
                  "地下 C4 の中ボスの後は1F A4 から地下へ。中央のブロックを右の穴に落とし、羽根で渡ってボス鍵。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "15"
                      },
                      {
                        "text": "B1F A3"
                      },
                      {
                        "text": "箱　30ルピー"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "16"
                      },
                      {
                        "text": "B1F D3"
                      },
                      {
                        "text": "取　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "18"
                      },
                      {
                        "text": "1F D1"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "20"
                      },
                      {
                        "text": "1F B1"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "25"
                      },
                      {
                        "text": "B1F A4"
                      },
                      {
                        "text": "箱　ボス鍵"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-d3"
          },
          {
            "id": "or1-03-08",
            "title": "ガモスを倒す",
            "detail": "小さな蛾を先に払い、中央に戻った本体を斬る。",
            "section": "or1-03-s3",
            "location": "どくがの巣穴 1F C3",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_d03.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "小さな蛾を先に払い、中央に戻った本体を斬る",
                  "飛行中の弾を羽根で跳び、穴を避ける"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で3つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-d3"
            ],
            "trophy": "or1-03-08-goal",
            "map": "oracles-d3"
          },
          {
            "id": "or1-03-09",
            "title": "平原で指輪を拾う",
            "detail": "ホロドラム平原のR43とボクシング場南西のR36を確認。",
            "section": "or1-03-s4",
            "location": "ホロドラム平原",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_cd1.html",
            "blocks": [
              {
                "type": "text",
                "html": "ホロドラム平原のR43とボクシング場南西のR36を確認。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 9　I08・ボクシング場"
              },
              {
                "type": "text",
                "html": "以降は看板を見たら壊す。100枚でウーラ世界の看板好きに報告して R56。討伐1,000・累計10,000ルピー・鑑定100個は鑑定屋に戻るたび確認。"
              }
            ],
            "map": "oracles-h"
          }
        ],
        "sections": [
          {
            "id": "or1-03-s1",
            "title": "ホロドラム平原",
            "note": "グローブを取りリッキーを仲間にする。",
            "map": "oracles-h"
          },
          {
            "id": "or1-03-s2",
            "title": "ウーラマーケット",
            "note": "砂浜を掘ってリボンを買う。",
            "map": "oracles-u"
          },
          {
            "id": "or1-03-s3",
            "title": "Lv3　どくがの巣穴",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-pd3"
          },
          {
            "id": "or1-03-s4",
            "title": "ホロドラム平原",
            "note": "村へ戻る途中で確認。",
            "map": "oracles-h"
          }
        ]
      },
      {
        "chapterId": "or1-04",
        "title": "04　コッコ山と龍の舞うダンジョン",
        "items": [
          {
            "id": "or1-04-01",
            "title": "滝の試験で水かきを取る",
            "detail": "P06 のピューの実を確保。",
            "section": "or1-04-s1",
            "location": "水びたしの村 P06",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "P06 のピューの実を確保",
                  "N07 でウィウィを助け、N03 の滝の試験に合格",
                  "すもぐり名人から水かきを得る"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 15　N03・滝の試験"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or1-04-02",
            "title": "ボスブリンの爆弾を投げ返す（かけら5）",
            "detail": "L06 でボスブリンを倒して宝箱を開く。",
            "section": "or1-04-s1",
            "location": "水びたしの村 L06",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd2.html",
            "blocks": [
              {
                "type": "text",
                "html": "L06 でボスブリンを倒して宝箱を開く。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地の収集 4　L06・♥05・要塞跡"
              }
            ],
            "map": "oracles-hc",
            "items": [
              {
                "id": "seasons-h05",
                "qty": 1
              }
            ]
          },
          {
            "id": "or1-04-03",
            "title": "兄弟を追って羽根を取り返す",
            "detail": "O05 を夏にしツタを登る。",
            "section": "or1-04-s2",
            "location": "お宝の森とゴロン山 O05",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "O05 を夏にしツタを登る",
                  "O01 から O02 の扉に落ちる",
                  "兄弟を尾行し A07 で羽根を掘り返す",
                  "E06 の通路から春の力を取りに行く",
                  "E06の地下通路で神殿へ戻り、春の塔に入って春の力を受け取る"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　ウーラ 11　A07・羽根を掘り出す"
              }
            ],
            "map": "oracles-u"
          },
          {
            "id": "or1-04-04",
            "title": "スープをダイゴロンに届ける",
            "detail": "F05 でメンバーズカード、C03 でナベをスープに交換。",
            "section": "or1-04-s2",
            "location": "お宝の森とゴロン山 F05",
            "flag": "trade",
            "flags": [
              "trade"
            ],
            "source": "https://i-njoy.net/zd7_cd2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "F05 でメンバーズカード、C03 でナベをスープに交換",
                  "D06 から帰還し I01 でスープをゴロンつぼに",
                  "J02 で小箱を強化し、山で R06 を確認"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　ウーラ 13　C03・料理人"
              }
            ],
            "map": "oracles-u"
          },
          {
            "id": "or1-04-05",
            "title": "魚を届けてメガホンをもらう",
            "detail": "N05 インゴー → H12 ホーンの順で、つぼを魚、魚をメガホンに。",
            "section": "or1-04-s3",
            "location": "村と沼の寄り道 N05",
            "flag": "trade",
            "flags": [
              "trade",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "N05 インゴー → H12 ホーンの順で、つぼを魚、魚をメガホンに",
                  "G15 の店の地下で袋強化（300ルピー）とタカラの地図（200ルピー）",
                  "夏の G11 で老人に会い金の魔物狩りを開始",
                  "F12 のほらで丸い宝石"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "地下の買い物は計500ルピー。夏にG11で金の魔物の話を聞いておくと、各地の寄り道をまとめられます。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地の収集 25　N05・サカナ"
              }
            ],
            "map": "oracles-hc",
            "items": [
              {
                "id": "or1-04-05-gem",
                "qty": 1
              }
            ]
          },
          {
            "id": "or1-04-06",
            "title": "沼のツタを消し金オクタを倒す（かけら6）",
            "detail": "B12 を春にする。",
            "section": "or1-04-s3",
            "location": "村と沼の寄り道 B12",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "B12 を春にする",
                  "A08 で夏にして A13 の金オクタを倒す"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地の収集 5　B12・♥06・春の沼"
              }
            ],
            "map": "oracles-hc",
            "items": [
              {
                "id": "seasons-h06",
                "qty": 1
              }
            ]
          },
          {
            "id": "or1-04-07",
            "title": "冬の沼で四角い宝石を取る",
            "detail": "同じ沼で A08 を冬に切り替え C13 で四角い宝石。",
            "section": "or1-04-s3",
            "location": "村と沼の寄り道 A08",
            "flag": "story",
            "flags": [
              "story",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd2.html",
            "blocks": [
              {
                "type": "text",
                "html": "同じ沼で A08 を冬に切り替え C13 で四角い宝石。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地の収集 11　C13・四角い宝石・①"
              }
            ],
            "map": "oracles-hc",
            "items": [
              {
                "id": "or1-04-07-gem",
                "qty": 1
              }
            ]
          },
          {
            "id": "or1-04-08",
            "title": "夏のメガネ池で地下に下りる（かけら7）",
            "detail": "K11 は夏の池の地下。",
            "section": "or1-04-s3",
            "location": "村と沼の寄り道 K11",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd2.html",
            "blocks": [
              {
                "type": "text",
                "html": "K11 は夏の池の地下。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地の収集 6　K11・♥07・夏の池"
              }
            ],
            "map": "oracles-hc",
            "items": [
              {
                "id": "seasons-h07",
                "qty": 1
              }
            ]
          },
          {
            "id": "or1-04-09",
            "title": "海岸の小島でバツ形の宝石を取る",
            "detail": "E15の燭台を点け、橋でE16へ渡る。",
            "section": "or1-04-s3",
            "location": "西の海岸",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd2.html",
            "blocks": [
              {
                "type": "text",
                "html": "砂浜の燭台をアチチの実で点けます。橋の先で宝石を取り、春のF14では金タートナックを倒します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地の収集 15　E16・バツ形の宝石"
              }
            ],
            "map": "oracles-hc",
            "items": [
              {
                "id": "or1-04-09-gem",
                "qty": 1
              }
            ]
          },
          {
            "id": "or1-04-10",
            "title": "青コッコで崖を登り鍵を取る",
            "detail": "O03 を春にして P02 の青コッコで上へ。",
            "section": "or1-04-s4",
            "location": "コッコ山 O03",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "O03 を春にして P02 の青コッコで上へ",
                  "P01 のバナナとその下の R40 を確認",
                  "P03 でムッシュにバナナを渡し K02 で鍵を拾う"
                ]
              }
            ],
            "map": "oracles-s2"
          },
          {
            "id": "or1-04-11",
            "title": "タロンを起こして滝を止める",
            "detail": "L02 でタロンをメガホンで起こしキノコをもらう。",
            "section": "or1-04-s4",
            "location": "コッコ山 L02",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "L02 でタロンをメガホンで起こしキノコをもらう",
                  "洞窟で R46",
                  "N02 を冬にし M01 の青コッコで渡る",
                  "N01 で滝を止め N02 を夏にする"
                ]
              }
            ],
            "map": "oracles-s2"
          },
          {
            "id": "or1-04-12",
            "title": "夏のツタで滝の入口へ登る",
            "detail": "N02を夏にし、滝が消えた所のツタを登る。",
            "section": "or1-04-s4",
            "location": "コッコ山 N02",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd2.html",
            "blocks": [
              {
                "type": "text",
                "html": "N02を夏にし、滝が消えた所のツタを登る。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 19　N02・Lv4・龍の舞うダンジョン"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or1-04-13",
            "title": "パチンコを取る",
            "detail": "2F B2 で壁を爆破し C2 の鍵。A3 のスイッチに像を載せ、階段を経て1F F3 の鍵と B3 の地図。",
            "section": "or1-04-s5",
            "location": "龍の舞うダンジョン",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_d04.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 01〜28",
                "numbered": true,
                "items": [
                  "2F B2 で壁を爆破し C2 の鍵。A3 のスイッチに像を載せ、階段を経て1F F3 の鍵と B3 の地図。",
                  "2F D4 で壁を爆破。E4 で全滅後、ブロックを左へ。2F C1 は水に潜って小鍵。",
                  "1F C1 の鍵、C3 の中ボスを越えて D6 から西の C6 へ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "02"
                      },
                      {
                        "text": "2F C3"
                      },
                      {
                        "text": "箱　爆弾10個"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "04"
                      },
                      {
                        "text": "2F C2"
                      },
                      {
                        "text": "取　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "11"
                      },
                      {
                        "text": "1F F3"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "12"
                      },
                      {
                        "text": "1F B3"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "15"
                      },
                      {
                        "text": "2F E4"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "19"
                      },
                      {
                        "text": "2F C1"
                      },
                      {
                        "text": "潜　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "24"
                      },
                      {
                        "text": "1F C1"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "28"
                      },
                      {
                        "text": "1F C6"
                      },
                      {
                        "text": "箱　パチンコ"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "d4",
                "qty": 1
              }
            ],
            "map": "oracles-d4"
          },
          {
            "id": "or1-04-13-key",
            "title": "ボス鍵と残りの宝箱を回収する",
            "detail": "1F E3 は水中にボス鍵がある。C1 側へ回り、D1 の小鍵も取る。",
            "section": "or1-04-s5",
            "location": "大地の章 Lv4 龍の舞うダンジョン",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_d04.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 29〜39",
                "numbered": true,
                "items": [
                  "1F E3 は水中にボス鍵がある。C1 側へ回り、D1 の小鍵も取る。",
                  "C4 から西、B3 で鍵ブロックを開けて地下 B2 → C1 → D1。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "32"
                      },
                      {
                        "text": "1F E3"
                      },
                      {
                        "text": "潜　ボス鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "34"
                      },
                      {
                        "text": "1F D1"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-d4"
          },
          {
            "id": "or1-04-14",
            "title": "ゴーマを倒す",
            "detail": "ハサミを振り上げて目が開いたらアチチかイテテを撃つ。",
            "section": "or1-04-s5",
            "location": "龍の舞うダンジョン B1F D1",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_d04.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "ハサミを振り上げて目が開いたらアチチかイテテを撃つ",
                  "直後の突進は横へ跳ぶ"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で4つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-d4"
            ],
            "trophy": "or1-04-14-goal",
            "map": "oracles-d4"
          },
          {
            "id": "or1-04-15",
            "title": "滝の右で三角の宝石を取る",
            "detail": "N02 右端の水中で三角の宝石を確保。",
            "section": "or1-04-s6",
            "location": "Lv4　龍の舞うダンジョン N02",
            "flag": "story",
            "flags": [
              "story",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd2.html",
            "blocks": [
              {
                "type": "text",
                "html": "N02 右端の水中で三角の宝石を確保。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地の収集 13　N02・三角の宝石・①"
              }
            ],
            "map": "oracles-hc",
            "items": [
              {
                "id": "or1-04-15-gem",
                "qty": 1
              }
            ]
          },
          {
            "id": "or1-04-16",
            "title": "崖から下りてキノコを届ける（かけら8）",
            "detail": "春にして N02 から N03 へ飛び降りる。",
            "section": "or1-04-s7",
            "location": "シロップの店と風車 N02",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "春にして N02 から N03 へ飛び降りる",
                  "冬の O06 でキノコを木彫りのハトに",
                  "H14 時計屋 → K14 風車で油を経て蓄音機を得る"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地の収集 7　N03・♥08・春の崖"
              }
            ],
            "map": "oracles-hc",
            "items": [
              {
                "id": "seasons-h08",
                "qty": 1
              }
            ]
          }
        ],
        "sections": [
          {
            "id": "or1-04-s1",
            "title": "水びたしの村",
            "note": "滝の試験で水かきを取る。",
            "map": "oracles-h"
          },
          {
            "id": "or1-04-s2",
            "title": "お宝の森とゴロン山",
            "note": "兄弟を追って羽根を取り返す。",
            "map": "oracles-u"
          },
          {
            "id": "or1-04-s3",
            "title": "村と沼の寄り道",
            "note": "魚を届けてメガホンをもらう。",
            "map": "oracles-hc"
          },
          {
            "id": "or1-04-s4",
            "title": "コッコ山",
            "note": "青コッコで崖を登り鍵を取る。",
            "map": "oracles-s2"
          },
          {
            "id": "or1-04-s5",
            "title": "Lv4　龍の舞うダンジョン",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-d4"
          },
          {
            "id": "or1-04-s6",
            "title": "滝の下",
            "note": "崖を下りる前に水面を確認。",
            "map": "oracles-hc"
          },
          {
            "id": "or1-04-s7",
            "title": "シロップの店と風車",
            "note": "崖から下りてキノコを届ける。",
            "map": "oracles-hc"
          }
        ]
      },
      {
        "chapterId": "or1-05",
        "title": "05　秋の力と一角獣の洞窟",
        "items": [
          {
            "id": "or1-05-01",
            "title": "バクダン花で秋の塔を開く",
            "detail": "J12 からウーラへ。",
            "section": "or1-05-s1",
            "location": "メガネ池と秋の塔 J12",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "J12 からウーラへ",
                  "J07 のバクダン花を K01 に運び、秋を解放"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　ウーラ 18　J07・バクダン花"
              }
            ],
            "map": "oracles-u"
          },
          {
            "id": "or1-05-02",
            "title": "秋のキノコを抜いて洞窟へ",
            "detail": "K05から帰還し、J10を秋にする。",
            "section": "or1-05-s1",
            "location": "メガネ池と秋の塔 K05",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "K05から帰還し、J10を秋にする",
                  "岩キノコを抜いてK09に入る"
                ]
              }
            ],
            "map": "oracles-s1"
          },
          {
            "id": "or1-05-03",
            "title": "マグネグローブを取る",
            "detail": "D7 の右の車で D5 の鍵。戻って同じ車に乗り、レバーで東へ。E6 の地下経由で C3 へ。",
            "section": "or1-05-s2",
            "location": "一角獣の洞窟",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_d05.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 01〜10",
                "numbered": true,
                "items": [
                  "D7 の右の車で D5 の鍵。戻って同じ車に乗り、レバーで東へ。E6 の地下経由で C3 へ。",
                  "D3 の地図、B2 を経て A2 でグローブ。極性を切り替え、鉄柱に引き寄せて穴を渡る。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "04"
                      },
                      {
                        "text": "1F D5"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "08"
                      },
                      {
                        "text": "1F D3"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "10"
                      },
                      {
                        "text": "1F A2"
                      },
                      {
                        "text": "箱　マグネグローブ"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "d5",
                "qty": 1
              }
            ],
            "map": "oracles-d5"
          },
          {
            "id": "or1-05-03-key",
            "title": "ボス鍵と残りの宝箱を回収する",
            "detail": "ボス鍵と残りの宝箱を回収する",
            "section": "or1-05-s2",
            "location": "大地の章 Lv5 一角獣の洞くつ",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_d05.html",
            "blocks": [
              {
                "type": "text",
                "html": "<b>仕掛けの図</b>　「階別・回収」タブで地図と番号を照合できます。"
              },
              {
                "type": "list",
                "heading": "地図 11〜36",
                "numbered": true,
                "items": [
                  "C4 は右の像を下3・右2・上1。A4 では騎士の初期位置を覚え、倒した順に4箱を開ける。",
                  "B7 の鍵を取ったら D7 へ。左の車で西の C6 の鍵、次に直進して E5 で全滅後に球を出す。",
                  "D7 の鍵を忘れずに。中ボス後、F5 から東を回って E4 の球を移動。反対側から引いて床を押し E3 の鍵へ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "13"
                      },
                      {
                        "text": "1F B5"
                      },
                      {
                        "text": "箱　100ルピー"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "15"
                      },
                      {
                        "text": "1F A4"
                      },
                      {
                        "text": "箱　4連宝箱・小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "18"
                      },
                      {
                        "text": "1F A6"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "20"
                      },
                      {
                        "text": "1F B7"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "22"
                      },
                      {
                        "text": "1F C6"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "28"
                      },
                      {
                        "text": "1F D7"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "34"
                      },
                      {
                        "text": "1F E3"
                      },
                      {
                        "text": "取　ボス鍵"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-pd5"
          },
          {
            "id": "or1-05-04",
            "title": "デグドガを倒す",
            "detail": "鉄球と反対側へ逃げて着地を誘い、N極で引いてぶつける。",
            "section": "or1-05-s2",
            "location": "一角獣の洞窟 E2",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_d05.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "鉄球と反対側へ逃げて着地を誘い、N極で引いてぶつける",
                  "分裂後も鉄球を往復させる"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で5つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-d5"
            ],
            "trophy": "or1-05-04-goal",
            "map": "oracles-d5"
          },
          {
            "id": "or1-05-05",
            "title": "赤と青の鉄を合わせて盾を鍛える",
            "detail": "ウーラ I06・B05 の赤と青の鉄を J05 で合成。",
            "section": "or1-05-s3",
            "location": "鍛冶屋と金の魔物 I06",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "ウーラ I06・B05 の赤と青の鉄を J05 で合成",
                  "D04 の鍛冶屋で盾を強化",
                  "看板を累計100枚壊したらウーラの看板好きから R56"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　ウーラ 17　D04・鍛冶屋"
              }
            ],
            "map": "oracles-u"
          },
          {
            "id": "or1-05-06",
            "title": "金モリブリンを倒す",
            "detail": "O09 を秋にし N09 で金モリブリンを倒す。",
            "section": "or1-05-s3",
            "location": "鍛冶屋と金の魔物 O09",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd2.html",
            "blocks": [
              {
                "type": "text",
                "html": "O09 を秋にし N09 で金モリブリンを倒す。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地の収集 19　N09・秋・モリブリン"
              }
            ],
            "map": "oracles-hc"
          }
        ],
        "sections": [
          {
            "id": "or1-05-s1",
            "title": "メガネ池と秋の塔",
            "note": "バクダン花で秋の塔を開く。",
            "map": "oracles-u"
          },
          {
            "id": "or1-05-s2",
            "title": "Lv5　一角獣の洞窟",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-d5"
          },
          {
            "id": "or1-05-s3",
            "title": "鍛冶屋と金の魔物",
            "note": "赤と青の鉄を合わせて盾を鍛える。",
            "map": "oracles-u"
          }
        ]
      },
      {
        "chapterId": "or1-06",
        "title": "06　迷いの森と古代の遺跡",
        "items": [
          {
            "id": "or1-06-01",
            "title": "宝石を4個はめて遺跡に入る",
            "detail": "D07 に宝石4個をはめる。",
            "section": "or1-06-s1",
            "location": "ターム遺跡 D07",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd2.html",
            "blocks": [
              {
                "type": "text",
                "html": "<b>D07 の門の前で確認</b>　丸・F12、四角・冬 C13、バツ・E16、三角・N02 の水中。"
              },
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "D07 に宝石4個をはめる",
                  "D06 夏でツタを登って C06 の像を押し、冬にして雪から階段へ",
                  "C05 を冬にし D05 の金ライネルを倒す"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 22　D07・宝石の門"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or1-06-02",
            "title": "金の魔物4体の報酬を受け取る",
            "detail": "金4体が済んだら夏の G11 で R08 を受け取り装備。",
            "section": "or1-06-s1",
            "location": "ターム遺跡 G11",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "金4体が済んだら夏の G11 で R08 を受け取り装備",
                  "ターム遺跡に戻り、氷上に像を動かして秋にする",
                  "D05 地下で道順を聞く"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地の収集 16　G11・夏・金の魔物の報酬"
              }
            ],
            "map": "oracles-hc"
          },
          {
            "id": "or1-06-03",
            "title": "西へ4回進んで剣を取る",
            "detail": "B06 の木を燃やし地下で蓄音機を使う。",
            "section": "or1-06-s2",
            "location": "迷いの森 B06",
            "flag": "trade",
            "flags": [
              "trade"
            ],
            "source": "https://i-njoy.net/zd7_cd2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "B06 の木を燃やし地下で蓄音機を使う",
                  "A05 から冬・秋・春・夏の順に毎回西へ進み剣を強化"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "剣を取る道と森を抜ける道は別です。剣を取ったら切り株まで戻ります。"
                  }
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "季節"
                      },
                      {
                        "text": "剣を取る"
                      },
                      {
                        "text": "森を抜ける"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "冬"
                      },
                      {
                        "text": "西"
                      },
                      {
                        "text": "西"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "秋"
                      },
                      {
                        "text": "西"
                      },
                      {
                        "text": "南"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "春"
                      },
                      {
                        "text": "西"
                      },
                      {
                        "text": "東"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "夏"
                      },
                      {
                        "text": "西"
                      },
                      {
                        "text": "北"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 23　A05・迷いの森"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or1-06-04",
            "title": "迷いの森を北へ抜ける",
            "detail": "A05 に戻り、冬は西、秋は南、春は東、夏は北。",
            "section": "or1-06-s2",
            "location": "迷いの森 A05",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "A05 に戻り、冬は西、秋は南、春は東、夏は北",
                  "B02 を冬にして B01 の像を動かし、春の花で上へ"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "季節"
                      },
                      {
                        "text": "剣を取る"
                      },
                      {
                        "text": "森を抜ける"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "冬"
                      },
                      {
                        "text": "西"
                      },
                      {
                        "text": "西"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "秋"
                      },
                      {
                        "text": "西"
                      },
                      {
                        "text": "南"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "春"
                      },
                      {
                        "text": "西"
                      },
                      {
                        "text": "東"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "夏"
                      },
                      {
                        "text": "西"
                      },
                      {
                        "text": "北"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-s3"
          },
          {
            "id": "or1-06-05",
            "title": "古代の遺跡を登る",
            "detail": "春の花で登り、A01の入口に向かう。",
            "section": "or1-06-s2",
            "location": "迷いの森 A01",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd2.html",
            "blocks": [
              {
                "type": "text",
                "html": "春の花で登り、A01の入口に向かう。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 24　A01・Lv6・古代の遺跡"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or1-06-06",
            "title": "マジカルブーメランを取る",
            "detail": "C2 の回転床を東へ抜け一周。次は西へ。B1 で N 球を床に載せて鍵。セーブして入口から再開。",
            "section": "or1-06-s3",
            "location": "古代の遺跡",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_d06.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 01〜20",
                "numbered": true,
                "items": [
                  "C2 の回転床を東へ抜け一周。次は西へ。B1 で N 球を床に載せて鍵。セーブして入口から再開。",
                  "D1 のコンパスから上へ。2F C2 のジャンプ台を右に動かして3F へ。南から東へ進み D3。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "04"
                      },
                      {
                        "text": "1F E2"
                      },
                      {
                        "text": "取　5ルピー"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "10"
                      },
                      {
                        "text": "1F B1"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "13"
                      },
                      {
                        "text": "1F D1"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "16"
                      },
                      {
                        "text": "2F D1"
                      },
                      {
                        "text": "箱　爆弾10個"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "17"
                      },
                      {
                        "text": "2F D2"
                      },
                      {
                        "text": "箱　5ルピー"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "18"
                      },
                      {
                        "text": "2F C2"
                      },
                      {
                        "text": "取　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "20"
                      },
                      {
                        "text": "3F D3"
                      },
                      {
                        "text": "箱　マジカルブーメラン"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "d6",
                "qty": 1
              }
            ],
            "map": "oracles-d6"
          },
          {
            "id": "or1-06-06-key",
            "title": "ボス鍵と残りの宝箱を回収する",
            "detail": "1F A3 の動く床から燭台5本を点火。階段を出し、2F A3 のボス鍵を回収。",
            "section": "or1-06-s3",
            "location": "大地の章 Lv6 古代の遺跡",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_d06.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 21〜45",
                "numbered": true,
                "items": [
                  "1F A3 の動く床から燭台5本を点火。階段を出し、2F A3 のボス鍵を回収。",
                  "3F B3 は全滅後に左上を押す。B2 から2F の鍵を取りに下り、ジャンプ台で復帰。",
                  "3F B1 の中ボスを倒す。4F C2 のジャンプ台を壁際へ動かす。5F でスイッチを叩き、階段で反対側へ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "23"
                      },
                      {
                        "text": "1F B2"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "24"
                      },
                      {
                        "text": "1F A2"
                      },
                      {
                        "text": "箱　10ルピー"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "31"
                      },
                      {
                        "text": "2F A3"
                      },
                      {
                        "text": "箱　ボス鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "35"
                      },
                      {
                        "text": "2F B2"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-d6"
          },
          {
            "id": "or1-06-07",
            "title": "テスチタートを倒す",
            "detail": "花が開いた順にブーメランで切る。",
            "section": "or1-06-s3",
            "location": "古代の遺跡 5F C1",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_d06.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "花が開いた順にブーメランで切る",
                  "4つ落としたら本体に当て続け、現れた核にパチンコでアチチを撃つ"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で6つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-d6"
            ],
            "trophy": "or1-06-07-goal",
            "map": "oracles-d6"
          },
          {
            "id": "or1-06-08",
            "title": "高ランクの土で栽培を始める",
            "detail": "C03・I04を通ったら植え、敵撃破を稼いでから再訪する。",
            "section": "or1-06-s4",
            "location": "神殿跡周辺",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_13.html",
            "blocks": [
              {
                "type": "text",
                "html": "C03・I04を通ったら植え、敵撃破を稼いでから再訪する。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　連動・山道 12　C03・高ランクの土"
              }
            ],
            "map": "oracles-hq"
          }
        ],
        "sections": [
          {
            "id": "or1-06-s1",
            "title": "ターム遺跡",
            "note": "宝石を4個はめて遺跡に入る。",
            "map": "oracles-h"
          },
          {
            "id": "or1-06-s2",
            "title": "迷いの森",
            "note": "西へ4回進んで剣を取る。",
            "map": "oracles-h"
          },
          {
            "id": "or1-06-s3",
            "title": "Lv6　古代の遺跡",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-d6"
          },
          {
            "id": "or1-06-s4",
            "title": "神殿跡周辺",
            "note": "後で再訪する場所を確認。",
            "map": "oracles-hq"
          }
        ]
      },
      {
        "chapterId": "or1-07",
        "title": "07　海賊船と冒険者の墓",
        "items": [
          {
            "id": "or1-07-01",
            "title": "船員の引き出しを覚えて門を開く",
            "detail": "H16 からウーラ C08 の船長へ。",
            "section": "or1-07-s1",
            "location": "サマサ砂漠 H16",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd3.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "H16 からウーラ C08 の船長へ",
                  "2階で引き出しの順を記録",
                  "K15 から M16 の門に向かい、同じ順番で操作"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "引き出しの動きをその場でメモ。砂漠の門で左から何番目かを再現します。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　ウーラ 20　C08・船長と海賊"
              }
            ],
            "map": "oracles-u"
          },
          {
            "id": "or1-07-02",
            "title": "ガイコツを担いで流砂を選ぶ",
            "detail": "O15 の幽霊と話し P12 で頭骨を担ぐ。",
            "section": "or1-07-s1",
            "location": "サマサ砂漠 O15",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd3.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "O15 の幽霊と話し P12 で頭骨を担ぐ",
                  "反応した流砂でドラを拾い砂漠の R14 も確認",
                  "D04 で修理し C08 に納品"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 27　P12・ガイコツ"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or1-07-03",
            "title": "海賊船から墓地へ渡る",
            "detail": "西の海岸でR13を探す。",
            "section": "or1-07-s2",
            "location": "西の海岸 C14",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd3.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "西の海岸でR13を探す",
                  "C14を夏にし、A16のツタを登って墓地A14へ"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 28　A14・Lv7・冒険者の墓"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or1-07-04",
            "title": "ハネマントを取る",
            "detail": "1F D1 の鍵で C3 を開ける。D3 全滅で R02。C2 の燭台2本を点けて幽霊を倒し C1 西壁を爆破。",
            "section": "or1-07-s3",
            "location": "冒険者の墓",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_d07.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 01〜33",
                "numbered": true,
                "items": [
                  "1F D1 の鍵で C3 を開ける。D3 全滅で R02。C2 の燭台2本を点けて幽霊を倒し C1 西壁を爆破。",
                  "B1 の上下階は別の鍵。地下2階の鍵も拾い、B3 の階段から A2 の上下移動を経て地下1階 A1 のマントへ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "04"
                      },
                      {
                        "text": "1F D1"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "06"
                      },
                      {
                        "text": "1F D3"
                      },
                      {
                        "text": "箱　ゆびわ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "09"
                      },
                      {
                        "text": "1F B1"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "14"
                      },
                      {
                        "text": "B1F B1"
                      },
                      {
                        "text": "取　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "19"
                      },
                      {
                        "text": "B2F B1"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "22"
                      },
                      {
                        "text": "1F B3"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "33"
                      },
                      {
                        "text": "B1F A1"
                      },
                      {
                        "text": "箱　ハネマント"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "d7",
                "qty": 1
              }
            ],
            "map": "oracles-d7"
          },
          {
            "id": "or1-07-04-key",
            "title": "ボス鍵と残りの宝箱を回収する",
            "detail": "地下1階 D1 は N 球で床を押す。地下2階 C5 の中ボスを経て D5 の階段迷路へ。",
            "section": "or1-07-s3",
            "location": "大地の章 Lv7 冒険者の墓",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_d07.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 34〜49",
                "numbered": true,
                "items": [
                  "地下1階 D1 は N 球で床を押す。地下2階 C5 の中ボスを経て D5 の階段迷路へ。",
                  "D3 の落下鍵を拾う。地下1階 E1 の敵を全滅させボス鍵。D5 の迷路から C5 へ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "36"
                      },
                      {
                        "text": "B1F D1"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "41"
                      },
                      {
                        "text": "B2F D5"
                      },
                      {
                        "text": "取　1ルピー"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "43"
                      },
                      {
                        "text": "B2F D3"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "48"
                      },
                      {
                        "text": "B1F E1"
                      },
                      {
                        "text": "箱　ボス鍵"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-d7"
          },
          {
            "id": "or1-07-05",
            "title": "グリオークを倒す",
            "detail": "首が再生する前に両方を落とせるよう交互に斬る。",
            "section": "or1-07-s3",
            "location": "冒険者の墓 B1F C5",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_d07.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "首が再生する前に両方を落とせるよう交互に斬る",
                  "骨だけになったら着地の衝撃を跳び、突進を避けて斬る"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で7つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-d7"
            ],
            "trophy": "or1-07-05-goal",
            "map": "oracles-d7"
          },
          {
            "id": "or1-07-06",
            "title": "秋の墓地を洞窟から回り込む（かけら9）",
            "detail": "C14 で秋にし、B16 の洞窟を通り B14 へ。",
            "section": "or1-07-s4",
            "location": "墓地の洞窟 C14",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd3.html",
            "blocks": [
              {
                "type": "text",
                "html": "C14 で秋にし、B16 の洞窟を通り B14 へ。"
              }
            ],
            "map": "oracles-s4",
            "items": [
              {
                "id": "seasons-h09",
                "qty": 1
              }
            ]
          }
        ],
        "sections": [
          {
            "id": "or1-07-s1",
            "title": "サマサ砂漠",
            "note": "船員の引き出しを覚えて門を開く。",
            "map": "oracles-u"
          },
          {
            "id": "or1-07-s2",
            "title": "西の海岸",
            "note": "海賊船から墓地へ渡る。",
            "map": "oracles-h"
          },
          {
            "id": "or1-07-s3",
            "title": "Lv7　冒険者の墓",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-d7"
          },
          {
            "id": "or1-07-s4",
            "title": "墓地の洞窟",
            "note": "秋の墓地を洞窟から回り込む。",
            "map": "oracles-s4"
          }
        ]
      },
      {
        "chapterId": "or1-08",
        "title": "08　神殿跡と剣と盾のダンジョン",
        "items": [
          {
            "id": "or1-08-01",
            "title": "溶岩に爆弾を投げる",
            "detail": "G03 秋で落ち葉の道を渡り E03 冬で雪を渡る。",
            "section": "or1-08-s1",
            "location": "神殿跡とウーラ火山 G03",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd3.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "G03 秋で落ち葉の道を渡り E03 冬で雪を渡る",
                  "F03 からウーラ D01 へ行き溶岩の穴に爆弾を投げ、D02 から帰る"
                ]
              }
            ],
            "map": "oracles-s4"
          },
          {
            "id": "or1-08-02",
            "title": "壁を爆破して神殿跡を抜ける（かけら10）",
            "detail": "F02 の壁を爆破。",
            "section": "or1-08-s1",
            "location": "神殿跡とウーラ火山 F02",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd3.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "F02 の壁を爆破",
                  "G03 夏で H03 のツタを登り G02 の洞窟から E01 を経てウーラ A01 へ"
                ]
              }
            ],
            "map": "oracles-s4",
            "items": [
              {
                "id": "seasons-h10",
                "qty": 1
              }
            ]
          },
          {
            "id": "or1-08-03",
            "title": "剣と盾のダンジョンへ",
            "detail": "ウーラ世界のA01で最後のダンジョンに入る。",
            "section": "or1-08-s1",
            "location": "神殿跡とウーラ火山 A01",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd3.html",
            "blocks": [
              {
                "type": "text",
                "html": "ウーラ世界のA01で最後のダンジョンに入る。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　ウーラ 23　A01・Lv8・剣と盾"
              }
            ],
            "map": "oracles-u"
          },
          {
            "id": "or1-08-04",
            "title": "ハイパーパチンコを取る",
            "detail": "B4 の像を撃つ。A3 の指輪はまだ取れない。A1 の敵を倒し、C1 の鍵ブロックの先から地下へ。",
            "section": "or1-08-s2",
            "location": "剣と盾のダンジョン",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_d08.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 01〜18",
                "numbered": true,
                "items": [
                  "B4 の像を撃つ。A3 の指輪はまだ取れない。A1 の敵を倒し、C1 の鍵ブロックの先から地下へ。",
                  "地下 C6 の回転床で北、B6 に戻って再入室し南。C7 の像が動いてから階段へ。",
                  "1F D7 は磁力で壁越しに球をスイッチへ。地下 C7 → D7 の階段を上がり 1F C7 で道具。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "03"
                      },
                      {
                        "text": "1F B4"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "06"
                      },
                      {
                        "text": "1F A1"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "11"
                      },
                      {
                        "text": "1F B6"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "15"
                      },
                      {
                        "text": "1F D7"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "18"
                      },
                      {
                        "text": "1F C7"
                      },
                      {
                        "text": "箱　ハイパーパチンコ"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "d8",
                "qty": 1
              }
            ],
            "map": "oracles-d8"
          },
          {
            "id": "or1-08-04-key",
            "title": "像の指輪と鍵を回収し、氷を4か所に運ぶ",
            "detail": "D7 の橋を渡る。地下 C6 の回転床から D6 の鍵を取り、E6 で像3体を同時に撃つ。1F の鍵を取って地下へ。",
            "section": "or1-08-s2",
            "location": "大地の章 Lv8 剣と盾のダンジョン",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_d08.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 19〜61",
                "numbered": true,
                "items": [
                  "D7 の橋を渡る。地下 C6 の回転床から D6 の鍵を取り、E6 で像3体を同時に撃つ。1F の鍵を取って地下へ。",
                  "中ボス後は F5 の燭台、1F F4 の氷。D1 で橋を架け C1 側から A3 に戻り像3体を撃って R17。",
                  "F3 のボス鍵を確保。D4 のフクロウ石右を爆破し、D3 で像の足跡を再現。魔法の氷は D5 → C3 → D3 → C5 の溶岩口へ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "21"
                      },
                      {
                        "text": "B1F D6"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "25"
                      },
                      {
                        "text": "1F E6"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "31"
                      },
                      {
                        "text": "1F A3"
                      },
                      {
                        "text": "箱　ゆびわ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "35"
                      },
                      {
                        "text": "1F F3"
                      },
                      {
                        "text": "箱　ボス鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "38"
                      },
                      {
                        "text": "1F D3"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "41"
                      },
                      {
                        "text": "B1F D5"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "42"
                      },
                      {
                        "text": "B1F C5"
                      },
                      {
                        "text": "箱　爆弾10個"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "59"
                      },
                      {
                        "text": "1F F5"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-d8"
          },
          {
            "id": "or1-08-05",
            "title": "メデロックを倒す",
            "detail": "サッサを撃って動きを止め、近づいて斬る。",
            "section": "or1-08-s2",
            "location": "剣と盾のダンジョン B1F D2",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_d08.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "サッサを撃って動きを止め、近づいて斬る",
                  "ビーム直前で止めたときは動き出す前に射線を外す"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で8つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-d8"
            ],
            "trophy": "or1-08-05-goal",
            "map": "oracles-d8"
          }
        ],
        "sections": [
          {
            "id": "or1-08-s1",
            "title": "神殿跡とウーラ火山",
            "note": "溶岩に爆弾を投げる。",
            "map": "oracles-s4"
          },
          {
            "id": "or1-08-s2",
            "title": "Lv8　剣と盾のダンジョン",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-d8"
          }
        ]
      },
      {
        "chapterId": "or1-09",
        "title": "09　ゴルゴン城",
        "items": [
          {
            "id": "or1-09-01",
            "title": "メイプルの落とし物を拾う（かけら11）",
            "detail": "メイプルが落とすかけらを拾った。",
            "section": "or1-09-s1",
            "location": "かけらの照合",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd3.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "メイプルが落とすかけらを拾った",
                  "未取得なら敵を30体ずつ倒し出現場所を通る",
                  "R16 装備時は15体"
                ]
              }
            ],
            "map": "oracles-hc",
            "items": [
              {
                "id": "seasons-h11",
                "qty": 1
              }
            ]
          },
          {
            "id": "or1-09-02",
            "title": "ガチャの実からかけらを取る（かけら12）",
            "detail": "ガチャの実からかけらを取得。",
            "section": "or1-09-s1",
            "location": "かけらの照合",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd3.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "ガチャの実からかけらを取得",
                  "12個とボスの器8個を確認",
                  "余った指輪は鑑定"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　連動・山道 12　C03・高ランクの土"
              }
            ],
            "map": "oracles-hq",
            "items": [
              {
                "id": "seasons-h12",
                "qty": 1
              }
            ]
          },
          {
            "id": "or1-09-03",
            "title": "海賊に渡すクズ鉄を揃える",
            "detail": "海賊の交換用にクズ鉄を777個ちょうどに調整。",
            "section": "or1-09-s1",
            "location": "かけらの照合",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd3.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "海賊の交換用にクズ鉄を777個ちょうどに調整",
                  "木の実を全種満タンにしておく",
                  "途中で消費したら交換直前に再補充"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　ウーラ 20　C08・船長と海賊"
              }
            ],
            "map": "oracles-u"
          },
          {
            "id": "or1-09-04",
            "title": "マカの実を持ってゴルゴン城へ",
            "detail": "J14でマカの実を受け取り、D01の城に入る。",
            "section": "or1-09-s2",
            "location": "ゴルゴン城 J14",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd3.html",
            "blocks": [
              {
                "type": "text",
                "html": "J14でマカの実を受け取り、D01の城に入る。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 31　D01・ゴルゴン城"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or1-09-05",
            "title": "ゴルゴンを倒す",
            "detail": "回転斬りを当てる。",
            "section": "or1-09-s2",
            "location": "ゴルゴン城",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_d09.html",
            "blocks": [
              {
                "type": "list",
                "heading": "形態ごとの戦い方",
                "numbered": true,
                "items": [
                  "回転斬りを当てる",
                  "ディンが盾になったら四季のロッドで離す",
                  "最後は手の甲から跳び、額の赤い核を斬る"
                ]
              }
            ],
            "enemies": [
              "d9"
            ],
            "trophy": "or1-09-05-goal",
            "map": "oracles-d9"
          },
          {
            "id": "or1-09-06",
            "title": "ラブレンヌへの合言葉を控える",
            "detail": "ラブレンヌへの合言葉を記録し①を保存。",
            "section": "or1-09-s3",
            "location": "エンディング",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd3.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "ラブレンヌへの合言葉を記録し①を保存",
                  "クリア後の赤いヘビから指輪の合言葉も控える"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 3　I15・指輪鑑定屋"
              }
            ],
            "map": "oracles-h"
          }
        ],
        "sections": [
          {
            "id": "or1-09-s1",
            "title": "かけらの照合",
            "note": "メイプルの落とし物を拾う。",
            "map": "oracles-hc"
          },
          {
            "id": "or1-09-s2",
            "title": "ゴルゴン城",
            "note": "マカの実を持ってゴルゴン城へ。",
            "map": "oracles-h"
          },
          {
            "id": "or1-09-s3",
            "title": "エンディング",
            "note": "ラブレンヌへの合言葉を控える。",
            "map": "oracles-h"
          }
        ]
      }
    ],
    "ages-linked": [
      {
        "chapterId": "or2-01",
        "title": "01　マカの幼木と魂の墓",
        "items": [
          {
            "id": "or2-01-01",
            "title": "ラブレンヌで指輪を引き継ぐ",
            "detail": "①のラブレンヌへの合言葉で開始。",
            "section": "or2-01-s1",
            "location": "レンヌの町とマカの道 今 J04",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj4.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "①のラブレンヌへの合言葉で開始",
                  "今 J04 で盾をもらい、I06 の鑑定屋で小箱を取得",
                  "指輪を転送して R08 を装備"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 2　I06・鑑定屋"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or2-01-02",
            "title": "幼木を追って昔へ行く",
            "detail": "今 I05 のマカの道から木に会い J04 で昔へ。",
            "section": "or2-01-s1",
            "location": "レンヌの町とマカの道 今 I05",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj4.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 I05 のマカの道から木に会い J04 で昔へ",
                  "G08 の塔の監督からスコップを受け取る",
                  "ペック夫妻の家も訪ねる"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 3　I05・マカの道・勇者の洞窟"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or2-01-03",
            "title": "暗黒の塔の前を掘る（かけら1）",
            "detail": "昔 G09 で土を掘る。",
            "section": "or2-01-s1",
            "location": "レンヌの町とマカの道 昔 G09",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cj4.html",
            "blocks": [
              {
                "type": "text",
                "html": "昔 G09 で土を掘る。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔の収集 1　G09・♥01・スコップ"
              }
            ],
            "map": "oracles-pc",
            "items": [
              {
                "id": "ages-linked-h01",
                "qty": 1
              }
            ]
          },
          {
            "id": "or2-01-04",
            "title": "マカの道のブロックを押す（かけら2）",
            "detail": "昔 I05 マカの道でブロックを押す。",
            "section": "or2-01-s1",
            "location": "レンヌの町とマカの道 昔 I05",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cj4.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 I05 マカの道でブロックを押す",
                  "幼木を救って今へ",
                  "木の実ぶくろを受け取る"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔の収集 2　I05・♥02・マカの道"
              }
            ],
            "map": "oracles-pc",
            "items": [
              {
                "id": "ages-linked-h02",
                "qty": 1
              }
            ]
          },
          {
            "id": "or2-01-05",
            "title": "はかばのカギで門を開ける",
            "detail": "今 K07の木を燃やし、N09の地下で鍵を拾う。",
            "section": "or2-01-s2",
            "location": "ヨール墓地 今 K07",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj4.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 K07の木を燃やし、N09の地下で鍵を拾う",
                  "M06の門を開けてN09に向かう"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 7　N09・Lv1・魂の墓"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or2-01-06",
            "title": "パワーブレスレットを取る",
            "detail": "入口の東 D7 で全滅。D5 のコンパス、C5 でスイッチを踏んで R02。D7 に戻り地図を回収。",
            "section": "or2-01-s3",
            "location": "魂の墓",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_j01.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 01〜17",
                "numbered": true,
                "items": [
                  "入口の東 D7 で全滅。D5 のコンパス、C5 でスイッチを踏んで R02。D7 に戻り地図を回収。",
                  "E5 の鍵と D4 の鍵を拾い、C4 から D3 の床を踏む。C3 の種、B4 の中ボスを経て A5 へ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "04"
                      },
                      {
                        "text": "1F D5"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "05"
                      },
                      {
                        "text": "1F C5"
                      },
                      {
                        "text": "箱　ゆびわ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "06"
                      },
                      {
                        "text": "1F D7"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "08"
                      },
                      {
                        "text": "1F E5"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "10"
                      },
                      {
                        "text": "1F D4"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "11"
                      },
                      {
                        "text": "1F D3"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "13"
                      },
                      {
                        "text": "1F C3"
                      },
                      {
                        "text": "箱　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "17"
                      },
                      {
                        "text": "1F A5"
                      },
                      {
                        "text": "取　パワーブレスレット"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "j1",
                "qty": 1
              }
            ],
            "map": "oracles-j1"
          },
          {
            "id": "or2-01-06-key",
            "title": "ボス鍵と残りの宝箱を回収する",
            "detail": "A6 で R41、B7 でボス鍵。C7 まで戻ってワープで B4 へ。",
            "section": "or2-01-s3",
            "location": "時空の章 Lv1 魂の墓",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_j01.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 18〜22",
                "numbered": true,
                "items": [
                  "A6 で R41、B7 でボス鍵。C7 まで戻ってワープで B4 へ。",
                  "北に進み B2 を経て東 C2 のボスへ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "18"
                      },
                      {
                        "text": "1F A6"
                      },
                      {
                        "text": "箱　ゆびわ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "19"
                      },
                      {
                        "text": "1F B7"
                      },
                      {
                        "text": "箱　ボス鍵"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-j1"
          },
          {
            "id": "or2-01-07",
            "title": "ハーロンを倒す",
            "detail": "胴を斬ってカボチャだけにする。",
            "section": "or2-01-s3",
            "location": "魂の墓 C2",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_j01.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "胴を斬ってカボチャだけにする",
                  "腕輪で頭を持ち上げ、出てきた小さな本体に投げる"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で1つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-j1"
            ],
            "trophy": "or2-01-07-goal",
            "map": "oracles-j1"
          },
          {
            "id": "or2-01-08",
            "title": "墓の地下でギーニを数える",
            "detail": "ハートの器を受け取る。",
            "section": "or2-01-s4",
            "location": "墓地の帰り道 今 N06",
            "flag": "secret",
            "flags": [
              "secret",
              "request"
            ],
            "source": "https://i-njoy.net/zd7_06.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 N06 のギーニ → ① A15 の花のない墓の地下",
                  "多い色を当てて器を入手"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今の収集 8　N06・ギーニ・薬の店"
              }
            ],
            "map": "oracles-nc",
            "quest": "or2-01-08-q"
          },
          {
            "id": "or2-01-09",
            "title": "時計をもらい墓地の岩をどける（かけら3）",
            "detail": "今 M08 で墓石を動かしてポゥの時計を取り、L09 の岩をどける。",
            "section": "or2-01-s5",
            "location": "ポゥの墓 今 M08",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cj4.html",
            "blocks": [
              {
                "type": "text",
                "html": "今 M08 で墓石を動かしてポゥの時計を取り、L09 の岩をどける。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今の収集 1　L09・♥03・墓地の岩"
              }
            ],
            "map": "oracles-nc",
            "items": [
              {
                "id": "ages-linked-h03",
                "qty": 1
              }
            ]
          }
        ],
        "sections": [
          {
            "id": "or2-01-s1",
            "title": "レンヌの町とマカの道",
            "note": "ラブレンヌで指輪を引き継ぐ。",
            "map": "oracles-n"
          },
          {
            "id": "or2-01-s2",
            "title": "ヨール墓地",
            "note": "はかばのカギで門を開ける。",
            "map": "oracles-n"
          },
          {
            "id": "or2-01-s3",
            "title": "Lv1　魂の墓",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-j1"
          },
          {
            "id": "or2-01-s4",
            "title": "墓地の帰り道",
            "note": "墓の地下でギーニを数える。",
            "map": "oracles-nc"
          },
          {
            "id": "or2-01-s5",
            "title": "ポゥの墓",
            "note": "時計をもらい墓地の岩をどける。",
            "map": "oracles-nc"
          }
        ]
      },
      {
        "chapterId": "or2-02",
        "title": "02　時のたてごとと翼のダンジョン",
        "items": [
          {
            "id": "or2-02-01",
            "title": "妖精を捜してたてごとを取る",
            "detail": "今 C09 の妖精3人を見つけ D09 の岩を動かす。",
            "section": "or2-02-s1",
            "location": "妖精の森 今 C09",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj4.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 C09 の妖精3人を見つけ D09 の岩を動かす",
                  "洞窟崩落後 K04 の家で像を動かし地下でたてごとを得て昔へ"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 9　C09・妖精のかくれんぼ"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or2-02-02",
            "title": "時空のアドバンスゆびわを買う",
            "detail": "GBA判定時は昔 I06 の店で R15 を100ルピーで購入。",
            "section": "or2-02-s1",
            "location": "妖精の森 昔 I06",
            "flag": "optional",
            "flags": [
              "optional"
            ],
            "source": "https://i-njoy.net/zd7_cj4.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "GBA判定時は昔 I06 の店で R15 を100ルピーで購入",
                  "以降は取得済みなら省略"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔の収集 5　I06・マト当て・限定ショップ"
              }
            ],
            "map": "oracles-pc"
          },
          {
            "id": "or2-02-03",
            "title": "時計を手紙に替え、トイレの手に渡す",
            "detail": "昔 H06 のポストマンに時計を渡す。",
            "section": "or2-02-s2",
            "location": "昔のレンヌ村 昔 H06",
            "flag": "trade",
            "flags": [
              "trade"
            ],
            "source": "https://i-njoy.net/zd7_cj4.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 H06 のポストマンに時計を渡す",
                  "F06 トイレの手にレターセットを渡してにおいぶくろに"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔 3　H06・ポストマン"
              }
            ],
            "map": "oracles-p"
          },
          {
            "id": "or2-02-04",
            "title": "森の木を燃やして地下へ（かけら4）",
            "detail": "昔 B10 の木を燃やして地下へ。",
            "section": "or2-02-s2",
            "location": "昔のレンヌ村 昔 B10",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cj4.html",
            "blocks": [
              {
                "type": "text",
                "html": "昔 B10 の木を燃やして地下へ。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔の収集 3　B10・♥04・木を燃やす"
              }
            ],
            "map": "oracles-pc",
            "items": [
              {
                "id": "ages-linked-h04",
                "qty": 1
              }
            ]
          },
          {
            "id": "or2-02-05",
            "title": "木の実を満タンにしてデクナッツへ",
            "detail": "木の実ぶくろを受け取る。",
            "section": "or2-02-s2",
            "location": "昔のレンヌ村 昔 A10",
            "flag": "secret",
            "flags": [
              "secret",
              "request"
            ],
            "source": "https://i-njoy.net/zd7_06.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 A10 デクナッツ → ① J08 の洞窟",
                  "木の実全種を満タンにして袋を強化"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔の収集 7　A10・デクナッツの伝言"
              }
            ],
            "map": "oracles-pc",
            "quest": "or2-02-05-q"
          },
          {
            "id": "or2-02-06",
            "title": "女王から爆弾をもらい入口を開く",
            "detail": "昔 B08の地下からA09でハテナの実を採る。",
            "section": "or2-02-s2",
            "location": "昔のレンヌ村 昔 B08",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj4.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 B08の地下からA09でハテナの実を採る",
                  "女王から爆弾を受け取りD09の壁を壊す"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔 7　D09・Lv2・翼"
              }
            ],
            "map": "oracles-p"
          },
          {
            "id": "or2-02-07",
            "title": "ロック鳥の羽根を取る",
            "detail": "C3 の東、E4 の南を爆破。A2 と F6 の鍵を回収。E4 のコンパスを取る。",
            "section": "or2-02-s3",
            "location": "翼のダンジョン",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_j02.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 01〜18",
                "numbered": true,
                "items": [
                  "C3 の東、E4 の南を爆破。A2 と F6 の鍵を回収。E4 のコンパスを取る。",
                  "D3 から車に乗って B2 へ。B1 の中ボスを倒し C1 から地下。D2 の階段を上って羽根を取る。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "05"
                      },
                      {
                        "text": "1F D3"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "07"
                      },
                      {
                        "text": "1F A2"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "11"
                      },
                      {
                        "text": "1F F6"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "12"
                      },
                      {
                        "text": "1F E4"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "18"
                      },
                      {
                        "text": "B1F D2"
                      },
                      {
                        "text": "取　ロック鳥の羽根"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "18"
                      },
                      {
                        "text": "B1F D2"
                      },
                      {
                        "text": "階　30ルピー"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "j2",
                "qty": 1
              }
            ],
            "map": "oracles-j2"
          },
          {
            "id": "or2-02-07-key",
            "title": "ボス鍵と残りの宝箱を回収する",
            "detail": "ボス鍵と残りの宝箱を回収する",
            "section": "or2-02-s3",
            "location": "時空の章 Lv2 翼のダンジョン",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_j02.html",
            "blocks": [
              {
                "type": "text",
                "html": "<b>仕掛けの図</b>　「階別・回収」タブで地図と番号を照合できます。"
              },
              {
                "type": "list",
                "heading": "地図 19〜35",
                "numbered": true,
                "items": [
                  "地下 F1 と D1 で鍵を確保。1F E3 の種、F3 の石像へ。",
                  "黄を中央、青を十字、赤を四隅に並べる。小鍵を拾い F2 → G2 で全滅させボス鍵。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "21"
                      },
                      {
                        "text": "B1F F1"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "23"
                      },
                      {
                        "text": "B1F D1"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "28"
                      },
                      {
                        "text": "1F E3"
                      },
                      {
                        "text": "箱　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "31"
                      },
                      {
                        "text": "1F F3"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "33"
                      },
                      {
                        "text": "1F G2"
                      },
                      {
                        "text": "箱　ボス鍵"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-pj2"
          },
          {
            "id": "or2-02-08",
            "title": "グルンを倒す",
            "detail": "頭が開くタイミングで爆弾を投げ入れる。",
            "section": "or2-02-s3",
            "location": "翼のダンジョン 1F G1",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_j02.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "頭が開くタイミングで爆弾を投げ入れる",
                  "顔が赤で止まると有効",
                  "弾切れ時は火の玉に混じる爆弾を拾う"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で2つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-j2"
            ],
            "trophy": "or2-02-08-goal",
            "map": "oracles-j2"
          },
          {
            "id": "or2-02-09",
            "title": "ふくげんのカベの近くで跳ぶ（かけら5）",
            "detail": "昔 D05 ふくげんのカベ近くの洞窟で飛び越える。",
            "section": "or2-02-s4",
            "location": "ふくげんのカベ 昔 D05",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cj4.html",
            "blocks": [
              {
                "type": "text",
                "html": "昔 D05 ふくげんのカベ近くの洞窟で飛び越える。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔の収集 4　D05・♥05・壁近くの洞窟"
              }
            ],
            "map": "oracles-pc",
            "items": [
              {
                "id": "ages-linked-h05",
                "qty": 1
              }
            ]
          }
        ],
        "sections": [
          {
            "id": "or2-02-s1",
            "title": "妖精の森",
            "note": "妖精を捜してたてごとを取る。",
            "map": "oracles-n"
          },
          {
            "id": "or2-02-s2",
            "title": "昔のレンヌ村",
            "note": "時計を手紙に替え、トイレの手に渡す。",
            "map": "oracles-p"
          },
          {
            "id": "or2-02-s3",
            "title": "Lv2　翼のダンジョン",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-j2"
          },
          {
            "id": "or2-02-s4",
            "title": "ふくげんのカベ",
            "note": "ふくげんのカベの近くで跳ぶ。",
            "map": "oracles-pc"
          }
        ]
      },
      {
        "chapterId": "or2-03",
        "title": "03　漂流と月影のほこら",
        "items": [
          {
            "id": "or2-03-01",
            "title": "シバールの墓からロープを取る",
            "detail": "昔 J08 のシバールと話す。",
            "section": "or2-03-s1",
            "location": "シバールの墓と南の海岸 昔 J08",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj4.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 J08 のシバールと話す",
                  "今 M07 でムッシュを助け L06 の墓石を押し、水かきとロープを取る"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 11　L06・シバールの墓"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or2-03-02",
            "title": "ルール村長に小箱を広げてもらう",
            "detail": "指輪の小箱を受け取る。",
            "section": "or2-03-s1",
            "location": "シバールの墓と南の海岸 今 H06",
            "flag": "secret",
            "flags": [
              "secret",
              "request"
            ],
            "source": "https://i-njoy.net/zd7_06.html",
            "blocks": [
              {
                "type": "text",
                "html": "今 H06 町長宅の老女 → ① I13 ルール村長で小箱強化。"
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今の収集 9　H06・プレン町長宅"
              }
            ],
            "map": "oracles-nc",
            "quest": "or2-03-02-q"
          },
          {
            "id": "or2-03-03",
            "title": "ラフトンにイカダを頼む",
            "detail": "昔 H11 でラフトンにロープを渡す。",
            "section": "or2-03-s1",
            "location": "シバールの墓と南の海岸 昔 H11",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj4.html",
            "blocks": [
              {
                "type": "text",
                "html": "昔 H11 でラフトンにロープを渡す。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔 9　H11・ラフトン"
              }
            ],
            "map": "oracles-p"
          },
          {
            "id": "or2-03-04",
            "title": "海賊にクズ鉄777個を見せる",
            "detail": "爆弾を受け取る。",
            "section": "or2-03-s1",
            "location": "シバールの墓と南の海岸 昔 G10",
            "flag": "secret",
            "flags": [
              "secret",
              "request"
            ],
            "source": "https://i-njoy.net/zd7_06.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 G10 の少女 → ①ウーラ C08 の船員へ",
                  "クズ鉄が777個の状態で爆弾強化"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔の収集 8　G10・海賊の伝言"
              }
            ],
            "map": "oracles-pc",
            "quest": "or2-03-04-q"
          },
          {
            "id": "or2-03-05",
            "title": "チンクルから海図をもらう",
            "detail": "今 K07 でリッキーに会い I10 を掘ってグローブを返す。",
            "section": "or2-03-s1",
            "location": "シバールの墓と南の海岸 今 K07",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj4.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 K07 でリッキーに会い I10 を掘ってグローブを返す",
                  "J08 でチンクルの風船を割り海図を入手",
                  "昔 H11 から出航"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 13　J08・チンクル"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or2-03-06",
            "title": "交換屋で道具を借り、水かきを取り戻す",
            "detail": "漂着後 L13 でスコップ、L12 で剣を回収。",
            "section": "or2-03-s2",
            "location": "ミカヅキ島 L13",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj4.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "漂着後 L13 でスコップ、L12 で剣を回収",
                  "N11 で腕輪を借り N13 で爆弾",
                  "腕輪を羽根に替え L13 の洞窟を爆破し水かきを回収"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "交換屋では次の道具を借りる前に、いま借りているものを返します。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔 12　N11・交換屋"
              }
            ],
            "map": "oracles-p"
          },
          {
            "id": "or2-03-07",
            "title": "水中通路で袋とたてごとを取り戻す",
            "detail": "腕輪を借り直し L13 の水中を抜け L14 で袋。",
            "section": "or2-03-s2",
            "location": "ミカヅキ島 L13",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj4.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "腕輪を借り直し L13 の水中を抜け L14 で袋",
                  "N11 でハテナ10を羽根に交換",
                  "L14 から K14 へ進みたてごとを取り戻す"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔 14　L14・木の実ぶくろ"
              }
            ],
            "map": "oracles-p"
          },
          {
            "id": "or2-03-08",
            "title": "昔に苗を植え、今で実を採る",
            "detail": "N12 の流しトカゲで苗木。",
            "section": "or2-03-s2",
            "location": "ミカヅキ島 N12",
            "flag": "trade",
            "flags": [
              "trade"
            ],
            "source": "https://i-njoy.net/zd7_cj4.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "N12 の流しトカゲで苗木",
                  "M13 のツタのタネを壁下に置き、M11 に植樹",
                  "N13 から今へ",
                  "N14 でにおいぶくろを肉に替え M11 でイテテを採る"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔 17　M11・苗木を植える"
              }
            ],
            "map": "oracles-p"
          },
          {
            "id": "or2-03-09",
            "title": "腕輪を買い戻して月影のほこらへ",
            "detail": "昔 N11でスコップを取り戻し、イテテ10個で腕輪を交換する。",
            "section": "or2-03-s2",
            "location": "ミカヅキ島 昔 N11",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj4.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 N11でスコップを取り戻し、イテテ10個で腕輪を交換する",
                  "盾を確認し、J14の時の穴から今のK12へ"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 15　K12・Lv3・月影のほこら"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or2-03-10",
            "title": "まめでっぽうを取る",
            "detail": "C6 の西で爆破。C5 経由で E4 のクリスタルを壊し像を並べる。小鍵を取って C5 へ戻る。",
            "section": "or2-03-s3",
            "location": "月影のほこら",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_j03.html",
            "blocks": [
              {
                "type": "text",
                "html": "<b>仕掛けの図</b>　「階別・回収」タブで地図と番号を照合できます。"
              },
              {
                "type": "list",
                "heading": "地図 01〜26",
                "numbered": true,
                "items": [
                  "C6 の西で爆破。C5 経由で E4 のクリスタルを壊し像を並べる。小鍵を取って C5 へ戻る。",
                  "地下 B6 のコンパスから1F A6 へ。北の3個を外へ押して鍵。地下を戻り、1F E3 の鍵を拾って B1 へ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "02"
                      },
                      {
                        "text": "1F B6"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "06"
                      },
                      {
                        "text": "1F E4"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "13"
                      },
                      {
                        "text": "B1F B6"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "15"
                      },
                      {
                        "text": "1F A6"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "22"
                      },
                      {
                        "text": "1F E3"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "26"
                      },
                      {
                        "text": "1F B1"
                      },
                      {
                        "text": "箱　まめでっぽう"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "j3",
                "qty": 1
              }
            ],
            "map": "oracles-pj3"
          },
          {
            "id": "or2-03-10-key",
            "title": "ボス鍵と残りの宝箱を回収する",
            "detail": "D4 の種と地下 D5 の種を確保。D5 は東のブロックを落とし、燭台へ左上1反射・左下2反射。",
            "section": "or2-03-s3",
            "location": "時空の章 Lv3 月影のほこら",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_j03.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 27〜45",
                "numbered": true,
                "items": [
                  "D4 の種と地下 D5 の種を確保。D5 は東のブロックを落とし、燭台へ左上1反射・左下2反射。",
                  "地下 D2 の中ボス後は C1 で全滅。扉前のブロックを右へ押し、E4 でレバーを撃つ。E3 の鍵を取り C1 に戻る。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "29"
                      },
                      {
                        "text": "1F D4"
                      },
                      {
                        "text": "箱　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "33"
                      },
                      {
                        "text": "B1F D5"
                      },
                      {
                        "text": "箱　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "37"
                      },
                      {
                        "text": "B1F C1"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "39"
                      },
                      {
                        "text": "B1F C3"
                      },
                      {
                        "text": "取　20ルピー"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "44"
                      },
                      {
                        "text": "B1F E3"
                      },
                      {
                        "text": "箱　ボス鍵"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "text",
                "html": "余裕があれば 1F C3 の30ルピーも確認。地下 C3 の20ルピーとは別。"
              }
            ],
            "map": "oracles-j3"
          },
          {
            "id": "or2-03-11",
            "title": "影オババを倒す",
            "detail": "実体が見えても振り向かず、向かいの壁に撃つ。",
            "section": "or2-03-s3",
            "location": "月影のほこら B1F B1",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_j03.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "実体が見えても振り向かず、向かいの壁に撃つ",
                  "跳ね返った弾を背後に当てる",
                  "影が4つに分かれたら逃げる"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で3つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-j3"
            ],
            "trophy": "or2-03-11-goal",
            "map": "oracles-j3"
          }
        ],
        "sections": [
          {
            "id": "or2-03-s1",
            "title": "シバールの墓と南の海岸",
            "note": "シバールの墓からロープを取る。",
            "map": "oracles-n"
          },
          {
            "id": "or2-03-s2",
            "title": "ミカヅキ島",
            "note": "交換屋で道具を借り、水かきを取り戻す。",
            "map": "oracles-p"
          },
          {
            "id": "or2-03-s3",
            "title": "Lv3　月影のほこら",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-pj3"
          }
        ]
      },
      {
        "chapterId": "or2-04",
        "title": "04　シメトリ村とどくろダンジョン",
        "items": [
          {
            "id": "or2-04-01",
            "title": "ウィウィを救い袋を大きくする",
            "detail": "今 K11 のウィウィをアチチで救い帰還。",
            "section": "or2-04-s1",
            "location": "レンヌの町 今 K11",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 K11 のウィウィをアチチで救い帰還",
                  "J09 の洞窟でスイッチを撃ち J08 チンクルで袋を強化"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今の収集 16　J08・袋を強化"
              }
            ],
            "map": "oracles-nc"
          },
          {
            "id": "or2-04-02",
            "title": "塔でバイアから姫を救う",
            "detail": "F07 でインパの話を聞き、G08 の塔でゼルダ姫を助け R38 を確認。",
            "section": "or2-04-s1",
            "location": "レンヌの町 F07",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj5.html",
            "blocks": [
              {
                "type": "text",
                "html": "F07 でインパの話を聞き、G08 の塔でゼルダ姫を助け R38 を確認。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 16　G08・姫の救出・②"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or2-04-03",
            "title": "お面を鉄アレイに替えて橋を架ける",
            "detail": "今 D06 のお面屋で肉をお面にし、G07 で鉄アレイに。",
            "section": "or2-04-s1",
            "location": "レンヌの町 今 D06",
            "flag": "trade",
            "flags": [
              "trade"
            ],
            "source": "https://i-njoy.net/zd7_cj5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 D06 のお面屋で肉をお面にし、G07 で鉄アレイに",
                  "E06 の対岸のスイッチを撃ち F03 の親方と話す"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 17　D06・お面屋"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or2-04-04",
            "title": "四季の神殿で大妖精に会う",
            "detail": "R20 ハートのゆびわL-1を受け取る。",
            "section": "or2-04-s2",
            "location": "妖精の森 今 D09",
            "flag": "secret",
            "flags": [
              "secret",
              "request"
            ],
            "source": "https://i-njoy.net/zd7_06.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 D09 洞窟跡の大妖精 → ①ウーラ J01 の滝の裏で R20",
                  "鑑定後転送"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "鑑定してから赤いヘビで指輪を転送。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今の収集 10　D09・大妖精"
              }
            ],
            "map": "oracles-nc",
            "quest": "or2-04-04-q"
          },
          {
            "id": "or2-04-05",
            "title": "迷子のリッキーと大工を捜す",
            "detail": "今 E04 から森へ。",
            "section": "or2-04-s3",
            "location": "ヌーン高原 今 E04",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 E04 から森へ",
                  "妖精の木から北→南→北でリッキー",
                  "親方に再度会い大工3人を呼び戻す",
                  "高原の洞窟 R24 も確認"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 20　B09・迷子の動物"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or2-04-06",
            "title": "双子の家を訪ねて山を登る",
            "detail": "D02 の草の下から昔へ。",
            "section": "or2-04-s4",
            "location": "シメトリ村とトロイワ山地 D02",
            "flag": "trade",
            "flags": [
              "trade"
            ],
            "source": "https://i-njoy.net/zd7_cj5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "D02 の草の下から昔へ",
                  "中央の家の地下で鉄アレイをヒゲに交換",
                  "双子と話し C01 で割れた実を受け取る",
                  "B01 の水中通路からトッキー宅へ"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔 18　D02・双子の家"
              }
            ],
            "map": "oracles-p"
          },
          {
            "id": "or2-04-07",
            "title": "ながれのしらべで山の上に出る（かけら6）",
            "detail": "ながれのしらべでトロイワ山地の今 B02 に出て回収。",
            "section": "or2-04-s4",
            "location": "シメトリ村とトロイワ山地 今 B02",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cj5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "ながれのしらべでトロイワ山地の今 B02 に出て回収",
                  "ゲートで昔へ戻る"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今の収集 2　B02・♥06・山地に移動"
              }
            ],
            "map": "oracles-nc",
            "items": [
              {
                "id": "ages-linked-h06",
                "qty": 1
              }
            ]
          },
          {
            "id": "or2-04-08",
            "title": "川の向きを変えて泉に爆弾を投げる",
            "detail": "A03 から今へ。",
            "section": "or2-04-s4",
            "location": "シメトリ村とトロイワ山地 A03",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "A03 から今へ",
                  "B06 で昔へ戻り B05 の赤い岩を左へ",
                  "B07 から今へ移動しツタで A06 の泉へ",
                  "爆弾を投げ正直に答えて所持数を増やす"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "妖精には実際に投げた普通の爆弾を答えます。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 22　A06・爆弾強化の泉"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or2-04-09",
            "title": "ミノムの実を戻して噴火を止める",
            "detail": "昔 B07でツタのタネを東の壁へ寄せる。",
            "section": "or2-04-s4",
            "location": "シメトリ村とトロイワ山地 昔 B07",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 B07でツタのタネを東の壁へ寄せる",
                  "今のツタを登りB05から昔に戻る",
                  "D03で実を直してD02の台座に置き、今 D01へ"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 23　D01・Lv4・どくろ"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or2-04-10",
            "title": "いれかえフックを取る",
            "detail": "B7 は青面を上にして箱を出す。F7 は壁への反射、E1 は動く足場からクリスタルを撃つ。",
            "section": "or2-04-s5",
            "location": "どくろダンジョン",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_j04.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 01〜29",
                "numbered": true,
                "items": [
                  "B7 は青面を上にして箱を出す。F7 は壁への反射、E1 は動く足場からクリスタルを撃つ。",
                  "C1 で信号を青にして D1 へ。B3 で見本と同じ色にし、B2 から車に乗る。中ボス後 D6 の壁を爆破。",
                  "D5 は青い床を残さず埋めてフックを取る。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "04"
                      },
                      {
                        "text": "1F B6"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "05"
                      },
                      {
                        "text": "1F B7"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "09"
                      },
                      {
                        "text": "1F F6"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "11"
                      },
                      {
                        "text": "1F F7"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "18"
                      },
                      {
                        "text": "1F E1"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "24"
                      },
                      {
                        "text": "1F B3"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "29"
                      },
                      {
                        "text": "1F D5"
                      },
                      {
                        "text": "箱　いれかえフック"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "j4",
                "qty": 1
              }
            ],
            "map": "oracles-j4"
          },
          {
            "id": "or2-04-10-key",
            "title": "ボス鍵と残りの宝箱を回収する",
            "detail": "E4 と地下 F1 で八面体をスイッチに載せる。最後は自分で床に立ち、フックで入れ替える。",
            "section": "or2-04-s5",
            "location": "時空の章 Lv4 どくろダンジョン",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_j04.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 30〜43",
                "numbered": true,
                "items": [
                  "E4 と地下 F1 で八面体をスイッチに載せる。最後は自分で床に立ち、フックで入れ替える。",
                  "地下 C3 で小鍵。1F A3 ではツボを使って床を押す。ボス鍵を取って地下へ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "37"
                      },
                      {
                        "text": "B1F C3"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "42"
                      },
                      {
                        "text": "1F A3"
                      },
                      {
                        "text": "箱　ボス鍵"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-j4"
          },
          {
            "id": "or2-04-11",
            "title": "パタラを倒す",
            "detail": "大きな目にフックを当て、動きが止まった間に剣で攻める。",
            "section": "or2-04-s5",
            "location": "どくろダンジョン B1F B2",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_j04.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "大きな目にフックを当て、動きが止まった間に剣で攻める",
                  "小さい目は倒しても補充される"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で4つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-j4"
            ],
            "trophy": "or2-04-11-goal",
            "map": "oracles-j4"
          }
        ],
        "sections": [
          {
            "id": "or2-04-s1",
            "title": "レンヌの町",
            "note": "ウィウィを救い袋を大きくする。",
            "map": "oracles-nc"
          },
          {
            "id": "or2-04-s2",
            "title": "妖精の森",
            "note": "四季の神殿で大妖精に会う。",
            "map": "oracles-nc"
          },
          {
            "id": "or2-04-s3",
            "title": "ヌーン高原",
            "note": "迷子のリッキーと大工を捜す。",
            "map": "oracles-n"
          },
          {
            "id": "or2-04-s4",
            "title": "シメトリ村とトロイワ山地",
            "note": "双子の家を訪ねて山を登る。",
            "map": "oracles-p"
          },
          {
            "id": "or2-04-s5",
            "title": "Lv4　どくろダンジョン",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-j4"
          }
        ]
      },
      {
        "chapterId": "or2-05",
        "title": "05　剣の修理と王冠のダンジョン",
        "items": [
          {
            "id": "or2-05-01",
            "title": "時計屋の裏で12体倒す",
            "detail": "剣を受け取る。",
            "section": "or2-05-s1",
            "location": "レンヌ南 今 I08",
            "flag": "secret",
            "flags": [
              "secret",
              "request"
            ],
            "source": "https://i-njoy.net/zd7_06.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 I08 の老女 → ①時計屋裏の地下",
                  "30秒で12体を倒して剣を強化"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今の収集 11　I08・時計屋裏の伝言"
              }
            ],
            "map": "oracles-nc",
            "quest": "or2-05-01-q"
          },
          {
            "id": "or2-05-02",
            "title": "ヒゲを渡し町長宅の宝箱を開ける",
            "detail": "今 G06 でヒゲをネタに交換。",
            "section": "or2-05-s2",
            "location": "レンヌの町と剣の修理 今 G06",
            "flag": "trade",
            "flags": [
              "trade"
            ],
            "source": "https://i-njoy.net/zd7_cj5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 G06 でヒゲをネタに交換",
                  "町長宅でフックを使い R27 を取る",
                  "買い物用に800ルピー確保"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今の収集 17　G06・スーベル"
              }
            ],
            "map": "oracles-nc"
          },
          {
            "id": "or2-05-03",
            "title": "柵の中へ移動して地下で買う（かけら7）",
            "detail": "昔 I07 でながれのしらべを使い、今の柵内から左の地下へ。",
            "section": "or2-05-s2",
            "location": "レンヌの町と剣の修理 昔 I07",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cj5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 I07 でながれのしらべを使い、今の柵内から左の地下へ",
                  "かけら500、小箱300",
                  "資金不足なら勇者の洞窟の宝箱で補って再訪"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "かけら500、小箱300の計800ルピーです。先にかけらを買い、小箱は資金ができてからでも構いません。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今の収集 3　I07・♥07・地下ショップ"
              }
            ],
            "map": "oracles-nc",
            "items": [
              {
                "id": "ages-linked-h07",
                "qty": 1
              }
            ]
          },
          {
            "id": "or2-05-04",
            "title": "絵本をオールに替え、剣を直す",
            "detail": "昔 G06 でネタを絵本に交換。",
            "section": "or2-05-s2",
            "location": "レンヌの町と剣の修理 昔 G06",
            "flag": "trade",
            "flags": [
              "trade"
            ],
            "source": "https://i-njoy.net/zd7_cj5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 G06 でネタを絵本に交換",
                  "メイプルに接触しオールに替える",
                  "昔 H11 でウクレレ、K06 で折れた剣、D03 で剣を修理"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔 22　D03・リペア"
              }
            ],
            "map": "oracles-p"
          },
          {
            "id": "or2-05-05",
            "title": "ゴロンの近くの壁を爆破する（かけら8）",
            "detail": "昔 I03 から今の山へ。",
            "section": "or2-05-s3",
            "location": "ゴロゴロ山 昔 I03",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cj5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 I03 から今の山へ",
                  "ボスブリンの騒ぎを話すゴロン付近の壁を爆破",
                  "山中の R39、要塞下の R05 も確認"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今の収集 4　I03・♥08・ゴロン付近"
              }
            ],
            "map": "oracles-nc",
            "items": [
              {
                "id": "ages-linked-h08",
                "qty": 1
              }
            ]
          },
          {
            "id": "or2-05-06",
            "title": "バクダン花で長老を助ける",
            "detail": "L02 で昔へ。",
            "section": "or2-05-s3",
            "location": "ゴロゴロ山 L02",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "L02 で昔へ",
                  "I01 でサッサを採り J01 で今へ",
                  "要塞を攻略しバクダン花を昔 I03 の救助隊へ",
                  "王かんのカギを入手"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 24　J01・ボスブリン要塞"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or2-05-07",
            "title": "要塞跡から王冠のダンジョンへ",
            "detail": "今 J01から要塞跡を通りL01に出る。",
            "section": "or2-05-s3",
            "location": "ゴロゴロ山 今 J01",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 J01から要塞跡を通りL01に出る",
                  "K01で王かんのカギを使う"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 25　K01・Lv5・王冠"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or2-05-08",
            "title": "ソマリアのつえを取る",
            "detail": "地下 A4 の鍵、1F B6 で像3体を撃って鍵。F6 の地図を取り D6 の階段から地下へ。",
            "section": "or2-05-s4",
            "location": "王冠のダンジョン",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_j05.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 01〜16",
                "numbered": true,
                "items": [
                  "地下 A4 の鍵、1F B6 で像3体を撃って鍵。F6 の地図を取り D6 の階段から地下へ。",
                  "反射板を利用して燭台4本を点火。地下 C6 の左の像を見本の通りに並べる。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "05"
                      },
                      {
                        "text": "B1F A4"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "08"
                      },
                      {
                        "text": "1F B6"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "12"
                      },
                      {
                        "text": "1F F6"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "16"
                      },
                      {
                        "text": "B1F C6"
                      },
                      {
                        "text": "箱　ソマリアの杖"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "j5",
                "qty": 1
              }
            ],
            "map": "oracles-j5"
          },
          {
            "id": "or2-05-08-key",
            "title": "ボス鍵と残りの宝箱を回収する",
            "detail": "ボス鍵と残りの宝箱を回収する",
            "section": "or2-05-s4",
            "location": "時空の章 Lv5 王冠のダンジョン",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_j05.html",
            "blocks": [
              {
                "type": "text",
                "html": "<b>仕掛けの図</b>　「階別・回収」タブで地図と番号を照合できます。"
              },
              {
                "type": "list",
                "heading": "地図 17〜40",
                "numbered": true,
                "items": [
                  "1F D6 の4枚の床に像3体と杖のブロック。地下 F3 では一方を杖で止め、2体を赤い床へ。",
                  "地下 B5 は八面体と入れ替えて鍵。中ボス後、1F G3 で杖を使い橋を架ける。",
                  "地下 C1 の50ルピーを取り、B2 はフクロウ石の周囲に像を集める。ボス鍵を持って1F F6 から東へ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "17"
                      },
                      {
                        "text": "1F D6"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "21"
                      },
                      {
                        "text": "B1F F3"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "27"
                      },
                      {
                        "text": "B1F B5"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "31"
                      },
                      {
                        "text": "1F G3"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "38"
                      },
                      {
                        "text": "B1F C1"
                      },
                      {
                        "text": "箱　50ルピー"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "39"
                      },
                      {
                        "text": "B1F B2"
                      },
                      {
                        "text": "箱　ボス鍵"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-pj5"
          },
          {
            "id": "or2-05-09",
            "title": "バロムを倒す",
            "detail": "つえのブロックを雲の通り道に置き、壁沿いを進む雲を合流させる。",
            "section": "or2-05-s4",
            "location": "王冠のダンジョン 1F G6",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_j05.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "つえのブロックを雲の通り道に置き、壁沿いを進む雲を合流させる",
                  "ひとつに戻ったところを斬る"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で5つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-j5"
            ],
            "trophy": "or2-05-09-goal",
            "map": "oracles-j5"
          }
        ],
        "sections": [
          {
            "id": "or2-05-s1",
            "title": "レンヌ南",
            "note": "時計屋の裏で12体倒す。",
            "map": "oracles-nc"
          },
          {
            "id": "or2-05-s2",
            "title": "レンヌの町と剣の修理",
            "note": "ヒゲを渡し町長宅の宝箱を開ける。",
            "map": "oracles-nc"
          },
          {
            "id": "or2-05-s3",
            "title": "ゴロゴロ山",
            "note": "ゴロンの近くの壁を爆破する。",
            "map": "oracles-nc"
          },
          {
            "id": "or2-05-s4",
            "title": "Lv5　王冠のダンジョン",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-j5"
          }
        ]
      },
      {
        "chapterId": "or2-06",
        "title": "06　ゴロンの試練と人魚の洞窟",
        "items": [
          {
            "id": "or2-06-01",
            "title": "ダイゴロンに伝言を届ける",
            "detail": "ダイゴロン刀を受け取る。",
            "section": "or2-06-s1",
            "location": "ゴロンの洞窟 今 L01",
            "flag": "secret",
            "flags": [
              "secret",
              "request"
            ],
            "source": "https://i-njoy.net/zd7_06.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 L01 のゴロン → ① I01 ダイゴロン",
                  "つぼ入手済みならダイゴロン刀を受領"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今の収集 12　L01・ダイゴロンの伝言"
              }
            ],
            "map": "oracles-nc",
            "quest": "or2-06-01-q"
          },
          {
            "id": "or2-06-02",
            "title": "ダンスでキョーダイのあかしを取る",
            "detail": "今 N04 のダンスで証を取り、M04 で昔へ。",
            "section": "or2-06-s2",
            "location": "ゴロゴロ山の遊び場 今 N04",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 N04 のダンスで証を取り、M04 で昔へ",
                  "見張りを通過し N03 の木を登録",
                  "M03 でツタのタネを壁下へ"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 26　N04・ゴロンダンス"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or2-06-03",
            "title": "鍛冶屋で盾を強化する",
            "detail": "盾を受け取る。",
            "section": "or2-06-s2",
            "location": "ゴロゴロ山の遊び場 昔 N03",
            "flag": "secret",
            "flags": [
              "secret",
              "request"
            ],
            "source": "https://i-njoy.net/zd7_06.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 N03 のウーラ → ①ウーラ D04 の鍛冶屋",
                  "カタイ鉄を持たずに盾を強化"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔の収集 9　N03・ウーラ国宝の伝言"
              }
            ],
            "map": "oracles-pc",
            "quest": "or2-06-03-q"
          },
          {
            "id": "or2-06-04",
            "title": "今の射的と昔のマト当てを回る",
            "detail": "今 N02 の射的でカルビいわとブーメランを確保。",
            "section": "or2-06-s2",
            "location": "ゴロゴロ山の遊び場 今 N02",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 N02 の射的でカルビいわとブーメランを確保",
                  "昔 N02 のマト当てでヨーガンドリンク",
                  "山の宝掘りで R30 も確認"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 27　N02・トロッコ射的"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or2-06-05",
            "title": "ブーメランで草を刈る",
            "detail": "ボムチュウを受け取る。",
            "section": "or2-06-s2",
            "location": "ゴロゴロ山の遊び場 今 N02",
            "flag": "secret",
            "flags": [
              "secret",
              "request"
            ],
            "source": "https://i-njoy.net/zd7_06.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 N02 東の洞窟のウーラ → ①ウーラ E01 で草刈り",
                  "ボムチュウを受領"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今の収集 13　N02・ウーラの伝言"
              }
            ],
            "map": "oracles-nc",
            "quest": "or2-06-05-q"
          },
          {
            "id": "or2-06-06",
            "title": "見張りにカルビいわを渡し、古い鍵を取る",
            "detail": "今 N04 見張りにカルビいわを渡し、昔の見張りにつぼを渡す。",
            "section": "or2-06-s2",
            "location": "ゴロゴロ山の遊び場 今 N04",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 N04 見張りにカルビいわを渡し、昔の見張りにつぼを渡す",
                  "今の爆弾ゲームにタフゴロン2001を持ち込み、古い鍵を獲得"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 26　N04・ゴロンダンス"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or2-06-07",
            "title": "山頂で時を渡り紹介状をもらう（かけら9）",
            "detail": "昔 N03 にワープし L03 から山頂へ。",
            "section": "or2-06-s3",
            "location": "山頂とゴロゴロ滝 昔 N03",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cj5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 N03 にワープし L03 から山頂へ",
                  "N01 で今に移動し回収",
                  "昔へ戻り崖下 M02 で紹介状を入手"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今の収集 5　N01・♥09・山頂"
              }
            ],
            "map": "oracles-nc",
            "items": [
              {
                "id": "ages-linked-h09",
                "qty": 1
              }
            ]
          },
          {
            "id": "or2-06-08",
            "title": "もう一つの鍵を手に入れる",
            "detail": "昔 N04で紹介状を渡してダンスに勝つ。",
            "section": "or2-06-s3",
            "location": "山頂とゴロゴロ滝 昔 N04",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 N04で紹介状を渡してダンスに勝つ",
                  "M04で今と昔の鍵を使い分ける"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔 26　M04・Lv6・人魚の洞窟"
              }
            ],
            "map": "oracles-p"
          },
          {
            "id": "or2-06-09",
            "title": "にんぎょスーツを取る",
            "detail": "昔の D7 の種、D6 の地図。F6 で燭台4本を点火。D4 の鍵を取り、B4 のブロックと北壁を爆破。",
            "section": "or2-06-s4",
            "location": "人魚の洞窟",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_j06.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 01〜30",
                "numbered": true,
                "items": [
                  "昔の D7 の種、D6 の地図。F6 で燭台4本を点火。D4 の鍵を取り、B4 のブロックと北壁を爆破。",
                  "今の B5 で地図を取り D4 で鍵。B4・B5 を爆破し B6 と A2 の鍵を取る。C1 の中ボス後、D1 へ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "02"
                      },
                      {
                        "text": "昔1F D7"
                      },
                      {
                        "text": "箱　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "05"
                      },
                      {
                        "text": "昔1F D6"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "09"
                      },
                      {
                        "text": "昔1F B6"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "11"
                      },
                      {
                        "text": "昔1F D4"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "17"
                      },
                      {
                        "text": "今1F B5"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "19"
                      },
                      {
                        "text": "今1F D4"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "23"
                      },
                      {
                        "text": "今1F B6"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "26"
                      },
                      {
                        "text": "今1F A2"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "30"
                      },
                      {
                        "text": "今1F D1"
                      },
                      {
                        "text": "箱　にんぎょスーツ"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "j6",
                "qty": 1
              }
            ],
            "map": "oracles-j6"
          },
          {
            "id": "or2-06-09-key",
            "title": "今でボス鍵を取り、昔の地下へ",
            "detail": "十字キーを連打して泳ぐ。今の F6 でコンパス、G5 で10ルピー、G4 の取っ手でボス鍵。",
            "section": "or2-06-s4",
            "location": "時空の章 Lv6 人魚の洞窟",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_j06.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 31〜52",
                "numbered": true,
                "items": [
                  "十字キーを連打して泳ぐ。今の F6 でコンパス、G5 で10ルピー、G4 の取っ手でボス鍵。",
                  "昔に戻って地下 G4 の鍵。入口側 B3 から地下 B2 を経て D1 へ。八面体6個を異色の床へ集める。",
                  "小鍵を取って1F A3 へ。クリスタルを撃って橋を渡る。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "36"
                      },
                      {
                        "text": "今1F F6"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "38"
                      },
                      {
                        "text": "今1F G5"
                      },
                      {
                        "text": "箱　10ルピー"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "39"
                      },
                      {
                        "text": "今1F G4"
                      },
                      {
                        "text": "箱　ボス鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "44"
                      },
                      {
                        "text": "昔B1F G4"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "48"
                      },
                      {
                        "text": "昔B1F B2"
                      },
                      {
                        "text": "箱　30ルピー"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "50"
                      },
                      {
                        "text": "昔B1F D1"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-j6"
          },
          {
            "id": "or2-06-10",
            "title": "オクタゴンを倒す",
            "detail": "水上では壁に反射させた木の実で殻の裏を狙う。",
            "section": "or2-06-s4",
            "location": "人魚の洞窟 昔 1F A2",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_j06.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "水上では壁に反射させた木の実で殻の裏を狙う",
                  "正面を向いたら斬る",
                  "潜ったら追い、胴を攻撃する"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で6つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-j6"
            ],
            "trophy": "or2-06-10-goal",
            "map": "oracles-j6"
          },
          {
            "id": "or2-06-11",
            "title": "水中洞窟で指輪を探す",
            "detail": "人魚の洞窟付近の水中に潜りR19を回収する。",
            "section": "or2-06-s5",
            "location": "ゴロゴロ滝",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_cj5.html",
            "blocks": [
              {
                "type": "text",
                "html": "人魚の洞窟付近の水中に潜りR19を回収する。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 28　M04・Lv6・人魚の洞窟"
              }
            ],
            "map": "oracles-n"
          }
        ],
        "sections": [
          {
            "id": "or2-06-s1",
            "title": "ゴロンの洞窟",
            "note": "ダイゴロンに伝言を届ける。",
            "map": "oracles-nc"
          },
          {
            "id": "or2-06-s2",
            "title": "ゴロゴロ山の遊び場",
            "note": "ダンスでキョーダイのあかしを取る。",
            "map": "oracles-n"
          },
          {
            "id": "or2-06-s3",
            "title": "山頂とゴロゴロ滝",
            "note": "山頂で時を渡り紹介状をもらう。",
            "map": "oracles-nc"
          },
          {
            "id": "or2-06-s4",
            "title": "Lv6　人魚の洞窟",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-j6"
          },
          {
            "id": "or2-06-s5",
            "title": "ゴロゴロ滝",
            "note": "洞窟を出たら水中を確認。",
            "map": "oracles-n"
          }
        ]
      },
      {
        "chapterId": "or2-07",
        "title": "07　ネール救出とジャブジャブ様のお腹",
        "items": [
          {
            "id": "or2-07-01",
            "title": "中庭を抜けてネールを助ける",
            "detail": "昔 G05 から宮殿へ。",
            "section": "or2-07-s1",
            "location": "アンビ宮殿 昔 G05",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj6.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 G05 から宮殿へ",
                  "庭の四隅を踏み H03 の通路へ",
                  "宮殿北東の R29 を確認し G01 でハテナの実とフックを使ってネールを救出",
                  "ときのしらべを習得"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "ハテナの実を撃ち、ベランが離れた瞬間にフックで引き出して斬ります。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔の収集 17　H03・隠し通路"
              }
            ],
            "map": "oracles-pc"
          },
          {
            "id": "or2-07-02",
            "title": "勇者の洞窟で守りの指輪を取る",
            "detail": "今 I05 の勇者の洞窟で200ルピーの宝箱2つと最奥の R07 を狙う。",
            "section": "or2-07-s2",
            "location": "勇者の洞窟 今 I05",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_j10.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 I05 の勇者の洞窟で200ルピーの宝箱2つと最奥の R07 を狙う",
                  "最後の指輪を取ると脱出するためお金を先に回収"
                ]
              },
              {
                "type": "list",
                "heading": "地図 01〜16",
                "numbered": true,
                "items": [
                  "A3 のツボから開始。B3 では像を床スイッチへ。A2 の像を4体反応させ、C4 で見本に合わせる。",
                  "D3 の像は青い床へ。C1 は1F と地下の鍵を別々に回収。C3 と A1 地下の200ルピーは D1 の指輪より先に。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "02"
                      },
                      {
                        "text": "1F A3"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "03"
                      },
                      {
                        "text": "1F B3"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "04"
                      },
                      {
                        "text": "1F B2"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "05"
                      },
                      {
                        "text": "1F A2"
                      },
                      {
                        "text": "箱　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "06"
                      },
                      {
                        "text": "1F C4"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "07"
                      },
                      {
                        "text": "1F C3"
                      },
                      {
                        "text": "箱　200ルピー"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "08"
                      },
                      {
                        "text": "1F D3"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "09"
                      },
                      {
                        "text": "1F D2"
                      },
                      {
                        "text": "箱　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "10"
                      },
                      {
                        "text": "1F C2"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "11"
                      },
                      {
                        "text": "1F C1"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "12"
                      },
                      {
                        "text": "B1F C1"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "14"
                      },
                      {
                        "text": "1F A1"
                      },
                      {
                        "text": "取　200ルピー"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "15"
                      },
                      {
                        "text": "1F B1"
                      },
                      {
                        "text": "箱　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "16"
                      },
                      {
                        "text": "1F D1"
                      },
                      {
                        "text": "箱　ゆびわ"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-j10"
          },
          {
            "id": "or2-07-03",
            "title": "島の海底を抜け、盾を強化する（かけら10）",
            "detail": "今 M10 から潜り K12 の島内部へ。",
            "section": "or2-07-s3",
            "location": "ミカヅキ島 今 M10",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cj6.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今の M10、島北東の海底入口から南端へ。西へ曲がり、次の分岐で南へ。",
                  "さらに西の端まで泳ぎ、渦を避けながら北へ直進。K12 の洞窟でかけら。",
                  "昔 J14 の洞窟で盾を強化",
                  "昔の島でフックを使って R03、K13 の土に植樹"
                ]
              }
            ],
            "map": "oracles-isle",
            "items": [
              {
                "id": "ages-linked-h10",
                "qty": 1
              }
            ]
          },
          {
            "id": "or2-07-04-sea",
            "title": "海底の東回りでゾーラの里へ",
            "detail": "まほうのクスリを所持しているか確認。なければ今 N06 で300ルピー。にんぎょスーツで泳ぐ時は十字キーを連打する。",
            "section": "or2-07-s4",
            "location": "ゾーラ海 F13 → D12 → E12 → C13",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://www.thonky.com/zelda-oracle-of-ages/ambi-palace",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "まほうのクスリを所持しているか確認。なければ今 N06 で300ルピー。にんぎょスーツで泳ぐ時は十字キーを連打する。",
                  "今 F13 の漁師の家の前で「ときのしらべ」。昔の海を西へ進んで北に上陸、D12 で今へ戻る。",
                  "潜って東へ。フックで障害を越えたらさらに東へ泳ぎ、浮上して E12 の陸で昔へ。",
                  "西へ泳ぎ、南の岸 C13 から今へ。潜って南の通路でフックを使い、西の里へ。王宮南で浮上し、木を調べてワープ先を登録。"
                ]
              },
              {
                "type": "text",
                "html": "初回に拾う指輪は南東の R63、海底洞窟でフックを使う R33、里の北東から浮上して妖精の森南の箱にある R31。里の西の箱は浮上し、陸を越えた反対側から潜る。"
              }
            ],
            "map": "oracles-sea"
          },
          {
            "id": "or2-07-06",
            "title": "すもぐり名人の水路を抜ける",
            "detail": "R22 スイスイゆびわを受け取る。",
            "section": "or2-07-s4",
            "location": "ゾーラの里とメガネ島 今 A11",
            "flag": "secret",
            "flags": [
              "secret",
              "request"
            ],
            "source": "https://i-njoy.net/zd7_06.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 A11 弟子 → ① N06 のすもぐり名人",
                  "30秒以内に水路を抜け R22 を転送"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "鑑定してから赤いヘビで指輪を転送。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今の収集 14　A11・すもぐり名人の弟子"
              }
            ],
            "map": "oracles-nc",
            "quest": "or2-07-06-q"
          },
          {
            "id": "or2-07-04",
            "title": "昔の王を救い、今の王宮の宝箱を開ける",
            "detail": "地上で昔に移り、海底 B11 の王にまほうのクスリを渡す。",
            "section": "or2-07-s4",
            "location": "ゾーラの里 B11 → メガネ島 F11",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj6.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "地上で昔に移り、海底 B11 の王にまほうのクスリを渡す。",
                  "今へ戻り、王宮下段の200ルピーを回収。王に話して依頼を受け、図書館の鍵を入手。",
                  "海底を東の端まで進み浮上する。階段を上がり東の F11 へ。昔に移って入口を開ける。"
                ]
              },
              {
                "type": "text",
                "html": "<b>動画で部分確認　時空・連動 5:36:07〜5:36:12</b>　島の南側から右寄りの階段で上陸。"
              }
            ],
            "map": "oracles-sea"
          },
          {
            "id": "or2-07-05",
            "title": "女王に会い、本を読みながら透明な床を渡る",
            "detail": "昔 F11 から西へ。フックで渡って D11 の洞窟で姿を変えられた女王と話す。",
            "section": "or2-07-s4",
            "location": "ゾーラの里とメガネ島 F11",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj6.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 F11 から西へ。フックで渡って D11 の洞窟で姿を変えられた女王と話す。",
                  "今 F11 の奥でふういんの本を受け取る。昔 F11 に戻り、台座に置いて読む。",
                  "下表は1歩を1マスとして数える。途中の本を読み飛ばすと、次の床は出ない。ソマリアの杖で足元を確認。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "読む本"
                      },
                      {
                        "text": "次の足場"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "1　台座"
                      },
                      {
                        "text": "→4 ↑2 →2"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "2　右"
                      },
                      {
                        "text": "↑2 ←1 ↑2 →1 ↑1"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "3　上"
                      },
                      {
                        "text": "←2 ↑1 ←3"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "4　左"
                      },
                      {
                        "text": "↓1 ←3 ↑1 ←3"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "5　左"
                      },
                      {
                        "text": "↓1 →1 ↓2 ←2 ↓3"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "6　下"
                      },
                      {
                        "text": "→1 ↓1 →2 ↑1 →1 ↑1 →2"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "text",
                "html": "最後に老人からようせいのこなを受け取り、昔 D11 の女王に使う。"
              },
              {
                "type": "text",
                "html": "<b>動画で部分確認　時空・連動 5:38:32〜5:38:37</b>　図書館の北奥にある台座と本の確認。"
              }
            ],
            "map": "oracles-book"
          },
          {
            "id": "or2-07-07",
            "title": "今の王の許可を得てジャブジャブ様の中へ",
            "detail": "今の B11 で王の許可を取る。王宮を出て海底を西へ進み、番人のいる部屋から北へ。",
            "section": "or2-07-s4",
            "location": "ゾーラの里とメガネ島 今 B11",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj6.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今の B11 で王の許可を取る。王宮を出て海底を西へ進み、番人のいる部屋から北へ。",
                  "A10 でジャブジャブ様の口に入る。"
                ]
              },
              {
                "type": "text",
                "html": "<b>動画で部分確認　時空・連動 5:45:22〜5:45:36</b>　王宮の出口から西に泳ぎ、番人と北の階段がある部屋へ移動。"
              }
            ],
            "map": "oracles-sea"
          },
          {
            "id": "or2-07-08",
            "title": "ロングいれかえフックを取る",
            "detail": "北の D3 で全滅してコンパス。入口から西へ。C4 は上の左の像の前から下の左へ、中央下から上の左へフックで移す。",
            "section": "or2-07-s5",
            "location": "ジャブジャブ様のお腹",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_j07.html",
            "blocks": [
              {
                "type": "text",
                "html": "<b>仕掛けの図</b>　「階別・回収」タブで地図と番号を照合できます。"
              },
              {
                "type": "list",
                "heading": "地図 01〜26",
                "numbered": true,
                "items": [
                  "北の D3 で全滅してコンパス。入口から西へ。C4 は上の左の像の前から下の左へ、中央下から上の左へフックで移す。",
                  "C3 の黄色い床で浮上。2F B4 の地図から北へ3部屋。B1 を東に抜け、C1 の階段で3F。C4 経由で C2 の赤を踏む。",
                  "2F C2 の穴から1F C1 に落ち、ツボと交換して R45。D2 で杖を使い、2F E3 → E2 → E1 → D1 の階段へ。",
                  "3F C2 の青を踏み、2F F3 の鍵。1F D1 の種を取って階段から中ボスへ。E1 で長いフック。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "02"
                      },
                      {
                        "text": "1F D3"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "03"
                      },
                      {
                        "text": "1F C4"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "06"
                      },
                      {
                        "text": "2F B4"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "13"
                      },
                      {
                        "text": "1F C1"
                      },
                      {
                        "text": "箱　ゆびわ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "14"
                      },
                      {
                        "text": "1F C2"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "23"
                      },
                      {
                        "text": "2F F3"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "25"
                      },
                      {
                        "text": "1F D1"
                      },
                      {
                        "text": "箱　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "26"
                      },
                      {
                        "text": "1F E1"
                      },
                      {
                        "text": "箱　ロングいれかえフック"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "j7",
                "qty": 1
              }
            ],
            "map": "oracles-pj7"
          },
          {
            "id": "or2-07-08-key",
            "title": "水位を赤・青・青の順で変え、ボス鍵を取る",
            "detail": "1F B1 の小鍵を拾う。3F C2 の赤で排水。1F C3 では長いフックで八面体を載せ、残りは杖で押す。",
            "section": "or2-07-s5",
            "location": "時空の章 Lv7 ジャブジャブ様のお腹",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_j07.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 27〜52",
                "numbered": true,
                "items": [
                  "1F B1 の小鍵を拾う。3F C2 の赤で排水。1F C3 では長いフックで八面体を載せ、残りは杖で押す。",
                  "3F C2 で青。D2 の大穴を越えて D1 → C1 → C2 でもう一度青。D3 から南に進み D4 で長いフックを使う。",
                  "2F A3 の鍵と3F C1 の種を取り E1 のボス鍵へ。セーブして再開。入口からワープ、1F D1 で浮上して2F のボスへ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "28"
                      },
                      {
                        "text": "1F B1"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "34"
                      },
                      {
                        "text": "1F C3"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "41"
                      },
                      {
                        "text": "3F D4"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "43"
                      },
                      {
                        "text": "2F A3"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "46"
                      },
                      {
                        "text": "3F C1"
                      },
                      {
                        "text": "箱　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "48"
                      },
                      {
                        "text": "3F E1"
                      },
                      {
                        "text": "箱　ボス鍵"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-j7"
          },
          {
            "id": "or2-07-09",
            "title": "プラズマリンを倒す",
            "detail": "弾を撃った直後にフックで入れ替わる。",
            "section": "or2-07-s5",
            "location": "ジャブジャブ様のお腹 2F D3",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_j07.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "弾を撃った直後にフックで入れ替わる",
                  "自分のいた位置に本体を移し、飛んでくる弾に当てる"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で7つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-j7"
            ],
            "trophy": "or2-07-09-goal",
            "map": "oracles-j7"
          }
        ],
        "sections": [
          {
            "id": "or2-07-s1",
            "title": "アンビ宮殿",
            "note": "中庭を抜けてネールを助ける。",
            "map": "oracles-pc"
          },
          {
            "id": "or2-07-s2",
            "title": "勇者の洞窟",
            "note": "勇者の洞窟で守りの指輪を取る。",
            "map": "oracles-j10"
          },
          {
            "id": "or2-07-s3",
            "title": "ミカヅキ島",
            "note": "島の海底を抜け、盾を強化する。",
            "map": "oracles-isle"
          },
          {
            "id": "or2-07-s4",
            "title": "ゾーラの里とメガネ島",
            "note": "薬を持って昔の王を救う。",
            "map": "oracles-sea"
          },
          {
            "id": "or2-07-s5",
            "title": "Lv7　ジャブジャブ様のお腹",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-pj7"
          }
        ]
      },
      {
        "chapterId": "or2-08",
        "title": "08　あらしの海といにしえの墓",
        "items": [
          {
            "id": "or2-08-01",
            "title": "海賊船でうろこをめだまに替える",
            "detail": "今 H14 から海へ。",
            "section": "or2-08-s1",
            "location": "あらしの海 今 H14",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj6.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 H14 から海へ",
                  "高ランクの土に植樹し水中洞窟で R18 を確認",
                  "船長にうろこを渡してめだまを得る"
                ]
              },
              {
                "type": "text",
                "html": "うろこは Lv7 を出て南に進むともらえる。あらしの海の入口は連動の今 H14。水中のゾーラに話して入る。"
              }
            ],
            "map": "oracles-isle"
          },
          {
            "id": "or2-08-02",
            "title": "石像にめだまを入れて墓へ",
            "detail": "昔 K12の像にはめたらM09でアモス像を一列にする。",
            "section": "or2-08-s2",
            "location": "かえらずの海 昔 K12",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj6.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 K12の像にはめたらM09でアモス像を一列にする",
                  "M06に進む"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔 30　K12・トカゲのめだま"
              }
            ],
            "map": "oracles-p"
          },
          {
            "id": "or2-08-03",
            "title": "パワフルグローブを取る",
            "detail": "1F D1 の左上の像の裏を爆破。C1 の鍵で地下へ。地下2階 B3 で地図を取り、地下1階 B1 に戻る。",
            "section": "or2-08-s3",
            "location": "いにしえの墓",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_j08.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 01〜24",
                "numbered": true,
                "items": [
                  "1F D1 の左上の像の裏を爆破。C1 の鍵で地下へ。地下2階 B3 で地図を取り、地下1階 B1 に戻る。",
                  "地下1階 C4 でコンパス。B3 で爆破し B4 と C1 で鍵。E4 の床の色を全部変える。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "03"
                      },
                      {
                        "text": "1F C1"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "08"
                      },
                      {
                        "text": "B2F B3"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "10"
                      },
                      {
                        "text": "B1F B1"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "14"
                      },
                      {
                        "text": "B1F C4"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "16"
                      },
                      {
                        "text": "B1F B4"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "19"
                      },
                      {
                        "text": "B1F C1"
                      },
                      {
                        "text": "取　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "24"
                      },
                      {
                        "text": "B1F E4"
                      },
                      {
                        "text": "箱　パワフルグローブ"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "j8",
                "qty": 1
              }
            ],
            "map": "oracles-j8"
          },
          {
            "id": "or2-08-03-key",
            "title": "石板4枚をはめてボスの部屋へ",
            "detail": "地下1階の像を持ち上げ、B1 の階段から地下2階 D2 の中ボスへ。石板は C4 の台座に戻す。",
            "section": "or2-08-s3",
            "location": "時空の章 Lv8 いにしえの墓",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_j08.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 25〜61",
                "numbered": true,
                "items": [
                  "地下1階の像を持ち上げ、B1 の階段から地下2階 D2 の中ボスへ。石板は C4 の台座に戻す。",
                  "北西は A1 の鍵の後、南西は A6 の取っ手を引き溶岩が止まった間に B6 へ。B4 の高台から上がって種も回収。",
                  "C5 の像の下から地下3階 C2 のボス鍵。地下2階 D5 で信号を青にし、E5 の種を拾う。",
                  "南東は F6 の鉄球兵を倒して北へ。最後は北東 F1。4枚そろえ、C4 の台座から地下3階へ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "33"
                      },
                      {
                        "text": "B2F A1"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "34"
                      },
                      {
                        "text": "B2F B1"
                      },
                      {
                        "text": "箱　せきばん"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "39"
                      },
                      {
                        "text": "B2F B6"
                      },
                      {
                        "text": "箱　せきばん"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "41"
                      },
                      {
                        "text": "B1F B3"
                      },
                      {
                        "text": "箱　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "44"
                      },
                      {
                        "text": "B3F C2"
                      },
                      {
                        "text": "箱　ボス鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "47"
                      },
                      {
                        "text": "B2F E5"
                      },
                      {
                        "text": "箱　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "50"
                      },
                      {
                        "text": "B2F F5"
                      },
                      {
                        "text": "箱　せきばん"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "57"
                      },
                      {
                        "text": "B2F F1"
                      },
                      {
                        "text": "箱　せきばん"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "text",
                "html": "北西は小鍵を取ったら東側の B1。四つの像の中央の箱が目印。南東は氷の床の北、トロッコのある F5。"
              },
              {
                "type": "text",
                "html": "<b>動画で部分確認　時空・連動 6:33:14〜6:33:20 ／ 6:38:26〜6:38:30</b>　北西の石板を掲げる場面と南東のトロッコの位置を部屋図と照合。"
              }
            ],
            "map": "oracles-j8"
          },
          {
            "id": "or2-08-04",
            "title": "ゴーリガンを倒す",
            "detail": "拳は剣で反射。",
            "section": "or2-08-s3",
            "location": "いにしえの墓 B3F D1",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_j08.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "拳は剣で反射",
                  "平手の間に爆弾を投げる",
                  "次は背後の壁で木の実を反射",
                  "最後は撃たれなかった鉄球を引いて放す"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で8つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-j8"
            ],
            "trophy": "or2-08-04-goal",
            "map": "oracles-j8"
          },
          {
            "id": "or2-08-05",
            "title": "青い石像を持ち上げる",
            "detail": "昔 N07 の青い像の下で R09。",
            "section": "or2-08-s4",
            "location": "青い石像 昔 N07",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj6.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 N07 の青い像の下で R09",
                  "ゾーラの里北の青い像の先で R28 も確認"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔の収集 19　N07・青い像・R09"
              }
            ],
            "map": "oracles-pc"
          }
        ],
        "sections": [
          {
            "id": "or2-08-s1",
            "title": "あらしの海",
            "note": "海賊船でうろこをめだまに替える。",
            "map": "oracles-isle"
          },
          {
            "id": "or2-08-s2",
            "title": "かえらずの海",
            "note": "石像にめだまを入れて墓へ。",
            "map": "oracles-p"
          },
          {
            "id": "or2-08-s3",
            "title": "Lv8　いにしえの墓",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-j8"
          },
          {
            "id": "or2-08-s4",
            "title": "青い石像",
            "note": "青い石像を持ち上げる。",
            "map": "oracles-pc"
          }
        ]
      },
      {
        "chapterId": "or2-09",
        "title": "09　暗黒の塔",
        "items": [
          {
            "id": "or2-09-01",
            "title": "メイプルのかけらを拾う（かけら11）",
            "detail": "メイプルのかけらを確保。",
            "section": "or2-09-s1",
            "location": "かけらの照合",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cj6.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "メイプルのかけらを確保",
                  "未取得なら R16 を使って遭遇を繰り返す"
                ]
              }
            ],
            "map": "oracles-nc",
            "items": [
              {
                "id": "ages-linked-h11",
                "qty": 1
              }
            ]
          },
          {
            "id": "or2-09-02",
            "title": "ガチャの実とミニゲームを確認する（かけら12）",
            "detail": "ガチャのかけらを確認。",
            "section": "or2-09-s1",
            "location": "かけらの照合",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cj6.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "ガチャのかけらを確認",
                  "固定10個と合わせ12個",
                  "射的の指輪候補 R25・32、ゴロンダンスの R26 を確認",
                  "未鑑定を整理する"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔の収集 12　K13・高ランクの土"
              }
            ],
            "map": "oracles-pc",
            "items": [
              {
                "id": "ages-linked-h12",
                "qty": 1
              }
            ]
          },
          {
            "id": "or2-09-03",
            "title": "塔の前で合言葉10件を照合する",
            "detail": "特典10件を照合。",
            "section": "or2-09-s1",
            "location": "かけらの照合",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj6.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "特典10件を照合",
                  "未回収は塔に入る前に済ませる"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "確認"
                      },
                      {
                        "text": "目標"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "剣・盾"
                      },
                      {
                        "text": "どちらもLv3"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "爆弾・木の実"
                      },
                      {
                        "text": "50個・各99個"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "小箱・ハート"
                      },
                      {
                        "text": "5枠・16個"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "道具"
                      },
                      {
                        "text": "ダイゴロン刀、ボムチュウ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "指輪"
                      },
                      {
                        "text": "R20・22"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 2　I06・鑑定屋"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or2-09-04",
            "title": "マカの実を持って暗黒の塔へ",
            "detail": "今 I04でマカの実を受け取り、昔 G08から塔に入る。",
            "section": "or2-09-s2",
            "location": "暗黒の塔 今 I04",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj6.html",
            "blocks": [
              {
                "type": "text",
                "html": "今 I04でマカの実を受け取り、昔 G08から塔に入る。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔 1　G08・暗黒の塔"
              }
            ],
            "map": "oracles-p"
          },
          {
            "id": "or2-09-05",
            "title": "ベランを倒す",
            "detail": "ハテナの実を撃ち、フックで離して剣で攻撃。",
            "section": "or2-09-s2",
            "location": "暗黒の塔",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_j09.html",
            "blocks": [
              {
                "type": "list",
                "heading": "形態ごとの戦い方",
                "numbered": true,
                "items": [
                  "ハテナの実を撃ち、フックで離して剣で攻撃",
                  "妖精の姿は本体を斬る",
                  "カメは着地後の顔、クモは爆弾で止めてから斬り、ハチは隅で迎え撃つ"
                ]
              }
            ],
            "enemies": [
              "j9"
            ],
            "trophy": "or2-09-05-goal",
            "map": "oracles-j9"
          },
          {
            "id": "or2-09-06",
            "title": "儀式の間へ進む",
            "detail": "目玉の視線が一つも向かない方向へ進み、二人の魔女の部屋に入る。",
            "section": "or2-09-s3",
            "location": "エンディング",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_07.html",
            "blocks": [
              {
                "type": "text",
                "html": "目玉の視線が一つも向かない方向へ進み、二人の魔女の部屋に入る。"
              }
            ],
            "map": "oracles-ritual"
          },
          {
            "id": "or2-09-07",
            "title": "ツインローバを倒す",
            "detail": "炎を氷の魔女へ、氷を炎の魔女へ剣で打ち返す。",
            "section": "or2-09-s3",
            "location": "儀式の間",
            "flag": "battle",
            "flags": [
              "battle"
            ],
            "source": "https://i-njoy.net/zd7_07.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "炎を氷の魔女へ、氷を炎の魔女へ剣で打ち返す",
                  "合体後は赤か青のときに斬る",
                  "二色に分かれたらまめでっぽうで撃つ"
                ]
              }
            ],
            "enemies": [
              "twin"
            ],
            "map": "oracles-ritual"
          },
          {
            "id": "or2-09-08",
            "title": "ガノンを倒す",
            "detail": "マスターソードとジャンプ装備を用意する。",
            "section": "or2-09-s3",
            "location": "儀式の間",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_07.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "マスターソードとジャンプ装備を用意する",
                  "床を叩く瞬間に跳び、攻撃直後に切り込む",
                  "青い空間では上下左右の操作が逆になる"
                ]
              }
            ],
            "enemies": [
              "ganon"
            ],
            "trophy": "or2-09-08-goal",
            "map": "oracles-ritual"
          },
          {
            "id": "or2-09-09",
            "title": "エンディング後の合言葉を残す",
            "detail": "おもいでの合言葉20文字と、最新の指輪の合言葉15文字を別々に残す。③も時空の章で開始する。",
            "section": "or2-09-s3",
            "location": "マカの木",
            "flag": "secret",
            "flags": [
              "secret"
            ],
            "source": "https://i-njoy.net/zd7_02.html",
            "blocks": [
              {
                "type": "text",
                "html": "おもいでの合言葉20文字と、最新の指輪の合言葉15文字を別々に残す。③も時空の章で開始する。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 2　I06・鑑定屋"
              }
            ],
            "map": "oracles-n"
          }
        ],
        "sections": [
          {
            "id": "or2-09-s1",
            "title": "かけらの照合",
            "note": "メイプルのかけらを拾う。",
            "map": "oracles-nc"
          },
          {
            "id": "or2-09-s2",
            "title": "暗黒の塔",
            "note": "マカの実を持って暗黒の塔へ。",
            "map": "oracles-p"
          },
          {
            "id": "or2-09-s3",
            "title": "エンディング",
            "note": "儀式の間へ進む。",
            "map": "oracles-ritual"
          }
        ]
      }
    ],
    "ages-hero": [
      {
        "chapterId": "or3-01",
        "title": "01　マカの幼木と魂の墓",
        "items": [
          {
            "id": "or3-01-01",
            "title": "おもいでの合言葉で再出発する",
            "detail": "②の「おもいでの合言葉」を時空の空き枠に入力。",
            "section": "or3-01-s1",
            "location": "レンヌの町とマカの道 今 J04",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj1.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "②の「おもいでの合言葉」を時空の空き枠に入力",
                  "トライフォース印と R55 を確認",
                  "今 J04 で剣を受け取り I06 で小箱と指輪転送"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 2　I06・鑑定屋"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or3-01-02",
            "title": "幼木を追って昔へ行く",
            "detail": "今 I05 のマカの道から木に会い J04 で昔へ。",
            "section": "or3-01-s1",
            "location": "レンヌの町とマカの道 今 I05",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj1.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 I05 のマカの道から木に会い J04 で昔へ",
                  "G08 の塔の監督からスコップを受け取る",
                  "ペック夫妻の家も訪ねる"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 3　I05・マカの道・勇者の洞窟"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or3-01-03",
            "title": "暗黒の塔の前を掘る（かけら1）",
            "detail": "昔 G09 で土を掘る。",
            "section": "or3-01-s1",
            "location": "レンヌの町とマカの道 昔 G09",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cj1.html",
            "blocks": [
              {
                "type": "text",
                "html": "昔 G09 で土を掘る。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔の収集 1　G09・♥01・スコップ"
              }
            ],
            "map": "oracles-pc",
            "items": [
              {
                "id": "ages-hero-h01",
                "qty": 1
              }
            ]
          },
          {
            "id": "or3-01-04",
            "title": "マカの道のブロックを押す（かけら2）",
            "detail": "昔 I05 マカの道でブロックを押す。",
            "section": "or3-01-s1",
            "location": "レンヌの町とマカの道 昔 I05",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cj1.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 I05 マカの道でブロックを押す",
                  "幼木を救って今へ",
                  "木の実ぶくろを受け取る"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔の収集 2　I05・♥02・マカの道"
              }
            ],
            "map": "oracles-pc",
            "items": [
              {
                "id": "ages-hero-h02",
                "qty": 1
              }
            ]
          },
          {
            "id": "or3-01-05",
            "title": "はかばのカギで門を開ける",
            "detail": "今 K07の木を燃やし、N09の地下で鍵を拾う。",
            "section": "or3-01-s2",
            "location": "ヨール墓地 今 K07",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj1.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 K07の木を燃やし、N09の地下で鍵を拾う",
                  "M06の門を開けてN09に向かう"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 7　N09・Lv1・魂の墓"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or3-01-06",
            "title": "パワーブレスレットを取る",
            "detail": "入口の東 D7 で全滅。D5 のコンパス、C5 でスイッチを踏んで R02。D7 に戻り地図を回収。",
            "section": "or3-01-s3",
            "location": "魂の墓",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_j01.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 01〜17",
                "numbered": true,
                "items": [
                  "入口の東 D7 で全滅。D5 のコンパス、C5 でスイッチを踏んで R02。D7 に戻り地図を回収。",
                  "E5 の鍵と D4 の鍵を拾い、C4 から D3 の床を踏む。C3 の種、B4 の中ボスを経て A5 へ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "04"
                      },
                      {
                        "text": "1F D5"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "05"
                      },
                      {
                        "text": "1F C5"
                      },
                      {
                        "text": "箱　ゆびわ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "06"
                      },
                      {
                        "text": "1F D7"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "08"
                      },
                      {
                        "text": "1F E5"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "10"
                      },
                      {
                        "text": "1F D4"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "11"
                      },
                      {
                        "text": "1F D3"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "13"
                      },
                      {
                        "text": "1F C3"
                      },
                      {
                        "text": "箱　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "17"
                      },
                      {
                        "text": "1F A5"
                      },
                      {
                        "text": "取　パワーブレスレット"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "j1",
                "qty": 1
              }
            ],
            "map": "oracles-j1"
          },
          {
            "id": "or3-01-06-key",
            "title": "ボス鍵と残りの宝箱を回収する",
            "detail": "A6 で R41、B7 でボス鍵。C7 まで戻ってワープで B4 へ。",
            "section": "or3-01-s3",
            "location": "時空の章 Lv1 魂の墓",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_j01.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 18〜22",
                "numbered": true,
                "items": [
                  "A6 で R41、B7 でボス鍵。C7 まで戻ってワープで B4 へ。",
                  "北に進み B2 を経て東 C2 のボスへ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "18"
                      },
                      {
                        "text": "1F A6"
                      },
                      {
                        "text": "箱　ゆびわ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "19"
                      },
                      {
                        "text": "1F B7"
                      },
                      {
                        "text": "箱　ボス鍵"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-j1"
          },
          {
            "id": "or3-01-07",
            "title": "ハーロンを倒す",
            "detail": "胴を斬ってカボチャだけにする。",
            "section": "or3-01-s3",
            "location": "魂の墓 C2",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_j01.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "胴を斬ってカボチャだけにする",
                  "腕輪で頭を持ち上げ、出てきた小さな本体に投げる"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で1つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-j1"
            ],
            "trophy": "or3-01-07-goal",
            "map": "oracles-j1"
          },
          {
            "id": "or3-01-08",
            "title": "時計をもらい墓地の岩をどける（かけら3）",
            "detail": "今 M08 で墓石を動かしてポゥの時計を取り、L09 の岩をどける。",
            "section": "or3-01-s4",
            "location": "ポゥの墓 今 M08",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cj1.html",
            "blocks": [
              {
                "type": "text",
                "html": "今 M08 で墓石を動かしてポゥの時計を取り、L09 の岩をどける。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今の収集 1　L09・♥03・墓地の岩"
              }
            ],
            "map": "oracles-nc",
            "items": [
              {
                "id": "ages-hero-h03",
                "qty": 1
              }
            ]
          }
        ],
        "sections": [
          {
            "id": "or3-01-s1",
            "title": "レンヌの町とマカの道",
            "note": "おもいでの合言葉で再出発する。",
            "map": "oracles-n"
          },
          {
            "id": "or3-01-s2",
            "title": "ヨール墓地",
            "note": "はかばのカギで門を開ける。",
            "map": "oracles-n"
          },
          {
            "id": "or3-01-s3",
            "title": "Lv1　魂の墓",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-j1"
          },
          {
            "id": "or3-01-s4",
            "title": "ポゥの墓",
            "note": "時計をもらい墓地の岩をどける。",
            "map": "oracles-nc"
          }
        ]
      },
      {
        "chapterId": "or3-02",
        "title": "02　時のたてごとと翼のダンジョン",
        "items": [
          {
            "id": "or3-02-01",
            "title": "妖精を捜してたてごとを取る",
            "detail": "今 C09 の妖精3人を見つけ D09 の岩を動かす。",
            "section": "or3-02-s1",
            "location": "妖精の森 今 C09",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj1.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 C09 の妖精3人を見つけ D09 の岩を動かす",
                  "洞窟崩落後 K04 の家で像を動かし地下でたてごとを得て昔へ"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 9　C09・妖精のかくれんぼ"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or3-02-02",
            "title": "時空のアドバンスゆびわを買う",
            "detail": "GBA判定時は昔 I06 の店で R15 を100ルピーで購入。",
            "section": "or3-02-s1",
            "location": "妖精の森 昔 I06",
            "flag": "optional",
            "flags": [
              "optional"
            ],
            "source": "https://i-njoy.net/zd7_cj1.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "GBA判定時は昔 I06 の店で R15 を100ルピーで購入",
                  "以降は取得済みなら省略"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔の収集 5　I06・マト当て・限定ショップ"
              }
            ],
            "map": "oracles-pc"
          },
          {
            "id": "or3-02-03",
            "title": "時計を手紙に替え、トイレの手に渡す",
            "detail": "昔 H06 のポストマンに時計を渡す。",
            "section": "or3-02-s2",
            "location": "昔のレンヌ村 昔 H06",
            "flag": "trade",
            "flags": [
              "trade"
            ],
            "source": "https://i-njoy.net/zd7_cj1.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 H06 のポストマンに時計を渡す",
                  "F06 トイレの手にレターセットを渡してにおいぶくろに"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔 3　H06・ポストマン"
              }
            ],
            "map": "oracles-p"
          },
          {
            "id": "or3-02-04",
            "title": "森の木を燃やして地下へ（かけら4）",
            "detail": "昔 B10 の木を燃やして地下へ。",
            "section": "or3-02-s2",
            "location": "昔のレンヌ村 昔 B10",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cj1.html",
            "blocks": [
              {
                "type": "text",
                "html": "昔 B10 の木を燃やして地下へ。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔の収集 3　B10・♥04・木を燃やす"
              }
            ],
            "map": "oracles-pc",
            "items": [
              {
                "id": "ages-hero-h04",
                "qty": 1
              }
            ]
          },
          {
            "id": "or3-02-05",
            "title": "デクナッツから木の盾を買う",
            "detail": "昔 A08 で木の盾を買う。",
            "section": "or3-02-s2",
            "location": "昔のレンヌ村 昔 A08",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj1.html",
            "blocks": [
              {
                "type": "text",
                "html": "昔 A08 で木の盾を買う。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔の収集 6　A08・木の盾"
              }
            ],
            "map": "oracles-pc"
          },
          {
            "id": "or3-02-06",
            "title": "女王から爆弾をもらい入口を開く",
            "detail": "昔 B08の地下からA09でハテナの実を採る。",
            "section": "or3-02-s2",
            "location": "昔のレンヌ村 昔 B08",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj1.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 B08の地下からA09でハテナの実を採る",
                  "女王から爆弾を受け取りD09の壁を壊す"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔 7　D09・Lv2・翼"
              }
            ],
            "map": "oracles-p"
          },
          {
            "id": "or3-02-07",
            "title": "ロック鳥の羽根を取る",
            "detail": "C3 の東、E4 の南を爆破。A2 と F6 の鍵を回収。E4 のコンパスを取る。",
            "section": "or3-02-s3",
            "location": "翼のダンジョン",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_j02.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 01〜18",
                "numbered": true,
                "items": [
                  "C3 の東、E4 の南を爆破。A2 と F6 の鍵を回収。E4 のコンパスを取る。",
                  "D3 から車に乗って B2 へ。B1 の中ボスを倒し C1 から地下。D2 の階段を上って羽根を取る。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "05"
                      },
                      {
                        "text": "1F D3"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "07"
                      },
                      {
                        "text": "1F A2"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "11"
                      },
                      {
                        "text": "1F F6"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "12"
                      },
                      {
                        "text": "1F E4"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "18"
                      },
                      {
                        "text": "B1F D2"
                      },
                      {
                        "text": "取　ロック鳥の羽根"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "18"
                      },
                      {
                        "text": "B1F D2"
                      },
                      {
                        "text": "階　30ルピー"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "j2",
                "qty": 1
              }
            ],
            "map": "oracles-j2"
          },
          {
            "id": "or3-02-07-key",
            "title": "ボス鍵と残りの宝箱を回収する",
            "detail": "ボス鍵と残りの宝箱を回収する",
            "section": "or3-02-s3",
            "location": "時空の章 Lv2 翼のダンジョン",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_j02.html",
            "blocks": [
              {
                "type": "text",
                "html": "<b>仕掛けの図</b>　「階別・回収」タブで地図と番号を照合できます。"
              },
              {
                "type": "list",
                "heading": "地図 19〜35",
                "numbered": true,
                "items": [
                  "地下 F1 と D1 で鍵を確保。1F E3 の種、F3 の石像へ。",
                  "黄を中央、青を十字、赤を四隅に並べる。小鍵を拾い F2 → G2 で全滅させボス鍵。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "21"
                      },
                      {
                        "text": "B1F F1"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "23"
                      },
                      {
                        "text": "B1F D1"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "28"
                      },
                      {
                        "text": "1F E3"
                      },
                      {
                        "text": "箱　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "31"
                      },
                      {
                        "text": "1F F3"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "33"
                      },
                      {
                        "text": "1F G2"
                      },
                      {
                        "text": "箱　ボス鍵"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-pj2"
          },
          {
            "id": "or3-02-08",
            "title": "グルンを倒す",
            "detail": "頭が開くタイミングで爆弾を投げ入れる。",
            "section": "or3-02-s3",
            "location": "翼のダンジョン 1F G1",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_j02.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "頭が開くタイミングで爆弾を投げ入れる",
                  "顔が赤で止まると有効",
                  "弾切れ時は火の玉に混じる爆弾を拾う"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で2つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-j2"
            ],
            "trophy": "or3-02-08-goal",
            "map": "oracles-j2"
          },
          {
            "id": "or3-02-09",
            "title": "ふくげんのカベの近くで跳ぶ（かけら5）",
            "detail": "昔 D05 ふくげんのカベ近くの洞窟で飛び越える。",
            "section": "or3-02-s4",
            "location": "ふくげんのカベ 昔 D05",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cj1.html",
            "blocks": [
              {
                "type": "text",
                "html": "昔 D05 ふくげんのカベ近くの洞窟で飛び越える。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔の収集 4　D05・♥05・壁近くの洞窟"
              }
            ],
            "map": "oracles-pc",
            "items": [
              {
                "id": "ages-hero-h05",
                "qty": 1
              }
            ]
          }
        ],
        "sections": [
          {
            "id": "or3-02-s1",
            "title": "妖精の森",
            "note": "妖精を捜してたてごとを取る。",
            "map": "oracles-n"
          },
          {
            "id": "or3-02-s2",
            "title": "昔のレンヌ村",
            "note": "時計を手紙に替え、トイレの手に渡す。",
            "map": "oracles-p"
          },
          {
            "id": "or3-02-s3",
            "title": "Lv2　翼のダンジョン",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-j2"
          },
          {
            "id": "or3-02-s4",
            "title": "ふくげんのカベ",
            "note": "ふくげんのカベの近くで跳ぶ。",
            "map": "oracles-pc"
          }
        ]
      },
      {
        "chapterId": "or3-03",
        "title": "03　漂流と月影のほこら",
        "items": [
          {
            "id": "or3-03-01",
            "title": "シバールの墓からロープを取る",
            "detail": "昔 J08 のシバールと話す。",
            "section": "or3-03-s1",
            "location": "シバールの墓と南の海岸 昔 J08",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj1.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 J08 のシバールと話す",
                  "今 M07 でムッシュを助け L06 の墓石を押し、水かきとロープを取る"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 11　L06・シバールの墓"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or3-03-02",
            "title": "ラフトンにイカダを頼む",
            "detail": "昔 H11 でラフトンにロープを渡す。",
            "section": "or3-03-s1",
            "location": "シバールの墓と南の海岸 昔 H11",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj1.html",
            "blocks": [
              {
                "type": "text",
                "html": "昔 H11 でラフトンにロープを渡す。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔 9　H11・ラフトン"
              }
            ],
            "map": "oracles-p"
          },
          {
            "id": "or3-03-03",
            "title": "チンクルから海図をもらう",
            "detail": "今 K07 でリッキーに会い I10 を掘ってグローブを返す。",
            "section": "or3-03-s1",
            "location": "シバールの墓と南の海岸 今 K07",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj1.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 K07 でリッキーに会い I10 を掘ってグローブを返す",
                  "J08 でチンクルの風船を割り海図を入手",
                  "昔 H11 から出航"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 13　J08・チンクル"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or3-03-04",
            "title": "交換屋で道具を借り、水かきを取り戻す",
            "detail": "漂着後 L13 でスコップ、L12 で剣を回収。",
            "section": "or3-03-s2",
            "location": "ミカヅキ島 L13",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj1.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "漂着後 L13 でスコップ、L12 で剣を回収",
                  "N11 で腕輪を借り N13 で爆弾",
                  "腕輪を羽根に替え L13 の洞窟を爆破し水かきを回収"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "交換屋では次の道具を借りる前に、いま借りているものを返します。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔 12　N11・交換屋"
              }
            ],
            "map": "oracles-p"
          },
          {
            "id": "or3-03-05",
            "title": "水中通路で袋とたてごとを取り戻す",
            "detail": "腕輪を借り直し L13 の水中を抜け L14 で袋。",
            "section": "or3-03-s2",
            "location": "ミカヅキ島 L13",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj1.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "腕輪を借り直し L13 の水中を抜け L14 で袋",
                  "N11 でハテナ10を羽根に交換",
                  "L14 から K14 へ進みたてごとを取り戻す"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔 14　L14・木の実ぶくろ"
              }
            ],
            "map": "oracles-p"
          },
          {
            "id": "or3-03-06",
            "title": "昔に苗を植え、今で実を採る",
            "detail": "N12 の流しトカゲで苗木。",
            "section": "or3-03-s2",
            "location": "ミカヅキ島 N12",
            "flag": "trade",
            "flags": [
              "trade"
            ],
            "source": "https://i-njoy.net/zd7_cj1.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "N12 の流しトカゲで苗木",
                  "M13 のツタのタネを壁下に置き、M11 に植樹",
                  "N13 から今へ",
                  "N14 でにおいぶくろを肉に替え M11 でイテテを採る"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔 17　M11・苗木を植える"
              }
            ],
            "map": "oracles-p"
          },
          {
            "id": "or3-03-07",
            "title": "腕輪を買い戻して月影のほこらへ",
            "detail": "昔 N11でスコップを取り戻し、イテテ10個で腕輪を交換する。",
            "section": "or3-03-s2",
            "location": "ミカヅキ島 昔 N11",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj1.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 N11でスコップを取り戻し、イテテ10個で腕輪を交換する",
                  "盾を確認し、J14の時の穴から今のK12へ"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 15　K12・Lv3・月影のほこら"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or3-03-08",
            "title": "まめでっぽうを取る",
            "detail": "C6 の西で爆破。C5 経由で E4 のクリスタルを壊し像を並べる。小鍵を取って C5 へ戻る。",
            "section": "or3-03-s3",
            "location": "月影のほこら",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_j03.html",
            "blocks": [
              {
                "type": "text",
                "html": "<b>仕掛けの図</b>　「階別・回収」タブで地図と番号を照合できます。"
              },
              {
                "type": "list",
                "heading": "地図 01〜26",
                "numbered": true,
                "items": [
                  "C6 の西で爆破。C5 経由で E4 のクリスタルを壊し像を並べる。小鍵を取って C5 へ戻る。",
                  "地下 B6 のコンパスから1F A6 へ。北の3個を外へ押して鍵。地下を戻り、1F E3 の鍵を拾って B1 へ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "02"
                      },
                      {
                        "text": "1F B6"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "06"
                      },
                      {
                        "text": "1F E4"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "13"
                      },
                      {
                        "text": "B1F B6"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "15"
                      },
                      {
                        "text": "1F A6"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "22"
                      },
                      {
                        "text": "1F E3"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "26"
                      },
                      {
                        "text": "1F B1"
                      },
                      {
                        "text": "箱　まめでっぽう"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "j3",
                "qty": 1
              }
            ],
            "map": "oracles-pj3"
          },
          {
            "id": "or3-03-08-key",
            "title": "ボス鍵と残りの宝箱を回収する",
            "detail": "D4 の種と地下 D5 の種を確保。D5 は東のブロックを落とし、燭台へ左上1反射・左下2反射。",
            "section": "or3-03-s3",
            "location": "時空の章 Lv3 月影のほこら",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_j03.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 27〜45",
                "numbered": true,
                "items": [
                  "D4 の種と地下 D5 の種を確保。D5 は東のブロックを落とし、燭台へ左上1反射・左下2反射。",
                  "地下 D2 の中ボス後は C1 で全滅。扉前のブロックを右へ押し、E4 でレバーを撃つ。E3 の鍵を取り C1 に戻る。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "29"
                      },
                      {
                        "text": "1F D4"
                      },
                      {
                        "text": "箱　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "33"
                      },
                      {
                        "text": "B1F D5"
                      },
                      {
                        "text": "箱　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "37"
                      },
                      {
                        "text": "B1F C1"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "39"
                      },
                      {
                        "text": "B1F C3"
                      },
                      {
                        "text": "取　20ルピー"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "44"
                      },
                      {
                        "text": "B1F E3"
                      },
                      {
                        "text": "箱　ボス鍵"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "text",
                "html": "余裕があれば 1F C3 の30ルピーも確認。地下 C3 の20ルピーとは別。"
              }
            ],
            "map": "oracles-j3"
          },
          {
            "id": "or3-03-09",
            "title": "影オババを倒す",
            "detail": "実体が見えても振り向かず、向かいの壁に撃つ。",
            "section": "or3-03-s3",
            "location": "月影のほこら B1F B1",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_j03.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "実体が見えても振り向かず、向かいの壁に撃つ",
                  "跳ね返った弾を背後に当てる",
                  "影が4つに分かれたら逃げる"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で3つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-j3"
            ],
            "trophy": "or3-03-09-goal",
            "map": "oracles-j3"
          }
        ],
        "sections": [
          {
            "id": "or3-03-s1",
            "title": "シバールの墓と南の海岸",
            "note": "シバールの墓からロープを取る。",
            "map": "oracles-n"
          },
          {
            "id": "or3-03-s2",
            "title": "ミカヅキ島",
            "note": "交換屋で道具を借り、水かきを取り戻す。",
            "map": "oracles-p"
          },
          {
            "id": "or3-03-s3",
            "title": "Lv3　月影のほこら",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-pj3"
          }
        ]
      },
      {
        "chapterId": "or3-04",
        "title": "04　シメトリ村とどくろダンジョン",
        "items": [
          {
            "id": "or3-04-01",
            "title": "ウィウィを救い袋を大きくする",
            "detail": "今 K11 のウィウィをアチチで救い帰還。",
            "section": "or3-04-s1",
            "location": "レンヌの町 今 K11",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 K11 のウィウィをアチチで救い帰還",
                  "J09 の洞窟でスイッチを撃ち J08 チンクルで袋を強化"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今の収集 16　J08・袋を強化"
              }
            ],
            "map": "oracles-nc"
          },
          {
            "id": "or3-04-02",
            "title": "マト当てでリッキーの笛を狙う",
            "detail": "ヌーン高原に進む前に昔 I06 のマト当てで50点以上を取り、景品のヘンなふえを確保。",
            "section": "or3-04-s1",
            "location": "レンヌの町 昔 I06",
            "flag": "story",
            "flags": [
              "story",
              "deadline"
            ],
            "source": "https://i-njoy.net/zd7_cj2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "ヌーン高原に進む前に昔 I06 のマト当てで50点以上を取り、景品のヘンなふえを確保",
                  "店の笛は買わない"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔の収集 5　I06・マト当て・限定ショップ"
              }
            ],
            "map": "oracles-pc",
            "deadline": "今のE04に入る前に昔のマト当てで入手。"
          },
          {
            "id": "or3-04-03",
            "title": "お面を鉄アレイに替えて橋を架ける",
            "detail": "今 D06 のお面屋で肉をお面にし、G07 で鉄アレイに。",
            "section": "or3-04-s1",
            "location": "レンヌの町 今 D06",
            "flag": "trade",
            "flags": [
              "trade"
            ],
            "source": "https://i-njoy.net/zd7_cj2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 D06 のお面屋で肉をお面にし、G07 で鉄アレイに",
                  "E06 の対岸のスイッチを撃ち F03 の親方と話す"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 17　D06・お面屋"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or3-04-04",
            "title": "迷子のリッキーと大工を捜す",
            "detail": "今 E04 から森へ。",
            "section": "or3-04-s2",
            "location": "ヌーン高原 今 E04",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 E04 から森へ",
                  "妖精の木から北→南→北でリッキー",
                  "親方に再度会い大工3人を呼び戻す",
                  "高原の洞窟 R24 も確認"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 20　B09・迷子の動物"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or3-04-05",
            "title": "双子の家を訪ねて山を登る",
            "detail": "D02 の草の下から昔へ。",
            "section": "or3-04-s3",
            "location": "シメトリ村とトロイワ山地 D02",
            "flag": "trade",
            "flags": [
              "trade"
            ],
            "source": "https://i-njoy.net/zd7_cj2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "D02 の草の下から昔へ",
                  "中央の家の地下で鉄アレイをヒゲに交換",
                  "双子と話し C01 で割れた実を受け取る",
                  "B01 の水中通路からトッキー宅へ"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔 18　D02・双子の家"
              }
            ],
            "map": "oracles-p"
          },
          {
            "id": "or3-04-06",
            "title": "ながれのしらべで山の上に出る（かけら6）",
            "detail": "ながれのしらべでトロイワ山地の今 B02 に出て回収。",
            "section": "or3-04-s3",
            "location": "シメトリ村とトロイワ山地 今 B02",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cj2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "ながれのしらべでトロイワ山地の今 B02 に出て回収",
                  "ゲートで昔へ戻る"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今の収集 2　B02・♥06・山地に移動"
              }
            ],
            "map": "oracles-nc",
            "items": [
              {
                "id": "ages-hero-h06",
                "qty": 1
              }
            ]
          },
          {
            "id": "or3-04-07",
            "title": "川の向きを変えて泉に爆弾を投げる",
            "detail": "A03 から今へ。",
            "section": "or3-04-s3",
            "location": "シメトリ村とトロイワ山地 A03",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "A03 から今へ",
                  "B06 で昔へ戻り B05 の赤い岩を左へ",
                  "B07 から今へ移動しツタで A06 の泉へ",
                  "爆弾を投げ正直に答えて所持数を増やす"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "妖精には実際に投げた普通の爆弾を答えます。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 22　A06・爆弾強化の泉"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or3-04-08",
            "title": "ミノムの実を戻して噴火を止める",
            "detail": "昔 B07でツタのタネを東の壁へ寄せる。",
            "section": "or3-04-s3",
            "location": "シメトリ村とトロイワ山地 昔 B07",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 B07でツタのタネを東の壁へ寄せる",
                  "今のツタを登りB05から昔に戻る",
                  "D03で実を直してD02の台座に置き、今 D01へ"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 23　D01・Lv4・どくろ"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or3-04-09",
            "title": "いれかえフックを取る",
            "detail": "B7 は青面を上にして箱を出す。F7 は壁への反射、E1 は動く足場からクリスタルを撃つ。",
            "section": "or3-04-s4",
            "location": "どくろダンジョン",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_j04.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 01〜29",
                "numbered": true,
                "items": [
                  "B7 は青面を上にして箱を出す。F7 は壁への反射、E1 は動く足場からクリスタルを撃つ。",
                  "C1 で信号を青にして D1 へ。B3 で見本と同じ色にし、B2 から車に乗る。中ボス後 D6 の壁を爆破。",
                  "D5 は青い床を残さず埋めてフックを取る。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "04"
                      },
                      {
                        "text": "1F B6"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "05"
                      },
                      {
                        "text": "1F B7"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "09"
                      },
                      {
                        "text": "1F F6"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "11"
                      },
                      {
                        "text": "1F F7"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "18"
                      },
                      {
                        "text": "1F E1"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "24"
                      },
                      {
                        "text": "1F B3"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "29"
                      },
                      {
                        "text": "1F D5"
                      },
                      {
                        "text": "箱　いれかえフック"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "j4",
                "qty": 1
              }
            ],
            "map": "oracles-j4"
          },
          {
            "id": "or3-04-09-key",
            "title": "ボス鍵と残りの宝箱を回収する",
            "detail": "E4 と地下 F1 で八面体をスイッチに載せる。最後は自分で床に立ち、フックで入れ替える。",
            "section": "or3-04-s4",
            "location": "時空の章 Lv4 どくろダンジョン",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_j04.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 30〜43",
                "numbered": true,
                "items": [
                  "E4 と地下 F1 で八面体をスイッチに載せる。最後は自分で床に立ち、フックで入れ替える。",
                  "地下 C3 で小鍵。1F A3 ではツボを使って床を押す。ボス鍵を取って地下へ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "37"
                      },
                      {
                        "text": "B1F C3"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "42"
                      },
                      {
                        "text": "1F A3"
                      },
                      {
                        "text": "箱　ボス鍵"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-j4"
          },
          {
            "id": "or3-04-10",
            "title": "パタラを倒す",
            "detail": "大きな目にフックを当て、動きが止まった間に剣で攻める。",
            "section": "or3-04-s4",
            "location": "どくろダンジョン B1F B2",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_j04.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "大きな目にフックを当て、動きが止まった間に剣で攻める",
                  "小さい目は倒しても補充される"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で4つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-j4"
            ],
            "trophy": "or3-04-10-goal",
            "map": "oracles-j4"
          }
        ],
        "sections": [
          {
            "id": "or3-04-s1",
            "title": "レンヌの町",
            "note": "ウィウィを救い袋を大きくする。",
            "map": "oracles-nc"
          },
          {
            "id": "or3-04-s2",
            "title": "ヌーン高原",
            "note": "迷子のリッキーと大工を捜す。",
            "map": "oracles-n"
          },
          {
            "id": "or3-04-s3",
            "title": "シメトリ村とトロイワ山地",
            "note": "双子の家を訪ねて山を登る。",
            "map": "oracles-p"
          },
          {
            "id": "or3-04-s4",
            "title": "Lv4　どくろダンジョン",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-j4"
          }
        ]
      },
      {
        "chapterId": "or3-05",
        "title": "05　剣の修理と王冠のダンジョン",
        "items": [
          {
            "id": "or3-05-01",
            "title": "ヒゲを渡し町長宅の宝箱を開ける",
            "detail": "今 G06 でヒゲをネタに交換。",
            "section": "or3-05-s1",
            "location": "レンヌの町と剣の修理 今 G06",
            "flag": "trade",
            "flags": [
              "trade"
            ],
            "source": "https://i-njoy.net/zd7_cj2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 G06 でヒゲをネタに交換",
                  "町長宅でフックを使い R27 を取る",
                  "買い物用に800ルピー確保"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今の収集 17　G06・スーベル"
              }
            ],
            "map": "oracles-nc"
          },
          {
            "id": "or3-05-02",
            "title": "柵の中へ移動して地下で買う（かけら7）",
            "detail": "昔 I07 でながれのしらべを使い、今の柵内から左の地下へ。",
            "section": "or3-05-s1",
            "location": "レンヌの町と剣の修理 昔 I07",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cj2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 I07 でながれのしらべを使い、今の柵内から左の地下へ",
                  "かけら500、小箱300",
                  "資金不足なら道中の宝箱やミニゲームで補って再訪"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "かけら500、小箱300の計800ルピーです。先にかけらを買い、小箱は資金ができてからでも構いません。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今の収集 3　I07・♥07・地下ショップ"
              }
            ],
            "map": "oracles-nc",
            "items": [
              {
                "id": "ages-hero-h07",
                "qty": 1
              }
            ]
          },
          {
            "id": "or3-05-03",
            "title": "絵本をオールに替え、剣を直す",
            "detail": "昔 G06 でネタを絵本に交換。",
            "section": "or3-05-s1",
            "location": "レンヌの町と剣の修理 昔 G06",
            "flag": "trade",
            "flags": [
              "trade"
            ],
            "source": "https://i-njoy.net/zd7_cj2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 G06 でネタを絵本に交換",
                  "メイプルに接触しオールに替える",
                  "昔 H11 でウクレレ、K06 で折れた剣、D03 で剣を修理"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔 22　D03・リペア"
              }
            ],
            "map": "oracles-p"
          },
          {
            "id": "or3-05-04",
            "title": "ゴロンの近くの壁を爆破する（かけら8）",
            "detail": "昔 I03 から今の山へ。",
            "section": "or3-05-s2",
            "location": "ゴロゴロ山 昔 I03",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cj2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 I03 から今の山へ",
                  "ボスブリンの騒ぎを話すゴロン付近の壁を爆破",
                  "山中の R39、要塞下の R05 も確認"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今の収集 4　I03・♥08・ゴロン付近"
              }
            ],
            "map": "oracles-nc",
            "items": [
              {
                "id": "ages-hero-h08",
                "qty": 1
              }
            ]
          },
          {
            "id": "or3-05-05",
            "title": "バクダン花で長老を助ける",
            "detail": "L02 で昔へ。",
            "section": "or3-05-s2",
            "location": "ゴロゴロ山 L02",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "L02 で昔へ",
                  "I01 でサッサを採り J01 で今へ",
                  "要塞を攻略しバクダン花を昔 I03 の救助隊へ",
                  "王かんのカギを入手"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 24　J01・ボスブリン要塞"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or3-05-06",
            "title": "要塞跡から王冠のダンジョンへ",
            "detail": "今 J01から要塞跡を通りL01に出る。",
            "section": "or3-05-s2",
            "location": "ゴロゴロ山 今 J01",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 J01から要塞跡を通りL01に出る",
                  "K01で王かんのカギを使う"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 25　K01・Lv5・王冠"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or3-05-07",
            "title": "ソマリアのつえを取る",
            "detail": "地下 A4 の鍵、1F B6 で像3体を撃って鍵。F6 の地図を取り D6 の階段から地下へ。",
            "section": "or3-05-s3",
            "location": "王冠のダンジョン",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_j05.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 01〜16",
                "numbered": true,
                "items": [
                  "地下 A4 の鍵、1F B6 で像3体を撃って鍵。F6 の地図を取り D6 の階段から地下へ。",
                  "反射板を利用して燭台4本を点火。地下 C6 の左の像を見本の通りに並べる。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "05"
                      },
                      {
                        "text": "B1F A4"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "08"
                      },
                      {
                        "text": "1F B6"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "12"
                      },
                      {
                        "text": "1F F6"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "16"
                      },
                      {
                        "text": "B1F C6"
                      },
                      {
                        "text": "箱　ソマリアの杖"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "j5",
                "qty": 1
              }
            ],
            "map": "oracles-j5"
          },
          {
            "id": "or3-05-07-key",
            "title": "ボス鍵と残りの宝箱を回収する",
            "detail": "ボス鍵と残りの宝箱を回収する",
            "section": "or3-05-s3",
            "location": "時空の章 Lv5 王冠のダンジョン",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_j05.html",
            "blocks": [
              {
                "type": "text",
                "html": "<b>仕掛けの図</b>　「階別・回収」タブで地図と番号を照合できます。"
              },
              {
                "type": "list",
                "heading": "地図 17〜40",
                "numbered": true,
                "items": [
                  "1F D6 の4枚の床に像3体と杖のブロック。地下 F3 では一方を杖で止め、2体を赤い床へ。",
                  "地下 B5 は八面体と入れ替えて鍵。中ボス後、1F G3 で杖を使い橋を架ける。",
                  "地下 C1 の50ルピーを取り、B2 はフクロウ石の周囲に像を集める。ボス鍵を持って1F F6 から東へ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "17"
                      },
                      {
                        "text": "1F D6"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "21"
                      },
                      {
                        "text": "B1F F3"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "27"
                      },
                      {
                        "text": "B1F B5"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "31"
                      },
                      {
                        "text": "1F G3"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "38"
                      },
                      {
                        "text": "B1F C1"
                      },
                      {
                        "text": "箱　50ルピー"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "39"
                      },
                      {
                        "text": "B1F B2"
                      },
                      {
                        "text": "箱　ボス鍵"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-pj5"
          },
          {
            "id": "or3-05-08",
            "title": "バロムを倒す",
            "detail": "つえのブロックを雲の通り道に置き、壁沿いを進む雲を合流させる。",
            "section": "or3-05-s3",
            "location": "王冠のダンジョン 1F G6",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_j05.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "つえのブロックを雲の通り道に置き、壁沿いを進む雲を合流させる",
                  "ひとつに戻ったところを斬る"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で5つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-j5"
            ],
            "trophy": "or3-05-08-goal",
            "map": "oracles-j5"
          }
        ],
        "sections": [
          {
            "id": "or3-05-s1",
            "title": "レンヌの町と剣の修理",
            "note": "ヒゲを渡し町長宅の宝箱を開ける。",
            "map": "oracles-nc"
          },
          {
            "id": "or3-05-s2",
            "title": "ゴロゴロ山",
            "note": "ゴロンの近くの壁を爆破する。",
            "map": "oracles-nc"
          },
          {
            "id": "or3-05-s3",
            "title": "Lv5　王冠のダンジョン",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-j5"
          }
        ]
      },
      {
        "chapterId": "or3-06",
        "title": "06　ゴロンの試練と人魚の洞窟",
        "items": [
          {
            "id": "or3-06-01",
            "title": "ダンスでキョーダイのあかしを取る",
            "detail": "今 N04 のダンスで証を取り、M04 で昔へ。",
            "section": "or3-06-s1",
            "location": "ゴロゴロ山の遊び場 今 N04",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 N04 のダンスで証を取り、M04 で昔へ",
                  "見張りを通過し N03 の木を登録",
                  "M03 でツタのタネを壁下へ"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 26　N04・ゴロンダンス"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or3-06-02",
            "title": "今の射的と昔のマト当てを回る",
            "detail": "今 N02 の射的でカルビいわとブーメランを確保。",
            "section": "or3-06-s1",
            "location": "ゴロゴロ山の遊び場 今 N02",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 N02 の射的でカルビいわとブーメランを確保",
                  "昔 N02 のマト当てでヨーガンドリンク",
                  "山の宝掘りで R30 も確認"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 27　N02・トロッコ射的"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or3-06-03",
            "title": "見張りにカルビいわを渡し、古い鍵を取る",
            "detail": "今 N04 見張りにカルビいわを渡し、昔の見張りにつぼを渡す。",
            "section": "or3-06-s1",
            "location": "ゴロゴロ山の遊び場 今 N04",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今 N04 見張りにカルビいわを渡し、昔の見張りにつぼを渡す",
                  "今の爆弾ゲームにタフゴロン2001を持ち込み、古い鍵を獲得"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 26　N04・ゴロンダンス"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or3-06-04",
            "title": "山頂で時を渡り紹介状をもらう（かけら9）",
            "detail": "昔 N03 にワープし L03 から山頂へ。",
            "section": "or3-06-s2",
            "location": "山頂とゴロゴロ滝 昔 N03",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cj2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 N03 にワープし L03 から山頂へ",
                  "N01 で今に移動し回収",
                  "昔へ戻り崖下 M02 で紹介状を入手"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今の収集 5　N01・♥09・山頂"
              }
            ],
            "map": "oracles-nc",
            "items": [
              {
                "id": "ages-hero-h09",
                "qty": 1
              }
            ]
          },
          {
            "id": "or3-06-05",
            "title": "もう一つの鍵を手に入れる",
            "detail": "昔 N04で紹介状を渡してダンスに勝つ。",
            "section": "or3-06-s2",
            "location": "山頂とゴロゴロ滝 昔 N04",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj2.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 N04で紹介状を渡してダンスに勝つ",
                  "M04で今と昔の鍵を使い分ける"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔 26　M04・Lv6・人魚の洞窟"
              }
            ],
            "map": "oracles-p"
          },
          {
            "id": "or3-06-06",
            "title": "にんぎょスーツを取る",
            "detail": "昔の D7 の種、D6 の地図。F6 で燭台4本を点火。D4 の鍵を取り、B4 のブロックと北壁を爆破。",
            "section": "or3-06-s3",
            "location": "人魚の洞窟",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_j06.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 01〜30",
                "numbered": true,
                "items": [
                  "昔の D7 の種、D6 の地図。F6 で燭台4本を点火。D4 の鍵を取り、B4 のブロックと北壁を爆破。",
                  "今の B5 で地図を取り D4 で鍵。B4・B5 を爆破し B6 と A2 の鍵を取る。C1 の中ボス後、D1 へ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "02"
                      },
                      {
                        "text": "昔1F D7"
                      },
                      {
                        "text": "箱　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "05"
                      },
                      {
                        "text": "昔1F D6"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "09"
                      },
                      {
                        "text": "昔1F B6"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "11"
                      },
                      {
                        "text": "昔1F D4"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "17"
                      },
                      {
                        "text": "今1F B5"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "19"
                      },
                      {
                        "text": "今1F D4"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "23"
                      },
                      {
                        "text": "今1F B6"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "26"
                      },
                      {
                        "text": "今1F A2"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "30"
                      },
                      {
                        "text": "今1F D1"
                      },
                      {
                        "text": "箱　にんぎょスーツ"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "j6",
                "qty": 1
              }
            ],
            "map": "oracles-j6"
          },
          {
            "id": "or3-06-06-key",
            "title": "今でボス鍵を取り、昔の地下へ",
            "detail": "十字キーを連打して泳ぐ。今の F6 でコンパス、G5 で10ルピー、G4 の取っ手でボス鍵。",
            "section": "or3-06-s3",
            "location": "時空の章 Lv6 人魚の洞窟",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_j06.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 31〜52",
                "numbered": true,
                "items": [
                  "十字キーを連打して泳ぐ。今の F6 でコンパス、G5 で10ルピー、G4 の取っ手でボス鍵。",
                  "昔に戻って地下 G4 の鍵。入口側 B3 から地下 B2 を経て D1 へ。八面体6個を異色の床へ集める。",
                  "小鍵を取って1F A3 へ。クリスタルを撃って橋を渡る。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "36"
                      },
                      {
                        "text": "今1F F6"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "38"
                      },
                      {
                        "text": "今1F G5"
                      },
                      {
                        "text": "箱　10ルピー"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "39"
                      },
                      {
                        "text": "今1F G4"
                      },
                      {
                        "text": "箱　ボス鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "44"
                      },
                      {
                        "text": "昔B1F G4"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "48"
                      },
                      {
                        "text": "昔B1F B2"
                      },
                      {
                        "text": "箱　30ルピー"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "50"
                      },
                      {
                        "text": "昔B1F D1"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-j6"
          },
          {
            "id": "or3-06-07",
            "title": "オクタゴンを倒す",
            "detail": "水上では壁に反射させた木の実で殻の裏を狙う。",
            "section": "or3-06-s3",
            "location": "人魚の洞窟 昔 1F A2",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_j06.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "水上では壁に反射させた木の実で殻の裏を狙う",
                  "正面を向いたら斬る",
                  "潜ったら追い、胴を攻撃する"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で6つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-j6"
            ],
            "trophy": "or3-06-07-goal",
            "map": "oracles-j6"
          },
          {
            "id": "or3-06-08",
            "title": "水中洞窟で指輪を探す",
            "detail": "人魚の洞窟付近の水中に潜りR19を回収する。",
            "section": "or3-06-s4",
            "location": "ゴロゴロ滝",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_cj2.html",
            "blocks": [
              {
                "type": "text",
                "html": "人魚の洞窟付近の水中に潜りR19を回収する。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 28　M04・Lv6・人魚の洞窟"
              }
            ],
            "map": "oracles-n"
          }
        ],
        "sections": [
          {
            "id": "or3-06-s1",
            "title": "ゴロゴロ山の遊び場",
            "note": "ダンスでキョーダイのあかしを取る。",
            "map": "oracles-n"
          },
          {
            "id": "or3-06-s2",
            "title": "山頂とゴロゴロ滝",
            "note": "山頂で時を渡り紹介状をもらう。",
            "map": "oracles-nc"
          },
          {
            "id": "or3-06-s3",
            "title": "Lv6　人魚の洞窟",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-j6"
          },
          {
            "id": "or3-06-s4",
            "title": "ゴロゴロ滝",
            "note": "洞窟を出たら水中を確認。",
            "map": "oracles-n"
          }
        ]
      },
      {
        "chapterId": "or3-07",
        "title": "07　ネール救出とジャブジャブ様のお腹",
        "items": [
          {
            "id": "or3-07-01",
            "title": "中庭を抜けてネールを助ける",
            "detail": "昔 G05 から宮殿へ。",
            "section": "or3-07-s1",
            "location": "アンビ宮殿 昔 G05",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj3.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 G05 から宮殿へ",
                  "庭の四隅を踏み H03 の通路へ",
                  "宮殿北東の R29 を確認し G01 でハテナの実とフックを使ってネールを救出",
                  "ときのしらべを習得"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "ハテナの実を撃ち、ベランが離れた瞬間にフックで引き出して斬ります。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔の収集 17　H03・隠し通路"
              }
            ],
            "map": "oracles-pc"
          },
          {
            "id": "or3-07-02",
            "title": "島の海底を抜け、盾を強化する（かけら10）",
            "detail": "今 M10 から潜り K12 の島内部へ。",
            "section": "or3-07-s2",
            "location": "ミカヅキ島 今 M10",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cj3.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今の M10、島北東の海底入口から南端へ。西へ曲がり、次の分岐で南へ。",
                  "さらに西の端まで泳ぎ、渦を避けながら北へ直進。K12 の洞窟でかけら。",
                  "昔 J14 の洞窟で盾を強化",
                  "昔の島でフックを使って R03、K13 の土に植樹"
                ]
              }
            ],
            "map": "oracles-isle",
            "items": [
              {
                "id": "ages-hero-h10",
                "qty": 1
              }
            ]
          },
          {
            "id": "or3-07-03-sea",
            "title": "海底の東回りでゾーラの里へ",
            "detail": "まほうのクスリを所持しているか確認。なければ今 N06 で300ルピー。にんぎょスーツで泳ぐ時は十字キーを連打する。",
            "section": "or3-07-s3",
            "location": "ゾーラ海 F13 → D12 → E12 → C13",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://www.thonky.com/zelda-oracle-of-ages/ambi-palace",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "まほうのクスリを所持しているか確認。なければ今 N06 で300ルピー。にんぎょスーツで泳ぐ時は十字キーを連打する。",
                  "今 F13 の漁師の家の前で「ときのしらべ」。昔の海を西へ進んで北に上陸、D12 で今へ戻る。",
                  "潜って東へ。フックで障害を越えたらさらに東へ泳ぎ、浮上して E12 の陸で昔へ。",
                  "西へ泳ぎ、南の岸 C13 から今へ。潜って南の通路でフックを使い、西の里へ。王宮南で浮上し、木を調べてワープ先を登録。"
                ]
              },
              {
                "type": "text",
                "html": "初回に拾う指輪は南東の R63、海底洞窟でフックを使う R33、里の北東から浮上して妖精の森南の箱にある R31。里の西の箱は浮上し、陸を越えた反対側から潜る。"
              }
            ],
            "map": "oracles-sea"
          },
          {
            "id": "or3-07-03",
            "title": "昔の王を救い、今の王宮の宝箱を開ける",
            "detail": "地上で昔に移り、海底 B11 の王にまほうのクスリを渡す。",
            "section": "or3-07-s3",
            "location": "ゾーラの里 B11 → メガネ島 F11",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj3.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "地上で昔に移り、海底 B11 の王にまほうのクスリを渡す。",
                  "今へ戻り、王宮下段の200ルピーを回収。王に話して依頼を受け、図書館の鍵を入手。",
                  "海底を東の端まで進み浮上する。階段を上がり東の F11 へ。昔に移って入口を開ける。"
                ]
              }
            ],
            "map": "oracles-sea"
          },
          {
            "id": "or3-07-04",
            "title": "女王に会い、本を読みながら透明な床を渡る",
            "detail": "昔 F11 から西へ。フックで渡って D11 の洞窟で姿を変えられた女王と話す。",
            "section": "or3-07-s3",
            "location": "ゾーラの里とメガネ島 F11",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj3.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 F11 から西へ。フックで渡って D11 の洞窟で姿を変えられた女王と話す。",
                  "今 F11 の奥でふういんの本を受け取る。昔 F11 に戻り、台座に置いて読む。",
                  "下表は1歩を1マスとして数える。途中の本を読み飛ばすと、次の床は出ない。ソマリアの杖で足元を確認。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "読む本"
                      },
                      {
                        "text": "次の足場"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "1　台座"
                      },
                      {
                        "text": "→4 ↑2 →2"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "2　右"
                      },
                      {
                        "text": "↑2 ←1 ↑2 →1 ↑1"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "3　上"
                      },
                      {
                        "text": "←2 ↑1 ←3"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "4　左"
                      },
                      {
                        "text": "↓1 ←3 ↑1 ←3"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "5　左"
                      },
                      {
                        "text": "↓1 →1 ↓2 ←2 ↓3"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "6　下"
                      },
                      {
                        "text": "→1 ↓1 →2 ↑1 →1 ↑1 →2"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "text",
                "html": "最後に老人からようせいのこなを受け取り、昔 D11 の女王に使う。"
              }
            ],
            "map": "oracles-book"
          },
          {
            "id": "or3-07-05",
            "title": "今の王の許可を得てジャブジャブ様の中へ",
            "detail": "今の B11 で王の許可を取る。王宮を出て海底を西へ進み、番人のいる部屋から北へ。",
            "section": "or3-07-s3",
            "location": "ゾーラの里とメガネ島 今 B11",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj3.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "今の B11 で王の許可を取る。王宮を出て海底を西へ進み、番人のいる部屋から北へ。",
                  "A10 でジャブジャブ様の口に入る。"
                ]
              }
            ],
            "map": "oracles-sea"
          },
          {
            "id": "or3-07-06",
            "title": "ロングいれかえフックを取る",
            "detail": "北の D3 で全滅してコンパス。入口から西へ。C4 は上の左の像の前から下の左へ、中央下から上の左へフックで移す。",
            "section": "or3-07-s4",
            "location": "ジャブジャブ様のお腹",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_j07.html",
            "blocks": [
              {
                "type": "text",
                "html": "<b>仕掛けの図</b>　「階別・回収」タブで地図と番号を照合できます。"
              },
              {
                "type": "list",
                "heading": "地図 01〜26",
                "numbered": true,
                "items": [
                  "北の D3 で全滅してコンパス。入口から西へ。C4 は上の左の像の前から下の左へ、中央下から上の左へフックで移す。",
                  "C3 の黄色い床で浮上。2F B4 の地図から北へ3部屋。B1 を東に抜け、C1 の階段で3F。C4 経由で C2 の赤を踏む。",
                  "2F C2 の穴から1F C1 に落ち、ツボと交換して R45。D2 で杖を使い、2F E3 → E2 → E1 → D1 の階段へ。",
                  "3F C2 の青を踏み、2F F3 の鍵。1F D1 の種を取って階段から中ボスへ。E1 で長いフック。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "02"
                      },
                      {
                        "text": "1F D3"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "03"
                      },
                      {
                        "text": "1F C4"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "06"
                      },
                      {
                        "text": "2F B4"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "13"
                      },
                      {
                        "text": "1F C1"
                      },
                      {
                        "text": "箱　ゆびわ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "14"
                      },
                      {
                        "text": "1F C2"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "23"
                      },
                      {
                        "text": "2F F3"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "25"
                      },
                      {
                        "text": "1F D1"
                      },
                      {
                        "text": "箱　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "26"
                      },
                      {
                        "text": "1F E1"
                      },
                      {
                        "text": "箱　ロングいれかえフック"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "j7",
                "qty": 1
              }
            ],
            "map": "oracles-pj7"
          },
          {
            "id": "or3-07-06-key",
            "title": "水位を赤・青・青の順で変え、ボス鍵を取る",
            "detail": "1F B1 の小鍵を拾う。3F C2 の赤で排水。1F C3 では長いフックで八面体を載せ、残りは杖で押す。",
            "section": "or3-07-s4",
            "location": "時空の章 Lv7 ジャブジャブ様のお腹",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_j07.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 27〜52",
                "numbered": true,
                "items": [
                  "1F B1 の小鍵を拾う。3F C2 の赤で排水。1F C3 では長いフックで八面体を載せ、残りは杖で押す。",
                  "3F C2 で青。D2 の大穴を越えて D1 → C1 → C2 でもう一度青。D3 から南に進み D4 で長いフックを使う。",
                  "2F A3 の鍵と3F C1 の種を取り E1 のボス鍵へ。セーブして再開。入口からワープ、1F D1 で浮上して2F のボスへ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "28"
                      },
                      {
                        "text": "1F B1"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "34"
                      },
                      {
                        "text": "1F C3"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "41"
                      },
                      {
                        "text": "3F D4"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "43"
                      },
                      {
                        "text": "2F A3"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "46"
                      },
                      {
                        "text": "3F C1"
                      },
                      {
                        "text": "箱　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "48"
                      },
                      {
                        "text": "3F E1"
                      },
                      {
                        "text": "箱　ボス鍵"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-j7"
          },
          {
            "id": "or3-07-07",
            "title": "プラズマリンを倒す",
            "detail": "弾を撃った直後にフックで入れ替わる。",
            "section": "or3-07-s4",
            "location": "ジャブジャブ様のお腹 2F D3",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_j07.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "弾を撃った直後にフックで入れ替わる",
                  "自分のいた位置に本体を移し、飛んでくる弾に当てる"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で7つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-j7"
            ],
            "trophy": "or3-07-07-goal",
            "map": "oracles-j7"
          }
        ],
        "sections": [
          {
            "id": "or3-07-s1",
            "title": "アンビ宮殿",
            "note": "中庭を抜けてネールを助ける。",
            "map": "oracles-pc"
          },
          {
            "id": "or3-07-s2",
            "title": "ミカヅキ島",
            "note": "島の海底を抜け、盾を強化する。",
            "map": "oracles-isle"
          },
          {
            "id": "or3-07-s3",
            "title": "ゾーラの里とメガネ島",
            "note": "薬を持って昔の王を救う。",
            "map": "oracles-sea"
          },
          {
            "id": "or3-07-s4",
            "title": "Lv7　ジャブジャブ様のお腹",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-pj7"
          }
        ]
      },
      {
        "chapterId": "or3-08",
        "title": "08　あらしの海といにしえの墓",
        "items": [
          {
            "id": "or3-08-01",
            "title": "昔の海で船長に会う",
            "detail": "昔 G14 から海へ。",
            "section": "or3-08-s1",
            "location": "あらしの海 昔 G14",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj3.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 G14 から海へ",
                  "海賊船長にうろこを渡してめだまを得る"
                ]
              },
              {
                "type": "text",
                "html": "うろこは Lv7 を出て南に進むともらえる。あらしの海の入口はおもいでの昔 G14。水中のゾーラに話して入る。"
              }
            ],
            "map": "oracles-isle"
          },
          {
            "id": "or3-08-02",
            "title": "石像にめだまを入れて墓へ",
            "detail": "昔 K12の像にはめたらM09でアモス像を一列にする。",
            "section": "or3-08-s2",
            "location": "かえらずの海 昔 K12",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj3.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 K12の像にはめたらM09でアモス像を一列にする",
                  "M06に進む"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔 30　K12・トカゲのめだま"
              }
            ],
            "map": "oracles-p"
          },
          {
            "id": "or3-08-03",
            "title": "パワフルグローブを取る",
            "detail": "1F D1 の左上の像の裏を爆破。C1 の鍵で地下へ。地下2階 B3 で地図を取り、地下1階 B1 に戻る。",
            "section": "or3-08-s3",
            "location": "いにしえの墓",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_j08.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 01〜24",
                "numbered": true,
                "items": [
                  "1F D1 の左上の像の裏を爆破。C1 の鍵で地下へ。地下2階 B3 で地図を取り、地下1階 B1 に戻る。",
                  "地下1階 C4 でコンパス。B3 で爆破し B4 と C1 で鍵。E4 の床の色を全部変える。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "03"
                      },
                      {
                        "text": "1F C1"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "08"
                      },
                      {
                        "text": "B2F B3"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "10"
                      },
                      {
                        "text": "B1F B1"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "14"
                      },
                      {
                        "text": "B1F C4"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "16"
                      },
                      {
                        "text": "B1F B4"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "19"
                      },
                      {
                        "text": "B1F C1"
                      },
                      {
                        "text": "取　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "24"
                      },
                      {
                        "text": "B1F E4"
                      },
                      {
                        "text": "箱　パワフルグローブ"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "j8",
                "qty": 1
              }
            ],
            "map": "oracles-j8"
          },
          {
            "id": "or3-08-03-key",
            "title": "石板4枚をはめてボスの部屋へ",
            "detail": "地下1階の像を持ち上げ、B1 の階段から地下2階 D2 の中ボスへ。石板は C4 の台座に戻す。",
            "section": "or3-08-s3",
            "location": "時空の章 Lv8 いにしえの墓",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_j08.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 25〜61",
                "numbered": true,
                "items": [
                  "地下1階の像を持ち上げ、B1 の階段から地下2階 D2 の中ボスへ。石板は C4 の台座に戻す。",
                  "北西は A1 の鍵の後、南西は A6 の取っ手を引き溶岩が止まった間に B6 へ。B4 の高台から上がって種も回収。",
                  "C5 の像の下から地下3階 C2 のボス鍵。地下2階 D5 で信号を青にし、E5 の種を拾う。",
                  "南東は F6 の鉄球兵を倒して北へ。最後は北東 F1。4枚そろえ、C4 の台座から地下3階へ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "33"
                      },
                      {
                        "text": "B2F A1"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "34"
                      },
                      {
                        "text": "B2F B1"
                      },
                      {
                        "text": "箱　せきばん"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "39"
                      },
                      {
                        "text": "B2F B6"
                      },
                      {
                        "text": "箱　せきばん"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "41"
                      },
                      {
                        "text": "B1F B3"
                      },
                      {
                        "text": "箱　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "44"
                      },
                      {
                        "text": "B3F C2"
                      },
                      {
                        "text": "箱　ボス鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "47"
                      },
                      {
                        "text": "B2F E5"
                      },
                      {
                        "text": "箱　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "50"
                      },
                      {
                        "text": "B2F F5"
                      },
                      {
                        "text": "箱　せきばん"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "57"
                      },
                      {
                        "text": "B2F F1"
                      },
                      {
                        "text": "箱　せきばん"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "text",
                "html": "北西は小鍵を取ったら東側の B1。四つの像の中央の箱が目印。南東は氷の床の北、トロッコのある F5。"
              }
            ],
            "map": "oracles-j8"
          },
          {
            "id": "or3-08-04",
            "title": "ゴーリガンを倒す",
            "detail": "拳は剣で反射。",
            "section": "or3-08-s3",
            "location": "いにしえの墓 B3F D1",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_j08.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "拳は剣で反射",
                  "平手の間に爆弾を投げる",
                  "次は背後の壁で木の実を反射",
                  "最後は撃たれなかった鉄球を引いて放す"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で8つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-j8"
            ],
            "trophy": "or3-08-04-goal",
            "map": "oracles-j8"
          },
          {
            "id": "or3-08-05",
            "title": "青い石像を持ち上げる",
            "detail": "昔 N07 の青い像の下で R09。",
            "section": "or3-08-s4",
            "location": "青い石像 昔 N07",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj3.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "昔 N07 の青い像の下で R09",
                  "ゾーラの里北の青い像の先で R28 も確認"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔の収集 19　N07・青い像・R09"
              }
            ],
            "map": "oracles-pc"
          }
        ],
        "sections": [
          {
            "id": "or3-08-s1",
            "title": "あらしの海",
            "note": "昔の海で船長に会う。",
            "map": "oracles-isle"
          },
          {
            "id": "or3-08-s2",
            "title": "かえらずの海",
            "note": "石像にめだまを入れて墓へ。",
            "map": "oracles-p"
          },
          {
            "id": "or3-08-s3",
            "title": "Lv8　いにしえの墓",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-j8"
          },
          {
            "id": "or3-08-s4",
            "title": "青い石像",
            "note": "青い石像を持ち上げる。",
            "map": "oracles-pc"
          }
        ]
      },
      {
        "chapterId": "or3-09",
        "title": "09　暗黒の塔",
        "items": [
          {
            "id": "or3-09-01",
            "title": "メイプルのかけらを拾う（かけら11）",
            "detail": "メイプルのかけらを確保。",
            "section": "or3-09-s1",
            "location": "かけらの照合",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cj3.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "メイプルのかけらを確保",
                  "未取得なら R16 を使って遭遇を繰り返す"
                ]
              }
            ],
            "map": "oracles-nc",
            "items": [
              {
                "id": "ages-hero-h11",
                "qty": 1
              }
            ]
          },
          {
            "id": "or3-09-02",
            "title": "ガチャの実とミニゲームを確認する（かけら12）",
            "detail": "ガチャのかけらを確認。",
            "section": "or3-09-s1",
            "location": "かけらの照合",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cj3.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "ガチャのかけらを確認",
                  "固定10個と合わせ12個",
                  "射的の指輪候補 R25・32、ゴロンダンスの R26 を確認",
                  "未鑑定を整理する"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔の収集 12　K13・高ランクの土"
              }
            ],
            "map": "oracles-pc",
            "items": [
              {
                "id": "ages-hero-h12",
                "qty": 1
              }
            ]
          },
          {
            "id": "or3-09-03",
            "title": "マカの実を持って暗黒の塔へ",
            "detail": "今 I04でマカの実を受け取り、昔 G08から塔に入る。",
            "section": "or3-09-s2",
            "location": "暗黒の塔 今 I04",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj3.html",
            "blocks": [
              {
                "type": "text",
                "html": "今 I04でマカの実を受け取り、昔 G08から塔に入る。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔 1　G08・暗黒の塔"
              }
            ],
            "map": "oracles-p"
          },
          {
            "id": "or3-09-04",
            "title": "ベランを倒す",
            "detail": "ハテナの実を撃ち、フックで離して剣で攻撃。",
            "section": "or3-09-s2",
            "location": "暗黒の塔",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_j09.html",
            "blocks": [
              {
                "type": "list",
                "heading": "形態ごとの戦い方",
                "numbered": true,
                "items": [
                  "ハテナの実を撃ち、フックで離して剣で攻撃",
                  "妖精の姿は本体を斬る",
                  "カメは着地後の顔、クモは爆弾で止めてから斬り、ハチは隅で迎え撃つ"
                ]
              }
            ],
            "enemies": [
              "j9"
            ],
            "trophy": "or3-09-04-goal",
            "map": "oracles-j9"
          },
          {
            "id": "or3-09-05",
            "title": "ホロドラムへの合言葉を控える",
            "detail": "ホロドラムへの合言葉と最新の指輪の合言葉を控える。",
            "section": "or3-09-s3",
            "location": "エンディング",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cj3.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "ホロドラムへの合言葉と最新の指輪の合言葉を控える",
                  "③は残し、大地の空き枠へ"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 2　I06・鑑定屋"
              }
            ],
            "map": "oracles-n"
          }
        ],
        "sections": [
          {
            "id": "or3-09-s1",
            "title": "かけらの照合",
            "note": "メイプルのかけらを拾う。",
            "map": "oracles-nc"
          },
          {
            "id": "or3-09-s2",
            "title": "暗黒の塔",
            "note": "マカの実を持って暗黒の塔へ。",
            "map": "oracles-p"
          },
          {
            "id": "or3-09-s3",
            "title": "エンディング",
            "note": "ホロドラムへの合言葉を控える。",
            "map": "oracles-n"
          }
        ]
      }
    ],
    "seasons-linked": [
      {
        "chapterId": "or4-01",
        "title": "01　ホロン村とねっこのダンジョン",
        "items": [
          {
            "id": "or4-01-01",
            "title": "ホロドラムで剣と指輪を確認する",
            "detail": "③の「ホロドラムへの合言葉」で開始。",
            "section": "or4-01-s1",
            "location": "ホロン村",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd4.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "③の「ホロドラムへの合言葉」で開始",
                  "剣は所持済み",
                  "指輪を転送する"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 3　I15・指輪鑑定屋"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-01-02",
            "title": "マカの木を起こす",
            "detail": "J14 の門を斬ってマカの木を起こし、ねっこのカギを受領。",
            "section": "or4-01-s1",
            "location": "ホロン村 J14",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd4.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "J14 の門を斬ってマカの木を起こし、ねっこのカギを受領",
                  "I15 で小箱と R01、G15 で木の盾を確保",
                  "村でペック夫妻の子に名前を付ける"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 2　J14・マカの木の門"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-01-03",
            "title": "噴水の少女から器の話を聞く",
            "detail": "ハートの器を受け取る。",
            "section": "or4-01-s1",
            "location": "ホロン村 H15",
            "flag": "secret",
            "flags": [
              "secret",
              "request"
            ],
            "source": "https://i-njoy.net/zd7_06.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "噴水 H15 の少女 → ③今 A08 のヤンチャ妖精",
                  "器を受け取り、返事を④のフロルへ"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　連動・山道 2　H15・噴水の少女"
              }
            ],
            "map": "oracles-hq",
            "quest": "or4-01-03-q"
          },
          {
            "id": "or4-01-04",
            "title": "大地のアドバンスゆびわを買う",
            "detail": "GBA判定時は F13 の店で R52 を100ルピーで購入。",
            "section": "or4-01-s1",
            "location": "ホロン村 F13",
            "flag": "optional",
            "flags": [
              "optional"
            ],
            "source": "https://i-njoy.net/zd7_cd4.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "GBA判定時は F13 の店で R52 を100ルピーで購入",
                  "所持済みなら省略"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　連動・山道 1　F13・ショップアドバンス"
              }
            ],
            "map": "oracles-hq"
          },
          {
            "id": "or4-01-05",
            "title": "ねっこのカギを使う",
            "detail": "G10の入口でねっこのカギを使う。",
            "section": "or4-01-s2",
            "location": "ねっこの入口 G10",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd4.html",
            "blocks": [
              {
                "type": "text",
                "html": "G10の入口でねっこのカギを使う。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 5　G10・Lv1・ねっこ"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-01-06",
            "title": "木の実ぶくろを取る",
            "detail": "D6 から北へ。右上のブロックを下から押す。東 E5 の小鍵で D5 の西扉を開け、C5 で地図を取る。",
            "section": "or4-01-s3",
            "location": "ねっこのダンジョン",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_d01.html",
            "blocks": [
              {
                "type": "text",
                "html": "<b>仕掛けの図</b>　「階別・回収」タブで地図と番号を照合できます。"
              },
              {
                "type": "list",
                "heading": "地図 01〜16",
                "numbered": true,
                "items": [
                  "D6 から北へ。右上のブロックを下から押す。東 E5 の小鍵で D5 の西扉を開け、C5 で地図を取る。",
                  "C4 のトロッコで B3 へ。高台から C3 でレバーを切り替え、B3 に戻る。敵を全滅させて中央を押し、A3 の種。",
                  "東の E3 で床スイッチ。D3 の爆弾で北壁を開き、中ボスの西 C1 で左端のブロックを上へ。階段の先で袋。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "03"
                      },
                      {
                        "text": "1F E5"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "05"
                      },
                      {
                        "text": "1F C5"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "08"
                      },
                      {
                        "text": "1F C3"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "10"
                      },
                      {
                        "text": "1F A3"
                      },
                      {
                        "text": "箱　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "12"
                      },
                      {
                        "text": "1F E3"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "13"
                      },
                      {
                        "text": "1F D3"
                      },
                      {
                        "text": "箱　爆弾10個"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "16"
                      },
                      {
                        "text": "1F C1"
                      },
                      {
                        "text": "取　木の実ぶくろ"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "d1",
                "qty": 1
              }
            ],
            "map": "oracles-pd1"
          },
          {
            "id": "or4-01-06-key",
            "title": "ボス鍵と残りの宝箱を回収する",
            "detail": "D1 のワープで C4 に戻る。燭台2本を点けて西へ。B4 で全滅させボス鍵を取る。",
            "section": "or4-01-s3",
            "location": "大地の章 Lv1 ねっこのダンジョン",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_d01.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 17〜22",
                "numbered": true,
                "items": [
                  "D1 のワープで C4 に戻る。燭台2本を点けて西へ。B4 で全滅させボス鍵を取る。",
                  "E5 へ戻り燭台を2本点火。北の E4 で R41、F4 を通って北のボスへ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "19"
                      },
                      {
                        "text": "1F B4"
                      },
                      {
                        "text": "箱　ボス鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "21"
                      },
                      {
                        "text": "1F E4"
                      },
                      {
                        "text": "箱　ゆびわ"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-d1"
          },
          {
            "id": "or4-01-07",
            "title": "アクオメンタスを倒す",
            "detail": "突進を横にかわし、振り向く前に角を斬る。",
            "section": "or4-01-s3",
            "location": "ねっこのダンジョン F3",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_d01.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "突進を横にかわし、振り向く前に角を斬る",
                  "角が光ったら火の玉の間に入る"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で1つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-d1"
            ],
            "trophy": "or4-01-07-goal",
            "map": "oracles-d1"
          },
          {
            "id": "or4-01-08",
            "title": "村の木を燃やし、図鑑をもらう（かけら1）",
            "detail": "ホロン村 I14 の木を燃やす。",
            "section": "or4-01-s4",
            "location": "村と牧場 I14",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd4.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "ホロン村 I14 の木を燃やす",
                  "J16 で燭台に点火し教授から図鑑をもらう"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地の収集 1　I14・♥01・木を燃やす"
              }
            ],
            "map": "oracles-hc",
            "items": [
              {
                "id": "seasons-linked-h01",
                "qty": 1
              }
            ]
          },
          {
            "id": "or4-01-09",
            "title": "たまごを人形に替える",
            "detail": "I09 マロンに図鑑を渡し、たまごを持ってメイプルに接触。",
            "section": "or4-01-s4",
            "location": "村と牧場 I09",
            "flag": "trade",
            "flags": [
              "trade"
            ],
            "source": "https://i-njoy.net/zd7_cd4.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "I09 マロンに図鑑を渡し、たまごを持ってメイプルに接触",
                  "人形を受け取るまで、移動中も敵を倒す"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "たまごを渡す接触は交換イベントです。かけらが出るまでここで待つ必要はありません。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地の収集 22　I09・ロンロンたまご"
              }
            ],
            "map": "oracles-hc"
          }
        ],
        "sections": [
          {
            "id": "or4-01-s1",
            "title": "ホロン村",
            "note": "勇者の洞窟で剣を取る。",
            "map": "oracles-h"
          },
          {
            "id": "or4-01-s2",
            "title": "ねっこの入口",
            "note": "ねっこのカギを使う。",
            "map": "oracles-h"
          },
          {
            "id": "or4-01-s3",
            "title": "Lv1　ねっこのダンジョン",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-pd1"
          },
          {
            "id": "or4-01-s4",
            "title": "村と牧場",
            "note": "村の木を燃やし、図鑑をもらう。",
            "map": "oracles-hc"
          }
        ]
      },
      {
        "chapterId": "or4-02",
        "title": "02　冬の力と蛇のなきがら",
        "items": [
          {
            "id": "or4-02-01",
            "title": "ウララを追い、冬の力を得る",
            "detail": "L13 からウララを尾行し K10 でウーラへ。",
            "section": "or4-02-s1",
            "location": "ウーラ世界と冬の森 L13",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd4.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "L13 からウララを尾行し K10 でウーラへ",
                  "E03 のダンスでブーメランを取ったら一旦終了",
                  "J01 の神殿でロッドと冬の力を得る"
                ]
              },
              {
                "type": "text",
                "html": "切り株の上でロッドを振る。力を得た季節だけが選べる。氷は止まらずに渡り、深い雪はスコップで掘る。"
              }
            ],
            "map": "oracles-climate"
          },
          {
            "id": "or4-02-02",
            "title": "煙突からホーリーの家に入る",
            "detail": "L10 で池を凍らせ、O08 でも冬にする。",
            "section": "or4-02-s1",
            "location": "ウーラ世界と冬の森 L10",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd4.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "L10 で池を凍らせ、O08 でも冬にする",
                  "雪から煙突へ入り P08 でスコップ"
                ]
              }
            ],
            "map": "oracles-s1"
          },
          {
            "id": "or4-02-03",
            "title": "蛇のなきがらへ入る",
            "detail": "冬のO11を抜けてN09へ向かう。",
            "section": "or4-02-s1",
            "location": "ウーラ世界と冬の森 O11",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd4.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "O11 の切り株で冬にし、細くなった木の横を通る。フシギの実を補給。",
                  "冬のO11を抜けてN09へ向かう",
                  "爆弾とブーメランを用意する"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 8　N09・Lv2・蛇のなきがら"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-02-04",
            "title": "パワーブレスレットを取る",
            "detail": "入口から西へ。B7 の小鍵で入口の先へ。D7 は全滅後にブロックを動かす。",
            "section": "or4-02-s2",
            "location": "蛇のなきがら",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_d02.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 01〜09",
                "numbered": true,
                "items": [
                  "入口から西へ。B7 の小鍵で入口の先へ。D7 は全滅後にブロックを動かす。",
                  "C5 から西の B5 に爆弾を持ち込む。爆風で敵を全滅させ、腕輪の箱を開ける。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "02"
                      },
                      {
                        "text": "1F B8"
                      },
                      {
                        "text": "箱　5ルピー"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "03"
                      },
                      {
                        "text": "1F B7"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "06"
                      },
                      {
                        "text": "1F D7"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "09"
                      },
                      {
                        "text": "1F B5"
                      },
                      {
                        "text": "箱　パワーブレスレット"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "d2",
                "qty": 1
              }
            ],
            "map": "oracles-d2"
          },
          {
            "id": "or4-02-04-key",
            "title": "ボス鍵と残りの宝箱を回収する",
            "detail": "C5 の地図を回収して D6 で全滅後にブロックを動かし、E6 の鍵を取る。",
            "section": "or4-02-s2",
            "location": "大地の章 Lv2 蛇のなきがら",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_d02.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 10〜27",
                "numbered": true,
                "items": [
                  "C5 の地図を回収して D6 で全滅後にブロックを動かし、E6 の鍵を取る。",
                  "E7 から A7、A6 はひびのあるブロックを爆破。F6 の地下から B1 に抜けて C2 の中ボスへ。",
                  "D2 → E2 → F2 → F3 と回り F2 のボス鍵へ。柵の切れ目から下り、D2 のツボ3個の壁を爆破。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "10"
                      },
                      {
                        "text": "1F C5"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "13"
                      },
                      {
                        "text": "1F E6"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "16"
                      },
                      {
                        "text": "1F A6"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "18"
                      },
                      {
                        "text": "1F B1"
                      },
                      {
                        "text": "箱　10ルピー"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "23"
                      },
                      {
                        "text": "1F F2"
                      },
                      {
                        "text": "箱　ボス鍵"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-d2"
          },
          {
            "id": "or4-02-05",
            "title": "ドドンゴを倒す",
            "detail": "息を吸う口に爆弾を入れる。",
            "section": "or4-02-s2",
            "location": "蛇のなきがら F4",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_d02.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "息を吸う口に爆弾を入れる",
                  "爆発で止まったら腕輪で持ち上げ、中央のトゲに4回落とす"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で2つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-d2"
            ],
            "trophy": "or4-02-05-goal",
            "map": "oracles-d2"
          },
          {
            "id": "or4-02-06",
            "title": "チンクルに袋を大きくしてもらう",
            "detail": "木の実ぶくろを受け取る。",
            "section": "or4-02-s3",
            "location": "ウィンタの森 O09",
            "flag": "secret",
            "flags": [
              "secret",
              "request"
            ],
            "source": "https://i-njoy.net/zd7_06.html",
            "blocks": [
              {
                "type": "text",
                "html": "O09 の水に面した洞窟 → ③今 J08 のチンクルで袋強化。"
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　連動・山道 3　O09・チンクルの伝言"
              }
            ],
            "map": "oracles-hq",
            "quest": "or4-02-06-q"
          },
          {
            "id": "or4-02-07",
            "title": "双子に小箱を広げてもらう",
            "detail": "指輪の小箱を受け取る。",
            "section": "or4-02-s3",
            "location": "ウィンタの森 P08",
            "flag": "secret",
            "flags": [
              "secret",
              "request"
            ],
            "source": "https://i-njoy.net/zd7_06.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "P08 の少女 → ③昔 D02 の双子",
                  "小箱を強化"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　連動・山道 5　P08・シメトリ村の伝言"
              }
            ],
            "map": "oracles-hq",
            "quest": "or4-02-07-q"
          },
          {
            "id": "or4-02-08",
            "title": "森の岩を持ち上げる（かけら2）",
            "detail": "P11 の岩を持ち上げる。",
            "section": "or4-02-s3",
            "location": "ウィンタの森 P11",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd4.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "P11 の岩を持ち上げる",
                  "蛇のなきがら東の R44 も捜す"
                ]
              }
            ],
            "map": "oracles-climate",
            "items": [
              {
                "id": "seasons-linked-h02",
                "qty": 1
              }
            ]
          },
          {
            "id": "or4-02-09",
            "title": "積もった雪を渡る（かけら3）",
            "detail": "L14 で冬の雪を渡り K15 の洞窟へ。",
            "section": "or4-02-s3",
            "location": "ウィンタの森 L14",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd4.html",
            "blocks": [
              {
                "type": "text",
                "html": "L14 で冬の雪を渡り K15 の洞窟へ。"
              }
            ],
            "map": "oracles-s1",
            "items": [
              {
                "id": "seasons-linked-h03",
                "qty": 1
              }
            ]
          }
        ],
        "sections": [
          {
            "id": "or4-02-s1",
            "title": "ウーラ世界と冬の森",
            "note": "ウララを追い、冬の力を得る。",
            "map": "oracles-climate"
          },
          {
            "id": "or4-02-s2",
            "title": "Lv2　蛇のなきがら",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-d2"
          },
          {
            "id": "or4-02-s3",
            "title": "ウィンタの森",
            "note": "チンクルに袋を大きくしてもらう。",
            "map": "oracles-hq"
          }
        ]
      },
      {
        "chapterId": "or4-03",
        "title": "03　スプール沼とどくがの巣穴",
        "items": [
          {
            "id": "or4-03-01",
            "title": "姫を助けてリッキーと合流する",
            "detail": "H08 で姫を救い、I08 でグローブを獲得。",
            "section": "or4-03-s1",
            "location": "ホロドラム平原 H08",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd4.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "H08 で姫を救い、I08 でグローブを獲得",
                  "E06 のリッキーと合流"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　連動・山道 20　H08・姫の救出・④"
              }
            ],
            "map": "oracles-hq"
          },
          {
            "id": "or4-03-02",
            "title": "鉄のナベを受け取り水門を開く",
            "detail": "D11 で人形を鉄のナベに交換。",
            "section": "or4-03-s1",
            "location": "ホロドラム平原 D11",
            "flag": "trade",
            "flags": [
              "trade"
            ],
            "source": "https://i-njoy.net/zd7_cd4.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "D11 で人形を鉄のナベに交換",
                  "C08 でサッサの実を補給",
                  "C07 のレバーで鍵を出し B09 で開門"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 12　B09・水門"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-03-03",
            "title": "ママム・ヤンの犬を捜す",
            "detail": "R34 カンジキゆびわを受け取る。",
            "section": "or4-03-s1",
            "location": "ホロドラム平原 C07",
            "flag": "secret",
            "flags": [
              "secret",
              "request"
            ],
            "source": "https://i-njoy.net/zd7_06.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "開門直後 C07 の母親 → ③今 G07 のママム・ヤン",
                  "犬を探して R34",
                  "指輪を転送"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "鑑定してから赤いヘビで指輪を転送。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　連動・山道 4　C07・ママム・ヤンの伝言"
              }
            ],
            "map": "oracles-hq",
            "quest": "or4-03-03-q"
          },
          {
            "id": "or4-03-04",
            "title": "砂浜を掘ってリボンを買う",
            "detail": "A12 からウーラへ。",
            "section": "or4-03-s2",
            "location": "ウーラマーケット A12",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd4.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "A12 からウーラへ",
                  "砂浜でホシの鉄を掘り、F05 でリボンに交換する"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　ウーラ 6　H08・ウララ"
              }
            ],
            "map": "oracles-u"
          },
          {
            "id": "or4-03-05",
            "title": "マーケットでかけらと爆弾を交換する（かけら4）",
            "detail": "F05 でクズ鉄20＋アチチ10を支払う。",
            "section": "or4-03-s2",
            "location": "ウーラマーケット F05",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd4.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "F05 でクズ鉄20＋アチチ10を支払う",
                  "爆弾10＋クズ鉄50の爆弾強化も済ませる"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "両方合わせてクズ鉄70個、アチチ10個、爆弾10個です。リボンを先に受け取ります。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　ウーラ 5　F05・♥04・マーケット"
              }
            ],
            "map": "oracles-u",
            "items": [
              {
                "id": "seasons-linked-h04",
                "qty": 1
              }
            ]
          },
          {
            "id": "or4-03-06",
            "title": "ウララと扉を開けて夏を迎える",
            "detail": "H08 でウララにリボンを渡し F04 の扉を開け、夏の力を取得。",
            "section": "or4-03-s2",
            "location": "ウーラマーケット H08",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd4.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "H08 でウララにリボンを渡し F04 の扉を開け、夏の力を取得",
                  "H06 から戻り A08 で夏にしてツタを登る"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　ウーラ 7　F04・鍵を使う扉"
              }
            ],
            "map": "oracles-u"
          },
          {
            "id": "or4-03-07",
            "title": "夏のツタでどくがの巣穴へ",
            "detail": "夏のA08からツタを登り、A07の入口へ。",
            "section": "or4-03-s2",
            "location": "ウーラマーケット A08",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd4.html",
            "blocks": [
              {
                "type": "text",
                "html": "夏のA08からツタを登り、A07の入口へ。"
              }
            ],
            "map": "oracles-s3"
          },
          {
            "id": "or4-03-08",
            "title": "ロック鳥の羽根を取る",
            "detail": "地下 D5 で鍵を取って E4 の階段へ。1F E4 のブロックを押し、北で爆弾と地図を回収。",
            "section": "or4-03-s3",
            "location": "どくがの巣穴",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_d03.html",
            "blocks": [
              {
                "type": "text",
                "html": "<b>仕掛けの図</b>　「階別・回収」タブで地図と番号を照合できます。"
              },
              {
                "type": "list",
                "heading": "地図 01〜13",
                "numbered": true,
                "items": [
                  "地下 D5 で鍵を取って E4 の階段へ。1F E4 のブロックを押し、北で爆弾と地図を回収。",
                  "D4 の南側の像を北と同じ青3・赤3に並べる。A3 で解錠し A2 を全滅させる。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "06"
                      },
                      {
                        "text": "B1F D5"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "09"
                      },
                      {
                        "text": "1F E3"
                      },
                      {
                        "text": "箱　爆弾10個"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "10"
                      },
                      {
                        "text": "1F E2"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "13"
                      },
                      {
                        "text": "1F A2"
                      },
                      {
                        "text": "箱　ロック鳥の羽根"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "d3",
                "qty": 1
              }
            ],
            "map": "oracles-pd3"
          },
          {
            "id": "or4-03-08-key",
            "title": "ボス鍵と残りの宝箱を回収する",
            "detail": "地下 A3 の30ルピーを拾い、D3 の動く足場から東の階段へ。1F D1 で鍵、B1 でコンパス。",
            "section": "or4-03-s3",
            "location": "大地の章 Lv3 どくがの巣穴",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_d03.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 14〜27",
                "numbered": true,
                "items": [
                  "地下 A3 の30ルピーを拾い、D3 の動く足場から東の階段へ。1F D1 で鍵、B1 でコンパス。",
                  "地下 C4 の中ボスの後は1F A4 から地下へ。中央のブロックを右の穴に落とし、羽根で渡ってボス鍵。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "15"
                      },
                      {
                        "text": "B1F A3"
                      },
                      {
                        "text": "箱　30ルピー"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "16"
                      },
                      {
                        "text": "B1F D3"
                      },
                      {
                        "text": "取　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "18"
                      },
                      {
                        "text": "1F D1"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "20"
                      },
                      {
                        "text": "1F B1"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "25"
                      },
                      {
                        "text": "B1F A4"
                      },
                      {
                        "text": "箱　ボス鍵"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-d3"
          },
          {
            "id": "or4-03-09",
            "title": "ガモスを倒す",
            "detail": "小さな蛾を先に払い、中央に戻った本体を斬る。",
            "section": "or4-03-s3",
            "location": "どくがの巣穴 1F C3",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_d03.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "小さな蛾を先に払い、中央に戻った本体を斬る",
                  "飛行中の弾を羽根で跳び、穴を避ける"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で3つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-d3"
            ],
            "trophy": "or4-03-09-goal",
            "map": "oracles-d3"
          },
          {
            "id": "or4-03-10",
            "title": "平原で指輪を拾う",
            "detail": "ホロドラム平原のR43とボクシング場南西のR36を確認。",
            "section": "or4-03-s4",
            "location": "ホロドラム平原",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_cd4.html",
            "blocks": [
              {
                "type": "text",
                "html": "ホロドラム平原のR43とボクシング場南西のR36を確認。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 9　I08・ボクシング場"
              },
              {
                "type": "text",
                "html": "以降は看板を見たら壊す。100枚でウーラ世界の看板好きに報告して R56。討伐1,000・累計10,000ルピー・鑑定100個は鑑定屋に戻るたび確認。"
              }
            ],
            "map": "oracles-h"
          }
        ],
        "sections": [
          {
            "id": "or4-03-s1",
            "title": "ホロドラム平原",
            "note": "姫を助けてリッキーと合流する。",
            "map": "oracles-hq"
          },
          {
            "id": "or4-03-s2",
            "title": "ウーラマーケット",
            "note": "砂浜を掘ってリボンを買う。",
            "map": "oracles-u"
          },
          {
            "id": "or4-03-s3",
            "title": "Lv3　どくがの巣穴",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-pd3"
          },
          {
            "id": "or4-03-s4",
            "title": "ホロドラム平原",
            "note": "村へ戻る途中で確認。",
            "map": "oracles-h"
          }
        ]
      },
      {
        "chapterId": "or4-04",
        "title": "04　コッコ山と龍の舞うダンジョン",
        "items": [
          {
            "id": "or4-04-01",
            "title": "滝の試験で水かきを取る",
            "detail": "P06 のピューの実を確保。",
            "section": "or4-04-s1",
            "location": "水びたしの村 P06",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "P06 のピューの実を確保",
                  "N07 でウィウィを助け、N03 の滝の試験に合格",
                  "すもぐり名人から水かきを得る"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 15　N03・滝の試験"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-04-02",
            "title": "ボスブリンの爆弾を投げ返す（かけら5）",
            "detail": "L06 でボスブリンを倒して宝箱を開く。",
            "section": "or4-04-s1",
            "location": "水びたしの村 L06",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd5.html",
            "blocks": [
              {
                "type": "text",
                "html": "L06 でボスブリンを倒して宝箱を開く。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地の収集 4　L06・♥05・要塞跡"
              }
            ],
            "map": "oracles-hc",
            "items": [
              {
                "id": "seasons-linked-h05",
                "qty": 1
              }
            ]
          },
          {
            "id": "or4-04-03",
            "title": "要塞跡でブタブリンに会う",
            "detail": "爆弾を受け取る。",
            "section": "or4-04-s1",
            "location": "水びたしの村 P07",
            "flag": "secret",
            "flags": [
              "secret",
              "request"
            ],
            "source": "https://i-njoy.net/zd7_06.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "P07 の家に入ってから L06 の跡地へ戻る",
                  "ブタブリン → ③今 N12 の流しトカゲで爆弾強化"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　連動・山道 7　L06・トカゲ人の伝言"
              }
            ],
            "map": "oracles-hq",
            "quest": "or4-04-03-q"
          },
          {
            "id": "or4-04-04",
            "title": "兄弟を追って羽根を取り返す",
            "detail": "O05 を夏にしツタを登る。",
            "section": "or4-04-s2",
            "location": "お宝の森とゴロン山 O05",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "O05 を夏にしツタを登る",
                  "O01 から O02 の扉に落ちる",
                  "兄弟を尾行し A07 で羽根を掘り返す",
                  "E06 の通路から春の力を取りに行く",
                  "E06の地下通路で神殿へ戻り、春の塔に入って春の力を受け取る"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　ウーラ 11　A07・羽根を掘り出す"
              }
            ],
            "map": "oracles-u"
          },
          {
            "id": "or4-04-05",
            "title": "スープをダイゴロンに届ける",
            "detail": "F05 でメンバーズカード、C03 でナベをスープに交換。",
            "section": "or4-04-s2",
            "location": "お宝の森とゴロン山 F05",
            "flag": "trade",
            "flags": [
              "trade"
            ],
            "source": "https://i-njoy.net/zd7_cd5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "F05 でメンバーズカード、C03 でナベをスープに交換",
                  "D06 から帰還し I01 でスープをゴロンつぼに",
                  "J02 で小箱を強化し、山で R06 を確認"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　ウーラ 13　C03・料理人"
              }
            ],
            "map": "oracles-u"
          },
          {
            "id": "or4-04-06",
            "title": "ゴロン長老のマト当てで300点",
            "detail": "ダイゴロン刀を受け取る。",
            "section": "or4-04-s2",
            "location": "お宝の森とゴロン山 I02",
            "flag": "secret",
            "flags": [
              "secret",
              "request"
            ],
            "source": "https://i-njoy.net/zd7_06.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "つぼ入手後 I02 の赤いゴロン → ③昔 N02 の長老",
                  "マト当て300点でダイゴロン刀"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　連動・山道 8　I02・赤いゴロン"
              }
            ],
            "map": "oracles-hq",
            "quest": "or4-04-06-q"
          },
          {
            "id": "or4-04-07",
            "title": "魚を届けてメガホンをもらう",
            "detail": "N05 インゴー → H12 ホーンの順で、つぼを魚、魚をメガホンに。",
            "section": "or4-04-s3",
            "location": "村と沼の寄り道 N05",
            "flag": "trade",
            "flags": [
              "trade",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "N05 インゴー → H12 ホーンの順で、つぼを魚、魚をメガホンに",
                  "G15 の店の地下で袋強化（300ルピー）とタカラの地図（200ルピー）",
                  "夏の G11 で老人に会い金の魔物狩りを開始",
                  "F12 のほらで丸い宝石"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "地下の買い物は計500ルピー。夏にG11で金の魔物の話を聞いておくと、各地の寄り道をまとめられます。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地の収集 25　N05・サカナ"
              }
            ],
            "map": "oracles-hc",
            "items": [
              {
                "id": "or4-04-07-gem",
                "qty": 1
              }
            ]
          },
          {
            "id": "or4-04-08",
            "title": "海ゾーラの伝言で剣を強化する",
            "detail": "剣を受け取る。",
            "section": "or4-04-s3",
            "location": "村と沼の寄り道 E14",
            "flag": "secret",
            "flags": [
              "secret",
              "request"
            ],
            "source": "https://i-njoy.net/zd7_06.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "E14 勇者の洞窟の部屋 F6 まで進み、海ゾーラ → ③今 B11 キングゾーラで剣強化",
                  "最奥は羽根の強化後に回す"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
                  }
                ]
              }
            ],
            "map": "oracles-d10",
            "quest": "or4-04-08-q"
          },
          {
            "id": "or4-04-09",
            "title": "沼のツタを消し金オクタを倒す（かけら6）",
            "detail": "B12 を春にする。",
            "section": "or4-04-s3",
            "location": "村と沼の寄り道 B12",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "B12 を春にする",
                  "A08 で夏にして A13 の金オクタを倒す"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地の収集 5　B12・♥06・春の沼"
              }
            ],
            "map": "oracles-hc",
            "items": [
              {
                "id": "seasons-linked-h06",
                "qty": 1
              }
            ]
          },
          {
            "id": "or4-04-10",
            "title": "池を干上がらせ四角い宝石を取る",
            "detail": "夏の H11 で干上がった池から四角い宝石。",
            "section": "or4-04-s3",
            "location": "村と沼の寄り道 H11",
            "flag": "story",
            "flags": [
              "story",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd5.html",
            "blocks": [
              {
                "type": "text",
                "html": "夏の H11 で干上がった池から四角い宝石。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地の収集 12　H11・四角い宝石・④"
              }
            ],
            "map": "oracles-hc",
            "items": [
              {
                "id": "or4-04-10-gem",
                "qty": 1
              }
            ]
          },
          {
            "id": "or4-04-11",
            "title": "夏のメガネ池で地下に下りる（かけら7）",
            "detail": "K11 は夏の池の地下。",
            "section": "or4-04-s3",
            "location": "村と沼の寄り道 K11",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd5.html",
            "blocks": [
              {
                "type": "text",
                "html": "K11 は夏の池の地下。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地の収集 6　K11・♥07・夏の池"
              }
            ],
            "map": "oracles-hc",
            "items": [
              {
                "id": "seasons-linked-h07",
                "qty": 1
              }
            ]
          },
          {
            "id": "or4-04-12",
            "title": "海岸の小島でバツ形の宝石を取る",
            "detail": "E15の燭台を点け、橋でE16へ渡る。",
            "section": "or4-04-s3",
            "location": "西の海岸",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd5.html",
            "blocks": [
              {
                "type": "text",
                "html": "砂浜の燭台をアチチの実で点けます。橋の先で宝石を取り、春のF14では金タートナックを倒します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地の収集 15　E16・バツ形の宝石"
              }
            ],
            "map": "oracles-hc",
            "items": [
              {
                "id": "or4-04-12-gem",
                "qty": 1
              }
            ]
          },
          {
            "id": "or4-04-13",
            "title": "青コッコで崖を登り鍵を取る",
            "detail": "O03 を春にして P02 の青コッコで上へ。",
            "section": "or4-04-s4",
            "location": "コッコ山 O03",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "O03 を春にして P02 の青コッコで上へ",
                  "P01 のバナナとその下の R40 を確認",
                  "P03 でムッシュにバナナを渡し K02 で鍵を拾う"
                ]
              }
            ],
            "map": "oracles-s2"
          },
          {
            "id": "or4-04-14",
            "title": "タロンを起こして滝を止める",
            "detail": "L02 でタロンをメガホンで起こしキノコをもらう。",
            "section": "or4-04-s4",
            "location": "コッコ山 L02",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "L02 でタロンをメガホンで起こしキノコをもらう",
                  "洞窟で R46",
                  "N02 を冬にし M01 の青コッコで渡る",
                  "N01 で滝を止め N02 を夏にする"
                ]
              }
            ],
            "map": "oracles-s2"
          },
          {
            "id": "or4-04-15",
            "title": "夏のツタで滝の入口へ登る",
            "detail": "N02を夏にし、滝が消えた所のツタを登る。",
            "section": "or4-04-s4",
            "location": "コッコ山 N02",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd5.html",
            "blocks": [
              {
                "type": "text",
                "html": "N02を夏にし、滝が消えた所のツタを登る。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 19　N02・Lv4・龍の舞うダンジョン"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-04-16",
            "title": "パチンコを取る",
            "detail": "2F B2 で壁を爆破し C2 の鍵。A3 のスイッチに像を載せ、階段を経て1F F3 の鍵と B3 の地図。",
            "section": "or4-04-s5",
            "location": "龍の舞うダンジョン",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_d04.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 01〜28",
                "numbered": true,
                "items": [
                  "2F B2 で壁を爆破し C2 の鍵。A3 のスイッチに像を載せ、階段を経て1F F3 の鍵と B3 の地図。",
                  "2F D4 で壁を爆破。E4 で全滅後、ブロックを左へ。2F C1 は水に潜って小鍵。",
                  "1F C1 の鍵、C3 の中ボスを越えて D6 から西の C6 へ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "02"
                      },
                      {
                        "text": "2F C3"
                      },
                      {
                        "text": "箱　爆弾10個"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "04"
                      },
                      {
                        "text": "2F C2"
                      },
                      {
                        "text": "取　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "11"
                      },
                      {
                        "text": "1F F3"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "12"
                      },
                      {
                        "text": "1F B3"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "15"
                      },
                      {
                        "text": "2F E4"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "19"
                      },
                      {
                        "text": "2F C1"
                      },
                      {
                        "text": "潜　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "24"
                      },
                      {
                        "text": "1F C1"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "28"
                      },
                      {
                        "text": "1F C6"
                      },
                      {
                        "text": "箱　パチンコ"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "d4",
                "qty": 1
              }
            ],
            "map": "oracles-d4"
          },
          {
            "id": "or4-04-16-key",
            "title": "ボス鍵と残りの宝箱を回収する",
            "detail": "1F E3 は水中にボス鍵がある。C1 側へ回り、D1 の小鍵も取る。",
            "section": "or4-04-s5",
            "location": "大地の章 Lv4 龍の舞うダンジョン",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_d04.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 29〜39",
                "numbered": true,
                "items": [
                  "1F E3 は水中にボス鍵がある。C1 側へ回り、D1 の小鍵も取る。",
                  "C4 から西、B3 で鍵ブロックを開けて地下 B2 → C1 → D1。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "32"
                      },
                      {
                        "text": "1F E3"
                      },
                      {
                        "text": "潜　ボス鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "34"
                      },
                      {
                        "text": "1F D1"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-d4"
          },
          {
            "id": "or4-04-17",
            "title": "ゴーマを倒す",
            "detail": "ハサミを振り上げて目が開いたらアチチかイテテを撃つ。",
            "section": "or4-04-s5",
            "location": "龍の舞うダンジョン B1F D1",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_d04.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "ハサミを振り上げて目が開いたらアチチかイテテを撃つ",
                  "直後の突進は横へ跳ぶ"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で4つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-d4"
            ],
            "trophy": "or4-04-17-goal",
            "map": "oracles-d4"
          },
          {
            "id": "or4-04-18",
            "title": "崖から下りてキノコを届ける（かけら8）",
            "detail": "春にして N02 から N03 へ飛び降りる。",
            "section": "or4-04-s6",
            "location": "シロップの店と風車 N02",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "春にして N02 から N03 へ飛び降りる",
                  "冬の O06 でキノコを木彫りのハトに",
                  "H14 時計屋 → K14 風車で油を経て蓄音機を得る"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地の収集 7　N03・♥08・春の崖"
              }
            ],
            "map": "oracles-hc",
            "items": [
              {
                "id": "seasons-linked-h08",
                "qty": 1
              }
            ]
          }
        ],
        "sections": [
          {
            "id": "or4-04-s1",
            "title": "水びたしの村",
            "note": "滝の試験で水かきを取る。",
            "map": "oracles-h"
          },
          {
            "id": "or4-04-s2",
            "title": "お宝の森とゴロン山",
            "note": "兄弟を追って羽根を取り返す。",
            "map": "oracles-u"
          },
          {
            "id": "or4-04-s3",
            "title": "村と沼の寄り道",
            "note": "魚を届けてメガホンをもらう。",
            "map": "oracles-hc"
          },
          {
            "id": "or4-04-s4",
            "title": "コッコ山",
            "note": "青コッコで崖を登り鍵を取る。",
            "map": "oracles-s2"
          },
          {
            "id": "or4-04-s5",
            "title": "Lv4　龍の舞うダンジョン",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-d4"
          },
          {
            "id": "or4-04-s6",
            "title": "シロップの店と風車",
            "note": "崖から下りてキノコを届ける。",
            "map": "oracles-hc"
          }
        ]
      },
      {
        "chapterId": "or4-05",
        "title": "05　秋の力と一角獣の洞窟",
        "items": [
          {
            "id": "or4-05-01",
            "title": "トロイの射的で全ての的を撃つ",
            "detail": "ボムチュウを受け取る。",
            "section": "or4-05-s1",
            "location": "風車小屋 K14",
            "flag": "secret",
            "flags": [
              "secret",
              "request"
            ],
            "source": "https://i-njoy.net/zd7_06.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "風車 K14 の弟子 → ③今 N02 のトロイ",
                  "射的全命中でボムチュウ"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地の収集 30　K14・ちくおんき"
              }
            ],
            "map": "oracles-hc",
            "quest": "or4-05-01-q"
          },
          {
            "id": "or4-05-02",
            "title": "バクダン花で秋の塔を開く",
            "detail": "J12 からウーラへ。",
            "section": "or4-05-s2",
            "location": "メガネ池と秋の塔 J12",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "J12 からウーラへ",
                  "J07 のバクダン花を K01 に運び、秋を解放"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　ウーラ 18　J07・バクダン花"
              }
            ],
            "map": "oracles-u"
          },
          {
            "id": "or4-05-03",
            "title": "町長から剣聖のゆびわを受け取る",
            "detail": "R48 剣聖のゆびわを受け取る。",
            "section": "or4-05-s2",
            "location": "メガネ池と秋の塔 J07",
            "flag": "secret",
            "flags": [
              "secret",
              "request"
            ],
            "source": "https://i-njoy.net/zd7_06.html",
            "blocks": [
              {
                "type": "text",
                "html": "J07 のウーラ → ③今 H06 町長から R48 を受け取って転送。"
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "鑑定してから赤いヘビで指輪を転送。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　ウーラ 18　J07・バクダン花"
              }
            ],
            "map": "oracles-u",
            "quest": "or4-05-03-q"
          },
          {
            "id": "or4-05-04",
            "title": "秋のキノコを抜いて洞窟へ",
            "detail": "K05から帰還し、J10を秋にする。",
            "section": "or4-05-s2",
            "location": "メガネ池と秋の塔 K05",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "K05から帰還し、J10を秋にする",
                  "岩キノコを抜いてK09に入る"
                ]
              }
            ],
            "map": "oracles-s1"
          },
          {
            "id": "or4-05-05",
            "title": "マグネグローブを取る",
            "detail": "D7 の右の車で D5 の鍵。戻って同じ車に乗り、レバーで東へ。E6 の地下経由で C3 へ。",
            "section": "or4-05-s3",
            "location": "一角獣の洞窟",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_d05.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 01〜10",
                "numbered": true,
                "items": [
                  "D7 の右の車で D5 の鍵。戻って同じ車に乗り、レバーで東へ。E6 の地下経由で C3 へ。",
                  "D3 の地図、B2 を経て A2 でグローブ。極性を切り替え、鉄柱に引き寄せて穴を渡る。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "04"
                      },
                      {
                        "text": "1F D5"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "08"
                      },
                      {
                        "text": "1F D3"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "10"
                      },
                      {
                        "text": "1F A2"
                      },
                      {
                        "text": "箱　マグネグローブ"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "d5",
                "qty": 1
              }
            ],
            "map": "oracles-d5"
          },
          {
            "id": "or4-05-05-key",
            "title": "ボス鍵と残りの宝箱を回収する",
            "detail": "ボス鍵と残りの宝箱を回収する",
            "section": "or4-05-s3",
            "location": "大地の章 Lv5 一角獣の洞くつ",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_d05.html",
            "blocks": [
              {
                "type": "text",
                "html": "<b>仕掛けの図</b>　「階別・回収」タブで地図と番号を照合できます。"
              },
              {
                "type": "list",
                "heading": "地図 11〜36",
                "numbered": true,
                "items": [
                  "C4 は右の像を下3・右2・上1。A4 では騎士の初期位置を覚え、倒した順に4箱を開ける。",
                  "B7 の鍵を取ったら D7 へ。左の車で西の C6 の鍵、次に直進して E5 で全滅後に球を出す。",
                  "D7 の鍵を忘れずに。中ボス後、F5 から東を回って E4 の球を移動。反対側から引いて床を押し E3 の鍵へ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "13"
                      },
                      {
                        "text": "1F B5"
                      },
                      {
                        "text": "箱　100ルピー"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "15"
                      },
                      {
                        "text": "1F A4"
                      },
                      {
                        "text": "箱　4連宝箱・小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "18"
                      },
                      {
                        "text": "1F A6"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "20"
                      },
                      {
                        "text": "1F B7"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "22"
                      },
                      {
                        "text": "1F C6"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "28"
                      },
                      {
                        "text": "1F D7"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "34"
                      },
                      {
                        "text": "1F E3"
                      },
                      {
                        "text": "取　ボス鍵"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-pd5"
          },
          {
            "id": "or4-05-06",
            "title": "デグドガを倒す",
            "detail": "鉄球と反対側へ逃げて着地を誘い、N極で引いてぶつける。",
            "section": "or4-05-s3",
            "location": "一角獣の洞窟 E2",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_d05.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "鉄球と反対側へ逃げて着地を誘い、N極で引いてぶつける",
                  "分裂後も鉄球を往復させる"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で5つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-d5"
            ],
            "trophy": "or4-05-06-goal",
            "map": "oracles-d5"
          },
          {
            "id": "or4-05-07",
            "title": "赤と青の鉄を合わせて盾を鍛える",
            "detail": "ウーラ I06・B05 の赤と青の鉄を J05 で合成。",
            "section": "or4-05-s4",
            "location": "鍛冶屋と金の魔物 I06",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "ウーラ I06・B05 の赤と青の鉄を J05 で合成",
                  "D04 の鍛冶屋で盾を強化",
                  "看板を累計100枚壊したらウーラの看板好きから R56"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　ウーラ 17　D04・鍛冶屋"
              }
            ],
            "map": "oracles-u"
          },
          {
            "id": "or4-05-08",
            "title": "金モリブリンを倒す",
            "detail": "O09 を秋にし N09 で金モリブリンを倒す。",
            "section": "or4-05-s4",
            "location": "鍛冶屋と金の魔物 O09",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd5.html",
            "blocks": [
              {
                "type": "text",
                "html": "O09 を秋にし N09 で金モリブリンを倒す。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地の収集 19　N09・秋・モリブリン"
              }
            ],
            "map": "oracles-hc"
          },
          {
            "id": "or4-05-09",
            "title": "バイアから三角の宝石を取り戻す",
            "detail": "O08 の洞窟で宝箱を開け、バイアのイベントを経て三角の宝石。",
            "section": "or4-05-s4",
            "location": "鍛冶屋と金の魔物 O08",
            "flag": "story",
            "flags": [
              "story",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd5.html",
            "blocks": [
              {
                "type": "text",
                "html": "O08 の洞窟で宝箱を開け、バイアのイベントを経て三角の宝石。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地の収集 14　O08・三角の宝石・④"
              }
            ],
            "map": "oracles-hc",
            "items": [
              {
                "id": "or4-05-09-gem",
                "qty": 1
              }
            ]
          }
        ],
        "sections": [
          {
            "id": "or4-05-s1",
            "title": "風車小屋",
            "note": "トロイの射的で全ての的を撃つ。",
            "map": "oracles-hc"
          },
          {
            "id": "or4-05-s2",
            "title": "メガネ池と秋の塔",
            "note": "バクダン花で秋の塔を開く。",
            "map": "oracles-u"
          },
          {
            "id": "or4-05-s3",
            "title": "Lv5　一角獣の洞窟",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-d5"
          },
          {
            "id": "or4-05-s4",
            "title": "鍛冶屋と金の魔物",
            "note": "赤と青の鉄を合わせて盾を鍛える。",
            "map": "oracles-u"
          }
        ]
      },
      {
        "chapterId": "or4-06",
        "title": "06　迷いの森と古代の遺跡",
        "items": [
          {
            "id": "or4-06-01",
            "title": "宝石を4個はめて遺跡に入る",
            "detail": "D07 に宝石4個をはめる。",
            "section": "or4-06-s1",
            "location": "ターム遺跡 D07",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd5.html",
            "blocks": [
              {
                "type": "text",
                "html": "<b>D07 の門の前で確認</b>　丸・F12、四角・夏 H11、バツ・E16、三角・O08 の洞窟。"
              },
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "D07 に宝石4個をはめる",
                  "D06 夏でツタを登って C06 の像を押し、冬にして雪から階段へ",
                  "C05 を冬にし D05 の金ライネルを倒す"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 22　D07・宝石の門"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-06-02",
            "title": "金の魔物4体の報酬を受け取る",
            "detail": "金4体が済んだら夏の G11 で R08 を受け取り装備。",
            "section": "or4-06-s1",
            "location": "ターム遺跡 G11",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "金4体が済んだら夏の G11 で R08 を受け取り装備",
                  "ターム遺跡に戻り、氷上に像を動かして秋にする",
                  "D05 地下で道順を聞く"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地の収集 16　G11・夏・金の魔物の報酬"
              }
            ],
            "map": "oracles-hc"
          },
          {
            "id": "or4-06-03",
            "title": "西へ4回進んで剣を取る",
            "detail": "B06 の木を燃やし地下で蓄音機を使う。",
            "section": "or4-06-s2",
            "location": "迷いの森 B06",
            "flag": "trade",
            "flags": [
              "trade"
            ],
            "source": "https://i-njoy.net/zd7_cd5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "B06 の木を燃やし地下で蓄音機を使う",
                  "A05 から冬・秋・春・夏の順に毎回西へ進み剣を強化"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "剣を取る道と森を抜ける道は別です。剣を取ったら切り株まで戻ります。"
                  }
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "季節"
                      },
                      {
                        "text": "剣を取る"
                      },
                      {
                        "text": "森を抜ける"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "冬"
                      },
                      {
                        "text": "西"
                      },
                      {
                        "text": "西"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "秋"
                      },
                      {
                        "text": "西"
                      },
                      {
                        "text": "南"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "春"
                      },
                      {
                        "text": "西"
                      },
                      {
                        "text": "東"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "夏"
                      },
                      {
                        "text": "西"
                      },
                      {
                        "text": "北"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 23　A05・迷いの森"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-06-04",
            "title": "迷いの森を北へ抜ける",
            "detail": "A05 に戻り、冬は西、秋は南、春は東、夏は北。",
            "section": "or4-06-s2",
            "location": "迷いの森 A05",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd5.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "A05 に戻り、冬は西、秋は南、春は東、夏は北",
                  "B02 を冬にして B01 の像を動かし、春の花で上へ"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "季節"
                      },
                      {
                        "text": "剣を取る"
                      },
                      {
                        "text": "森を抜ける"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "冬"
                      },
                      {
                        "text": "西"
                      },
                      {
                        "text": "西"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "秋"
                      },
                      {
                        "text": "西"
                      },
                      {
                        "text": "南"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "春"
                      },
                      {
                        "text": "西"
                      },
                      {
                        "text": "東"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "夏"
                      },
                      {
                        "text": "西"
                      },
                      {
                        "text": "北"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-s3"
          },
          {
            "id": "or4-06-05",
            "title": "古代の遺跡を登る",
            "detail": "春の花で登り、A01の入口に向かう。",
            "section": "or4-06-s2",
            "location": "迷いの森 A01",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd5.html",
            "blocks": [
              {
                "type": "text",
                "html": "春の花で登り、A01の入口に向かう。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 24　A01・Lv6・古代の遺跡"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-06-06",
            "title": "マジカルブーメランを取る",
            "detail": "C2 の回転床を東へ抜け一周。次は西へ。B1 で N 球を床に載せて鍵。セーブして入口から再開。",
            "section": "or4-06-s3",
            "location": "古代の遺跡",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_d06.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 01〜20",
                "numbered": true,
                "items": [
                  "C2 の回転床を東へ抜け一周。次は西へ。B1 で N 球を床に載せて鍵。セーブして入口から再開。",
                  "D1 のコンパスから上へ。2F C2 のジャンプ台を右に動かして3F へ。南から東へ進み D3。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "04"
                      },
                      {
                        "text": "1F E2"
                      },
                      {
                        "text": "取　5ルピー"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "10"
                      },
                      {
                        "text": "1F B1"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "13"
                      },
                      {
                        "text": "1F D1"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "16"
                      },
                      {
                        "text": "2F D1"
                      },
                      {
                        "text": "箱　爆弾10個"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "17"
                      },
                      {
                        "text": "2F D2"
                      },
                      {
                        "text": "箱　5ルピー"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "18"
                      },
                      {
                        "text": "2F C2"
                      },
                      {
                        "text": "取　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "20"
                      },
                      {
                        "text": "3F D3"
                      },
                      {
                        "text": "箱　マジカルブーメラン"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "d6",
                "qty": 1
              }
            ],
            "map": "oracles-d6"
          },
          {
            "id": "or4-06-06-key",
            "title": "ボス鍵と残りの宝箱を回収する",
            "detail": "1F A3 の動く床から燭台5本を点火。階段を出し、2F A3 のボス鍵を回収。",
            "section": "or4-06-s3",
            "location": "大地の章 Lv6 古代の遺跡",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_d06.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 21〜45",
                "numbered": true,
                "items": [
                  "1F A3 の動く床から燭台5本を点火。階段を出し、2F A3 のボス鍵を回収。",
                  "3F B3 は全滅後に左上を押す。B2 から2F の鍵を取りに下り、ジャンプ台で復帰。",
                  "3F B1 の中ボスを倒す。4F C2 のジャンプ台を壁際へ動かす。5F でスイッチを叩き、階段で反対側へ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "23"
                      },
                      {
                        "text": "1F B2"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "24"
                      },
                      {
                        "text": "1F A2"
                      },
                      {
                        "text": "箱　10ルピー"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "31"
                      },
                      {
                        "text": "2F A3"
                      },
                      {
                        "text": "箱　ボス鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "35"
                      },
                      {
                        "text": "2F B2"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-d6"
          },
          {
            "id": "or4-06-07",
            "title": "テスチタートを倒す",
            "detail": "花が開いた順にブーメランで切る。",
            "section": "or4-06-s3",
            "location": "古代の遺跡 5F C1",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_d06.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "花が開いた順にブーメランで切る",
                  "4つ落としたら本体に当て続け、現れた核にパチンコでアチチを撃つ"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で6つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-d6"
            ],
            "trophy": "or4-06-07-goal",
            "map": "oracles-d6"
          },
          {
            "id": "or4-06-08",
            "title": "高ランクの土で栽培を始める",
            "detail": "C03・I04を通ったら植え、敵撃破を稼いでから再訪する。",
            "section": "or4-06-s4",
            "location": "神殿跡周辺",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_13.html",
            "blocks": [
              {
                "type": "text",
                "html": "C03・I04を通ったら植え、敵撃破を稼いでから再訪する。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　連動・山道 12　C03・高ランクの土"
              }
            ],
            "map": "oracles-hq"
          }
        ],
        "sections": [
          {
            "id": "or4-06-s1",
            "title": "ターム遺跡",
            "note": "宝石を4個はめて遺跡に入る。",
            "map": "oracles-h"
          },
          {
            "id": "or4-06-s2",
            "title": "迷いの森",
            "note": "西へ4回進んで剣を取る。",
            "map": "oracles-h"
          },
          {
            "id": "or4-06-s3",
            "title": "Lv6　古代の遺跡",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-d6"
          },
          {
            "id": "or4-06-s4",
            "title": "神殿跡周辺",
            "note": "後で再訪する場所を確認。",
            "map": "oracles-hq"
          }
        ]
      },
      {
        "chapterId": "or4-07",
        "title": "07　海賊船と冒険者の墓",
        "items": [
          {
            "id": "or4-07-01",
            "title": "船員の引き出しを覚えて門を開く",
            "detail": "H16 からウーラ C08 の船長へ。",
            "section": "or4-07-s1",
            "location": "サマサ砂漠 H16",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd6.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "H16 からウーラ C08 の船長へ",
                  "2階で引き出しの順を記録",
                  "K15 から M16 の門に向かい、同じ順番で操作"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "引き出しの動きをその場でメモ。砂漠の門で左から何番目かを再現します。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　ウーラ 20　C08・船長と海賊"
              }
            ],
            "map": "oracles-u"
          },
          {
            "id": "or4-07-02",
            "title": "ガイコツを担いで流砂を選ぶ",
            "detail": "O15 の幽霊と話し P12 で頭骨を担ぐ。",
            "section": "or4-07-s1",
            "location": "サマサ砂漠 O15",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd6.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "O15 の幽霊と話し P12 で頭骨を担ぐ",
                  "反応した流砂でドラを拾い砂漠の R14 も確認",
                  "D04 で修理し C08 に納品"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 27　P12・ガイコツ"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-07-03",
            "title": "海賊船から墓地へ渡る",
            "detail": "西の海岸でR13を探す。",
            "section": "or4-07-s2",
            "location": "西の海岸 C14",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd6.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "西の海岸でR13を探す",
                  "C14を夏にし、A16のツタを登って墓地A14へ"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 28　A14・Lv7・冒険者の墓"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-07-04",
            "title": "ハネマントを取る",
            "detail": "1F D1 の鍵で C3 を開ける。D3 全滅で R02。C2 の燭台2本を点けて幽霊を倒し C1 西壁を爆破。",
            "section": "or4-07-s3",
            "location": "冒険者の墓",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_d07.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 01〜33",
                "numbered": true,
                "items": [
                  "1F D1 の鍵で C3 を開ける。D3 全滅で R02。C2 の燭台2本を点けて幽霊を倒し C1 西壁を爆破。",
                  "B1 の上下階は別の鍵。地下2階の鍵も拾い、B3 の階段から A2 の上下移動を経て地下1階 A1 のマントへ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "04"
                      },
                      {
                        "text": "1F D1"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "06"
                      },
                      {
                        "text": "1F D3"
                      },
                      {
                        "text": "箱　ゆびわ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "09"
                      },
                      {
                        "text": "1F B1"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "14"
                      },
                      {
                        "text": "B1F B1"
                      },
                      {
                        "text": "取　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "19"
                      },
                      {
                        "text": "B2F B1"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "22"
                      },
                      {
                        "text": "1F B3"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "33"
                      },
                      {
                        "text": "B1F A1"
                      },
                      {
                        "text": "箱　ハネマント"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "d7",
                "qty": 1
              }
            ],
            "map": "oracles-d7"
          },
          {
            "id": "or4-07-04-key",
            "title": "ボス鍵と残りの宝箱を回収する",
            "detail": "地下1階 D1 は N 球で床を押す。地下2階 C5 の中ボスを経て D5 の階段迷路へ。",
            "section": "or4-07-s3",
            "location": "大地の章 Lv7 冒険者の墓",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_d07.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 34〜49",
                "numbered": true,
                "items": [
                  "地下1階 D1 は N 球で床を押す。地下2階 C5 の中ボスを経て D5 の階段迷路へ。",
                  "D3 の落下鍵を拾う。地下1階 E1 の敵を全滅させボス鍵。D5 の迷路から C5 へ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "36"
                      },
                      {
                        "text": "B1F D1"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "41"
                      },
                      {
                        "text": "B2F D5"
                      },
                      {
                        "text": "取　1ルピー"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "43"
                      },
                      {
                        "text": "B2F D3"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "48"
                      },
                      {
                        "text": "B1F E1"
                      },
                      {
                        "text": "箱　ボス鍵"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-d7"
          },
          {
            "id": "or4-07-05",
            "title": "グリオークを倒す",
            "detail": "首が再生する前に両方を落とせるよう交互に斬る。",
            "section": "or4-07-s3",
            "location": "冒険者の墓 B1F C5",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_d07.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "首が再生する前に両方を落とせるよう交互に斬る",
                  "骨だけになったら着地の衝撃を跳び、突進を避けて斬る"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で7つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-d7"
            ],
            "trophy": "or4-07-05-goal",
            "map": "oracles-d7"
          },
          {
            "id": "or4-07-06",
            "title": "図書館で盾を強化する",
            "detail": "盾を受け取る。",
            "section": "or4-07-s4",
            "location": "墓地への戻り道 C14",
            "flag": "secret",
            "flags": [
              "secret",
              "request"
            ],
            "source": "https://i-njoy.net/zd7_06.html",
            "blocks": [
              {
                "type": "text",
                "html": "C14 の家のギーニ → ③昔 F11 の図書館の老人で盾強化。"
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　連動・山道 10　C14・図書館の伝言"
              }
            ],
            "map": "oracles-hq",
            "quest": "or4-07-06-q"
          },
          {
            "id": "or4-07-07",
            "title": "秋の墓地を洞窟から回り込む（かけら9）",
            "detail": "C14 で秋にし、B16 の洞窟を通り B14 へ。",
            "section": "or4-07-s5",
            "location": "墓地の洞窟 C14",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd6.html",
            "blocks": [
              {
                "type": "text",
                "html": "C14 で秋にし、B16 の洞窟を通り B14 へ。"
              }
            ],
            "map": "oracles-s4",
            "items": [
              {
                "id": "seasons-linked-h09",
                "qty": 1
              }
            ]
          },
          {
            "id": "or4-07-08",
            "title": "ハネマントで勇者の洞窟を踏破する",
            "detail": "勇者の洞窟 E14 に爆弾約30と60ルピー以上を持参。",
            "section": "or4-07-s6",
            "location": "勇者の洞窟 E14",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_d10.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "勇者の洞窟 E14 に爆弾約30と60ルピー以上を持参",
                  "最奥 H8 の R04 も回収"
                ]
              },
              {
                "type": "list",
                "heading": "地図 01〜21",
                "numbered": true,
                "items": [
                  "B6・F5・C3・A2 の種の箱を節目に進む。開けた後は入口からのワープを利用できる。",
                  "D3 では箱が出る位置の下のブロックを下へ。F2 は Lv1〜8 の順で開けて H8 の指輪へ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "02"
                      },
                      {
                        "text": "1F A5"
                      },
                      {
                        "text": "取　20ルピー"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "04"
                      },
                      {
                        "text": "1F B6"
                      },
                      {
                        "text": "箱　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "06"
                      },
                      {
                        "text": "1F E6"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "08"
                      },
                      {
                        "text": "1F F5"
                      },
                      {
                        "text": "箱　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "09"
                      },
                      {
                        "text": "1F D3"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "11"
                      },
                      {
                        "text": "1F C4"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "12"
                      },
                      {
                        "text": "1F C3"
                      },
                      {
                        "text": "箱　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "16"
                      },
                      {
                        "text": "1F A2"
                      },
                      {
                        "text": "箱　ガチャの種"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "18"
                      },
                      {
                        "text": "1F E1"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "19"
                      },
                      {
                        "text": "1F F1"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "21"
                      },
                      {
                        "text": "1F H8"
                      },
                      {
                        "text": "箱　ゆびわ"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-d10"
          }
        ],
        "sections": [
          {
            "id": "or4-07-s1",
            "title": "サマサ砂漠",
            "note": "船員の引き出しを覚えて門を開く。",
            "map": "oracles-u"
          },
          {
            "id": "or4-07-s2",
            "title": "西の海岸",
            "note": "海賊船から墓地へ渡る。",
            "map": "oracles-h"
          },
          {
            "id": "or4-07-s3",
            "title": "Lv7　冒険者の墓",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-d7"
          },
          {
            "id": "or4-07-s4",
            "title": "墓地への戻り道",
            "note": "図書館で盾を強化する。",
            "map": "oracles-hq"
          },
          {
            "id": "or4-07-s5",
            "title": "墓地の洞窟",
            "note": "秋の墓地を洞窟から回り込む。",
            "map": "oracles-s4"
          },
          {
            "id": "or4-07-s6",
            "title": "勇者の洞窟",
            "note": "ハネマントで勇者の洞窟を踏破する。",
            "map": "oracles-d10"
          }
        ]
      },
      {
        "chapterId": "or4-08",
        "title": "08　神殿跡と剣と盾のダンジョン",
        "items": [
          {
            "id": "or4-08-01",
            "title": "溶岩に爆弾を投げる",
            "detail": "G03 秋で落ち葉の道を渡り E03 冬で雪を渡る。",
            "section": "or4-08-s1",
            "location": "神殿跡とウーラ火山 G03",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd6.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "G03 秋で落ち葉の道を渡り E03 冬で雪を渡る",
                  "F03 からウーラ D01 へ行き溶岩の穴に爆弾を投げ、D02 から帰る"
                ]
              }
            ],
            "map": "oracles-s4"
          },
          {
            "id": "or4-08-02",
            "title": "壁を爆破して神殿跡を抜ける（かけら10）",
            "detail": "F02 の壁を爆破。",
            "section": "or4-08-s1",
            "location": "神殿跡とウーラ火山 F02",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd6.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "F02 の壁を爆破",
                  "G03 夏で H03 のツタを登り G02 の洞窟から E01 を経てウーラ A01 へ"
                ]
              }
            ],
            "map": "oracles-s4",
            "items": [
              {
                "id": "seasons-linked-h10",
                "qty": 1
              }
            ]
          },
          {
            "id": "or4-08-03",
            "title": "剣と盾のダンジョンへ",
            "detail": "ウーラ世界のA01で最後のダンジョンに入る。",
            "section": "or4-08-s1",
            "location": "神殿跡とウーラ火山 A01",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd6.html",
            "blocks": [
              {
                "type": "text",
                "html": "ウーラ世界のA01で最後のダンジョンに入る。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　ウーラ 23　A01・Lv8・剣と盾"
              }
            ],
            "map": "oracles-u"
          },
          {
            "id": "or4-08-04",
            "title": "ハイパーパチンコを取る",
            "detail": "B4 の像を撃つ。A3 の指輪はまだ取れない。A1 の敵を倒し、C1 の鍵ブロックの先から地下へ。",
            "section": "or4-08-s2",
            "location": "剣と盾のダンジョン",
            "flag": "item",
            "flags": [
              "item"
            ],
            "source": "https://i-njoy.net/zd7_d08.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 01〜18",
                "numbered": true,
                "items": [
                  "B4 の像を撃つ。A3 の指輪はまだ取れない。A1 の敵を倒し、C1 の鍵ブロックの先から地下へ。",
                  "地下 C6 の回転床で北、B6 に戻って再入室し南。C7 の像が動いてから階段へ。",
                  "1F D7 は磁力で壁越しに球をスイッチへ。地下 C7 → D7 の階段を上がり 1F C7 で道具。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "03"
                      },
                      {
                        "text": "1F B4"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "06"
                      },
                      {
                        "text": "1F A1"
                      },
                      {
                        "text": "落　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "11"
                      },
                      {
                        "text": "1F B6"
                      },
                      {
                        "text": "箱　コンパス"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "15"
                      },
                      {
                        "text": "1F D7"
                      },
                      {
                        "text": "箱　ダンジョンマップ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "18"
                      },
                      {
                        "text": "1F C7"
                      },
                      {
                        "text": "箱　ハイパーパチンコ"
                      }
                    ]
                  }
                ]
              }
            ],
            "items": [
              {
                "id": "d8",
                "qty": 1
              }
            ],
            "map": "oracles-d8"
          },
          {
            "id": "or4-08-04-key",
            "title": "像の指輪と鍵を回収し、氷を4か所に運ぶ",
            "detail": "D7 の橋を渡る。地下 C6 の回転床から D6 の鍵を取り、E6 で像3体を同時に撃つ。1F の鍵を取って地下へ。",
            "section": "or4-08-s2",
            "location": "大地の章 Lv8 剣と盾のダンジョン",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_d08.html",
            "blocks": [
              {
                "type": "list",
                "heading": "地図 19〜61",
                "numbered": true,
                "items": [
                  "D7 の橋を渡る。地下 C6 の回転床から D6 の鍵を取り、E6 で像3体を同時に撃つ。1F の鍵を取って地下へ。",
                  "中ボス後は F5 の燭台、1F F4 の氷。D1 で橋を架け C1 側から A3 に戻り像3体を撃って R17。",
                  "F3 のボス鍵を確保。D4 のフクロウ石右を爆破し、D3 で像の足跡を再現。魔法の氷は D5 → C3 → D3 → C5 の溶岩口へ。"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "順"
                      },
                      {
                        "text": "階・部屋"
                      },
                      {
                        "text": "回収"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "21"
                      },
                      {
                        "text": "B1F D6"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "25"
                      },
                      {
                        "text": "1F E6"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "31"
                      },
                      {
                        "text": "1F A3"
                      },
                      {
                        "text": "箱　ゆびわ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "35"
                      },
                      {
                        "text": "1F F3"
                      },
                      {
                        "text": "箱　ボス鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "38"
                      },
                      {
                        "text": "1F D3"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "41"
                      },
                      {
                        "text": "B1F D5"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "42"
                      },
                      {
                        "text": "B1F C5"
                      },
                      {
                        "text": "箱　爆弾10個"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "59"
                      },
                      {
                        "text": "1F F5"
                      },
                      {
                        "text": "箱　小鍵"
                      }
                    ]
                  }
                ]
              }
            ],
            "map": "oracles-d8"
          },
          {
            "id": "or4-08-05",
            "title": "メデロックを倒す",
            "detail": "サッサを撃って動きを止め、近づいて斬る。",
            "section": "or4-08-s2",
            "location": "剣と盾のダンジョン B1F D2",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_d08.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "サッサを撃って動きを止め、近づいて斬る",
                  "ビーム直前で止めたときは動き出す前に射線を外す"
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "倒したらハートの器を拾ってから、奥で8つ目のことわりを取ります。"
                  }
                ]
              }
            ],
            "enemies": [
              "boss-d8"
            ],
            "trophy": "or4-08-05-goal",
            "map": "oracles-d8"
          }
        ],
        "sections": [
          {
            "id": "or4-08-s1",
            "title": "神殿跡とウーラ火山",
            "note": "溶岩に爆弾を投げる。",
            "map": "oracles-s4"
          },
          {
            "id": "or4-08-s2",
            "title": "Lv8　剣と盾のダンジョン",
            "note": "部屋番号は出典のダンジョン地図に対応。地上の座標とは別に読む。",
            "map": "oracles-d8"
          }
        ]
      },
      {
        "chapterId": "or4-09",
        "title": "09　ゴルゴン城",
        "items": [
          {
            "id": "or4-09-01",
            "title": "メイプルの落とし物を拾う（かけら11）",
            "detail": "メイプルが落とすかけらを拾った。",
            "section": "or4-09-s1",
            "location": "かけらの照合",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd6.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "メイプルが落とすかけらを拾った",
                  "未取得なら敵を30体ずつ倒し出現場所を通る",
                  "R16 装備時は15体"
                ]
              }
            ],
            "map": "oracles-hc",
            "items": [
              {
                "id": "seasons-linked-h11",
                "qty": 1
              }
            ]
          },
          {
            "id": "or4-09-02",
            "title": "ガチャの実からかけらを取る（かけら12）",
            "detail": "ガチャの実からかけらを取得。",
            "section": "or4-09-s1",
            "location": "かけらの照合",
            "flag": "heart",
            "flags": [
              "heart",
              "item"
            ],
            "source": "https://i-njoy.net/zd7_cd6.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "ガチャの実からかけらを取得",
                  "12個とボスの器8個を確認",
                  "余った指輪は鑑定"
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　連動・山道 12　C03・高ランクの土"
              }
            ],
            "map": "oracles-hq",
            "items": [
              {
                "id": "seasons-linked-h12",
                "qty": 1
              }
            ]
          },
          {
            "id": "or4-09-03",
            "title": "城の前で合言葉10件を照合する",
            "detail": "特典10件を照合。",
            "section": "or4-09-s1",
            "location": "かけらの照合",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd6.html",
            "blocks": [
              {
                "type": "list",
                "heading": "手順",
                "numbered": true,
                "items": [
                  "特典10件を照合",
                  "未回収は城に入る前に済ませる"
                ]
              },
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "確認"
                      },
                      {
                        "text": "目標"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "剣・盾"
                      },
                      {
                        "text": "どちらもLv3"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "爆弾・木の実"
                      },
                      {
                        "text": "50個・各99個"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "小箱・ハート"
                      },
                      {
                        "text": "5枠・16個"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "道具"
                      },
                      {
                        "text": "ダイゴロン刀、ボムチュウ"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "指輪"
                      },
                      {
                        "text": "R34・48"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 3　I15・指輪鑑定屋"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-09-04",
            "title": "マカの実を持ってゴルゴン城へ",
            "detail": "J14でマカの実を受け取り、D01の城に入る。",
            "section": "or4-09-s2",
            "location": "ゴルゴン城 J14",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_cd6.html",
            "blocks": [
              {
                "type": "text",
                "html": "J14でマカの実を受け取り、D01の城に入る。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 31　D01・ゴルゴン城"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-09-05",
            "title": "ゴルゴンを倒す",
            "detail": "回転斬りを当てる。",
            "section": "or4-09-s2",
            "location": "ゴルゴン城",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_d09.html",
            "blocks": [
              {
                "type": "list",
                "heading": "形態ごとの戦い方",
                "numbered": true,
                "items": [
                  "回転斬りを当てる",
                  "ディンが盾になったら四季のロッドで離す",
                  "最後は手の甲から跳び、額の赤い核を斬る"
                ]
              }
            ],
            "enemies": [
              "d9"
            ],
            "trophy": "or4-09-05-goal",
            "map": "oracles-d9"
          },
          {
            "id": "or4-09-06",
            "title": "儀式の間へ進む",
            "detail": "目玉の視線が一つも向かない方向へ進み、二人の魔女の部屋に入る。",
            "section": "or4-09-s3",
            "location": "エンディング",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_07.html",
            "blocks": [
              {
                "type": "text",
                "html": "目玉の視線が一つも向かない方向へ進み、二人の魔女の部屋に入る。"
              }
            ],
            "map": "oracles-ritual"
          },
          {
            "id": "or4-09-07",
            "title": "ツインローバを倒す",
            "detail": "炎を氷の魔女へ、氷を炎の魔女へ剣で打ち返す。",
            "section": "or4-09-s3",
            "location": "儀式の間",
            "flag": "battle",
            "flags": [
              "battle"
            ],
            "source": "https://i-njoy.net/zd7_07.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "炎を氷の魔女へ、氷を炎の魔女へ剣で打ち返す",
                  "合体後は赤か青のときに斬る",
                  "二色に分かれたらハイパーパチンコで撃つ"
                ]
              }
            ],
            "enemies": [
              "twin"
            ],
            "map": "oracles-ritual"
          },
          {
            "id": "or4-09-08",
            "title": "ガノンを倒す",
            "detail": "マスターソードとジャンプ装備を用意する。",
            "section": "or4-09-s3",
            "location": "儀式の間",
            "flag": "battle",
            "flags": [
              "battle",
              "trophy"
            ],
            "source": "https://i-njoy.net/zd7_07.html",
            "blocks": [
              {
                "type": "list",
                "heading": "戦い方",
                "numbered": true,
                "items": [
                  "マスターソードとジャンプ装備を用意する",
                  "床を叩く瞬間に跳び、攻撃直後に切り込む",
                  "青い空間では上下左右の操作が逆になる"
                ]
              }
            ],
            "enemies": [
              "ganon"
            ],
            "trophy": "or4-09-08-goal",
            "map": "oracles-ritual"
          },
          {
            "id": "or4-09-09",
            "title": "エンディング後の合言葉を残す",
            "detail": "④の図鑑に全ての指輪を集める。",
            "section": "or4-09-s3",
            "location": "マカの木",
            "flag": "secret",
            "flags": [
              "secret"
            ],
            "source": "https://i-njoy.net/zd7_02.html",
            "blocks": [
              {
                "type": "text",
                "html": "④の図鑑に全ての指輪を集める。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 3　I15・指輪鑑定屋"
              }
            ],
            "map": "oracles-h"
          }
        ],
        "sections": [
          {
            "id": "or4-09-s1",
            "title": "かけらの照合",
            "note": "メイプルの落とし物を拾う。",
            "map": "oracles-hc"
          },
          {
            "id": "or4-09-s2",
            "title": "ゴルゴン城",
            "note": "マカの実を持ってゴルゴン城へ。",
            "map": "oracles-h"
          },
          {
            "id": "or4-09-s3",
            "title": "エンディング",
            "note": "儀式の間へ進む。",
            "map": "oracles-ritual"
          }
        ]
      },
      {
        "chapterId": "or4-10",
        "title": "完全クリアの照合",
        "items": [
          {
            "id": "or4-10-01",
            "title": "①と②の両方に特典を反映する",
            "detail": "①②の特典が双方に反映。剣・盾Lv3、爆弾50、木の実99、小箱5枠、器、ダイゴロン刀、ボムチュウ、R20・22。",
            "section": "or4-10-s1",
            "location": "最終確認",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_06.html",
            "blocks": [
              {
                "type": "text",
                "html": "①②の特典が双方に反映。剣・盾Lv3、爆弾50、木の実99、小箱5枠、器、ダイゴロン刀、ボムチュウ、R20・22。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 2　I06・鑑定屋"
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or4-10-02",
            "title": "③と④の特典を照合する",
            "detail": "③④も同じ強化を確認。指輪報酬は R34・48。両方の連動データでハート16個を確認。",
            "section": "or4-10-s1",
            "location": "最終確認",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_06.html",
            "blocks": [
              {
                "type": "text",
                "html": "③④も同じ強化を確認。指輪報酬は R34・48。両方の連動データでハート16個を確認。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 3　I15・指輪鑑定屋"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-10-03",
            "title": "子どもの成長と勇者の洞窟を確認する",
            "detail": "ペック夫妻の子どもの成長を連動先で確認。両方の勇者の洞窟を踏破し R04・07 を取得。",
            "section": "or4-10-s1",
            "location": "最終確認",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_06.html",
            "blocks": [
              {
                "type": "text",
                "html": "ペック夫妻の子どもの成長を連動先で確認。両方の勇者の洞窟を踏破し R04・07 を取得。"
              }
            ],
            "map": "oracles-d10"
          },
          {
            "id": "or4-10-04",
            "title": "指輪を④に集める",
            "detail": "未取得の抽選指輪を回収して鑑定。最後に最新の指輪の合言葉を使い④の図鑑に集約。各番号を下で照合。",
            "section": "or4-10-s1",
            "location": "最終確認",
            "flag": "story",
            "flags": [
              "story"
            ],
            "source": "https://i-njoy.net/zd7_06.html",
            "blocks": [
              {
                "type": "text",
                "html": "未取得の抽選指輪を回収して鑑定。最後に最新の指輪の合言葉を使い④の図鑑に集約。各番号を下で照合。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 3　I15・指輪鑑定屋"
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-10-05",
            "title": "不足した番号だけ取りに戻る",
            "detail": "固定入手を先に確かめ、最後にランダム入手の指輪を揃える。",
            "section": "or4-10-s2",
            "location": "鑑定屋",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_13.html",
            "blocks": [
              {
                "type": "table",
                "rows": [
                  {
                    "cells": [
                      {
                        "text": "番号"
                      },
                      {
                        "text": "条件"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "R53・54"
                      },
                      {
                        "text": "敵1,000体・累計10,000ルピー"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "R56・57"
                      },
                      {
                        "text": "看板100枚・鑑定100個"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "抽選1〜3"
                      },
                      {
                        "text": "通常の土・宝箱ゲームなど"
                      }
                    ]
                  },
                  {
                    "cells": [
                      {
                        "text": "抽選4〜5"
                      },
                      {
                        "text": "大地C03・I04、昔K13、②の今H14"
                      }
                    ]
                  }
                ]
              },
              {
                "type": "container",
                "bg": "#e5f4ff",
                "border": "#1677a8",
                "pad": 12,
                "children": [
                  {
                    "type": "text",
                    "html": "<b>TIPS</b>"
                  },
                  {
                    "type": "text",
                    "html": "R10とR42は高ランクの土を優先。実を採ってから鑑定をやり直しても中身は変わりません。"
                  }
                ]
              },
              {
                "type": "text",
                "html": "<b>地図</b>　連動・山道 12　C03・高ランクの土"
              }
            ],
            "map": "oracles-hq"
          },
          {
            "id": "or4-10-06",
            "title": "R01　であいのゆびわ",
            "detail": "鑑定屋の初回。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　鑑定屋の初回"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 3　I15・指輪鑑定屋"
              }
            ],
            "items": [
              {
                "id": "r01",
                "qty": 1
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-10-07",
            "title": "R02　力のゆびわL-1",
            "detail": "大地7・時空1。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　大地7・時空1"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              }
            ],
            "items": [
              {
                "id": "r02",
                "qty": 1
              }
            ],
            "map": "oracles-d7"
          },
          {
            "id": "or4-10-08",
            "title": "R03　力のゆびわL-2",
            "detail": "昔 ミカヅキ島でフック。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　昔 ミカヅキ島でフック"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              }
            ],
            "items": [
              {
                "id": "r03",
                "qty": 1
              }
            ],
            "map": "oracles-p"
          },
          {
            "id": "or4-10-09",
            "title": "R04　力のゆびわL-3",
            "detail": "④ 勇者の洞窟。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　④ 勇者の洞窟"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              }
            ],
            "items": [
              {
                "id": "r04",
                "qty": 1
              }
            ],
            "map": "oracles-d10"
          },
          {
            "id": "or4-10-10",
            "title": "R05　まもりのゆびわL-1",
            "detail": "今 ゴロゴロ山の要塞下。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　今 ゴロゴロ山の要塞下"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 24　J01・ボスブリン要塞"
              }
            ],
            "items": [
              {
                "id": "r05",
                "qty": 1
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or4-10-11",
            "title": "R06　まもりのゆびわL-2",
            "detail": "大地 ゴロン山。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　大地 ゴロン山"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　連動・山道 24　J02・指輪の小箱"
              }
            ],
            "items": [
              {
                "id": "r06",
                "qty": 1
              }
            ],
            "map": "oracles-hq"
          },
          {
            "id": "or4-10-12",
            "title": "R07　まもりのゆびわL-3",
            "detail": "② 勇者の洞窟。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　② 勇者の洞窟"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              }
            ],
            "items": [
              {
                "id": "r07",
                "qty": 1
              }
            ],
            "map": "oracles-j10"
          },
          {
            "id": "or4-10-13",
            "title": "R08　あかいゆびわ",
            "detail": "大地 金の魔物4体。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　大地 金の魔物4体"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地の収集 16　G11・夏・金の魔物の報酬"
              }
            ],
            "items": [
              {
                "id": "r08",
                "qty": 1
              }
            ],
            "map": "oracles-hc"
          },
          {
            "id": "or4-10-14",
            "title": "R09　あおいゆびわ",
            "detail": "昔 N07 青い像。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　昔 N07 青い像"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔の収集 19　N07・青い像・R09"
              }
            ],
            "items": [
              {
                "id": "r09",
                "qty": 1
              }
            ],
            "map": "oracles-pc"
          },
          {
            "id": "or4-10-15",
            "title": "R10　みどりのゆびわ",
            "detail": "抽選5。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　抽選5"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　連動・山道 12　C03・高ランクの土"
              }
            ],
            "items": [
              {
                "id": "r10",
                "qty": 1
              }
            ],
            "map": "oracles-hq"
          },
          {
            "id": "or4-10-16",
            "title": "R11　あくまのゆびわ",
            "detail": "抽選1。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　抽選1"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              }
            ],
            "items": [
              {
                "id": "r11",
                "qty": 1
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-10-17",
            "title": "R12　たつじんのゆびわ",
            "detail": "抽選4。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　抽選4"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              }
            ],
            "items": [
              {
                "id": "r12",
                "qty": 1
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-10-18",
            "title": "R13　火ヤクのゆびわ",
            "detail": "大地 西の海岸。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　大地 西の海岸"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　連動・山道 10　C14・図書館の伝言"
              }
            ],
            "items": [
              {
                "id": "r13",
                "qty": 1
              }
            ],
            "map": "oracles-hq"
          },
          {
            "id": "or4-10-19",
            "title": "R14　ブーメランのゆびわL-1",
            "detail": "大地 サマサ砂漠。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　大地 サマサ砂漠"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 27　P12・ガイコツ"
              }
            ],
            "items": [
              {
                "id": "r14",
                "qty": 1
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-10-20",
            "title": "R15　アドバンスゆびわ「時空」",
            "detail": "昔 I06 GBA。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "optional",
            "flags": [
              "optional"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　昔 I06 GBA"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔の収集 5　I06・マト当て・限定ショップ"
              }
            ],
            "items": [
              {
                "id": "r15",
                "qty": 1
              }
            ],
            "map": "oracles-pc"
          },
          {
            "id": "or4-10-21",
            "title": "R16　メイプルのゆびわ",
            "detail": "抽選2・メイプル用。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　抽選2・メイプル用"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              }
            ],
            "items": [
              {
                "id": "r16",
                "qty": 1
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-10-22",
            "title": "R17　ふんばりのゆびわ",
            "detail": "大地8。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　大地8"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              }
            ],
            "items": [
              {
                "id": "r17",
                "qty": 1
              }
            ],
            "map": "oracles-d8"
          },
          {
            "id": "or4-10-23",
            "title": "R18　サッサのゆびわ",
            "detail": "あらしの海 水中。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　あらしの海 水中"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 32　H14・あらしの海・②"
              }
            ],
            "items": [
              {
                "id": "r18",
                "qty": 1
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or4-10-24",
            "title": "R19　ポイポイゆびわ",
            "detail": "人魚の洞窟付近の水中。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　人魚の洞窟付近の水中"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 28　M04・Lv6・人魚の洞窟"
              }
            ],
            "items": [
              {
                "id": "r19",
                "qty": 1
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or4-10-25",
            "title": "R20　ハートのゆびわL-1",
            "detail": "② 大妖精。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　② 大妖精"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　ウーラ 3　J01・四季の神殿"
              }
            ],
            "items": [
              {
                "id": "r20",
                "qty": 1
              }
            ],
            "map": "oracles-u"
          },
          {
            "id": "or4-10-26",
            "title": "R21　ハートのゆびわL-2",
            "detail": "抽選3。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　抽選3"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              }
            ],
            "items": [
              {
                "id": "r21",
                "qty": 1
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-10-27",
            "title": "R22　スイスイゆびわ",
            "detail": "② すもぐり名人。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　② すもぐり名人"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　連動・山道 18　N06・すもぐり名人"
              }
            ],
            "items": [
              {
                "id": "r22",
                "qty": 1
              }
            ],
            "map": "oracles-hq"
          },
          {
            "id": "or4-10-28",
            "title": "R23　はやてのゆびわ",
            "detail": "抽選4。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　抽選4"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              }
            ],
            "items": [
              {
                "id": "r23",
                "qty": 1
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-10-29",
            "title": "R24　ひかりのゆびわL-1",
            "detail": "ヌーン高原の洞窟。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　ヌーン高原の洞窟"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 19　F03・橋の工事現場"
              }
            ],
            "items": [
              {
                "id": "r24",
                "qty": 1
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or4-10-30",
            "title": "R25　ひかりのゆびわL-2",
            "detail": "昔 レンヌ射的350点以上の候補。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　昔 レンヌ射的350点以上の候補"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔の収集 5　I06・マト当て・限定ショップ"
              }
            ],
            "items": [
              {
                "id": "r25",
                "qty": 1
              }
            ],
            "map": "oracles-pc"
          },
          {
            "id": "or4-10-31",
            "title": "R26　ダブルボムのゆびわ",
            "detail": "昔 ゴロンダンス最高ランクの候補。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　昔 ゴロンダンス最高ランクの候補"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔 26　M04・Lv6・人魚の洞窟"
              }
            ],
            "items": [
              {
                "id": "r26",
                "qty": 1
              }
            ],
            "map": "oracles-p"
          },
          {
            "id": "or4-10-32",
            "title": "R27　やすらぎのゆびわ・みどり",
            "detail": "今 町長宅でフック。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　今 町長宅でフック"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今の収集 9　H06・プレン町長宅"
              }
            ],
            "items": [
              {
                "id": "r27",
                "qty": 1
              }
            ],
            "map": "oracles-nc"
          },
          {
            "id": "or4-10-33",
            "title": "R28　やすらぎのゆびわ・あお",
            "detail": "ゾーラの里北の青い像。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　ゾーラの里北の青い像"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 29　B11・ゾーラ宮殿"
              }
            ],
            "items": [
              {
                "id": "r28",
                "qty": 1
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or4-10-34",
            "title": "R29　やすらぎのゆびわ・きいろ",
            "detail": "アンビ宮殿北東。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　アンビ宮殿北東"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔の収集 17　H03・隠し通路"
              }
            ],
            "items": [
              {
                "id": "r29",
                "qty": 1
              }
            ],
            "map": "oracles-pc"
          },
          {
            "id": "or4-10-35",
            "title": "R30　やすらぎのゆびわ・あか",
            "detail": "ゴロゴロ山 宝掘り。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　ゴロゴロ山 宝掘り"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 27　N02・トロッコ射的"
              }
            ],
            "items": [
              {
                "id": "r30",
                "qty": 1
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or4-10-36",
            "title": "R31　聖なるゆびわ・みどり",
            "detail": "妖精の森南 ゾーラ側から。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　妖精の森南 ゾーラ側から"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 31　A10・Lv7・ジャブジャブ様"
              }
            ],
            "items": [
              {
                "id": "r31",
                "qty": 1
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or4-10-37",
            "title": "R32　聖なるゆびわ・あお",
            "detail": "昔 レンヌ射的の候補。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　昔 レンヌ射的の候補"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　昔の収集 5　I06・マト当て・限定ショップ"
              }
            ],
            "items": [
              {
                "id": "r32",
                "qty": 1
              }
            ],
            "map": "oracles-pc"
          },
          {
            "id": "or4-10-38",
            "title": "R33　聖なるゆびわ・あか",
            "detail": "ゾーラ海 水中でフック。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　ゾーラ海 水中でフック"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 29　B11・ゾーラ宮殿"
              }
            ],
            "items": [
              {
                "id": "r33",
                "qty": 1
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or4-10-39",
            "title": "R34　カンジキゆびわ",
            "detail": "④ ママム・ヤン。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　④ ママム・ヤン"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 18　G07・ママム・ヤン"
              }
            ],
            "items": [
              {
                "id": "r34",
                "qty": 1
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or4-10-40",
            "title": "R35　ロックちょうのゆびわ",
            "detail": "抽選2。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　抽選2"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              }
            ],
            "items": [
              {
                "id": "r35",
                "qty": 1
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-10-41",
            "title": "R36　りゅうさのゆびわ",
            "detail": "大地 ボクシング場南西。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　大地 ボクシング場南西"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 9　I08・ボクシング場"
              }
            ],
            "items": [
              {
                "id": "r36",
                "qty": 1
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-10-42",
            "title": "R37　しあわせのゆびわ・あか",
            "detail": "抽選3。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　抽選3"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              }
            ],
            "items": [
              {
                "id": "r37",
                "qty": 1
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-10-43",
            "title": "R38　しあわせのゆびわ・あお",
            "detail": "連動の姫救出。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　連動の姫救出"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 16　G08・姫の救出・②"
              }
            ],
            "items": [
              {
                "id": "r38",
                "qty": 1
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or4-10-44",
            "title": "R39　しあわせのゆびわ・きいろ",
            "detail": "今 ゴロン洞窟。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　今 ゴロン洞窟"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 24　J01・ボスブリン要塞"
              }
            ],
            "items": [
              {
                "id": "r39",
                "qty": 1
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or4-10-45",
            "title": "R40　しあわせのゆびわ・みどり",
            "detail": "大地 春バナナ下。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　大地 春バナナ下"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　連動・山道 25　P01・春バナナ"
              }
            ],
            "items": [
              {
                "id": "r40",
                "qty": 1
              }
            ],
            "map": "oracles-hq"
          },
          {
            "id": "or4-10-46",
            "title": "R41　はっけんのゆびわ",
            "detail": "大地1・時空1。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　大地1・時空1"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              }
            ],
            "items": [
              {
                "id": "r41",
                "qty": 1
              }
            ],
            "map": "oracles-d1"
          },
          {
            "id": "or4-10-47",
            "title": "R42　ブーメランのゆびわL-2",
            "detail": "抽選5。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　抽選5"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　連動・山道 13　I04・高ランクの土"
              }
            ],
            "items": [
              {
                "id": "r42",
                "qty": 1
              }
            ],
            "map": "oracles-hq"
          },
          {
            "id": "or4-10-48",
            "title": "R43　オクタのゆびわ",
            "detail": "大地 ホロドラム平原。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　大地 ホロドラム平原"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 9　I08・ボクシング場"
              }
            ],
            "items": [
              {
                "id": "r43",
                "qty": 1
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-10-49",
            "title": "R44　モリブリンのゆびわ",
            "detail": "大地 蛇のなきがら東。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　大地 蛇のなきがら東"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 8　N09・Lv2・蛇のなきがら"
              }
            ],
            "items": [
              {
                "id": "r44",
                "qty": 1
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-10-50",
            "title": "R45　ライクのゆびわ",
            "detail": "時空7。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　時空7"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              }
            ],
            "items": [
              {
                "id": "r45",
                "qty": 1
              }
            ],
            "map": "oracles-j7"
          },
          {
            "id": "or4-10-51",
            "title": "R46　ウーラのゆびわ",
            "detail": "大地 タロンの洞窟。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　大地 タロンの洞窟"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地の収集 27　L02・キノコ"
              }
            ],
            "items": [
              {
                "id": "r46",
                "qty": 1
              }
            ],
            "map": "oracles-hc"
          },
          {
            "id": "or4-10-52",
            "title": "R47　しょだいのゆびわ",
            "detail": "抽選4。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　抽選4"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              }
            ],
            "items": [
              {
                "id": "r47",
                "qty": 1
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-10-53",
            "title": "R48　剣聖のゆびわ",
            "detail": "④ プレン町長。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　④ プレン町長"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今の収集 9　H06・プレン町長宅"
              }
            ],
            "items": [
              {
                "id": "r48",
                "qty": 1
              }
            ],
            "map": "oracles-nc"
          },
          {
            "id": "or4-10-54",
            "title": "R49　花火しのゆびわ",
            "detail": "抽選4。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　抽選4"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              }
            ],
            "items": [
              {
                "id": "r49",
                "qty": 1
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-10-55",
            "title": "R50　ビームのゆびわ",
            "detail": "抽選4。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　抽選4"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              }
            ],
            "items": [
              {
                "id": "r50",
                "qty": 1
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-10-56",
            "title": "R51　もろはのゆびわ",
            "detail": "抽選4。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　抽選4"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              }
            ],
            "items": [
              {
                "id": "r51",
                "qty": 1
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-10-57",
            "title": "R52　アドバンスゆびわ「大地」",
            "detail": "大地 F13 GBA。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "optional",
            "flags": [
              "optional"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　大地 F13 GBA"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　連動・山道 1　F13・ショップアドバンス"
              }
            ],
            "items": [
              {
                "id": "r52",
                "qty": 1
              }
            ],
            "map": "oracles-hq"
          },
          {
            "id": "or4-10-58",
            "title": "R53　まものキラーのゆびわ",
            "detail": "敵1,000体で鑑定屋。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　敵1,000体で鑑定屋"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 3　I15・指輪鑑定屋"
              }
            ],
            "items": [
              {
                "id": "r53",
                "qty": 1
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-10-59",
            "title": "R54　だいふごうのゆびわ",
            "detail": "累計10,000ルピーで鑑定屋。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　累計10,000ルピーで鑑定屋"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 3　I15・指輪鑑定屋"
              }
            ],
            "items": [
              {
                "id": "r54",
                "qty": 1
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-10-60",
            "title": "R55　クリアのゆびわ",
            "detail": "③ 開始時。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　③ 開始時"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 2　I06・鑑定屋"
              }
            ],
            "items": [
              {
                "id": "r55",
                "qty": 1
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or4-10-61",
            "title": "R56　かんばんのゆびわ",
            "detail": "大地 看板100枚でウーラへ。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　大地 看板100枚でウーラへ"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              }
            ],
            "items": [
              {
                "id": "r56",
                "qty": 1
              }
            ],
            "map": "oracles-u"
          },
          {
            "id": "or4-10-62",
            "title": "R57　かんてい100ゆびわ",
            "detail": "鑑定100個。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　鑑定100個"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　大地 3　I15・指輪鑑定屋"
              }
            ],
            "items": [
              {
                "id": "r57",
                "qty": 1
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-10-63",
            "title": "R58　ウィスプのゆびわ",
            "detail": "抽選2。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　抽選2"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              }
            ],
            "items": [
              {
                "id": "r58",
                "qty": 1
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-10-64",
            "title": "R59　ガチャのゆびわ",
            "detail": "抽選3・栽培用。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　抽選3・栽培用"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              }
            ],
            "items": [
              {
                "id": "r59",
                "qty": 1
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-10-65",
            "title": "R60　あんしんのゆびわ",
            "detail": "抽選3。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　抽選3"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              }
            ],
            "items": [
              {
                "id": "r60",
                "qty": 1
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-10-66",
            "title": "R61　ゾーラのゆびわ",
            "detail": "抽選2。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　抽選2"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              }
            ],
            "items": [
              {
                "id": "r61",
                "qty": 1
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-10-67",
            "title": "R62　コブシのゆびわ",
            "detail": "抽選2。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　抽選2"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              }
            ],
            "items": [
              {
                "id": "r62",
                "qty": 1
              }
            ],
            "map": "oracles-h"
          },
          {
            "id": "or4-10-68",
            "title": "R63　きまぐれのゆびわ",
            "detail": "ゾーラ海南東。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　ゾーラ海南東"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              },
              {
                "type": "text",
                "html": "<b>地図</b>　今 29　B11・ゾーラ宮殿"
              }
            ],
            "items": [
              {
                "id": "r63",
                "qty": 1
              }
            ],
            "map": "oracles-n"
          },
          {
            "id": "or4-10-69",
            "title": "R64　１ダメージゆびわ",
            "detail": "抽選3。",
            "section": "or4-10-s2",
            "location": "指輪図鑑",
            "flag": "ring",
            "flags": [
              "ring"
            ],
            "source": "https://i-njoy.net/zd7_08.html",
            "blocks": [
              {
                "type": "text",
                "html": "入手の目安　抽選3"
              },
              {
                "type": "text",
                "html": "鑑定後、④の指輪図鑑で番号を照合します。"
              }
            ],
            "items": [
              {
                "id": "r64",
                "qty": 1
              }
            ],
            "map": "oracles-h"
          }
        ],
        "sections": [
          {
            "id": "or4-10-s1",
            "title": "4データを照合",
            "note": "ゲームを切り替える前に、どのセーブ枠の続きか確認する。",
            "map": "oracles-n"
          },
          {
            "id": "or4-10-s2",
            "title": "指輪を番号順に照合",
            "note": "未鑑定は数えない。GBA限定2種が入手できない場合は2行を任意扱いとする。",
            "map": "oracles-hq"
          }
        ]
      }
    ]
  },
  "catalogs": {
    "quests": {
      "title": "合言葉",
      "lead": "連動先で聞き、先の章のクリアデータで達成。指輪以外は返事をフロルへ。",
      "items": [
        {
          "id": "or2-01-08-q",
          "name": "墓の地下でギーニを数える",
          "detail": "今 N06 のギーニ → ① A15 の花のない墓の地下。多い色を当てて器を入手。",
          "client": "今 N06 のギーニ ",
          "place": "墓地の帰り道 今 N06",
          "when": "② 時空・連動 第1章",
          "condition": "先の章のクリアファイルを残す",
          "clear": "ハートの器",
          "steps": [
            "今 N06 のギーニ ",
            " ① A15 の花のない墓の地下。多い色を当てて器を入手。",
            "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
          ],
          "rewards": [
            {
              "mode": "②",
              "reward": "ハートの器"
            }
          ],
          "card": "or2-01-08",
          "map": "oracles-nc"
        },
        {
          "id": "or2-02-05-q",
          "name": "木の実を満タンにしてデクナッツへ",
          "detail": "昔 A10 デクナッツ → ① J08 の洞窟。木の実全種を満タンにして袋を強化。",
          "client": "昔 A10 デクナッツ ",
          "place": "昔のレンヌ村 昔 A10",
          "when": "② 時空・連動 第2章",
          "condition": "先の章のクリアファイルを残す",
          "clear": "木の実ぶくろ",
          "steps": [
            "昔 A10 デクナッツ ",
            " ① J08 の洞窟。木の実全種を満タンにして袋を強化。",
            "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
          ],
          "rewards": [
            {
              "mode": "②",
              "reward": "木の実ぶくろ"
            }
          ],
          "card": "or2-02-05",
          "map": "oracles-pc"
        },
        {
          "id": "or2-03-02-q",
          "name": "ルール村長に小箱を広げてもらう",
          "detail": "今 H06 町長宅の老女 → ① I13 ルール村長で小箱強化。",
          "client": "今 H06 町長宅の老女 ",
          "place": "シバールの墓と南の海岸 今 H06",
          "when": "② 時空・連動 第3章",
          "condition": "先の章のクリアファイルを残す",
          "clear": "指輪の小箱",
          "steps": [
            "今 H06 町長宅の老女 ",
            " ① I13 ルール村長で小箱強化。",
            "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
          ],
          "rewards": [
            {
              "mode": "②",
              "reward": "指輪の小箱"
            }
          ],
          "card": "or2-03-02",
          "map": "oracles-nc"
        },
        {
          "id": "or2-03-04-q",
          "name": "海賊にクズ鉄777個を見せる",
          "detail": "昔 G10 の少女 → ①ウーラ C08 の船員へ。クズ鉄が777個の状態で爆弾強化。",
          "client": "昔 G10 の少女 ",
          "place": "シバールの墓と南の海岸 昔 G10",
          "when": "② 時空・連動 第3章",
          "condition": "先の章のクリアファイルを残す",
          "clear": "爆弾",
          "steps": [
            "昔 G10 の少女 ",
            " ①ウーラ C08 の船員へ。クズ鉄が777個の状態で爆弾強化。",
            "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
          ],
          "rewards": [
            {
              "mode": "②",
              "reward": "爆弾"
            }
          ],
          "card": "or2-03-04",
          "map": "oracles-pc"
        },
        {
          "id": "or2-04-04-q",
          "name": "四季の神殿で大妖精に会う",
          "detail": "今 D09 洞窟跡の大妖精 → ①ウーラ J01 の滝の裏で R20。鑑定後転送。",
          "client": "今 D09 洞窟跡の大妖精 ",
          "place": "妖精の森 今 D09",
          "when": "② 時空・連動 第4章",
          "condition": "先の章のクリアファイルを残す",
          "clear": "R20 ハートのゆびわL-1",
          "steps": [
            "今 D09 洞窟跡の大妖精 ",
            " ①ウーラ J01 の滝の裏で R20。鑑定後転送。",
            "鑑定してから赤いヘビで指輪を転送。"
          ],
          "rewards": [
            {
              "mode": "②",
              "reward": "R20 ハートのゆびわL-1"
            }
          ],
          "card": "or2-04-04",
          "map": "oracles-nc"
        },
        {
          "id": "or2-05-01-q",
          "name": "時計屋の裏で12体倒す",
          "detail": "今 I08 の老女 → ①時計屋裏の地下。30秒で12体を倒して剣を強化。",
          "client": "今 I08 の老女 ",
          "place": "レンヌ南 今 I08",
          "when": "② 時空・連動 第5章",
          "condition": "先の章のクリアファイルを残す",
          "clear": "剣",
          "steps": [
            "今 I08 の老女 ",
            " ①時計屋裏の地下。30秒で12体を倒して剣を強化。",
            "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
          ],
          "rewards": [
            {
              "mode": "②",
              "reward": "剣"
            }
          ],
          "card": "or2-05-01",
          "map": "oracles-nc"
        },
        {
          "id": "or2-06-01-q",
          "name": "ダイゴロンに伝言を届ける",
          "detail": "今 L01 のゴロン → ① I01 ダイゴロン。つぼ入手済みならダイゴロン刀を受領。",
          "client": "今 L01 のゴロン ",
          "place": "ゴロンの洞窟 今 L01",
          "when": "② 時空・連動 第6章",
          "condition": "先の章のクリアファイルを残す",
          "clear": "ダイゴロン刀",
          "steps": [
            "今 L01 のゴロン ",
            " ① I01 ダイゴロン。つぼ入手済みならダイゴロン刀を受領。",
            "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
          ],
          "rewards": [
            {
              "mode": "②",
              "reward": "ダイゴロン刀"
            }
          ],
          "card": "or2-06-01",
          "map": "oracles-nc"
        },
        {
          "id": "or2-06-03-q",
          "name": "鍛冶屋で盾を強化する",
          "detail": "昔 N03 のウーラ → ①ウーラ D04 の鍛冶屋。カタイ鉄を持たずに盾を強化。",
          "client": "昔 N03 のウーラ ",
          "place": "ゴロゴロ山の遊び場 昔 N03",
          "when": "② 時空・連動 第6章",
          "condition": "先の章のクリアファイルを残す",
          "clear": "盾",
          "steps": [
            "昔 N03 のウーラ ",
            " ①ウーラ D04 の鍛冶屋。カタイ鉄を持たずに盾を強化。",
            "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
          ],
          "rewards": [
            {
              "mode": "②",
              "reward": "盾"
            }
          ],
          "card": "or2-06-03",
          "map": "oracles-pc"
        },
        {
          "id": "or2-06-05-q",
          "name": "ブーメランで草を刈る",
          "detail": "今 N02 東の洞窟のウーラ → ①ウーラ E01 で草刈り。ボムチュウを受領。",
          "client": "今 N02 東の洞窟のウーラ ",
          "place": "ゴロゴロ山の遊び場 今 N02",
          "when": "② 時空・連動 第6章",
          "condition": "先の章のクリアファイルを残す",
          "clear": "ボムチュウ",
          "steps": [
            "今 N02 東の洞窟のウーラ ",
            " ①ウーラ E01 で草刈り。ボムチュウを受領。",
            "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
          ],
          "rewards": [
            {
              "mode": "②",
              "reward": "ボムチュウ"
            }
          ],
          "card": "or2-06-05",
          "map": "oracles-nc"
        },
        {
          "id": "or2-07-06-q",
          "name": "すもぐり名人の水路を抜ける",
          "detail": "今 A11 弟子 → ① N06 のすもぐり名人。30秒以内に水路を抜け R22 を転送。",
          "client": "今 A11 弟子 ",
          "place": "ゾーラの里とメガネ島 今 A11",
          "when": "② 時空・連動 第7章",
          "condition": "先の章のクリアファイルを残す",
          "clear": "R22 スイスイゆびわ",
          "steps": [
            "今 A11 弟子 ",
            " ① N06 のすもぐり名人。30秒以内に水路を抜け R22 を転送。",
            "鑑定してから赤いヘビで指輪を転送。"
          ],
          "rewards": [
            {
              "mode": "②",
              "reward": "R22 スイスイゆびわ"
            }
          ],
          "card": "or2-07-06",
          "map": "oracles-nc"
        },
        {
          "id": "or4-01-03-q",
          "name": "噴水の少女から器の話を聞く",
          "detail": "噴水 H15 の少女 → ③今 A08 のヤンチャ妖精。器を受け取り、返事を④のフロルへ。",
          "client": "噴水 H15 の少女 ",
          "place": "ホロン村 H15",
          "when": "④ 大地・連動 第1章",
          "condition": "先の章のクリアファイルを残す",
          "clear": "ハートの器",
          "steps": [
            "噴水 H15 の少女 ",
            " ③今 A08 のヤンチャ妖精。器を受け取り、返事を④のフロルへ。",
            "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
          ],
          "rewards": [
            {
              "mode": "④",
              "reward": "ハートの器"
            }
          ],
          "card": "or4-01-03",
          "map": "oracles-hq"
        },
        {
          "id": "or4-02-06-q",
          "name": "チンクルに袋を大きくしてもらう",
          "detail": "O09 の水に面した洞窟 → ③今 J08 のチンクルで袋強化。",
          "client": "O09 の水に面した洞窟 ",
          "place": "ウィンタの森 O09",
          "when": "④ 大地・連動 第2章",
          "condition": "先の章のクリアファイルを残す",
          "clear": "木の実ぶくろ",
          "steps": [
            "O09 の水に面した洞窟 ",
            " ③今 J08 のチンクルで袋強化。",
            "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
          ],
          "rewards": [
            {
              "mode": "④",
              "reward": "木の実ぶくろ"
            }
          ],
          "card": "or4-02-06",
          "map": "oracles-hq"
        },
        {
          "id": "or4-02-07-q",
          "name": "双子に小箱を広げてもらう",
          "detail": "P08 の少女 → ③昔 D02 の双子。小箱を強化。",
          "client": "P08 の少女 ",
          "place": "ウィンタの森 P08",
          "when": "④ 大地・連動 第2章",
          "condition": "先の章のクリアファイルを残す",
          "clear": "指輪の小箱",
          "steps": [
            "P08 の少女 ",
            " ③昔 D02 の双子。小箱を強化。",
            "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
          ],
          "rewards": [
            {
              "mode": "④",
              "reward": "指輪の小箱"
            }
          ],
          "card": "or4-02-07",
          "map": "oracles-hq"
        },
        {
          "id": "or4-03-03-q",
          "name": "ママム・ヤンの犬を捜す",
          "detail": "開門直後 C07 の母親 → ③今 G07 のママム・ヤン。犬を探して R34。指輪を転送。",
          "client": "開門直後 C07 の母親 ",
          "place": "ホロドラム平原 C07",
          "when": "④ 大地・連動 第3章",
          "condition": "先の章のクリアファイルを残す",
          "clear": "R34 カンジキゆびわ",
          "steps": [
            "開門直後 C07 の母親 ",
            " ③今 G07 のママム・ヤン。犬を探して R34。指輪を転送。",
            "鑑定してから赤いヘビで指輪を転送。"
          ],
          "rewards": [
            {
              "mode": "④",
              "reward": "R34 カンジキゆびわ"
            }
          ],
          "card": "or4-03-03",
          "map": "oracles-hq"
        },
        {
          "id": "or4-04-03-q",
          "name": "要塞跡でブタブリンに会う",
          "detail": "P07 の家に入ってから L06 の跡地へ戻る。ブタブリン → ③今 N12 の流しトカゲで爆弾強化。",
          "client": "P07 の家に入ってから L06 の跡地へ戻る。ブタブリン ",
          "place": "水びたしの村 P07",
          "when": "④ 大地・連動 第4章",
          "condition": "先の章のクリアファイルを残す",
          "clear": "爆弾",
          "steps": [
            "P07 の家に入ってから L06 の跡地へ戻る。ブタブリン ",
            " ③今 N12 の流しトカゲで爆弾強化。",
            "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
          ],
          "rewards": [
            {
              "mode": "④",
              "reward": "爆弾"
            }
          ],
          "card": "or4-04-03",
          "map": "oracles-hq"
        },
        {
          "id": "or4-04-06-q",
          "name": "ゴロン長老のマト当てで300点",
          "detail": "つぼ入手後 I02 の赤いゴロン → ③昔 N02 の長老。マト当て300点でダイゴロン刀。",
          "client": "つぼ入手後 I02 の赤いゴロン ",
          "place": "お宝の森とゴロン山 I02",
          "when": "④ 大地・連動 第4章",
          "condition": "先の章のクリアファイルを残す",
          "clear": "ダイゴロン刀",
          "steps": [
            "つぼ入手後 I02 の赤いゴロン ",
            " ③昔 N02 の長老。マト当て300点でダイゴロン刀。",
            "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
          ],
          "rewards": [
            {
              "mode": "④",
              "reward": "ダイゴロン刀"
            }
          ],
          "card": "or4-04-06",
          "map": "oracles-hq"
        },
        {
          "id": "or4-04-08-q",
          "name": "海ゾーラの伝言で剣を強化する",
          "detail": "E14 勇者の洞窟の部屋 F6 まで進み、海ゾーラ → ③今 B11 キングゾーラで剣強化。最奥は羽根の強化後に回す。",
          "client": "E14 勇者の洞窟の部屋 F6 まで進み、海ゾーラ ",
          "place": "村と沼の寄り道 E14",
          "when": "④ 大地・連動 第4章",
          "condition": "先の章のクリアファイルを残す",
          "clear": "剣",
          "steps": [
            "E14 勇者の洞窟の部屋 F6 まで進み、海ゾーラ ",
            " ③今 B11 キングゾーラで剣強化。最奥は羽根の強化後に回す。",
            "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
          ],
          "rewards": [
            {
              "mode": "④",
              "reward": "剣"
            }
          ],
          "card": "or4-04-08",
          "map": "oracles-d10"
        },
        {
          "id": "or4-05-01-q",
          "name": "トロイの射的で全ての的を撃つ",
          "detail": "風車 K14 の弟子 → ③今 N02 のトロイ。射的全命中でボムチュウ。",
          "client": "風車 K14 の弟子 ",
          "place": "風車小屋 K14",
          "when": "④ 大地・連動 第5章",
          "condition": "先の章のクリアファイルを残す",
          "clear": "ボムチュウ",
          "steps": [
            "風車 K14 の弟子 ",
            " ③今 N02 のトロイ。射的全命中でボムチュウ。",
            "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
          ],
          "rewards": [
            {
              "mode": "④",
              "reward": "ボムチュウ"
            }
          ],
          "card": "or4-05-01",
          "map": "oracles-hc"
        },
        {
          "id": "or4-05-03-q",
          "name": "町長から剣聖のゆびわを受け取る",
          "detail": "J07 のウーラ → ③今 H06 町長から R48 を受け取って転送。",
          "client": "J07 のウーラ ",
          "place": "メガネ池と秋の塔 J07",
          "when": "④ 大地・連動 第5章",
          "condition": "先の章のクリアファイルを残す",
          "clear": "R48 剣聖のゆびわ",
          "steps": [
            "J07 のウーラ ",
            " ③今 H06 町長から R48 を受け取って転送。",
            "鑑定してから赤いヘビで指輪を転送。"
          ],
          "rewards": [
            {
              "mode": "④",
              "reward": "R48 剣聖のゆびわ"
            }
          ],
          "card": "or4-05-03",
          "map": "oracles-u"
        },
        {
          "id": "or4-07-06-q",
          "name": "図書館で盾を強化する",
          "detail": "C14 の家のギーニ → ③昔 F11 の図書館の老人で盾強化。",
          "client": "C14 の家のギーニ ",
          "place": "墓地への戻り道 C14",
          "when": "④ 大地・連動 第7章",
          "condition": "先の章のクリアファイルを残す",
          "clear": "盾",
          "steps": [
            "C14 の家のギーニ ",
            " ③昔 F11 の図書館の老人で盾強化。",
            "返事を聞き、元の連動データに戻ってマカの木のフロルに伝える。"
          ],
          "rewards": [
            {
              "mode": "④",
              "reward": "盾"
            }
          ],
          "card": "or4-07-06",
          "map": "oracles-hq"
        }
      ]
    },
    "trophies": {
      "title": "達成記録",
      "lead": "各周のことわりとエンディング。",
      "items": [
        {
          "id": "or1-01-06-goal",
          "name": "① ねっこのダンジョンのことわり",
          "detail": "突進を横にかわし、振り向く前に角を斬る。",
          "map": "oracles-d1"
        },
        {
          "id": "or1-02-05-goal",
          "name": "① 蛇のなきがらのことわり",
          "detail": "息を吸う口に爆弾を入れる。",
          "map": "oracles-d2"
        },
        {
          "id": "or1-03-08-goal",
          "name": "① どくがの巣穴のことわり",
          "detail": "小さな蛾を先に払い、中央に戻った本体を斬る。",
          "map": "oracles-d3"
        },
        {
          "id": "or1-04-14-goal",
          "name": "① 龍の舞うダンジョンのことわり",
          "detail": "ハサミを振り上げて目が開いたらアチチかイテテを撃つ。",
          "map": "oracles-d4"
        },
        {
          "id": "or1-05-04-goal",
          "name": "① 一角獣の洞窟のことわり",
          "detail": "鉄球と反対側へ逃げて着地を誘い、N極で引いてぶつける。",
          "map": "oracles-d5"
        },
        {
          "id": "or1-06-07-goal",
          "name": "① 古代の遺跡のことわり",
          "detail": "花が開いた順にブーメランで切る。",
          "map": "oracles-d6"
        },
        {
          "id": "or1-07-05-goal",
          "name": "① 冒険者の墓のことわり",
          "detail": "首が再生する前に両方を落とせるよう交互に斬る。",
          "map": "oracles-d7"
        },
        {
          "id": "or1-08-05-goal",
          "name": "① 剣と盾のダンジョンのことわり",
          "detail": "サッサを撃って動きを止め、近づいて斬る。",
          "map": "oracles-d8"
        },
        {
          "id": "or1-09-05-goal",
          "name": "① 大地・ゴルゴン撃破",
          "detail": "回転斬りを当てる。",
          "map": "oracles-d9"
        },
        {
          "id": "or2-01-07-goal",
          "name": "② 魂の墓のことわり",
          "detail": "胴を斬ってカボチャだけにする。",
          "map": "oracles-j1"
        },
        {
          "id": "or2-02-08-goal",
          "name": "② 翼のダンジョンのことわり",
          "detail": "頭が開くタイミングで爆弾を投げ入れる。",
          "map": "oracles-j2"
        },
        {
          "id": "or2-03-11-goal",
          "name": "② 月影のほこらのことわり",
          "detail": "実体が見えても振り向かず、向かいの壁に撃つ。",
          "map": "oracles-j3"
        },
        {
          "id": "or2-04-11-goal",
          "name": "② どくろダンジョンのことわり",
          "detail": "大きな目にフックを当て、動きが止まった間に剣で攻める。",
          "map": "oracles-j4"
        },
        {
          "id": "or2-05-09-goal",
          "name": "② 王冠のダンジョンのことわり",
          "detail": "つえのブロックを雲の通り道に置き、壁沿いを進む雲を合流させる。",
          "map": "oracles-j5"
        },
        {
          "id": "or2-06-10-goal",
          "name": "② 人魚の洞窟のことわり",
          "detail": "水上では壁に反射させた木の実で殻の裏を狙う。",
          "map": "oracles-j6"
        },
        {
          "id": "or2-07-09-goal",
          "name": "② ジャブジャブ様のお腹のことわり",
          "detail": "弾を撃った直後にフックで入れ替わる。",
          "map": "oracles-j7"
        },
        {
          "id": "or2-08-04-goal",
          "name": "② いにしえの墓のことわり",
          "detail": "拳は剣で反射。",
          "map": "oracles-j8"
        },
        {
          "id": "or2-09-05-goal",
          "name": "② 時空・連動・ベラン撃破",
          "detail": "ハテナの実を撃ち、フックで離して剣で攻撃。",
          "map": "oracles-j9"
        },
        {
          "id": "or2-09-08-goal",
          "name": "② 時空・連動・真エンド",
          "detail": "マスターソードとジャンプ装備を用意する。",
          "map": "oracles-ritual"
        },
        {
          "id": "or3-01-07-goal",
          "name": "③ 魂の墓のことわり",
          "detail": "胴を斬ってカボチャだけにする。",
          "map": "oracles-j1"
        },
        {
          "id": "or3-02-08-goal",
          "name": "③ 翼のダンジョンのことわり",
          "detail": "頭が開くタイミングで爆弾を投げ入れる。",
          "map": "oracles-j2"
        },
        {
          "id": "or3-03-09-goal",
          "name": "③ 月影のほこらのことわり",
          "detail": "実体が見えても振り向かず、向かいの壁に撃つ。",
          "map": "oracles-j3"
        },
        {
          "id": "or3-04-10-goal",
          "name": "③ どくろダンジョンのことわり",
          "detail": "大きな目にフックを当て、動きが止まった間に剣で攻める。",
          "map": "oracles-j4"
        },
        {
          "id": "or3-05-08-goal",
          "name": "③ 王冠のダンジョンのことわり",
          "detail": "つえのブロックを雲の通り道に置き、壁沿いを進む雲を合流させる。",
          "map": "oracles-j5"
        },
        {
          "id": "or3-06-07-goal",
          "name": "③ 人魚の洞窟のことわり",
          "detail": "水上では壁に反射させた木の実で殻の裏を狙う。",
          "map": "oracles-j6"
        },
        {
          "id": "or3-07-07-goal",
          "name": "③ ジャブジャブ様のお腹のことわり",
          "detail": "弾を撃った直後にフックで入れ替わる。",
          "map": "oracles-j7"
        },
        {
          "id": "or3-08-04-goal",
          "name": "③ いにしえの墓のことわり",
          "detail": "拳は剣で反射。",
          "map": "oracles-j8"
        },
        {
          "id": "or3-09-04-goal",
          "name": "③ 時空・おもいで・ベラン撃破",
          "detail": "ハテナの実を撃ち、フックで離して剣で攻撃。",
          "map": "oracles-j9"
        },
        {
          "id": "or4-01-07-goal",
          "name": "④ ねっこのダンジョンのことわり",
          "detail": "突進を横にかわし、振り向く前に角を斬る。",
          "map": "oracles-d1"
        },
        {
          "id": "or4-02-05-goal",
          "name": "④ 蛇のなきがらのことわり",
          "detail": "息を吸う口に爆弾を入れる。",
          "map": "oracles-d2"
        },
        {
          "id": "or4-03-09-goal",
          "name": "④ どくがの巣穴のことわり",
          "detail": "小さな蛾を先に払い、中央に戻った本体を斬る。",
          "map": "oracles-d3"
        },
        {
          "id": "or4-04-17-goal",
          "name": "④ 龍の舞うダンジョンのことわり",
          "detail": "ハサミを振り上げて目が開いたらアチチかイテテを撃つ。",
          "map": "oracles-d4"
        },
        {
          "id": "or4-05-06-goal",
          "name": "④ 一角獣の洞窟のことわり",
          "detail": "鉄球と反対側へ逃げて着地を誘い、N極で引いてぶつける。",
          "map": "oracles-d5"
        },
        {
          "id": "or4-06-07-goal",
          "name": "④ 古代の遺跡のことわり",
          "detail": "花が開いた順にブーメランで切る。",
          "map": "oracles-d6"
        },
        {
          "id": "or4-07-05-goal",
          "name": "④ 冒険者の墓のことわり",
          "detail": "首が再生する前に両方を落とせるよう交互に斬る。",
          "map": "oracles-d7"
        },
        {
          "id": "or4-08-05-goal",
          "name": "④ 剣と盾のダンジョンのことわり",
          "detail": "サッサを撃って動きを止め、近づいて斬る。",
          "map": "oracles-d8"
        },
        {
          "id": "or4-09-05-goal",
          "name": "④ 大地・連動・ゴルゴン撃破",
          "detail": "回転斬りを当てる。",
          "map": "oracles-d9"
        },
        {
          "id": "or4-09-08-goal",
          "name": "④ 大地・連動・真エンド",
          "detail": "マスターソードとジャンプ装備を用意する。",
          "map": "oracles-ritual"
        }
      ]
    },
    "keyItems": {
      "title": "装備・道具",
      "lead": "同じ装備でも大地と時空で入手場所が異なる。",
      "items": [
        {
          "id": "d1",
          "name": "木の実ぶくろ",
          "detail": "ねっこのダンジョン C1",
          "obtain": "ねっこのダンジョン",
          "use": "ねっこのダンジョン C1",
          "map": "oracles-d1"
        },
        {
          "id": "d2",
          "name": "パワーブレスレット",
          "detail": "蛇のなきがら B5",
          "obtain": "蛇のなきがら",
          "use": "蛇のなきがら B5",
          "map": "oracles-d2"
        },
        {
          "id": "d3",
          "name": "ロック鳥の羽根",
          "detail": "どくがの巣穴 1F A2",
          "obtain": "どくがの巣穴",
          "use": "どくがの巣穴 1F A2",
          "map": "oracles-d3"
        },
        {
          "id": "d4",
          "name": "パチンコ",
          "detail": "龍の舞うダンジョン 1F C6",
          "obtain": "龍の舞うダンジョン",
          "use": "龍の舞うダンジョン 1F C6",
          "map": "oracles-d4"
        },
        {
          "id": "d5",
          "name": "マグネグローブ",
          "detail": "一角獣の洞窟 A2",
          "obtain": "一角獣の洞窟",
          "use": "一角獣の洞窟 A2",
          "map": "oracles-d5"
        },
        {
          "id": "d6",
          "name": "マジカルブーメラン",
          "detail": "古代の遺跡 3F D3",
          "obtain": "古代の遺跡",
          "use": "古代の遺跡 3F D3",
          "map": "oracles-d6"
        },
        {
          "id": "d7",
          "name": "ハネマント",
          "detail": "冒険者の墓 B1F A1",
          "obtain": "冒険者の墓",
          "use": "冒険者の墓 B1F A1",
          "map": "oracles-d7"
        },
        {
          "id": "d8",
          "name": "ハイパーパチンコ",
          "detail": "剣と盾のダンジョン 1F C7",
          "obtain": "剣と盾のダンジョン",
          "use": "剣と盾のダンジョン 1F C7",
          "map": "oracles-d8"
        },
        {
          "id": "j1",
          "name": "パワーブレスレット",
          "detail": "魂の墓 A5",
          "obtain": "魂の墓",
          "use": "魂の墓 A5",
          "map": "oracles-j1"
        },
        {
          "id": "j2",
          "name": "ロック鳥の羽根",
          "detail": "翼のダンジョン B1F D2",
          "obtain": "翼のダンジョン",
          "use": "翼のダンジョン B1F D2",
          "map": "oracles-j2"
        },
        {
          "id": "j3",
          "name": "まめでっぽう",
          "detail": "月影のほこら 1F B1",
          "obtain": "月影のほこら",
          "use": "月影のほこら 1F B1",
          "map": "oracles-j3"
        },
        {
          "id": "j4",
          "name": "いれかえフック",
          "detail": "どくろダンジョン 1F D5",
          "obtain": "どくろダンジョン",
          "use": "どくろダンジョン 1F D5",
          "map": "oracles-j4"
        },
        {
          "id": "j5",
          "name": "ソマリアのつえ",
          "detail": "王冠のダンジョン B1F C6",
          "obtain": "王冠のダンジョン",
          "use": "王冠のダンジョン B1F C6",
          "map": "oracles-j5"
        },
        {
          "id": "j6",
          "name": "にんぎょスーツ",
          "detail": "人魚の洞窟 今 1F D1",
          "obtain": "人魚の洞窟",
          "use": "人魚の洞窟 今 1F D1",
          "map": "oracles-j6"
        },
        {
          "id": "j7",
          "name": "ロングいれかえフック",
          "detail": "ジャブジャブ様のお腹 1F E1",
          "obtain": "ジャブジャブ様のお腹",
          "use": "ジャブジャブ様のお腹 1F E1",
          "map": "oracles-j7"
        },
        {
          "id": "j8",
          "name": "パワフルグローブ",
          "detail": "いにしえの墓 B1F E4",
          "obtain": "いにしえの墓",
          "use": "いにしえの墓 B1F E4",
          "map": "oracles-j8"
        }
      ]
    },
    "containers": {
      "title": "ハートのかけら",
      "lead": "各周に固定10個、メイプルとガチャの実から各1個。",
      "items": [
        {
          "id": "seasons-h01",
          "name": "① ハートのかけら 01",
          "detail": "ホロン村 I14 の木を燃やす。J16 で燭台に点火し教授から図鑑をもらう。",
          "obtain": "村と牧場 I14",
          "use": "ホロン村 I14 の木を燃やす。J16 で燭台に点火し教授から図鑑をもらう。",
          "map": "oracles-hc"
        },
        {
          "id": "seasons-h02",
          "name": "① ハートのかけら 02",
          "detail": "P11 の岩を持ち上げる。蛇のなきがら東の R44 も捜す。",
          "obtain": "Lv2　蛇のなきがら P11",
          "use": "P11 の岩を持ち上げる。蛇のなきがら東の R44 も捜す。",
          "map": "oracles-hc"
        },
        {
          "id": "seasons-h03",
          "name": "① ハートのかけら 03",
          "detail": "L14 で冬の雪を渡り K15 の洞窟へ。",
          "obtain": "Lv2　蛇のなきがら L14",
          "use": "L14 で冬の雪を渡り K15 の洞窟へ。",
          "map": "oracles-hc"
        },
        {
          "id": "seasons-h04",
          "name": "① ハートのかけら 04",
          "detail": "F05 でクズ鉄20＋アチチ10を支払う。爆弾10＋クズ鉄50の爆弾強化も済ませる。",
          "obtain": "ウーラマーケット F05",
          "use": "F05 でクズ鉄20＋アチチ10を支払う。爆弾10＋クズ鉄50の爆弾強化も済ませる。",
          "map": "oracles-u"
        },
        {
          "id": "seasons-h05",
          "name": "① ハートのかけら 05",
          "detail": "L06 でボスブリンを倒して宝箱を開く。",
          "obtain": "水びたしの村 L06",
          "use": "L06 でボスブリンを倒して宝箱を開く。",
          "map": "oracles-hc"
        },
        {
          "id": "seasons-h06",
          "name": "① ハートのかけら 06",
          "detail": "B12 を春にする。A08 で夏にして A13 の金オクタを倒す。",
          "obtain": "村と沼の寄り道 B12",
          "use": "B12 を春にする。A08 で夏にして A13 の金オクタを倒す。",
          "map": "oracles-hc"
        },
        {
          "id": "seasons-h07",
          "name": "① ハートのかけら 07",
          "detail": "K11 は夏の池の地下。",
          "obtain": "村と沼の寄り道 K11",
          "use": "K11 は夏の池の地下。",
          "map": "oracles-hc"
        },
        {
          "id": "seasons-h08",
          "name": "① ハートのかけら 08",
          "detail": "春にして N02 から N03 へ飛び降りる。冬の O06 でキノコを木彫りのハトに。H14 時計屋 → K14 風車で油を経て蓄音機を得る。",
          "obtain": "シロップの店と風車 N02",
          "use": "春にして N02 から N03 へ飛び降りる。冬の O06 でキノコを木彫りのハトに。H14 時計屋 → K14 風車で油を経て蓄音機を得る。",
          "map": "oracles-hc"
        },
        {
          "id": "seasons-h09",
          "name": "① ハートのかけら 09",
          "detail": "C14 で秋にし、B16 の洞窟を通り B14 へ。",
          "obtain": "墓地の洞窟 C14",
          "use": "C14 で秋にし、B16 の洞窟を通り B14 へ。",
          "map": "oracles-hc"
        },
        {
          "id": "seasons-h10",
          "name": "① ハートのかけら 10",
          "detail": "F02 の壁を爆破。G03 夏で H03 のツタを登り G02 の洞窟から E01 を経てウーラ A01 へ。",
          "obtain": "神殿跡とウーラ火山 F02",
          "use": "F02 の壁を爆破。G03 夏で H03 のツタを登り G02 の洞窟から E01 を経てウーラ A01 へ。",
          "map": "oracles-hc"
        },
        {
          "id": "seasons-h11",
          "name": "① ハートのかけら 11",
          "detail": "メイプルが落とすかけらを拾った。未取得なら敵を30体ずつ倒し出現場所を通る。R16 装備時は15体。",
          "obtain": "かけらの照合",
          "use": "メイプルが落とすかけらを拾った。未取得なら敵を30体ずつ倒し出現場所を通る。R16 装備時は15体。",
          "map": "oracles-hc"
        },
        {
          "id": "seasons-h12",
          "name": "① ハートのかけら 12",
          "detail": "ガチャの実からかけらを取得。12個とボスの器8個を確認。余った指輪は鑑定。",
          "obtain": "かけらの照合",
          "use": "ガチャの実からかけらを取得。12個とボスの器8個を確認。余った指輪は鑑定。",
          "map": "oracles-hq"
        },
        {
          "id": "ages-linked-h01",
          "name": "② ハートのかけら 01",
          "detail": "昔 G09 で土を掘る。",
          "obtain": "レンヌの町とマカの道 昔 G09",
          "use": "昔 G09 で土を掘る。",
          "map": "oracles-pc"
        },
        {
          "id": "ages-linked-h02",
          "name": "② ハートのかけら 02",
          "detail": "昔 I05 マカの道でブロックを押す。幼木を救って今へ。木の実ぶくろを受け取る。",
          "obtain": "レンヌの町とマカの道 昔 I05",
          "use": "昔 I05 マカの道でブロックを押す。幼木を救って今へ。木の実ぶくろを受け取る。",
          "map": "oracles-pc"
        },
        {
          "id": "ages-linked-h03",
          "name": "② ハートのかけら 03",
          "detail": "今 M08 で墓石を動かしてポゥの時計を取り、L09 の岩をどける。",
          "obtain": "ポゥの墓 今 M08",
          "use": "今 M08 で墓石を動かしてポゥの時計を取り、L09 の岩をどける。",
          "map": "oracles-nc"
        },
        {
          "id": "ages-linked-h04",
          "name": "② ハートのかけら 04",
          "detail": "昔 B10 の木を燃やして地下へ。",
          "obtain": "昔のレンヌ村 昔 B10",
          "use": "昔 B10 の木を燃やして地下へ。",
          "map": "oracles-pc"
        },
        {
          "id": "ages-linked-h05",
          "name": "② ハートのかけら 05",
          "detail": "昔 D05 ふくげんのカベ近くの洞窟で飛び越える。",
          "obtain": "ふくげんのカベ 昔 D05",
          "use": "昔 D05 ふくげんのカベ近くの洞窟で飛び越える。",
          "map": "oracles-pc"
        },
        {
          "id": "ages-linked-h06",
          "name": "② ハートのかけら 06",
          "detail": "ながれのしらべでトロイワ山地の今 B02 に出て回収。ゲートで昔へ戻る。",
          "obtain": "シメトリ村とトロイワ山地 今 B02",
          "use": "ながれのしらべでトロイワ山地の今 B02 に出て回収。ゲートで昔へ戻る。",
          "map": "oracles-nc"
        },
        {
          "id": "ages-linked-h07",
          "name": "② ハートのかけら 07",
          "detail": "昔 I07 でながれのしらべを使い、今の柵内から左の地下へ。かけら500、小箱300。資金不足なら勇者の洞窟の宝箱で補って再訪。",
          "obtain": "レンヌの町と剣の修理 昔 I07",
          "use": "昔 I07 でながれのしらべを使い、今の柵内から左の地下へ。かけら500、小箱300。資金不足なら勇者の洞窟の宝箱で補って再訪。",
          "map": "oracles-nc"
        },
        {
          "id": "ages-linked-h08",
          "name": "② ハートのかけら 08",
          "detail": "昔 I03 から今の山へ。ボスブリンの騒ぎを話すゴロン付近の壁を爆破。山中の R39、要塞下の R05 も確認。",
          "obtain": "ゴロゴロ山 昔 I03",
          "use": "昔 I03 から今の山へ。ボスブリンの騒ぎを話すゴロン付近の壁を爆破。山中の R39、要塞下の R05 も確認。",
          "map": "oracles-nc"
        },
        {
          "id": "ages-linked-h09",
          "name": "② ハートのかけら 09",
          "detail": "昔 N03 にワープし L03 から山頂へ。N01 で今に移動し回収。昔へ戻り崖下 M02 で紹介状を入手。",
          "obtain": "山頂とゴロゴロ滝 昔 N03",
          "use": "昔 N03 にワープし L03 から山頂へ。N01 で今に移動し回収。昔へ戻り崖下 M02 で紹介状を入手。",
          "map": "oracles-nc"
        },
        {
          "id": "ages-linked-h10",
          "name": "② ハートのかけら 10",
          "detail": "今 M10 から潜り K12 の島内部へ。昔 J14 の洞窟で盾を強化。昔の島でフックを使って R03、K13 の土に植樹。",
          "obtain": "ミカヅキ島 今 M10",
          "use": "今 M10 から潜り K12 の島内部へ。昔 J14 の洞窟で盾を強化。昔の島でフックを使って R03、K13 の土に植樹。",
          "map": "oracles-nc"
        },
        {
          "id": "ages-linked-h11",
          "name": "② ハートのかけら 11",
          "detail": "メイプルのかけらを確保。未取得なら R16 を使って遭遇を繰り返す。",
          "obtain": "かけらの照合",
          "use": "メイプルのかけらを確保。未取得なら R16 を使って遭遇を繰り返す。",
          "map": "oracles-nc"
        },
        {
          "id": "ages-linked-h12",
          "name": "② ハートのかけら 12",
          "detail": "ガチャのかけらを確認。固定10個と合わせ12個。射的の指輪候補 R25・32、ゴロンダンスの R26 を確認。未鑑定を整理する。",
          "obtain": "かけらの照合",
          "use": "ガチャのかけらを確認。固定10個と合わせ12個。射的の指輪候補 R25・32、ゴロンダンスの R26 を確認。未鑑定を整理する。",
          "map": "oracles-pc"
        },
        {
          "id": "ages-hero-h01",
          "name": "③ ハートのかけら 01",
          "detail": "昔 G09 で土を掘る。",
          "obtain": "レンヌの町とマカの道 昔 G09",
          "use": "昔 G09 で土を掘る。",
          "map": "oracles-pc"
        },
        {
          "id": "ages-hero-h02",
          "name": "③ ハートのかけら 02",
          "detail": "昔 I05 マカの道でブロックを押す。幼木を救って今へ。木の実ぶくろを受け取る。",
          "obtain": "レンヌの町とマカの道 昔 I05",
          "use": "昔 I05 マカの道でブロックを押す。幼木を救って今へ。木の実ぶくろを受け取る。",
          "map": "oracles-pc"
        },
        {
          "id": "ages-hero-h03",
          "name": "③ ハートのかけら 03",
          "detail": "今 M08 で墓石を動かしてポゥの時計を取り、L09 の岩をどける。",
          "obtain": "ポゥの墓 今 M08",
          "use": "今 M08 で墓石を動かしてポゥの時計を取り、L09 の岩をどける。",
          "map": "oracles-nc"
        },
        {
          "id": "ages-hero-h04",
          "name": "③ ハートのかけら 04",
          "detail": "昔 B10 の木を燃やして地下へ。",
          "obtain": "昔のレンヌ村 昔 B10",
          "use": "昔 B10 の木を燃やして地下へ。",
          "map": "oracles-pc"
        },
        {
          "id": "ages-hero-h05",
          "name": "③ ハートのかけら 05",
          "detail": "昔 D05 ふくげんのカベ近くの洞窟で飛び越える。",
          "obtain": "ふくげんのカベ 昔 D05",
          "use": "昔 D05 ふくげんのカベ近くの洞窟で飛び越える。",
          "map": "oracles-pc"
        },
        {
          "id": "ages-hero-h06",
          "name": "③ ハートのかけら 06",
          "detail": "ながれのしらべでトロイワ山地の今 B02 に出て回収。ゲートで昔へ戻る。",
          "obtain": "シメトリ村とトロイワ山地 今 B02",
          "use": "ながれのしらべでトロイワ山地の今 B02 に出て回収。ゲートで昔へ戻る。",
          "map": "oracles-nc"
        },
        {
          "id": "ages-hero-h07",
          "name": "③ ハートのかけら 07",
          "detail": "昔 I07 でながれのしらべを使い、今の柵内から左の地下へ。かけら500、小箱300。資金不足なら道中の宝箱やミニゲームで補って再訪。",
          "obtain": "レンヌの町と剣の修理 昔 I07",
          "use": "昔 I07 でながれのしらべを使い、今の柵内から左の地下へ。かけら500、小箱300。資金不足なら道中の宝箱やミニゲームで補って再訪。",
          "map": "oracles-nc"
        },
        {
          "id": "ages-hero-h08",
          "name": "③ ハートのかけら 08",
          "detail": "昔 I03 から今の山へ。ボスブリンの騒ぎを話すゴロン付近の壁を爆破。山中の R39、要塞下の R05 も確認。",
          "obtain": "ゴロゴロ山 昔 I03",
          "use": "昔 I03 から今の山へ。ボスブリンの騒ぎを話すゴロン付近の壁を爆破。山中の R39、要塞下の R05 も確認。",
          "map": "oracles-nc"
        },
        {
          "id": "ages-hero-h09",
          "name": "③ ハートのかけら 09",
          "detail": "昔 N03 にワープし L03 から山頂へ。N01 で今に移動し回収。昔へ戻り崖下 M02 で紹介状を入手。",
          "obtain": "山頂とゴロゴロ滝 昔 N03",
          "use": "昔 N03 にワープし L03 から山頂へ。N01 で今に移動し回収。昔へ戻り崖下 M02 で紹介状を入手。",
          "map": "oracles-nc"
        },
        {
          "id": "ages-hero-h10",
          "name": "③ ハートのかけら 10",
          "detail": "今 M10 から潜り K12 の島内部へ。昔 J14 の洞窟で盾を強化。昔の島でフックを使って R03、K13 の土に植樹。",
          "obtain": "ミカヅキ島 今 M10",
          "use": "今 M10 から潜り K12 の島内部へ。昔 J14 の洞窟で盾を強化。昔の島でフックを使って R03、K13 の土に植樹。",
          "map": "oracles-nc"
        },
        {
          "id": "ages-hero-h11",
          "name": "③ ハートのかけら 11",
          "detail": "メイプルのかけらを確保。未取得なら R16 を使って遭遇を繰り返す。",
          "obtain": "かけらの照合",
          "use": "メイプルのかけらを確保。未取得なら R16 を使って遭遇を繰り返す。",
          "map": "oracles-nc"
        },
        {
          "id": "ages-hero-h12",
          "name": "③ ハートのかけら 12",
          "detail": "ガチャのかけらを確認。固定10個と合わせ12個。射的の指輪候補 R25・32、ゴロンダンスの R26 を確認。未鑑定を整理する。",
          "obtain": "かけらの照合",
          "use": "ガチャのかけらを確認。固定10個と合わせ12個。射的の指輪候補 R25・32、ゴロンダンスの R26 を確認。未鑑定を整理する。",
          "map": "oracles-pc"
        },
        {
          "id": "seasons-linked-h01",
          "name": "④ ハートのかけら 01",
          "detail": "ホロン村 I14 の木を燃やす。J16 で燭台に点火し教授から図鑑をもらう。",
          "obtain": "村と牧場 I14",
          "use": "ホロン村 I14 の木を燃やす。J16 で燭台に点火し教授から図鑑をもらう。",
          "map": "oracles-hc"
        },
        {
          "id": "seasons-linked-h02",
          "name": "④ ハートのかけら 02",
          "detail": "P11 の岩を持ち上げる。蛇のなきがら東の R44 も捜す。",
          "obtain": "ウィンタの森 P11",
          "use": "P11 の岩を持ち上げる。蛇のなきがら東の R44 も捜す。",
          "map": "oracles-hc"
        },
        {
          "id": "seasons-linked-h03",
          "name": "④ ハートのかけら 03",
          "detail": "L14 で冬の雪を渡り K15 の洞窟へ。",
          "obtain": "ウィンタの森 L14",
          "use": "L14 で冬の雪を渡り K15 の洞窟へ。",
          "map": "oracles-hc"
        },
        {
          "id": "seasons-linked-h04",
          "name": "④ ハートのかけら 04",
          "detail": "F05 でクズ鉄20＋アチチ10を支払う。爆弾10＋クズ鉄50の爆弾強化も済ませる。",
          "obtain": "ウーラマーケット F05",
          "use": "F05 でクズ鉄20＋アチチ10を支払う。爆弾10＋クズ鉄50の爆弾強化も済ませる。",
          "map": "oracles-u"
        },
        {
          "id": "seasons-linked-h05",
          "name": "④ ハートのかけら 05",
          "detail": "L06 でボスブリンを倒して宝箱を開く。",
          "obtain": "水びたしの村 L06",
          "use": "L06 でボスブリンを倒して宝箱を開く。",
          "map": "oracles-hc"
        },
        {
          "id": "seasons-linked-h06",
          "name": "④ ハートのかけら 06",
          "detail": "B12 を春にする。A08 で夏にして A13 の金オクタを倒す。",
          "obtain": "村と沼の寄り道 B12",
          "use": "B12 を春にする。A08 で夏にして A13 の金オクタを倒す。",
          "map": "oracles-hc"
        },
        {
          "id": "seasons-linked-h07",
          "name": "④ ハートのかけら 07",
          "detail": "K11 は夏の池の地下。",
          "obtain": "村と沼の寄り道 K11",
          "use": "K11 は夏の池の地下。",
          "map": "oracles-hc"
        },
        {
          "id": "seasons-linked-h08",
          "name": "④ ハートのかけら 08",
          "detail": "春にして N02 から N03 へ飛び降りる。冬の O06 でキノコを木彫りのハトに。H14 時計屋 → K14 風車で油を経て蓄音機を得る。",
          "obtain": "シロップの店と風車 N02",
          "use": "春にして N02 から N03 へ飛び降りる。冬の O06 でキノコを木彫りのハトに。H14 時計屋 → K14 風車で油を経て蓄音機を得る。",
          "map": "oracles-hc"
        },
        {
          "id": "seasons-linked-h09",
          "name": "④ ハートのかけら 09",
          "detail": "C14 で秋にし、B16 の洞窟を通り B14 へ。",
          "obtain": "墓地の洞窟 C14",
          "use": "C14 で秋にし、B16 の洞窟を通り B14 へ。",
          "map": "oracles-hc"
        },
        {
          "id": "seasons-linked-h10",
          "name": "④ ハートのかけら 10",
          "detail": "F02 の壁を爆破。G03 夏で H03 のツタを登り G02 の洞窟から E01 を経てウーラ A01 へ。",
          "obtain": "神殿跡とウーラ火山 F02",
          "use": "F02 の壁を爆破。G03 夏で H03 のツタを登り G02 の洞窟から E01 を経てウーラ A01 へ。",
          "map": "oracles-hc"
        },
        {
          "id": "seasons-linked-h11",
          "name": "④ ハートのかけら 11",
          "detail": "メイプルが落とすかけらを拾った。未取得なら敵を30体ずつ倒し出現場所を通る。R16 装備時は15体。",
          "obtain": "かけらの照合",
          "use": "メイプルが落とすかけらを拾った。未取得なら敵を30体ずつ倒し出現場所を通る。R16 装備時は15体。",
          "map": "oracles-hc"
        },
        {
          "id": "seasons-linked-h12",
          "name": "④ ハートのかけら 12",
          "detail": "ガチャの実からかけらを取得。12個とボスの器8個を確認。余った指輪は鑑定。",
          "obtain": "かけらの照合",
          "use": "ガチャの実からかけらを取得。12個とボスの器8個を確認。余った指輪は鑑定。",
          "map": "oracles-hq"
        }
      ]
    },
    "rings": {
      "title": "指輪",
      "lead": "鑑定済みの番号を確認。R15・52はプレイ環境に依存。",
      "items": [
        {
          "id": "r01",
          "name": "R01　であいのゆびわ",
          "detail": "鑑定屋の初回",
          "obtain": "鑑定屋の初回",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-h"
        },
        {
          "id": "r02",
          "name": "R02　力のゆびわL-1",
          "detail": "大地7・時空1",
          "obtain": "大地7・時空1",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-d7"
        },
        {
          "id": "r03",
          "name": "R03　力のゆびわL-2",
          "detail": "昔 ミカヅキ島でフック",
          "obtain": "昔 ミカヅキ島でフック",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-p"
        },
        {
          "id": "r04",
          "name": "R04　力のゆびわL-3",
          "detail": "④ 勇者の洞窟",
          "obtain": "④ 勇者の洞窟",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-d10"
        },
        {
          "id": "r05",
          "name": "R05　まもりのゆびわL-1",
          "detail": "今 ゴロゴロ山の要塞下",
          "obtain": "今 ゴロゴロ山の要塞下",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-n"
        },
        {
          "id": "r06",
          "name": "R06　まもりのゆびわL-2",
          "detail": "大地 ゴロン山",
          "obtain": "大地 ゴロン山",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-hq"
        },
        {
          "id": "r07",
          "name": "R07　まもりのゆびわL-3",
          "detail": "② 勇者の洞窟",
          "obtain": "② 勇者の洞窟",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-j10"
        },
        {
          "id": "r08",
          "name": "R08　あかいゆびわ",
          "detail": "大地 金の魔物4体",
          "obtain": "大地 金の魔物4体",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-hc"
        },
        {
          "id": "r09",
          "name": "R09　あおいゆびわ",
          "detail": "昔 N07 青い像",
          "obtain": "昔 N07 青い像",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-pc"
        },
        {
          "id": "r10",
          "name": "R10　みどりのゆびわ",
          "detail": "抽選5",
          "obtain": "抽選5",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-hq"
        },
        {
          "id": "r11",
          "name": "R11　あくまのゆびわ",
          "detail": "抽選1",
          "obtain": "抽選1",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-h"
        },
        {
          "id": "r12",
          "name": "R12　たつじんのゆびわ",
          "detail": "抽選4",
          "obtain": "抽選4",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-h"
        },
        {
          "id": "r13",
          "name": "R13　火ヤクのゆびわ",
          "detail": "大地 西の海岸",
          "obtain": "大地 西の海岸",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-hq"
        },
        {
          "id": "r14",
          "name": "R14　ブーメランのゆびわL-1",
          "detail": "大地 サマサ砂漠",
          "obtain": "大地 サマサ砂漠",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-h"
        },
        {
          "id": "r15",
          "name": "R15　アドバンスゆびわ「時空」",
          "detail": "昔 I06 GBA",
          "obtain": "昔 I06 GBA",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-pc"
        },
        {
          "id": "r16",
          "name": "R16　メイプルのゆびわ",
          "detail": "抽選2・メイプル用",
          "obtain": "抽選2・メイプル用",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-h"
        },
        {
          "id": "r17",
          "name": "R17　ふんばりのゆびわ",
          "detail": "大地8",
          "obtain": "大地8",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-d8"
        },
        {
          "id": "r18",
          "name": "R18　サッサのゆびわ",
          "detail": "あらしの海 水中",
          "obtain": "あらしの海 水中",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-n"
        },
        {
          "id": "r19",
          "name": "R19　ポイポイゆびわ",
          "detail": "人魚の洞窟付近の水中",
          "obtain": "人魚の洞窟付近の水中",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-n"
        },
        {
          "id": "r20",
          "name": "R20　ハートのゆびわL-1",
          "detail": "② 大妖精",
          "obtain": "② 大妖精",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-u"
        },
        {
          "id": "r21",
          "name": "R21　ハートのゆびわL-2",
          "detail": "抽選3",
          "obtain": "抽選3",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-h"
        },
        {
          "id": "r22",
          "name": "R22　スイスイゆびわ",
          "detail": "② すもぐり名人",
          "obtain": "② すもぐり名人",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-hq"
        },
        {
          "id": "r23",
          "name": "R23　はやてのゆびわ",
          "detail": "抽選4",
          "obtain": "抽選4",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-h"
        },
        {
          "id": "r24",
          "name": "R24　ひかりのゆびわL-1",
          "detail": "ヌーン高原の洞窟",
          "obtain": "ヌーン高原の洞窟",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-n"
        },
        {
          "id": "r25",
          "name": "R25　ひかりのゆびわL-2",
          "detail": "昔 レンヌ射的350点以上の候補",
          "obtain": "昔 レンヌ射的350点以上の候補",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-pc"
        },
        {
          "id": "r26",
          "name": "R26　ダブルボムのゆびわ",
          "detail": "昔 ゴロンダンス最高ランクの候補",
          "obtain": "昔 ゴロンダンス最高ランクの候補",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-p"
        },
        {
          "id": "r27",
          "name": "R27　やすらぎのゆびわ・みどり",
          "detail": "今 町長宅でフック",
          "obtain": "今 町長宅でフック",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-nc"
        },
        {
          "id": "r28",
          "name": "R28　やすらぎのゆびわ・あお",
          "detail": "ゾーラの里北の青い像",
          "obtain": "ゾーラの里北の青い像",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-n"
        },
        {
          "id": "r29",
          "name": "R29　やすらぎのゆびわ・きいろ",
          "detail": "アンビ宮殿北東",
          "obtain": "アンビ宮殿北東",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-pc"
        },
        {
          "id": "r30",
          "name": "R30　やすらぎのゆびわ・あか",
          "detail": "ゴロゴロ山 宝掘り",
          "obtain": "ゴロゴロ山 宝掘り",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-n"
        },
        {
          "id": "r31",
          "name": "R31　聖なるゆびわ・みどり",
          "detail": "妖精の森南 ゾーラ側から",
          "obtain": "妖精の森南 ゾーラ側から",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-n"
        },
        {
          "id": "r32",
          "name": "R32　聖なるゆびわ・あお",
          "detail": "昔 レンヌ射的の候補",
          "obtain": "昔 レンヌ射的の候補",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-pc"
        },
        {
          "id": "r33",
          "name": "R33　聖なるゆびわ・あか",
          "detail": "ゾーラ海 水中でフック",
          "obtain": "ゾーラ海 水中でフック",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-n"
        },
        {
          "id": "r34",
          "name": "R34　カンジキゆびわ",
          "detail": "④ ママム・ヤン",
          "obtain": "④ ママム・ヤン",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-n"
        },
        {
          "id": "r35",
          "name": "R35　ロックちょうのゆびわ",
          "detail": "抽選2",
          "obtain": "抽選2",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-h"
        },
        {
          "id": "r36",
          "name": "R36　りゅうさのゆびわ",
          "detail": "大地 ボクシング場南西",
          "obtain": "大地 ボクシング場南西",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-h"
        },
        {
          "id": "r37",
          "name": "R37　しあわせのゆびわ・あか",
          "detail": "抽選3",
          "obtain": "抽選3",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-h"
        },
        {
          "id": "r38",
          "name": "R38　しあわせのゆびわ・あお",
          "detail": "連動の姫救出",
          "obtain": "連動の姫救出",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-n"
        },
        {
          "id": "r39",
          "name": "R39　しあわせのゆびわ・きいろ",
          "detail": "今 ゴロン洞窟",
          "obtain": "今 ゴロン洞窟",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-n"
        },
        {
          "id": "r40",
          "name": "R40　しあわせのゆびわ・みどり",
          "detail": "大地 春バナナ下",
          "obtain": "大地 春バナナ下",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-hq"
        },
        {
          "id": "r41",
          "name": "R41　はっけんのゆびわ",
          "detail": "大地1・時空1",
          "obtain": "大地1・時空1",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-d1"
        },
        {
          "id": "r42",
          "name": "R42　ブーメランのゆびわL-2",
          "detail": "抽選5",
          "obtain": "抽選5",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-hq"
        },
        {
          "id": "r43",
          "name": "R43　オクタのゆびわ",
          "detail": "大地 ホロドラム平原",
          "obtain": "大地 ホロドラム平原",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-h"
        },
        {
          "id": "r44",
          "name": "R44　モリブリンのゆびわ",
          "detail": "大地 蛇のなきがら東",
          "obtain": "大地 蛇のなきがら東",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-h"
        },
        {
          "id": "r45",
          "name": "R45　ライクのゆびわ",
          "detail": "時空7",
          "obtain": "時空7",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-j7"
        },
        {
          "id": "r46",
          "name": "R46　ウーラのゆびわ",
          "detail": "大地 タロンの洞窟",
          "obtain": "大地 タロンの洞窟",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-hc"
        },
        {
          "id": "r47",
          "name": "R47　しょだいのゆびわ",
          "detail": "抽選4",
          "obtain": "抽選4",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-h"
        },
        {
          "id": "r48",
          "name": "R48　剣聖のゆびわ",
          "detail": "④ プレン町長",
          "obtain": "④ プレン町長",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-nc"
        },
        {
          "id": "r49",
          "name": "R49　花火しのゆびわ",
          "detail": "抽選4",
          "obtain": "抽選4",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-h"
        },
        {
          "id": "r50",
          "name": "R50　ビームのゆびわ",
          "detail": "抽選4",
          "obtain": "抽選4",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-h"
        },
        {
          "id": "r51",
          "name": "R51　もろはのゆびわ",
          "detail": "抽選4",
          "obtain": "抽選4",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-h"
        },
        {
          "id": "r52",
          "name": "R52　アドバンスゆびわ「大地」",
          "detail": "大地 F13 GBA",
          "obtain": "大地 F13 GBA",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-hq"
        },
        {
          "id": "r53",
          "name": "R53　まものキラーのゆびわ",
          "detail": "敵1,000体で鑑定屋",
          "obtain": "敵1,000体で鑑定屋",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-h"
        },
        {
          "id": "r54",
          "name": "R54　だいふごうのゆびわ",
          "detail": "累計10,000ルピーで鑑定屋",
          "obtain": "累計10,000ルピーで鑑定屋",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-h"
        },
        {
          "id": "r55",
          "name": "R55　クリアのゆびわ",
          "detail": "③ 開始時",
          "obtain": "③ 開始時",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-n"
        },
        {
          "id": "r56",
          "name": "R56　かんばんのゆびわ",
          "detail": "大地 看板100枚でウーラへ",
          "obtain": "大地 看板100枚でウーラへ",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-u"
        },
        {
          "id": "r57",
          "name": "R57　かんてい100ゆびわ",
          "detail": "鑑定100個",
          "obtain": "鑑定100個",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-h"
        },
        {
          "id": "r58",
          "name": "R58　ウィスプのゆびわ",
          "detail": "抽選2",
          "obtain": "抽選2",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-h"
        },
        {
          "id": "r59",
          "name": "R59　ガチャのゆびわ",
          "detail": "抽選3・栽培用",
          "obtain": "抽選3・栽培用",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-h"
        },
        {
          "id": "r60",
          "name": "R60　あんしんのゆびわ",
          "detail": "抽選3",
          "obtain": "抽選3",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-h"
        },
        {
          "id": "r61",
          "name": "R61　ゾーラのゆびわ",
          "detail": "抽選2",
          "obtain": "抽選2",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-h"
        },
        {
          "id": "r62",
          "name": "R62　コブシのゆびわ",
          "detail": "抽選2",
          "obtain": "抽選2",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-h"
        },
        {
          "id": "r63",
          "name": "R63　きまぐれのゆびわ",
          "detail": "ゾーラ海南東",
          "obtain": "ゾーラ海南東",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-n"
        },
        {
          "id": "r64",
          "name": "R64　１ダメージゆびわ",
          "detail": "抽選3",
          "obtain": "抽選3",
          "use": "鑑定後に指輪の合言葉で転送",
          "source": "https://i-njoy.net/zd7_08.html",
          "map": "oracles-h"
        }
      ]
    },
    "gems": {
      "title": "宝石",
      "lead": "①と④で三角と四角の場所が変わる。",
      "items": [
        {
          "id": "or1-04-05-gem",
          "name": "① 丸い宝石",
          "detail": "F12 のほらで丸い宝石",
          "obtain": "村と沼の寄り道 N05",
          "use": "F12 のほらで丸い宝石",
          "map": "oracles-hc"
        },
        {
          "id": "or1-04-07-gem",
          "name": "① 四角い宝石",
          "detail": "同じ沼で A08 を冬に切り替え C13 で四角い宝石",
          "obtain": "村と沼の寄り道 A08",
          "use": "同じ沼で A08 を冬に切り替え C13 で四角い宝石",
          "map": "oracles-hc"
        },
        {
          "id": "or1-04-09-gem",
          "name": "① バツ形の宝石",
          "detail": "海岸の燭台を点ける。",
          "obtain": "西の海岸",
          "use": "海岸の燭台を点ける。",
          "map": "oracles-hc"
        },
        {
          "id": "or1-04-15-gem",
          "name": "① 三角の宝石",
          "detail": "N02 右端の水中で三角の宝石を確保",
          "obtain": "Lv4　龍の舞うダンジョン N02",
          "use": "N02 右端の水中で三角の宝石を確保",
          "map": "oracles-hc"
        },
        {
          "id": "or4-04-07-gem",
          "name": "④ 丸い宝石",
          "detail": "F12 のほらで丸い宝石",
          "obtain": "村と沼の寄り道 N05",
          "use": "F12 のほらで丸い宝石",
          "map": "oracles-hc"
        },
        {
          "id": "or4-04-10-gem",
          "name": "④ 四角い宝石",
          "detail": "夏の H11 で干上がった池から四角い宝石",
          "obtain": "村と沼の寄り道 H11",
          "use": "夏の H11 で干上がった池から四角い宝石",
          "map": "oracles-hc"
        },
        {
          "id": "or4-04-12-gem",
          "name": "④ バツ形の宝石",
          "detail": "海岸の燭台を点ける。",
          "obtain": "西の海岸",
          "use": "海岸の燭台を点ける。",
          "map": "oracles-hc"
        },
        {
          "id": "or4-05-09-gem",
          "name": "④ 三角の宝石",
          "detail": "O08 の洞窟で宝箱を開け、バイアのイベントを経て三角の宝石",
          "obtain": "鍛冶屋と金の魔物 O08",
          "use": "O08 の洞窟で宝箱を開け、バイアのイベントを経て三角の宝石",
          "map": "oracles-hc"
        }
      ]
    }
  },
  "enemies": [
    {
      "id": "boss-d1",
      "name": "アクオメンタス",
      "no": "1",
      "kind": "boss",
      "tactic": "突進を横にかわし、振り向く前に角を斬る。角が光ったら火の玉の間に入る。",
      "source": "https://i-njoy.net/zd7_d01.html",
      "image": "",
      "attrs": {
        "weak": "突進を横にかわし、振り向く前に角を斬る",
        "location": "ねっこのダンジョン",
        "phase": "ダンジョン"
      },
      "tags": [
        "ボス"
      ],
      "notes": "ねっこのダンジョン"
    },
    {
      "id": "boss-d2",
      "name": "ドドンゴ",
      "no": "2",
      "kind": "boss",
      "tactic": "息を吸う口に爆弾を入れる。爆発で止まったら腕輪で持ち上げ、中央のトゲに4回落とす。",
      "source": "https://i-njoy.net/zd7_d02.html",
      "image": "",
      "attrs": {
        "weak": "息を吸う口に爆弾を入れる",
        "location": "蛇のなきがら",
        "phase": "ダンジョン"
      },
      "tags": [
        "ボス"
      ],
      "notes": "蛇のなきがら"
    },
    {
      "id": "boss-d3",
      "name": "ガモス",
      "no": "3",
      "kind": "boss",
      "tactic": "小さな蛾を先に払い、中央に戻った本体を斬る。飛行中の弾を羽根で跳び、穴を避ける。",
      "source": "https://i-njoy.net/zd7_d03.html",
      "image": "",
      "attrs": {
        "weak": "小さな蛾を先に払い、中央に戻った本体を斬る",
        "location": "どくがの巣穴",
        "phase": "ダンジョン"
      },
      "tags": [
        "ボス"
      ],
      "notes": "どくがの巣穴"
    },
    {
      "id": "boss-d4",
      "name": "ゴーマ",
      "no": "4",
      "kind": "boss",
      "tactic": "ハサミを振り上げて目が開いたらアチチかイテテを撃つ。直後の突進は横へ跳ぶ。",
      "source": "https://i-njoy.net/zd7_d04.html",
      "image": "",
      "attrs": {
        "weak": "ハサミを振り上げて目が開いたらアチチかイテテを撃つ",
        "location": "龍の舞うダンジョン",
        "phase": "ダンジョン"
      },
      "tags": [
        "ボス"
      ],
      "notes": "龍の舞うダンジョン"
    },
    {
      "id": "boss-d5",
      "name": "デグドガ",
      "no": "5",
      "kind": "boss",
      "tactic": "鉄球と反対側へ逃げて着地を誘い、N極で引いてぶつける。分裂後も鉄球を往復させる。",
      "source": "https://i-njoy.net/zd7_d05.html",
      "image": "",
      "attrs": {
        "weak": "鉄球と反対側へ逃げて着地を誘い、N極で引いてぶつける",
        "location": "一角獣の洞窟",
        "phase": "ダンジョン"
      },
      "tags": [
        "ボス"
      ],
      "notes": "一角獣の洞窟"
    },
    {
      "id": "boss-d6",
      "name": "テスチタート",
      "no": "6",
      "kind": "boss",
      "tactic": "花が開いた順にブーメランで切る。4つ落としたら本体に当て続け、現れた核にパチンコでアチチを撃つ。",
      "source": "https://i-njoy.net/zd7_d06.html",
      "image": "",
      "attrs": {
        "weak": "花が開いた順にブーメランで切る",
        "location": "古代の遺跡",
        "phase": "ダンジョン"
      },
      "tags": [
        "ボス"
      ],
      "notes": "古代の遺跡"
    },
    {
      "id": "boss-d7",
      "name": "グリオーク",
      "no": "7",
      "kind": "boss",
      "tactic": "首が再生する前に両方を落とせるよう交互に斬る。骨だけになったら着地の衝撃を跳び、突進を避けて斬る。",
      "source": "https://i-njoy.net/zd7_d07.html",
      "image": "",
      "attrs": {
        "weak": "首が再生する前に両方を落とせるよう交互に斬る",
        "location": "冒険者の墓",
        "phase": "ダンジョン"
      },
      "tags": [
        "ボス"
      ],
      "notes": "冒険者の墓"
    },
    {
      "id": "boss-d8",
      "name": "メデロック",
      "no": "8",
      "kind": "boss",
      "tactic": "サッサを撃って動きを止め、近づいて斬る。ビーム直前で止めたときは動き出す前に射線を外す。",
      "source": "https://i-njoy.net/zd7_d08.html",
      "image": "",
      "attrs": {
        "weak": "サッサを撃って動きを止め、近づいて斬る",
        "location": "剣と盾のダンジョン",
        "phase": "ダンジョン"
      },
      "tags": [
        "ボス"
      ],
      "notes": "剣と盾のダンジョン"
    },
    {
      "id": "d9",
      "name": "ゴルゴン",
      "no": "9",
      "kind": "boss",
      "tactic": "回転斬りを当てる。ディンが盾になったら四季のロッドで離す。最後は手の甲から跳び、額の赤い核を斬る。",
      "source": "https://i-njoy.net/zd7_d09.html",
      "image": "",
      "attrs": {
        "weak": "回転斬りを当てる",
        "location": "ゴルゴン城",
        "phase": "最終戦"
      },
      "tags": [
        "ボス"
      ],
      "notes": "ゴルゴン城"
    },
    {
      "id": "boss-j1",
      "name": "ハーロン",
      "no": "10",
      "kind": "boss",
      "tactic": "胴を斬ってカボチャだけにする。腕輪で頭を持ち上げ、出てきた小さな本体に投げる。",
      "source": "https://i-njoy.net/zd7_j01.html",
      "image": "",
      "attrs": {
        "weak": "胴を斬ってカボチャだけにする",
        "location": "魂の墓",
        "phase": "ダンジョン"
      },
      "tags": [
        "ボス"
      ],
      "notes": "魂の墓"
    },
    {
      "id": "boss-j2",
      "name": "グルン",
      "no": "11",
      "kind": "boss",
      "tactic": "頭が開くタイミングで爆弾を投げ入れる。顔が赤で止まると有効。弾切れ時は火の玉に混じる爆弾を拾う。",
      "source": "https://i-njoy.net/zd7_j02.html",
      "image": "",
      "attrs": {
        "weak": "頭が開くタイミングで爆弾を投げ入れる",
        "location": "翼のダンジョン",
        "phase": "ダンジョン"
      },
      "tags": [
        "ボス"
      ],
      "notes": "翼のダンジョン"
    },
    {
      "id": "boss-j3",
      "name": "影オババ",
      "no": "12",
      "kind": "boss",
      "tactic": "実体が見えても振り向かず、向かいの壁に撃つ。跳ね返った弾を背後に当てる。影が4つに分かれたら逃げる。",
      "source": "https://i-njoy.net/zd7_j03.html",
      "image": "",
      "attrs": {
        "weak": "実体が見えても振り向かず、向かいの壁に撃つ",
        "location": "月影のほこら",
        "phase": "ダンジョン"
      },
      "tags": [
        "ボス"
      ],
      "notes": "月影のほこら"
    },
    {
      "id": "boss-j4",
      "name": "パタラ",
      "no": "13",
      "kind": "boss",
      "tactic": "大きな目にフックを当て、動きが止まった間に剣で攻める。小さい目は倒しても補充される。",
      "source": "https://i-njoy.net/zd7_j04.html",
      "image": "",
      "attrs": {
        "weak": "大きな目にフックを当て、動きが止まった間に剣で攻める",
        "location": "どくろダンジョン",
        "phase": "ダンジョン"
      },
      "tags": [
        "ボス"
      ],
      "notes": "どくろダンジョン"
    },
    {
      "id": "boss-j5",
      "name": "バロム",
      "no": "14",
      "kind": "boss",
      "tactic": "つえのブロックを雲の通り道に置き、壁沿いを進む雲を合流させる。ひとつに戻ったところを斬る。",
      "source": "https://i-njoy.net/zd7_j05.html",
      "image": "",
      "attrs": {
        "weak": "つえのブロックを雲の通り道に置き、壁沿いを進む雲を合流させる",
        "location": "王冠のダンジョン",
        "phase": "ダンジョン"
      },
      "tags": [
        "ボス"
      ],
      "notes": "王冠のダンジョン"
    },
    {
      "id": "boss-j6",
      "name": "オクタゴン",
      "no": "15",
      "kind": "boss",
      "tactic": "水上では壁に反射させた木の実で殻の裏を狙う。正面を向いたら斬る。潜ったら追い、胴を攻撃する。",
      "source": "https://i-njoy.net/zd7_j06.html",
      "image": "",
      "attrs": {
        "weak": "水上では壁に反射させた木の実で殻の裏を狙う",
        "location": "人魚の洞窟",
        "phase": "ダンジョン"
      },
      "tags": [
        "ボス"
      ],
      "notes": "人魚の洞窟"
    },
    {
      "id": "boss-j7",
      "name": "プラズマリン",
      "no": "16",
      "kind": "boss",
      "tactic": "弾を撃った直後にフックで入れ替わる。自分のいた位置に本体を移し、飛んでくる弾に当てる。",
      "source": "https://i-njoy.net/zd7_j07.html",
      "image": "",
      "attrs": {
        "weak": "弾を撃った直後にフックで入れ替わる",
        "location": "ジャブジャブ様のお腹",
        "phase": "ダンジョン"
      },
      "tags": [
        "ボス"
      ],
      "notes": "ジャブジャブ様のお腹"
    },
    {
      "id": "boss-j8",
      "name": "ゴーリガン",
      "no": "17",
      "kind": "boss",
      "tactic": "拳は剣で反射。平手の間に爆弾を投げる。次は背後の壁で木の実を反射。最後は撃たれなかった鉄球を引いて放す。",
      "source": "https://i-njoy.net/zd7_j08.html",
      "image": "",
      "attrs": {
        "weak": "拳は剣で反射",
        "location": "いにしえの墓",
        "phase": "ダンジョン"
      },
      "tags": [
        "ボス"
      ],
      "notes": "いにしえの墓"
    },
    {
      "id": "j9",
      "name": "ベラン",
      "no": "18",
      "kind": "boss",
      "tactic": "ハテナの実を撃ち、フックで離して剣で攻撃。妖精の姿は本体を斬る。カメは着地後の顔、クモは爆弾で止めてから斬り、ハチは隅で迎え撃つ。",
      "source": "https://i-njoy.net/zd7_j09.html",
      "image": "",
      "attrs": {
        "weak": "ハテナの実を撃ち、フックで離して剣で攻撃",
        "location": "暗黒の塔",
        "phase": "最終戦"
      },
      "tags": [
        "ボス"
      ],
      "notes": "暗黒の塔"
    },
    {
      "id": "twin",
      "name": "ツインローバ",
      "no": "19",
      "kind": "boss",
      "tactic": "炎を氷の魔女へ、氷を炎の魔女へ剣で打ち返す。合体後は赤か青のときに斬る。二色に分かれたらまめでっぽうで撃つ。",
      "source": "https://i-njoy.net/zd7_07.html",
      "image": "",
      "attrs": {
        "weak": "炎を氷の魔女へ、氷を炎の魔女へ剣で打ち返す",
        "location": "儀式の間",
        "phase": "儀式の間"
      },
      "tags": [
        "ボス"
      ],
      "notes": "儀式の間"
    },
    {
      "id": "ganon",
      "name": "ガノン",
      "no": "20",
      "kind": "boss",
      "tactic": "マスターソードとジャンプ装備を用意する。床を叩く瞬間に跳び、攻撃直後に切り込む。青い空間では上下左右の操作が逆になる。",
      "source": "https://i-njoy.net/zd7_07.html",
      "image": "",
      "attrs": {
        "weak": "マスターソードとジャンプ装備を用意する",
        "location": "儀式の間",
        "phase": "儀式の間"
      },
      "tags": [
        "ボス"
      ],
      "notes": "儀式の間"
    }
  ],
  "mapFiles": [
    {
      "id": "oracles-h",
      "label": "ホロドラム　冒険の道順",
      "file": "maps/oracles-h.webp"
    },
    {
      "id": "oracles-hc",
      "label": "ホロドラム　かけら・宝石・交換",
      "file": "maps/oracles-hc.webp"
    },
    {
      "id": "oracles-u",
      "label": "ウーラ世界　火山と四季の神殿",
      "file": "maps/oracles-u.webp"
    },
    {
      "id": "oracles-n",
      "label": "ラブレンヌ　今の世界",
      "file": "maps/oracles-n.webp"
    },
    {
      "id": "oracles-p",
      "label": "ラブレンヌ　昔の世界",
      "file": "maps/oracles-p.webp"
    },
    {
      "id": "oracles-nc",
      "label": "ラブレンヌ　今の寄り道",
      "file": "maps/oracles-nc.webp"
    },
    {
      "id": "oracles-pc",
      "label": "ラブレンヌ　昔の寄り道",
      "file": "maps/oracles-pc.webp"
    },
    {
      "id": "oracles-d1",
      "label": "大地の章 Lv1 ねっこのダンジョン",
      "file": "maps/oracles-d1.webp"
    },
    {
      "id": "oracles-d2",
      "label": "大地の章 Lv2 蛇のなきがら",
      "file": "maps/oracles-d2.webp"
    },
    {
      "id": "oracles-d3",
      "label": "大地の章 Lv3 どくがの巣穴",
      "file": "maps/oracles-d3.webp"
    },
    {
      "id": "oracles-d4",
      "label": "大地の章 Lv4 龍の舞うダンジョン",
      "file": "maps/oracles-d4.webp"
    },
    {
      "id": "oracles-d5",
      "label": "大地の章 Lv5 一角獣の洞くつ",
      "file": "maps/oracles-d5.webp"
    },
    {
      "id": "oracles-d6",
      "label": "大地の章 Lv6 古代の遺跡",
      "file": "maps/oracles-d6.webp"
    },
    {
      "id": "oracles-d7",
      "label": "大地の章 Lv7 冒険者の墓",
      "file": "maps/oracles-d7.webp"
    },
    {
      "id": "oracles-d8",
      "label": "大地の章 Lv8 剣と盾のダンジョン",
      "file": "maps/oracles-d8.webp"
    },
    {
      "id": "oracles-d9",
      "label": "大地の章 ゴルゴン城",
      "file": "maps/oracles-d9.webp"
    },
    {
      "id": "oracles-d10",
      "label": "大地の章 勇者の洞くつ",
      "file": "maps/oracles-d10.webp"
    },
    {
      "id": "oracles-j1",
      "label": "時空の章 Lv1 魂の墓",
      "file": "maps/oracles-j1.webp"
    },
    {
      "id": "oracles-j2",
      "label": "時空の章 Lv2 翼のダンジョン",
      "file": "maps/oracles-j2.webp"
    },
    {
      "id": "oracles-j3",
      "label": "時空の章 Lv3 月影のほこら",
      "file": "maps/oracles-j3.webp"
    },
    {
      "id": "oracles-j4",
      "label": "時空の章 Lv4 どくろダンジョン",
      "file": "maps/oracles-j4.webp"
    },
    {
      "id": "oracles-j5",
      "label": "時空の章 Lv5 王冠のダンジョン",
      "file": "maps/oracles-j5.webp"
    },
    {
      "id": "oracles-j6",
      "label": "時空の章 Lv6 人魚の洞窟",
      "file": "maps/oracles-j6.webp"
    },
    {
      "id": "oracles-j7",
      "label": "時空の章 Lv7 ジャブジャブ様のお腹",
      "file": "maps/oracles-j7.webp"
    },
    {
      "id": "oracles-j8",
      "label": "時空の章 Lv8 いにしえの墓",
      "file": "maps/oracles-j8.webp"
    },
    {
      "id": "oracles-j9",
      "label": "時空の章 暗黒の塔",
      "file": "maps/oracles-j9.webp"
    },
    {
      "id": "oracles-j10",
      "label": "時空の章 勇者の洞くつ",
      "file": "maps/oracles-j10.webp"
    },
    {
      "id": "oracles-ritual",
      "label": "儀式の間　最後の戦い",
      "file": "maps/oracles-ritual.webp"
    },
    {
      "id": "oracles-hq",
      "label": "ホロドラム　連動・栽培・山道",
      "file": "maps/oracles-hq.webp"
    },
    {
      "id": "oracles-s1",
      "label": "冬の森とメガネ池　｜　Lv2 → Lv5",
      "file": "maps/oracles-s1.webp"
    },
    {
      "id": "oracles-s2",
      "label": "コッコ山　｜　春の花・冬の雪・夏のツタ",
      "file": "maps/oracles-s2.webp"
    },
    {
      "id": "oracles-s3",
      "label": "スプール沼と迷いの森　｜　Lv3 → Lv6",
      "file": "maps/oracles-s3.webp"
    },
    {
      "id": "oracles-s4",
      "label": "墓地と神殿跡　｜　Lv7 → Lv8",
      "file": "maps/oracles-s4.webp"
    },
    {
      "id": "oracles-sea",
      "label": "ゾーラ海　｜　水面・海底と二つの時代",
      "file": "maps/oracles-sea.webp"
    },
    {
      "id": "oracles-book",
      "label": "昔の図書館　｜　封印の本と見えない足場",
      "file": "maps/oracles-book.webp"
    },
    {
      "id": "oracles-isle",
      "label": "ミカヅキ島とあらしの海　｜　潜水の分岐",
      "file": "maps/oracles-isle.webp"
    },
    {
      "id": "oracles-pd1",
      "label": "ねっこのダンジョン　｜　四隅のブロックと宝箱",
      "file": "maps/oracles-pd1.webp"
    },
    {
      "id": "oracles-pd3",
      "label": "どくがの巣穴　｜　石像とボス鍵",
      "file": "maps/oracles-pd3.webp"
    },
    {
      "id": "oracles-pd5",
      "label": "一角獣の洞くつ　｜　連動する像と4個の宝箱",
      "file": "maps/oracles-pd5.webp"
    },
    {
      "id": "oracles-pj2",
      "label": "翼のダンジョン　｜　色パネルと石像",
      "file": "maps/oracles-pj2.webp"
    },
    {
      "id": "oracles-pj3",
      "label": "月影のほこら　｜　隠し鍵と燭台",
      "file": "maps/oracles-pj3.webp"
    },
    {
      "id": "oracles-pj5",
      "label": "王冠のダンジョン　｜　杖と連動する像",
      "file": "maps/oracles-pj5.webp"
    },
    {
      "id": "oracles-pj7",
      "label": "ジャブジャブ様のお腹　｜　水位とフック",
      "file": "maps/oracles-pj7.webp"
    },
    {
      "id": "oracles-climate",
      "label": "四季のロッド　｜　足場の変化",
      "file": "maps/oracles-climate.webp"
    }
  ],
  "templates": [
    {
      "id": "tpl-chest",
      "label": "宝箱"
    },
    {
      "id": "tpl-get",
      "label": "入手"
    },
    {
      "id": "tpl-look",
      "label": "調べる"
    }
  ],
  "settings": {
    "difficulty": "normal",
    "labels": {},
    "callout": {},
    "places": {},
    "achieveTags": [
      "story",
      "deadline",
      "request",
      "trophy",
      "item",
      "battle",
      "heart",
      "secret",
      "ring",
      "trade"
    ]
  },
  "imageFiles": []
};
  if (typeof module === "object" && module.exports) module.exports = pack;
  if (!Array.isArray(root.BUNDLED_GAMES)) root.BUNDLED_GAMES = [];
  if (!root.BUNDLED_GAMES.some(p => p && p.game && p.game.id === pack.game.id)) root.BUNDLED_GAMES.push(pack);
})(globalThis);
