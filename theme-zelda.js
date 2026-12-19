// 表示テーマ「ゼルダの伝説」（id は accent）の、作品ごとの見た目。
// ゲームの zeldaTheme（または文字列の theme / themeVariant）があればそれを優先する。
// なければ id・タイトル・サブタイトル・series から判別する。
// スカイウォードソード（HD）は専用の見た目にする。
// 判別できないゼルダ作品と、ゼルダ以外は神々のトライフォースの見た目に戻す。
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.GuideZeldaTheme = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const ACCENT_ID = "accent";
  const ACCENT_LABEL = "ゼルダの伝説";
  const VARIANTS = {
    alttp: "theme/zelda",
    nes: "theme/zelda-nes",
    zelda2: "theme/zelda-2",
    awakening: "theme/zelda-awakening",
    ss: "theme/ss"
  };
  const CHROME = {
    alttp: "#f6f1e4",
    nes: "#000000",
    zelda2: "#081028",
    awakening: "#f7e7ea",
    ss: "#e6f2fb"
  };
  const EXPLICIT = {
    alttp: "alttp",
    lttp: "alttp",
    linktothepast: "alttp",
    alinktothepast: "alttp",
    神々のトライフォース: "alttp",
    nes: "nes",
    fc: "nes",
    famicom: "nes",
    zelda1: "nes",
    loz: "nes",
    初代: "nes",
    初代ゼルダ: "nes",
    zelda2: "zelda2",
    zeldaii: "zelda2",
    adventureoflink: "zelda2",
    リンクの冒険: "zelda2",
    awakening: "awakening",
    ladx: "awakening",
    linksawakening: "awakening",
    linkawakening: "awakening",
    夢をみる島: "awakening",
    夢を見る島: "awakening",
    ss: "ss",
    sshd: "ss",
    skyward: "ss",
    skywardsword: "ss",
    skywardswordhd: "ss",
    スカイウォードソード: "ss",
    スカイウォードソードhd: "ss"
  };

  function fold(value) {
    return String(value || "")
      .normalize("NFKC")
      .toLowerCase()
      .replace(/[’']/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function compact(value) {
    return fold(value).replace(/[^0-9a-z\u3040-\u30ff\u4e00-\u9fff]+/g, "");
  }

  function textOf(game) {
    if (!game || typeof game !== "object") return "";
    return ["id", "title", "subtitle", "series", "name"].map(key => {
      return typeof game[key] === "string" ? game[key] : "";
    }).filter(Boolean).join("\n");
  }

  function explicitVariant(game) {
    if (!game || typeof game !== "object") return "";
    const raw = ["zeldaTheme", "themeVariant", "theme"].map(key => game[key]).find(value => typeof value === "string" && value.trim());
    if (!raw) return "";
    return EXPLICIT[compact(raw)] || "";
  }

  function hasAwakening(folded, packed) {
    if (folded.includes("夢をみる島") || folded.includes("夢を見る島") || folded.includes("夢見る島")) return true;
    if (folded.includes("ゆめをみるしま") || folded.includes("コホリント") || folded.includes("koholint")) return true;
    if (folded.includes("link's awakening") || folded.includes("links awakening") || folded.includes("link awakening")) return true;
    return packed.includes("ladx") || packed.includes("linksawakening") || packed.includes("linkawakening") || packed.includes("zeldaawakening");
  }

  function hasZelda2(folded, packed) {
    if (folded.includes("リンクの冒険") || folded.includes("adventure of link")) return true;
    if (/ゼルダの伝説2(?!\d)/.test(packed) || /ゼルダ2(?!\d)/.test(packed) || /ゼルダii(?!i)/.test(packed)) return true;
    if (/zelda2(?!\d)/.test(packed)) return true;
    if (/zeldaii(?!i)/.test(packed)) return true;
    return false;
  }

  function hasAlttp(folded, packed) {
    if (folded.includes("神々のトライフォース") || folded.includes("a link to the past") || folded.includes("link to the past")) return true;
    if (packed.includes("alttp") || packed.includes("lttp")) return true;
    if (/zelda3(?!\d)/.test(packed) || /zeldaiii(?!i)/.test(packed)) return true;
    return false;
  }

  function hasSkyward(game, folded, packed) {
    if (folded.includes("スカイウォード") || folded.includes("skyward")) return true;
    if (packed.includes("sshd")) return true;
    const id = compact(game && game.id);
    return id === "ss" || id === "sshd";
  }

  function hasLaterZelda(folded, packed) {
    const phrases = [
      "ocarina", "時のオカリナ", "majora", "ムジュラ",
      "wind waker", "風のタクト", "twilight princess", "トワイライトプリンセス",
      "skyward", "スカイウォード", "breath of the wild", "ブレスオブザワイルド", "ブレス オブ ザ ワイルド",
      "tears of the kingdom", "ティアーズオブザキングダム", "ティアーズ オブ ザ キングダム",
      "minish", "ふしぎのぼうし", "phantom hourglass", "夢幻の砂時計",
      "spirit tracks", "大地の汽笛", "four swords", "4つの剣", "四つの剣",
      "triforce heroes", "トライフォース3銃士", "link between worlds",
      "oracle of", "不思議の木の実", "echoes of wisdom", "知恵のかりもの",
      "hyrule warriors", "ゼルダ無双"
    ];
    if (phrases.some(phrase => folded.includes(phrase))) return true;
    return packed.includes("botw") || packed.includes("totk") || packed.includes("windwaker") || packed.includes("ocarinaoftime");
  }

  function looksLikeZelda(folded) {
    return /ゼルダ|zelda|ハイラル|hyrule|トライフォース|triforce/.test(folded);
  }

  function bareTitle(game) {
    return fold(game && game.title).replace(/（[^）]*）|\([^)]*\)/g, " ").replace(/\s+/g, " ").trim();
  }

  function hasFirstGame(game, folded, packed) {
    const bare = bareTitle(game);
    if (["ゼルダの伝説", "the legend of zelda", "legend of zelda", "zelda", "ゼルダ"].includes(bare)) return true;
    const id = compact(game && game.id);
    if (["zelda1", "loz", "zeldanes", "neszelda", "fczelda", "thelegendofzelda", "legendofzelda"].includes(id)) return true;
    const edition = /初代|ファミコン|ディスクシステム|\bnes\b|\bfamicom\b|\bfc\b/.test(folded);
    if (edition && looksLikeZelda(folded) && !hasLaterZelda(folded, packed)) return true;
    return false;
  }

  function resolve(game) {
    const declared = explicitVariant(game);
    if (declared) return declared;
    const folded = fold(textOf(game));
    const packed = compact(textOf(game));
    if (!folded) return "alttp";
    if (hasAwakening(folded, packed)) return "awakening";
    if (hasZelda2(folded, packed)) return "zelda2";
    if (hasAlttp(folded, packed)) return "alttp";
    if (hasSkyward(game, folded, packed)) return "ss";
    if (hasLaterZelda(folded, packed)) return "alttp";
    if (hasFirstGame(game, folded, packed)) return "nes";
    return "alttp";
  }

  function assetDir(variant) {
    return VARIANTS[variant] || VARIANTS.alttp;
  }

  function chromeColor(variant) {
    return CHROME[variant] || CHROME.alttp;
  }

  function canonicalThemeId(value) {
    const raw = String(value || "").trim();
    const packed = compact(raw);
    if (raw === "ハイコントラスト" || raw === "ゼルダの伝説" || raw === "ゼルダの伝説ver") return ACCENT_ID;
    if (packed === "accent" || packed === "highcontrast" || packed === "contrast" || packed === "zelda") return ACCENT_ID;
    if (packed === "light" || packed === "dark") return packed;
    return raw;
  }

  function themeLabel(theme) {
    if (!theme) return "";
    if (theme.id === ACCENT_ID || theme.label === "ハイコントラスト" || theme.label === "ゼルダの伝説ver") return ACCENT_LABEL;
    return theme.label || "";
  }

  return {
    ACCENT_ID: ACCENT_ID,
    ACCENT_LABEL: ACCENT_LABEL,
    VARIANTS: VARIANTS,
    resolve: resolve,
    assetDir: assetDir,
    chromeColor: chromeColor,
    canonicalThemeId: canonicalThemeId,
    themeLabel: themeLabel
  };
});
