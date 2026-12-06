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
          id: "q2-ch00-01",
          flag: "story",
          flags: [
            "story",
            "caution"
          ],
          title: "裏ゼルダの心得",
          detail: "ダンジョンの場所・中身、隠し部屋の多くが表と変わります。\nすり抜けられる壁(偽の壁)\n裏では、壁に向かって歩くと通り抜けられる壁が多い。バクダンでは開かない。一方通行のものもある。\n赤バブル・青バブル\n赤バブルに触れると剣が使えなくなり、時間では戻らない。青バブルに触れて元に戻す。\n50ルピーの関所\nLEVEL-4とLEVEL-7には「50ルピーかハートの器か」を迫る老人がいる。必ず50ルピーを払う。LEVEL-4はボム所持数アップと合わせて150ルピー必要。\n裏の装備の順番\n笛LEVEL-2、いかだと魔法の書LEVEL-4、弓LEVEL-5、はしごLEVEL-6、魔法の杖とマジカルキーLEVEL-8。",
          section: "q2-ch00-sec-1",
          blocks: [
            {
              type: "text",
              html: "ダンジョンの場所・中身、隠し部屋の多くが表と変わります。"
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>すり抜けられる壁(偽の壁)</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "裏では、壁に向かって歩くと通り抜けられる壁が多い。バクダンでは開かない。一方通行のものもある。"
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
                  html: "<b>赤バブル・青バブル</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "赤バブルに触れると剣が使えなくなり、時間では戻らない。青バブルに触れて元に戻す。"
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
                  html: "<b>50ルピーの関所</b>",
                  icon: {
                    kind: "badge",
                    label: "重要",
                    color: "#b45309",
                    bg: "#fff4e5"
                  }
                },
                {
                  type: "text",
                  html: "LEVEL-4とLEVEL-7には「50ルピーかハートの器か」を迫る老人がいる。必ず50ルピーを払う。LEVEL-4はボム所持数アップと合わせて150ルピー必要。"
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
                  html: "<b>裏の装備の順番</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "笛LEVEL-2、いかだと魔法の書LEVEL-4、弓LEVEL-5、はしごLEVEL-6、魔法の杖とマジカルキーLEVEL-8。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
        },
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
          detail: "行き方\n1 スタート画面から東に1画面、北に4画面進む(D9)\n2 西に1画面進み、橋を渡って湖の島(D8)のLEVEL-1に入る\nLEVEL-1の中\n1 入口から東の部屋に入る\n2 赤いゴーリアを倒す。バクダンをよく落とすので、4個ほど集める\n3 部屋のブーメランを取る\n4 セーブしていったんやめ、スタートからやり直す(以下「セーブ&リセット」)\n先に寄る理由\n木の剣では、ライネルなど地上の強い敵を1撃で倒せない。ブーメランで動きを止めればすり抜けられる。バクダンは買うと高いので、ここで敵から集めておく。",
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
                "赤いゴーリアを倒す。バクダンをよく落とすので、4個ほど集める",
                "部屋のブーメランを取る",
                "セーブしていったんやめ、スタートからやり直す(以下「セーブ&リセット」)"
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
            "s:enemies",
            "b:2"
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
          detail: "行き方\n1 スタート画面から北に1画面進む(G8)\n2 西へ5画面進む(G3)。その西が迷いの森(G2)\n3 迷いの森は北、西、南、西の順に進むと、西のG1に抜けられる\nブーメランで止めて抜ける\nこの先はライネルが多い。近づかれたらブーメランで止め、戦わずにすり抜ける。",
          section: "q2-ch00-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "スタート画面から北に1画面進む(G8)",
                "西へ5画面進む(G3)。その西が迷いの森(G2)",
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
            "item",
            "battle"
          ],
          title: "ハートの器(北西の墓場 C1)",
          detail: "行き方\n1 G1から北に4画面進む(C1 北西の墓場)\n2 中段の左から2番目の墓石を押すと階段が出る\n3 洞窟でハートの器を取る\nライネルの剣\nライネルの体当たりは1ダメージだが、飛ばしてくる剣は2ダメージ。ライネルと縦横の一直線に並ばないように動く。\n今取れるハートの器はここだけ\nハート4個でLEVEL-1に挑むことになる。ハートが5個に届かないので、ホワイトソードはLEVEL-1のあとで取る。",
          section: "q2-ch00-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "G1から北に4画面進む(C1 北西の墓場)",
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
            "s:enemies",
            "b:1",
            "b:2"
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
          detail: "行き方\n1 C1から東に1、南に1、東に1、北に1画面進む(C3)\n2 表のLEVEL-6の入口だった場所が、秘密のルピー部屋になっている\n3 入って30ルピーを受け取る\nあとでまた使う\nこの洞窟は、墓場のギーニを復活させるときにも出入りする。",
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
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>あとでまた使う</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "この洞窟は、墓場のギーニを復活させるときにも出入りする。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          location: "C3"
        },
        {
          id: "q2-ch00-05",
          flag: "story",
          flags: [
            "story",
            "item",
            "battle"
          ],
          title: "パワーブレスレットを取る(C5)",
          detail: "行き方\n1 C3から南に1、東に1、北に1画面進む(C4)\n2 C4のライネルは相手にせず、東のC5へ進む\n3 アモスには手を出さずに進み、右上のアモスに触れて動かす\n4 下に出た階段から入り、パワーブレスレットを取る\n裏では必須\n手紙、ワープの岩、LEVEL-4の入口、マジカルソードに必要になる。",
          section: "q2-ch00-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "C3から南に1、東に1、北に1画面進む(C4)",
                "C4のライネルは相手にせず、東のC5へ進む",
                "アモスには手を出さずに進み、右上のアモスに触れて動かす",
                "下に出た階段から入り、パワーブレスレットを取る"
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
            "s:enemies",
            "b:1"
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
          id: "q2-ch00-warp-c4",
          flag: "story",
          flags: [
            "story",
            "caution",
            "battle"
          ],
          title: "ワープの岩を開けてセーブ(C4)",
          detail: "手順\n1 C5から西に1画面戻る(C4)\n2 ライネル4体のうち3体を倒し、1体だけ残す。ブーメランを当てて止めてから2回斬る\n3 岩をパワーブレスレットで押して、ワープの階段を出す\n4 階段に入ってワープの部屋を確かめたら、セーブ&リセットする\nワープの使い方\nスタートから東に2画面のH10にも、岩の下にワープの階段がある。ワープの部屋では、真ん中の階段でC4へ、左の階段でB14へ出られる。\nライネルを1体残す理由\nこの画面は何度も通る。1体だけ残しておくと、来るたびに赤いライネル1体だけになって安全。",
          section: "q2-ch00-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "C5から西に1画面戻る(C4)",
                "ライネル4体のうち3体を倒し、1体だけ残す。ブーメランを当てて止めてから2回斬る",
                "岩をパワーブレスレットで押して、ワープの階段を出す",
                "階段に入ってワープの部屋を確かめたら、セーブ&リセットする"
              ],
              columns: 1,
              numbered: true
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>ワープの使い方</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "スタートから東に2画面のH10にも、岩の下にワープの階段がある。ワープの部屋では、真ん中の階段でC4へ、左の階段でB14へ出られる。"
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
                  html: "<b>ライネルを1体残す理由</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "この画面は何度も通る。1体だけ残しておくと、来るたびに赤いライネル1体だけになって安全。"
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
          location: "C4",
          enemies: [
            "en-lynel"
          ]
        },
        {
          id: "q2-ch00-20",
          flag: "shop",
          flags: [
            "shop",
            "caution",
            "battle"
          ],
          title: "30ルピー(B4)",
          detail: "行き方\n1 スタートから東に2画面進む(H10)\n2 岩を押してワープの部屋に入り、真ん中の階段でC4へ出る\n3 C4から東に1、北に1、西に1画面進む(B4 デスマウンテン)\n4 ライネル4体のうち3体を倒す\n5 北の岩壁の左から3マス目あたりをバクダンで爆破し、30ルピーを受け取る\nデスマウンテン\nこの時点ではとても危険な場所。赤いライネルは4回、青いライネルは6回斬らないと倒せない。画面を出入りすると青に変わるので、赤のうちに倒す。斬るときは、ブーメランを投げた方向とは別の方向から斬る。\nここまでの所持金\nC3とB4の30ルピーに敵が落とした分を足すと、60ルピーを超える。",
          section: "q2-ch00-sec-1",
          blocks: [
            {
              type: "list",
              heading: "行き方",
              items: [
                "スタートから東に2画面進む(H10)",
                "岩を押してワープの部屋に入り、真ん中の階段でC4へ出る",
                "C4から東に1、北に1、西に1画面進む(B4 デスマウンテン)",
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
          flow: [
            "b:0",
            "s:enemies",
            "b:1",
            "b:2"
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
          id: "q2-ch00-19",
          flag: "shop",
          flags: [
            "shop",
            "caution",
            "item"
          ],
          title: "エサを買う(A16 60ルピー)(寄り道)",
          detail: "このルートでは寄らない\n動画のルートでは寄らずに進む。必要になったときの寄り道として残している。\n同じショップでエサも買う。LEVEL-3とLEVEL-8のグランブルで1個ずつ使う。\nエサは2回必要\nLEVEL-3で使ったら、LEVEL-8の前にもう一度買い足す。",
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
              html: "同じショップでエサも買う。LEVEL-3とLEVEL-8のグランブルで1個ずつ使う。"
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>エサは2回必要</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "LEVEL-3で使ったら、LEVEL-8の前にもう一度買い足す。"
                }
              ],
              bg: "#fff0f1",
              border: "#b72d38",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "b:1",
            "b:2",
            "s:items"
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
          id: "q2-ch00-24",
          flag: "shop",
          flags: [
            "shop",
            "item"
          ],
          title: "矢を買う(C6 80ルピー)(寄り道)",
          detail: "このルートでは寄らない\n動画のルートでは寄らずに進む。必要になったときの寄り道として残している。\nセーブ&amp;リセットし、スタート地点へ。\nスタート地点から西に1、北に1、西に3、北に1、西に1、南に1、西に1画面進み、迷いの森(G2)を北、西、南、西の順に抜け、北に2、東に1、北に1、東に2、北に1、東に2画面進む。\n弓はLEVEL-5までないが、先に買っておく。",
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
              html: "セーブ&amp;リセットし、スタート地点へ。\nスタート地点から西に1、北に1、西に3、北に1、西に1、南に1、西に1画面進み、迷いの森(G2)を北、西、南、西の順に抜け、北に2、東に1、北に1、東に2、北に1、東に2画面進む。\n弓はLEVEL-5までないが、先に買っておく。"
            }
          ],
          flow: [
            "b:0",
            "b:1",
            "s:items"
          ],
          location: "C6",
          items: [
            {
              id: "q2-arrows",
              qty: 1
            }
          ]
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
          id: "q2-ch04-01",
          flag: "heart",
          flags: [
            "heart",
            "item"
          ],
          title: "ハートの器(北東の砂漠 D11)",
          detail: "セーブ&リセットし、スタート地点へ。\nスタート地点から北に1、東に1、北に1、東に1、北に1、東に1、北に1画面進む。\nこの画面で笛を吹くと砂の中に階段が出る。洞窟でハートの器を選ぶ。",
          section: "q2-ch04-sec-1",
          blocks: [
            {
              type: "text",
              html: "セーブ&amp;リセットし、スタート地点へ。\nスタート地点から北に1、東に1、北に1、東に1、北に1、東に1、北に1画面進む。\nこの画面で笛を吹くと砂の中に階段が出る。洞窟でハートの器を選ぶ。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0205",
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
          detail: "北に1、東に1画面進む。\n笛を吹くと砂の中に階段が出る。",
          section: "q2-ch04-sec-1",
          blocks: [
            {
              type: "text",
              html: "北に1、東に1画面進む。\n笛を吹くと砂の中に階段が出る。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0205",
          location: "C12"
        },
        {
          id: "q2-ch04-03",
          flag: "heart",
          flags: [
            "heart",
            "item"
          ],
          title: "ハートの器(メガネ岩の東 A7)",
          detail: "セーブ&リセットし、スタート地点へ。\nスタート地点から西に1、北に1、西に3、北に1、西に1、南に1、西に1画面進み、迷いの森(G2)を北、西、南、西の順に抜け、北に2、東に1、北に1、東に2、北に1、東に1、北に1、東に3、北に1、西に1画面進む。\nこの画面で笛を吹くと階段が出る。洞窟でハートの器を選ぶ。\n笛\nA7で笛を吹くと階段が出る。",
          section: "q2-ch04-sec-1",
          blocks: [
            {
              type: "text",
              html: "セーブ&amp;リセットし、スタート地点へ。\nスタート地点から西に1、北に1、西に3、北に1、西に1、南に1、西に1画面進み、迷いの森(G2)を北、西、南、西の順に抜け、北に2、東に1、北に1、東に2、北に1、東に1、北に1、東に3、北に1、西に1画面進む。\nこの画面で笛を吹くと階段が出る。洞窟でハートの器を選ぶ。"
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>笛</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "A7で笛を吹くと階段が出る。"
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
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0205",
          location: "A7",
          items: [
            {
              id: "q2-heart-a7",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch05-01",
          flag: "dungeon",
          title: "LEVEL-3の入口(D13)",
          detail: "セーブ&リセットし、スタート地点へ。\nスタート地点から北に1、東に1、北に1、東に1、北に1、東に1、北に2、東に3、南に2、西に1、北に1画面進む。\n表のLEVEL-2の場所。池のそばで笛を吹くと入口が出る。\n持ち物の確認\nエサ(グランブル用)と、余分なカギ1本を持って入る。足りなければカギを買う。\nボスが先\nボスとトライフォースが別の区画にある。ボスは早めに倒すことになる。",
          section: "q2-ch05-sec-1",
          blocks: [
            {
              type: "text",
              html: "セーブ&amp;リセットし、スタート地点へ。\nスタート地点から北に1、東に1、北に1、東に1、北に1、東に1、北に2、東に3、南に2、西に1、北に1画面進む。\n表のLEVEL-2の場所。池のそばで笛を吹くと入口が出る。"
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
                  html: "エサ(グランブル用)と、余分なカギ1本を持って入る。足りなければカギを買う。"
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
                  html: "<b>ボスが先</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "ボスとトライフォースが別の区画にある。ボスは早めに倒すことになる。"
                }
              ],
              bg: "#f3eefe",
              border: "#5b4b8a",
              pad: 12
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0206",
          location: "D13"
        },
        {
          id: "q2-ch05-02",
          flag: "battle",
          flags: [
            "battle",
            "item"
          ],
          title: "ボス:ドドンゴ×3",
          detail: "手順\n1 北へ1部屋進む\n2 右のカギ扉の先がボス部屋",
          section: "q2-ch05-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 北へ1部屋進む",
                "2 右のカギ扉の先がボス部屋"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0206",
          items: [
            {
              id: "q2-heart-l3",
              qty: 1
            }
          ],
          enemies: [
            "en-dodongo"
          ],
          enemyNote: "ドドンゴが3体(PixelGuides)。バクダンを切らさない。"
        },
        {
          id: "q2-ch05-03",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "地図を取る",
          detail: "手順\n1 左へ戻り、北へ2部屋\n2 敵を倒して地図を取る",
          section: "q2-ch05-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 左へ戻り、北へ2部屋",
                "2 敵を倒して地図を取る"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0206",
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
          detail: "手順\n1 北へ進んでカギを取る\n2 グランブルにエサを渡す\n3 北のカギ扉を開け、敵を倒してマジカルブーメランを取る",
          section: "q2-ch05-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 北へ進んでカギを取る",
                "2 グランブルにエサを渡す",
                "3 北のカギ扉を開け、敵を倒してマジカルブーメランを取る"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0206",
          items: [
            {
              id: "q2-magic-boomerang",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch05-05",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "コンパスとトライフォース3",
          detail: "手順\n1 南へ5部屋戻る\n2 右へ、南へ進んでコンパスを取る\n3 ブロックを押して地下通路を通り、カギを取る\n4 北へ進むとトライフォースの部屋\nトライフォースが見つからないとき\nドドンゴの部屋から南へ、ウォールマスターを倒し、右の列の中央のブロックを押して地下通路へ。出口の北にある(PixelGuides)。",
          section: "q2-ch05-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 南へ5部屋戻る",
                "2 右へ、南へ進んでコンパスを取る",
                "3 ブロックを押して地下通路を通り、カギを取る",
                "4 北へ進むとトライフォースの部屋"
              ],
              columns: 1
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>トライフォースが見つからないとき</b>",
                  icon: {
                    kind: "badge",
                    label: "TIPS",
                    color: "#1677a8",
                    bg: "#e5f4ff"
                  }
                },
                {
                  type: "text",
                  html: "ドドンゴの部屋から南へ、ウォールマスターを倒し、右の列の中央のブロックを押して地下通路へ。出口の北にある(PixelGuides)。"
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
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0206",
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
          id: "q2-ch06-01",
          flag: "dungeon",
          flags: [
            "dungeon",
            "caution",
            "battle"
          ],
          title: "LEVEL-4の入口(B12)",
          detail: "LEVEL-3の入口から南に1、東に1、北に2、西に1、北に1、西に1画面進む。\n迷いの丘の画面で、一番右の岩をパワーブレスレットで押すと階段が出る。表のLEVEL-5のように頂上まで登るのではない。\n150ルピー持って入る\nボム所持数アップ100+関所の老人50。足りないと戻れない場面もある。\nお金を取る敵と偽の壁\n一方通行の偽の壁と、ルピーを取る老人がいる。カギが足りないと詰まる場所もある。",
          section: "q2-ch06-sec-1",
          blocks: [
            {
              type: "text",
              html: "LEVEL-3の入口から南に1、東に1、北に2、西に1、北に1、西に1画面進む。\n迷いの丘の画面で、一番右の岩をパワーブレスレットで押すと階段が出る。表のLEVEL-5のように頂上まで登るのではない。"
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
                  html: "ボム所持数アップ100+関所の老人50。足りないと戻れない場面もある。"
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
                  html: "<b>お金を取る敵と偽の壁</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "一方通行の偽の壁と、ルピーを取る老人がいる。カギが足りないと詰まる場所もある。"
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
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0207",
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
          detail: "手順\n1 左の部屋でカギを取る\n2 右へ戻り北へ\n3 ディグドガーを倒して左へ\n4 敵を倒してコンパスを取る",
          section: "q2-ch06-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 左の部屋でカギを取る",
                "2 右へ戻り北へ",
                "3 ディグドガーを倒して左へ",
                "4 敵を倒してコンパスを取る"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0207",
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
          detail: "手順\n1 北へ、右のカギ扉を開ける\n2 アクアメンタスを倒して右へ\n3 ブロックを押して地下室で魔法の書を取る\n4 北の一方通行の偽の壁を抜ける\n5 老人に100ルピー払ってボム所持数アップ\n一方通行\n魔法の書の部屋から北の壁は一方通行。南へは戻れない(PixelGuides)。",
          section: "q2-ch06-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 北へ、右のカギ扉を開ける",
                "2 アクアメンタスを倒して右へ",
                "3 ブロックを押して地下室で魔法の書を取る",
                "4 北の一方通行の偽の壁を抜ける",
                "5 老人に100ルピー払ってボム所持数アップ"
              ],
              columns: 1
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>一方通行</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "魔法の書の部屋から北の壁は一方通行。南へは戻れない(PixelGuides)。"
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
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0207",
          items: [
            {
              id: "q2-book",
              qty: 1
            },
            {
              id: "q2-bomb-up-1",
              qty: 1
            }
          ],
          enemies: [
            "en-aquamentus"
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
          title: "地図を取る",
          detail: "手順\n1 左の偽の壁を抜け、左のカギ扉を開ける\n2 カギを取って北へ2部屋\n3 右へ進み、ブロックを押して南へ\n4 カギを取り、右の壁をバクダンで爆破する\n5 ルピーを取って左へ戻り、北へ\n6 右の壁を爆破して進む\n7 ドドンゴを倒して北へ\n8 敵を倒して地図を取る",
          section: "q2-ch06-sec-1",
          blocks: [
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
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0207",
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
          detail: "手順\n1 南へ戻り、左へ\n2 北へ進んでカギを取る\n3 北の壁をバクダンで爆破して進む\n4 老人に50ルピー払い、右へ\nハートの器を渡さない\nルピーが足りないとハートの器を取られ、最大値が永久に減る。足りなければいったん外で稼ぐ(PixelGuides)。",
          section: "q2-ch06-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 南へ戻り、左へ",
                "2 北へ進んでカギを取る",
                "3 北の壁をバクダンで爆破して進む",
                "4 老人に50ルピー払い、右へ"
              ],
              columns: 1
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>ハートの器を渡さない</b>",
                  icon: {
                    kind: "badge",
                    label: "重要",
                    color: "#b45309",
                    bg: "#fff4e5"
                  }
                },
                {
                  type: "text",
                  html: "ルピーが足りないとハートの器を取られ、最大値が永久に減る。足りなければいったん外で稼ぐ(PixelGuides)。"
                }
              ],
              bg: "#fff4e5",
              border: "#b45309",
              pad: 12
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0207"
        },
        {
          id: "q2-ch06-06",
          flag: "battle",
          flags: [
            "battle",
            "item"
          ],
          title: "ボス:ディグドガー(3体に分裂)",
          detail: "手順\n1 ブロックを押して地下通路を通る\n2 北のカギ扉の先がボス部屋\n3 笛を吹いて3体に分け、すべて倒す",
          section: "q2-ch06-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 ブロックを押して地下通路を通る",
                "2 北のカギ扉の先がボス部屋",
                "3 笛を吹いて3体に分け、すべて倒す"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0207",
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
          detail: "手順\n1 北のトライフォースの部屋へ。トライフォースにはまだ触れない\n2 トライフォースの横を回り、北の偽の壁を抜ける\n3 北へ2部屋進む\n4 地下室でいかだを取る\n5 南へ3部屋戻ってトライフォースを取る\n先にトライフォースを取らない\n取ると外へ出され、いかだを取るにはダンジョンをやり直すことになる(PixelGuides)。",
          section: "q2-ch06-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 北のトライフォースの部屋へ。トライフォースにはまだ触れない",
                "2 トライフォースの横を回り、北の偽の壁を抜ける",
                "3 北へ2部屋進む",
                "4 地下室でいかだを取る",
                "5 南へ3部屋戻ってトライフォースを取る"
              ],
              columns: 1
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
                  html: "取ると外へ出され、いかだを取るにはダンジョンをやり直すことになる(PixelGuides)。"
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
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0207",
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
          detail: "LEVEL-4の入口から西に4、南に1、東に7、南に1、東に1画面進み、D16の桟橋からいかだで北へ渡る。\n島の洞窟でハートの器を選ぶ。",
          section: "q2-ch07-sec-1",
          blocks: [
            {
              type: "text",
              html: "LEVEL-4の入口から西に4、南に1、東に7、南に1、東に1画面進み、D16の桟橋からいかだで北へ渡る。\n島の洞窟でハートの器を選ぶ。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0208",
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
          detail: "セーブ&リセットし、スタート地点へ。\nスタート地点から北に1、西に2、北に1画面進み、F6の桟橋からいかだで北へ渡る。\n表のLEVEL-4と同じ島にある入口。\nはしごが要る部屋\nはしごがないと行けない部屋もあるが、100%には不要。\n弓の前にゴーマが出たら\n南の扉から弓の階段へ先に行き、弓を取ってから戻る(PixelGuides)。",
          section: "q2-ch08-sec-1",
          blocks: [
            {
              type: "text",
              html: "セーブ&amp;リセットし、スタート地点へ。\nスタート地点から北に1、西に2、北に1画面進み、F6の桟橋からいかだで北へ渡る。\n表のLEVEL-4と同じ島にある入口。"
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>はしごが要る部屋</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "はしごがないと行けない部屋もあるが、100%には不要。"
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
                  html: "<b>弓の前にゴーマが出たら</b>",
                  icon: {
                    kind: "badge",
                    label: "TIPS",
                    color: "#1677a8",
                    bg: "#e5f4ff"
                  }
                },
                {
                  type: "text",
                  html: "南の扉から弓の階段へ先に行き、弓を取ってから戻る(PixelGuides)。"
                }
              ],
              bg: "#e5f4ff",
              border: "#1677a8",
              pad: 12
            }
          ],
          flow: [
            "b:0",
            "s:enemies",
            "b:1",
            "b:2"
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0209",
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
          title: "地図を取る",
          detail: "手順\n1 北へ、左へ2部屋\n2 敵を倒して地図を取る",
          section: "q2-ch08-sec-1",
          blocks: [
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
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0209",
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
          detail: "手順\n1 右へ戻り、南のカギ扉を開ける\n2 左の偽の壁を抜けてカギを取る\n3 右へ戻り、地下通路を通る\n4 ブロックを押して右へ\n5 南へ進み、地下室で弓を取る",
          section: "q2-ch08-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 右へ戻り、南のカギ扉を開ける",
                "2 左の偽の壁を抜けてカギを取る",
                "3 右へ戻り、地下通路を通る",
                "4 ブロックを押して右へ",
                "5 南へ進み、地下室で弓を取る"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0209",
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
          detail: "手順\n1 北へ進んでカギを取る\n2 左へ戻り、地下通路を通る\n3 北へ、左へ\n4 北へ2部屋、右へ\n5 敵を倒してコンパスを取る",
          section: "q2-ch08-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 北へ進んでカギを取る",
                "2 左へ戻り、地下通路を通る",
                "3 北へ、左へ",
                "4 北へ2部屋、右へ",
                "5 敵を倒してコンパスを取る"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0209",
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
          detail: "手順\n1 北へ、右へ\n2 マンハンドラを倒して北へ\n3 地下通路を通る\n4 左のカギ扉の先がボス部屋",
          section: "q2-ch08-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 北へ、右へ",
                "2 マンハンドラを倒して北へ",
                "3 地下通路を通る",
                "4 左のカギ扉の先がボス部屋"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0209",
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
          detail: "首につながった頭を斬り続ける。",
          section: "q2-ch08-sec-1",
          blocks: [
            {
              type: "text",
              html: "首につながった頭を斬り続ける。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0209",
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
          detail: "ハートの器を取ってからトライフォースを取る。",
          section: "q2-ch08-sec-1",
          blocks: [
            {
              type: "text",
              html: "ハートの器を取ってからトライフォースを取る。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0209",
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
          detail: "LEVEL-5の入口を出て、E6の桟橋からいかだで南へ渡り、南に1、西に2、北に1、西に1、南に1、西に1画面進み、迷いの森(G2)を北、西、南、西の順に抜け、北に2、東に1、北に1、東に2、北に1、東に1、北に1、東に3、北に1、東に2画面進む。\n山頂の岩をパワーブレスレットで動かすと階段が出る。スタート3+地上4(C1・D11・A7・C16)+ボス5で、ハートの器が12個。\nどの岩か\nA10の岩は1つだけ。",
          section: "q2-ch09-sec-1",
          blocks: [
            {
              type: "text",
              html: "LEVEL-5の入口を出て、E6の桟橋からいかだで南へ渡り、南に1、西に2、北に1、西に1、南に1、西に1画面進み、迷いの森(G2)を北、西、南、西の順に抜け、北に2、東に1、北に1、東に2、北に1、東に1、北に1、東に3、北に1、東に2画面進む。\n山頂の岩をパワーブレスレットで動かすと階段が出る。スタート3+地上4(C1・D11・A7・C16)+ボス5で、ハートの器が12個。"
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>どの岩か</b>",
                  icon: {
                    kind: "badge",
                    label: "メモ",
                    color: "#5b4b8a",
                    bg: "#f3eefe"
                  }
                },
                {
                  type: "text",
                  html: "A10の岩は1つだけ。"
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
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0210",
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
          detail: "西に2、南に1、西に3、南に1、西に1、南に1、西に3画面進む。\n墓場の西の列の真ん中の画面で笛を吹くと、墓の1つが開いて入口になる。\n矢が必須\nボスのゴーマは矢でしか倒せない。弓・矢・ルピーを持って入る。",
          section: "q2-ch10-sec-1",
          blocks: [
            {
              type: "text",
              html: "西に2、南に1、西に3、南に1、西に1、南に1、西に3画面進む。\n墓場の西の列の真ん中の画面で笛を吹くと、墓の1つが開いて入口になる。"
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
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0211",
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
          detail: "手順\n1 北へ2部屋進む\n2 左へ2部屋(カギ扉)進む\n3 左へ進み、ブロックを押して地下室ではしごを取る",
          section: "q2-ch10-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 北へ2部屋進む",
                "2 左へ2部屋(カギ扉)進む",
                "3 左へ進み、ブロックを押して地下室ではしごを取る"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0211",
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
          title: "地図を取る",
          detail: "手順\n1 右へ2部屋戻る\n2 南へ進んでカギを取る\n3 北へ戻り、右へ\n4 北の壁をバクダンで爆破して進む\n5 左の部屋で地図を取る",
          section: "q2-ch10-sec-1",
          blocks: [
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
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0211",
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
          title: "コンパスを取る",
          detail: "手順\n1 北の偽の壁を抜ける\n2 右の壁をバクダンで爆破した先でコンパスを取る",
          section: "q2-ch10-sec-1",
          blocks: [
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
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0211",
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
          detail: "手順\n1 左へ戻り、北へ\n2 右の偽の壁を抜ける\n3 ブロックを押して地下通路を通る\n4 南の壁を爆破して進む\n5 カギを取って北へ戻る\n6 右のカギ扉を開ける\n7 グリオークを倒して右へ\n8 ブロックを押して地下通路を通る\n9 北へ進むとボス部屋",
          section: "q2-ch10-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 左へ戻り、北へ",
                "2 右の偽の壁を抜ける",
                "3 ブロックを押して地下通路を通る",
                "4 南の壁を爆破して進む",
                "5 カギを取って北へ戻る",
                "6 右のカギ扉を開ける",
                "7 グリオークを倒して右へ",
                "8 ブロックを押して地下通路を通る",
                "9 北へ進むとボス部屋"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0211",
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
          detail: "目が開いたときに矢を3発当てる。",
          section: "q2-ch10-sec-1",
          blocks: [
            {
              type: "text",
              html: "目が開いたときに矢を3発当てる。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0211",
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
          detail: "ハートの器を取ってからトライフォースを取る。",
          section: "q2-ch10-sec-1",
          blocks: [
            {
              type: "text",
              html: "ハートの器を取ってからトライフォースを取る。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0211",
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
          detail: "セーブ&リセットし、スタート地点へ。\nスタート地点から東に8、北に2画面進み、はしごで水を渡る。\n表と同じ場所。はしごで足場へ渡ってハートの器を拾う。\n地上のハートの器はこれで5個\nここまででハートの器は14個。",
          section: "q2-ch11-sec-1",
          blocks: [
            {
              type: "text",
              html: "セーブ&amp;リセットし、スタート地点へ。\nスタート地点から東に8、北に2画面進み、はしごで水を渡る。\n表と同じ場所。はしごで足場へ渡ってハートの器を拾う。"
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>地上のハートの器はこれで5個</b>",
                  icon: {
                    kind: "badge",
                    label: "重要",
                    color: "#b45309",
                    bg: "#fff4e5"
                  }
                },
                {
                  type: "text",
                  html: "ここまででハートの器は14個。"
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
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0212",
          location: "F16",
          items: [
            {
              id: "q2-heart-f16",
              qty: 1
            }
          ]
        },
        {
          id: "q2-ch12-01",
          flag: "dungeon",
          title: "LEVEL-7の入口(G13)",
          detail: "はしごで水を渡り、南に2、西に4、北に1、東に1画面進む。\n中央の木の列の一番上の木を燃やすと階段が出る。北か東から燃やし、西から回り込んで入る。\n50ルピーとはしご\n関所の老人に払う50ルピーを持って入る。はしごがないと戻れなくなる。",
          section: "q2-ch12-sec-1",
          blocks: [
            {
              type: "text",
              html: "はしごで水を渡り、南に2、西に4、北に1、東に1画面進む。\n中央の木の列の一番上の木を燃やすと階段が出る。北か東から燃やし、西から回り込んで入る。"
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
                  html: "関所の老人に払う50ルピーを持って入る。はしごがないと戻れなくなる。"
                }
              ],
              bg: "#fff4e5",
              border: "#b45309",
              pad: 12
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0213",
          location: "G13"
        },
        {
          id: "q2-ch12-02",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "コンパスを取る",
          detail: "手順\n1 入口から左の部屋でコンパスを取る",
          section: "q2-ch12-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 入口から左の部屋でコンパスを取る"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0213",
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
          detail: "手順\n1 右へ4部屋進む\n2 ブロックを押して地下通路を通る\n3 南へ進んでカギを取る\n4 ブロックを押して地下室で赤いロウソクを取る",
          section: "q2-ch12-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 右へ4部屋進む",
                "2 ブロックを押して地下通路を通る",
                "3 南へ進んでカギを取る",
                "4 ブロックを押して地下室で赤いロウソクを取る"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0213",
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
          detail: "手順\n1 北へ戻り地下通路を通る\n2 右へ、ブロックを押してさらに右へ\n3 北の部屋で地図を取る",
          section: "q2-ch12-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 北へ戻り地下通路を通る",
                "2 右へ、ブロックを押してさらに右へ",
                "3 北の部屋で地図を取る"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0213",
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
          detail: "手順\n1 北へ3部屋進む\n2 ゴーマを倒して北へ\n3 カギを取り、ブロックを押して地下通路を通る\n4 北へ、ブロックを押して右へ\n5 老人に50ルピー払い、南へ\nハートの器を渡さない\n必ずルピーで払う(PixelGuides)。",
          section: "q2-ch12-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 北へ3部屋進む",
                "2 ゴーマを倒して北へ",
                "3 カギを取り、ブロックを押して地下通路を通る",
                "4 北へ、ブロックを押して右へ",
                "5 老人に50ルピー払い、南へ"
              ],
              columns: 1
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>ハートの器を渡さない</b>",
                  icon: {
                    kind: "badge",
                    label: "重要",
                    color: "#b45309",
                    bg: "#fff4e5"
                  }
                },
                {
                  type: "text",
                  html: "必ずルピーで払う(PixelGuides)。"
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
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0213",
          enemies: [
            "en-gohma-blue"
          ]
        },
        {
          id: "q2-ch12-06",
          flag: "dungeon",
          title: "ボス部屋へ",
          detail: "手順\n1 ブロックを押して地下通路を通る\n2 左のカギ扉を開ける\n3 左へ進むとボス部屋",
          section: "q2-ch12-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 ブロックを押して地下通路を通る",
                "2 左のカギ扉を開ける",
                "3 左へ進むとボス部屋"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0213"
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
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0213",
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
          detail: "ハートの器を取ってからトライフォースを取る。",
          section: "q2-ch12-sec-1",
          blocks: [
            {
              type: "text",
              html: "ハートの器を取ってからトライフォースを取る。"
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0213",
          items: [
            {
              id: "q2-triforce-7",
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
          detail: "LEVEL-7の入口から西に1、北に4、東に1、北に1、西に3画面進み、はしごで水を渡る。\n川の向こうの岩壁に隠れている。はしごで川を渡り、北の岩壁をバクダンで爆破する。左端から画面幅の4分の1〜3分の1あたりを爆破する。\n持ち物の確認\nエサ・カギ1本以上・100ルピー(ボム所持数アップ)・笛を持って入る。\n近道に注意\n最初のディグドガーの近道を通るとマジカルキーの枝を飛ばしてしまう(PixelGuides)。",
          section: "q2-ch13-sec-1",
          blocks: [
            {
              type: "text",
              html: "LEVEL-7の入口から西に1、北に4、東に1、北に1、西に3画面進み、はしごで水を渡る。\n川の向こうの岩壁に隠れている。はしごで川を渡り、北の岩壁をバクダンで爆破する。左端から画面幅の4分の1〜3分の1あたりを爆破する。"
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
                  html: "エサ・カギ1本以上・100ルピー(ボム所持数アップ)・笛を持って入る。"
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
                  html: "<b>近道に注意</b>",
                  icon: {
                    kind: "badge",
                    label: "注意",
                    color: "#b72d38",
                    bg: "#fff0f1"
                  }
                },
                {
                  type: "text",
                  html: "最初のディグドガーの近道を通るとマジカルキーの枝を飛ばしてしまう(PixelGuides)。"
                }
              ],
              bg: "#fff0f1",
              border: "#b72d38",
              pad: 12
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0214",
          location: "B10"
        },
        {
          id: "q2-ch13-02",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "魔法の杖と地図",
          detail: "手順\n1 北へ、ブロックを押して地下通路を通る\n2 南の偽の壁を抜ける\n3 南のカギ扉を開ける\n4 ブロックを押して地下室で魔法の杖を取る\n5 北へ1部屋戻り、右へ\n6 南の壁をバクダンで爆破して進む\n7 敵を倒して地図を取る",
          section: "q2-ch13-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 北へ、ブロックを押して地下通路を通る",
                "2 南の偽の壁を抜ける",
                "3 南のカギ扉を開ける",
                "4 ブロックを押して地下室で魔法の杖を取る",
                "5 北へ1部屋戻り、右へ",
                "6 南の壁をバクダンで爆破して進む",
                "7 敵を倒して地図を取る"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0214",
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
          id: "q2-ch13-03",
          flag: "dungeon",
          flags: [
            "dungeon",
            "item"
          ],
          title: "エサを使ってコンパス",
          detail: "手順\n1 北へ戻り、ブロックを押して地下通路を通る\n2 北へ3部屋進む\n3 グランブルにエサを渡す\n4 北へ進んでコンパスを取る",
          section: "q2-ch13-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 北へ戻り、ブロックを押して地下通路を通る",
                "2 北へ3部屋進む",
                "3 グランブルにエサを渡す",
                "4 北へ進んでコンパスを取る"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0214",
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
          detail: "手順\n1 北へ進んでカギを取る\n2 左へ2部屋\n3 左の壁をバクダンで爆破して進む\n4 左のカギ扉を開ける\n5 ドドンゴを倒して左へ\n6 ブロックを押して地下通路を通る\n7 左のカギ扉を開ける\n8 ブロックを押して地下室でマジカルキーを取る",
          section: "q2-ch13-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 北へ進んでカギを取る",
                "2 左へ2部屋",
                "3 左の壁をバクダンで爆破して進む",
                "4 左のカギ扉を開ける",
                "5 ドドンゴを倒して左へ",
                "6 ブロックを押して地下通路を通る",
                "7 左のカギ扉を開ける",
                "8 ブロックを押して地下室でマジカルキーを取る"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0214",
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
          id: "q2-ch13-05",
          flag: "shop",
          flags: [
            "shop",
            "item",
            "battle"
          ],
          title: "ボム所持数アップ2(100ルピー)",
          detail: "手順\n1 右へ戻り、南へ\n2 ブロックを押して左へ\n3 南の偽の壁を抜ける\n4 右へ2部屋(カギ扉)\n5 ブロックを押して地下通路を通る\n6 南の壁を爆破して進む\n7 南へ、アクアメンタスを倒して左へ\n8 ブロックを押して左へ\n9 老人に100ルピー払う",
          section: "q2-ch13-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 右へ戻り、南へ",
                "2 ブロックを押して左へ",
                "3 南の偽の壁を抜ける",
                "4 右へ2部屋(カギ扉)",
                "5 ブロックを押して地下通路を通る",
                "6 南の壁を爆破して進む",
                "7 南へ、アクアメンタスを倒して左へ",
                "8 ブロックを押して左へ",
                "9 老人に100ルピー払う"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0214",
          items: [
            {
              id: "q2-bomb-up-2",
              qty: 1
            }
          ],
          enemies: [
            "en-aquamentus"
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
          detail: "手順\n1 右へ2部屋、北へ2部屋戻る\n2 北のカギ扉の先がボス部屋",
          section: "q2-ch13-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 右へ2部屋、北へ2部屋戻る",
                "2 北のカギ扉の先がボス部屋"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0214",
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
          detail: "ハートの器を取ってからトライフォースを取る。これで8つそろう。\nハートの器16個\nスタート3+地上5+ボス8で、ハートの器が最大の16個になる。",
          section: "q2-ch13-sec-1",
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
                  html: "スタート3+地上5+ボス8で、ハートの器が最大の16個になる。"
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
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0214",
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
          detail: "LEVEL-8の入口を出て、はしごで水を渡り、西に2画面進み、はしごで水を渡り、西に5、北に1、西に2画面進む。\n北西の角の画面で、北の岩壁をバクダンで爆破する。北の壁の真ん中を爆破する。\n赤い命の水を必ず\n最終ダンジョンなので赤い命の水を持って入る。一方通行の偽の壁が多く迷いやすいが、地図は早めに取れる。\nメガネ岩ではない\n裏の最終ダンジョンは北西の角。表のメガネ岩(A6)ではない(PixelGuides)。",
          section: "q2-ch14-sec-1",
          blocks: [
            {
              type: "text",
              html: "LEVEL-8の入口を出て、はしごで水を渡り、西に2画面進み、はしごで水を渡り、西に5、北に1、西に2画面進む。\n北西の角の画面で、北の岩壁をバクダンで爆破する。北の壁の真ん中を爆破する。"
            },
            {
              type: "container",
              children: [
                {
                  type: "text",
                  html: "<b>赤い命の水を必ず</b>",
                  icon: {
                    kind: "badge",
                    label: "重要",
                    color: "#b45309",
                    bg: "#fff4e5"
                  }
                },
                {
                  type: "text",
                  html: "最終ダンジョンなので赤い命の水を持って入る。一方通行の偽の壁が多く迷いやすいが、地図は早めに取れる。"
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
                  html: "裏の最終ダンジョンは北西の角。表のメガネ岩(A6)ではない(PixelGuides)。"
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
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0215",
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
          detail: "手順\n1 北へ2部屋進む\n2 右の偽の壁を2つ抜ける\n3 北の壁をバクダンで爆破して進む\n4 パトラを倒して地図を取る",
          section: "q2-ch14-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 北へ2部屋進む",
                "2 右の偽の壁を2つ抜ける",
                "3 北の壁をバクダンで爆破して進む",
                "4 パトラを倒して地図を取る"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0215",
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
          detail: "手順\n1 左の偽の壁を抜ける\n2 ブロックを押して地下室でシルバーの矢を取る",
          section: "q2-ch14-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 左の偽の壁を抜ける",
                "2 ブロックを押して地下室でシルバーの矢を取る"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0215",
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
          title: "コンパスを取る",
          detail: "手順\n1 北の一方通行の偽の壁を抜ける\n2 ブロックを押して地下通路を通る\n3 北の壁を爆破して進む\n4 左へ2部屋\n5 北のカギ扉を2つ抜ける\n6 ブロックを北へ押し、左の壁を爆破して進む\n7 右へ戻ってブロックを右へ押し、北へ\n8 右へ進み、南の壁を爆破する\n9 敵を倒してコンパスを取る",
          section: "q2-ch14-sec-1",
          blocks: [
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
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0215",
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
          detail: "手順\n1 北へ戻り、北の壁を爆破して進む\n2 右のカギ扉を開ける\n3 北の一方通行の偽の壁を抜ける\n4 左の偽の壁を抜ける\n5 左へ1部屋、北へ\n6 左の偽の壁を抜ける\n7 ブロックを押して地下室でレッドリングを取る",
          section: "q2-ch14-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 北へ戻り、北の壁を爆破して進む",
                "2 右のカギ扉を開ける",
                "3 北の一方通行の偽の壁を抜ける",
                "4 左の偽の壁を抜ける",
                "5 左へ1部屋、北へ",
                "6 左の偽の壁を抜ける",
                "7 ブロックを押して地下室でレッドリングを取る"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0215",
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
          detail: "手順\n1 右の偽の壁へ戻る\n2 ブロックを押して地下通路を通る\n3 右の壁を爆破して進む\n4 パトラを倒して右へ進むとガノン",
          section: "q2-ch14-sec-1",
          blocks: [
            {
              type: "list",
              heading: "手順",
              items: [
                "1 右の偽の壁へ戻る",
                "2 ブロックを押して地下通路を通る",
                "3 右の壁を爆破して進む",
                "4 パトラを倒して右へ進むとガノン"
              ],
              columns: 1
            }
          ],
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0215",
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
          source: "https://gamefaqs.gamespot.com/nes/563433-the-legend-of-zelda/faqs/48203#0215",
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
          ],
          source: "https://pixelguides.org/the-legend-of-zelda/quest-2-level-9/"
        }
      ]
    }
  ]
};

globalThis.ROUTE = ROUTE;
