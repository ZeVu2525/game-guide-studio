const CATALOGS = {
  quests: {
    title: "クエスト",
    lead: "村と森で受ける依頼。カードの「依頼の詳細」から開けます。",
    items: [
      {
        id: "quest-bridge",
        name: "落ちた橋",
        detail: "村の北にある橋を、森に入る前に直す。",
        client: "大工",
        place: "村の北",
        when: "森に入る前",
        condition: "板を持っている",
        clear: "橋を渡れる",
        steps: ["雑貨屋で板を買う", "大工に渡す"],
        rewards: [{ mode: "共通", reward: "北へ進める" }],
        card: "area-01-bridge"
      }
    ]
  },
  trophies: {
    title: "実績",
    lead: "進行カードと結んだ実績は、カードをチェックすると一緒にオンになります。",
    items: [
      {
        id: "ach-depart",
        name: "村を出る",
        detail: "はじまりの村から古い森へ入る。"
      },
      {
        id: "ach-all",
        name: "旅の記録",
        detail: "ほかの実績をすべて達成した。",
        auto: "rest"
      }
    ]
  },
  keyItems: {
    title: "だいじなもの",
    lead: "物語で使う鍵や証。",
    items: [
      { id: "item-key", name: "北門の鍵", detail: "北門を開ける。", obtain: "門番", use: "北門" }
    ]
  },
  consumables: {
    title: "消耗品",
    lead: "店で買える消耗品。",
    items: [
      { id: "item-torch", name: "たいまつ", detail: "暗い道を照らす。買値は30。", obtain: "雑貨屋", buy: "30", sell: "10" }
    ]
  },
  gear: {
    title: "装備",
    lead: "身につける装備。",
    items: [
      { id: "item-cloak", name: "旅人のマント", detail: "雨をしのぐ布。", obtain: "村の仕立て屋", area: "胴" }
    ]
  },
  q1Items: {
    title: "表ゼルダ：アイテム回収チェック",
    lead: "このチャートで手に入るもの：装備・道具26、ハートの器13個、トライフォース8つ、地図・コンパス7。チャートの順に並んでいます。入手カードにチェックすると「入手済み」になります。",
    items: [
      {
        id: "q1-wood-sword",
        name: "木の剣（ソード）",
        detail: "入手：H8 スタート画面の洞窟。老人から受け取る（地上）。攻撃の基本。ハートが満タンのときは剣ビームが出る。",
        obtain: "H8 スタート画面の洞窟。老人から受け取る。",
        area: "装備・道具"
      },
      {
        id: "q1-compass-1",
        name: "LEVEL-1 コンパス",
        detail: "入手：LEVEL-1。トライフォース（LEVEL-9はガノン）の位置が点滅する。",
        obtain: "LEVEL-1",
        area: "地図・コンパス"
      },
      {
        id: "q1-map-1",
        name: "LEVEL-1 地図",
        detail: "入手：LEVEL-1。ダンジョンの部屋の配置が表示される。",
        obtain: "LEVEL-1",
        area: "地図・コンパス"
      },
      {
        id: "q1-bow",
        name: "弓",
        detail: "入手：LEVEL-1 イーグル 地下室。矢を買うと撃てる。",
        obtain: "LEVEL-1 イーグル 地下室。",
        area: "装備・道具"
      },
      {
        id: "q1-bombs",
        name: "バクダン",
        detail: "入手：LEVEL-1 イーグル。ゴーリアなどの敵が落とす（カード「弓を取る」）。岩壁・ダンジョンの壁を爆破する。※補助項目（ZCの52目標外）",
        obtain: "LEVEL-1 イーグル。ゴーリアなどの敵が落とす（カード「弓を取る」）。",
        area: "装備・道具"
      },
      {
        id: "q1-boomerang",
        name: "ブーメラン",
        detail: "入手：LEVEL-1 イーグル 敵を全滅させると出る（Lando: from the enemies）。敵を止める。アイテムを回収できる。",
        obtain: "LEVEL-1 イーグル 敵を全滅させると出る（Lando: from the enemies）。",
        area: "装備・道具"
      },
      {
        id: "q1-heart-l1",
        name: "ハートの器 LEVEL-1（アクアメンタス）",
        detail: "入手：LEVEL-1 ボス。ボスを倒すと出る。トライフォースより先に取る。",
        obtain: "LEVEL-1 ボス",
        area: "ハートの器"
      },
      {
        id: "q1-triforce-1",
        name: "トライフォースのかけら 1",
        detail: "入手：LEVEL-1 最奥。取るとダンジョンの外へ出る。ほかの回収を済ませてから取る。",
        obtain: "LEVEL-1 最奥",
        area: "トライフォース"
      },
      {
        id: "q1-heart-c13",
        name: "ハートの器 C13（北東の大岩）",
        detail: "入手：地上 C13。中央の大岩の右下をバクダンで爆破。洞窟で薬ではなくハートの器を選ぶ。",
        obtain: "地上 C13",
        area: "ハートの器"
      },
      {
        id: "q1-white-sword",
        name: "ホワイトソード",
        detail: "入手：A11 滝の上の洞窟。ハートの器5個以上で受け取れる（地上）。攻撃力2倍。",
        obtain: "A11 滝の上の洞窟。ハートの器5個以上で受け取れる。",
        area: "装備・道具"
      },
      {
        id: "q1-blue-candle",
        name: "青いロウソク",
        detail: "入手：G7 ショップ 60ルピー。木を燃やして隠し階段を探す。1画面1回まで。暗い部屋も照らせる。",
        obtain: "G7 ショップ 60ルピー。",
        area: "装備・道具"
      },
      {
        id: "q1-heart-h12",
        name: "ハートの器 H12（南の海岸）",
        detail: "入手：地上 H12。北の岩壁（北へ抜ける通路のすぐ左）をバクダンで爆破。ハートの器を選ぶ。",
        obtain: "地上 H12",
        area: "ハートの器"
      },
      {
        id: "q1-magic-shield",
        name: "マジカルシールド",
        detail: "入手：E14 隠しショップ 90ルピー（ほかの店は130/160）。大きい盾。ライクライクに食べられると失う。※補助項目",
        obtain: "E14 隠しショップ 90ルピー（ほかの店は130/160）。",
        area: "装備・道具"
      },
      {
        id: "q1-magic-boomerang",
        name: "マジカルブーメラン",
        detail: "入手：LEVEL-2 ムーン 敵を全滅させると出る。飛距離が伸びたブーメラン。",
        obtain: "LEVEL-2 ムーン 敵を全滅させると出る。",
        area: "装備・道具"
      },
      {
        id: "q1-heart-l2",
        name: "ハートの器 LEVEL-2（ドドンゴ）",
        detail: "入手：LEVEL-2 ボス。ボスを倒すと出る。トライフォースより先に取る。",
        obtain: "LEVEL-2 ボス",
        area: "ハートの器"
      },
      {
        id: "q1-triforce-2",
        name: "トライフォースのかけら 2",
        detail: "入手：LEVEL-2 最奥。取るとダンジョンの外へ出る。ほかの回収を済ませてから取る。",
        obtain: "LEVEL-2 最奥",
        area: "トライフォース"
      },
      {
        id: "q1-letter",
        name: "手紙",
        detail: "入手：A15 北東の山の洞窟。老人から受け取る（地上）。薬屋のおばあさんに見せると命の水を買える。",
        obtain: "A15 北東の山の洞窟。老人から受け取る。",
        area: "装備・道具"
      },
      {
        id: "q1-heart-e8",
        name: "ハートの器 E8（湖の東の森）",
        detail: "入手：地上 E8。青いロウソクで右から5本目の木を燃やす。ハートの器を選ぶ。",
        obtain: "地上 E8",
        area: "ハートの器"
      },
      {
        id: "q1-potion",
        name: "命の水（薬）",
        detail: "入手：手紙を見せた後の薬屋。青40ルピー・赤68ルピー（ショップ）。体力全回復。赤は2回使える。※補助項目",
        obtain: "手紙を見せた後の薬屋。青40ルピー・赤68ルピー。",
        area: "装備・道具"
      },
      {
        id: "q1-blue-ring",
        name: "ブルーリング",
        detail: "入手：D5 上段中央のアモスの下のショップ 250ルピー。受けるダメージ半分。",
        obtain: "D5 上段中央のアモスの下のショップ 250ルピー。",
        area: "装備・道具"
      },
      {
        id: "q1-ladder",
        name: "はしご",
        detail: "入手：LEVEL-4 スネーク 地下室（カード「はしごを取る」の手順8）。1マスの水や穴を渡る。F16のハートに必要。",
        obtain: "LEVEL-4 スネーク 地下室（カード「はしごを取る」の手順8）。",
        area: "装備・道具"
      },
      {
        id: "q1-map-4",
        name: "LEVEL-4 地図",
        detail: "入手：LEVEL-4。ダンジョンの部屋の配置が表示される。",
        obtain: "LEVEL-4",
        area: "地図・コンパス"
      },
      {
        id: "q1-heart-l4",
        name: "ハートの器 LEVEL-4（グリオーク（2頭））",
        detail: "入手：LEVEL-4 ボス。ボスを倒すと出る。トライフォースより先に取る。",
        obtain: "LEVEL-4 ボス",
        area: "ハートの器"
      },
      {
        id: "q1-triforce-4",
        name: "トライフォースのかけら 4",
        detail: "入手：LEVEL-4 最奥。取るとダンジョンの外へ出る。ほかの回収を済ませてから取る。",
        obtain: "LEVEL-4 最奥",
        area: "トライフォース"
      },
      {
        id: "q1-heart-f16",
        name: "ハートの器 F16（東の海岸の足場）",
        detail: "入手：地上 F16。はしごで水の上の足場へ渡って拾う。",
        obtain: "地上 F16",
        area: "ハートの器"
      },
      {
        id: "q1-heart-c16",
        name: "ハートの器 C16（北東の島）",
        detail: "入手：地上 C16。D16の桟橋からいかだで北へ。洞窟でハートの器を選ぶ。",
        obtain: "地上 C16",
        area: "ハートの器"
      },
      {
        id: "q1-magic-sword",
        name: "マジカルソード",
        detail: "入手：C2 墓場。右から2番目・上から1番目の墓石を動かした先の洞窟。ハートの器12個以上。最強の剣。",
        obtain: "C2 墓場。右から2番目・上から1番目の墓石を動かした先の洞窟。ハートの器12個以上。",
        area: "装備・道具"
      },
      {
        id: "q1-bracelet",
        name: "パワーブレスレット",
        detail: "入手：迷いの森・墓場の先、右上のアモスを動かすと出る（カード「パワーブレスレット入手」）。動かせる岩を押せる。ワープ洞窟にも使う。",
        obtain: "迷いの森・墓場の先、右上のアモスを動かすと出る（カード「パワーブレスレット入手」）。",
        area: "装備・道具"
      },
      {
        id: "q1-compass-3",
        name: "LEVEL-3 コンパス",
        detail: "入手：LEVEL-3。トライフォース（LEVEL-9はガノン）の位置が点滅する。",
        obtain: "LEVEL-3",
        area: "地図・コンパス"
      },
      {
        id: "q1-raft",
        name: "いかだ",
        detail: "入手：LEVEL-3 マンジ 地下室。桟橋から北へ渡る。LEVEL-4とC16のハートに必要。",
        obtain: "LEVEL-3 マンジ 地下室。",
        area: "装備・道具"
      },
      {
        id: "q1-map-3",
        name: "LEVEL-3 地図",
        detail: "入手：LEVEL-3。ダンジョンの部屋の配置が表示される。",
        obtain: "LEVEL-3",
        area: "地図・コンパス"
      },
      {
        id: "q1-heart-l3",
        name: "ハートの器 LEVEL-3（マンハンドラ）",
        detail: "入手：LEVEL-3 ボス。ボスを倒すと出る。トライフォースより先に取る。",
        obtain: "LEVEL-3 ボス",
        area: "ハートの器"
      },
      {
        id: "q1-triforce-3",
        name: "トライフォースのかけら 3",
        detail: "入手：LEVEL-3 最奥。取るとダンジョンの外へ出る。ほかの回収を済ませてから取る。",
        obtain: "LEVEL-3 最奥",
        area: "トライフォース"
      },
      {
        id: "q1-recorder",
        name: "笛（リコーダー）",
        detail: "入手：LEVEL-5 リザード 地下室。ワープ・池を干上がらせる・ディグドガーを小さくする。",
        obtain: "LEVEL-5 リザード 地下室。",
        area: "装備・道具"
      },
      {
        id: "q1-bomb-up-1",
        name: "ボム所持数アップ1（12個）",
        detail: "入手：LEVEL-5 リザード 100ルピーでボム袋を購入。バクダンの最大数が4個増える。",
        obtain: "LEVEL-5 リザード 100ルピーでボム袋を購入。",
        area: "装備・道具"
      },
      {
        id: "q1-heart-l5",
        name: "ハートの器 LEVEL-5（ディグドガー）",
        detail: "入手：LEVEL-5 ボス。ボスを倒すと出る。トライフォースより先に取る。",
        obtain: "LEVEL-5 ボス",
        area: "ハートの器"
      },
      {
        id: "q1-triforce-5",
        name: "トライフォースのかけら 5",
        detail: "入手：LEVEL-5 最奥。取るとダンジョンの外へ出る。ほかの回収を済ませてから取る。",
        obtain: "LEVEL-5 最奥",
        area: "トライフォース"
      },
      {
        id: "q1-arrows",
        name: "矢",
        detail: "入手：LEVEL-6前、妖精の泉から下・右へ進んだ洞窟のショップで購入。弓と合わせて使う。1発1ルピー。",
        obtain: "LEVEL-6前、妖精の泉から下・右へ進んだ洞窟のショップで購入。",
        area: "装備・道具"
      },
      {
        id: "q1-rod",
        name: "マジカルロッド（魔法の杖）",
        detail: "入手：LEVEL-6 ドラゴン 地下室。魔法の波を撃つ。魔法の書があると炎が出る。",
        obtain: "LEVEL-6 ドラゴン 地下室。",
        area: "装備・道具"
      },
      {
        id: "q1-heart-l6",
        name: "ハートの器 LEVEL-6（ゴーマ（オレンジ））",
        detail: "入手：LEVEL-6 ボス。ボスを倒すと出る。トライフォースより先に取る。",
        obtain: "LEVEL-6 ボス",
        area: "ハートの器"
      },
      {
        id: "q1-triforce-6",
        name: "トライフォースのかけら 6",
        detail: "入手：LEVEL-6 最奥。取るとダンジョンの外へ出る。ほかの回収を済ませてから取る。",
        obtain: "LEVEL-6 最奥",
        area: "トライフォース"
      },
      {
        id: "q1-bait",
        name: "エサ",
        detail: "入手：LEVEL-7前、笛でLEVEL-2へ飛び、下・右の階段の下のショップで購入。LEVEL-7の「グランブル」に渡す。※補助項目",
        obtain: "LEVEL-7前、笛でLEVEL-2へ飛び、下・右の階段の下のショップで購入。",
        area: "装備・道具"
      },
      {
        id: "q1-bomb-up-2",
        name: "ボム所持数アップ2（16個）",
        detail: "入手：LEVEL-7 デーモン 老人に100ルピー。バクダンの最大数が16個になる。",
        obtain: "LEVEL-7 デーモン 老人に100ルピー。",
        area: "装備・道具"
      },
      {
        id: "q1-map-7",
        name: "LEVEL-7 地図",
        detail: "入手：LEVEL-7。ダンジョンの部屋の配置が表示される。",
        obtain: "LEVEL-7",
        area: "地図・コンパス"
      },
      {
        id: "q1-red-candle",
        name: "赤いロウソク",
        detail: "入手：LEVEL-7 デーモン 地下室。同じ画面で何度でも使える。",
        obtain: "LEVEL-7 デーモン 地下室。",
        area: "装備・道具"
      },
      {
        id: "q1-heart-l7",
        name: "ハートの器 LEVEL-7（アクアメンタス）",
        detail: "入手：LEVEL-7 ボス。ボスを倒すと出る。トライフォースより先に取る。",
        obtain: "LEVEL-7 ボス",
        area: "ハートの器"
      },
      {
        id: "q1-triforce-7",
        name: "トライフォースのかけら 7",
        detail: "入手：LEVEL-7 最奥。取るとダンジョンの外へ出る。ほかの回収を済ませてから取る。",
        obtain: "LEVEL-7 最奥",
        area: "トライフォース"
      },
      {
        id: "q1-book",
        name: "魔法の書（バイブル）",
        detail: "入手：LEVEL-8 ライオン 地下室。魔法の杖の攻撃に炎が加わる。",
        obtain: "LEVEL-8 ライオン 地下室。",
        area: "装備・道具"
      },
      {
        id: "q1-magic-key",
        name: "マジカルキー",
        detail: "入手：LEVEL-8 ライオン 地下室。カギ扉を何度でも開けられる。",
        obtain: "LEVEL-8 ライオン 地下室。",
        area: "装備・道具"
      },
      {
        id: "q1-heart-l8",
        name: "ハートの器 LEVEL-8（グリオーク（4頭））",
        detail: "入手：LEVEL-8 ボス。ボスを倒すと出る。トライフォースより先に取る。",
        obtain: "LEVEL-8 ボス",
        area: "ハートの器"
      },
      {
        id: "q1-triforce-8",
        name: "トライフォースのかけら 8",
        detail: "入手：LEVEL-8 最奥。取るとダンジョンの外へ出る。ほかの回収を済ませてから取る。",
        obtain: "LEVEL-8 最奥",
        area: "トライフォース"
      },
      {
        id: "q1-map-9",
        name: "LEVEL-9 地図",
        detail: "入手：LEVEL-9。ダンジョンの部屋の配置が表示される。",
        obtain: "LEVEL-9",
        area: "地図・コンパス"
      },
      {
        id: "q1-red-ring",
        name: "レッドリング",
        detail: "入手：LEVEL-9 デスマウンテン 地下室。受けるダメージ4分の1。",
        obtain: "LEVEL-9 デスマウンテン 地下室。",
        area: "装備・道具"
      },
      {
        id: "q1-silver-arrow",
        name: "シルバーの矢",
        detail: "入手：LEVEL-9 デスマウンテン 地下室。ガノンにとどめを刺すのに必須。",
        obtain: "LEVEL-9 デスマウンテン 地下室。",
        area: "装備・道具"
      }
    ]
  },
  q2Items: {
    title: "裏ゼルダ：アイテム回収チェック",
    lead: "装備・道具（ZeldaCollectionの22項目＋バクダン・マジカルシールド・エサ・命の水）、ハートの器13個、トライフォース8つ、地図・コンパス。入手カードにチェックすると「入手済み」になります。",
    items: [
      {
        id: "q2-wood-sword",
        name: "木の剣（ソード）",
        detail: "入手：H8 スタート画面の洞窟（地上）。攻撃の基本。",
        obtain: "H8 スタート画面の洞窟。",
        area: "装備・道具"
      },
      {
        id: "q2-white-sword",
        name: "ホワイトソード",
        detail: "入手：A11 滝の上の洞窟。ハートの器5個以上（地上）。攻撃力2倍。",
        obtain: "A11 滝の上の洞窟。ハートの器5個以上。",
        area: "装備・道具"
      },
      {
        id: "q2-magic-sword",
        name: "マジカルソード",
        detail: "入手：A10 山頂の岩をパワーブレスレットで動かした洞窟。ハートの器12個以上（地上）。最強の剣。",
        obtain: "A10 山頂の岩をパワーブレスレットで動かした洞窟。ハートの器12個以上。",
        area: "装備・道具"
      },
      {
        id: "q2-bracelet",
        name: "パワーブレスレット",
        detail: "入手：C5 アモス像の右上の下（地上）。裏では手紙・LEVEL-4・マジカルソードに必要。",
        obtain: "C5 アモス像の右上の下。",
        area: "装備・道具"
      },
      {
        id: "q2-letter",
        name: "手紙",
        detail: "入手：B2 一番左の岩をパワーブレスレットで押した洞窟（地上）。薬屋で命の水を買えるようになる。",
        obtain: "B2 一番左の岩をパワーブレスレットで押した洞窟。",
        area: "装備・道具"
      },
      {
        id: "q2-blue-candle",
        name: "青いロウソク",
        detail: "入手：G7 ショップ 60ルピー。1画面1回まで木を燃やせる。",
        obtain: "G7 ショップ 60ルピー。",
        area: "装備・道具"
      },
      {
        id: "q2-arrows",
        name: "矢",
        detail: "入手：C6 ショップ 80ルピー（E5・E11・G16でも販売）。弓はLEVEL-5。先に買っておける。",
        obtain: "C6 ショップ 80ルピー（E5・E11・G16でも販売）。",
        area: "装備・道具"
      },
      {
        id: "q2-blue-ring",
        name: "ブルーリング",
        detail: "入手：A16 隠しショップ 250ルピー。B16の北の壁をすり抜ける。受けるダメージ半分。",
        obtain: "A16 隠しショップ 250ルピー。B16の北の壁をすり抜ける。",
        area: "装備・道具"
      },
      {
        id: "q2-boomerang",
        name: "ブーメラン",
        detail: "入手：LEVEL-1（E型）入口のすぐ東の部屋。敵を止める。",
        obtain: "LEVEL-1（E型）入口のすぐ東の部屋。",
        area: "装備・道具"
      },
      {
        id: "q2-recorder",
        name: "笛（リコーダー）",
        detail: "入手：LEVEL-2（A型）偽の壁の先の地下室。裏では隠しハート・LEVEL-3・LEVEL-6の入口に必要。",
        obtain: "LEVEL-2（A型）偽の壁の先の地下室。",
        area: "装備・道具"
      },
      {
        id: "q2-magic-boomerang",
        name: "マジカルブーメラン",
        detail: "入手：LEVEL-3（L型）グランブルの先の部屋。飛距離が伸びたブーメラン。",
        obtain: "LEVEL-3（L型）グランブルの先の部屋。",
        area: "装備・道具"
      },
      {
        id: "q2-raft",
        name: "いかだ",
        detail: "入手：LEVEL-4（D型）トライフォースの部屋の北、偽の壁の先。LEVEL-5とC16のハートに必要。",
        obtain: "LEVEL-4（D型）トライフォースの部屋の北、偽の壁の先。",
        area: "装備・道具"
      },
      {
        id: "q2-book",
        name: "魔法の書（バイブル）",
        detail: "入手：LEVEL-4（D型）アクアメンタスの先の地下室。裏では杖より先に手に入る。",
        obtain: "LEVEL-4（D型）アクアメンタスの先の地下室。",
        area: "装備・道具"
      },
      {
        id: "q2-bow",
        name: "弓",
        detail: "入手：LEVEL-5（Z型）地下室。矢を買っておくこと。",
        obtain: "LEVEL-5（Z型）地下室。",
        area: "装備・道具"
      },
      {
        id: "q2-ladder",
        name: "はしご",
        detail: "入手：LEVEL-6 地下室。LEVEL-7・LEVEL-8・F16のハートに必要。",
        obtain: "LEVEL-6 地下室。",
        area: "装備・道具"
      },
      {
        id: "q2-red-candle",
        name: "赤いロウソク",
        detail: "入手：LEVEL-7（渦巻き）地下室。同じ画面で何度でも使える。",
        obtain: "LEVEL-7（渦巻き）地下室。",
        area: "装備・道具"
      },
      {
        id: "q2-rod",
        name: "魔法の杖（マジカルロッド）",
        detail: "入手：LEVEL-8（大渦巻き）地下室。魔法の書と合わせて炎が出る。",
        obtain: "LEVEL-8（大渦巻き）地下室。",
        area: "装備・道具"
      },
      {
        id: "q2-magic-key",
        name: "マジカルキー",
        detail: "入手：LEVEL-8 グランブルの先、地下室。カギ扉を何度でも開けられる。",
        obtain: "LEVEL-8 グランブルの先、地下室。",
        area: "装備・道具"
      },
      {
        id: "q2-red-ring",
        name: "レッドリング",
        detail: "入手：LEVEL-9 ガノンの頭 地下室。受けるダメージ4分の1。",
        obtain: "LEVEL-9 ガノンの頭 地下室。",
        area: "装備・道具"
      },
      {
        id: "q2-silver-arrow",
        name: "シルバーの矢",
        detail: "入手：LEVEL-9 ガノンの頭 地下室。ガノンにとどめを刺すのに必須。",
        obtain: "LEVEL-9 ガノンの頭 地下室。",
        area: "装備・道具"
      },
      {
        id: "q2-bomb-up-1",
        name: "ボム所持数アップ1（12個）",
        detail: "入手：LEVEL-4 魔法の書の部屋の北、偽の壁の先の老人に100ルピー。バクダンの最大数が4個増える。",
        obtain: "LEVEL-4 魔法の書の部屋の北、偽の壁の先の老人に100ルピー。",
        area: "装備・道具"
      },
      {
        id: "q2-bomb-up-2",
        name: "ボム所持数アップ2（16個）",
        detail: "入手：LEVEL-8 ボス部屋の下のルートで老人に100ルピー。バクダンの最大数が16個になる。",
        obtain: "LEVEL-8 ボス部屋の下のルートで老人に100ルピー。",
        area: "装備・道具"
      },
      {
        id: "q2-bombs",
        name: "バクダン（購入）",
        detail: "入手：C6 ショップ 20ルピー（4個）。※補助項目（ZCの52目標外）",
        obtain: "C6 ショップ 20ルピー（4個）。",
        area: "装備・道具"
      },
      {
        id: "q2-magic-shield",
        name: "マジカルシールド",
        detail: "入手：E7 隠しショップ 90ルピー。ライクライクに食べられると失う。※補助項目",
        obtain: "E7 隠しショップ 90ルピー。",
        area: "装備・道具"
      },
      {
        id: "q2-bait",
        name: "エサ",
        detail: "入手：A16 ショップ 60ルピー。LEVEL-3とLEVEL-8のグランブルに渡す（1個ずつ消費）。※補助項目",
        obtain: "A16 ショップ 60ルピー。",
        area: "装備・道具"
      },
      {
        id: "q2-potion",
        name: "命の水（薬）",
        detail: "入手：手紙を見せた後の薬屋。青40ルピー・赤68ルピー（ショップ）。裏のダンジョンでは必携。※補助項目",
        obtain: "手紙を見せた後の薬屋。青40ルピー・赤68ルピー。",
        area: "装備・道具"
      },
      {
        id: "q2-heart-c1",
        name: "ハートの器 C1（北西の墓場）",
        detail: "入手：地上 C1。中段の左から2番目の墓石を押す。洞窟でハートの器を選ぶ。",
        obtain: "地上 C1",
        area: "ハートの器"
      },
      {
        id: "q2-heart-a7",
        name: "ハートの器 A7（メガネ岩の東）",
        detail: "入手：地上 A7。笛を吹いて現れた階段の洞窟。ハートの器を選ぶ。",
        obtain: "地上 A7",
        area: "ハートの器"
      },
      {
        id: "q2-heart-d11",
        name: "ハートの器 D11（北東の砂漠）",
        detail: "入手：地上 D11。笛を吹いて現れた階段の洞窟。ハートの器を選ぶ。",
        obtain: "地上 D11",
        area: "ハートの器"
      },
      {
        id: "q2-heart-c16",
        name: "ハートの器 C16（北東の島）",
        detail: "入手：地上 C16。D16の桟橋からいかだで北へ。ハートの器を選ぶ。",
        obtain: "地上 C16",
        area: "ハートの器"
      },
      {
        id: "q2-heart-f16",
        name: "ハートの器 F16（東の海岸の足場）",
        detail: "入手：地上 F16。はしごで足場へ渡って拾う。",
        obtain: "地上 F16",
        area: "ハートの器"
      },
      {
        id: "q2-heart-l1",
        name: "ハートの器 LEVEL-1（アクアメンタス）",
        detail: "入手：LEVEL-1 ボス。ボスを倒すと出る。トライフォースより先に取る。",
        obtain: "LEVEL-1 ボス",
        area: "ハートの器"
      },
      {
        id: "q2-heart-l2",
        name: "ハートの器 LEVEL-2（グリオーク（2頭））",
        detail: "入手：LEVEL-2 ボス。ボスを倒すと出る。トライフォースより先に取る。",
        obtain: "LEVEL-2 ボス",
        area: "ハートの器"
      },
      {
        id: "q2-heart-l3",
        name: "ハートの器 LEVEL-3（ドドンゴ×3）",
        detail: "入手：LEVEL-3 ボス。ボスを倒すと出る。トライフォースより先に取る。",
        obtain: "LEVEL-3 ボス",
        area: "ハートの器"
      },
      {
        id: "q2-heart-l4",
        name: "ハートの器 LEVEL-4（ディグドガー（3体に分裂））",
        detail: "入手：LEVEL-4 ボス。ボスを倒すと出る。トライフォースより先に取る。",
        obtain: "LEVEL-4 ボス",
        area: "ハートの器"
      },
      {
        id: "q2-heart-l5",
        name: "ハートの器 LEVEL-5（グリオーク（3頭））",
        detail: "入手：LEVEL-5 ボス。ボスを倒すと出る。トライフォースより先に取る。",
        obtain: "LEVEL-5 ボス",
        area: "ハートの器"
      },
      {
        id: "q2-heart-l6",
        name: "ハートの器 LEVEL-6（ゴーマ（ブルー））",
        detail: "入手：LEVEL-6 ボス。ボスを倒すと出る。トライフォースより先に取る。",
        obtain: "LEVEL-6 ボス",
        area: "ハートの器"
      },
      {
        id: "q2-heart-l7",
        name: "ハートの器 LEVEL-7（グリオーク（4頭））",
        detail: "入手：LEVEL-7 ボス。ボスを倒すと出る。トライフォースより先に取る。",
        obtain: "LEVEL-7 ボス",
        area: "ハートの器"
      },
      {
        id: "q2-heart-l8",
        name: "ハートの器 LEVEL-8（ドドンゴ×3）",
        detail: "入手：LEVEL-8 ボス。ボスを倒すと出る。トライフォースより先に取る。",
        obtain: "LEVEL-8 ボス",
        area: "ハートの器"
      },
      {
        id: "q2-triforce-1",
        name: "トライフォースのかけら 1",
        detail: "入手：LEVEL-1 最奥。取るとダンジョンの外へ出る。ほかの回収を済ませてから取る。",
        obtain: "LEVEL-1 最奥",
        area: "トライフォース"
      },
      {
        id: "q2-triforce-2",
        name: "トライフォースのかけら 2",
        detail: "入手：LEVEL-2 最奥。取るとダンジョンの外へ出る。ほかの回収を済ませてから取る。",
        obtain: "LEVEL-2 最奥",
        area: "トライフォース"
      },
      {
        id: "q2-triforce-3",
        name: "トライフォースのかけら 3",
        detail: "入手：LEVEL-3 最奥。取るとダンジョンの外へ出る。ほかの回収を済ませてから取る。",
        obtain: "LEVEL-3 最奥",
        area: "トライフォース"
      },
      {
        id: "q2-triforce-4",
        name: "トライフォースのかけら 4",
        detail: "入手：LEVEL-4 最奥。取るとダンジョンの外へ出る。ほかの回収を済ませてから取る。",
        obtain: "LEVEL-4 最奥",
        area: "トライフォース"
      },
      {
        id: "q2-triforce-5",
        name: "トライフォースのかけら 5",
        detail: "入手：LEVEL-5 最奥。取るとダンジョンの外へ出る。ほかの回収を済ませてから取る。",
        obtain: "LEVEL-5 最奥",
        area: "トライフォース"
      },
      {
        id: "q2-triforce-6",
        name: "トライフォースのかけら 6",
        detail: "入手：LEVEL-6 最奥。取るとダンジョンの外へ出る。ほかの回収を済ませてから取る。",
        obtain: "LEVEL-6 最奥",
        area: "トライフォース"
      },
      {
        id: "q2-triforce-7",
        name: "トライフォースのかけら 7",
        detail: "入手：LEVEL-7 最奥。取るとダンジョンの外へ出る。ほかの回収を済ませてから取る。",
        obtain: "LEVEL-7 最奥",
        area: "トライフォース"
      },
      {
        id: "q2-triforce-8",
        name: "トライフォースのかけら 8",
        detail: "入手：LEVEL-8 最奥。取るとダンジョンの外へ出る。ほかの回収を済ませてから取る。",
        obtain: "LEVEL-8 最奥",
        area: "トライフォース"
      },
      {
        id: "q2-map-1",
        name: "LEVEL-1 地図",
        detail: "入手：LEVEL-1。ダンジョンの部屋の配置が表示される。",
        obtain: "LEVEL-1",
        area: "地図・コンパス"
      },
      {
        id: "q2-compass-1",
        name: "LEVEL-1 コンパス",
        detail: "入手：LEVEL-1。トライフォース（LEVEL-9はガノン）の位置が点滅する。",
        obtain: "LEVEL-1",
        area: "地図・コンパス"
      },
      {
        id: "q2-map-2",
        name: "LEVEL-2 地図",
        detail: "入手：LEVEL-2。ダンジョンの部屋の配置が表示される。",
        obtain: "LEVEL-2",
        area: "地図・コンパス"
      },
      {
        id: "q2-compass-2",
        name: "LEVEL-2 コンパス",
        detail: "入手：LEVEL-2。トライフォース（LEVEL-9はガノン）の位置が点滅する。",
        obtain: "LEVEL-2",
        area: "地図・コンパス"
      },
      {
        id: "q2-map-3",
        name: "LEVEL-3 地図",
        detail: "入手：LEVEL-3。ダンジョンの部屋の配置が表示される。",
        obtain: "LEVEL-3",
        area: "地図・コンパス"
      },
      {
        id: "q2-compass-3",
        name: "LEVEL-3 コンパス",
        detail: "入手：LEVEL-3。トライフォース（LEVEL-9はガノン）の位置が点滅する。",
        obtain: "LEVEL-3",
        area: "地図・コンパス"
      },
      {
        id: "q2-map-4",
        name: "LEVEL-4 地図",
        detail: "入手：LEVEL-4。ダンジョンの部屋の配置が表示される。",
        obtain: "LEVEL-4",
        area: "地図・コンパス"
      },
      {
        id: "q2-compass-4",
        name: "LEVEL-4 コンパス",
        detail: "入手：LEVEL-4。トライフォース（LEVEL-9はガノン）の位置が点滅する。",
        obtain: "LEVEL-4",
        area: "地図・コンパス"
      },
      {
        id: "q2-map-5",
        name: "LEVEL-5 地図",
        detail: "入手：LEVEL-5。ダンジョンの部屋の配置が表示される。",
        obtain: "LEVEL-5",
        area: "地図・コンパス"
      },
      {
        id: "q2-compass-5",
        name: "LEVEL-5 コンパス",
        detail: "入手：LEVEL-5。トライフォース（LEVEL-9はガノン）の位置が点滅する。",
        obtain: "LEVEL-5",
        area: "地図・コンパス"
      },
      {
        id: "q2-map-6",
        name: "LEVEL-6 地図",
        detail: "入手：LEVEL-6。ダンジョンの部屋の配置が表示される。",
        obtain: "LEVEL-6",
        area: "地図・コンパス"
      },
      {
        id: "q2-compass-6",
        name: "LEVEL-6 コンパス",
        detail: "入手：LEVEL-6。トライフォース（LEVEL-9はガノン）の位置が点滅する。",
        obtain: "LEVEL-6",
        area: "地図・コンパス"
      },
      {
        id: "q2-map-7",
        name: "LEVEL-7 地図",
        detail: "入手：LEVEL-7。ダンジョンの部屋の配置が表示される。",
        obtain: "LEVEL-7",
        area: "地図・コンパス"
      },
      {
        id: "q2-compass-7",
        name: "LEVEL-7 コンパス",
        detail: "入手：LEVEL-7。トライフォース（LEVEL-9はガノン）の位置が点滅する。",
        obtain: "LEVEL-7",
        area: "地図・コンパス"
      },
      {
        id: "q2-map-8",
        name: "LEVEL-8 地図",
        detail: "入手：LEVEL-8。ダンジョンの部屋の配置が表示される。",
        obtain: "LEVEL-8",
        area: "地図・コンパス"
      },
      {
        id: "q2-compass-8",
        name: "LEVEL-8 コンパス",
        detail: "入手：LEVEL-8。トライフォース（LEVEL-9はガノン）の位置が点滅する。",
        obtain: "LEVEL-8",
        area: "地図・コンパス"
      },
      {
        id: "q2-map-9",
        name: "LEVEL-9 地図",
        detail: "入手：LEVEL-9。ダンジョンの部屋の配置が表示される。",
        obtain: "LEVEL-9",
        area: "地図・コンパス"
      },
      {
        id: "q2-compass-9",
        name: "LEVEL-9 コンパス",
        detail: "入手：LEVEL-9。トライフォース（LEVEL-9はガノン）の位置が点滅する。",
        obtain: "LEVEL-9",
        area: "地図・コンパス"
      }
    ]
  },
  shops: {
    title: "ショップ・洞窟（表裏）",
    lead: "ZeldaCollectionのショップ・薬屋・ワープ・妖精の泉。価格はZeldaCollection／RJHarrison／PixelGuidesで照合。",
    items: [
      {
        id: "zc-q1-shop-G7",
        name: "表 G7 ショップ",
        detail: "マジカルシールド: 160ルピー・青いロウソク: 60ルピー・カギ: 100ルピー。入口は開いている。",
        area: "表：ショップ",
        obtain: "G7"
      },
      {
        id: "zc-q1-shop-F15",
        name: "表 F15 ショップ",
        detail: "マジカルシールド: 160ルピー・青いロウソク: 60ルピー・カギ: 100ルピー。入口は開いている。",
        area: "表：ショップ",
        obtain: "F15"
      },
      {
        id: "zc-q1-shop-A13",
        name: "表 A13 ショップ",
        detail: "マジカルシールド: 160ルピー・青いロウソク: 60ルピー・カギ: 100ルピー。入口は開いている。",
        area: "表：ショップ",
        obtain: "A13"
      },
      {
        id: "zc-q1-shop-E11",
        name: "表 E11 ショップ",
        detail: "マジカルシールド: 130ルピー・バクダン4個: 20ルピー・矢: 80ルピー。入口は開いている。",
        area: "表：ショップ",
        obtain: "E11"
      },
      {
        id: "zc-q1-shop-G16",
        name: "表 G16 ショップ",
        detail: "マジカルシールド: 130ルピー・バクダン4個: 20ルピー・矢: 80ルピー。入口は開いている。",
        area: "表：ショップ",
        obtain: "G16"
      },
      {
        id: "zc-q1-shop-C6",
        name: "表 C6 ショップ",
        detail: "マジカルシールド: 130ルピー・バクダン4個: 20ルピー・矢: 80ルピー。入口は開いている。",
        area: "表：ショップ",
        obtain: "C6"
      },
      {
        id: "zc-q1-shop-E5",
        name: "表 E5 ショップ",
        detail: "マジカルシールド: 130ルピー・バクダン4個: 20ルピー・矢: 80ルピー。入口は開いている。",
        area: "表：ショップ",
        obtain: "E5"
      },
      {
        id: "zc-q1-shop-E7",
        name: "表 E7 ショップ",
        detail: "マジカルシールド: 90ルピー・エサ: 100ルピー・ハート: 10ルピー。木を燃やして入口を出す。",
        area: "表：ショップ",
        obtain: "E7"
      },
      {
        id: "zc-q1-shop-E14",
        name: "表 E14 ショップ",
        detail: "マジカルシールド: 90ルピー・エサ: 100ルピー・ハート: 10ルピー。木を燃やして入口を出す。",
        area: "表：ショップ",
        obtain: "E14"
      },
      {
        id: "zc-q1-shop-C7",
        name: "表 C7 ショップ",
        detail: "マジカルシールド: 90ルピー・エサ: 100ルピー・ハート: 10ルピー。北の岩壁をバクダンで爆破。",
        area: "表：ショップ",
        obtain: "C7"
      },
      {
        id: "zc-q1-shop-B3",
        name: "表 B3 ショップ",
        detail: "マジカルシールド: 90ルピー・エサ: 100ルピー・ハート: 10ルピー。北の岩壁をバクダンで爆破。",
        area: "表：ショップ",
        obtain: "B3"
      },
      {
        id: "zc-q1-shop-D5",
        name: "表 D5 ショップ",
        detail: "ブルーリング: 250ルピー・カギ: 80ルピー・エサ: 60ルピー。上段中央のアモスに触れる。",
        area: "表：ショップ",
        obtain: "D5"
      },
      {
        id: "zc-q1-potion-A5",
        name: "表 A5 薬屋",
        detail: "手紙を見せると、青い命の水40ルピー・赤い命の水68ルピー。入口は開いている。",
        area: "表：薬屋",
        obtain: "A5"
      },
      {
        id: "zc-q1-potion-A14",
        name: "表 A14 薬屋",
        detail: "手紙を見せると、青い命の水40ルピー・赤い命の水68ルピー。バクダンで入口を出す。",
        area: "表：薬屋",
        obtain: "A14"
      },
      {
        id: "zc-q1-potion-C8",
        name: "表 C8 薬屋",
        detail: "手紙を見せると、青い命の水40ルピー・赤い命の水68ルピー。バクダンで入口を出す。",
        area: "表：薬屋",
        obtain: "C8"
      },
      {
        id: "zc-q1-potion-D4",
        name: "表 D4 薬屋",
        detail: "手紙を見せると、青い命の水40ルピー・赤い命の水68ルピー。バクダンで入口を出す。",
        area: "表：薬屋",
        obtain: "D4"
      },
      {
        id: "zc-q1-potion-E12",
        name: "表 E12 薬屋",
        detail: "手紙を見せると、青い命の水40ルピー・赤い命の水68ルピー。ロウソクで入口を出す。",
        area: "表：薬屋",
        obtain: "E12"
      },
      {
        id: "zc-q1-potion-G5",
        name: "表 G5 薬屋",
        detail: "手紙を見せると、青い命の水40ルピー・赤い命の水68ルピー。入口は開いている。",
        area: "表：薬屋",
        obtain: "G5"
      },
      {
        id: "zc-q1-potion-H9",
        name: "表 H9 薬屋",
        detail: "手紙を見せると、青い命の水40ルピー・赤い命の水68ルピー。ロウソクで入口を出す。",
        area: "表：薬屋",
        obtain: "H9"
      },
      {
        id: "zc-q1-fairy-E4",
        name: "表 E4 妖精の泉",
        detail: "近づくと妖精がハートを全回復してくれる。無料。",
        area: "表：妖精の泉",
        obtain: "E4"
      },
      {
        id: "zc-q1-fairy-D10",
        name: "表 D10 妖精の泉",
        detail: "近づくと妖精がハートを全回復してくれる。無料。",
        area: "表：妖精の泉",
        obtain: "D10"
      },
      {
        id: "zc-q1-warp-H10",
        name: "表 H10 ワープ",
        detail: "パワーブレスレットで岩を動かす。行き先：左: B14, 中: C4, 右: E10",
        area: "表：ワープ",
        obtain: "H10"
      },
      {
        id: "zc-q1-warp-B14",
        name: "表 B14 ワープ",
        detail: "パワーブレスレットで岩を動かす。行き先：左: C4, 中: E10, 右: H10",
        area: "表：ワープ",
        obtain: "B14"
      },
      {
        id: "zc-q1-warp-C4",
        name: "表 C4 ワープ",
        detail: "パワーブレスレットで岩を動かす。行き先：左: E10, 中: H10, 右: B14",
        area: "表：ワープ",
        obtain: "C4"
      },
      {
        id: "zc-q1-warp-E10",
        name: "表 E10 ワープ",
        detail: "パワーブレスレットで岩を動かす。行き先：左: H10, 中: B14, 右: C4",
        area: "表：ワープ",
        obtain: "E10"
      },
      {
        id: "zc-q2-shop-G7",
        name: "裏 G7 ショップ",
        detail: "マジカルシールド: 160ルピー・青いロウソク: 60ルピー・カギ: 100ルピー。入口は開いている。",
        area: "裏：ショップ",
        obtain: "G7"
      },
      {
        id: "zc-q2-shop-F15",
        name: "裏 F15 ショップ",
        detail: "マジカルシールド: 160ルピー・青いロウソク: 60ルピー・カギ: 100ルピー。入口は開いている。",
        area: "裏：ショップ",
        obtain: "F15"
      },
      {
        id: "zc-q2-shop-A13",
        name: "裏 A13 ショップ",
        detail: "マジカルシールド: 160ルピー・青いロウソク: 60ルピー・カギ: 100ルピー。入口は開いている。",
        area: "裏：ショップ",
        obtain: "A13"
      },
      {
        id: "zc-q2-shop-E11",
        name: "裏 E11 ショップ",
        detail: "マジカルシールド: 130ルピー・バクダン4個: 20ルピー・矢: 80ルピー。入口は開いている。",
        area: "裏：ショップ",
        obtain: "E11"
      },
      {
        id: "zc-q2-shop-G16",
        name: "裏 G16 ショップ",
        detail: "マジカルシールド: 130ルピー・バクダン4個: 20ルピー・矢: 80ルピー。入口は開いている。",
        area: "裏：ショップ",
        obtain: "G16"
      },
      {
        id: "zc-q2-shop-C6",
        name: "裏 C6 ショップ",
        detail: "マジカルシールド: 130ルピー・バクダン4個: 20ルピー・矢: 80ルピー。入口は開いている。",
        area: "裏：ショップ",
        obtain: "C6"
      },
      {
        id: "zc-q2-shop-E5",
        name: "裏 E5 ショップ",
        detail: "マジカルシールド: 130ルピー・バクダン4個: 20ルピー・矢: 80ルピー。入口は開いている。",
        area: "裏：ショップ",
        obtain: "E5"
      },
      {
        id: "zc-q2-shop-E7",
        name: "裏 E7 ショップ",
        detail: "マジカルシールド: 90ルピー・エサ: 100ルピー・ハート: 10ルピー。木を燃やして入口を出す。",
        area: "裏：ショップ",
        obtain: "E7"
      },
      {
        id: "zc-q2-shop-E14",
        name: "裏 E14 ショップ",
        detail: "マジカルシールド: 90ルピー・エサ: 100ルピー・ハート: 10ルピー。木を燃やして入口を出す。",
        area: "裏：ショップ",
        obtain: "E14"
      },
      {
        id: "zc-q2-shop-C7",
        name: "裏 C7 ショップ",
        detail: "マジカルシールド: 90ルピー・エサ: 100ルピー・ハート: 10ルピー。北の岩壁をバクダンで爆破。",
        area: "裏：ショップ",
        obtain: "C7"
      },
      {
        id: "zc-q2-shop-B3",
        name: "裏 B3 ショップ",
        detail: "マジカルシールド: 90ルピー・エサ: 100ルピー・ハート: 10ルピー。北の岩壁をバクダンで爆破。",
        area: "裏：ショップ",
        obtain: "B3"
      },
      {
        id: "zc-q2-shop-A16",
        name: "裏 A16 ショップ",
        detail: "ブルーリング: 250ルピー・カギ: 80ルピー・エサ: 60ルピー。B16から北の壁をすり抜ける。",
        area: "裏：ショップ",
        obtain: "A16"
      },
      {
        id: "zc-q2-shop-A15",
        name: "裏 A15 ショップ",
        detail: "マジカルシールド: 160ルピー・青いロウソク: 60ルピー・カギ: 100ルピー。入口は開いている。",
        area: "裏：ショップ",
        obtain: "A15"
      },
      {
        id: "zc-q2-shop-B6",
        name: "裏 B6 ショップ",
        detail: "マジカルシールド: 160ルピー・青いロウソク: 60ルピー・カギ: 100ルピー。北の岩壁をバクダンで爆破。",
        area: "裏：ショップ",
        obtain: "B6"
      },
      {
        id: "zc-q2-shop-H5",
        name: "裏 H5 ショップ",
        detail: "マジカルシールド: 160ルピー・青いロウソク: 60ルピー・カギ: 100ルピー。入口は開いている。",
        area: "裏：ショップ",
        obtain: "H5"
      },
      {
        id: "zc-q2-potion-A3",
        name: "裏 A3 薬屋",
        detail: "手紙を見せると、青い命の水40ルピー・赤い命の水68ルピー。バクダンで入口を出す。",
        area: "裏：薬屋",
        obtain: "A3"
      },
      {
        id: "zc-q2-potion-A5",
        name: "裏 A5 薬屋",
        detail: "手紙を見せると、青い命の水40ルピー・赤い命の水68ルピー。入口は開いている。",
        area: "裏：薬屋",
        obtain: "A5"
      },
      {
        id: "zc-q2-potion-A14",
        name: "裏 A14 薬屋",
        detail: "手紙を見せると、青い命の水40ルピー・赤い命の水68ルピー。バクダンで入口を出す。",
        area: "裏：薬屋",
        obtain: "A14"
      },
      {
        id: "zc-q2-potion-B9",
        name: "裏 B9 薬屋",
        detail: "手紙を見せると、青い命の水40ルピー・赤い命の水68ルピー。バクダンで入口を出す。",
        area: "裏：薬屋",
        obtain: "B9"
      },
      {
        id: "zc-q2-potion-C10",
        name: "裏 C10 薬屋",
        detail: "手紙を見せると、青い命の水40ルピー・赤い命の水68ルピー。入口は開いている。",
        area: "裏：薬屋",
        obtain: "C10"
      },
      {
        id: "zc-q2-potion-D4",
        name: "裏 D4 薬屋",
        detail: "手紙を見せると、青い命の水40ルピー・赤い命の水68ルピー。バクダンで入口を出す。",
        area: "裏：薬屋",
        obtain: "D4"
      },
      {
        id: "zc-q2-potion-E12",
        name: "裏 E12 薬屋",
        detail: "手紙を見せると、青い命の水40ルピー・赤い命の水68ルピー。ロウソクで入口を出す。",
        area: "裏：薬屋",
        obtain: "E12"
      },
      {
        id: "zc-q2-potion-G5",
        name: "裏 G5 薬屋",
        detail: "手紙を見せると、青い命の水40ルピー・赤い命の水68ルピー。入口は開いている。",
        area: "裏：薬屋",
        obtain: "G5"
      },
      {
        id: "zc-q2-potion-H9",
        name: "裏 H9 薬屋",
        detail: "手紙を見せると、青い命の水40ルピー・赤い命の水68ルピー。ロウソクで入口を出す。",
        area: "裏：薬屋",
        obtain: "H9"
      },
      {
        id: "zc-q2-fairy-E4",
        name: "裏 E4 妖精の泉",
        detail: "近づくと妖精がハートを全回復してくれる。無料。",
        area: "裏：妖精の泉",
        obtain: "E4"
      },
      {
        id: "zc-q2-fairy-D10",
        name: "裏 D10 妖精の泉",
        detail: "近づくと妖精がハートを全回復してくれる。無料。",
        area: "裏：妖精の泉",
        obtain: "D10"
      },
      {
        id: "zc-q2-fairy-A12",
        name: "裏 A12 妖精の泉",
        detail: "近づくと妖精がハートを全回復してくれる。無料。",
        area: "裏：妖精の泉",
        obtain: "A12"
      },
      {
        id: "zc-q2-warp-H10",
        name: "裏 H10 ワープ",
        detail: "パワーブレスレットで岩を動かす。行き先：左: B14, 中: C4, 右: E10",
        area: "裏：ワープ",
        obtain: "H10"
      },
      {
        id: "zc-q2-warp-B14",
        name: "裏 B14 ワープ",
        detail: "パワーブレスレットで岩を動かす。行き先：左: C4, 中: E10, 右: H10",
        area: "裏：ワープ",
        obtain: "B14"
      },
      {
        id: "zc-q2-warp-C4",
        name: "裏 C4 ワープ",
        detail: "パワーブレスレットで岩を動かす。行き先：左: E10, 中: H10, 右: B14",
        area: "裏：ワープ",
        obtain: "C4"
      },
      {
        id: "zc-q2-warp-E10",
        name: "裏 E10 ワープ",
        detail: "パワーブレスレットで岩を動かす。行き先：左: H10, 中: B14, 右: C4",
        area: "裏：ワープ",
        obtain: "E10"
      }
    ]
  }
};

globalThis.CATALOGS = CATALOGS;
