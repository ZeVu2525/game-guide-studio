/* ゲームの切り替えと、トラック・章・タグ・台帳・敵の項目・地図区域の編集。 */
(function () {
  if (!globalThis.GuideProjects || !globalThis.GAME) return;

  const style = document.createElement("style");
  style.textContent = [
    "#game-switcher{flex:0 0 auto}",
    "#game-modal,#game-new-modal{position:fixed;z-index:300;inset:0;display:flex;align-items:flex-end;justify-content:center;padding:12px;background:rgba(2,10,18,.55);box-sizing:border-box}",
    "#game-modal[hidden],#game-new-modal[hidden]{display:none}",
    ".game-card{width:min(880px,100%);max-height:min(88vh,820px);overflow:auto;padding:16px;border-radius:12px;background:var(--bg2);color:var(--fg);box-sizing:border-box}",
    ".game-card h2{margin:0 0 8px}",
    ".game-list{display:grid;gap:8px;margin:12px 0}",
    ".game-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:8px;border:1px solid var(--line);border-radius:8px;background:var(--bg)}",
    ".game-row strong{flex:1 1 180px}",
    ".game-row button,.game-actions button,.schema-row button{min-height:40px;padding:6px 10px;border:1px solid var(--line);border-radius:8px;background:var(--bg3);color:inherit;font:inherit;cursor:pointer}",
    ".game-actions{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 0}",
    ".schema-grid{display:grid;gap:16px}",
    ".schema-block{padding:12px;border:1px solid var(--line);border-radius:10px;background:var(--bg)}",
    ".schema-block h3{margin:0 0 8px;font-size:18px}",
    ".schema-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0}",
    ".schema-row input[type=text],.schema-row select,.schema-row textarea,.game-card input[type=text],.game-card select{flex:1 1 140px;min-width:0;min-height:40px;padding:6px 8px;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:inherit;font:inherit}",
    ".schema-section{padding-left:18px}",
    ".schema-row label{display:flex;align-items:center;gap:4px;white-space:nowrap}",
    "@media(min-width:900px){#game-modal,#game-new-modal{align-items:center}.schema-grid{grid-template-columns:1fr 1fr}.schema-block.wide{grid-column:1 / -1}}"
  ].join("");
  document.head.appendChild(style);

  const host = document.createElement("div");
  host.innerHTML = [
    '<div id="game-modal" hidden><div class="game-card" role="dialog" aria-modal="true" aria-labelledby="game-modal-title">',
    '<div class="howto-bar"><h2 id="game-modal-title">ゲーム</h2><button type="button" id="game-modal-close" class="ghost">閉じる</button></div>',
    '<p class="lead">チャートはゲームごとに分かれます。削除は確認したときだけ行い、ほかのゲームは残します。</p>',
    '<div id="game-list" class="game-list"></div>',
    '<div class="game-actions">',
    '<button type="button" id="game-new">新しいゲーム</button>',
    '<button type="button" id="game-export-json">JSONを書き出す</button>',
    '<button type="button" id="game-export-zip">ZIPを書き出す</button>',
    '<button type="button" id="game-import">読み込む</button>',
    '</div>',
    '<p id="game-modal-note" class="lead"></p>',
    '</div></div>',
    '<div id="game-new-modal" hidden><div class="game-card" role="dialog" aria-modal="true" aria-labelledby="game-new-title">',
    '<div class="howto-bar"><h2 id="game-new-title">新しいゲーム</h2><button type="button" id="game-new-close" class="ghost">閉じる</button></div>',
    '<label class="schema-row"><span>名前</span><input id="game-new-name" type="text" value="新しいゲーム"></label>',
    '<label class="schema-row"><span>型</span><select id="game-new-preset"></select></label>',
    '<div class="game-actions"><button type="button" id="game-new-create">作成する</button></div>',
    '</div></div>',
    '<input id="game-import-file" type="file" accept=".json,.zip,application/json,application/zip" hidden>'
  ].join("");
  document.body.appendChild(host);

  const projects = GuideProjects;
  const modal = document.getElementById("game-modal");
  const newer = document.getElementById("game-new-modal");
  const note = document.getElementById("game-modal-note");

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, ch => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[ch]));
  }

  function reload() {
    location.reload();
  }

  function confirmBox(message, okLabel) {
    if (globalThis.GuideApp && GuideApp.askConfirm) return GuideApp.askConfirm(message, okLabel);
    return Promise.resolve(window.confirm(message));
  }

  function paintList() {
    const list = document.getElementById("game-list");
    list.innerHTML = projects.listGames().map(game => {
      return `<div class="game-row" data-game="${esc(game.id)}"><strong>${esc(game.title)}${game.active ? "（開いている）" : ""}</strong>` +
        `<button type="button" data-game-open="${esc(game.id)}">開く</button>` +
        `<button type="button" data-game-rename="${esc(game.id)}">名前</button>` +
        `<button type="button" data-game-copy="${esc(game.id)}">複製</button>` +
        (projects.loadBackup && projects.loadBackup(game.id) ? `<button type="button" data-game-restore="${esc(game.id)}">前の版に戻す</button>` : "") +
        `<button type="button" data-game-delete="${esc(game.id)}">削除</button></div>`;
    }).join("") || "<p>ゲームがありません。</p>";
  }

  function openModal() {
    note.textContent = "";
    const version = (globalThis.GAME && GAME.cache) || "game-guide-studio-v34";
    const needed = [
      ["zelda2", "data/zelda2.js"],
      ["zelda2-video", "data/zelda2video.js"],
      ["ff-resonance", "data/ff-resonance.js"]
    ].filter(pair => !(globalThis.BUNDLED_GAMES || []).some(pack => pack && pack.game && pack.game.id === pair[0]));
    const paint = () => {
      if (projects.syncBundled) projects.syncBundled();
      paintList();
    };
    if (needed.length) {
      let left = needed.length;
      needed.forEach(pair => {
        const script = document.createElement("script");
        script.src = pair[1] + "?v=" + encodeURIComponent(version);
        const done = () => { if (--left === 0) paint(); };
        script.onload = done;
        script.onerror = done;
        document.head.appendChild(script);
      });
    }
    paint();
    modal.hidden = false;
  }

  function currentExtra() {
    const extra = {};
    try {
      if (globalThis.GuideApp && GuideApp.getBook) extra.cards = GuideApp.getBook();
      const raw = localStorage.getItem(GAME.storage.state);
      if (raw) extra.state = JSON.parse(raw);
    } catch (error) {}
    return extra;
  }

  function download(name, bytes, type) {
    const blob = bytes instanceof Blob ? bytes : new Blob([bytes], { type: type || "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  async function imageRecords() {
    if (!globalThis.GuideImages || !GuideImages.allBlobs) return [];
    const rows = await GuideImages.allBlobs();
    const out = [];
    for (const row of rows || []) {
      if (!row || !row.blob) continue;
      const bytes = new Uint8Array(await row.blob.arrayBuffer());
      out.push({ name: "images/" + String(row.id || "image.png").replace(/^\/+/, ""), bytes: bytes, type: row.type || row.blob.type || "" });
    }
    return out;
  }

  async function writeImages(dbName, files) {
    if (!files.length || !dbName || !window.indexedDB) return;
    await new Promise((resolve, reject) => {
      const request = indexedDB.open(dbName, 2);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains("files")) db.createObjectStore("files", { keyPath: "id" });
        if (!db.objectStoreNames.contains("folders")) db.createObjectStore("folders", { keyPath: "id" });
      };
      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        const db = request.result;
        const tx = db.transaction("files", "readwrite");
        files.forEach(file => {
          const id = file.name.replace(/^images\//, "");
          const blob = new Blob([file.bytes], { type: file.type || "image/png" });
          tx.objectStore("files").put({ id: id, folder: id.split("/")[0] || "images", name: id.split("/").pop(), blob: blob, type: blob.type });
        });
        tx.oncomplete = () => { db.close(); resolve(); };
        tx.onerror = () => { db.close(); reject(tx.error); };
      };
    });
  }

  async function copyImages(fromId, toId) {
    const files = await imageRecords();
    if (fromId !== GAME.id) return;
    await writeImages(projects.storageFor(toId).imagesDb, files.map(file => ({
      name: file.name,
      bytes: file.bytes,
      type: file.type
    })));
  }

  function alignChapters(trackId, removedId) {
    if (!globalThis.GuideApp || !GuideApp.getBook || !GuideApp.setCardBook || !globalThis.GuideProgress) return;
    const book = JSON.parse(JSON.stringify(GuideApp.getBook()));
    const saved = book.chapterLists && book.chapterLists[trackId];
    const next = GuideProgress.alignChapterList(saved, GAME.chapters[trackId] || [], removedId || "");
    if (!next) return;
    book.chapterLists = Object.assign({}, book.chapterLists, { [trackId]: next });
    GuideApp.setCardBook(book, "チャプター");
  }

  function refresh() {
    if (globalThis.GuideApp && GuideApp.rebuild) GuideApp.rebuild();
    else location.reload();
  }

  function showBundleNotice() {
    const banner = document.getElementById("bundle-update");
    if (!banner || !projects.bundleNotice) return;
    const notice = projects.bundleNotice();
    banner.hidden = !notice;
    const text = document.getElementById("bundle-update-text");
    if (text && notice) text.textContent = "このチャートの新しい版があります";
  }

  const bundleApply = document.getElementById("bundle-update-apply");
  if (bundleApply) {
    bundleApply.addEventListener("click", () => {
      const notice = projects.bundleNotice && projects.bundleNotice();
      if (!notice) return;
      const result = projects.applyBundledUpdate(notice.id);
      if (!result || !result.ok) {
        const failed = document.getElementById("bundle-update-text");
        if (failed) failed.textContent = "置き換える前の控えを保存できなかったので、チャートはそのままです。";
        return;
      }
      download("game-guide-" + notice.id + "-edited.json", JSON.stringify(result.exported, null, 2), "application/json");
      if (notice.id === (globalThis.GAME && GAME.id)) reload();
      else showBundleNotice();
    });
  }
  const bundleKeep = document.getElementById("bundle-update-keep");
  if (bundleKeep) {
    bundleKeep.addEventListener("click", () => {
      const notice = projects.bundleNotice && projects.bundleNotice();
      if (notice && projects.dismissBundleUpdate) projects.dismissBundleUpdate(notice.id);
      showBundleNotice();
    });
  }
  showBundleNotice();

  document.getElementById("game-switcher").addEventListener("click", openModal);
  document.getElementById("game-modal-close").addEventListener("click", () => { modal.hidden = true; });
  modal.addEventListener("click", event => { if (event.target === modal) modal.hidden = true; });
  document.getElementById("game-new-close").addEventListener("click", () => { newer.hidden = true; });
  newer.addEventListener("click", event => { if (event.target === newer) newer.hidden = true; });

  document.getElementById("game-list").addEventListener("click", async event => {
    const open = event.target.closest("[data-game-open]");
    const rename = event.target.closest("[data-game-rename]");
    const copy = event.target.closest("[data-game-copy]");
    const remove = event.target.closest("[data-game-delete]");
    const restore = event.target.closest("[data-game-restore]");
    if (restore) {
      const id = restore.getAttribute("data-game-restore");
      if (projects.restorePackBackup && projects.restorePackBackup(id)) reload();
      return;
    }
    if (open) {
      const id = open.getAttribute("data-game-open");
      if (id === GAME.id) { modal.hidden = true; return; }
      if (projects.switchGame(id)) reload();
      return;
    }
    if (rename) {
      const id = rename.getAttribute("data-game-rename");
      const game = projects.listGames().find(item => item.id === id);
      const title = window.prompt("ゲームの名前", game ? game.title : "");
      if (!title || !title.trim()) return;
      projects.renameGame(id, title.trim());
      if (id === GAME.id) refresh();
      paintList();
      return;
    }
    if (copy) {
      const id = copy.getAttribute("data-game-copy");
      const next = projects.duplicateGame(id);
      if (id === GAME.id) await copyImages(id, next);
      note.textContent = "複製しました。開くと、そのコピーに移ります。";
      paintList();
      return;
    }
    if (remove) {
      const id = remove.getAttribute("data-game-delete");
      const game = projects.listGames().find(item => item.id === id);
      const last = projects.listGames().length === 1;
      const message = last
        ? "「" + (game ? game.title : "このゲーム") + "」を削除します。最後の1つなので、確認のあと空のゲームを新しく作ります。ほかのデータは消しません。"
        : "「" + (game ? game.title : "このゲーム") + "」を削除します。このゲームのチャートとチェックだけを消します。ほかのゲームは残ります。";
      const yes = await confirmBox(message, "削除する");
      if (!yes) return;
      const result = projects.deleteGame(id);
      if (result && result.ok) reload();
    }
  });

  document.getElementById("game-new").addEventListener("click", () => {
    const select = document.getElementById("game-new-preset");
    const presets = (globalThis.GuidePresets && GuidePresets.list()) || [];
    select.innerHTML = presets.map(item => `<option value="${esc(item.id)}">${esc(item.label)}</option>`).join("");
    newer.hidden = false;
    document.getElementById("game-new-name").focus();
  });

  document.getElementById("game-new-create").addEventListener("click", () => {
    const title = document.getElementById("game-new-name").value.trim() || "新しいゲーム";
    const preset = document.getElementById("game-new-preset").value || "blank";
    const id = projects.createGame(preset, title);
    projects.switchGame(id);
    reload();
  });

  document.getElementById("game-export-json").addEventListener("click", () => {
    projects.saveActiveFromGlobals();
    const payload = projects.exportPackage(GAME.id, currentExtra());
    download("game-guide-" + GAME.id + ".json", JSON.stringify(payload, null, 2), "application/json");
    note.textContent = "JSONを保存しました。画像はZIPの方に入ります。";
  });

  document.getElementById("game-export-zip").addEventListener("click", async () => {
    projects.saveActiveFromGlobals();
    const payload = projects.exportPackage(GAME.id, currentExtra());
    const files = [{ name: "game.json", bytes: new TextEncoder().encode(JSON.stringify(payload)) }];
    const images = await imageRecords();
    images.forEach(file => files.push(file));
    const zip = GuideZip.zipStore(files);
    download("game-guide-" + GAME.id + ".zip", new Blob([zip], { type: "application/zip" }));
    note.textContent = "ZIPを保存しました。ゲームのJSONと、このブラウザの画像が入っています。";
  });

  document.getElementById("game-import").addEventListener("click", () => {
    document.getElementById("game-import-file").click();
  });

  document.getElementById("game-import-file").addEventListener("change", async event => {
    const file = event.target.files && event.target.files[0];
    event.target.value = "";
    if (!file) return;
    try {
      if (/\.zip$/i.test(file.name) || file.type === "application/zip") {
        const bytes = new Uint8Array(await file.arrayBuffer());
        const entries = GuideZip.unzip(bytes);
        const json = entries.find(entry => /(^|\/)game\.json$/i.test(entry.name));
        if (!json) throw new Error("json");
        const payload = JSON.parse(new TextDecoder().decode(json.bytes));
        if (!projects.isGamePackage(payload)) throw new Error("package");
        const id = projects.importPackage(payload);
        const images = entries.filter(entry => /^images\//.test(entry.name) && !entry.method);
        await writeImages(projects.storageFor(id).imagesDb, images);
        projects.switchGame(id);
        reload();
        return;
      }
      const payload = JSON.parse(await file.text());
      if (projects.isGamePackage(payload)) {
        const id = projects.importPackage(payload);
        projects.switchGame(id);
        reload();
        return;
      }
      const bundle = GuideProgress.acceptBundle(payload);
      if (!bundle) throw new Error("bundle");
      const yes = await confirmBox("このファイルは進行と編集の差分です。いま開いているゲームに読み込みます。ゲーム自体は消しません。", "読み込む");
      if (!yes) return;
      if (globalThis.GuideApp && GuideApp.importBundle) GuideApp.importBundle(bundle);
      modal.hidden = true;
      note.textContent = "";
    } catch (error) {
      note.textContent = "読み込めませんでした。ゲームのJSON、ZIP、または以前の進行JSONを選んでください。";
    }
  });

  function rowButtons(kind, id, extra) {
    return `<button type="button" data-schema-up="${esc(kind)}" data-schema-id="${esc(id)}">↑</button>` +
      `<button type="button" data-schema-down="${esc(kind)}" data-schema-id="${esc(id)}">↓</button>` +
      (extra || "") +
      `<button type="button" data-schema-del="${esc(kind)}" data-schema-id="${esc(id)}">削除</button>`;
  }

  function structureHtml() {
    const tracks = GAME.tracks.map(track => {
      const chapters = liveChapters(track.id).map(chapter => {
        const sections = liveSections(track.id, chapter.id).map(section =>
          `<div class="schema-row schema-section" data-track="${esc(track.id)}">` +
          `<span>区分名</span><input type="text" data-schema-section="title" data-schema-id="${esc(section.id)}" value="${esc(GuideProgress.sectionName(section.title))}" placeholder="区分名">` +
          `<span>小見出し</span><textarea data-schema-section="note" data-schema-id="${esc(section.id)}" placeholder="小見出し">${esc(section.note || "")}</textarea></div>`
        ).join("");
        return `<div class="schema-row" data-track="${esc(track.id)}"><span>章</span><input type="text" data-schema-label="chapter" data-schema-id="${esc(chapter.id)}" value="${esc(chapter.title)}">` +
          rowButtons("chapter", chapter.id) + `</div>` + sections;
      }).join("");
      return `<div class="schema-block"><h3>進行: ${esc(track.label)}</h3>` +
        `<div class="schema-row"><input type="text" data-schema-label="track" data-schema-id="${esc(track.id)}" value="${esc(track.label)}">` +
        rowButtons("track", track.id) + `</div>` +
        chapters +
        `<div class="schema-row"><input type="text" data-schema-chapter-name="${esc(track.id)}" placeholder="章の名前"><button type="button" data-schema-add-chapter="${esc(track.id)}">章を追加</button></div></div>`;
    }).join("");
    const tones = (globalThis.GuidePresets && GuidePresets.TONES) || ["story", "deadline", "request", "optional", "trophy", "item", "battle", "tips"];
    const toneLabel = { story: "進行", deadline: "期限", request: "依頼", optional: "任意", trophy: "実績", item: "入手", battle: "戦闘", tips: "ヒント" };
    const flags = GAME.flags.map(flag => {
      const options = tones.map(tone => `<option value="${tone}"${flag.tone === tone ? " selected" : ""}>${toneLabel[tone] || tone}</option>`).join("");
      return `<div class="schema-row"><input type="text" data-schema-label="flag" data-schema-id="${esc(flag.id)}" value="${esc(flag.label)}">` +
        `<select data-schema-tone="${esc(flag.id)}">${options}</select>` +
        `<label><input type="checkbox" data-schema-band="${esc(flag.id)}"${flag.band ? " checked" : ""}>帯</label>` +
        rowButtons("flag", flag.id) + `</div>`;
    }).join("");
    const hubs = GAME.hubs.map(hub => {
      const locked = hub.kind === "route" || hub.kind === "settings";
      return `<div class="schema-row"><input type="text" data-schema-label="hub" data-schema-id="${esc(hub.id)}" value="${esc(hub.label)}">` +
        `<label><input type="checkbox" data-schema-hide="${esc(hub.id)}"${hub.hidden ? "" : " checked"}${hub.kind === "settings" || hub.kind === "route" ? " disabled" : ""}>表示</label>` +
        (locked ? "" : `<button type="button" data-schema-del="hub" data-schema-id="${esc(hub.id)}">削除</button>`) +
        `</div>`;
    }).join("");
    const itemsHub = GAME.hubs.find(hub => hub.kind === "items");
    const categories = itemsHub ? (itemsHub.sections || []).map(section =>
      `<div class="schema-row"><input type="text" data-schema-label="category" data-schema-id="${esc(section.catalog)}" value="${esc(section.label)}">` +
      rowButtons("category", section.catalog) + `</div>`
    ).join("") : "<p>アイテムの画面がありません。</p>";
    const fields = (GAME.enemyFields || []).map(field =>
      `<div class="schema-row"><input type="text" data-schema-label="efield" data-schema-id="${esc(field.id)}" value="${esc(field.label)}">` +
      rowButtons("efield", field.id) + `</div>`
    ).join("");
    const ekinds = (GAME.enemyKinds || []).map(kind =>
      `<div class="schema-row"><input type="text" data-schema-label="ekind" data-schema-id="${esc(kind.id)}" value="${esc(kind.label)}">` +
      `<button type="button" data-schema-del="ekind" data-schema-id="${esc(kind.id)}">削除</button></div>`
    ).join("");
    const maps = (GAME.maps || []).map(map =>
      `<div class="schema-row"><input type="text" data-schema-label="map" data-schema-id="${esc(map.id)}" value="${esc(map.label)}">` +
      `<button type="button" data-schema-del="map" data-schema-id="${esc(map.id)}">削除</button></div>`
    ).join("");
    return `<div class="schema-grid">
      <section class="schema-block wide"><h3>ゲーム</h3>
        <label class="schema-row"><span>タイトル</span><input id="schema-title" type="text" value="${esc(GAME.title)}"></label>
        <label class="schema-row"><span>副題</span><input id="schema-subtitle" type="text" value="${esc(GAME.subtitle || "")}"></label>
        <button type="button" id="schema-meta-save">タイトルを保存</button>
      </section>
      <section class="schema-block wide"><h3>進行と章</h3>${tracks}
        <div class="schema-row"><input id="schema-track-name" type="text" placeholder="進行の名前"><button type="button" id="schema-track-add">進行を追加</button></div>
      </section>
      <section class="schema-block"><h3>タグ</h3>${flags}
        <div class="schema-row"><input id="schema-flag-name" type="text" placeholder="タグの名前"><button type="button" id="schema-flag-add">タグを追加</button></div>
      </section>
      <section class="schema-block"><h3>画面</h3><p class="lead">表示を外しても、中のデータは残ります。ルートと設定は消せません。</p>${hubs}
        <div class="schema-row"><input id="schema-hub-name" type="text" placeholder="台帳の名前"><button type="button" id="schema-hub-add">台帳を追加</button></div>
      </section>
      <section class="schema-block"><h3>アイテムの分類</h3>${categories}
        <div class="schema-row"><input id="schema-cat-name" type="text" placeholder="分類の名前"><button type="button" id="schema-cat-add">分類を追加</button></div>
      </section>
      <section class="schema-block"><h3>エネミーの項目</h3><p class="lead">このゲームの敵とボスに出す欄です。初期値はHP、弱点、耐性、ドロップ、出現です。</p>${fields}
        <div class="schema-row"><input id="schema-field-name" type="text" placeholder="項目の名前"><button type="button" id="schema-field-add">項目を追加</button></div>
        <h3>種類</h3>${ekinds}
        <div class="schema-row"><input id="schema-kind-name" type="text" placeholder="種類の名前"><button type="button" id="schema-kind-add">種類を追加</button></div>
      </section>
      <section class="schema-block"><h3>地図の区域</h3><p class="lead">画像は下の画像ライブラリに入ります。区域の名前だけをここで変えます。</p>${maps}
        <div class="schema-row"><input id="schema-map-name" type="text" placeholder="区域の名前"><button type="button" id="schema-map-add">区域を追加</button></div>
      </section>
    </div>`;
  }

  function mountSettings(root) {
    const view = root.querySelector('[data-settings-pane="view"]');
    if (!view || view.querySelector("#game-structure")) return;
    const block = document.createElement("div");
    block.innerHTML = `<h3>ゲームの構成</h3><p class="lead">トラック、章、区分名、小見出し、タグ、画面、アイテムの分類、敵の項目、地図の区域を、このゲームの中で変えます。コードは書き換えません。変えても、カードやチェックは消しません。</p><div id="game-structure"></div>`;
    view.prepend(block);
    paintStructure();
  }

  function paintStructure() {
    const box = document.getElementById("game-structure");
    if (box) box.innerHTML = structureHtml();
  }

  function after(trackId, removedId) {
    if (trackId) alignChapters(trackId, removedId);
    refresh();
  }

  function liveChapters(trackId) {
    if (globalThis.GuideApp && GuideApp.chapterList) return GuideApp.chapterList(trackId);
    return GAME.chapters[trackId] || [];
  }

  function liveSections(trackId, chapterId) {
    const book = globalThis.GuideApp && GuideApp.getBook ? GuideApp.getBook() : {};
    if (!globalThis.GuideProgress) return [];
    const rows = GuideProgress.mergeTrack(ROUTE, GAME.chapters[trackId] || [], book, trackId) || [];
    const row = rows.find(item => item.chapterId === chapterId);
    return (row && row.sections) || [];
  }

  document.body.addEventListener("click", async event => {
    const box = event.target.closest("#game-structure");
    if (!box) return;
    event.stopPropagation();
    const id = GAME.id;
    if (event.target.id === "schema-meta-save") {
      projects.setMeta(id, {
        title: document.getElementById("schema-title").value.trim() || GAME.title,
        subtitle: document.getElementById("schema-subtitle").value.trim()
      });
      refresh();
      return;
    }
    if (event.target.id === "schema-track-add") {
      projects.addTrack(id, document.getElementById("schema-track-name").value.trim() || "新しい進行");
      refresh();
      return;
    }
    if (event.target.id === "schema-flag-add") {
      projects.addFlag(id, document.getElementById("schema-flag-name").value.trim() || "新しいタグ");
      refresh();
      return;
    }
    if (event.target.id === "schema-hub-add") {
      projects.addCatalogHub(id, document.getElementById("schema-hub-name").value.trim() || "新しい台帳");
      refresh();
      return;
    }
    if (event.target.id === "schema-cat-add") {
      projects.addItemCategory(id, document.getElementById("schema-cat-name").value.trim() || "新しい分類");
      refresh();
      return;
    }
    if (event.target.id === "schema-field-add") {
      projects.addEnemyField(id, document.getElementById("schema-field-name").value.trim() || "新しい項目");
      refresh();
      return;
    }
    if (event.target.id === "schema-kind-add") {
      projects.addEnemyKind(id, document.getElementById("schema-kind-name").value.trim() || "新しい種類");
      refresh();
      return;
    }
    if (event.target.id === "schema-map-add") {
      projects.addMap(id, document.getElementById("schema-map-name").value.trim() || "新しい区域");
      refresh();
      return;
    }
    const addChapter = event.target.closest("[data-schema-add-chapter]");
    if (addChapter) {
      event.stopPropagation();
      const trackId = addChapter.getAttribute("data-schema-add-chapter");
      const input = box.querySelector('[data-schema-chapter-name="' + trackId + '"]');
      projects.addChapter(id, trackId, (input && input.value.trim()) || "");
      after(trackId);
      return;
    }
    const del = event.target.closest("[data-schema-del]");
    if (del) {
      const kind = del.getAttribute("data-schema-del");
      const target = del.getAttribute("data-schema-id");
      const yes = await confirmBox("この項目を一覧から外します。カードやチェックの中身は、自動では消しません。", "外す");
      if (!yes) return;
      if (kind === "track") { projects.removeTrack(id, target); refresh(); }
      if (kind === "chapter") {
        const trackId = del.closest("[data-track]").getAttribute("data-track");
        projects.removeChapter(id, trackId, target);
        after(trackId, target);
      }
      if (kind === "flag") { projects.removeFlag(id, target); refresh(); }
      if (kind === "hub") { projects.removeHub(id, target); refresh(); }
      if (kind === "category") { projects.removeItemCategory(id, target); refresh(); }
      if (kind === "efield") { projects.removeEnemyField(id, target); refresh(); }
      if (kind === "ekind") { projects.removeEnemyKind(id, target); refresh(); }
      if (kind === "map") { projects.removeMap(id, target); refresh(); }
      return;
    }
    const up = event.target.closest("[data-schema-up]");
    const down = event.target.closest("[data-schema-down]");
    const move = up || down;
    if (move) {
      const kind = move.getAttribute(up ? "data-schema-up" : "data-schema-down");
      const target = move.getAttribute("data-schema-id");
      const delta = up ? -1 : 1;
      if (kind === "track") projects.moveTrack(id, target, delta);
      if (kind === "chapter") {
        const trackId = move.closest("[data-track]").getAttribute("data-track");
        projects.moveChapter(id, trackId, target, delta);
        after(trackId);
        return;
      }
      if (kind === "flag") projects.moveFlag(id, target, delta);
      if (kind === "category") projects.moveItemCategory(id, target, delta);
      if (kind === "efield") projects.moveEnemyField(id, target, delta);
      refresh();
    }
  });

  document.body.addEventListener("change", event => {
    const box = event.target.closest("#game-structure");
    if (!box) return;
    const id = GAME.id;
    const input = event.target;
    if (input.hasAttribute("data-schema-label")) {
      const kind = input.getAttribute("data-schema-label");
      const target = input.getAttribute("data-schema-id");
      const label = input.value.trim();
      if (!label) return;
      const redraw = () => setTimeout(refresh, 0);
      if (kind === "track") { projects.renameTrack(id, target, label); redraw(); }
      if (kind === "chapter") {
        const trackId = input.closest("[data-track]").getAttribute("data-track");
        if (globalThis.GuideApp && GuideApp.renameDisplayedChapter) GuideApp.renameDisplayedChapter(trackId, target, label);
        else {
          projects.renameChapter(id, trackId, target, label);
          setTimeout(() => after(trackId), 0);
        }
      }
      if (kind === "flag") { projects.updateFlag(id, target, { label: label }); redraw(); }
      if (kind === "hub") { projects.renameHub(id, target, label); redraw(); }
      if (kind === "category") { projects.renameItemCategory(id, target, label); redraw(); }
      if (kind === "efield") { projects.updateEnemyField(id, target, label); redraw(); }
      if (kind === "ekind") { projects.renameEnemyKind(id, target, label); redraw(); }
      if (kind === "map") { projects.renameMap(id, target, label); redraw(); }
      return;
    }
    if (input.hasAttribute("data-schema-section")) {
      const sectionId = input.getAttribute("data-schema-id");
      const kind = input.getAttribute("data-schema-section");
      if (!sectionId || !globalThis.GuideApp || !GuideApp.updateDisplayedSection) return;
      if (kind === "title" && !input.value.trim()) return;
      GuideApp.updateDisplayedSection(sectionId, kind === "note" ? { note: input.value } : { title: input.value.trim() });
      return;
    }
    const redraw = () => setTimeout(refresh, 0);
    if (input.hasAttribute("data-schema-tone")) {
      projects.updateFlag(id, input.getAttribute("data-schema-tone"), { tone: input.value });
      redraw();
      return;
    }
    if (input.hasAttribute("data-schema-band")) {
      projects.updateFlag(id, input.getAttribute("data-schema-band"), { band: input.checked });
      redraw();
      return;
    }
    if (input.hasAttribute("data-schema-hide")) {
      projects.toggleHub(id, input.getAttribute("data-schema-hide"), !input.checked);
      redraw();
    }
  });

  globalThis.GuideStudio = { mountSettings: mountSettings, paintStructure: paintStructure };
})();
