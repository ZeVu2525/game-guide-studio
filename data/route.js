// var にする。const だとこの束縛が優先され、ゲームを切り替えても globalThis.ROUTE の中身が画面に出ない。
var ROUTE = {
  first: [
    {
      chapterId: "q1-ch01",
      title: "表ゼルダ",
      sections: [
        {
          id: "q1-ch01-sec-1",
          title: "ゲーム開始からLEVEL-1クリアまで",
          map: "q1-level-1",
          note: "手に入るもの:弓・ブーメラン・地図・コンパス・ハートの器・トライフォース1。"
        },
        {
          id: "q1-ch00-sec-1",
          title: "地上回収(LEVEL-2前)",
          map: "q1-overworld"
        },
        {
          id: "q1-ch02-sec-1",
          title: "LEVEL-2 ムーン(D13)",
          map: "q1-level-2",
          note: "手に入るもの:マジカルブーメラン・ハートの器・トライフォース2。"
        },
        {
          id: "q1-ch01-sec-mx684w3i",
          title: "地上回収(LEVEL-3前)"
        },
        {
          id: "q1-ch01-sec-mx69o2lq",
          title: "LEVEL-3 マンジ",
          map: "q1-level-3",
          note: "手に入るもの:いかだ・地図・コンパス・ハートの器・トライフォース3。"
        },
        {
          id: "q1-ch05-sec-1",
          title: "LEVEL-4 スネーク(E6)",
          map: "q1-level-4",
          note: "手に入るもの:はしご・地図・ハートの器・トライフォース4。"
        },
        {
          id: "q1-ch04-sec-1",
          title: "地上回収(LEVEL-5前)",
          map: "maps/q1-overworld.png"
        },
        {
          id: "q1-ch07-sec-1",
          title: "LEVEL-5 リザード(A12)",
          map: "q1-level-5",
          note: "手に入るもの:笛・ボム所持数アップ1・ハートの器・トライフォース5。"
        },
        {
          id: "q1-ch01-sec-mx7h7ty0",
          title: "地上回収-LEVEL6前",
          map: "maps/q1-overworld.png"
        },
        {
          id: "q1-ch08-sec-1",
          title: "LEVEL-6 ドラゴン(C3)",
          map: "q1-level-6",
          note: "手に入るもの:魔法の杖・ハートの器・トライフォース6。"
        },
        {
          id: "q1-ch08-sec-mx7hpfgk",
          title: "地上回収-LEVEL7前",
          map: "maps/q1-overworld.png"
        },
        {
          id: "q1-ch09-sec-1",
          title: "LEVEL-7 デーモン(E3)",
          map: "q1-level-7",
          note: "手に入るもの:赤いロウソク・ボム所持数アップ2・地図・ハートの器・トライフォース7。"
        },
        {
          id: "q1-ch01-sec-mx7nyh1k",
          title: "地上回収-LEVEL8前",
          map: "maps/q1-overworld.png"
        },
        {
          id: "q1-ch10-sec-1",
          title: "LEVEL-8 ライオン(F14)",
          map: "q1-level-8",
          note: "手に入るもの:魔法の書・マジカルキー・ハートの器・トライフォース8。"
        },
        {
          id: "q1-ch01-sec-mx7ofg7m",
          title: "地上回収-LEVEL9前",
          map: "maps/q1-overworld.png"
        },
        {
          id: "q1-ch11-sec-1",
          title: "LEVEL-9 デスマウンテン(A6)",
          map: "q1-level-9",
          note: "手に入るもの:レッドリング・シルバーの矢・地図。ガノンを倒してゼルダを救出。"
        }
      ],
      items: [
        {
          id: "q1-ch00-02",
          flag: "story",
          flags: [
            "story",
            "item"
          ],
          title: "木の剣（ソード）を受け取る",
          detail: "スタート画面の洞窟に入り、老人から剣を受け取る。",
          section: "q1-ch01-sec-1",
          blocks: [
            {
              type: "text",
              html: "スタート画面の洞窟に入り、老人から剣を受け取る。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0101",
          location: "H8",
          items: [
            {
              id: "q1-wood-sword",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch01-01",
          flag: "dungeon",
          flags: [
            "dungeon",
            "battle"
          ],
          title: "LEVEL-1の入口(D8)",
          detail: "スタート地点から東へ1画面、北へ4画面進み、西へ延びる長い橋を渡った先の大木が入口。",
          section: "q1-ch01-sec-1",
          blocks: [
            {
              type: "text",
              html: "スタート地点から東へ1画面、北へ4画面進み、西へ延びる長い橋を渡った先の大木が入口。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/68350",
          location: "D8"
        },
        {
          id: "q1-ch01-02",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "コンパスを取る",
          detail: "手順\n1 東の部屋でカギ持ちのスタルフォスを倒しカギを取る\n2 西へ2部屋進んで、キースを全滅させ、カギを取る\n3 東へ1部屋戻り、北のカギ扉を開ける\n4 スタルフォスの部屋を素通りし、北の部屋へ\n5 スタルフォスを倒し、カギを取る\n6 右の部屋でコンパスを取る",
          section: "q1-ch01-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 東の部屋でカギ持ちのスタルフォスを倒しカギを取る",
                "2 西へ2部屋進んで、キースを全滅させ、カギを取る",
                "3 東へ1部屋戻り、北のカギ扉を開ける",
                "4 スタルフォスの部屋を素通りし、北の部屋へ",
                "5 スタルフォスを倒し、カギを取る",
                "6 右の部屋でコンパスを取る"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0102",
          items: [
            {
              id: "q1-compass-1",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch01-03",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "地図を取る",
          detail: "手順\n1 西へ2部屋行き、北の扉を開ける\n2 東の部屋に行き、地図を取る",
          section: "q1-ch01-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 西へ2部屋行き、北の扉を開ける",
                "2 東の部屋に行き、地図を取る"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0102",
          items: [
            {
              id: "q1-map-1",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch01-04",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "弓を取る",
          detail: "手順\n1 北へ1部屋進んで、カギ持ちのスタルフォスを倒し、カギを取る\n2 さらに北へ1部屋進んで、ゴーリアを倒し、爆弾とカギを取る(ゴーリアや青オクタロック、モリブリンは爆弾を落としやすい)\n3 西の部屋で左のブロックを押すと階段が出る\n4 地下室で弓を取る\n弓だけでは撃てない\n矢はショップで買う。1発1ルピー",
          section: "q1-ch01-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 北へ1部屋進んで、カギ持ちのスタルフォスを倒し、カギを取る",
                "2 さらに北へ1部屋進んで、ゴーリアを倒し、爆弾とカギを取る(ゴーリアや青オクタロック、モリブリンは爆弾を落としやすい)",
                "3 西の部屋で左のブロックを押すと階段が出る",
                "4 地下室で弓を取る"
              ],
              columns: 1
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>弓だけでは撃てない</b>",
                  icon: {
                    kind: "badge",
                    label: "TIPS",
                    color: "#1677a8",
                    bg: "#e5f4ff"
                  }
                },
                {
                  type: "text",
                  html: "矢はショップで買う。1発1ルピー"
                }
              ],
              bg: "#e5f4ff",
              border: "#1677a8",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1"
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0102",
          items: [
            {
              id: "q1-bow",
              qty: 1
            },
            {
              id: "q1-bombs",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch01-05",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "ブーメランを取り、ボス部屋へ",
          detail: "手順\n1 地図の部屋へ戻り、右のカギ扉を開ける\n2 モリブリンを倒してブーメランを取る\n3 右の部屋でフロアマスターを全滅させ、カギを取る\n4 北のカギ扉の先がボス部屋",
          section: "q1-ch01-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 地図の部屋へ戻り、右のカギ扉を開ける",
                "2 モリブリンを倒してブーメランを取る",
                "3 右の部屋でフロアマスターを全滅させ、カギを取る",
                "4 北のカギ扉の先がボス部屋"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0102",
          items: [
            {
              id: "q1-boomerang",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch01-06",
          flag: "battle",
          flags: [
            "battle",
            "item"
          ],
          title: "ボス:アクアメンタス",
          detail: "部屋の左側から、火の玉の間をすり抜けて頭に剣を当てる。",
          section: "q1-ch01-sec-1",
          blocks: [
            {
              type: "text",
              html: "部屋の左側から、火の玉の間をすり抜けて頭に剣を当てる。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0102",
          items: [
            {
              id: "q1-heart-l1",
              qty: 1
            }
          ],
          enemies: [
            "en-aquamentus"
          ]
        },
        {
          id: "q1-ch01-07",
          flag: "item",
          flags: [
            "item",
            "caution"
          ],
          title: "トライフォース1を取る",
          detail: "ボスのハートの器を取ってから、東の部屋のトライフォースを取る。",
          section: "q1-ch01-sec-1",
          blocks: [
            {
              type: "text",
              html: "ボスのハートの器を取ってから、東の部屋のトライフォースを取る。"
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>トライフォースを取ると外に出る</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "取った瞬間にダンジョンの外へ戻される。取り残しがないか確認してから取る（PixelGuides）。"
                }
              ],
              bg: "#fff0f1",
              border: "#b72d38",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1"
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0102",
          items: [
            {
              id: "q1-triforce-1",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch00-05",
          flag: "heart",
          flags: [
            "heart",
            "item"
          ],
          title: "ハートの器(北東の大岩 C13)",
          detail: "テクタイトを片付け、中央の大きな岩の右下の角をバクダンで爆破する。洞窟でハートの器を選ぶ。\n行き方\nLEVEL-1から東へ1、北へ1、東へ4画面。",
          section: "q1-ch00-sec-1",
          blocks: [
            {
              type: "text",
              html: "テクタイトを片付け、中央の大きな岩の右下の角をバクダンで爆破する。洞窟でハートの器を選ぶ。"
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>行き方</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "LEVEL-1から東へ1、北へ1、東へ4画面。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0101",
          location: "C13",
          items: [
            {
              id: "q1-heart-c13",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch00-18",
          flag: "story",
          flags: [
            "story",
            "item",
            "battle"
          ],
          title: "ホワイトソードを受け取る(A11)",
          detail: "滝の上の洞窟。ハートの器が5個以上あるので受け取れる。途中の青いライネルは強いので、いまは倒さずに避けて進む。\n行き方\n北へ1、西へ2、北へ1画面",
          section: "q1-ch00-sec-1",
          blocks: [
            {
              type: "text",
              html: "滝の上の洞窟。ハートの器が5個以上あるので受け取れる。途中の青いライネルは強いので、いまは倒さずに避けて進む。"
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>行き方</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "北へ1、西へ2、北へ1画面"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0101",
          location: "A11",
          items: [
            {
              id: "q1-white-sword",
              qty: 1
            }
          ]
        },
        {
          id: "user-mx63vlqp-eo9c",
          flag: "shop",
          title: "ギャンブル(H7)",
          detail: "50ルピー当たるまでセーブ&リセット\n行き方\nリセットからスタート地点に戻り、西に1画面",
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0101",
          section: "q1-ch00-sec-1",
          blocks: [
            {
              type: "text",
              html: "50ルピー当たるまでセーブ&amp;リセット"
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>行き方</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "リセットからスタート地点に戻り、西に1画面"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ]
        },
        {
          id: "q1-ch00-12",
          flag: "shop",
          flags: [
            "shop",
            "item"
          ],
          title: "青いロウソクを買う(60ルピー)",
          detail: "G7のショップで青いロウソクを買う。ここから先は木を燃やす秘密が増える。\n1画面1回まで\n青いロウソクの火は、画面に入るたび1回だけ。外したら画面を出て入り直す\n行き方\n北に1画面を行った先の洞窟",
          section: "q1-ch00-sec-1",
          blocks: [
            {
              type: "text",
              html: "G7のショップで青いロウソクを買う。ここから先は木を燃やす秘密が増える。"
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>1画面1回まで</b>",
                  icon: {
                    kind: "badge",
                    label: "TIPS",
                    color: "#1677a8",
                    bg: "#e5f4ff"
                  }
                },
                {
                  type: "text",
                  html: "青いロウソクの火は、画面に入るたび1回だけ。外したら画面を出て入り直す"
                }
              ],
              bg: "#e5f4ff",
              border: "#1677a8",
              pad: 12
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>行き方</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "北に1画面を行った先の洞窟"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "b:2",
            "b:1",
            "s:items",
            "s:place"
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0101",
          location: "G7",
          items: [
            {
              id: "q1-blue-candle",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch00-11",
          flag: "shop",
          title: "30ルピー(G8)",
          detail: "東に1画面。北の岩壁の、くぼみから左へ2マス目をバクダンで爆破する。",
          section: "q1-ch00-sec-1",
          blocks: [
            {
              type: "text",
              html: "東に1画面。北の岩壁の、くぼみから左へ2マス目をバクダンで爆破する。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0101",
          location: "G8"
        },
        {
          id: "q1-ch00-04",
          flag: "heart",
          flags: [
            "heart",
            "item"
          ],
          title: "ハートの器(南の海岸 H12)",
          detail: "北の岩壁をバクダンで爆破する。場所は北へ抜ける通路のすぐ左。洞窟では薬ではなくハートの器を選ぶ。\n必ずハートの器を選ぶ\n老人は「ハートの器」か「薬」のどちらか1つしかくれない。薬を選ぶとこのハートは取れなくなる\n行き方\n南に1つ(スタート地点)、東に4画面を行った先",
          section: "q1-ch00-sec-1",
          blocks: [
            {
              type: "text",
              html: "北の岩壁をバクダンで爆破する。場所は北へ抜ける通路のすぐ左。洞窟では薬ではなくハートの器を選ぶ。"
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>必ずハートの器を選ぶ</b>",
                  icon: {
                    kind: "badge",
                    label: "重要",
                    color: "#b45309",
                    bg: "#fff4e5"
                  }
                },
                {
                  type: "text",
                  html: "老人は「ハートの器」か「薬」のどちらか1つしかくれない。薬を選ぶとこのハートは取れなくなる"
                }
              ],
              bg: "#fff4e5",
              border: "#b45309",
              pad: 12
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>行き方</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "南に1つ(スタート地点)、東に4画面を行った先"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          flow: [
            "b:2",
            "b:0",
            "b:1",
            "s:items",
            "s:place"
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0101",
          location: "H12",
          items: [
            {
              id: "q1-heart-h12",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch00-22",
          flag: "shop",
          title: "100ルピー(G12)",
          detail: "北に1画面行った先。中央2×2に並んだ右下の木を燃やす。",
          section: "q1-ch00-sec-1",
          blocks: [
            {
              type: "text",
              html: "北に1画面行った先。中央2×2に並んだ右下の木を燃やす。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0101",
          location: "G12"
        },
        {
          id: "q1-ch00-23",
          flag: "shop",
          title: "10ルピー(F12)",
          detail: "北に1画面行った先。中央左に縦2つ並んだ下の木を燃やす。",
          section: "q1-ch00-sec-1",
          blocks: [
            {
              type: "text",
              html: "北に1画面行った先。中央左に縦2つ並んだ下の木を燃やす。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0101",
          location: "F12"
        },
        {
          id: "q1-ch00-14",
          flag: "shop",
          flags: [
            "shop",
            "item"
          ],
          title: "マジカルシールドを買う(E14 90ルピー)",
          detail: "行き方\n東に2つ、北に1つ画面を行った先\n画面の一番南東の木を燃やすと階段が出る。ここではマジカルシールドが最安の90ルピーで買える。\n品ぞろえ(E14)\nマジカルシールド90・エサ100・ハート10(ZeldaCollection)。ほかの店ではシールドは130か160。",
          section: "q1-ch00-sec-1",
          blocks: [
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "行き方",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "東に2つ、北に1つ画面を行った先"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            },
            {
              type: "text",
              html: "画面の一番南東の木を燃やすと階段が出る。ここではマジカルシールドが最安の90ルピーで買える。"
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>品ぞろえ(E14)</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "マジカルシールド90・エサ100・ハート10(ZeldaCollection)。ほかの店ではシールドは130か160。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0101",
          location: "E14",
          items: [
            {
              id: "q1-magic-shield",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch02-01",
          flag: "dungeon",
          title: "LEVEL-2の入口(D13)",
          detail: "西に1、北に1画面の森の中の開けた場所にある入口に入る",
          section: "q1-ch02-sec-1",
          blocks: [
            {
              type: "text",
              html: "西に1、北に1画面の森の中の開けた場所にある入口に入る"
            }
          ],
          source: "https://pixelguides.org/the-legend-of-zelda/quest-1-level-2/",
          location: "D13"
        },
        {
          id: "q1-ch02-02",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "カギを集めつつマジカルブーメランを取る",
          detail: "手順\n1 東の部屋に入り、ローブを倒し、カギを入手。元の部屋に戻る\n2 北へ1部屋進む\n3 西の部屋でローブを倒し、カギを取る\n4 東へ2部屋、北へ2部屋進み、カギを取る\n5 東の部屋で、敵を全滅させ、マジカルブーメラン入手",
          section: "q1-ch02-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 東の部屋に入り、ローブを倒し、カギを入手。元の部屋に戻る",
                "2 北へ1部屋進む",
                "3 西の部屋でローブを倒し、カギを取る",
                "4 東へ2部屋、北へ2部屋進み、カギを取る",
                "5 東の部屋で、敵を全滅させ、マジカルブーメラン入手"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0103",
          items: [
            {
              id: "q1-magic-boomerang",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch02-05",
          flag: "dungeon",
          title: "ボス部屋へ",
          detail: "手順\n1 左の部屋に戻り、北へ2部屋進む\n2 敵を倒し、北へ1部屋進む\n3 北へ1部屋進み、敵を倒すとボス部屋へ進める",
          section: "q1-ch02-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 左の部屋に戻り、北へ2部屋進む",
                "2 敵を倒し、北へ1部屋進む",
                "3 北へ1部屋進み、敵を倒すとボス部屋へ進める"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0103"
        },
        {
          id: "q1-ch02-06",
          flag: "battle",
          flags: [
            "battle",
            "item"
          ],
          title: "ボス:ドドンゴ",
          detail: "口の前にバクダンを置いて飲み込ませる。剣だけでは倒せない。",
          section: "q1-ch02-sec-1",
          blocks: [
            {
              type: "text",
              html: "口の前にバクダンを置いて飲み込ませる。剣だけでは倒せない。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0103",
          items: [
            {
              id: "q1-heart-l2",
              qty: 1
            }
          ],
          enemies: [
            "en-dodongo"
          ],
          enemyNote: "2回飲ませると倒せる（PixelGuides）。"
        },
        {
          id: "q1-ch02-07",
          flag: "item",
          title: "トライフォース2を取る",
          detail: "ハートの器を取ってからトライフォースを取る。",
          section: "q1-ch02-sec-1",
          blocks: [
            {
              type: "text",
              html: "ハートの器を取ってからトライフォースを取る。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0103",
          items: [
            {
              id: "q1-triforce-2",
              qty: 1
            }
          ]
        },
        {
          id: "user-mx685t7p-wcnf",
          flag: "shop",
          title: "10ルピー(E15)",
          detail: "東に2画面進む。右の青モスをブーメランでどかすと階段がある。",
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0101",
          section: "q1-ch01-sec-mx684w3i",
          location: "E15",
          blocks: [
            {
              type: "text",
              html: "東に2画面進む。右の青モスをブーメランでどかすと階段がある。"
            }
          ]
        },
        {
          id: "q1-ch00-10",
          flag: "shop",
          title: "30ルピー(D14)",
          detail: "西に1、北に1画面進み、右のアモス像に触れて動かすと隠し階段がある。",
          section: "q1-ch01-sec-mx684w3i",
          blocks: [
            {
              type: "text",
              html: "西に1、北に1画面進み、右のアモス像に触れて動かすと隠し階段がある。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0101",
          location: "D14"
        },
        {
          id: "q1-ch00-06",
          flag: "shop",
          title: "30ルピー(C14)",
          detail: "北に1画面進み、北側の通路の右から2マス目をバクダンで爆破すると、秘密のルピー部屋に入れる。",
          section: "q1-ch01-sec-mx684w3i",
          blocks: [
            {
              type: "text",
              html: "北に1画面進み、北側の通路の右から2マス目をバクダンで爆破すると、秘密のルピー部屋に入れる。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0101",
          location: "C14"
        },
        {
          id: "q1-ch00-07",
          flag: "story",
          flags: [
            "story",
            "item"
          ],
          title: "手紙を受け取る(A15)",
          detail: "北へ1、東へ1画面進み、階段を上るとある山の洞窟で老人から手紙を受け取る\n薬が買えるようになる\n手紙をBボタンにセットし、薬屋の洞窟で使うと命の水を買えるようになる。",
          section: "q1-ch01-sec-mx684w3i",
          blocks: [
            {
              type: "text",
              html: "北へ1、東へ1画面進み、階段を上るとある山の洞窟で老人から手紙を受け取る"
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>薬が買えるようになる</b>",
                  icon: {
                    kind: "badge",
                    label: "TIPS",
                    color: "#1677a8",
                    bg: "#e5f4ff"
                  }
                },
                {
                  type: "text",
                  html: "手紙をBボタンにセットし、薬屋の洞窟で使うと命の水を買えるようになる。"
                }
              ],
              bg: "#e5f4ff",
              border: "#1677a8",
              pad: 12
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0101",
          location: "A15",
          items: [
            {
              id: "q1-letter",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch00-09",
          flag: "shop",
          flags: [
            "shop",
            "caution"
          ],
          title: "100ルピー(A16)",
          detail: "1画面南に戻り、東に1画面進み、岩壁の見えない通り道を北へ抜けると洞窟がある。\n255ルピー溜める\nここで所持金を255ルピー溜めてください。",
          section: "q1-ch01-sec-mx684w3i",
          blocks: [
            {
              type: "text",
              html: "1画面南に戻り、東に1画面進み、岩壁の見えない通り道を北へ抜けると洞窟がある。"
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>255ルピー溜める</b>",
                  icon: {
                    kind: "badge",
                    label: "重要",
                    color: "#b45309",
                    bg: "#fff4e5"
                  }
                },
                {
                  type: "text",
                  html: "ここで所持金を255ルピー溜めてください。"
                }
              ],
              bg: "#fff0f1",
              border: "#b72d38",
              pad: 12
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0101",
          location: "A16"
        },
        {
          id: "q1-ch00-15",
          flag: "heart",
          flags: [
            "heart",
            "item"
          ],
          title: "ハートの器(湖の東の森 E8)",
          detail: "セーブ&リセットし、スタート位置へ。\n西に1、北に2、西に1、北に1、東に1、北に1、東に1画面進み、南側の列の右から5本目の木を燃やす。階段の洞窟でハートの器を選ぶ。",
          section: "q1-ch01-sec-mx684w3i",
          blocks: [
            {
              type: "text",
              html: "セーブ&amp;リセットし、スタート位置へ。\n西に1、北に2、西に1、北に1、東に1、北に1、東に1画面進み、南側の列の右から5本目の木を燃やす。階段の洞窟でハートの器を選ぶ。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0101",
          location: "E8",
          items: [
            {
              id: "q1-heart-e8",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch00-08",
          flag: "shop",
          flags: [
            "shop",
            "item"
          ],
          title: "命の水を買えるようにする(G5の薬屋)",
          detail: "橋のある場所まで戻り、西に1画面進むとある洞窟。\n手紙を見せると、青い命の水(40ルピー)と赤い命の水(68ルピー)を買える。\nここではまだ買わない\n命の水\n青は1回、赤は2回全回復。赤は1回使うと青になる。",
          section: "q1-ch01-sec-mx684w3i",
          blocks: [
            {
              type: "text",
              html: "橋のある場所まで戻り、西に1画面進むとある洞窟。\n手紙を見せると、青い命の水(40ルピー)と赤い命の水(68ルピー)を買える。\n<span style=\"color:#c44949\">ここではまだ買わない</span>"
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>命の水</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "青は1回、赤は2回全回復。赤は1回使うと青になる。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0101",
          location: "G5",
          items: [
            {
              id: "q1-potion",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch00-24",
          flag: "shop",
          flags: [
            "shop",
            "item"
          ],
          title: "ブルーリングを買う(D5 250ルピー)",
          detail: "北に3画面進む。上段中央のアモスに触れると下に階段がある。中のショップでブルーリングを買う。受けるダメージが半分になる。\n品ぞろえ(D5)\nカギ80・ブルーリング250・エサ60。",
          section: "q1-ch01-sec-mx684w3i",
          blocks: [
            {
              type: "text",
              html: "北に3画面進む。上段中央のアモスに触れると下に階段がある。中のショップでブルーリングを買う。受けるダメージが半分になる。"
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>品ぞろえ(D5)</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "カギ80・ブルーリング250・エサ60。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0101",
          location: "D5",
          items: [
            {
              id: "q1-blue-ring",
              qty: 1
            }
          ]
        },
        {
          id: "user-mx68prwv-k1bm",
          flag: "caution",
          title: "E4には妖精の泉がある。",
          detail: "リスタートしたとき、ハートが3の状態で始まるので、この場所の妖精の泉は覚えておこう",
          parent: "q1-ch00-24",
          section: "q1-ch01-sec-mx684w3i",
          blocks: [
            {
              type: "text",
              html: "リスタートしたとき、ハートが3の状態で始まるので、この場所の妖精の泉は覚えておこう"
            }
          ]
        },
        {
          id: "user-mx697uzi-6w3k",
          flag: "story",
          title: "LEVEL-4入口",
          detail: "E4の妖精の泉で回復し、F6の桟橋まで行く。",
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0105",
          section: "q1-ch05-sec-1",
          location: "E6",
          blocks: [
            {
              type: "text",
              html: "E4の妖精の泉で回復し、F6の桟橋まで行く。"
            }
          ],
          flags: [
            "story",
            "dungeon"
          ]
        },
        {
          id: "q1-ch05-02",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "はしごを取る",
          detail: "手順\n1 左の部屋でキースを倒し、カギを取る\n2 右へ戻り、北へ2部屋進み、カギを取る\n3 左の部屋に入り、ロウソクで照らし、上の部屋に入る。\n4 部屋を照らし、カギを取り、上の部屋へ\n5 明かりは照らさず、すぐさま右の部屋へ\n6 バイヤーを全滅させ、右の部屋へ\n7 敵を全滅させ、左のブロックを動かし、隠し階段へ\n8 地下ではしご入手",
          section: "q1-ch05-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 左の部屋でキースを倒し、カギを取る",
                "2 右へ戻り、北へ2部屋進み、カギを取る",
                "3 左の部屋に入り、ロウソクで照らし、上の部屋に入る。",
                "4 部屋を照らし、カギを取り、上の部屋へ",
                "5 明かりは照らさず、すぐさま右の部屋へ",
                "6 バイヤーを全滅させ、右の部屋へ",
                "7 敵を全滅させ、左のブロックを動かし、隠し階段へ",
                "8 地下ではしご入手"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0106",
          items: [
            {
              id: "q1-ladder",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch05-04",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "地図を取る",
          detail: "手順\n1 左へ2部屋進む\n2 明かりを灯し、はしごを使って北のカギ扉へ\n3 右の部屋を照らし、地図を取る",
          section: "q1-ch05-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 左へ2部屋進む",
                "2 明かりを灯し、はしごを使って北のカギ扉へ",
                "3 右の部屋を照らし、地図を取る"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0106",
          items: [
            {
              id: "q1-map-4",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch05-05",
          flag: "dungeon",
          title: "ボス部屋へ",
          detail: "手順\n1 地図の部屋で北の壁をバクダンで爆破して進む\n2 さらに北の壁を爆破し、北の部屋でカギを取る\n3 南へ戻り、右の壁を爆破して進む\n4 バイヤーを全滅させ、左のブロックを押して右へ進むとボス部屋",
          section: "q1-ch05-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 地図の部屋で北の壁をバクダンで爆破して進む",
                "2 さらに北の壁を爆破し、北の部屋でカギを取る",
                "3 南へ戻り、右の壁を爆破して進む",
                "4 バイヤーを全滅させ、左のブロックを押して右へ進むとボス部屋"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0106"
        },
        {
          id: "q1-ch05-06",
          flag: "battle",
          flags: [
            "battle",
            "item"
          ],
          title: "ボス：グリオーク（2頭）",
          detail: "首につながった頭を剣で斬り続ける。",
          section: "q1-ch05-sec-1",
          blocks: [
            {
              type: "text",
              html: "首につながった頭を剣で斬り続ける。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0106",
          items: [
            {
              id: "q1-heart-l4",
              qty: 1
            }
          ],
          enemies: [
            "en-gleeok"
          ]
        },
        {
          id: "q1-ch05-07",
          flag: "item",
          title: "トライフォース4を取る",
          detail: "ハートの器を取ってからトライフォースを取る。",
          section: "q1-ch05-sec-1",
          blocks: [
            {
              type: "text",
              html: "ハートの器を取ってからトライフォースを取る。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0106",
          items: [
            {
              id: "q1-triforce-4",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch06-01",
          flag: "heart",
          flags: [
            "heart",
            "item"
          ],
          title: "ハートの器(東の海岸 F16)",
          detail: "桟橋から東に8画面進み、南に1、東に2画面、北に1画面進む。\n東の海岸沿いの水の上の足場に、はしごで渡ってハートの器を拾う。",
          section: "q1-ch04-sec-1",
          blocks: [
            {
              type: "text",
              html: "桟橋から東に8画面進み、南に1、東に2画面、北に1画面進む。\n東の海岸沿いの水の上の足場に、はしごで渡ってハートの器を拾う。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0107",
          location: "F16",
          items: [
            {
              id: "q1-heart-f16",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch04-01",
          flag: "heart",
          flags: [
            "heart",
            "item"
          ],
          title: "ハートの器(北東の島 C16)",
          detail: "北に3画面進み、D16の小さな桟橋からいかだで北へ渡り、洞窟でハートの器を選ぶ。",
          section: "q1-ch04-sec-1",
          blocks: [
            {
              type: "text",
              html: "北に3画面進み、D16の小さな桟橋からいかだで北へ渡り、洞窟でハートの器を選ぶ。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0105",
          location: "C16",
          items: [
            {
              id: "q1-heart-c16",
              qty: 1
            }
          ]
        },
        {
          id: "user-mx7e9kbb-dlnm",
          flag: "shop",
          title: "100ルピー(G3)",
          detail: "妖精の泉から南2、西1画面進む。中央の木の上から3番目を燃やす。",
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0101",
          section: "q1-ch04-sec-1",
          location: "G3",
          blocks: [
            {
              type: "text",
              html: "妖精の泉から南2、西1画面進む。中央の木の上から3番目を燃やす。"
            }
          ]
        },
        {
          id: "user-mx7el149-b2k1",
          flag: "story",
          title: "迷いの森(G2)",
          detail: "西に1画面行くと迷いの森。\n抜け出し方\n北、西、南、西",
          section: "q1-ch04-sec-1",
          location: "G2",
          blocks: [
            {
              type: "text",
              html: "西に1画面行くと迷いの森。"
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>抜け出し方</b>"
                },
                {
                  type: "text",
                  html: "北、西、南、西"
                }
              ],
              bg: "#e5f4ff",
              border: "#1677a8",
              pad: 12
            }
          ],
          flags: [
            "story",
            "caution"
          ]
        },
        {
          id: "user-mx7eiyno-x0bh",
          flag: "shop",
          title: "マジカルソード(C2)",
          detail: "迷いの森を抜けたら、北に4、東に1画面行き、右から2、上から1番目の墓石を動かす。",
          section: "q1-ch04-sec-1",
          items: [
            {
              id: "q1-magic-sword",
              qty: 1
            }
          ],
          blocks: [
            {
              type: "text",
              html: "迷いの森を抜けたら、北に4、東に1画面行き、右から2、上から1番目の墓石を動かす。"
            }
          ],
          flags: [
            "shop",
            "item"
          ]
        },
        {
          id: "user-mx7eq7pn-y98o",
          flag: "story",
          title: "パワーブレスレット入手",
          detail: "南、東2、北(右の階段)、東に進む。\n右上のアモスを動かし、パワーブレスレット入手",
          section: "q1-ch04-sec-1",
          items: [
            {
              id: "q1-bracelet",
              qty: 1
            }
          ],
          blocks: [
            {
              type: "text",
              html: "南、東2、北(右の階段)、東に進む。\n右上のアモスを動かし、パワーブレスレット入手"
            }
          ],
          flags: [
            "story",
            "item"
          ]
        },
        {
          id: "user-mx7fo801-ws77",
          flag: "story",
          title: "ワープポイント開放",
          detail: "西、南、北(左の階段)。岩を動かすとワープポイント開放。そのままB14に飛ぶ\nTIPS\nワープポイントからスタート地点、妖精の泉など行くことが可能に(H10・B14・C4・E10)",
          section: "q1-ch04-sec-1",
          location: "C4",
          blocks: [
            {
              type: "text",
              html: "西、南、北(左の階段)。岩を動かすとワープポイント開放。そのままB14に飛ぶ"
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>TIPS</b>"
                },
                {
                  type: "text",
                  html: "ワープポイントからスタート地点、妖精の泉など行くことが可能に(H10・B14・C4・E10)"
                }
              ],
              bg: "#e5f4ff",
              border: "#1677a8",
              pad: 12
            }
          ],
          flags: [
            "story",
            "shop"
          ]
        },
        {
          id: "q1-ch03-01",
          flag: "dungeon",
          title: "LEVEL-3の入口(H5)",
          detail: "妖精の泉から南へ3、東へ1画面で入口に着く",
          section: "q1-ch01-sec-mx69o2lq",
          blocks: [
            {
              type: "text",
              html: "妖精の泉から南へ3、東へ1画面で入口に着く"
            }
          ],
          source: "https://pixelguides.org/the-legend-of-zelda/quest-1-level-3/",
          location: "H5",
          enemies: [
            "en-darknut"
          ]
        },
        {
          id: "q1-ch03-02",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "コンパスを取る",
          detail: "手順\n1 左の部屋でカギを取る\n2 北へ1部屋進んで、敵を全滅させカギを取る\n3 北へ2部屋進み、敵を全滅させカギを取る\n4 南1、西へ1部屋進み、コンパスを取る",
          section: "q1-ch01-sec-mx69o2lq",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 左の部屋でカギを取る",
                "2 北へ1部屋進んで、敵を全滅させカギを取る",
                "3 北へ2部屋進み、敵を全滅させカギを取る",
                "4 南1、西へ1部屋進み、コンパスを取る"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0104",
          items: [
            {
              id: "q1-compass-3",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch03-03",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "いかだを取る(秘宝)",
          detail: "手順\n1 左のカギ扉を開け、タートナックを横又は後ろから全員倒す\n2 上の部屋に入り、カギを取り、戻る\n3 南の部屋の階段を下りる\n4 地下室でいかだを取る\nいかだの使い方\nいかだは装備しない。桟橋に乗ると自動で渡る。",
          section: "q1-ch01-sec-mx69o2lq",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 左のカギ扉を開け、タートナックを横又は後ろから全員倒す",
                "2 上の部屋に入り、カギを取り、戻る",
                "3 南の部屋の階段を下りる",
                "4 地下室でいかだを取る"
              ],
              columns: 1
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>いかだの使い方</b>",
                  icon: {
                    kind: "badge",
                    label: "TIPS",
                    color: "#1677a8",
                    bg: "#e5f4ff"
                  }
                },
                {
                  type: "text",
                  html: "いかだは装備しない。桟橋に乗ると自動で渡る。"
                }
              ],
              bg: "#e5f4ff",
              border: "#1677a8",
              pad: 12
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0104",
          items: [
            {
              id: "q1-raft",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch03-04",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "地図を取る",
          detail: "手順\n1 タートナックが3体いた中央の部屋に戻り、右の壁を爆弾で破壊し、先に進む\n2 北の部屋に入り、地図を取る。\n3 そのまま右の壁を爆弾で開け、ボス戦",
          section: "q1-ch01-sec-mx69o2lq",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 タートナックが3体いた中央の部屋に戻り、右の壁を爆弾で破壊し、先に進む",
                "2 北の部屋に入り、地図を取る。",
                "3 そのまま右の壁を爆弾で開け、ボス戦"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0104",
          items: [
            {
              id: "q1-map-3",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch03-05",
          flag: "battle",
          flags: [
            "battle",
            "item"
          ],
          title: "ボス：マンハンドラ",
          detail: "右の壁をバクダンで爆破するとボス部屋。本体の中央に重なるようにバクダンを置くと、まとめて口を壊せる。",
          section: "q1-ch01-sec-mx69o2lq",
          blocks: [
            {
              type: "text",
              html: "右の壁をバクダンで爆破するとボス部屋。本体の中央に重なるようにバクダンを置くと、まとめて口を壊せる。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0104",
          items: [
            {
              id: "q1-heart-l3",
              qty: 1
            }
          ],
          enemies: [
            "en-manhandla"
          ]
        },
        {
          id: "q1-ch03-06",
          flag: "item",
          title: "トライフォース3を取る",
          detail: "ハートの器を取り、いかだを持っているのを確認してからトライフォースを取る。",
          section: "q1-ch01-sec-mx69o2lq",
          blocks: [
            {
              type: "text",
              html: "ハートの器を取り、いかだを持っているのを確認してからトライフォースを取る。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0104",
          items: [
            {
              id: "q1-triforce-3",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch07-01",
          flag: "dungeon",
          title: "LEVEL-5の入口(A12)",
          detail: "B14から西に2画面進み、「迷いの丘」で北へ4回続けて進むと頂上に入口がある。",
          section: "q1-ch07-sec-1",
          blocks: [
            {
              type: "text",
              html: "B14から西に2画面進み、「迷いの丘」で北へ4回続けて進むと頂上に入口がある。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0108",
          location: "A12"
        },
        {
          id: "q1-ch07-02",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "笛を取る",
          detail: "手順\n1 北へ1部屋進んで、ギブドを全滅させ、カギを取る\n2 左の壁に爆弾を使用し次の部屋に行き、再度左の壁に爆弾を使用する。\n3 強敵青タートナックを倒し、左のブロックを動かし、階段へ\n4 先に進んで階段を上り、カギを使って左の部屋へ\n5 青タートナックを倒し、ブロックを動かして、階段へ\n6 笛を入手",
          section: "q1-ch07-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 北へ1部屋進んで、ギブドを全滅させ、カギを取る",
                "2 左の壁に爆弾を使用し次の部屋に行き、再度左の壁に爆弾を使用する。",
                "3 強敵青タートナックを倒し、左のブロックを動かし、階段へ",
                "4 先に進んで階段を上り、カギを使って左の部屋へ",
                "5 青タートナックを倒し、ブロックを動かして、階段へ",
                "6 笛を入手"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0108",
          items: [
            {
              id: "q1-recorder",
              qty: 1
            }
          ],
          enemies: [
            "en-dodongo",
            "en-polsvoice"
          ],
          enemyNote: "ポルスボイスは矢で倒すのが早い。"
        },
        {
          id: "q1-ch07-03",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "ボム袋を購入",
          detail: "手順\n1 階段の部屋に戻り、今度は下の扉の鍵を開ける\n2 カギを入手し、右の壁をバクダンで爆破して進む\n3 100ルピーでボム袋購入",
          section: "q1-ch07-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 階段の部屋に戻り、今度は下の扉の鍵を開ける",
                "2 カギを入手し、右の壁をバクダンで爆破して進む",
                "3 100ルピーでボム袋購入"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0108",
          items: [
            {
              id: "q1-bomb-up-1",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch07-06",
          flag: "dungeon",
          title: "ボス部屋へ",
          detail: "手順\n1 階段の部屋に戻り、階段に入って、最初入ってきた階段の部屋に戻る\n2 東に2部屋進み、明かりをつけて、ギブドを倒し、上の扉を開ける\n3 ドドンゴは無視し、右の部屋へ\n4 北へ3部屋進む\n5 左の部屋に行き、ギブドを全滅させ、カギを入手\n6 左の部屋に進み、ポルスボイスを全滅させ、ボス部屋へ(ポルスボイスはZL+Lで倒せる)",
          section: "q1-ch07-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 階段の部屋に戻り、階段に入って、最初入ってきた階段の部屋に戻る",
                "2 東に2部屋進み、明かりをつけて、ギブドを倒し、上の扉を開ける",
                "3 ドドンゴは無視し、右の部屋へ",
                "4 北へ3部屋進む",
                "5 左の部屋に行き、ギブドを全滅させ、カギを入手",
                "6 左の部屋に進み、ポルスボイスを全滅させ、ボス部屋へ(ポルスボイスはZL+Lで倒せる)"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0108"
        },
        {
          id: "q1-ch07-07",
          flag: "battle",
          flags: [
            "battle",
            "item"
          ],
          title: "ボス：ディグドガー",
          detail: "部屋に入ったら笛を吹いて小さくし、剣で倒す。",
          section: "q1-ch07-sec-1",
          blocks: [
            {
              type: "text",
              html: "部屋に入ったら笛を吹いて小さくし、剣で倒す。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0108",
          items: [
            {
              id: "q1-heart-l5",
              qty: 1
            }
          ],
          enemies: [
            "en-digdogger"
          ]
        },
        {
          id: "q1-ch07-08",
          flag: "item",
          title: "トライフォース5を取る",
          detail: "ハートの器を取ってからトライフォースを取る。",
          section: "q1-ch07-sec-1",
          blocks: [
            {
              type: "text",
              html: "ハートの器を取ってからトライフォースを取る。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0108",
          items: [
            {
              id: "q1-triforce-5",
              qty: 1
            }
          ]
        },
        {
          id: "user-mx7hc3gh-9mv5",
          flag: "story",
          title: "LEVEL6までの準備",
          detail: "手順\n1 スタート地点から左に行き、ギャンブルで160ルピー溜める\n2 スタート地点から右に進み、左下から2番目の木を燃やし、赤い薬を購入\n3 ワープゾーンから妖精の泉に行き、回復\n4 妖精の泉から下、右に進み、洞窟のショップで弓矢を購入\n5 ワープゾーンに戻り、右の階段からLEVEL6に行く",
          section: "q1-ch01-sec-mx7h7ty0",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 スタート地点から左に行き、ギャンブルで160ルピー溜める",
                "2 スタート地点から右に進み、左下から2番目の木を燃やし、赤い薬を購入",
                "3 ワープゾーンから妖精の泉に行き、回復",
                "4 妖精の泉から下、右に進み、洞窟のショップで弓矢を購入",
                "5 ワープゾーンに戻り、右の階段からLEVEL6に行く"
              ],
              columns: 1,
              icon: {
                kind: "badge",
                label: "メモ",
                color: "#5b4b8a",
                bg: "#f3eefe"
              }
            }
          ],
          items: [
            {
              id: "q1-arrows",
              qty: 1
            }
          ],
          flags: [
            "story",
            "item"
          ]
        },
        {
          id: "q1-ch08-01",
          flag: "dungeon",
          flags: [
            "dungeon",
            "caution"
          ],
          title: "LEVEL-6の入口(C3)",
          detail: "ワープ先から左、上に行く。",
          section: "q1-ch08-sec-1",
          blocks: [
            {
              type: "text",
              html: "ワープ先から左、上に行く。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0109",
          location: "C3"
        },
        {
          id: "q1-ch08-02",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "マジカルロッドを取る",
          detail: "手順\n1 左の部屋に入り、北に3部屋進む(道中のカギは入手する)\n2 左へ2部屋(カギ扉)進む\n3 ライクライクをブーメランで止めながら、赤のウィズローブを優先して倒す。\n4 上の部屋に進み、右の壁を爆弾で破壊し、先に進む\n5 明かりをつけて、中央のカギを取り、上の扉のカギを開けて進む\n6 ライクライクに注意しながら、上の扉のカギを開けて進む\n7 ウィズローブを全滅させ、左のブロックを動かし、階段を下りる\n8 マジカルロッド入手",
          section: "q1-ch08-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 左の部屋に入り、北に3部屋進む(道中のカギは入手する)",
                "2 左へ2部屋(カギ扉)進む",
                "3 ライクライクをブーメランで止めながら、赤のウィズローブを優先して倒す。",
                "4 上の部屋に進み、右の壁を爆弾で破壊し、先に進む",
                "5 明かりをつけて、中央のカギを取り、上の扉のカギを開けて進む",
                "6 ライクライクに注意しながら、上の扉のカギを開けて進む",
                "7 ウィズローブを全滅させ、左のブロックを動かし、階段を下りる",
                "8 マジカルロッド入手"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0109",
          items: [
            {
              id: "q1-rod",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch08-05",
          flag: "dungeon",
          title: "ボス部屋へ",
          detail: "手順\n1 南に3部屋戻り、バイヤーを全滅させ、右の部屋へ\n2 敵を全滅させ、ブロックを動かし、階段を下りる\n3 下、左、上と敵を無視して進み、ボス部屋へ",
          section: "q1-ch08-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 南に3部屋戻り、バイヤーを全滅させ、右の部屋へ",
                "2 敵を全滅させ、ブロックを動かし、階段を下りる",
                "3 下、左、上と敵を無視して進み、ボス部屋へ"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0109"
        },
        {
          id: "q1-ch08-06",
          flag: "battle",
          flags: [
            "battle",
            "item"
          ],
          title: "ボス：ゴーマ（オレンジ）",
          detail: "目が開いたときに矢を1発当てれば倒せる。",
          section: "q1-ch08-sec-1",
          blocks: [
            {
              type: "text",
              html: "目が開いたときに矢を1発当てれば倒せる。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0109",
          items: [
            {
              id: "q1-heart-l6",
              qty: 1
            }
          ],
          enemies: [
            "en-gohma-orange"
          ]
        },
        {
          id: "q1-ch08-07",
          flag: "item",
          title: "トライフォース6を取る",
          detail: "ハートの器を取ってからトライフォースを取る。",
          section: "q1-ch08-sec-1",
          blocks: [
            {
              type: "text",
              html: "ハートの器を取ってからトライフォースを取る。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0109",
          items: [
            {
              id: "q1-triforce-6",
              qty: 1
            }
          ]
        },
        {
          id: "user-mx7hqy97-hqsr",
          flag: "story",
          title: "LEVEL7までの準備",
          detail: "手順\n1 スタート地点から左に行き、ギャンブルで200ルピー溜める\n2 上を向き笛を吹き、LEVEL2に飛ぶ\n3 下、右と進み、階段を下り、動物のエサを購入\n4 上を向き笛を吹き、LEVEL3に飛ぶ\n5 左、上2、左、上の泉で笛を吹く",
          section: "q1-ch08-sec-mx7hpfgk",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 スタート地点から左に行き、ギャンブルで200ルピー溜める",
                "2 上を向き笛を吹き、LEVEL2に飛ぶ",
                "3 下、右と進み、階段を下り、動物のエサを購入",
                "4 上を向き笛を吹き、LEVEL3に飛ぶ",
                "5 左、上2、左、上の泉で笛を吹く"
              ],
              columns: 1,
              icon: {
                kind: "badge",
                label: "メモ",
                color: "#5b4b8a",
                bg: "#f3eefe"
              }
            }
          ],
          items: [
            {
              id: "q1-bait",
              qty: 1
            }
          ],
          flags: [
            "story",
            "item"
          ]
        },
        {
          id: "q1-ch09-01",
          flag: "dungeon",
          title: "LEVEL-7の入口(E3)",
          detail: "妖精のいない池の画面で笛を吹くと、水が引いて階段が出る。\n持ち物の確認\nエサ(グランブル用)と100ルピー(ボム所持数アップ用)を必ず持って入る。",
          section: "q1-ch09-sec-1",
          blocks: [
            {
              type: "text",
              html: "妖精のいない池の画面で笛を吹くと、水が引いて階段が出る。"
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>持ち物の確認</b>",
                  icon: {
                    kind: "badge",
                    label: "重要",
                    color: "#b45309",
                    bg: "#fff4e5"
                  }
                },
                {
                  type: "text",
                  html: "エサ(グランブル用)と100ルピー(ボム所持数アップ用)を必ず持って入る。"
                }
              ],
              bg: "#fff4e5",
              border: "#b45309",
              pad: 12
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0110",
          location: "E3"
        },
        {
          id: "q1-ch09-02",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "ボム所持数アップ",
          detail: "手順\n1 北へ1部屋進み、ゴーリアを全滅させ、上の壁を爆弾で破壊する\n2 左の部屋に進み、上の扉のカギをあける\n3 老人に100ルピー払う\n所持数\nバクダンの最大数が16個になる。",
          section: "q1-ch09-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 北へ1部屋進み、ゴーリアを全滅させ、上の壁を爆弾で破壊する",
                "2 左の部屋に進み、上の扉のカギをあける",
                "3 老人に100ルピー払う"
              ],
              columns: 1
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>所持数</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "バクダンの最大数が16個になる。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0110",
          items: [
            {
              id: "q1-bomb-up-2",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch09-03",
          flag: "dungeon",
          flags: [
            "dungeon",
            "caution",
            "item"
          ],
          title: "エサを使って地図を取る",
          detail: "手順\n1 右の部屋に行き、上の部屋で敵を全滅させ、さらに上の部屋へ\n2 中ボスは無視し、左の部屋へ\n3 上のカギ扉を開ける\n4 グランブルにエサを渡して通る\n5 上の部屋で地図を取る\nグランブル\nエサを渡さないと先へ進めない。エサはここで消費される(PixelGuides)。",
          section: "q1-ch09-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 右の部屋に行き、上の部屋で敵を全滅させ、さらに上の部屋へ",
                "2 中ボスは無視し、左の部屋へ",
                "3 上のカギ扉を開ける",
                "4 グランブルにエサを渡して通る",
                "5 上の部屋で地図を取る"
              ],
              columns: 1
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>グランブル</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "エサを渡さないと先へ進めない。エサはここで消費される(PixelGuides)。"
                }
              ],
              bg: "#fff0f1",
              border: "#b72d38",
              pad: 12
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0110",
          items: [
            {
              id: "q1-map-7",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch09-04",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "赤いロウソクを取る(秘宝)",
          detail: "手順\n1 上の部屋に進み、右の部屋へ\n2 右の壁を爆弾で破壊し、右の部屋にいるゴーリアを全滅させ、ブロックを動かし、地下へ\n3 赤いロウソク入手\n赤いロウソク\n同じ画面で何度でも火を出せる。",
          section: "q1-ch09-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 上の部屋に進み、右の部屋へ",
                "2 右の壁を爆弾で破壊し、右の部屋にいるゴーリアを全滅させ、ブロックを動かし、地下へ",
                "3 赤いロウソク入手"
              ],
              columns: 1
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>赤いロウソク</b>",
                  icon: {
                    kind: "badge",
                    label: "TIPS",
                    color: "#1677a8",
                    bg: "#e5f4ff"
                  }
                },
                {
                  type: "text",
                  html: "同じ画面で何度でも火を出せる。"
                }
              ],
              bg: "#e5f4ff",
              border: "#1677a8",
              pad: 12
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0110",
          items: [
            {
              id: "q1-red-candle",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch09-05",
          flag: "dungeon",
          title: "ボス部屋へ",
          detail: "手順\n1 右の壁をバクダンで爆破して進む\n2 右のカギ扉を開ける\n3 ディグドガーを倒して(分裂させて、一体倒し、部屋に入りなおす)北へ\n4 右の壁を爆破して進む\n5 マジカルロッドでフロアマスターを倒し、右中央のブロックを押して地下通路を通る\n6 右の壁を爆破するとボス部屋",
          section: "q1-ch09-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 右の壁をバクダンで爆破して進む",
                "2 右のカギ扉を開ける",
                "3 ディグドガーを倒して(分裂させて、一体倒し、部屋に入りなおす)北へ",
                "4 右の壁を爆破して進む",
                "5 マジカルロッドでフロアマスターを倒し、右中央のブロックを押して地下通路を通る",
                "6 右の壁を爆破するとボス部屋"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0110",
          enemies: [
            "en-digdogger"
          ],
          enemyNote: "中ボスのディグドガーも笛で小さくしてから倒す。"
        },
        {
          id: "q1-ch09-06",
          flag: "battle",
          flags: [
            "battle",
            "item"
          ],
          title: "ボス：アクアメンタス",
          detail: "LEVEL-1と同じボス。火の玉の間をすり抜けて頭を斬る。",
          section: "q1-ch09-sec-1",
          blocks: [
            {
              type: "text",
              html: "LEVEL-1と同じボス。火の玉の間をすり抜けて頭を斬る。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0110",
          items: [
            {
              id: "q1-heart-l7",
              qty: 1
            }
          ],
          enemies: [
            "en-aquamentus"
          ]
        },
        {
          id: "q1-ch09-07",
          flag: "item",
          title: "トライフォース7を取る",
          detail: "ハートの器を取ってからトライフォースを取る。",
          section: "q1-ch09-sec-1",
          blocks: [
            {
              type: "text",
              html: "ハートの器を取ってからトライフォースを取る。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0110",
          items: [
            {
              id: "q1-triforce-7",
              qty: 1
            }
          ]
        },
        {
          id: "user-mx7nxzwu-cw7p",
          flag: "story",
          title: "LEVEL8までの準備",
          detail: "手順\n1 枯れた湖の下の画面に行き、笛を吹きLEVEL2へ\n2 階段を降り、右、下、下(G14)に行き、居合切りできそうな木を燃やす\n3 隠し階段を降り、LEVEL8へ",
          section: "q1-ch01-sec-mx7nyh1k",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 枯れた湖の下の画面に行き、笛を吹きLEVEL2へ",
                "2 階段を降り、右、下、下(G14)に行き、居合切りできそうな木を燃やす",
                "3 隠し階段を降り、LEVEL8へ"
              ],
              columns: 1,
              icon: {
                kind: "badge",
                label: "メモ",
                color: "#5b4b8a",
                bg: "#f3eefe"
              }
            }
          ]
        },
        {
          id: "q1-ch10-02",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "魔法の書",
          detail: "手順\n1 左の部屋で、爆弾を当てて敵を倒し、左の部屋へ\n2 敵を全滅させ、ブロックを押して地下室で魔法の書を取る",
          section: "q1-ch10-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 左の部屋で、爆弾を当てて敵を倒し、左の部屋へ",
                "2 敵を全滅させ、ブロックを押して地下室で魔法の書を取る"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0111",
          items: [
            {
              id: "q1-book",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch10-04",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item",
            "battle"
          ],
          title: "マジカルキーを取る(秘宝)",
          detail: "手順\n1 スタート地点から上の部屋に行き、中ボスは無視して、上の壁を爆弾で破壊する\n2 青タートナックを倒し、カギを取り、上の部屋へ\n3 鍵を使い上の部屋へ行き、上の壁を爆弾で破壊する\n4 鍵を使い上の部屋へ行き、青ゴーマを倒し、右の部屋へ\n5 敵を全滅させ、左のブロックを動かし、マジカルキー\nマジカルキー\nこれ以降、カギ扉はすべて開けられる。ただしシャッターや隠し通路は開かない。",
          section: "q1-ch10-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 スタート地点から上の部屋に行き、中ボスは無視して、上の壁を爆弾で破壊する",
                "2 青タートナックを倒し、カギを取り、上の部屋へ",
                "3 鍵を使い上の部屋へ行き、上の壁を爆弾で破壊する",
                "4 鍵を使い上の部屋へ行き、青ゴーマを倒し、右の部屋へ",
                "5 敵を全滅させ、左のブロックを動かし、マジカルキー"
              ],
              columns: 1
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>マジカルキー</b>",
                  icon: {
                    kind: "badge",
                    label: "TIPS",
                    color: "#1677a8",
                    bg: "#e5f4ff"
                  }
                },
                {
                  type: "text",
                  html: "これ以降、カギ扉はすべて開けられる。ただしシャッターや隠し通路は開かない。"
                }
              ],
              bg: "#e5f4ff",
              border: "#1677a8",
              pad: 12
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0111",
          items: [
            {
              id: "q1-magic-key",
              qty: 1
            }
          ],
          enemies: [
            "en-gohma-blue"
          ],
          enemyNote: "中ボスのブルーゴーマは矢3発。"
        },
        {
          id: "q1-ch10-05",
          flag: "dungeon",
          title: "ボス部屋へ",
          detail: "手順\n1 左・下・右・下へ戻る\n2 地下通路を通る\n3 北の壁をバクダンで爆破するとボス部屋",
          section: "q1-ch10-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 左・下・右・下へ戻る",
                "2 地下通路を通る",
                "3 北の壁をバクダンで爆破するとボス部屋"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0111"
        },
        {
          id: "q1-ch10-06",
          flag: "battle",
          flags: [
            "battle",
            "item"
          ],
          title: "ボス：グリオーク（4頭）",
          detail: "LEVEL-4より頭が多い。首につながった頭を斬り続け、飛ぶ頭は避ける。",
          section: "q1-ch10-sec-1",
          blocks: [
            {
              type: "text",
              html: "LEVEL-4より頭が多い。首につながった頭を斬り続け、飛ぶ頭は避ける。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0111",
          items: [
            {
              id: "q1-heart-l8",
              qty: 1
            }
          ],
          enemies: [
            "en-gleeok"
          ]
        },
        {
          id: "q1-ch10-07",
          flag: "item",
          title: "トライフォース8を取る",
          detail: "ハートの器を取ってからトライフォースを取る。これで8つそろう。",
          section: "q1-ch10-sec-1",
          blocks: [
            {
              type: "text",
              html: "ハートの器を取ってからトライフォースを取る。これで8つそろう。"
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>ハートの器16個</b>",
                  icon: {
                    kind: "badge",
                    label: "重要",
                    color: "#b45309",
                    bg: "#fff4e5"
                  }
                },
                {
                  type: "text",
                  html: "スタート3＋地上5＋ボス8で、ハートの器が最大の16個になる。LEVEL-9のボスはハートの器を落とさない（PixelGuides）。"
                }
              ],
              bg: "#fff4e5",
              border: "#b45309",
              pad: 12
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0111",
          items: [
            {
              id: "q1-triforce-8",
              qty: 1
            }
          ]
        },
        {
          id: "user-mx7og380-1hnl",
          flag: "story",
          title: "LEVEL9までの準備",
          detail: "手順\n1 スタート地点から右に行き、妖精の泉に行き回復する\n2 右を向き、笛を吹きLEVEL2。左を向いて笛を吹き、LEVEL1に行く。\n3 右、上、左、上、上(階段)、左、左でメガネ岩\n4 メガネ岩の左側に爆弾を使い、LEVEL9へ",
          section: "q1-ch01-sec-mx7ofg7m",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 スタート地点から右に行き、妖精の泉に行き回復する",
                "2 右を向き、笛を吹きLEVEL2。左を向いて笛を吹き、LEVEL1に行く。",
                "3 右、上、左、上、上(階段)、左、左でメガネ岩",
                "4 メガネ岩の左側に爆弾を使い、LEVEL9へ"
              ],
              columns: 1,
              icon: {
                kind: "badge",
                label: "メモ",
                color: "#5b4b8a",
                bg: "#f3eefe"
              }
            }
          ]
        },
        {
          id: "q1-ch11-02",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "地図を取る",
          detail: "手順\n1 北へ2部屋進む\n2 左の壁をバクダンで爆破して進む\n3 左のブロックを押して地下通路を通る\n4 右のカギ扉を開ける\n5 暗いが無視して右の部屋に進む\n6 パタラを倒し、下の部屋へ\n7 右の壁を爆弾で破壊し、進む\n8 パタラを倒し、マップを取る",
          section: "q1-ch11-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 北へ2部屋進む",
                "2 左の壁をバクダンで爆破して進む",
                "3 左のブロックを押して地下通路を通る",
                "4 右のカギ扉を開ける",
                "5 暗いが無視して右の部屋に進む",
                "6 パタラを倒し、下の部屋へ",
                "7 右の壁を爆弾で破壊し、進む",
                "8 パタラを倒し、マップを取る"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0112",
          items: [
            {
              id: "q1-map-9",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch11-04",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "レッドリングを取る(秘宝1)",
          detail: "手順\n1 北の壁を2部屋分爆破して進む\n2 ブロックを押して地下室でレッドリングを取る\nレッドリング\n受けるダメージがさらに半分(4分の1)になる。",
          section: "q1-ch11-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 北の壁を2部屋分爆破して進む",
                "2 ブロックを押して地下室でレッドリングを取る"
              ],
              columns: 1
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>レッドリング</b>",
                  icon: {
                    kind: "badge",
                    label: "TIPS",
                    color: "#1677a8",
                    bg: "#e5f4ff"
                  }
                },
                {
                  type: "text",
                  html: "受けるダメージがさらに半分(4分の1)になる。"
                }
              ],
              bg: "#e5f4ff",
              border: "#1677a8",
              pad: 12
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0112",
          items: [
            {
              id: "q1-red-ring",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch11-05",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "シルバーの矢を取る(秘宝2)",
          detail: "手順\n1 南へ2部屋戻り、左へ、北へ\n2 北のカギ扉を開ける\n3 左の壁を爆破して進む\n4 敵を全滅させ、ブロックを押して地下通路を通る\n5 左のカギ扉を開ける\n6 左へ進み、パタラを倒し、左のブロックを押して地下通路を通る\n7 北の壁を爆破して進む\n8 敵を全滅させ、中央右ブロックを押して地下室でシルバーの矢を取る\nガノンに必須\nシルバーの矢がないとガノンは倒せない。",
          section: "q1-ch11-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 南へ2部屋戻り、左へ、北へ",
                "2 北のカギ扉を開ける",
                "3 左の壁を爆破して進む",
                "4 敵を全滅させ、ブロックを押して地下通路を通る",
                "5 左のカギ扉を開ける",
                "6 左へ進み、パタラを倒し、左のブロックを押して地下通路を通る",
                "7 北の壁を爆破して進む",
                "8 敵を全滅させ、中央右ブロックを押して地下室でシルバーの矢を取る"
              ],
              columns: 1
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>ガノンに必須</b>",
                  icon: {
                    kind: "badge",
                    label: "重要",
                    color: "#b45309",
                    bg: "#fff4e5"
                  }
                },
                {
                  type: "text",
                  html: "シルバーの矢がないとガノンは倒せない。"
                }
              ],
              bg: "#fff4e5",
              border: "#b45309",
              pad: 12
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0112",
          items: [
            {
              id: "q1-silver-arrow",
              qty: 1
            }
          ]
        },
        {
          id: "q1-ch11-06",
          flag: "dungeon",
          title: "ガノンの部屋へ",
          detail: "手順\n1 南へ戻り地下通路を通る\n2 北へ3部屋進む\n3 左の壁を爆破し、ブロックを押して地下通路を通る\n4 左の壁を爆破し、ブロックを押して地下通路を通る\n5 北へ進むとガノン",
          section: "q1-ch11-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 南へ戻り地下通路を通る",
                "2 北へ3部屋進む",
                "3 左の壁を爆破し、ブロックを押して地下通路を通る",
                "4 左の壁を爆破し、ブロックを押して地下通路を通る",
                "5 北へ進むとガノン"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0112"
        },
        {
          id: "q1-ch11-07",
          flag: "battle",
          title: "ボス：ガノン",
          detail: "見えないガノンを剣で斬り、色が変わったらシルバーの矢を撃つ。",
          section: "q1-ch11-sec-1",
          blocks: [
            {
              type: "text",
              html: "見えないガノンを剣で斬り、色が変わったらシルバーの矢を撃つ。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0112",
          enemies: [
            "en-ganon"
          ],
          enemyNote: "マジカルソードなら4回当てた後にシルバーの矢（PixelGuides）。矢を撃つために1ルピー以上残しておく。"
        },
        {
          id: "q1-ch11-08",
          flag: "story",
          title: "ゼルダを救出して表ゼルダクリア",
          detail: "ガノンのトライフォース（力）を取り、北の部屋の炎を剣で消してゼルダのもとへ。エンディング後、裏ゼルダ（2周目）が始まる。",
          section: "q1-ch11-sec-1",
          blocks: [
            {
              type: "text",
              html: "ガノンのトライフォース（力）を取り、北の部屋の炎を剣で消してゼルダのもとへ。エンディング後、裏ゼルダ（2周目）が始まる。"
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>裏ゼルダの始め方</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "表をクリアすると続けて裏が始まる。名前を「ZELDA」で登録しても最初から裏を遊べる（ZeldaCollection）。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          source: "https://pixelguides.org/the-legend-of-zelda/quest-1-level-9/"
        }
      ]
    }
  ],
  second: [
    {
      chapterId: "q2-ch01",
      title: "裏ゼルダ",
      sections: [
        {
          id: "q2-ch00-sec-1",
          title: "ゲーム開始から地上回収(LEVEL-1前)",
          map: "q2-overworld"
        },
        {
          id: "q2-ch01-sec-1",
          title: "LEVEL-1 E型(D8)",
          map: "q2-level-1",
          note: "手に入るもの:ブーメラン・地図・コンパス・ハートの器・トライフォース1。"
        },
        {
          id: "q2-ch02-sec-1",
          title: "地上回収(LEVEL-2前)",
          map: "q2-overworld"
        },
        {
          id: "q2-ch03-sec-1",
          title: "LEVEL-2 A型(D5)",
          map: "q2-level-2",
          note: "手に入るもの:笛・地図・コンパス・ハートの器・トライフォース2。"
        },
        {
          id: "q2-ch04-sec-1",
          title: "地上回収(LEVEL-3前)",
          map: "q2-overworld"
        },
        {
          id: "q2-ch05-sec-1",
          title: "LEVEL-3 L型(D13)",
          map: "q2-level-3",
          note: "手に入るもの:マジカルブーメラン・地図・コンパス・ハートの器・トライフォース3。"
        },
        {
          id: "q2-ch06-sec-1",
          title: "LEVEL-4 D型(B12)",
          map: "q2-level-4",
          note: "手に入るもの:魔法の書・ボム所持数アップ1・いかだ・地図・コンパス・ハートの器・トライフォース4。"
        },
        {
          id: "q2-ch07-sec-1",
          title: "地上回収(LEVEL-5前)",
          map: "q2-overworld"
        },
        {
          id: "q2-ch08-sec-1",
          title: "LEVEL-5 Z型(E6)",
          map: "q2-level-5",
          note: "手に入るもの:弓・地図・コンパス・ハートの器・トライフォース5。"
        },
        {
          id: "q2-ch09-sec-1",
          title: "地上回収(LEVEL-6前)",
          map: "q2-overworld"
        },
        {
          id: "q2-ch10-sec-1",
          title: "LEVEL-6 帽子型(D1)",
          map: "q2-level-6",
          note: "手に入るもの:はしご・地図・コンパス・ハートの器・トライフォース6。"
        },
        {
          id: "q2-ch11-sec-1",
          title: "地上回収(LEVEL-7前)",
          map: "q2-overworld"
        },
        {
          id: "q2-ch12-sec-1",
          title: "LEVEL-7 渦巻き(G13)",
          map: "q2-level-7",
          note: "手に入るもの:赤いロウソク・地図・コンパス・ハートの器・トライフォース7。"
        },
        {
          id: "q2-ch13-sec-1",
          title: "LEVEL-8 大渦巻き(B10)",
          map: "q2-level-8",
          note: "手に入るもの:魔法の杖・マジカルキー・ボム所持数アップ2・地図・コンパス・ハートの器・トライフォース8。"
        },
        {
          id: "q2-ch14-sec-1",
          title: "LEVEL-9 ガノンの頭(A1)",
          map: "q2-level-9",
          note: "手に入るもの:シルバーの矢・レッドリング・地図・コンパス。ガノンを倒してゼルダを救出。"
        }
      ],
      items: [
        {
          id: "q2-ch00-02",
          flag: "story",
          flags: [
            "story",
            "item"
          ],
          title: "木の剣(ソード)を受け取る",
          detail: "名前を「ZELDA」で登録すると、最初から裏が始まる。スタート画面(H8)の洞窟に入って木の剣を受け取る。\n敵は1体だけ残す\n何度も通る画面は、敵を1体だけ残して先へ進むと安全に通れる。裏はお金が足りなくなりやすいので、落ちたルピーは必ず拾う。",
          section: "q2-ch00-sec-1",
          blocks: [
            {
              type: "text",
              html: "名前を「ZELDA」で登録すると、最初から裏が始まる。スタート画面(H8)の洞窟に入って木の剣を受け取る。"
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>敵は1体だけ残す</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "何度も通る画面は、敵を1体だけ残して先へ進むと安全に通れる。裏はお金が足りなくなりやすいので、落ちたルピーは必ず拾う。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1"
          ],
          location: "H8",
          items: [
            {
              id: "q2-wood-sword",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch01-02",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item",
            "caution"
          ],
          title: "LEVEL-1に寄ってブーメランとバクダンを取る(D8)",
          detail: "行き方\nスタート画面から東に1画面、北に4画面進む(D9)\n西に1画面進み、橋を渡って湖の島(D8)のLEVEL-1に入る\nLEVEL-1の中\n入口から東の部屋に入る\n赤いゴーリアを倒す。バクダンをよく落とすので、バクダンを入手する\n部屋のブーメランを取る\nセーブ&リセットして、スタートからやり直す\n先に寄る理由\n木の剣では、ライネルなど地上の強い敵を1撃で倒せない。ブーメランで動きを止めればすり抜けられる。バクダンは買うと高いので、ここで敵から集めておく。",
          section: "q2-ch00-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "スタート画面から東に1画面、北に4画面進む(D9)",
                "西に1画面進み、橋を渡って湖の島(D8)のLEVEL-1に入る"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "list",
              heading: "LEVEL-1の中",
              items: [
                "入口から東の部屋に入る",
                "赤いゴーリアを倒す。バクダンをよく落とすので、バクダンを入手する",
                "部屋のブーメランを取る",
                "セーブ&リセットして、スタートからやり直す"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>先に寄る理由</b>",
                  icon: {
                    kind: "badge",
                    label: "重要",
                    color: "#b45309",
                    bg: "#fff4e5"
                  }
                },
                {
                  type: "text",
                  html: "木の剣では、ライネルなど地上の強い敵を1撃で倒せない。ブーメランで動きを止めればすり抜けられる。バクダンは買うと高いので、ここで敵から集めておく。"
                }
              ],
              bg: "#fff4e5",
              border: "#b45309",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "b:1",
            "s:items",
            "b:2",
            "s:place"
          ],
          location: "D8",
          items: [
            {
              id: "q2-boomerang",
              qty: 1
            }
          ],
          enemies: [
            "en-goriya"
          ]
        },
        {
          id: "q2-lost-woods",
          flag: "story",
          flags: [
            "story",
            "caution"
          ],
          title: "迷いの森(G2)",
          detail: "行き方\nスタート画面から北に1、西に4、北に1、(左に回って)南に1画面進む(G3)。その西が迷いの森(G2)\n迷いの森は北、西、南、西の順に進むと、西のG1に抜けられる\nブーメランで止めて抜ける\nこの先はライネルが多い。近づかれたらブーメランで止め、戦わずにすり抜ける。",
          section: "q2-ch00-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "スタート画面から北に1、西に4、北に1、(左に回って)南に1画面進む(G3)。その西が迷いの森(G2)",
                "迷いの森は北、西、南、西の順に進むと、西のG1に抜けられる"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>ブーメランで止めて抜ける</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "この先はライネルが多い。近づかれたらブーメランで止め、戦わずにすり抜ける。"
                }
              ],
              bg: "#fff0f1",
              border: "#b72d38",
              pad: 12
            }
          ],
          location: "G2"
        },
        {
          id: "q2-ch00-03",
          flag: "heart",
          flags: [
            "heart",
            "item"
          ],
          title: "ハートの器(北西の墓場 C1)",
          detail: "行き方\n北に4画面進む(C1 北西の墓場)\n中段の左から2番目の墓石を押すと階段が出る\n洞窟でハートの器を取る\nライネルの剣\nライネルの体当たりは1ダメージだが、飛ばしてくる剣は2ダメージ。ライネルと縦横の一直線に並ばないように動く。\n今取れるハートの器はここだけ\nハート4個でLEVEL-1に挑むことになる。ハートが5個に届かないので、ホワイトソードはLEVEL-1のあとで取る。",
          section: "q2-ch00-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "北に4画面進む(C1 北西の墓場)",
                "中段の左から2番目の墓石を押すと階段が出る",
                "洞窟でハートの器を取る"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>ライネルの剣</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "ライネルの体当たりは1ダメージだが、飛ばしてくる剣は2ダメージ。ライネルと縦横の一直線に並ばないように動く。"
                }
              ],
              bg: "#fff0f1",
              border: "#b72d38",
              pad: 12
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>今取れるハートの器はここだけ</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "ハート4個でLEVEL-1に挑むことになる。ハートが5個に届かないので、ホワイトソードはLEVEL-1のあとで取る。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1",
            "b:2",
            "s:place"
          ],
          location: "C1",
          items: [
            {
              id: "q2-heart-c1",
              qty: 1
            }
          ],
          enemies: [
            "en-lynel"
          ]
        },
        {
          id: "q2-ch00-04",
          flag: "shop",
          title: "30ルピー(C3)",
          detail: "行き方\nC1から東に1、南に1、東に1、北に1画面進む(C3)\n表のLEVEL-6の入口だった場所が、秘密のルピー部屋になっている\n入って30ルピーを受け取る",
          section: "q2-ch00-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "C1から東に1、南に1、東に1、北に1画面進む(C3)",
                "表のLEVEL-6の入口だった場所が、秘密のルピー部屋になっている",
                "入って30ルピーを受け取る"
              ],
              columns: 1,
              numbered: true
            }
          ],
          location: "C3"
        },
        {
          id: "q2-ch00-05",
          flag: "story",
          flags: [
            "story",
            "item"
          ],
          title: "パワーブレスレットを取る(C5)",
          detail: "行き方\n南に1、東に1、(右の階段から)北に1画面進む(C4)\nC4のライネルは相手にせず、東のC5へ進む\n右上のアモスに触れて動かす\nアモスの下に出たパワーブレスレットを取る\n裏では必須\n手紙、ワープの岩、LEVEL-4の入口、マジカルソードに必要になる。",
          section: "q2-ch00-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "南に1、東に1、(右の階段から)北に1画面進む(C4)",
                "C4のライネルは相手にせず、東のC5へ進む",
                "右上のアモスに触れて動かす",
                "アモスの下に出たパワーブレスレットを取る"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>裏では必須</b>",
                  icon: {
                    kind: "badge",
                    label: "重要",
                    color: "#b45309",
                    bg: "#fff4e5"
                  }
                },
                {
                  type: "text",
                  html: "手紙、ワープの岩、LEVEL-4の入口、マジカルソードに必要になる。"
                }
              ],
              bg: "#fff4e5",
              border: "#b45309",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1",
            "s:place"
          ],
          location: "C5",
          items: [
            {
              id: "q2-bracelet",
              qty: 1
            }
          ],
          enemies: [
            "en-armos"
          ]
        },
        {
          id: "q2-ch00-20",
          flag: "shop",
          flags: [
            "shop",
            "caution"
          ],
          title: "30ルピー(B4)",
          detail: "行き方\n北に1、西に1画面進む(B4 デスマウンテン)\nライネル4体のうち3体を倒す\n北の岩壁の左から3マス目あたりをバクダンで爆破し、30ルピーを受け取る\nデスマウンテン\nこの時点ではとても危険な場所。赤いライネルは4回、青いライネルは6回斬らないと倒せない。画面を出入りすると青に変わるので、赤のうちに倒す。斬るときは、ブーメランを投げた方向とは別の方向から斬る。\nここまでの所持金\nC3とB4の30ルピーに敵が落とした分を足すと、60ルピーを超える。",
          section: "q2-ch00-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "北に1、西に1画面進む(B4 デスマウンテン)",
                "ライネル4体のうち3体を倒す",
                "北の岩壁の左から3マス目あたりをバクダンで爆破し、30ルピーを受け取る"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>デスマウンテン</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "この時点ではとても危険な場所。赤いライネルは4回、青いライネルは6回斬らないと倒せない。画面を出入りすると青に変わるので、赤のうちに倒す。斬るときは、ブーメランを投げた方向とは別の方向から斬る。"
                }
              ],
              bg: "#fff0f1",
              border: "#b72d38",
              pad: 12
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>ここまでの所持金</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "C3とB4の30ルピーに敵が落とした分を足すと、60ルピーを超える。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          location: "B4",
          enemies: [
            "en-lynel"
          ]
        },
        {
          id: "q2-ch00-07",
          flag: "story",
          flags: [
            "story",
            "item",
            "battle"
          ],
          title: "手紙を受け取る(B2)",
          detail: "行き方\n1 B4から北に1画面進む(A4)。落石をよけながら進む\n2 西に1画面進む(A3)。赤いライネルが多いので、こちらから近づかずに来るのを待つ\n3 ライネルが横に並んだらブーメランを当てて止め、2回斬る。これを繰り返して全部倒す\n4 西に1画面、南に1画面進む(B2)\n5 一番左の岩をパワーブレスレットで押すと階段が出る\n6 老人から手紙を受け取り、セーブ&リセットする\n回り道しない\nB4から西に回って北へ行く道もあるが、青いライネルが多い。北のA4を通るほうが安全。",
          section: "q2-ch00-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "B4から北に1画面進む(A4)。落石をよけながら進む",
                "西に1画面進む(A3)。赤いライネルが多いので、こちらから近づかずに来るのを待つ",
                "ライネルが横に並んだらブーメランを当てて止め、2回斬る。これを繰り返して全部倒す",
                "西に1画面、南に1画面進む(B2)",
                "一番左の岩をパワーブレスレットで押すと階段が出る",
                "老人から手紙を受け取り、セーブ&リセットする"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>回り道しない</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "B4から西に回って北へ行く道もあるが、青いライネルが多い。北のA4を通るほうが安全。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "s:enemies",
            "b:1"
          ],
          location: "B2",
          items: [
            {
              id: "q2-letter",
              qty: 1
            }
          ],
          enemies: [
            "en-lynel"
          ]
        },
        {
          id: "q2-ch00-11",
          flag: "shop",
          flags: [
            "shop",
            "item"
          ],
          title: "青いロウソクを買う(G7 60ルピー)",
          detail: "行き方\n1 スタートから北に1、西に1画面進む(G7)\n2 ショップで青いロウソクを買う(60ルピー)\n命の水はまだ買わない\nこの先しばらくは死ぬ危険が少ないので、命の水はLEVEL-2の前に買う。",
          section: "q2-ch00-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "スタートから北に1、西に1画面進む(G7)",
                "ショップで青いロウソクを買う(60ルピー)"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>命の水はまだ買わない</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "この先しばらくは死ぬ危険が少ないので、命の水はLEVEL-2の前に買う。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1"
          ],
          location: "G7",
          items: [
            {
              id: "q2-blue-candle",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch00-12",
          flag: "shop",
          flags: [
            "shop",
            "caution"
          ],
          title: "100ルピー(F4)",
          detail: "行き方\n1 G7から西に2、北に1、西に1画面進む(F4)\n2 画面の敵をブーメランで止めながら倒す\n3 南西の木をロウソクで燃やし、出た階段から入って100ルピーを受け取る\n裏で唯一の100ルピー\n所持金が155ルピーを超えていると、余りがむだになる。",
          section: "q2-ch00-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "G7から西に2、北に1、西に1画面進む(F4)",
                "画面の敵をブーメランで止めながら倒す",
                "南西の木をロウソクで燃やし、出た階段から入って100ルピーを受け取る"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>裏で唯一の100ルピー</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "所持金が155ルピーを超えていると、余りがむだになる。"
                }
              ],
              bg: "#fff0f1",
              border: "#b72d38",
              pad: 12
            }
          ],
          location: "F4"
        },
        {
          id: "q2-ch00-13",
          flag: "shop",
          title: "10ルピー(F7)",
          detail: "行き方\n1 F4から海岸沿いに東へ3画面進む(F7)。オクタロックは減らしながら進む\n2 南西の木を燃やして10ルピーを受け取る",
          section: "q2-ch00-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "F4から海岸沿いに東へ3画面進む(F7)。オクタロックは減らしながら進む",
                "南西の木を燃やして10ルピーを受け取る"
              ],
              columns: 1,
              numbered: true
            }
          ],
          location: "F7"
        },
        {
          id: "q2-ch00-14",
          flag: "shop",
          flags: [
            "shop",
            "item"
          ],
          title: "マジカルシールドを買う(E7 90ルピー)",
          detail: "行き方\n1 F7から北に1画面進む(E7)\n2 一番端の角の木を燃やすと、ショップの階段が出る\n3 マジカルシールドを買う(90ルピー)\nLEVEL-1が楽になる\n石像の火の玉やゴーリアのブーメランを防げる。あるかないかでLEVEL-1の難しさが大きく変わる。",
          section: "q2-ch00-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "F7から北に1画面進む(E7)",
                "一番端の角の木を燃やすと、ショップの階段が出る",
                "マジカルシールドを買う(90ルピー)"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>LEVEL-1が楽になる</b>",
                  icon: {
                    kind: "badge",
                    label: "重要",
                    color: "#b45309",
                    bg: "#fff4e5"
                  }
                },
                {
                  type: "text",
                  html: "石像の火の玉やゴーリアのブーメランを防げる。あるかないかでLEVEL-1の難しさが大きく変わる。"
                }
              ],
              bg: "#fff4e5",
              border: "#b45309",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1"
          ],
          location: "E7",
          items: [
            {
              id: "q2-magic-shield",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch00-15",
          flag: "shop",
          title: "30ルピー(E9)",
          detail: "行き方\n1 E7から東に2画面進む(E9)\n2 右上の木を燃やして30ルピーを受け取る",
          section: "q2-ch00-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "E7から東に2画面進む(E9)",
                "右上の木を燃やして30ルピーを受け取る"
              ],
              columns: 1,
              numbered: true
            }
          ],
          location: "E9"
        },
        {
          id: "q2-ch01-01",
          flag: "dungeon",
          flags: [
            "dungeon",
            "caution",
            "battle"
          ],
          title: "LEVEL-1の入口(D8)",
          detail: "行き方\n1 E9から北に1画面(D9)、西に1画面進む(D8)\n2 橋を渡ってLEVEL-1に入る\nブーメランは取ってある\n入口の東の部屋には最初に寄ったので、今回は入口からすぐ北へ進む。\n赤バブル\n触れると剣を使えなくなる。剣が戻るまでは敵に近づかないようにする。",
          section: "q2-ch01-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "E9から北に1画面(D9)、西に1画面進む(D8)",
                "橋を渡ってLEVEL-1に入る"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>ブーメランは取ってある</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "入口の東の部屋には最初に寄ったので、今回は入口からすぐ北へ進む。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>赤バブル</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "触れると剣を使えなくなる。剣が戻るまでは敵に近づかないようにする。"
                }
              ],
              bg: "#fff0f1",
              border: "#b72d38",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:enemies",
            "b:1",
            "b:2"
          ],
          location: "D8",
          enemies: [
            "en-bubble"
          ]
        },
        {
          id: "q2-ch01-05",
          flag: "dungeon",
          flags: [
            "dungeon",
            "caution"
          ],
          title: "ボス部屋へ",
          detail: "手順\n1 入口から北の部屋へ。ゴーリア3体を倒してカギを取る。落としたバクダンも拾う\n2 この部屋の東の壁をバクダンで爆破して、東の部屋へ\n3 キースを剣かブーメランで片づけ、ブロックを押して出た階段から地下通路へ\n4 地下通路を抜けた部屋で、敵を全滅させてカギを取る\n5 西の部屋へ。青いゴーリアとは戦わずに、北の壁をバクダンで爆破する\n6 北の部屋がボスのアクアメンタス\n青いゴーリア\nLEVEL-1で一番手ごわい敵。北の壁を爆破すれば戦わずに通れる。\nバブル\n地下通路の先の部屋はバブルが多い。剣を使えないあいだは逃げ回り、戻ってから斬る。",
          section: "q2-ch01-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "入口から北の部屋へ。ゴーリア3体を倒してカギを取る。落としたバクダンも拾う",
                "この部屋の東の壁をバクダンで爆破して、東の部屋へ",
                "キースを剣かブーメランで片づけ、ブロックを押して出た階段から地下通路へ",
                "地下通路を抜けた部屋で、敵を全滅させてカギを取る",
                "西の部屋へ。青いゴーリアとは戦わずに、北の壁をバクダンで爆破する",
                "北の部屋がボスのアクアメンタス"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>青いゴーリア</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "LEVEL-1で一番手ごわい敵。北の壁を爆破すれば戦わずに通れる。"
                }
              ],
              bg: "#fff0f1",
              border: "#b72d38",
              pad: 12
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>バブル</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "地下通路の先の部屋はバブルが多い。剣を使えないあいだは逃げ回り、戻ってから斬る。"
                }
              ],
              bg: "#fff0f1",
              border: "#b72d38",
              pad: 12
            }
          ]
        },
        {
          id: "q2-ch01-06",
          flag: "battle",
          flags: [
            "battle",
            "item"
          ],
          title: "ボス:アクアメンタス",
          detail: "火の玉をかわしながら近づき、頭を斬る。これを繰り返す。木の剣なので何度も当てる必要がある。倒したらハートの器を取る。",
          section: "q2-ch01-sec-1",
          blocks: [
            {
              type: "text",
              html: "火の玉をかわしながら近づき、頭を斬る。これを繰り返す。木の剣なので何度も当てる必要がある。倒したらハートの器を取る。"
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "s:enemies"
          ],
          items: [
            {
              id: "q2-heart-l1",
              qty: 1
            }
          ],
          enemies: [
            "en-aquamentus"
          ]
        },
        {
          id: "q2-ch01-07",
          flag: "item",
          title: "トライフォース1を取る",
          detail: "東の部屋でトライフォースを取ってLEVEL-1クリア。\nカギは1本持ち越す\n裏ではカギの持ち越しが大事になる。LEVEL-1を出る時点でカギが1本残る。",
          section: "q2-ch01-sec-1",
          blocks: [
            {
              type: "text",
              html: "東の部屋でトライフォースを取ってLEVEL-1クリア。"
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>カギは1本持ち越す</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "裏ではカギの持ち越しが大事になる。LEVEL-1を出る時点でカギが1本残る。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1"
          ],
          items: [
            {
              id: "q2-triforce-1",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch01-03",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "コンパスを取る(寄り道)",
          detail: "このルートでは寄らない\n動画のルートでは寄らずに進む。必要になったときの寄り道として残している。\n手順\n1 左へ戻り、北へ\n2 カギを取ってさらに北へ\n3 敵を倒してコンパスを取る",
          section: "q2-ch01-sec-1",
          blocks: [
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>このルートでは寄らない</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "動画のルートでは寄らずに進む。必要になったときの寄り道として残している。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            },
            {
              type: "list",
              heading: "手順",
              items: [
                "1 左へ戻り、北へ",
                "2 カギを取ってさらに北へ",
                "3 敵を倒してコンパスを取る"
              ],
              columns: 1
            }
          ],
          flow: [
            "b:0",
            "b:1",
            "s:items"
          ],
          items: [
            {
              id: "q2-compass-1",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch01-04",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item",
            "battle"
          ],
          title: "地図を取る(寄り道)",
          detail: "このルートでは寄らない\n動画のルートでは寄らずに進む。必要になったときの寄り道として残している。\n手順\n1 北へ2部屋進む\n2 右のカギ扉を開ける\n3 ドドンゴを倒して南へ進み、地図を取る",
          section: "q2-ch01-sec-1",
          blocks: [
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>このルートでは寄らない</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "動画のルートでは寄らずに進む。必要になったときの寄り道として残している。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            },
            {
              type: "list",
              heading: "手順",
              items: [
                "1 北へ2部屋進む",
                "2 右のカギ扉を開ける",
                "3 ドドンゴを倒して南へ進み、地図を取る"
              ],
              columns: 1
            }
          ],
          flow: [
            "b:0",
            "b:1",
            "s:items",
            "s:enemies"
          ],
          items: [
            {
              id: "q2-map-1",
              qty: 1
            }
          ],
          enemies: [
            "en-dodongo"
          ]
        },
        {
          id: "q2-ch00-16",
          flag: "shop",
          title: "30ルピー(C9)",
          detail: "行き方\n1 LEVEL-1を出て東に1画面(D9)、北に1画面進む(C9)\n2 右下の木を燃やして30ルピーを受け取る(左下の木ではない)",
          section: "q2-ch02-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "LEVEL-1を出て東に1画面(D9)、北に1画面進む(C9)",
                "右下の木を燃やして30ルピーを受け取る(左下の木ではない)"
              ],
              columns: 1,
              numbered: true
            }
          ],
          location: "C9"
        },
        {
          id: "q2-ch02-01",
          flag: "story",
          flags: [
            "story",
            "item"
          ],
          title: "ホワイトソードを受け取る(A11)",
          detail: "行き方\n1 C9から西に1画面(C8)、北に1画面進む(B8)\n2 東に3画面進む(B11)。岩とゾーラばかりの画面なので、相手にせず通り抜ける\n3 北に1画面進み(A11)、ゴーリアはブーメランで止めながら洞窟に入る\n4 ホワイトソードを受け取り、セーブ&リセットする\nハートの器5個\nスタートの3個とC1、LEVEL-1で5個になり、ここで受け取れる。所持金はおよそ100ルピーになっている。",
          section: "q2-ch02-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "C9から西に1画面(C8)、北に1画面進む(B8)",
                "東に3画面進む(B11)。岩とゾーラばかりの画面なので、相手にせず通り抜ける",
                "北に1画面進み(A11)、ゴーリアはブーメランで止めながら洞窟に入る",
                "ホワイトソードを受け取り、セーブ&リセットする"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>ハートの器5個</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "スタートの3個とC1、LEVEL-1で5個になり、ここで受け取れる。所持金はおよそ100ルピーになっている。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1"
          ],
          location: "A11",
          items: [
            {
              id: "q2-white-sword",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch02-ghini",
          flag: "shop",
          flags: [
            "shop",
            "caution"
          ],
          title: "墓場のギーニでルピーを稼ぐ(D2ほか)",
          detail: "行き方\n1 スタートから東に2画面(H10)。岩を押してワープの部屋に入り、真ん中の階段でC4へ出る\n2 C4から南に1画面(D4)、西に2画面進む(D2 墓場)。ホワイトソードなら青いライネルも3回で倒せる\n稼ぎ方\n1 最初から飛んでいるギーニにブーメランを当てて止め、4回斬る(あと1回で倒せる状態にしておく)\n2 墓石に次々と触れて、ギーニをたくさん出す。墓石から出たギーニは斬れず、ブーメランも効かない\n3 残しておいた最初のギーニを斬って倒すと、墓石から出たギーニもまとめて消えてアイテムを落とす\n4 まわりの墓場の画面(全部で6画面)を同じように回る\n繰り返し方\n1 ギーニは一度倒すと、画面を出入りしても復活しない\n2 ブルーリングを買うまでは、セーブ&リセットしてワープからやり直す\n3 ブルーリングを買ってからは、C3の洞窟(元のLEVEL-6)に出入りすると墓場のギーニが復活する\nギーニに触れない\nブルーリングがないと、ギーニに1回触れるだけでハート1個減る。\n目標は250ルピー\n1回でおよそ60ルピー増える。3回ほど回すと250ルピーを超える。",
          section: "q2-ch02-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "スタートから東に2画面(H10)。岩を押してワープの部屋に入り、真ん中の階段でC4へ出る",
                "C4から南に1画面(D4)、西に2画面進む(D2 墓場)。ホワイトソードなら青いライネルも3回で倒せる"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "list",
              heading: "稼ぎ方",
              items: [
                "最初から飛んでいるギーニにブーメランを当てて止め、4回斬る(あと1回で倒せる状態にしておく)",
                "墓石に次々と触れて、ギーニをたくさん出す。墓石から出たギーニは斬れず、ブーメランも効かない",
                "残しておいた最初のギーニを斬って倒すと、墓石から出たギーニもまとめて消えてアイテムを落とす",
                "まわりの墓場の画面(全部で6画面)を同じように回る"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "list",
              heading: "繰り返し方",
              items: [
                "ギーニは一度倒すと、画面を出入りしても復活しない",
                "ブルーリングを買うまでは、セーブ&リセットしてワープからやり直す",
                "ブルーリングを買ってからは、C3の洞窟(元のLEVEL-6)に出入りすると墓場のギーニが復活する"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>ギーニに触れない</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "ブルーリングがないと、ギーニに1回触れるだけでハート1個減る。"
                }
              ],
              bg: "#fff0f1",
              border: "#b72d38",
              pad: 12
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>目標は250ルピー</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "1回でおよそ60ルピー増える。3回ほど回すと250ルピーを超える。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          location: "D2"
        },
        {
          id: "q2-ch00-18",
          flag: "shop",
          flags: [
            "shop",
            "item"
          ],
          title: "ブルーリングを買う(A16 250ルピー)",
          detail: "行き方\n1 スタートから東に2画面(H10)。ワープの部屋で左の階段に入り、B14へ出る\n2 東に2画面進む(B16)\n3 木の右の枝のそばに立って北の岩壁へ歩くと、すり抜けられる\n4 抜けた先(A16)の隠しショップでブルーリングを買う(250ルピー)\n受けるダメージが半分\n裏のダンジョンは敵が強い。ブルーリングは最優先で買う。",
          section: "q2-ch02-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "スタートから東に2画面(H10)。ワープの部屋で左の階段に入り、B14へ出る",
                "東に2画面進む(B16)",
                "木の右の枝のそばに立って北の岩壁へ歩くと、すり抜けられる",
                "抜けた先(A16)の隠しショップでブルーリングを買う(250ルピー)"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>受けるダメージが半分</b>",
                  icon: {
                    kind: "badge",
                    label: "重要",
                    color: "#b45309",
                    bg: "#fff4e5"
                  }
                },
                {
                  type: "text",
                  html: "裏のダンジョンは敵が強い。ブルーリングは最優先で買う。"
                }
              ],
              bg: "#fff4e5",
              border: "#b45309",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1"
          ],
          location: "A16",
          items: [
            {
              id: "q2-blue-ring",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch00-09",
          flag: "shop",
          title: "30ルピー(C14)",
          detail: "行き方\n1 A16から南に1画面(B16)、西に2画面(B14)、南に1画面進む(C14)\n2 北の壁の右から2マス目をバクダンで爆破し、30ルピーを受け取る",
          section: "q2-ch02-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "A16から南に1画面(B16)、西に2画面(B14)、南に1画面進む(C14)",
                "北の壁の右から2マス目をバクダンで爆破し、30ルピーを受け取る"
              ],
              columns: 1,
              numbered: true
            }
          ],
          location: "C14"
        },
        {
          id: "q2-ch00-10",
          flag: "shop",
          flags: [
            "shop",
            "battle"
          ],
          title: "30ルピー(D14)",
          detail: "行き方\n1 C14から南に1画面進む(D14)\n2 右のアモスに触れて動かすと階段が出る。30ルピーを受け取る",
          section: "q2-ch02-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "C14から南に1画面進む(D14)",
                "右のアモスに触れて動かすと階段が出る。30ルピーを受け取る"
              ],
              columns: 1,
              numbered: true
            }
          ],
          flow: [
            "b:0",
            "s:enemies"
          ],
          location: "D14",
          enemies: [
            "en-armos"
          ]
        },
        {
          id: "q2-ch00-17",
          flag: "shop",
          flags: [
            "shop",
            "battle"
          ],
          title: "10ルピー(E15)",
          detail: "行き方\n1 D14から南に1画面(E14)、東に1画面進む(E15)\n2 アモスに触れて動かすと階段が出る。10ルピーを受け取る\n3 受け取ったらセーブ&リセットする",
          section: "q2-ch02-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "D14から南に1画面(E14)、東に1画面進む(E15)",
                "アモスに触れて動かすと階段が出る。10ルピーを受け取る",
                "受け取ったらセーブ&リセットする"
              ],
              columns: 1,
              numbered: true
            }
          ],
          flow: [
            "b:0",
            "s:enemies"
          ],
          location: "E15",
          enemies: [
            "en-armos"
          ]
        },
        {
          id: "q2-ch00-08",
          flag: "shop",
          flags: [
            "shop",
            "item"
          ],
          title: "赤い命の水を買う(G5 68ルピー)",
          detail: "行き方\n1 スタートから北に1画面(G8)、西に3画面進む(G5)\n2 G5の薬屋で手紙を見せる\n3 赤い命の水を買う(68ルピー)\nお金はちょうど足りる\nC14・D14・E15の秘密のルピーで70ルピーほどになり、赤い命の水を買える。",
          section: "q2-ch02-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "スタートから北に1画面(G8)、西に3画面進む(G5)",
                "G5の薬屋で手紙を見せる",
                "赤い命の水を買う(68ルピー)"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>お金はちょうど足りる</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "C14・D14・E15の秘密のルピーで70ルピーほどになり、赤い命の水を買える。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1"
          ],
          location: "G5",
          items: [
            {
              id: "q2-potion",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch00-06",
          flag: "shop",
          flags: [
            "shop",
            "item"
          ],
          title: "バクダンを買う(C6 20ルピー)(寄り道)",
          detail: "このルートでは寄らない\n動画のルートでは寄らずに進む。必要になったときの寄り道として残している。\n東に1画面進む。\n表と同じく、早めにバクダンを買えるだけのルピーを用意する。\n品ぞろえ(C6)\nマジカルシールド130・バクダン20・矢80。",
          section: "q2-ch02-sec-1",
          blocks: [
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>このルートでは寄らない</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "動画のルートでは寄らずに進む。必要になったときの寄り道として残している。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            },
            {
              type: "text",
              html: "東に1画面進む。\n表と同じく、早めにバクダンを買えるだけのルピーを用意する。"
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>品ぞろえ(C6)</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "マジカルシールド130・バクダン20・矢80。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "b:1",
            "b:2",
            "s:items"
          ],
          location: "C6",
          items: [
            {
              id: "q2-bombs",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch00-21",
          flag: "shop",
          title: "10ルピー(F2)(寄り道)",
          detail: "このルートでは寄らない\n動画のルートでは寄らずに進む。必要になったときの寄り道として残している。\nセーブ&amp;リセットし、スタート地点へ。\nスタート地点から西に1、北に1、西に3、北に1、西に2画面進む。\n南東の木を燃やす。",
          section: "q2-ch02-sec-1",
          blocks: [
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>このルートでは寄らない</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "動画のルートでは寄らずに進む。必要になったときの寄り道として残している。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            },
            {
              type: "text",
              html: "セーブ&amp;リセットし、スタート地点へ。\nスタート地点から西に1、北に1、西に3、北に1、西に2画面進む。\n南東の木を燃やす。"
            }
          ],
          location: "F2"
        },
        {
          id: "q2-ch00-22",
          flag: "shop",
          title: "30ルピー(F9)(寄り道)",
          detail: "このルートでは寄らない\n動画のルートでは寄らずに進む。必要になったときの寄り道として残している。\nセーブ&amp;リセットし、スタート地点へ。\nスタート地点から北に1、東に1、北に1画面進む。\n中段の左の木を燃やす。",
          section: "q2-ch02-sec-1",
          blocks: [
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>このルートでは寄らない</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "動画のルートでは寄らずに進む。必要になったときの寄り道として残している。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            },
            {
              type: "text",
              html: "セーブ&amp;リセットし、スタート地点へ。\nスタート地点から北に1、東に1、北に1画面進む。\n中段の左の木を燃やす。"
            }
          ],
          location: "F9"
        },
        {
          id: "q2-ch00-23",
          flag: "shop",
          title: "10ルピー(F12)(寄り道)",
          detail: "このルートでは寄らない\n動画のルートでは寄らずに進む。必要になったときの寄り道として残している。\n東に3画面進む。\n南西の木を燃やす。",
          section: "q2-ch02-sec-1",
          blocks: [
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>このルートでは寄らない</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "動画のルートでは寄らずに進む。必要になったときの寄り道として残している。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            },
            {
              type: "text",
              html: "東に3画面進む。\n南西の木を燃やす。"
            }
          ],
          location: "F12"
        },
        {
          id: "q2-ch03-01",
          flag: "dungeon",
          flags: [
            "dungeon",
            "caution",
            "battle"
          ],
          title: "LEVEL-2の入口(D5)",
          detail: "行き方\n1 G5から北に1画面(F5)、西に1画面(F4)、北に1画面進む(E4)\n2 E4の泉の妖精でハートを回復する\n3 南に1画面(F4)、東に1画面(F5)、北に2画面進む(D5)\n4 上段中央のアモスの下にある入口から入る\nすり抜けられる壁\n両方向に通れる壁と、片側からしか通れない壁がある。\nカギを多めに集める\n裏は後半でカギが足りなくなる。LEVEL-2ではカギをたくさん拾い、6本持ち越す。",
          section: "q2-ch03-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "G5から北に1画面(F5)、西に1画面(F4)、北に1画面進む(E4)",
                "E4の泉の妖精でハートを回復する",
                "南に1画面(F4)、東に1画面(F5)、北に2画面進む(D5)",
                "上段中央のアモスの下にある入口から入る"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>すり抜けられる壁</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "両方向に通れる壁と、片側からしか通れない壁がある。"
                }
              ],
              bg: "#fff0f1",
              border: "#b72d38",
              pad: 12
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>カギを多めに集める</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "裏は後半でカギが足りなくなる。LEVEL-2ではカギをたくさん拾い、6本持ち越す。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:enemies",
            "b:1",
            "b:2"
          ],
          location: "D5",
          enemies: [
            "en-armos"
          ]
        },
        {
          id: "q2-ch03-04",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "笛を取る(秘宝)",
          detail: "手順\n1 入口から北の部屋へ。敵を倒してカギを取る\n2 さらに北の部屋のスライムを全滅させて、カギを取る\n3 北へ2部屋進む。ギブドとキースは後でまた通るので、ここで倒してもよい\n4 キースと石像の部屋で、東の壁をバクダンで爆破して東の部屋へ。この部屋のカギはブーメランを投げて取る\n5 西の部屋に戻り、北の壁をバクダンで爆破して北の部屋へ。敵を倒してカギを取る\n6 東の部屋へ進み、南へ2部屋進む\n7 ブロックの部屋でブロックを押すと階段が出る。地下で笛を取る\n石像の火の玉\n石像と石像のあいだに立っていれば、火の玉は飛んでこない。部屋の真ん中に立ってブーメランでキースを倒すと楽。\n笛は裏のキーアイテム\n隠し階段やダンジョンの入口を探すのに欠かせない。いろいろな画面で吹いてみる。",
          section: "q2-ch03-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "入口から北の部屋へ。敵を倒してカギを取る",
                "さらに北の部屋のスライムを全滅させて、カギを取る",
                "北へ2部屋進む。ギブドとキースは後でまた通るので、ここで倒してもよい",
                "キースと石像の部屋で、東の壁をバクダンで爆破して東の部屋へ。この部屋のカギはブーメランを投げて取る",
                "西の部屋に戻り、北の壁をバクダンで爆破して北の部屋へ。敵を倒してカギを取る",
                "東の部屋へ進み、南へ2部屋進む",
                "ブロックの部屋でブロックを押すと階段が出る。地下で笛を取る"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>石像の火の玉</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "石像と石像のあいだに立っていれば、火の玉は飛んでこない。部屋の真ん中に立ってブーメランでキースを倒すと楽。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>笛は裏のキーアイテム</b>",
                  icon: {
                    kind: "badge",
                    label: "重要",
                    color: "#b45309",
                    bg: "#fff4e5"
                  }
                },
                {
                  type: "text",
                  html: "隠し階段やダンジョンの入口を探すのに欠かせない。いろいろな画面で吹いてみる。"
                }
              ],
              bg: "#fff4e5",
              border: "#b45309",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1",
            "b:2"
          ],
          items: [
            {
              id: "q2-recorder",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch03-05",
          flag: "dungeon",
          flags: [
            "dungeon",
            "caution"
          ],
          title: "ボス部屋へ",
          detail: "手順\n1 笛の部屋から西の壁へ歩いてすり抜け、西の部屋へ(一方通行で戻れない)\n2 ギブドを全滅させ、南の部屋へ進む\n3 東のカギ扉を開けて東の部屋へ。敵を倒し、落ちているバクダンを拾う\n4 さらに東の部屋へ。タートナックは相手にせず、南へ進む\n5 南の部屋の敵を倒してさらに南へ。スライム3匹を倒すとカギが出る\n6 さらに南の部屋は敵をスルーして、階段から地下通路へ\n7 地下通路を出たら北へ。カギ扉の先がボス部屋\n一方通行の壁\n裏では片側からしか通れない壁が多い。地図を見て、どの壁を通れるか確かめながら進む。",
          section: "q2-ch03-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "笛の部屋から西の壁へ歩いてすり抜け、西の部屋へ(一方通行で戻れない)",
                "ギブドを全滅させ、南の部屋へ進む",
                "東のカギ扉を開けて東の部屋へ。敵を倒し、落ちているバクダンを拾う",
                "さらに東の部屋へ。タートナックは相手にせず、南へ進む",
                "南の部屋の敵を倒してさらに南へ。スライム3匹を倒すとカギが出る",
                "さらに南の部屋は敵をスルーして、階段から地下通路へ",
                "地下通路を出たら北へ。カギ扉の先がボス部屋"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>一方通行の壁</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "裏では片側からしか通れない壁が多い。地図を見て、どの壁を通れるか確かめながら進む。"
                }
              ],
              bg: "#fff0f1",
              border: "#b72d38",
              pad: 12
            }
          ]
        },
        {
          id: "q2-ch03-06",
          flag: "battle",
          flags: [
            "battle",
            "item"
          ],
          title: "ボス:グリオーク(2頭)",
          detail: "横や下から近づき、首につながった頭を斬り続ける。倒したらハートの器を取る。",
          section: "q2-ch03-sec-1",
          blocks: [
            {
              type: "text",
              html: "横や下から近づき、首につながった頭を斬り続ける。倒したらハートの器を取る。"
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "s:enemies"
          ],
          items: [
            {
              id: "q2-heart-l2",
              qty: 1
            }
          ],
          enemies: [
            "en-gleeok"
          ]
        },
        {
          id: "q2-ch03-07",
          flag: "item",
          title: "トライフォース2を取る",
          detail: "北の部屋でトライフォースを取ってLEVEL-2クリア。カギは6本持ち越せる。\nカギは後で足りなくなる\nLEVEL-3以降はカギが足りなくなるように作られている。LEVEL-2で稼いだカギを大事に使う。",
          section: "q2-ch03-sec-1",
          blocks: [
            {
              type: "text",
              html: "北の部屋でトライフォースを取ってLEVEL-2クリア。カギは6本持ち越せる。"
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>カギは後で足りなくなる</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "LEVEL-3以降はカギが足りなくなるように作られている。LEVEL-2で稼いだカギを大事に使う。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1"
          ],
          items: [
            {
              id: "q2-triforce-2",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch03-02",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "コンパスを取る(寄り道)",
          detail: "このルートでは寄らない\n動画のルートでは寄らずに進む。必要になったときの寄り道として残している。\n手順\n1 北へ進んでカギを取り、さらに北へ\n2 右のカギ扉の先でコンパスを取る",
          section: "q2-ch03-sec-1",
          blocks: [
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>このルートでは寄らない</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "動画のルートでは寄らずに進む。必要になったときの寄り道として残している。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            },
            {
              type: "list",
              heading: "手順",
              items: [
                "1 北へ進んでカギを取り、さらに北へ",
                "2 右のカギ扉の先でコンパスを取る"
              ],
              columns: 1
            }
          ],
          flow: [
            "b:0",
            "b:1",
            "s:items"
          ],
          items: [
            {
              id: "q2-compass-2",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch03-03",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "地図を取る(寄り道)",
          detail: "このルートでは寄らない\n動画のルートでは寄らずに進む。必要になったときの寄り道として残している。\n手順\n1 左へ戻り、北へ\n2 カギを取って北へ2部屋\n3 右の壁をバクダンで爆破して進む\n4 カギを取って左へ戻り、北へ\n5 カギを取って右へ\n6 北のカギ扉の先で地図を取る",
          section: "q2-ch03-sec-1",
          blocks: [
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>このルートでは寄らない</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "動画のルートでは寄らずに進む。必要になったときの寄り道として残している。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            },
            {
              type: "list",
              heading: "手順",
              items: [
                "1 左へ戻り、北へ",
                "2 カギを取って北へ2部屋",
                "3 右の壁をバクダンで爆破して進む",
                "4 カギを取って左へ戻り、北へ",
                "5 カギを取って右へ",
                "6 北のカギ扉の先で地図を取る"
              ],
              columns: 1
            }
          ],
          flow: [
            "b:0",
            "b:1",
            "s:items"
          ],
          items: [
            {
              id: "q2-map-2",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch04-03",
          flag: "heart",
          flags: [
            "heart",
            "item"
          ],
          title: "ハートの器(メガネ岩の東 A7)",
          detail: "行き方\nスタート画面から東に2画面(H10)。岩を押してワープの部屋に入り、真ん中の階段でC4へ出る\n南に1画面(D4)へ出て、C4へ戻る(画面を切り替えて敵を減らす)\n東に1(C5)、北に1(B5)、東に3画面進む(B8)。はしごがないので、墓場の側から山を回り込む\n北に1画面(A8)、西に1画面進む(A7 メガネ岩の東)\nA7のどこでもよいので笛を吹く。階段が出たら洞窟に入り、ハートの器を選ぶ\nセーブ&リセットして、スタートからやり直す\n笛で開く場所\nA7は画面のどこで笛を吹いても階段が出る。",
          section: "q2-ch04-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "スタート画面から東に2画面(H10)。岩を押してワープの部屋に入り、真ん中の階段でC4へ出る",
                "南に1画面(D4)へ出て、C4へ戻る(画面を切り替えて敵を減らす)",
                "東に1(C5)、北に1(B5)、東に3画面進む(B8)。はしごがないので、墓場の側から山を回り込む",
                "北に1画面(A8)、西に1画面進む(A7 メガネ岩の東)",
                "A7のどこでもよいので笛を吹く。階段が出たら洞窟に入り、ハートの器を選ぶ",
                "セーブ&リセットして、スタートからやり直す"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>笛で開く場所</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "A7は画面のどこで笛を吹いても階段が出る。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1"
          ],
          location: "A7",
          items: [
            {
              id: "q2-heart-a7",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch04-01",
          flag: "heart",
          flags: [
            "heart",
            "item"
          ],
          title: "ハートの器(北東の砂漠 D11)",
          detail: "行き方\nスタート画面から東に2画面(H10)。岩を押してワープの部屋に入り、右の階段でE10へ出る\n西に1画面(D10)の妖精の泉で回復する\nE10へ戻り、東に1画面(E11)、北に1画面進む(D11 砂漠)\n笛を吹くと砂の中に階段が出る。洞窟でハートの器を選ぶ\n命かお金か\n砂漠の洞窟はハートの器かルピーかを選ぶ。ここではハートの器を選ぶ。",
          section: "q2-ch04-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "スタート画面から東に2画面(H10)。岩を押してワープの部屋に入り、右の階段でE10へ出る",
                "西に1画面(D10)の妖精の泉で回復する",
                "E10へ戻り、東に1画面(E11)、北に1画面進む(D11 砂漠)",
                "笛を吹くと砂の中に階段が出る。洞窟でハートの器を選ぶ"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>命かお金か</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "砂漠の洞窟はハートの器かルピーかを選ぶ。ここではハートの器を選ぶ。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1"
          ],
          location: "D11",
          items: [
            {
              id: "q2-heart-d11",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch04-02",
          flag: "shop",
          title: "10ルピー(C12)",
          detail: "行き方\nD11から東に1(D12)、北に1画面進む(C12)\n笛を吹くと砂の中に階段が出る。洞窟で10ルピーをもらう\nエサ代100ルピー\n最初に拾った分と合わせて100ルピー以上にしておく。次のショップでエサを買う。",
          section: "q2-ch04-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "D11から東に1(D12)、北に1画面進む(C12)",
                "笛を吹くと砂の中に階段が出る。洞窟で10ルピーをもらう"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>エサ代100ルピー</b>",
                  icon: {
                    kind: "badge",
                    label: "重要",
                    color: "#b45309",
                    bg: "#fff4e5"
                  }
                },
                {
                  type: "text",
                  html: "最初に拾った分と合わせて100ルピー以上にしておく。次のショップでエサを買う。"
                }
              ],
              bg: "#fff4e5",
              border: "#b45309",
              pad: 12
            }
          ],
          location: "C12"
        },
        {
          id: "q2-ch04-bait",
          flag: "shop",
          flags: [
            "shop",
            "item"
          ],
          title: "エサを買う(E14 100ルピー)",
          detail: "行き方\nC12から東に2(C14)、南に2画面進む(E14)\n画面の敵を先に倒しておく\n右下の木を青いロウソクで燃やし、出てきたショップに入る\nエサを100ルピーで買う\nLEVEL-3で使う\nLEVEL-3のグランブルに渡す。LEVEL-8の前にもう一度買う。",
          section: "q2-ch04-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "C12から東に2(C14)、南に2画面進む(E14)",
                "画面の敵を先に倒しておく",
                "右下の木を青いロウソクで燃やし、出てきたショップに入る",
                "エサを100ルピーで買う"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>LEVEL-3で使う</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "LEVEL-3のグランブルに渡す。LEVEL-8の前にもう一度買う。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1"
          ],
          location: "E14",
          items: [
            {
              id: "q2-bait",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch05-01",
          flag: "dungeon",
          title: "LEVEL-3の入口(D13)",
          detail: "行き方\nE14から西に1画面進む(E13)\n北に1画面進む(D13 表のLEVEL-2の場所)\n笛を吹くと池が干上がって入口が出る\n持ち物の確認\nエサを持って入る。カギは道中で拾える分で足りる。",
          section: "q2-ch05-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "E14から西に1画面進む(E13)",
                "北に1画面進む(D13 表のLEVEL-2の場所)",
                "笛を吹くと池が干上がって入口が出る"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>持ち物の確認</b>",
                  icon: {
                    kind: "badge",
                    label: "重要",
                    color: "#b45309",
                    bg: "#fff4e5"
                  }
                },
                {
                  type: "text",
                  html: "エサを持って入る。カギは道中で拾える分で足りる。"
                }
              ],
              bg: "#fff4e5",
              border: "#b45309",
              pad: 12
            }
          ],
          location: "D13"
        },
        {
          id: "q2-ch05-03",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "地図を取る",
          detail: "入口から\n入口から北に3部屋進む\n敵を倒して地図を取る",
          section: "q2-ch05-sec-1",
          blocks: [
            {
              type: "list",
              heading: "入口から",
              items: [
                "入口から北に3部屋進む",
                "敵を倒して地図を取る"
              ],
              columns: 1,
              numbered: true
            }
          ],
          flow: [
            "b:0",
            "s:items"
          ],
          items: [
            {
              id: "q2-map-3",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch05-04",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "マジカルブーメランを取る(秘宝)",
          detail: "地図の部屋から\n北に1部屋。剣を投げる敵を倒してカギを取る\n北に1部屋。グランブルにエサを渡して通してもらう\n北のカギ扉を開けて進む\n赤いゴーリアを全部倒してマジカルブーメランを取る",
          section: "q2-ch05-sec-1",
          blocks: [
            {
              type: "list",
              heading: "地図の部屋から",
              items: [
                "北に1部屋。剣を投げる敵を倒してカギを取る",
                "北に1部屋。グランブルにエサを渡して通してもらう",
                "北のカギ扉を開けて進む",
                "赤いゴーリアを全部倒してマジカルブーメランを取る"
              ],
              columns: 1,
              numbered: true
            }
          ],
          flow: [
            "b:0",
            "s:items"
          ],
          items: [
            {
              id: "q2-magic-boomerang",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch05-02",
          flag: "battle",
          flags: [
            "battle",
            "item"
          ],
          title: "ボス:ドドンゴ×3",
          detail: "マジカルブーメランの部屋から\n南に5部屋戻る\n東のカギ扉を開けるとボス部屋。ドドンゴ3体を倒してハートの器を取る\nドドンゴの倒し方\nバクダンを食べさせると倒せる。動きを読んで正面にバクダンを置く。",
          section: "q2-ch05-sec-1",
          blocks: [
            {
              type: "list",
              heading: "マジカルブーメランの部屋から",
              items: [
                "南に5部屋戻る",
                "東のカギ扉を開けるとボス部屋。ドドンゴ3体を倒してハートの器を取る"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>ドドンゴの倒し方</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "バクダンを食べさせると倒せる。動きを読んで正面にバクダンを置く。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "s:enemies",
            "b:1"
          ],
          items: [
            {
              id: "q2-heart-l3",
              qty: 1
            }
          ],
          enemies: [
            "en-dodongo"
          ],
          enemyNote: "ドドンゴが3体。バクダンを切らさない。"
        },
        {
          id: "q2-ch05-05",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "コンパスとトライフォース3",
          detail: "ボス部屋から\n南に1部屋。ウォールマスターを全部倒してコンパスを取る\n右の列の真ん中のブロックを押し、階段から地下通路を通る\n出た部屋の赤いゴーリアを倒してカギを取る\n北に1部屋進むとトライフォースの部屋\nトライフォースが別の区画\nボスの部屋からはトライフォースへ直接行けない。ウォールマスターの部屋の地下通路を使う。",
          section: "q2-ch05-sec-1",
          blocks: [
            {
              type: "list",
              heading: "ボス部屋から",
              items: [
                "南に1部屋。ウォールマスターを全部倒してコンパスを取る",
                "右の列の真ん中のブロックを押し、階段から地下通路を通る",
                "出た部屋の赤いゴーリアを倒してカギを取る",
                "北に1部屋進むとトライフォースの部屋"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>トライフォースが別の区画</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "ボスの部屋からはトライフォースへ直接行けない。ウォールマスターの部屋の地下通路を使う。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1"
          ],
          items: [
            {
              id: "q2-compass-3",
              qty: 1
            },
            {
              id: "q2-triforce-3",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch04-ghini",
          flag: "shop",
          flags: [
            "shop",
            "caution"
          ],
          title: "墓場のギーニで230ルピー貯める(D2ほか)",
          detail: "稼ぎ方\nスタート画面から東に2画面(H10)。ワープの部屋の真ん中の階段でC4へ出る\nC4から南に1画面(D4)、西に2画面進む(D2 墓場)\n墓場の6画面でギーニを倒す(やり方は「墓場のギーニでルピーを稼ぐ」と同じ)\nC3の洞窟に出入りすると墓場のギーニが復活する。これを繰り返す\n230ルピー貯まったらセーブ&リセットする\nLEVEL-4までに230ルピー\n矢80+ボム所持数アップ100+関所の老人50。ほぼ上限まで貯める。ブルーリングとホワイトソードがあれば安定して稼げる。",
          section: "q2-ch06-sec-1",
          blocks: [
            {
              type: "list",
              heading: "稼ぎ方",
              items: [
                "スタート画面から東に2画面(H10)。ワープの部屋の真ん中の階段でC4へ出る",
                "C4から南に1画面(D4)、西に2画面進む(D2 墓場)",
                "墓場の6画面でギーニを倒す(やり方は「墓場のギーニでルピーを稼ぐ」と同じ)",
                "C3の洞窟に出入りすると墓場のギーニが復活する。これを繰り返す",
                "230ルピー貯まったらセーブ&リセットする"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>LEVEL-4までに230ルピー</b>",
                  icon: {
                    kind: "badge",
                    label: "重要",
                    color: "#b45309",
                    bg: "#fff4e5"
                  }
                },
                {
                  type: "text",
                  html: "矢80+ボム所持数アップ100+関所の老人50。ほぼ上限まで貯める。ブルーリングとホワイトソードがあれば安定して稼げる。"
                }
              ],
              bg: "#fff4e5",
              border: "#b45309",
              pad: 12
            }
          ],
          location: "D2"
        },
        {
          id: "q2-ch00-24",
          flag: "shop",
          flags: [
            "shop",
            "item"
          ],
          title: "矢を買う(E11 80ルピー)",
          detail: "行き方\nスタート画面から東に2画面(H10)。岩を押してワープの部屋に入り、右の階段でE10へ出る\n西に1画面(D10)の妖精の泉で回復する\nE10へ戻り、東に1画面進む(E11)\n壁の中のショップで矢を80ルピーで買う\n先に買っておく\n弓はLEVEL-5で手に入る。LEVEL-6のボスは矢でしか倒せないので、ここで買っておく。",
          section: "q2-ch06-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "スタート画面から東に2画面(H10)。岩を押してワープの部屋に入り、右の階段でE10へ出る",
                "西に1画面(D10)の妖精の泉で回復する",
                "E10へ戻り、東に1画面進む(E11)",
                "壁の中のショップで矢を80ルピーで買う"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>先に買っておく</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "弓はLEVEL-5で手に入る。LEVEL-6のボスは矢でしか倒せないので、ここで買っておく。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1"
          ],
          location: "E11",
          items: [
            {
              id: "q2-arrows",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch06-01",
          flag: "dungeon",
          flags: [
            "dungeon",
            "caution",
            "battle"
          ],
          title: "LEVEL-4の入口(B12)",
          detail: "行き方\nE11から西に1画面(E10)。岩を押してワープの部屋に入り、真ん中の階段でB14へ出る\n西に2画面進む(B12 迷いの丘)\n一番右の岩をパワーブレスレットで押すと階段が出る\n150ルピー持って入る\nボム所持数アップ100+関所の老人50。",
          section: "q2-ch06-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "E11から西に1画面(E10)。岩を押してワープの部屋に入り、真ん中の階段でB14へ出る",
                "西に2画面進む(B12 迷いの丘)",
                "一番右の岩をパワーブレスレットで押すと階段が出る"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>150ルピー持って入る</b>",
                  icon: {
                    kind: "badge",
                    label: "重要",
                    color: "#b45309",
                    bg: "#fff4e5"
                  }
                },
                {
                  type: "text",
                  html: "ボム所持数アップ100+関所の老人50。"
                }
              ],
              bg: "#fff4e5",
              border: "#b45309",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:enemies",
            "b:1"
          ],
          location: "B12",
          enemies: [
            "en-darknut",
            "en-bubble"
          ]
        },
        {
          id: "q2-ch06-02",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item",
            "battle"
          ],
          title: "コンパスを取る",
          detail: "入口から\n西に1部屋。暗い部屋の敵を倒してカギを取る\n東に戻り、北に1部屋。ディグドガーは笛で分裂させ、1体倒したら南へ出て入り直すと残りが消える\n西に1部屋。コンパスを取る",
          section: "q2-ch06-sec-1",
          blocks: [
            {
              type: "list",
              heading: "入口から",
              items: [
                "西に1部屋。暗い部屋の敵を倒してカギを取る",
                "東に戻り、北に1部屋。ディグドガーは笛で分裂させ、1体倒したら南へ出て入り直すと残りが消える",
                "西に1部屋。コンパスを取る"
              ],
              columns: 1,
              numbered: true
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "s:enemies"
          ],
          items: [
            {
              id: "q2-compass-4",
              qty: 1
            }
          ],
          enemies: [
            "en-digdogger"
          ],
          enemyNote: "笛で小さくしてから剣。"
        },
        {
          id: "q2-ch06-03",
          flag: "dungeon",
          flags: [
            "dungeon",
            "caution",
            "item",
            "battle"
          ],
          title: "魔法の書とボム所持数アップ1",
          detail: "コンパスの部屋から\n北に1部屋。敵を全部倒して扉を開ける\n東に2部屋。敵を全部倒し、真ん中のブロックを押して地下室で魔法の書を取る\n北に1部屋。老人に100ルピー払ってボム所持数アップ\n剣が使えなくなったら\n途中の部屋に、バブルで使えなくなった剣を元に戻してくれる場所がある。",
          section: "q2-ch06-sec-1",
          blocks: [
            {
              type: "list",
              heading: "コンパスの部屋から",
              items: [
                "北に1部屋。敵を全部倒して扉を開ける",
                "東に2部屋。敵を全部倒し、真ん中のブロックを押して地下室で魔法の書を取る",
                "北に1部屋。老人に100ルピー払ってボム所持数アップ"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>剣が使えなくなったら</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "途中の部屋に、バブルで使えなくなった剣を元に戻してくれる場所がある。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1"
          ],
          items: [
            {
              id: "q2-book",
              qty: 1
            },
            {
              id: "q2-bomb-up-1",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch06-04",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item",
            "battle"
          ],
          title: "地図を取る(寄り道)",
          detail: "このルートでは寄らない\n動画のルートでは寄らずに進む。必要になったときの寄り道として残している。\n手順\n1 左の偽の壁を抜け、左のカギ扉を開ける\n2 カギを取って北へ2部屋\n3 右へ進み、ブロックを押して南へ\n4 カギを取り、右の壁をバクダンで爆破する\n5 ルピーを取って左へ戻り、北へ\n6 右の壁を爆破して進む\n7 ドドンゴを倒して北へ\n8 敵を倒して地図を取る",
          section: "q2-ch06-sec-1",
          blocks: [
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>このルートでは寄らない</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "動画のルートでは寄らずに進む。必要になったときの寄り道として残している。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            },
            {
              type: "list",
              heading: "手順",
              items: [
                "1 左の偽の壁を抜け、左のカギ扉を開ける",
                "2 カギを取って北へ2部屋",
                "3 右へ進み、ブロックを押して南へ",
                "4 カギを取り、右の壁をバクダンで爆破する",
                "5 ルピーを取って左へ戻り、北へ",
                "6 右の壁を爆破して進む",
                "7 ドドンゴを倒して北へ",
                "8 敵を倒して地図を取る"
              ],
              columns: 1
            }
          ],
          flow: [
            "b:0",
            "b:1",
            "s:items",
            "s:enemies"
          ],
          items: [
            {
              id: "q2-map-4",
              qty: 1
            }
          ],
          enemies: [
            "en-dodongo"
          ]
        },
        {
          id: "q2-ch06-05",
          flag: "dungeon",
          title: "関所の老人に50ルピー払う",
          detail: "ボム所持数アップの部屋から\n西に1部屋はそのまま通り、カギ扉を開けて西に1部屋\n北に1部屋。ダークナット6体は倒さずにかわす\n東に1部屋、北に1部屋(西の部屋には寄らない)\n北に2部屋。老人に50ルピー払う\nハートの器を渡さない\nルピーが足りないとハートの器を取られ、最大値が永久に減る。",
          section: "q2-ch06-sec-1",
          blocks: [
            {
              type: "list",
              heading: "ボム所持数アップの部屋から",
              items: [
                "西に1部屋はそのまま通り、カギ扉を開けて西に1部屋",
                "北に1部屋。ダークナット6体は倒さずにかわす",
                "東に1部屋、北に1部屋(西の部屋には寄らない)",
                "北に2部屋。老人に50ルピー払う"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>ハートの器を渡さない</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "ルピーが足りないとハートの器を取られ、最大値が永久に減る。"
                }
              ],
              bg: "#fff0f1",
              border: "#b72d38",
              pad: 12
            }
          ]
        },
        {
          id: "q2-ch06-06",
          flag: "battle",
          flags: [
            "battle",
            "item"
          ],
          title: "ボス:ディグドガー(3体に分裂)",
          detail: "関所の老人の部屋から\n東に1部屋。ブロックを押して地下通路を通る\n地下通路を出たら北に1部屋がボス部屋\n笛を吹いてディグドガーを3体に分け、1体倒したら南へ出て入り直す。ハートの器を取る\n分裂したディグドガー\n1体倒してから部屋を出入りすると、残りが消えて部屋がクリアになる。",
          section: "q2-ch06-sec-1",
          blocks: [
            {
              type: "list",
              heading: "関所の老人の部屋から",
              items: [
                "東に1部屋。ブロックを押して地下通路を通る",
                "地下通路を出たら北に1部屋がボス部屋",
                "笛を吹いてディグドガーを3体に分け、1体倒したら南へ出て入り直す。ハートの器を取る"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>分裂したディグドガー</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "1体倒してから部屋を出入りすると、残りが消えて部屋がクリアになる。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "s:enemies",
            "b:1"
          ],
          items: [
            {
              id: "q2-heart-l4",
              qty: 1
            }
          ],
          enemies: [
            "en-digdogger"
          ]
        },
        {
          id: "q2-ch06-07",
          flag: "dungeon",
          flags: [
            "dungeon",
            "caution",
            "item"
          ],
          title: "いかだを取ってからトライフォース4",
          detail: "ボス部屋から\n北に1部屋。トライフォースの部屋だが、まだ触れない\n北の偽の壁を抜けて北に1部屋\n北に1部屋。赤いダークナットを倒して北へ\n北に1部屋。敵を倒し、ブロックを押して地下室でいかだを取る\n南に3部屋戻ってトライフォースを取る\n先にトライフォースを取らない\n取ると外へ出され、いかだを取るにはダンジョンをやり直すことになる。",
          section: "q2-ch06-sec-1",
          blocks: [
            {
              type: "list",
              heading: "ボス部屋から",
              items: [
                "北に1部屋。トライフォースの部屋だが、まだ触れない",
                "北の偽の壁を抜けて北に1部屋",
                "北に1部屋。赤いダークナットを倒して北へ",
                "北に1部屋。敵を倒し、ブロックを押して地下室でいかだを取る",
                "南に3部屋戻ってトライフォースを取る"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>先にトライフォースを取らない</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "取ると外へ出され、いかだを取るにはダンジョンをやり直すことになる。"
                }
              ],
              bg: "#fff0f1",
              border: "#b72d38",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1"
          ],
          items: [
            {
              id: "q2-raft",
              qty: 1
            },
            {
              id: "q2-triforce-4",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch07-01",
          flag: "heart",
          flags: [
            "heart",
            "item"
          ],
          title: "ハートの器(北東の島 C16)",
          detail: "行き方\nLEVEL-4を出たB12で笛を吹き、竜巻でLEVEL-3の入口(D13)へ飛ぶ\n南に1(E13)、東に1画面進む(E14)\n北に2(C14)、東に1(C15)、南に1(D15)、東に1画面進む(D16)\n桟橋からいかだで北の島へ渡る(C16)\n島の洞窟でハートの器を選ぶ\nセーブ&リセットする",
          section: "q2-ch07-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "LEVEL-4を出たB12で笛を吹き、竜巻でLEVEL-3の入口(D13)へ飛ぶ",
                "南に1(E13)、東に1画面進む(E14)",
                "北に2(C14)、東に1(C15)、南に1(D15)、東に1画面進む(D16)",
                "桟橋からいかだで北の島へ渡る(C16)",
                "島の洞窟でハートの器を選ぶ",
                "セーブ&リセットする"
              ],
              columns: 1,
              numbered: true
            }
          ],
          flow: [
            "b:0",
            "s:items"
          ],
          location: "C16",
          items: [
            {
              id: "q2-heart-c16",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch08-01",
          flag: "dungeon",
          flags: [
            "dungeon",
            "battle"
          ],
          title: "LEVEL-5の入口(E6)",
          detail: "行き方\nスタート画面から東に2画面(H10)。岩を押してワープの部屋に入り、右の階段でE10へ出る\n西に1画面(D10)の妖精の泉で回復する\nE10のワープの部屋の左の階段でH10へ戻る\n西に2画面(H8 スタート画面)、北に1(G8)、西に2(G6)、北に1画面進む(F6)\nF6の桟橋からいかだで北の島へ渡る(E6)\n赤い薬を持って入る\nLEVEL-5は難しい。薬を買ってから入る。マジカルソードはまだないので、ホワイトソードで戦う。",
          section: "q2-ch08-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "スタート画面から東に2画面(H10)。岩を押してワープの部屋に入り、右の階段でE10へ出る",
                "西に1画面(D10)の妖精の泉で回復する",
                "E10のワープの部屋の左の階段でH10へ戻る",
                "西に2画面(H8 スタート画面)、北に1(G8)、西に2(G6)、北に1画面進む(F6)",
                "F6の桟橋からいかだで北の島へ渡る(E6)"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>赤い薬を持って入る</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "LEVEL-5は難しい。薬を買ってから入る。マジカルソードはまだないので、ホワイトソードで戦う。"
                }
              ],
              bg: "#fff0f1",
              border: "#b72d38",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:enemies",
            "b:1"
          ],
          location: "E6",
          enemies: [
            "en-wizzrobe"
          ]
        },
        {
          id: "q2-ch08-02",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "地図を取る(寄り道)",
          detail: "このルートでは寄らない\n動画のルートでは寄らずに進む。必要になったときの寄り道として残している。\n手順\n1 北へ、左へ2部屋\n2 敵を倒して地図を取る",
          section: "q2-ch08-sec-1",
          blocks: [
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>このルートでは寄らない</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "動画のルートでは寄らずに進む。必要になったときの寄り道として残している。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            },
            {
              type: "list",
              heading: "手順",
              items: [
                "1 北へ、左へ2部屋",
                "2 敵を倒して地図を取る"
              ],
              columns: 1
            }
          ],
          flow: [
            "b:0",
            "b:1",
            "s:items"
          ],
          items: [
            {
              id: "q2-map-5",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch08-03",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "弓を取る(秘宝)",
          detail: "入口から\n北に1部屋、西に1部屋。ライクライクに注意\n南に1部屋、西に1部屋。カギを取る\n東に戻り、地下通路を通る\nウィズローブを全部倒し、一番左の列の真ん中のブロックを押す\n東に1部屋。ゴーマはまだ倒さずに通る\n南に1部屋。地下室で弓を取る\n弓と矢がそろう\nLEVEL-4の前に買った矢と組み合わせて使える。",
          section: "q2-ch08-sec-1",
          blocks: [
            {
              type: "list",
              heading: "入口から",
              items: [
                "北に1部屋、西に1部屋。ライクライクに注意",
                "南に1部屋、西に1部屋。カギを取る",
                "東に戻り、地下通路を通る",
                "ウィズローブを全部倒し、一番左の列の真ん中のブロックを押す",
                "東に1部屋。ゴーマはまだ倒さずに通る",
                "南に1部屋。地下室で弓を取る"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>弓と矢がそろう</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "LEVEL-4の前に買った矢と組み合わせて使える。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1"
          ],
          items: [
            {
              id: "q2-bow",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch08-04",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "コンパスを取る",
          detail: "弓の部屋から\n北に1部屋。青いゴーマの目に矢を3発当てて倒し、カギを取る\n西に戻り、地下通路を通る\n北に1部屋、西に1部屋(はしごが要る部屋)\n北に2部屋、東に1部屋。敵を倒してコンパスを取る",
          section: "q2-ch08-sec-1",
          blocks: [
            {
              type: "list",
              heading: "弓の部屋から",
              items: [
                "北に1部屋。青いゴーマの目に矢を3発当てて倒し、カギを取る",
                "西に戻り、地下通路を通る",
                "北に1部屋、西に1部屋(はしごが要る部屋)",
                "北に2部屋、東に1部屋。敵を倒してコンパスを取る"
              ],
              columns: 1,
              numbered: true
            }
          ],
          flow: [
            "b:0",
            "s:items"
          ],
          items: [
            {
              id: "q2-compass-5",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch08-05",
          flag: "dungeon",
          flags: [
            "dungeon",
            "battle"
          ],
          title: "ボス部屋へ",
          detail: "コンパスの部屋から\n北に1部屋、東に1部屋。マンハンドラをバクダンで倒す\n北に1部屋。キースの本体を倒すと全部消える\n地下通路を通り、西に1部屋\n北に1部屋進むとボス部屋\nバブルに注意\n剣が使えなくなると詰まる部屋がある。青いバブルで元に戻してから進む。",
          section: "q2-ch08-sec-1",
          blocks: [
            {
              type: "list",
              heading: "コンパスの部屋から",
              items: [
                "北に1部屋、東に1部屋。マンハンドラをバクダンで倒す",
                "北に1部屋。キースの本体を倒すと全部消える",
                "地下通路を通り、西に1部屋",
                "北に1部屋進むとボス部屋"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>バブルに注意</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "剣が使えなくなると詰まる部屋がある。青いバブルで元に戻してから進む。"
                }
              ],
              bg: "#fff0f1",
              border: "#b72d38",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:enemies",
            "b:1"
          ],
          enemies: [
            "en-manhandla"
          ]
        },
        {
          id: "q2-ch08-06",
          flag: "battle",
          flags: [
            "battle",
            "item"
          ],
          title: "ボス:グリオーク(3頭)",
          detail: "首につながった頭を斬り続ける。飛んでくる頭とビームを避けながら戦う。",
          section: "q2-ch08-sec-1",
          blocks: [
            {
              type: "text",
              html: "首につながった頭を斬り続ける。飛んでくる頭とビームを避けながら戦う。"
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "s:enemies"
          ],
          items: [
            {
              id: "q2-heart-l5",
              qty: 1
            }
          ],
          enemies: [
            "en-gleeok"
          ]
        },
        {
          id: "q2-ch08-07",
          flag: "item",
          title: "トライフォース5を取る",
          detail: "ボスを倒したら\nハートの器を取る\nトライフォースの部屋へ進んでトライフォースを取る\nセーブ&リセットする",
          section: "q2-ch08-sec-1",
          blocks: [
            {
              type: "list",
              heading: "ボスを倒したら",
              items: [
                "ハートの器を取る",
                "トライフォースの部屋へ進んでトライフォースを取る",
                "セーブ&リセットする"
              ],
              columns: 1,
              numbered: true
            }
          ],
          flow: [
            "b:0",
            "s:items"
          ],
          items: [
            {
              id: "q2-triforce-5",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch09-01",
          flag: "story",
          flags: [
            "story",
            "item"
          ],
          title: "マジカルソードを受け取る(A10)",
          detail: "行き方\nスタート画面から東に2画面(H10)。ワープの部屋の真ん中の階段でC4へ出る\n南に1画面(D4)へ出て、C4へ戻る\n東に1(C5)、北に1(B5)、東に3画面進む(B8)。はしごがないので墓場の側から回り込む\n北に1(A8)、東に2画面進む(A10)\n山頂の岩をパワーブレスレットで動かすと階段が出る。マジカルソードをもらう\nセーブ&リセットする\nハートの器12個\nスタート3+地上4(C1・A7・D11・C16)+ボス5で、ハートの器が12個。",
          section: "q2-ch09-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "スタート画面から東に2画面(H10)。ワープの部屋の真ん中の階段でC4へ出る",
                "南に1画面(D4)へ出て、C4へ戻る",
                "東に1(C5)、北に1(B5)、東に3画面進む(B8)。はしごがないので墓場の側から回り込む",
                "北に1(A8)、東に2画面進む(A10)",
                "山頂の岩をパワーブレスレットで動かすと階段が出る。マジカルソードをもらう",
                "セーブ&リセットする"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>ハートの器12個</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "スタート3+地上4(C1・A7・D11・C16)+ボス5で、ハートの器が12個。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1"
          ],
          location: "A10",
          items: [
            {
              id: "q2-magic-sword",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch10-01",
          flag: "dungeon",
          title: "LEVEL-6の入口(D1)",
          detail: "行き方\nスタート画面から東に2画面(H10)。岩を押してワープの部屋に入り、右の階段でE10へ出る\n西に1画面(D10)の妖精の泉で回復する\nE10のワープの部屋の右の階段でC4へ出る\n南に1画面(D4)、西に3画面進む(D1 墓場の西の列)\n笛を吹くと墓の1つが開いて入口になる\n矢が必須\nボスのゴーマは矢でしか倒せない。弓・矢・ルピーを持って入る。",
          section: "q2-ch10-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "スタート画面から東に2画面(H10)。岩を押してワープの部屋に入り、右の階段でE10へ出る",
                "西に1画面(D10)の妖精の泉で回復する",
                "E10のワープの部屋の右の階段でC4へ出る",
                "南に1画面(D4)、西に3画面進む(D1 墓場の西の列)",
                "笛を吹くと墓の1つが開いて入口になる"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>矢が必須</b>",
                  icon: {
                    kind: "badge",
                    label: "重要",
                    color: "#b45309",
                    bg: "#fff4e5"
                  }
                },
                {
                  type: "text",
                  html: "ボスのゴーマは矢でしか倒せない。弓・矢・ルピーを持って入る。"
                }
              ],
              bg: "#fff4e5",
              border: "#b45309",
              pad: 12
            }
          ],
          location: "D1"
        },
        {
          id: "q2-ch10-02",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "はしごを取る(秘宝)",
          detail: "入口から\n北に2部屋\n西に3部屋。ブロックを押して地下室ではしごを取る\nはしごで安全に\n水の上にはしごを置いて待つと、敵の攻撃を一方的にかわせる部屋がある。ウィズローブには効かない。",
          section: "q2-ch10-sec-1",
          blocks: [
            {
              type: "list",
              heading: "入口から",
              items: [
                "北に2部屋",
                "西に3部屋。ブロックを押して地下室ではしごを取る"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>はしごで安全に</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "水の上にはしごを置いて待つと、敵の攻撃を一方的にかわせる部屋がある。ウィズローブには効かない。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1"
          ],
          items: [
            {
              id: "q2-ladder",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch10-03",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "地図を取る(寄り道)",
          detail: "このルートでは寄らない\n動画のルートでは寄らずに進む。必要になったときの寄り道として残している。\n手順\n1 右へ2部屋戻る\n2 南へ進んでカギを取る\n3 北へ戻り、右へ\n4 北の壁をバクダンで爆破して進む\n5 左の部屋で地図を取る",
          section: "q2-ch10-sec-1",
          blocks: [
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>このルートでは寄らない</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "動画のルートでは寄らずに進む。必要になったときの寄り道として残している。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            },
            {
              type: "list",
              heading: "手順",
              items: [
                "1 右へ2部屋戻る",
                "2 南へ進んでカギを取る",
                "3 北へ戻り、右へ",
                "4 北の壁をバクダンで爆破して進む",
                "5 左の部屋で地図を取る"
              ],
              columns: 1
            }
          ],
          flow: [
            "b:0",
            "b:1",
            "s:items"
          ],
          items: [
            {
              id: "q2-map-6",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch10-04",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "コンパスを取る(寄り道)",
          detail: "このルートでは寄らない\n動画のルートでは寄らずに進む。必要になったときの寄り道として残している。\n手順\n1 北の偽の壁を抜ける\n2 右の壁をバクダンで爆破した先でコンパスを取る",
          section: "q2-ch10-sec-1",
          blocks: [
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>このルートでは寄らない</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "動画のルートでは寄らずに進む。必要になったときの寄り道として残している。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            },
            {
              type: "list",
              heading: "手順",
              items: [
                "1 北の偽の壁を抜ける",
                "2 右の壁をバクダンで爆破した先でコンパスを取る"
              ],
              columns: 1
            }
          ],
          flow: [
            "b:0",
            "b:1",
            "s:items"
          ],
          items: [
            {
              id: "q2-compass-6",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch10-05",
          flag: "dungeon",
          flags: [
            "dungeon",
            "battle"
          ],
          title: "ボス部屋へ",
          detail: "はしごの部屋から\n東に3部屋戻る\n北に3部屋。ブロックを押して地下通路を通る\n南に1部屋でカギを取って北へ戻る\n東に1部屋。グリオークを倒す\n東に1部屋。ブロックを押して地下通路を通る\n地下通路を出た部屋の敵は倒さずに通る\n北に1部屋進むとボス部屋",
          section: "q2-ch10-sec-1",
          blocks: [
            {
              type: "list",
              heading: "はしごの部屋から",
              items: [
                "東に3部屋戻る",
                "北に3部屋。ブロックを押して地下通路を通る",
                "南に1部屋でカギを取って北へ戻る",
                "東に1部屋。グリオークを倒す",
                "東に1部屋。ブロックを押して地下通路を通る",
                "地下通路を出た部屋の敵は倒さずに通る",
                "北に1部屋進むとボス部屋"
              ],
              columns: 1,
              numbered: true
            }
          ],
          flow: [
            "b:0",
            "s:enemies"
          ],
          enemies: [
            "en-gleeok"
          ]
        },
        {
          id: "q2-ch10-06",
          flag: "battle",
          flags: [
            "battle",
            "item"
          ],
          title: "ボス:ゴーマ(ブルー)",
          detail: "目が開いたときに矢を3発当てる。入る前に弓を構えておくと早い。",
          section: "q2-ch10-sec-1",
          blocks: [
            {
              type: "text",
              html: "目が開いたときに矢を3発当てる。入る前に弓を構えておくと早い。"
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "s:enemies"
          ],
          items: [
            {
              id: "q2-heart-l6",
              qty: 1
            }
          ],
          enemies: [
            "en-gohma-blue"
          ]
        },
        {
          id: "q2-ch10-07",
          flag: "item",
          title: "トライフォース6を取る",
          detail: "ボスを倒したら\nハートの器を取る\n北に1部屋でトライフォースを取る\nセーブ&リセットする",
          section: "q2-ch10-sec-1",
          blocks: [
            {
              type: "list",
              heading: "ボスを倒したら",
              items: [
                "ハートの器を取る",
                "北に1部屋でトライフォースを取る",
                "セーブ&リセットする"
              ],
              columns: 1,
              numbered: true
            }
          ],
          flow: [
            "b:0",
            "s:items"
          ],
          items: [
            {
              id: "q2-triforce-6",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch11-01",
          flag: "heart",
          flags: [
            "heart",
            "item"
          ],
          title: "ハートの器(東の海岸 F16)",
          detail: "行き方\nスタート画面から東に8画面(H16)、北に2画面進む(F16 東の海岸)\nはしごで水を渡って足場へ行き、ハートの器を拾う\nハートの器14個\n地上のハートの器はこれで5個。ハートの器が14個になる。",
          section: "q2-ch11-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "スタート画面から東に8画面(H16)、北に2画面進む(F16 東の海岸)",
                "はしごで水を渡って足場へ行き、ハートの器を拾う"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>ハートの器14個</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "地上のハートの器はこれで5個。ハートの器が14個になる。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1"
          ],
          location: "F16",
          items: [
            {
              id: "q2-heart-f16",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch11-g13",
          flag: "dungeon",
          flags: [
            "dungeon",
            "caution"
          ],
          title: "LEVEL-7の入口を先に開ける(G13)",
          detail: "行き方\nF16から南に1(G16)、西に1画面進む(G15)\nG15の洞窟でへそくりを少しもらう\n西に2画面進む(G13)\n狭い通路に入り、左(西)に向かって青いロウソクの炎を出すと入口が開く\nセーブ&リセットする\n燃やす向き\n下や右から炎を出しても、炎が2マス横に動いてしまい開かない。狭い通路から左に出す。",
          section: "q2-ch11-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "F16から南に1(G16)、西に1画面進む(G15)",
                "G15の洞窟でへそくりを少しもらう",
                "西に2画面進む(G13)",
                "狭い通路に入り、左(西)に向かって青いロウソクの炎を出すと入口が開く",
                "セーブ&リセットする"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>燃やす向き</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "下や右から炎を出しても、炎が2マス横に動いてしまい開かない。狭い通路から左に出す。"
                }
              ],
              bg: "#fff0f1",
              border: "#b72d38",
              pad: 12
            }
          ],
          location: "G13"
        },
        {
          id: "q2-ch12-01",
          flag: "dungeon",
          title: "LEVEL-7の入口(G13)",
          detail: "行き方\nスタート画面から東に2画面(H10)。岩を押してワープの部屋に入り、右の階段でE10へ出る\n西に1画面(D10)の妖精の泉で回復する\nE10のワープの部屋の左の階段でH10へ戻る\n東に2(H12)、北に1(G12)、東に1画面進む(G13)\n先に開けておいた入口に入る\n50ルピーとはしご\n関所の老人に払う50ルピーと、薬代を持って入る。",
          section: "q2-ch12-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "スタート画面から東に2画面(H10)。岩を押してワープの部屋に入り、右の階段でE10へ出る",
                "西に1画面(D10)の妖精の泉で回復する",
                "E10のワープの部屋の左の階段でH10へ戻る",
                "東に2(H12)、北に1(G12)、東に1画面進む(G13)",
                "先に開けておいた入口に入る"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>50ルピーとはしご</b>",
                  icon: {
                    kind: "badge",
                    label: "重要",
                    color: "#b45309",
                    bg: "#fff4e5"
                  }
                },
                {
                  type: "text",
                  html: "関所の老人に払う50ルピーと、薬代を持って入る。"
                }
              ],
              bg: "#fff4e5",
              border: "#b45309",
              pad: 12
            }
          ],
          location: "G13"
        },
        {
          id: "q2-ch12-02",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "コンパスを取る(寄り道)",
          detail: "このルートでは寄らない\n動画のルートでは寄らずに進む。必要になったときの寄り道として残している。\n手順\n1 入口から左の部屋でコンパスを取る",
          section: "q2-ch12-sec-1",
          blocks: [
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>このルートでは寄らない</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "動画のルートでは寄らずに進む。必要になったときの寄り道として残している。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            },
            {
              type: "list",
              heading: "手順",
              items: [
                "1 入口から左の部屋でコンパスを取る"
              ],
              columns: 1
            }
          ],
          flow: [
            "b:0",
            "b:1",
            "s:items"
          ],
          items: [
            {
              id: "q2-compass-7",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch12-03",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "赤いロウソクを取る(秘宝)",
          detail: "入口から\n東に3部屋。敵を全部倒し、ブロックを押して地下通路を通る\n南に1部屋。敵を全部倒してカギを取る\nブロックを押して地下室で赤いロウソクを取る\n全部倒す部屋が多い\n敵を全部倒さないと開かない部屋が多い。はしごの上に立つと安全に戦える。",
          section: "q2-ch12-sec-1",
          blocks: [
            {
              type: "list",
              heading: "入口から",
              items: [
                "東に3部屋。敵を全部倒し、ブロックを押して地下通路を通る",
                "南に1部屋。敵を全部倒してカギを取る",
                "ブロックを押して地下室で赤いロウソクを取る"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>全部倒す部屋が多い</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "敵を全部倒さないと開かない部屋が多い。はしごの上に立つと安全に戦える。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1"
          ],
          items: [
            {
              id: "q2-red-candle",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch12-04",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "地図を取る",
          detail: "赤いロウソクの部屋から\n北に1部屋戻り、地下通路を通る\n東に2部屋\n北に1部屋。地図を取る",
          section: "q2-ch12-sec-1",
          blocks: [
            {
              type: "list",
              heading: "赤いロウソクの部屋から",
              items: [
                "北に1部屋戻り、地下通路を通る",
                "東に2部屋",
                "北に1部屋。地図を取る"
              ],
              columns: 1,
              numbered: true
            }
          ],
          flow: [
            "b:0",
            "s:items"
          ],
          items: [
            {
              id: "q2-map-7",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch12-05",
          flag: "dungeon",
          flags: [
            "dungeon",
            "battle"
          ],
          title: "関所の老人に50ルピー払う",
          detail: "地図の部屋から\n北に3部屋。ゴーマを倒す\n北に1部屋。ブロックを押して地下通路を通る\n北に1部屋、東に1部屋。老人に50ルピー払う\nハートの器を渡さない\n必ずルピーで払う。",
          section: "q2-ch12-sec-1",
          blocks: [
            {
              type: "list",
              heading: "地図の部屋から",
              items: [
                "北に3部屋。ゴーマを倒す",
                "北に1部屋。ブロックを押して地下通路を通る",
                "北に1部屋、東に1部屋。老人に50ルピー払う"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>ハートの器を渡さない</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "必ずルピーで払う。"
                }
              ],
              bg: "#fff0f1",
              border: "#b72d38",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:enemies",
            "b:1"
          ],
          enemies: [
            "en-gohma-blue"
          ]
        },
        {
          id: "q2-ch12-06",
          flag: "dungeon",
          title: "ボス部屋へ",
          detail: "関所の老人の部屋から\n南に1部屋。敵を全部倒し、ブロックを押して地下通路を通る\n西に2部屋。ダークナットを全部倒す\n西に1部屋進むとボス部屋\n地下通路を間違えない\n間違った地下通路に入ると入口の近くへ戻される。",
          section: "q2-ch12-sec-1",
          blocks: [
            {
              type: "list",
              heading: "関所の老人の部屋から",
              items: [
                "南に1部屋。敵を全部倒し、ブロックを押して地下通路を通る",
                "西に2部屋。ダークナットを全部倒す",
                "西に1部屋進むとボス部屋"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>地下通路を間違えない</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "間違った地下通路に入ると入口の近くへ戻される。"
                }
              ],
              bg: "#fff0f1",
              border: "#b72d38",
              pad: 12
            }
          ]
        },
        {
          id: "q2-ch12-07",
          flag: "battle",
          flags: [
            "battle",
            "item"
          ],
          title: "ボス:グリオーク(4頭)",
          detail: "頭が多いので、飛ぶ頭を避けながら首につながった頭を斬る。",
          section: "q2-ch12-sec-1",
          blocks: [
            {
              type: "text",
              html: "頭が多いので、飛ぶ頭を避けながら首につながった頭を斬る。"
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "s:enemies"
          ],
          items: [
            {
              id: "q2-heart-l7",
              qty: 1
            }
          ],
          enemies: [
            "en-gleeok"
          ]
        },
        {
          id: "q2-ch12-08",
          flag: "item",
          title: "トライフォース7を取る",
          detail: "ボスを倒したら\nハートの器を取る\nトライフォースの部屋へ進んでトライフォースを取る\nセーブ&リセットする",
          section: "q2-ch12-sec-1",
          blocks: [
            {
              type: "list",
              heading: "ボスを倒したら",
              items: [
                "ハートの器を取る",
                "トライフォースの部屋へ進んでトライフォースを取る",
                "セーブ&リセットする"
              ],
              columns: 1,
              numbered: true
            }
          ],
          flow: [
            "b:0",
            "s:items"
          ],
          items: [
            {
              id: "q2-triforce-7",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch00-19",
          flag: "shop",
          flags: [
            "shop",
            "caution",
            "item"
          ],
          title: "エサを買う(A16 60ルピー)",
          detail: "行き方\nスタート画面から東に2画面(H10)。岩を押してワープの部屋に入り、右の階段でE10へ出る\n西に1画面(D10)の妖精の泉で回復する\nE10のワープの部屋の真ん中の階段でB14へ出る\n東に2画面進む(B16)\n北の壁をすり抜けてA16のショップに入る(ブルーリングを買った店)\nエサを60ルピーで買う\n160ルピー以上\nエサ60+ボム所持数アップ100。薬が要るなら薬代も貯めておく。バクダンは最大まで持っておく。",
          section: "q2-ch13-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "スタート画面から東に2画面(H10)。岩を押してワープの部屋に入り、右の階段でE10へ出る",
                "西に1画面(D10)の妖精の泉で回復する",
                "E10のワープの部屋の真ん中の階段でB14へ出る",
                "東に2画面進む(B16)",
                "北の壁をすり抜けてA16のショップに入る(ブルーリングを買った店)",
                "エサを60ルピーで買う"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>160ルピー以上</b>",
                  icon: {
                    kind: "badge",
                    label: "重要",
                    color: "#b45309",
                    bg: "#fff4e5"
                  }
                },
                {
                  type: "text",
                  html: "エサ60+ボム所持数アップ100。薬が要るなら薬代も貯めておく。バクダンは最大まで持っておく。"
                }
              ],
              bg: "#fff4e5",
              border: "#b45309",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1"
          ],
          location: "A16",
          items: [
            {
              id: "q2-bait",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch13-01",
          flag: "dungeon",
          flags: [
            "dungeon",
            "caution"
          ],
          title: "LEVEL-8の入口(B10)",
          detail: "行き方\nA16から南に1画面(B16)、西に2画面進む(B14)\n西に4画面進む(B10)\n北の岩壁の左から5マス目をバクダンで爆破すると入口が出る\n持ち物の確認\nエサ・100ルピー(ボム所持数アップ)・バクダン最大を持って入る。\nこのダンジョンは2周する\nループが多く、同じ部屋を2回通る。敵を全部倒す部屋は2周目にも倒すことになる。",
          section: "q2-ch13-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "A16から南に1画面(B16)、西に2画面進む(B14)",
                "西に4画面進む(B10)",
                "北の岩壁の左から5マス目をバクダンで爆破すると入口が出る"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>持ち物の確認</b>",
                  icon: {
                    kind: "badge",
                    label: "重要",
                    color: "#b45309",
                    bg: "#fff4e5"
                  }
                },
                {
                  type: "text",
                  html: "エサ・100ルピー(ボム所持数アップ)・バクダン最大を持って入る。"
                }
              ],
              bg: "#fff4e5",
              border: "#b45309",
              pad: 12
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>このダンジョンは2周する</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "ループが多く、同じ部屋を2回通る。敵を全部倒す部屋は2周目にも倒すことになる。"
                }
              ],
              bg: "#fff0f1",
              border: "#b72d38",
              pad: 12
            }
          ],
          location: "B10"
        },
        {
          id: "q2-ch13-03",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "エサを使ってコンパス",
          detail: "入口から\n北に3部屋\nグランブルにエサを渡して通してもらう\n北に1部屋進んでコンパスを取る",
          section: "q2-ch13-sec-1",
          blocks: [
            {
              type: "list",
              heading: "入口から",
              items: [
                "北に3部屋",
                "グランブルにエサを渡して通してもらう",
                "北に1部屋進んでコンパスを取る"
              ],
              columns: 1,
              numbered: true
            }
          ],
          flow: [
            "b:0",
            "s:items"
          ],
          items: [
            {
              id: "q2-compass-8",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch13-04",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item",
            "battle"
          ],
          title: "マジカルキーを取る(秘宝)",
          detail: "グランブルの部屋から\n北の行き止まりまで進む\n西に1部屋ずつ進む。敵を全部倒す部屋は戦う\n西に4部屋目はドドンゴ。壁ぎわで止めて斬るか、バクダンを食べさせる\n西に1部屋。カギを取り、地下通路を通る\n西に1部屋。ブロックを押して地下室でマジカルキーを取る\nバクダンを節約\nドドンゴで使いすぎると2周目で足りなくなる。",
          section: "q2-ch13-sec-1",
          blocks: [
            {
              type: "list",
              heading: "グランブルの部屋から",
              items: [
                "北の行き止まりまで進む",
                "西に1部屋ずつ進む。敵を全部倒す部屋は戦う",
                "西に4部屋目はドドンゴ。壁ぎわで止めて斬るか、バクダンを食べさせる",
                "西に1部屋。カギを取り、地下通路を通る",
                "西に1部屋。ブロックを押して地下室でマジカルキーを取る"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>バクダンを節約</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "ドドンゴで使いすぎると2周目で足りなくなる。"
                }
              ],
              bg: "#fff0f1",
              border: "#b72d38",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "s:enemies",
            "b:1"
          ],
          items: [
            {
              id: "q2-magic-key",
              qty: 1
            }
          ],
          enemies: [
            "en-dodongo"
          ]
        },
        {
          id: "q2-ch13-02",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "魔法の杖と地図",
          detail: "マジカルキーの部屋から\n東に1部屋、南に1部屋。フロアマスターに注意\n西に1部屋。敵を全部倒して地下通路を通る\n南に3部屋。ブロックを押して地下室で魔法の杖を取る\n北に1部屋戻り、東に1部屋\n南に1部屋。敵を倒して地図を取る\n赤いバブルとフロアマスター\nフロアマスターは壁から1列しか動かない。壁から2列目で待つと捕まらない。",
          section: "q2-ch13-sec-1",
          blocks: [
            {
              type: "list",
              heading: "マジカルキーの部屋から",
              items: [
                "東に1部屋、南に1部屋。フロアマスターに注意",
                "西に1部屋。敵を全部倒して地下通路を通る",
                "南に3部屋。ブロックを押して地下室で魔法の杖を取る",
                "北に1部屋戻り、東に1部屋",
                "南に1部屋。敵を倒して地図を取る"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>赤いバブルとフロアマスター</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "フロアマスターは壁から1列しか動かない。壁から2列目で待つと捕まらない。"
                }
              ],
              bg: "#fff0f1",
              border: "#b72d38",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1"
          ],
          items: [
            {
              id: "q2-rod",
              qty: 1
            },
            {
              id: "q2-map-8",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch13-05",
          flag: "shop",
          flags: [
            "shop",
            "item",
            "battle"
          ],
          title: "ボム所持数アップ2(100ルピー)",
          detail: "地図の部屋から\n北に1部屋。地下通路を通ると入口の近くへ戻る(2周目)\n1周目と同じ道で北へ、西へ進み、地下通路を通る\n南に1部屋、西に1部屋。今度は地下通路に入らない\n南に1部屋、東に2部屋。地下通路を通る\n南に2部屋、西に2部屋。老人に100ルピー払ってボム所持数アップ\n魔法の杖\n剣が使えないときも魔法の杖で敵を倒せる。",
          section: "q2-ch13-sec-1",
          blocks: [
            {
              type: "list",
              heading: "地図の部屋から",
              items: [
                "北に1部屋。地下通路を通ると入口の近くへ戻る(2周目)",
                "1周目と同じ道で北へ、西へ進み、地下通路を通る",
                "南に1部屋、西に1部屋。今度は地下通路に入らない",
                "南に1部屋、東に2部屋。地下通路を通る",
                "南に2部屋、西に2部屋。老人に100ルピー払ってボム所持数アップ"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>魔法の杖</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "剣が使えないときも魔法の杖で敵を倒せる。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1"
          ],
          items: [
            {
              id: "q2-bomb-up-2",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch13-06",
          flag: "battle",
          flags: [
            "battle",
            "item"
          ],
          title: "ボス:ドドンゴ×3",
          detail: "ボム所持数アップの部屋から\n東に2部屋戻る\n北に3部屋進むとボス部屋\nドドンゴ3体にバクダンを食べさせて倒す",
          section: "q2-ch13-sec-1",
          blocks: [
            {
              type: "list",
              heading: "ボム所持数アップの部屋から",
              items: [
                "東に2部屋戻る",
                "北に3部屋進むとボス部屋",
                "ドドンゴ3体にバクダンを食べさせて倒す"
              ],
              columns: 1,
              numbered: true
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "s:enemies"
          ],
          items: [
            {
              id: "q2-heart-l8",
              qty: 1
            }
          ],
          enemies: [
            "en-dodongo"
          ]
        },
        {
          id: "q2-ch13-07",
          flag: "item",
          title: "トライフォース8を取る",
          detail: "ボスを倒したら\nハートの器を取る\n北に1部屋でトライフォースを取る。これで8つそろう\nハートの器16個\nスタート3+地上5+ボス8で、ハートの器が最大の16個になる。",
          section: "q2-ch13-sec-1",
          blocks: [
            {
              type: "list",
              heading: "ボスを倒したら",
              items: [
                "ハートの器を取る",
                "北に1部屋でトライフォースを取る。これで8つそろう"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>ハートの器16個</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "スタート3+地上5+ボス8で、ハートの器が最大の16個になる。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1"
          ],
          items: [
            {
              id: "q2-triforce-8",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch14-01",
          flag: "dungeon",
          flags: [
            "dungeon",
            "battle"
          ],
          title: "LEVEL-9の入口(A1)",
          detail: "行き方\nスタート画面から東に2画面(H10)。岩を押してワープの部屋に入り、右の階段でE10へ出る\n西に1画面(D10)の妖精の泉で回復する\nE10のワープの部屋の右の階段でC4へ出る\n南に1画面(D4)へ出て、C4へ戻る\n東に1(C5)、北に1(B5)、西に1(B4)、北に1画面進む(A4)\n西に1画面(A3)。薬屋がある\n西に2画面進む(A1 北西の角)\n北の岩壁の真ん中をバクダンで爆破して入る\n赤い薬\nLEVEL-9の中で薬を使い切ったら、A3の薬屋で買い直す。\nメガネ岩ではない\n裏の最終ダンジョンは北西の角。トライフォースが8つあるので、入口の老人は通してくれる。",
          section: "q2-ch14-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "スタート画面から東に2画面(H10)。岩を押してワープの部屋に入り、右の階段でE10へ出る",
                "西に1画面(D10)の妖精の泉で回復する",
                "E10のワープの部屋の右の階段でC4へ出る",
                "南に1画面(D4)へ出て、C4へ戻る",
                "東に1(C5)、北に1(B5)、西に1(B4)、北に1画面進む(A4)",
                "西に1画面(A3)。薬屋がある",
                "西に2画面進む(A1 北西の角)",
                "北の岩壁の真ん中をバクダンで爆破して入る"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>赤い薬</b>",
                  icon: {
                    kind: "badge",
                    label: "重要",
                    color: "#b45309",
                    bg: "#fff4e5"
                  }
                },
                {
                  type: "text",
                  html: "LEVEL-9の中で薬を使い切ったら、A3の薬屋で買い直す。"
                }
              ],
              bg: "#fff4e5",
              border: "#b45309",
              pad: 12
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>メガネ岩ではない</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "裏の最終ダンジョンは北西の角。トライフォースが8つあるので、入口の老人は通してくれる。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:enemies",
            "b:1",
            "b:2"
          ],
          location: "A1",
          enemies: [
            "en-bubble",
            "en-wizzrobe"
          ]
        },
        {
          id: "q2-ch14-02",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item",
            "battle"
          ],
          title: "地図を取る",
          detail: "入口から\n北に2部屋\n東に2部屋\n北に1部屋。パトラを倒して地図を取る\n赤いバブル\n赤いバブルは先に消しておく。青いバブルは1体残して通る。",
          section: "q2-ch14-sec-1",
          blocks: [
            {
              type: "list",
              heading: "入口から",
              items: [
                "北に2部屋",
                "東に2部屋",
                "北に1部屋。パトラを倒して地図を取る"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>赤いバブル</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "赤いバブルは先に消しておく。青いバブルは1体残して通る。"
                }
              ],
              bg: "#fff0f1",
              border: "#b72d38",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "s:enemies",
            "b:1"
          ],
          items: [
            {
              id: "q2-map-9",
              qty: 1
            }
          ],
          enemies: [
            "en-patra"
          ]
        },
        {
          id: "q2-ch14-03",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "シルバーの矢を取る(秘宝1)",
          detail: "地図の部屋から\n西に1部屋。ウィズローブと同じ列に入らないように倒す\n地下室でシルバーの矢を取る",
          section: "q2-ch14-sec-1",
          blocks: [
            {
              type: "list",
              heading: "地図の部屋から",
              items: [
                "西に1部屋。ウィズローブと同じ列に入らないように倒す",
                "地下室でシルバーの矢を取る"
              ],
              columns: 1,
              numbered: true
            }
          ],
          flow: [
            "b:0",
            "s:items"
          ],
          items: [
            {
              id: "q2-silver-arrow",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch14-04",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "コンパスを取る(寄り道)",
          detail: "このルートでは寄らない\n動画のルートでは寄らずに進む。必要になったときの寄り道として残している。\n手順\n1 北の一方通行の偽の壁を抜ける\n2 ブロックを押して地下通路を通る\n3 北の壁を爆破して進む\n4 左へ2部屋\n5 北のカギ扉を2つ抜ける\n6 ブロックを北へ押し、左の壁を爆破して進む\n7 右へ戻ってブロックを右へ押し、北へ\n8 右へ進み、南の壁を爆破する\n9 敵を倒してコンパスを取る",
          section: "q2-ch14-sec-1",
          blocks: [
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>このルートでは寄らない</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "動画のルートでは寄らずに進む。必要になったときの寄り道として残している。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            },
            {
              type: "list",
              heading: "手順",
              items: [
                "1 北の一方通行の偽の壁を抜ける",
                "2 ブロックを押して地下通路を通る",
                "3 北の壁を爆破して進む",
                "4 左へ2部屋",
                "5 北のカギ扉を2つ抜ける",
                "6 ブロックを北へ押し、左の壁を爆破して進む",
                "7 右へ戻ってブロックを右へ押し、北へ",
                "8 右へ進み、南の壁を爆破する",
                "9 敵を倒してコンパスを取る"
              ],
              columns: 1
            }
          ],
          flow: [
            "b:0",
            "b:1",
            "s:items"
          ],
          items: [
            {
              id: "q2-compass-9",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch14-05",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "レッドリングを取る(秘宝2)",
          detail: "シルバーの矢の部屋から\n東に1部屋、南に1部屋、西に2部屋戻る\n南に1部屋、西に3部屋。行き止まりまで進む\n北に2部屋\n壁をバクダンで爆破して北に1部屋\n東に1部屋、北に1部屋(壁を爆破)、東に1部屋、北に1部屋\n西に2部屋。ライクライクに注意\n北に1部屋。パトラはいったん通り過ぎる\n西に1部屋。モルドアームを倒してレッドリングを取る\n一方通行が多い\n通れる場所は多く見えるが、ガノンへの道はほぼ1つ。",
          section: "q2-ch14-sec-1",
          blocks: [
            {
              type: "list",
              heading: "シルバーの矢の部屋から",
              items: [
                "東に1部屋、南に1部屋、西に2部屋戻る",
                "南に1部屋、西に3部屋。行き止まりまで進む",
                "北に2部屋",
                "壁をバクダンで爆破して北に1部屋",
                "東に1部屋、北に1部屋(壁を爆破)、東に1部屋、北に1部屋",
                "西に2部屋。ライクライクに注意",
                "北に1部屋。パトラはいったん通り過ぎる",
                "西に1部屋。モルドアームを倒してレッドリングを取る"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>一方通行が多い</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "通れる場所は多く見えるが、ガノンへの道はほぼ1つ。"
                }
              ],
              bg: "#fff0f1",
              border: "#b72d38",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:items",
            "b:1"
          ],
          items: [
            {
              id: "q2-red-ring",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch14-06",
          flag: "dungeon",
          flags: [
            "dungeon",
            "battle"
          ],
          title: "ガノンの部屋へ",
          detail: "レッドリングの部屋から\n東に1部屋戻り、パトラを倒す\n地下通路を通る\n東へ進み、パトラを倒す。体力を満タンにしておく\nガノンの部屋に横から入る",
          section: "q2-ch14-sec-1",
          blocks: [
            {
              type: "list",
              heading: "レッドリングの部屋から",
              items: [
                "東に1部屋戻り、パトラを倒す",
                "地下通路を通る",
                "東へ進み、パトラを倒す。体力を満タンにしておく",
                "ガノンの部屋に横から入る"
              ],
              columns: 1,
              numbered: true
            }
          ],
          flow: [
            "b:0",
            "s:enemies"
          ],
          enemies: [
            "en-patra"
          ]
        },
        {
          id: "q2-ch14-07",
          flag: "battle",
          title: "ボス:ガノン",
          detail: "表と同じ。剣で姿を出し、色が変わったらシルバーの矢を撃つ。",
          section: "q2-ch14-sec-1",
          blocks: [
            {
              type: "text",
              html: "表と同じ。剣で姿を出し、色が変わったらシルバーの矢を撃つ。"
            }
          ],
          flow: [
            "b:0",
            "s:enemies"
          ],
          enemies: [
            "en-ganon"
          ],
          enemyNote: "1ルピー以上残しておく。"
        },
        {
          id: "q2-ch14-08",
          flag: "story",
          title: "ゼルダを救出して裏ゼルダクリア",
          detail: "トライフォース(力)を取り、北の部屋の炎を剣で消してゼルダのもとへ。表・裏の100%回収が完了。",
          section: "q2-ch14-sec-1",
          blocks: [
            {
              type: "text",
              html: "トライフォース(力)を取り、北の部屋の炎を剣で消してゼルダのもとへ。表・裏の100%回収が完了。"
            }
          ]
        }
      ]
    }
  ]
};

globalThis.ROUTE = ROUTE;
