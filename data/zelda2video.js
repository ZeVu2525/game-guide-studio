// リンクの冒険（動画ルート）の同梱チャート。ディスクシステム版のノーデス全クリアの順番に沿った一本道。
// 通常版のチャート（zelda2）とは別のゲームとして一覧に足す。
(function (root, factory) {
  const pack = factory();
  if (typeof module === "object" && module.exports) module.exports = pack;
  root.ZELDA2_VIDEO_PACK = pack;
  if (!Array.isArray(root.BUNDLED_GAMES)) root.BUNDLED_GAMES = [];
  if (!root.BUNDLED_GAMES.some(function (item) { return item && item.game && item.game.id === pack.game.id; })) {
    root.BUNDLED_GAMES.push(pack);
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function text(html) {
    return { type: "text", html: html };
  }

  function tips(paragraphs) {
    return {
      type: "container",
      bg: "#e5f4ff",
      border: "#1677a8",
      pad: 12,
      children: [{ type: "text", html: "<b>TIPS</b>" }].concat(paragraphs.map(text))
    };
  }

  function list(heading, items, numbered) {
    const block = { type: "list", heading: heading, items: items };
    if (numbered === true) block.numbered = true;
    return block;
  }

  function table(rows) {
    return {
      type: "table",
      rows: rows.map(function (row) {
        return { cells: row.map(function (cell) { return { text: cell }; }) };
      })
    };
  }

  function card(spec) {
    const flags = spec.flags || [spec.flag];
    const item = {
      id: spec.id,
      flag: spec.flag,
      flags: flags,
      title: spec.title,
      detail: spec.detail,
      section: spec.section
    };
    if (spec.location) item.location = spec.location;
    if (spec.deadline) item.deadline = spec.deadline;
    if (spec.quest) item.quest = spec.quest;
    if (spec.trophy) item.trophy = spec.trophy;
    if (spec.items) item.items = spec.items;
    if (spec.enemies) item.enemies = spec.enemies;
    if (spec.enemyNote) item.enemyNote = spec.enemyNote;
    if (spec.blocks) item.blocks = spec.blocks;
    if (spec.map) item.map = spec.map;
    return item;
  }

  function got(id) {
    return [{ id: id, qty: 1 }];
  }

  function segments(prefix, count, label) {
    const letters = "abcdefghijklmnopqrstuvwxyz";
    const out = [];
    for (let i = 0; i < count; i += 1) out.push({ id: prefix + "-" + letters.charAt(i), label: label + " " + letters.charAt(i).toUpperCase() });
    return out;
  }

  const beforeCrystal = "クリスタルを石像にはめると、この神殿は崩れて入れなくなる。取り残しがないか確かめてからはめる。";

  const route = {
    main: [
      {
        chapterId: "z2v-01",
        title: "北の神殿とラウル",
        sections: [
          { id: "z2v-01-start", map: "z2-west", title: "北の神殿から出発", note: "最初の戦闘で攻撃を2にする。" },
          { id: "z2v-01-rauru", map: "z2-west", title: "ラウルの町", note: "最初の魔法はシールド。" },
          { id: "z2v-01-heart", map: "z2-west", title: "パラパ砂漠", note: "第1神殿の前にハートの器を取る。" }
        ],
        items: [
          card({
            id: "z2v-01-start",
            flag: "story",
            title: "北の神殿を出て森で戦う",
            detail: "神殿の南の森の戦闘マスで敵を倒し、最初のレベルアップで攻撃を上げる。",
            section: "z2v-01-start",
            location: "北の神殿の南の森",
            map: "z2-west",
            blocks: [
              text("名前を登録して始めると、眠っているゼルダの北の神殿の前から出発します。すぐ南の森の戦闘マスに入り、敵を倒して経験値を貯めます。"),
              text("最初のレベルアップは攻撃（ATTACK）を選びます。攻撃2になったら、そのまま南のラウルの町へ向かいます。")
            ]
          }),
          card({
            id: "z2v-01-shield",
            flag: "item",
            title: "シールドを教わる",
            detail: "ラウルの町の家の地下にいる魔術師から、シールドを教わる。",
            section: "z2v-01-rauru",
            location: "ラウルの町",
            items: got("z2-spell-shield"),
            map: "z2-town-rauru-c",
            blocks: [
              text("町の人の話を聞きながら東へ進みます。女性の家に入り、奥の階段から地下へ降りると魔術師がいます。話しかけるとシールドを教えてくれます。"),
              tips(["シールドは受けるダメージを半分にします。序盤の戦闘や神殿の騎士戦で使います。"])
            ]
          }),
          card({
            id: "z2v-01-cave",
            flag: "story",
            title: "南の洞窟を抜けて砂漠へ",
            detail: "ラウルの南の森を通り、暗い洞窟をそのまま抜けてパラパ砂漠へ出る。",
            section: "z2v-01-heart",
            location: "ラウルの南",
            map: "z2-west",
            blocks: [
              text("町を出て南へ進みます。森の戦闘をこなしたら、山の洞窟に入ります。ローソクがないので中は暗いですが、まっすぐ右へ歩けば抜けられます。"),
              text("洞窟を出ると砂漠です。砂漠の戦闘マスでも経験値を稼げます。")
            ]
          }),
          card({
            id: "z2v-01-heart1",
            flag: "item",
            title: "ハートの器 1（ライフ5）",
            detail: "砂漠の西の水辺から柱を飛び移った先、石の門が並ぶ画面にある。",
            section: "z2v-01-heart",
            location: "パラパ砂漠の西",
            items: got("z2-heart-1"),
            map: "z2-west",
            blocks: [
              text("砂漠の西の端、水辺のマスに入ります。水の上の柱を順に飛び移って右へ進むと、石の門が並ぶ草地に出ます。門の間にハートの器があります。"),
              text("取るとライフのメモリが5つになります。このあと砂漠の戦闘で2回目のレベルアップがあり、魔力（MAGIC）を選んで魔力2にします。")
            ]
          })
        ]
      },
      {
        chapterId: "z2v-02",
        title: "第1神殿 パラパ砂漠",
        sections: [
          { id: "z2v-02-in", map: "z2-palace-1", title: "神殿の中", note: "ローソクを取り、生命と攻撃を上げる。" },
          { id: "z2v-02-boss", map: "z2-palace-1", title: "マズラ", note: "倒したらクリスタルをはめる。" }
        ],
        items: [
          card({
            id: "z2v-02-enter",
            flag: "story",
            title: "パラパ砂漠の神殿へ",
            detail: "砂漠の北の神殿に入り、エレベーターで下の階へ降りる。",
            section: "z2v-02-in",
            location: "パラパ砂漠の神殿",
            map: "z2-palace-1-a",
            blocks: [
              text("砂漠の北にある神殿へ入ります。入口から右へ進み、エレベーターで下の階へ降ります。"),
              text("中の戦闘でレベルアップしたら、生命（LIFE）を選んで生命2、次は攻撃を選んで攻撃3にします。")
            ]
          }),
          card({
            id: "z2v-02-candle",
            flag: "item",
            title: "ローソク",
            detail: "神殿の中でカギを拾いながら進み、台の上のローソクを取る。",
            section: "z2v-02-in",
            location: "パラパ砂漠の神殿",
            items: got("z2-candle"),
            map: "z2-palace-1-a",
            blocks: [
              text("カギを拾って扉を開けながら進み、台の上のローソクを取ります。これで暗い洞窟の中が見えるようになります。")
            ]
          }),
          card({
            id: "z2v-02-boss",
            flag: "battle",
            title: "マズラを倒す",
            detail: "神殿の奥の柱の部屋で、マズラの鉄球をよけながら斬る。",
            section: "z2v-02-boss",
            location: "パラパ砂漠の神殿",
            enemies: ["z2-enemy-mazura"],
            map: "z2-palace-1-d",
            blocks: [
              text("奥へ進む途中のレベルアップは魔力を選び、魔力3にします。赤い柱が並ぶ部屋に入るとマズラが出ます。鉄球の届かない間合いから近づき、しゃがみ斬りや頭へのジャンプ斬りで倒します。")
            ]
          }),
          card({
            id: "z2v-02-crystal",
            flag: "story",
            title: "1つ目のクリスタル",
            detail: "石像にクリスタルをはめる。もらえる経験値で生命を3にする。",
            section: "z2v-02-boss",
            location: "パラパ砂漠の神殿",
            map: "z2-palace-1-d",
            blocks: [
              text("奥の石像の上に立ってクリスタルをはめます。ここで入る経験値のレベルアップは生命を選び、攻撃3・魔力3・生命3に揃えます。"),
              text(beforeCrystal)
            ]
          })
        ]
      },
      {
        chapterId: "z2v-03",
        title: "女神像とルトの町",
        sections: [
          { id: "z2v-03-trophy", map: "z2-west", title: "タンタリ砂漠", note: "女神像とマジックの器を続けて取る。" },
          { id: "z2v-03-ruto", map: "z2-west", title: "ルトの町", note: "女神像を返してジャンプ。" }
        ],
        items: [
          card({
            id: "z2v-03-trophy",
            flag: "item",
            title: "女神像を取り戻す",
            detail: "神殿を出たら東の洞窟へ入り、溶岩のある洞窟の奥で女神像を取る。",
            section: "z2v-03-trophy",
            location: "タンタリ砂漠の洞窟",
            items: got("z2-trophy"),
            map: "z2-west",
            blocks: [
              text("神殿を出たら山沿いの洞窟に入ります。溶岩の穴が並ぶ洞窟を進み、奥にいる敵を倒して女神像を取ります。ローソクがあるので中が明るく見えます。")
            ]
          }),
          card({
            id: "z2v-03-magic1",
            flag: "item",
            title: "マジックの器 1（魔力5）",
            detail: "森を抜けた先の洞窟を通ってルトへ向かう途中、洞窟の中で拾う。",
            section: "z2v-03-trophy",
            location: "ルトへ抜ける洞窟",
            items: got("z2-magic-1"),
            map: "z2-west",
            blocks: [
              text("女神像の洞窟を出たら、草原と森を抜けて次の洞窟に入ります。中を右へ進む途中に赤いツボのマジックの器があり、取ると魔力のメモリが5つになります。"),
              text("洞窟を抜けた先の湖のほとりにルトの町があります。")
            ]
          }),
          card({
            id: "z2v-03-jump",
            flag: "item",
            title: "ジャンプを教わる",
            detail: "ルトの女性に女神像を返すと、家の地下の魔術師がジャンプを教えてくれる。",
            section: "z2v-03-ruto",
            location: "ルトの町",
            items: got("z2-spell-jump"),
            map: "z2-town-ruto-c",
            blocks: [
              text("町の右のほうの女性に女神像を渡すと、家に入れてもらえます。地下の魔術師に話すとジャンプを覚えます。")
            ]
          })
        ]
      },
      {
        chapterId: "z2v-04",
        title: "サリアとバグの手紙",
        sections: [
          { id: "z2v-04-road", map: "z2-west", title: "ルトの南の洞窟", note: "洞窟を抜けて川沿いにサリアへ。" },
          { id: "z2v-04-saria", map: "z2-west", title: "サリアの町", note: "鏡を返してライフ。" },
          { id: "z2v-04-bagu", map: "z2-west", title: "バグの家", note: "手紙だけもらい、跳ね橋はまだ渡らない。" }
        ],
        items: [
          card({
            id: "z2v-04-cave",
            flag: "story",
            title: "ルトの南の洞窟を抜ける",
            detail: "ルトから南の洞窟へ入り、右へ抜けて川の橋を渡りサリアへ行く。",
            section: "z2v-04-road",
            location: "ルトの南",
            map: "z2-west",
            blocks: [
              text("ルトを出て南の山の洞窟に入ります。中を右へ進んで抜けたら、沼と草原を南へ進み、川に架かる橋を渡ります。橋の先にサリアの町があります。")
            ]
          }),
          card({
            id: "z2v-04-life",
            flag: "item",
            title: "鏡を返してライフを教わる",
            detail: "空き家のテーブルの下の鏡を、家の前の女性に渡す。",
            section: "z2v-04-saria",
            location: "サリアの町",
            items: got("z2-spell-life"),
            map: "z2-town-saria-f",
            blocks: [
              text("町に入ったら、緑の家に入りテーブルの下を調べて鏡を取ります。家の前の女性に渡すと、地下の魔術師がライフを教えてくれます。"),
              text("町の東の跳ね橋の男は、まだ橋を下ろしてくれません。")
            ]
          }),
          card({
            id: "z2v-04-bagu",
            flag: "item",
            title: "バグから手紙をもらう",
            detail: "サリアから北の橋を渡り、森の中のバグの家で手紙をもらう。",
            section: "z2v-04-bagu",
            location: "サリアの北の森",
            items: got("z2-letter"),
            map: "z2-west",
            blocks: [
              text("町を出て北へ進み、川の橋を渡ります。森の中の一軒家がバグの家です。中のバグに話すと、跳ね橋の男に見せる手紙をもらえます。"),
              tips(["手紙はすぐには使いません。先に南の沼の第2神殿を終わらせてから、サリアの跳ね橋へ戻ります。"])
            ]
          })
        ]
      },
      {
        chapterId: "z2v-05",
        title: "第2神殿 ミドロ沼",
        sections: [
          { id: "z2v-05-road", map: "z2-west", title: "沼の神殿まで", note: "途中の洞窟で攻撃を4に。" },
          { id: "z2v-05-in", map: "z2-palace-2", title: "神殿の中", note: "聖なるグローブを取る。" },
          { id: "z2v-05-boss", map: "z2-palace-2", title: "ジャーマフェンサ", note: "倒したらクリスタルをはめる。" }
        ],
        items: [
          card({
            id: "z2v-05-road",
            flag: "story",
            title: "沼と洞窟を抜けて神殿へ",
            detail: "バグの家から南の沼地へ戻り、洞窟を通ってミドロ沼の神殿へ行く。",
            section: "z2v-05-road",
            location: "ミドロ沼",
            map: "z2-west",
            blocks: [
              text("バグの家から沼地を南へ進み、山の洞窟に入ります。中で経験値の袋を拾い、レベルアップは攻撃を選んで攻撃4にします。"),
              text("洞窟を出て沼を進むと、沼の中に緑の神殿があります。")
            ]
          }),
          card({
            id: "z2v-05-glove",
            flag: "item",
            title: "聖なるグローブ",
            detail: "神殿の中を進み、台の上の聖なるグローブを取る。",
            section: "z2v-05-in",
            location: "ミドロ沼の神殿",
            items: got("z2-glove"),
            map: "z2-palace-2-a",
            blocks: [
              text("エレベーターで下へ降りて進みます。途中のレベルアップは魔力を選んで魔力4にします。台の上の聖なるグローブを取ると、剣でブロックを壊せるようになります。"),
              text("グローブを取ったあとのレベルアップは生命を選び、生命4にします。")
            ]
          }),
          card({
            id: "z2v-05-boss",
            flag: "battle",
            title: "ジャーマフェンサを倒す",
            detail: "奥の柱の部屋で、馬から降りたジャーマフェンサの頭を狙う。",
            section: "z2v-05-boss",
            location: "ミドロ沼の神殿",
            enemies: ["z2-enemy-germa"],
            map: "z2-palace-2-f",
            blocks: [
              text("ブロックを壊しながら奥へ進むと、柱の並ぶ部屋でジャーマフェンサと戦います。ジャンプ斬りで頭を狙って倒します。")
            ]
          }),
          card({
            id: "z2v-05-crystal",
            flag: "story",
            title: "2つ目のクリスタル",
            detail: "石像にクリスタルをはめ、攻撃を5にする。",
            section: "z2v-05-boss",
            location: "ミドロ沼の神殿",
            map: "z2-palace-2-f",
            blocks: [
              text("クリスタルをはめたときのレベルアップは攻撃を選び、攻撃5にします。"),
              text(beforeCrystal)
            ]
          })
        ]
      },
      {
        chapterId: "z2v-06",
        title: "跳ね橋とデスマウンテン",
        sections: [
          { id: "z2v-06-bridge", map: "z2-west", title: "サリアの跳ね橋", note: "手紙を見せて橋を下ろしてもらう。" },
          { id: "z2v-06-cave", map: "z2-death", title: "デスマウンテンの洞窟", note: "ハンマーとマジックの器。" }
        ],
        items: [
          card({
            id: "z2v-06-bridge",
            flag: "story",
            title: "跳ね橋を架けてもらう",
            detail: "沼から北へ戻ってサリアに入り、東の家の男に手紙を見せる。",
            section: "z2v-06-bridge",
            location: "サリアの町",
            map: "z2-town-saria-b",
            blocks: [
              text("神殿を出たら沼を北へ戻り、橋を渡ってサリアへ入ります。町の東の家の男に話すと、バグの手紙を見て跳ね橋を下ろしてくれます。"),
              text("町の東から出て、デスマウンテンの洞窟へ向かいます。")
            ]
          }),
          card({
            id: "z2v-06-caves",
            flag: "story",
            title: "デスマウンテンの洞窟を抜ける",
            detail: "洞窟を順に抜けて山の奥へ進む。途中で魔力を5にする。",
            section: "z2v-06-cave",
            location: "デスマウンテン",
            map: "z2-death",
            blocks: [
              text("デスマウンテンは洞窟と山道がつながった迷路です。洞窟を順に抜けて奥へ進みます。途中のレベルアップは魔力を選び、魔力5にします。")
            ]
          }),
          card({
            id: "z2v-06-hammer",
            flag: "item",
            title: "ハンマー",
            detail: "赤い柱が並ぶ洞窟の奥で敵を倒し、ハンマーを取る。",
            section: "z2v-06-cave",
            location: "デスマウンテンの奥",
            items: got("z2-hammer"),
            map: "z2-death",
            blocks: [
              text("溶岩の洞窟を抜けた先、赤い柱が並ぶ部屋の奥にハンマーがあります。取った直後のレベルアップは生命を選び、攻撃5・魔力5・生命5に揃えます。"),
              tips(["ハンマーはフィールドの岩を壊し、森を切り開くのに使います。"])
            ]
          }),
          card({
            id: "z2v-06-magic2",
            flag: "item",
            title: "マジックの器 2（魔力6）",
            detail: "ハンマーの洞窟を出た先の穴に落ち、下の洞窟でマジックの器を取る。",
            section: "z2v-06-cave",
            location: "デスマウンテンの南",
            items: got("z2-magic-2"),
            map: "z2-death",
            blocks: [
              text("ハンマーの部屋から洞窟を戻って山道へ出たら、近くの穴に入ります。落ちた先の小さな洞窟にマジックの器があり、魔力のメモリが6つになります。")
            ]
          })
        ]
      },
      {
        chapterId: "z2v-07",
        title: "ミドの町",
        sections: [
          { id: "z2v-07-road", map: "z2-west", title: "ミドへの道", note: "長い橋とハートの器。" },
          { id: "z2v-07-town", map: "z2-west", title: "ミドの町", note: "下突きとフェアリー。" }
        ],
        items: [
          card({
            id: "z2v-07-bridge",
            flag: "story",
            title: "長い橋を渡る",
            detail: "洞窟を出て海沿いに進み、海の上の長い橋を渡る。",
            section: "z2v-07-road",
            location: "デスマウンテンの南",
            map: "z2-west",
            blocks: [
              text("洞窟を出たら、海沿いを南へ進みます。海の上の長い橋を渡り、橋の先の砂地へ出ます。")
            ]
          }),
          card({
            id: "z2v-07-heart2",
            flag: "item",
            title: "ハートの器 2（ライフ6）",
            detail: "長い橋と墓地を抜けた先の洞窟で、ハートの器を取る。",
            section: "z2v-07-road",
            location: "墓地の先の洞窟",
            items: got("z2-heart-2"),
            map: "z2-west",
            blocks: [
              text("長い橋を渡り、墓地の脇を通って森へ出ます。山の洞窟に入ると、奥の部屋にハートの器（赤いツボ）があります。取るとライフのメモリが6つになります。")
            ]
          }),
          card({
            id: "z2v-07-water",
            flag: "item",
            title: "聖なる水を取る",
            detail: "ハートの器のあと、森と川を越えて洞窟を抜け、聖なる水を取ってからミドへ向かう。",
            section: "z2v-07-road",
            location: "モルゲ沼の洞窟",
            items: got("z2-water-life"),
            map: "z2-west",
            blocks: [
              text("ハートの器の洞窟を出たら、森と川を越えて次の洞窟へ入ります。溶岩の上の橋を渡って抜け、このあたりで聖なる水を取ります。"),
              text("洞窟を出て海岸沿いを進むと、ミドの町があります。")
            ]
          }),
          card({
            id: "z2v-07-down",
            flag: "item",
            title: "下突きを教わる",
            detail: "教会の屋根の上の入口から入り、剣士から下突きを教わる。",
            section: "z2v-07-town",
            location: "ミドの町",
            items: got("z2-downthrust"),
            map: "z2-town-mido-d",
            blocks: [
              text("町の右の白い教会は、普通の入口からは入れません。ジャンプで屋根に上がり、上の入口から入ります。中の剣士が下突きを教えてくれます。"),
              tips(["下突きは空中で下を押したまま落ちると出ます。"])
            ]
          }),
          card({
            id: "z2v-07-fairy",
            flag: "item",
            title: "フェアリーを教わる",
            detail: "病の娘の家の女性に聖なる水を渡し、地下の魔術師からフェアリーを教わる。",
            section: "z2v-07-town",
            location: "ミドの町",
            items: got("z2-spell-fairy"),
            map: "z2-town-mido-b",
            blocks: [
              text("女性に聖なる水を渡すと家に入れてもらえます。地下の魔術師がフェアリーを教えてくれます。")
            ]
          })
        ]
      },
      {
        chapterId: "z2v-08",
        title: "第3神殿 神の島",
        sections: [
          { id: "z2v-08-road", map: "z2-west", title: "墓地の南の穴", note: "穴から洞窟を抜けて島へ。" },
          { id: "z2v-08-in", map: "z2-palace-3", title: "イカダとレボナック", note: "攻撃と魔力を6に。" }
        ],
        items: [
          card({
            id: "z2v-08-road",
            flag: "story",
            title: "墓地の南の穴から島へ",
            detail: "ミドを出て墓地を抜け、穴に落ちて洞窟から神の島へ渡る。",
            section: "z2v-08-road",
            location: "王の墓の南",
            map: "z2-west",
            blocks: [
              text("ミドを出て西の墓地へ向かいます。墓地の先の穴に落ち、下の洞窟を抜けると、海に囲まれた神の島に出ます。島の中の神殿へ入ります。")
            ]
          }),
          card({
            id: "z2v-08-raft",
            flag: "item",
            title: "イカダ",
            detail: "神殿の中で攻撃と魔力を6にしながら進み、イカダを取る。",
            section: "z2v-08-in",
            location: "神の島の神殿",
            items: got("z2-raft"),
            map: "z2-palace-3-e",
            blocks: [
              text("入ってすぐのレベルアップは攻撃を選んで攻撃6、次は魔力を選んで魔力6にします。カギを拾いながら進み、イカダを取ります。")
            ]
          }),
          card({
            id: "z2v-08-boss",
            flag: "battle",
            title: "レボナックを倒す",
            detail: "奥の柱の部屋で、馬に乗ったレボナックを倒す。",
            section: "z2v-08-in",
            location: "神の島の神殿",
            enemies: ["z2-enemy-rebonack"],
            map: "z2-palace-3-d",
            blocks: [
              text("柱が並ぶ部屋の奥でレボナックと戦います。馬上の突進をジャンプでかわして斬り、馬から降りたら頭を狙います。")
            ]
          }),
          card({
            id: "z2v-08-crystal",
            flag: "story",
            title: "3つ目のクリスタル",
            detail: "石像にクリスタルをはめ、生命を6にする。",
            section: "z2v-08-in",
            location: "神の島の神殿",
            map: "z2-palace-3-e",
            blocks: [
              text("クリスタルをはめたときのレベルアップは生命を選び、攻撃6・魔力6・生命6に揃えます。"),
              text(beforeCrystal)
            ]
          })
        ]
      },
      {
        chapterId: "z2v-09",
        title: "東の大陸とナボール",
        sections: [
          { id: "z2v-09-sail", map: "z2-east", title: "イカダで東へ", note: "島から戻り、桟橋からイカダで渡る。" },
          { id: "z2v-09-town", map: "z2-east", title: "ナボールの町", note: "噴水の水でファイア。" }
        ],
        items: [
          card({
            id: "z2v-09-sail",
            flag: "story",
            title: "イカダで東の大陸へ",
            detail: "島の洞窟を戻って墓地へ出て、東の桟橋からイカダで海を渡る。",
            section: "z2v-09-sail",
            location: "西ハイラルの東の桟橋",
            map: "z2-west",
            blocks: [
              text("神殿を出たら来た洞窟を戻り、墓地の草原へ出ます。東の海岸の桟橋に立つとイカダで東の大陸へ渡れます。"),
              text("東の大陸では森を抜け、山の洞窟を通ってナボールの町へ向かいます。")
            ]
          }),
          card({
            id: "z2v-09-fire",
            flag: "item",
            title: "水を渡してファイアを教わる",
            detail: "噴水の水を喉が渇いた女性に渡し、地下の魔術師からファイアを教わる。",
            section: "z2v-09-town",
            location: "ナボールの町",
            items: got("z2-spell-fire"),
            map: "z2-town-nabooru-d",
            blocks: [
              text("町の噴水を調べて水を汲み、喉が渇いた女性に渡します。女性の家の地下の魔術師がファイアを教えてくれます。")
            ]
          })
        ]
      },
      {
        chapterId: "z2v-10",
        title: "迷路島とダルニア",
        sections: [
          { id: "z2v-10-child", map: "z2-maze", title: "迷路島の子供", note: "子供を助けてからダルニアへ。" },
          { id: "z2v-10-town", map: "z2-east", title: "ダルニアの町", note: "上突きとリフレックス。" },
          { id: "z2v-10-magic", map: "z2-maze", title: "迷路島へ戻る", note: "マジックの器を取って第4神殿へ。" }
        ],
        items: [
          card({
            id: "z2v-10-child",
            flag: "item",
            title: "迷路島で子供を助ける",
            detail: "ナボールの北の洞窟を抜けて迷路島に入り、さらわれた子供を見つける。",
            section: "z2v-10-child",
            location: "迷路島",
            items: got("z2-child"),
            map: "z2-maze",
            blocks: [
              text("ナボールの北の洞窟を抜け、砂漠を北へ進んで迷路島へ入ります。迷路を進み、さらわれた子供を見つけて連れ帰ります。")
            ]
          }),
          card({
            id: "z2v-10-road",
            flag: "story",
            title: "山道をダルニアへ",
            detail: "迷路島を出て森と砂漠を抜け、岩山の道を通ってダルニアへ行く。",
            section: "z2v-10-town",
            location: "ダルニアへの道",
            map: "z2-east",
            blocks: [
              text("迷路島から森と砂漠を抜け、岩山の道を進むとダルニアの町です。")
            ]
          }),
          card({
            id: "z2v-10-up",
            flag: "item",
            title: "上突きを教わる",
            detail: "町の家の地下にいる剣士から上突きを教わる。",
            section: "z2v-10-town",
            location: "ダルニアの町",
            items: got("z2-upthrust"),
            map: "z2-town-darunia-d",
            blocks: [
              text("子供を返したあと町を進み、剣士のいる家の地下に入ります。剣士が上突きを教えてくれます。"),
              tips(["上突きはジャンプ中に上を押しながら斬ると出ます。"])
            ]
          }),
          card({
            id: "z2v-10-reflect",
            flag: "item",
            title: "リフレックスを教わる",
            detail: "子供を返した家の地下の魔術師からリフレックスを教わる。",
            section: "z2v-10-town",
            location: "ダルニアの町",
            items: got("z2-spell-reflect"),
            map: "z2-town-darunia-b",
            blocks: [
              text("子供を母親に返すと家に入れてもらえます。地下の魔術師がリフレックスを教えてくれます。"),
              text("町を出たら、帰り道の戦闘で攻撃を7にします。")
            ]
          }),
          card({
            id: "z2v-10-magic3",
            flag: "item",
            title: "マジックの器 3（魔力7）",
            detail: "迷路島へ戻り、迷路の中の洞窟でマジックの器を取る。",
            section: "z2v-10-magic",
            location: "迷路島",
            items: got("z2-magic-3"),
            map: "z2-maze",
            blocks: [
              text("森の洞窟と砂漠を通って迷路島へ戻ります。迷路の中の洞窟でマジックの器を取ると、魔力のメモリが7つになります。そのまま迷路の奥の神殿へ向かいます。")
            ]
          })
        ]
      },
      {
        chapterId: "z2v-11",
        title: "第4神殿 迷路島",
        sections: [
          { id: "z2v-11-in", map: "z2-palace-4", title: "聖なるブーツ", note: "魔力を7に。" },
          { id: "z2v-11-boss", map: "z2-palace-4", title: "カロック", note: "倒すと生命7、クリスタルで攻撃8。" }
        ],
        items: [
          card({
            id: "z2v-11-boots",
            flag: "item",
            title: "聖なるブーツ",
            detail: "神殿の中を進み、聖なるブーツを取る。",
            section: "z2v-11-in",
            location: "迷路島の神殿",
            items: got("z2-boots"),
            map: "z2-palace-4-d",
            blocks: [
              text("神殿に入ったら奥へ進みます。途中のレベルアップは魔力を選び、魔力7にします。聖なるブーツを取ると、海の浅瀬を歩けるようになります。")
            ]
          }),
          card({
            id: "z2v-11-boss",
            flag: "battle",
            title: "カロックを倒す",
            detail: "奥の部屋でカロックを倒す。リフレックスで魔法をはね返す。",
            section: "z2v-11-boss",
            location: "迷路島の神殿",
            enemies: ["z2-enemy-carock"],
            map: "z2-palace-4-b",
            blocks: [
              text("奥の部屋でカロックと戦います。リフレックスをかけて、カロックの魔法をはね返して倒します。倒したときのレベルアップは生命を選び、生命7にします。")
            ]
          }),
          card({
            id: "z2v-11-crystal",
            flag: "story",
            title: "4つ目のクリスタル",
            detail: "石像にクリスタルをはめ、攻撃を8にする。",
            section: "z2v-11-boss",
            location: "迷路島の神殿",
            map: "z2-palace-4-b",
            blocks: [
              text("クリスタルをはめたときのレベルアップは攻撃を選び、攻撃8にします。"),
              text(beforeCrystal)
            ]
          })
        ]
      },
      {
        chapterId: "z2v-12",
        title: "第5神殿 海上",
        sections: [
          { id: "z2v-12-heart", map: "z2-east", title: "海の上を歩く", note: "途中でハートの器。" },
          { id: "z2v-12-in", map: "z2-palace-5", title: "笛とジャーマフェンサⅡ", note: "魔力8と生命8に。" }
        ],
        items: [
          card({
            id: "z2v-12-heart3",
            flag: "item",
            title: "ハートの器 3（ライフ7）",
            detail: "迷路島を出て、ブーツで浅瀬を歩き、海の上の足場でハートの器を取る。",
            section: "z2v-12-heart",
            location: "東の海",
            items: got("z2-heart-3"),
            map: "z2-east",
            blocks: [
              text("迷路島を出て岩場の海岸から海へ入ります。ブーツで浅瀬を歩いて南東へ進む途中、海の上の足場の画面にハートの器があります。取るとライフのメモリが7つになります。")
            ]
          }),
          card({
            id: "z2v-12-flute",
            flag: "item",
            title: "笛",
            detail: "海上の神殿の中を進み、笛を取る。",
            section: "z2v-12-in",
            location: "海上の神殿",
            items: got("z2-flute"),
            map: "z2-palace-5-c",
            blocks: [
              text("浅瀬の先の海上の神殿に入ります。カギを拾いながら進み、笛を取ります。")
            ]
          }),
          card({
            id: "z2v-12-boss",
            flag: "battle",
            title: "ジャーマフェンサⅡを倒す",
            detail: "奥の柱の部屋でジャーマフェンサⅡを倒し、魔力を8にする。",
            section: "z2v-12-in",
            location: "海上の神殿",
            enemies: ["z2-enemy-germa2"],
            map: "z2-palace-5-b",
            blocks: [
              text("奥の柱の部屋で戦います。倒したときのレベルアップは魔力を選び、魔力8にします。")
            ]
          }),
          card({
            id: "z2v-12-crystal",
            flag: "story",
            title: "5つ目のクリスタル",
            detail: "石像にクリスタルをはめ、生命を8にする。",
            section: "z2v-12-in",
            location: "海上の神殿",
            map: "z2-palace-5-b",
            blocks: [
              text("クリスタルをはめたときのレベルアップは生命を選びます。これで攻撃・魔力・生命がすべて8になります。以後のレベルアップは1UPです。"),
              text(beforeCrystal)
            ]
          })
        ]
      },
      {
        chapterId: "z2v-13",
        title: "カストの町と三つ目岩",
        sections: [
          { id: "z2v-13-road", map: "z2-east", title: "カストへ", note: "森と沼を抜け、洞窟を通る。" },
          { id: "z2v-13-town", map: "z2-east", title: "カストの町", note: "器、スペル、マジカルキー。" },
          { id: "z2v-13-desert", map: "z2-east", title: "三つ目岩の砂漠", note: "ハートの器を取ってから笛を吹く。" }
        ],
        items: [
          card({
            id: "z2v-13-road",
            flag: "story",
            title: "森と洞窟を抜けてカストへ",
            detail: "神殿を出て北へ戻り、森と沼を抜けて洞窟を通り、カストの町へ行く。",
            section: "z2v-13-road",
            location: "東ハイラル",
            map: "z2-east",
            blocks: [
              text("神殿を出たら浅瀬を戻って北へ進みます。森と沼の戦闘をこなし、山の洞窟を抜けると、海辺の森の中にカストの町があります。")
            ]
          }),
          card({
            id: "z2v-13-magic4",
            flag: "item",
            title: "マジックの器 4（魔力8）",
            detail: "町の家に入り、奥の地下でマジックの器を取る。",
            section: "z2v-13-town",
            location: "カストの町",
            items: got("z2-magic-4"),
            map: "z2-town-kasuto-new-b",
            blocks: [
              text("町に入ったら家に入り、奥から地下へ降ります。地下の右にマジックの器があり、魔力のメモリが8つになります。")
            ]
          }),
          card({
            id: "z2v-13-spell",
            flag: "item",
            title: "スペルを教わる",
            detail: "暖炉から入れる家の地下の魔術師から、スペルを教わる。",
            section: "z2v-13-town",
            location: "カストの町",
            items: got("z2-spell-spell"),
            map: "z2-town-kasuto-new-e",
            blocks: [
              text("別の家に入ると、暖炉の奥から先へ入れます。地下の魔術師がスペルを教えてくれます。")
            ]
          }),
          card({
            id: "z2v-13-key",
            flag: "item",
            title: "マジカルキー",
            detail: "町の東の何もない場所でスペルを使うと家が現れ、その地下でマジカルキーを取る。",
            section: "z2v-13-town",
            location: "カストの町",
            items: got("z2-magickey"),
            map: "z2-town-kasuto-new-f",
            blocks: [
              text("町の東の端の空き地でスペルを使うと、草の家が現れます。中の地下を進み、マジカルキーを取ります。これで神殿の扉がカギなしで開くようになります。")
            ]
          }),
          card({
            id: "z2v-13-heart4",
            flag: "item",
            title: "ハートの器 4（ライフ8）",
            detail: "カストを出て洞窟と森を抜け、海辺の砂漠でハートの器を取る。",
            section: "z2v-13-desert",
            location: "三つ目岩の北の砂漠",
            items: got("z2-heart-4"),
            map: "z2-east",
            blocks: [
              text("カストを出て南の洞窟を抜け、森を通って海辺の砂漠へ出ます。砂漠の画面にハートの器があり、ライフのメモリが8つになります。")
            ]
          }),
          card({
            id: "z2v-13-reveal",
            flag: "story",
            title: "三つ目岩の中央で笛を吹く",
            detail: "三つの岩に囲まれたマスの中央で笛を吹くと、第6神殿が現れる。",
            section: "z2v-13-desert",
            location: "三つ目岩",
            map: "z2-east",
            blocks: [
              text("砂漠の南の、三つの岩に囲まれたマスの中央に立って笛を吹きます。地面から神殿が現れるので、そのまま入ります。")
            ]
          })
        ]
      },
      {
        chapterId: "z2v-14",
        title: "第6神殿 三つ目岩",
        sections: [
          { id: "z2v-14-in", map: "z2-palace-6", title: "十字架", note: "スペルで隠れた敵を見えるようにする。" },
          { id: "z2v-14-boss", map: "z2-palace-6", title: "バルバジア", note: "倒したらクリスタルをはめる。" }
        ],
        items: [
          card({
            id: "z2v-14-cross",
            flag: "item",
            title: "十字架",
            detail: "神殿の中を進み、十字架を取る。",
            section: "z2v-14-in",
            location: "三つ目岩の神殿",
            items: got("z2-cross"),
            map: "z2-palace-6-e",
            blocks: [
              text("マジカルキーで扉を開けながら進みます。十字架を取ると、見えない敵が見えるようになります。")
            ]
          }),
          card({
            id: "z2v-14-boss",
            flag: "battle",
            title: "バルバジアを倒す",
            detail: "溶岩の部屋で、バルバジアの頭が出たところを斬る。",
            section: "z2v-14-boss",
            location: "三つ目岩の神殿",
            enemies: ["z2-enemy-barba"],
            map: "z2-palace-6-f",
            blocks: [
              text("溶岩の柱の部屋でバルバジアと戦います。溶岩から頭を出したところをジャンプ斬りで狙います。")
            ]
          }),
          card({
            id: "z2v-14-crystal",
            flag: "story",
            title: "6つ目のクリスタル",
            detail: "石像に最後のクリスタルをはめる。",
            section: "z2v-14-boss",
            location: "三つ目岩の神殿",
            map: "z2-palace-6-f",
            blocks: [
              text("最後のクリスタルをはめます。これで大神殿の結界が消えます。"),
              text(beforeCrystal)
            ]
          })
        ]
      },
      {
        chapterId: "z2v-15",
        title: "旧カストとサンダー",
        sections: [
          { id: "z2v-15-old", map: "z2-east", title: "旧カスト", note: "最後の魔法サンダー。" }
        ],
        items: [
          card({
            id: "z2v-15-thunder",
            flag: "item",
            title: "サンダーを教わる",
            detail: "海の上の橋を渡って旧カストへ行き、地下の魔術師からサンダーを教わる。",
            section: "z2v-15-old",
            location: "旧カスト",
            items: got("z2-spell-thunder"),
            map: "z2-town-kasuto-old-f",
            blocks: [
              text("神殿を出たら、海の上の橋を渡って旧カストへ行きます。家の地下の魔術師に話すと、最強の魔法サンダーを教えてくれます。"),
              text("町を出たら橋を戻り、墓地と森を抜けて死の谷へ向かいます。")
            ]
          })
        ]
      },
      {
        chapterId: "z2v-16",
        title: "死の谷と大神殿",
        sections: [
          { id: "z2v-16-valley", map: "z2-east", title: "死の谷", note: "洞窟を抜けて大神殿へ。" },
          { id: "z2v-16-palace", map: "z2-palace-7", title: "大神殿", note: "ボルバとリンクの影。" },
          { id: "z2v-16-end", map: "z2-west", title: "エンディング", note: "ゼルダを目覚めさせる。" }
        ],
        items: [
          card({
            id: "z2v-16-valley",
            flag: "story",
            title: "死の谷を抜ける",
            detail: "墓地の先の森から死の谷へ入り、溶岩の洞窟を順に抜けて大神殿へ。",
            section: "z2v-16-valley",
            location: "死の谷",
            map: "z2-east",
            blocks: [
              text("墓地と森を抜けて死の谷に入ります。山の中の溶岩の洞窟を順に抜けていくと、谷の奥に大神殿があります。")
            ]
          }),
          card({
            id: "z2v-16-route",
            flag: "story",
            title: "大神殿を進む",
            detail: "エレベーターと落とし穴の多い大神殿を、奥のボスの部屋まで進む。",
            section: "z2v-16-palace",
            location: "大神殿",
            map: "z2-palace-7-b",
            blocks: [
              text("大神殿は入り組んだ通路とエレベーターが続きます。ブロックを壊し、溶岩の穴を飛び越えながら奥へ進みます。")
            ]
          }),
          card({
            id: "z2v-16-boss",
            flag: "battle",
            title: "ボルバを倒す",
            detail: "サンダーで正体を出し、顔を狙ってジャンプ斬り。",
            section: "z2v-16-palace",
            location: "大神殿",
            enemies: ["z2-enemy-volvagia"],
            map: "z2-palace-7-h",
            blocks: [
              text("柱の部屋で戦います。サンダーを使うと攻撃できるようになるので、顔をジャンプ斬りで狙います。")
            ]
          }),
          card({
            id: "z2v-16-shadow",
            flag: "battle",
            title: "リンクの影を倒す",
            detail: "ボルバの先の部屋で、自分の影と戦う。",
            section: "z2v-16-palace",
            location: "大神殿",
            enemies: ["z2-enemy-shadow"],
            map: "z2-palace-7-h",
            blocks: [
              text("ボルバの先へ進むと、紫の部屋でリンクの影が現れます。しゃがみ斬りを中心に、ジャンプの着地を狙って斬ります。")
            ]
          }),
          card({
            id: "z2v-16-end",
            flag: "trophy",
            title: "勇気のトライフォース",
            detail: "トライフォースを手に入れ、北の神殿でゼルダを目覚めさせる。",
            section: "z2v-16-end",
            location: "北の神殿",
            items: got("z2-triforce"),
            map: "z2-west",
            blocks: [
              text("影を倒すと勇気のトライフォースが手に入り、北の神殿でゼルダが目を覚ましてエンディングです。")
            ]
          })
        ]
      }
    ]
  };

  const chapters = {
    main: route.main.map(function (row) {
      return { id: row.chapterId, title: row.title };
    })
  };

  const game = {
    id: "zelda2-video",
    title: "リンクの冒険（動画ルート）",
    subtitle: "ノーデス全クリアの順番どおりの一本道",
    themes: [
      { id: "light", label: "読みやすいライト" },
      { id: "dark", label: "シンプルダーク" },
      { id: "accent", label: "ハイコントラスト" }
    ],
    tracks: [{ id: "main", label: "本編" }],
    chapters: chapters,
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
      { id: "quests", label: "依頼", kind: "catalog", catalog: "quests" },
      { id: "trophies", label: "実績", kind: "catalog", catalog: "trophies" },
      {
        id: "items",
        label: "アイテム",
        kind: "items",
        sections: [
          { catalog: "keyItems", label: "重要アイテム" },
          { catalog: "spells", label: "魔法" },
          { catalog: "questItems", label: "イベント" },
          { catalog: "containers", label: "器" }
        ]
      },
      { id: "enemies", label: "エネミー", kind: "enemies" },
      { id: "settings", label: "設定", kind: "settings" }
    ],
    maps: [
      { id: "z2-west", label: "西ハイラル" },
      { id: "z2-death", label: "デスマウンテンの洞窟" },
      { id: "z2-maze", label: "迷路島" },
      { id: "z2-east", label: "東ハイラル" },
      { id: "z2-legend", label: "凡例" },
      { id: "z2-palace-1", label: "第1神殿" }
    ].concat(segments("z2-palace-1", 4, "第1神殿"), [
      { id: "z2-palace-2", label: "第2神殿" }
    ], segments("z2-palace-2", 6, "第2神殿"), [
      { id: "z2-palace-3", label: "第3神殿" }
    ], segments("z2-palace-3", 5, "第3神殿"), [
      { id: "z2-palace-4", label: "第4神殿" }
    ], segments("z2-palace-4", 4, "第4神殿"), [
      { id: "z2-palace-5", label: "第5神殿" }
    ], segments("z2-palace-5", 5, "第5神殿"), [
      { id: "z2-palace-6", label: "第6神殿" }
    ], segments("z2-palace-6", 6, "第6神殿"), [
      { id: "z2-palace-7", label: "大神殿" }
    ], segments("z2-palace-7", 8, "大神殿"),
    segments("z2-town-rauru", 4, "ラウル"),
    segments("z2-town-ruto", 4, "ルト"),
    segments("z2-town-saria", 6, "サリア"),
    segments("z2-town-mido", 6, "ミド"),
    segments("z2-town-nabooru", 6, "ナボール"),
    segments("z2-town-darunia", 6, "ダルニア"),
    segments("z2-town-kasuto-new", 6, "カスト"),
    segments("z2-town-kasuto-old", 6, "旧カスト")),
    enemyKinds: [
      { id: "normal", label: "通常" },
      { id: "boss", label: "ボス" }
    ],
    enemyFields: [
      { id: "hp", label: "生命力", type: "text" },
      { id: "atk", label: "攻撃力", type: "text" },
      { id: "exp", label: "経験値", type: "text" },
      { id: "weak", label: "弱点", type: "text" },
      { id: "location", label: "出現", type: "text" }
    ],
    cache: "game-guide-studio-v12"
  };

  return {
    version: 1,
    preset: "zelda2-video",
    game: game,
    route: route,
    catalogs: {
      quests: {
        title: "依頼",
        lead: "魔法をもらうために、町の人へ届けるもの。",
        items: [
          {
            id: "z2-quest-shield",
            name: "ラウルの魔術師",
            detail: "家の前を歩く女性について行くと、シールドを教えてもらえる。",
            client: "ラウルの女性",
            place: "ラウルの町",
            when: "第1神殿の前",
            condition: "なし",
            clear: "シールド",
            steps: ["女性の家に入る", "奥の魔術師に話す"],
            rewards: [{ mode: "共通", reward: "シールド" }],
            card: "z2v-01-shield"
          },
          {
            id: "z2-quest-trophy",
            name: "女神像",
            detail: "タンタリ砂漠の祠で取り返し、ルトの女性に返すとジャンプを教えてもらえる。",
            client: "ルトの女性",
            place: "タンタリ砂漠",
            when: "第1神殿のあと",
            condition: "ローソクがあると洞窟が明るい",
            clear: "ジャンプ",
            steps: ["北の洞窟を抜けて祠の左端を取る", "ルトの女性に渡す"],
            rewards: [{ mode: "共通", reward: "ジャンプ" }],
            card: "z2v-03-jump"
          },
          {
            id: "z2-quest-mirror",
            name: "鏡",
            detail: "サリアの空き家、テーブルの下の鏡を女性に返すと、ライフを教えてもらえる。",
            client: "サリアの女性",
            place: "サリアの町",
            when: "ルトの南の洞窟のあと",
            condition: "なし",
            clear: "ライフ",
            steps: ["緑の空き家のテーブルの下を調べる", "家の前の女性に渡す"],
            rewards: [{ mode: "共通", reward: "ライフ" }],
            card: "z2v-04-life"
          },
          {
            id: "z2-quest-letter",
            name: "バグの手紙",
            detail: "川の北の森のバグが、跳ね橋を架ける手紙をくれる。",
            client: "バグ",
            place: "サリアの北東",
            when: "デスマウンテンの前",
            condition: "なし",
            clear: "跳ね橋",
            steps: ["戦闘マスを避けてバグの家へ", "サリアの跳ね橋の男に渡す"],
            rewards: [{ mode: "共通", reward: "南の橋" }],
            card: "z2v-06-bridge"
          },
          {
            id: "z2-quest-water",
            name: "聖なる水",
            detail: "病の娘のための水。モルゲ沼の洞窟からミドの女性へ渡すと、フェアリーを教えてもらえる。",
            client: "ミドの女性",
            place: "モルゲ沼",
            when: "ハンマーのあと",
            condition: "ハンマー",
            clear: "フェアリー",
            steps: ["洞窟の前の岩を壊す", "水を女性に渡す"],
            rewards: [{ mode: "共通", reward: "フェアリー" }],
            card: "z2v-07-fairy"
          },
          {
            id: "z2-quest-drink",
            name: "噴水の水",
            detail: "ナボールの噴水の水を、喉が渇いた女性に渡すとファイアを教えてもらえる。聖なる水とは別。",
            client: "ナボールの女性",
            place: "ナボールの町",
            when: "イカダのあと",
            condition: "魔力のメモリが5以上",
            clear: "ファイア",
            steps: ["噴水で水を汲む", "女性について家に入る"],
            rewards: [{ mode: "共通", reward: "ファイア" }],
            card: "z2v-09-fire"
          },
          {
            id: "z2-quest-child",
            name: "さらわれた子供",
            detail: "迷路島を進んで見つける。ダルニアの女性に返すと、リフレックスを教えてもらえる。",
            client: "ダルニアの女性",
            place: "迷路島",
            when: "ファイアのあと、第4神殿の前",
            condition: "魔力のメモリが6以上",
            clear: "リフレックス",
            steps: ["迷路島を進んで子供を見つける", "子供をダルニアへ連れて帰る"],
            rewards: [{ mode: "共通", reward: "リフレックス" }],
            card: "z2v-10-reflect"
          }
        ]
      },
      trophies: {
        title: "実績",
        lead: "神殿のクリスタルと、エンディング。カードをチェックすると一緒に付きます。",
        items: [
          { id: "z2-ach-1", name: "パラパのクリスタル", detail: "第1神殿のマズラを倒し、石像にクリスタルをはめた。" },
          { id: "z2-ach-2", name: "ミドロのクリスタル", detail: "第2神殿のジャーマフェンサを倒し、石像にクリスタルをはめた。" },
          { id: "z2-ach-3", name: "神の島のクリスタル", detail: "第3神殿のレボナックを倒し、石像にクリスタルをはめた。" },
          { id: "z2-ach-4", name: "迷路島のクリスタル", detail: "第4神殿のカロックを倒し、石像にクリスタルをはめた。" },
          { id: "z2-ach-5", name: "海上のクリスタル", detail: "第5神殿のジャーマフェンサⅡを倒し、石像にクリスタルをはめた。" },
          { id: "z2-ach-6", name: "三つ目岩のクリスタル", detail: "第6神殿のバルバジアを倒し、石像にクリスタルをはめた。" },
          { id: "z2-ach-end", name: "勇気のトライフォース", detail: "大神殿でリンクの影を倒し、ゼルダが目を覚めた。" },
          { id: "z2-ach-all", name: "ハイラルの記録", detail: "神殿とエンディングの記録が揃った。", auto: "rest" }
        ]
      },
      keyItems: {
        title: "重要アイテム",
        lead: "神殿とフィールドで使う8つ。",
        items: [
          { id: "z2-candle", name: "ローソク", detail: "暗い洞窟が明るくなる。", obtain: "第1神殿", use: "女神像の洞窟と、マジックの器の洞窟" },
          { id: "z2-hammer", name: "ハンマー", detail: "フィールドの岩と木を壊す。Aボタン。", obtain: "デスマウンテンのメガネ岩", use: "器、聖なる水、カスト" },
          { id: "z2-glove", name: "聖なるグローブ", detail: "神殿のブロックを剣で壊せる。町では聖なる手袋と呼ばれる。", obtain: "第2神殿", use: "神殿のブロック" },
          { id: "z2-raft", name: "イカダ", detail: "はしけから海を渡る。", obtain: "第3神殿", use: "ミドからナボール" },
          { id: "z2-boots", name: "聖なるブーツ", detail: "浅瀬を歩ける。", obtain: "第4神殿", use: "第5神殿とハートの器" },
          { id: "z2-flute", name: "笛", detail: "魔物を退かせ、三つ目岩の神殿を呼び出す。", obtain: "第5神殿", use: "三つ目岩の神殿" },
          { id: "z2-cross", name: "十字架", detail: "見えなかった敵が見える。", obtain: "第6神殿", use: "モア" },
          { id: "z2-magickey", name: "マジカルキー", detail: "鍵のかかった扉を、消費せずに開けられる。", obtain: "カストの東端", use: "第6神殿" },
          { id: "z2-triforce", name: "勇気のトライフォース", detail: "リンクの影を倒すと手に入る。", obtain: "大神殿", use: "エンディング" }
        ]
      },
      spells: {
        title: "魔法",
        lead: "8つ。効果は1画面だけで、メモリが足りないと唱えられない。",
        items: [
          { id: "z2-spell-shield", name: "シールド", detail: "受けるダメージが軽くなる。", obtain: "ラウル", use: "条件なし" },
          { id: "z2-spell-jump", name: "ジャンプ", detail: "ジャンプが高くなる。", obtain: "ルト", use: "女神像" },
          { id: "z2-spell-life", name: "ライフ", detail: "体力を3メモリ分回復する。", obtain: "サリア", use: "鏡" },
          { id: "z2-spell-fairy", name: "フェアリー", detail: "妖精になって飛べる。変身中は攻撃できない。", obtain: "ミド", use: "聖なる水" },
          { id: "z2-spell-fire", name: "ファイア", detail: "剣先から炎が出る。", obtain: "ナボール", use: "噴水の水と、メモリ5" },
          { id: "z2-spell-reflect", name: "リフレックス", detail: "魔法や炎や斧を盾で止め、魔法を跳ね返せる。", obtain: "ダルニア", use: "子供と、メモリ6" },
          { id: "z2-spell-spell", name: "スペル", detail: "隠した建物を出し、一部の敵をボトに変える。", obtain: "カスト", use: "メモリ7" },
          { id: "z2-spell-thunder", name: "サンダー", detail: "画面内の雑魚にダメージを与え、ボルバの顔を出す。", obtain: "旧カスト", use: "メモリ8" }
        ]
      },
      questItems: {
        title: "イベント",
        lead: "渡すと消えるものと、技。",
        items: [
          { id: "z2-trophy", name: "女神像", detail: "ルトでジャンプと引き換える。", obtain: "タンタリ砂漠の祠", use: "ルト" },
          { id: "z2-mirror", name: "鏡", detail: "サリアでライフと引き換える。", obtain: "空き家のテーブルの下", use: "サリア" },
          { id: "z2-letter", name: "バグの手紙", detail: "跳ね橋の男に見せる。", obtain: "バグの家", use: "サリア" },
          { id: "z2-water-life", name: "聖なる水", detail: "病の娘を治し、フェアリーと引き換える。噴水の水とは別。", obtain: "モルゲ沼", use: "ミド" },
          { id: "z2-drink", name: "水", detail: "ナボールの噴水で汲む。ファイアと引き換える。", obtain: "ナボールの噴水", use: "ナボール" },
          { id: "z2-child", name: "子供", detail: "ダルニアへ連れて帰ると、リフレックスと引き換える。", obtain: "迷路島", use: "ダルニア" },
          { id: "z2-downthrust", name: "下突き", detail: "剣を振っているあいだに下を入れる。", obtain: "ミドの教会", use: "頭と、下のブロック" },
          { id: "z2-upthrust", name: "上突き", detail: "剣を振っているあいだに上を入れる。", obtain: "ダルニアの煙突", use: "天井と、像の頭" }
        ]
      },
      containers: {
        title: "器",
        lead: "ハートと魔力は、どちらも4から始まって8で止まる。このルートでは人形（1UP）は取らない。",
        items: [
          { id: "z2-heart-1", name: "ハートの器 1", detail: "ライフが5になる。", obtain: "パラパ砂漠の西、柱の先の石の門", use: "第1神殿の前" },
          { id: "z2-heart-2", name: "ハートの器 2", detail: "ライフが6になる。", obtain: "長い橋と墓地を抜けた先の洞窟", use: "デスマウンテンのあと、ミドの前" },
          { id: "z2-heart-3", name: "ハートの器 3", detail: "ライフが7になる。", obtain: "迷路島を出た先、海の上の足場", use: "聖なるブーツ" },
          { id: "z2-heart-4", name: "ハートの器 4", detail: "ライフが8になる。", obtain: "カストのあと、三つ目岩の北の海辺の砂漠", use: "なし" },
          { id: "z2-magic-1", name: "マジックの器 1", detail: "魔力が5になる。ファイアの条件。", obtain: "女神像のあと、ルトへ向かう洞窟", use: "ローソク" },
          { id: "z2-magic-2", name: "マジックの器 2", detail: "魔力が6になる。リフレックスの条件。", obtain: "ハンマーの洞窟を出た先の穴", use: "ハンマー" },
          { id: "z2-magic-3", name: "マジックの器 3", detail: "魔力が7になる。スペルの条件。", obtain: "迷路島の中の洞窟", use: "イカダ" },
          { id: "z2-magic-4", name: "マジックの器 4", detail: "魔力が8になる。サンダーの条件。", obtain: "カストの家の地下", use: "メモリ7" }
        ]
      }
    },
    enemies: [
      {
        id: "z2-enemy-mazura",
        name: "マズラ",
        no: "1",
        kind: "boss",
        tactic: "ジャンプして頭だけを斬る。盾以外には当たらない。",
        source: "",
        image: "",
        attrs: { hp: "16", atk: "24", exp: "100", weak: "頭", location: "第1神殿、第5神殿の中ボス" },
        tags: ["ボス"],
        notes: "第5神殿では、偽の壁の手前に出る。"
      },
      {
        id: "z2-enemy-germa",
        name: "ジャーマフェンサ",
        no: "2",
        kind: "boss",
        tactic: "頭を斬って兜を外し、露出した頭へ下突きする。飛んだ兜のビームに注意。",
        source: "",
        image: "",
        attrs: { hp: "24", atk: "16", exp: "200", weak: "露出した頭", location: "第2神殿" },
        tags: ["ボス"],
        notes: "シールドを張ってから入る。"
      },
      {
        id: "z2-enemy-rebonack",
        name: "レボナック",
        no: "3",
        kind: "boss",
        tactic: "乗馬中は下突き。落馬したら青アイアンナックと同じく頭を斬る。",
        source: "",
        image: "",
        attrs: { hp: "不明", atk: "48", exp: "200", weak: "馬上は下突き、落下後は頭", location: "第3神殿、第6神殿の中ボス" },
        tags: ["ボス"],
        notes: "第6神殿では2回戦う。"
      },
      {
        id: "z2-enemy-carock",
        name: "カロック",
        no: "4",
        kind: "boss",
        tactic: "リフレックスで魔法を跳ね返し、端でしゃがんで当てる。",
        source: "",
        image: "",
        attrs: { hp: "8", atk: "48", exp: "200", weak: "跳ね返した魔法", location: "第4神殿" },
        tags: ["ボス"],
        notes: "剣では倒れない。"
      },
      {
        id: "z2-enemy-germa2",
        name: "ジャーマフェンサⅡ",
        no: "5",
        kind: "boss",
        tactic: "第2神殿と同じだが、飛んでビームを撃つ兜が1つ多い。",
        source: "",
        image: "",
        attrs: { hp: "不明", atk: "112", exp: "500", weak: "露出した頭", location: "第5神殿（通常版）" },
        tags: ["ボス"],
        notes: "通常版のボス。海外版のグーマとは別。"
      },
      {
        id: "z2-enemy-gooma",
        name: "グーマ",
        no: "",
        kind: "boss",
        tactic: "ジャンプで鉄球を避け、そばに降りて体に剣を当てる。通常版には出ない。",
        source: "",
        image: "",
        attrs: { hp: "144", atk: "112", exp: "500", weak: "体", location: "海外版の第5神殿" },
        tags: ["ボス", "海外版"],
        notes: "Nintendo Switch Online の通常版では、第5神殿のボスはジャーマフェンサⅡ。"
      },
      {
        id: "z2-enemy-barba",
        name: "バルバジア",
        no: "6",
        kind: "boss",
        tactic: "左端に立ち、左から出てきたときだけ頭を斬る。炎はジャンプかリフレックス。",
        source: "",
        image: "",
        attrs: { hp: "96", atk: "112", exp: "500", weak: "頭", location: "第6神殿" },
        tags: ["ボス"],
        notes: "体には攻撃が当たらない。"
      },
      {
        id: "z2-enemy-volvagia",
        name: "ボルバ",
        no: "7",
        kind: "boss",
        tactic: "サンダーで青い姿と顔を出し、顔をジャンプで斬る。上突きは無効。",
        source: "",
        image: "",
        attrs: { hp: "96", atk: "112", exp: "1000", weak: "顔", location: "大神殿" },
        tags: ["ボス"],
        notes: "赤いあいだは無敵。半分から攻撃が激しくなる。"
      },
      {
        id: "z2-enemy-shadow",
        name: "リンクの影",
        no: "8",
        kind: "boss",
        tactic: "シールドを張り、ジャンプのタイミングで斬って端へ追い込む。",
        source: "",
        image: "",
        attrs: { hp: "8", atk: "72", exp: "なし", weak: "ジャンプ中", location: "大神殿" },
        tags: ["ボス"],
        notes: "8ヒット分の生命力。攻撃力8なら短い。"
      }
    ],
    mapFiles: [
      { id: "z2-west", file: "maps/z2-west.png", label: "西ハイラル" },
      { id: "z2-death", file: "maps/z2-death.png", label: "デスマウンテンの洞窟" },
      { id: "z2-maze", file: "maps/z2-maze.png", label: "迷路島" },
      { id: "z2-east", file: "maps/z2-east.png", label: "東ハイラル" },
      { id: "z2-palace-1", file: "maps/z2-palace-1.png", label: "第1神殿" },
      { id: "z2-palace-2", file: "maps/z2-palace-2.png", label: "第2神殿" },
      { id: "z2-palace-3", file: "maps/z2-palace-3.png", label: "第3神殿" },
      { id: "z2-palace-4", file: "maps/z2-palace-4.png", label: "第4神殿" },
      { id: "z2-palace-5", file: "maps/z2-palace-5.png", label: "第5神殿" },
      { id: "z2-palace-6", file: "maps/z2-palace-6.png", label: "第6神殿" },
      { id: "z2-palace-7", file: "maps/z2-palace-7.png", label: "大神殿" }
    ],
    templates: [
      { id: "tpl-chest", label: "宝箱" },
      { id: "tpl-get", label: "入手" },
      { id: "tpl-look", label: "調べる" }
    ],
    settings: { difficulty: "normal", labels: {}, callout: {}, places: {} },
    imageFiles: []
  };
});
