var ENEMIES = [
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
  }
];

globalThis.ENEMIES = ENEMIES;
