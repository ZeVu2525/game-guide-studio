var ROUTE = {
  main: [
    {
      chapterId: "area-01",
      title: "はじまりの村",
      sections: [
        { id: "area-01-sec-1", title: "村の広場", map: "village", note: "北門へ向かう前に、広場で準備する。" }
      ],
      items: [
        {
          id: "area-01-gate",
          flag: "story",
          flags: ["story"],
          title: "北門の前で話す",
          detail: "門番に、北の森が夜になると危ないと聞く。",
          section: "area-01-sec-1",
          location: "はじまりの村",
          blocks: [
            { type: "text", html: "門番に、北の森が夜になると危ないと聞く。" },
            {
              type: "container",
              bg: "#e5f4ff",
              border: "#1677a8",
              pad: 12,
              children: [
                { type: "text", html: "<b>TIPS</b>" },
                { type: "text", html: "セーブは広場の石碑でできます。看板の表記は 装備&amp;道具 のまま残します。" }
              ]
            },
            { type: "list", heading: "出発前チェック", items: ["たいまつを買う", "橋の依頼を受ける", "北門の鍵を受け取る"] },
            {
              type: "table",
              rows: [
                { cells: [{ text: "場所" }, { text: "メモ" }] },
                { cells: [{ text: "雑貨屋" }, { text: "たいまつ 30G" }] },
                { cells: [{ text: "石碑" }, { text: "セーブ" }] }
              ]
            }
          ],
          flow: ["b:0", "b:1", "b:2", "s:place", "b:3"]
        },
        {
          id: "area-01-key",
          parent: "area-01-gate",
          flag: "item",
          flags: ["item"],
          title: "北門の鍵",
          detail: "門番から鍵を受け取る。",
          section: "area-01-sec-1",
          items: [{ id: "item-key", qty: 1 }]
        },
        {
          id: "area-01-torch",
          flag: "item",
          flags: ["item"],
          title: "たいまつを買う",
          detail: "雑貨屋でたいまつを2つ買う。",
          section: "area-01-sec-1",
          items: [{ id: "item-torch", qty: 2 }]
        },
        {
          id: "area-01-bridge",
          flag: "deadline",
          flags: ["deadline", "request"],
          title: "橋の板を渡す",
          detail: "大工に板を渡して、北の橋を直してもらう。",
          deadline: "森に入る前。夜になると橋が落ちる。",
          quest: "quest-bridge",
          section: "area-01-sec-1"
        }
      ]
    },
    {
      chapterId: "area-02",
      title: "古い森",
      items: [
        {
          id: "area-02-enter",
          flag: "trophy",
          flags: ["story", "trophy"],
          title: "森への入り口",
          detail: "村を出て、古い森に入る。",
          trophy: "ach-depart",
          map: "forest"
        },
        {
          id: "area-02-night",
          flag: "story",
          flags: ["story", "deadline"],
          title: "夜になる前に引き返す",
          detail: "森の奥へ進む前に、村の門が閉まる。",
          deadline: "森の奥に入る前。",
          map: "forest"
        },
        {
          id: "area-02-wolf",
          flag: "battle",
          flags: ["battle"],
          title: "森の狼",
          detail: "群れの先頭から倒す。",
          enemies: ["enemy-wolf"],
          enemyNote: "火が弱点。たいまつを持っていると有利。",
          map: "forest",
          blocks: [
            { type: "text", html: "先頭の狼から狙う。" },
            {
              type: "table",
              rows: [
                { cells: [{ text: "名前" }, { text: "HP" }, { text: "弱点" }] },
                { cells: [{ text: "森の狼" }, { text: "120" }, { text: "火" }] }
              ]
            }
          ],
          flow: ["s:enemies", "b:0", "b:1", "s:map"]
        }
      ]
    }
  ],
  extra: [
    {
      chapterId: "extra-01",
      title: "隠しほこら",
      items: [
        {
          id: "extra-01-boss",
          flag: "battle",
          flags: ["battle", "optional"],
          title: "ほこらの番人",
          detail: "腕を上げたあと、横に避ける。",
          enemies: ["enemy-guard"],
          enemyNote: "体力が半分になると、範囲攻撃が始まる。"
        }
      ]
    }
  ]
};

globalThis.ROUTE = ROUTE;
