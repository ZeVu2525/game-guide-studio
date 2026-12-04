const ENEMIES = [
  {
    id: "enemy-wolf",
    name: "森の狼",
    no: "001",
    kind: "normal",
    tactic: "先頭から倒す。後ろの狼は様子を見る。",
    source: "",
    image: "",
    attrs: { hp: "120", weak: "火", resist: "氷", drop: "獣の皮", location: "古い森" },
    tags: ["獣"],
    notes: "夜になると2体同時に出る。"
  },
  {
    id: "enemy-guard",
    name: "ほこらの番人",
    no: "",
    kind: "boss",
    tactic: "腕を上げたあと、横に避ける。",
    source: "",
    image: "",
    attrs: { hp: "800", weak: "雷", resist: "打", drop: "古い徽章", location: "隠しほこら" },
    tags: ["ボス"],
    notes: "体力が半分になると範囲攻撃。"
  },
  {
    id: "en-aquamentus",
    name: "アクアメンタス（Aquamentus）",
    no: "01",
    kind: "boss",
    tactic: "部屋の左側に立ち、火の玉の間をすり抜けながら頭に剣ビームを当てる。",
    attrs: {
      durability: "木の剣で6回／ホワイトソードで3回（PixelGuides）",
      weapon: "剣（頭を狙う）",
      location: "表 LEVEL-1・LEVEL-7／裏 LEVEL-1（ほか中ボスとして出現）",
      caution: "3方向に広がる火の玉。初期の盾では防げない"
    },
    tags: [
      "ボス",
      "表",
      "裏"
    ],
    notes: "倒したらハートの器を取ってからトライフォースの部屋へ。"
  },
  {
    id: "en-dodongo",
    name: "ドドンゴ（Dodongo）",
    no: "02",
    kind: "boss",
    tactic: "正面から歩いてくる直前に口の前へバクダンを置く。飲み込むと一瞬止まる。",
    attrs: {
      durability: "バクダンを2回飲ませる（PixelGuides）",
      weapon: "バクダン（口に飲ませる）。爆風でひるんだ所に剣も可",
      location: "表 LEVEL-2／裏 LEVEL-3・LEVEL-8（3体）ほか",
      caution: "剣だけでは倒せない"
    },
    tags: [
      "ボス"
    ],
    notes: "爆風でひるませてから剣で倒すとバクダンを落とす。3体の部屋ではバクダン切れに注意。"
  },
  {
    id: "en-manhandla",
    name: "マンハンドラ（Manhandla）",
    no: "03",
    kind: "boss",
    tactic: "本体の中央に重なるようにバクダンを置くと一度に複数の口を壊せる。",
    attrs: {
      durability: "4本の口（ハサミ）をすべて壊す",
      weapon: "バクダン（中心に重ねる）・剣",
      location: "表 LEVEL-3／裏 LEVEL-5の途中ほか",
      caution: "口が減るほど速くなる"
    },
    tags: [
      "ボス"
    ],
    notes: "最後の口を追いかけて角に入らない。"
  },
  {
    id: "en-gleeok",
    name: "グリオーク（Gleeok）",
    no: "04",
    kind: "boss",
    tactic: "首につながっている頭だけを狙う。ハート満タンで剣ビームを撃ち続けると楽。",
    attrs: {
      durability: "表 L4=2頭・L8=4頭／裏 L2=2頭・L5=3頭・L7=4頭",
      weapon: "剣（首につながった頭）",
      location: "表 LEVEL-4・LEVEL-8／裏 LEVEL-2・LEVEL-5・LEVEL-7",
      caution: "切り離された頭は飛び回り、剣では倒せない"
    },
    tags: [
      "ボス"
    ],
    notes: "頭が多い版ほどリングと強い剣が効く。"
  },
  {
    id: "en-digdogger",
    name: "ディグドガー（Digdogger）",
    no: "05",
    kind: "boss",
    tactic: "部屋に入ったら笛を吹いて小さくし、剣で倒す。",
    attrs: {
      durability: "笛で小さくしてから剣",
      weapon: "笛（リコーダー）→剣",
      location: "表 LEVEL-5（ボス）・LEVEL-7（中ボス）／裏 LEVEL-4（ボスは3体に分裂）",
      caution: "大きいままでは倒せない"
    },
    tags: [
      "ボス"
    ],
    notes: "裏 LEVEL-4のボスは3体に分かれる。全部倒すまで部屋は開かない。"
  },
  {
    id: "en-gohma-orange",
    name: "ゴーマ（オレンジ）",
    no: "06",
    kind: "boss",
    tactic: "下に立ち、目が開いた瞬間に上へ矢を撃つ。",
    attrs: {
      durability: "目に矢1発（PixelGuides／RJHarrison）",
      weapon: "弓と矢（開いた目）",
      location: "表 LEVEL-6",
      caution: "剣と魔法の杖は効かない"
    },
    tags: [
      "ボス",
      "表"
    ],
    notes: "矢を撃つにはルピーが要る。"
  },
  {
    id: "en-gohma-blue",
    name: "ゴーマ（ブルー）",
    no: "07",
    kind: "boss",
    tactic: "目が開くのを待ってから撃つ。外したら位置を直して次の開眼を待つ。",
    attrs: {
      durability: "目に矢3発（PixelGuides／RJHarrison）",
      weapon: "弓と矢（開いた目）",
      location: "裏 LEVEL-6（ボス）／表 LEVEL-8・裏 LEVEL-7ほか（中ボス）",
      caution: "閉じた目に撃つとルピーの無駄"
    },
    tags: [
      "ボス"
    ]
  },
  {
    id: "en-ganon",
    name: "ガノン（Ganon）",
    no: "08",
    kind: "boss",
    tactic: "姿が消えたら火の玉の出どころへ剣を振る。数回当てると色が変わるので、すかさずシルバーの矢を撃つ。",
    attrs: {
      durability: "マジカルソードで4回→シルバーの矢（PixelGuides）",
      weapon: "剣で姿を出し、色が変わったらシルバーの矢",
      location: "表・裏 LEVEL-9",
      caution: "シルバーの矢がないと倒せない。撃つには1ルピー以上"
    },
    tags: [
      "ボス",
      "表",
      "裏"
    ],
    notes: "倒したらトライフォース（力）を取り、北の部屋で炎を剣で消してゼルダを救出。"
  },
  {
    id: "en-patra",
    name: "パトラ（Patra）",
    no: "09",
    kind: "mini",
    tactic: "輪の外から周りの目を削り、最後に中心を狙う。",
    attrs: {
      durability: "周りの目をすべて倒してから中心の目",
      weapon: "剣",
      location: "表・裏 LEVEL-9（地図の部屋など）",
      caution: "輪が広がったり縮んだりする"
    },
    tags: [
      "中ボス"
    ],
    notes: "LEVEL-9では倒すと地図が出る部屋がある。"
  },
  {
    id: "en-moldorm",
    name: "モルドアーム（Moldorm）",
    no: "10",
    kind: "mini",
    tactic: "横から節を斬る。逃げ道を残しておく。",
    attrs: {
      durability: "体の節をすべて倒す",
      weapon: "剣",
      location: "各ダンジョン",
      caution: "体の通り道に立たない"
    },
    tags: [
      "中ボス"
    ]
  },
  {
    id: "en-lanmola",
    name: "ランモーラ（Lanmola）",
    no: "11",
    kind: "mini",
    tactic: "通り道を追いかけず、横切るときに斬る。",
    attrs: {
      durability: "体の節をすべて倒す",
      weapon: "剣",
      location: "表・裏 LEVEL-9",
      caution: "青は速い"
    },
    tags: [
      "中ボス"
    ],
    notes: "倒した後のブロックで地下通路が開くことがある。"
  },
  {
    id: "en-darknut",
    name: "タートナック（Darknut）",
    no: "12",
    kind: "normal",
    tactic: "横か後ろに回って斬る。爆風は盾を回り込む。",
    attrs: {
      durability: "赤より青が硬い",
      weapon: "剣（横・後ろ）・バクダン",
      location: "表 LEVEL-3以降／裏 各ダンジョン",
      caution: "正面の盾で剣を防ぐ"
    },
    tags: [
      "ダンジョン"
    ]
  },
  {
    id: "en-wizzrobe",
    name: "ウィズローブ（Wizzrobe）",
    no: "13",
    kind: "normal",
    tactic: "オレンジは現れて撃つ、青は部屋を動き回る。出現直後を狙う。",
    attrs: {
      durability: "—",
      weapon: "剣",
      location: "表 LEVEL-6・LEVEL-9／裏 各ダンジョン",
      caution: "ビームの射線に立たない"
    },
    tags: [
      "ダンジョン"
    ],
    notes: "Lando：1体だけ残して部屋を出入りすると湧きが少なくなる。"
  },
  {
    id: "en-likelike",
    name: "ライクライク（Like Like）",
    no: "14",
    kind: "normal",
    tactic: "距離を取り、捕まったら連打してすぐ逃げる。",
    attrs: {
      durability: "—",
      weapon: "剣（すぐに逃げる）",
      location: "表 LEVEL-4以降／裏 各ダンジョン",
      caution: "捕まったままだとマジカルシールドを食べられる"
    },
    tags: [
      "ダンジョン",
      "注意"
    ],
    notes: "盾を失ったらショップで買い直す（E7の隠しショップが90ルピーで最安）。"
  },
  {
    id: "en-bubble",
    name: "バブル（Bubble）",
    no: "15",
    kind: "hazard",
    tactic: "触れない。裏で剣を封じられたら青バブルに触れて元に戻す。",
    attrs: {
      durability: "無敵",
      weapon: "なし",
      location: "表 LEVEL-9／裏 各ダンジョン",
      caution: "裏の赤バブルは剣を封じ、時間では戻らない"
    },
    tags: [
      "無敵",
      "裏"
    ],
    notes: "倒せないので部屋の全滅条件には入らない。"
  },
  {
    id: "en-wallmaster",
    name: "ウォールマスター（Wallmaster）",
    no: "16",
    kind: "normal",
    tactic: "壁から出てくるのを待ち、離れてから斬る。",
    attrs: {
      durability: "—",
      weapon: "剣",
      location: "表 LEVEL-1ほか",
      caution: "捕まると入口に戻される"
    },
    tags: [
      "ダンジョン"
    ]
  },
  {
    id: "en-polsvoice",
    name: "ポルスボイス（Pols Voice）",
    no: "17",
    kind: "normal",
    tactic: "矢で倒すのが早い。",
    attrs: {
      durability: "—",
      weapon: "弓と矢",
      location: "表 LEVEL-5ほか",
      caution: "マイクで倒す方法はファミコン（ディスク）版のみ。NES版は矢"
    },
    tags: [
      "ダンジョン"
    ]
  },
  {
    id: "en-gibdo",
    name: "ギブド（Gibdo）",
    no: "18",
    kind: "normal",
    tactic: "強い剣で1体ずつ倒す。",
    attrs: {
      durability: "硬い",
      weapon: "強い剣",
      location: "各ダンジョン（主に中盤以降）",
      caution: "囲まれない"
    },
    tags: [
      "ダンジョン"
    ]
  },
  {
    id: "en-vire",
    name: "バイア（Vire）",
    no: "19",
    kind: "normal",
    tactic: "分かれたキースも倒さないと扉やブロックが開かないことがある。",
    attrs: {
      durability: "—",
      weapon: "剣",
      location: "表 LEVEL-4以降",
      caution: "斬るとキース2匹に分かれる"
    },
    tags: [
      "ダンジョン"
    ]
  },
  {
    id: "en-goriya",
    name: "ゴーリア（Goriya）",
    no: "20",
    kind: "normal",
    tactic: "投げたブーメランを横に避けてから斬る。",
    attrs: {
      durability: "—",
      weapon: "剣",
      location: "表 LEVEL-1以降",
      caution: "ブーメランの戻り道に立たない"
    },
    tags: [
      "ダンジョン"
    ]
  },
  {
    id: "en-lynel",
    name: "ライネル（Lynel）",
    no: "21",
    kind: "normal",
    tactic: "装備が弱いうちは戦わずに避ける（Lando：ホワイトソードの洞窟へは青ライネルを避けて進む）。",
    attrs: {
      durability: "—",
      weapon: "強い剣",
      location: "地上の山岳地帯（A11周辺など）",
      caution: "剣ビームを撃ってくる"
    },
    tags: [
      "地上"
    ]
  },
  {
    id: "en-zora",
    name: "ゾーラ（Zora）",
    no: "22",
    kind: "normal",
    tactic: "岸を動きながら、顔を出した瞬間に斬る。",
    attrs: {
      durability: "—",
      weapon: "剣",
      location: "地上の水辺",
      caution: "火の玉は初期の盾では防げない"
    },
    tags: [
      "地上"
    ]
  },
  {
    id: "en-armos",
    name: "アモス（Armos）",
    no: "23",
    kind: "normal",
    tactic: "触ったらすぐ離れる。像の下に階段やパワーブレスレットが隠れていることがある。",
    attrs: {
      durability: "—",
      weapon: "剣",
      location: "地上（C5・D5・D14など）",
      caution: "触ると動き出す"
    },
    tags: [
      "地上"
    ]
  },
  {
    id: "en-peahat",
    name: "ピーハット（Peahat）",
    no: "24",
    kind: "normal",
    tactic: "止まって着地したところを斬る。",
    attrs: {
      durability: "回転中は無敵",
      weapon: "剣",
      location: "地上の草原",
      caution: "回っている間は攻撃が効かない"
    },
    tags: [
      "地上"
    ]
  },
  {
    id: "en-trap",
    name: "トラップ（Blade Trap）",
    no: "25",
    kind: "hazard",
    tactic: "一度誘ってから戻る間に通り抜ける。",
    attrs: {
      durability: "無敵",
      weapon: "なし",
      location: "各ダンジョン",
      caution: "並ぶと高速で突っ込んでくる"
    },
    tags: [
      "無敵"
    ]
  }
];

globalThis.ENEMIES = ENEMIES;
