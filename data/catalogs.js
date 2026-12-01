var CATALOGS = {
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
  }
};

globalThis.CATALOGS = CATALOGS;
