# ゲームガイドスタジオ

ブラウザだけで動く、どのゲームにも使える攻略チャートです。ゲームを作り、進行・章・タグ・台帳・アイテムの分類・敵の項目・地図の区域を画面から変えられます。コードを書き換えずに、新しいゲームのチャートを始められます。

データはこのブラウザの中に残ります。サーバーはありません。GitHub Pages に置いた静的ファイルだけで動きます。

## できること

- ゲームを作る、切り替える、名前を変える、複製する、削除する。削除は確認したときだけ行い、ほかのゲームは消しません。
- 空のゲーム、RPG、アクションアドベンチャー、メトロイドヴァニアの型から始められます。最初に開くのは、村と森の見本です。
- 見本には、TIPS・メモの囲み、期限、入手、敵、表、チェックリスト、地図の区域が入っています。
- カードの編集、ブロックの順番（flow）、表、リスト、検索、チェック、ライト／ダーク／ゼルダの伝説。
- 「ゼルダの伝説」の見た目は、開いている作品に合わせます。神々のトライフォース、初代、リンクの冒険、夢をみる島で絵が変わります。ゲームデータに `zeldaTheme`（`alttp` / `nes` / `zelda2` / `awakening`）があると、タイトルよりそちらを優先します。
- ゲームごとの JSON 書き出しと、画像入りの ZIP。以前の進行 JSON（`ff7r-guide` を含む差分）は、いま開いているゲームへ読み込めます。
- 画像ライブラリと、ZIP からの一括読み込み。画像はゲームごとの保存領域に分かれます。

## 画面

| 場所 | 役割 |
| --- | --- |
| ゲーム | 一覧、新規作成、複製、削除、JSON / ZIP |
| ルート | 進行と章のカード。チェックは進行ごとに別です |
| 台帳 | クエスト、実績、アイテム、エネミー。名前と表示は設定で変えます |
| 設定 › ゲームの構成 | タイトル、進行、章、タグ、画面、アイテム分類、敵の項目、地図の区域 |
| 設定 › 画像ライブラリ | 地図とカードの画像。フォルダと ZIP |

編集をオンにすると、カードの追加、並べ替え、TIPS の囲み、表、リストが使えます。新しく作ったカードでも、本文・入手・敵・期限の並びは flow として残ります。

## ファイル

| ファイル | 役割 |
| --- | --- |
| `index.html` | 画面 |
| `app.js` | 表示、チェック、検索 |
| `studio.js` | ゲームの切り替えと構成の編集 |
| `projects.js` | ゲームごとの保存 |
| `card-edit.js` | カード編集 |
| `progress.js` | 進行 JSON とブロック |
| `data/presets.js` | 新しいゲームの型 |
| `data/*.js` | 最初に入っている見本 |
| `data/zelda2.js` | 同梱の『リンクの冒険』（通常版・一本道）。見本と並べてゲーム一覧に出る |
| `data/zelda2video.js` | 同梱の『リンクの冒険（動画ルート）』。通常版とは別のゲームとして一覧に出る |
| `data/ff-resonance.js` | 同梱の『ファイナルファンタジー レゾナンス』（100%完全クリア・一本道）。ゲーム一覧に出る |
| `data/zelda-oracles.js` | 『ふしぎの木の実』両順の攻略・指輪・合言葉・ボス |
| `maps/oracles-*.webp` | 大地・ウーラ・時空の地形と収集地点、階別の部屋配置 |
| `theme-zelda.js` | 「ゼルダの伝説」を、開いている作品の見た目に振り分ける |
| `theme/zelda/` | 神々のトライフォースの絵。判別できないときもこちら |
| `theme/zelda-nes/` | 初代ゼルダの伝説の絵 |
| `theme/zelda-2/` | リンクの冒険の絵 |
| `theme/zelda-awakening/` | 夢をみる島の絵 |
| `sw.js` | オフライン用キャッシュ（`game-guide-studio-v36`） |

保存キーは `ggs-` で始まり、ゲームごとに分かれます。見本は `ggs-sample-` です。

## ローカルで開く

```bash
python -m http.server 8765
```

ブラウザで `http://127.0.0.1:8765/` を開きます。ファイルを直接開くと、サービスワーカーは使えません。

検査は依存パッケージなしです。

```bash
node validate-guide.js
node test-guide.js
```

## GitHub Pages

`main` ブランチのルートを、そのまま公開できます。

1. リポジトリの Settings → Pages を開く
2. Build and deployment の Branch を `main`、Folder を `/ (root)` にする
3. 保存する

公開 URL は `https://<ユーザー名>.github.io/game-guide-studio/` です。`.nojekyll` があるので、Jekyll はファイルを加工しません。ビルド手順はありません。

通信があるときに一度開くと、次からはオフラインでも直前の版を表示します。キャッシュ名を変えるときは、`data/game.js` の `cache`、`sw.js` の `CACHE`、`index.html` の `?v=` を同じ文字列にします。

## ライセンス

コードは [LICENSE-CODE.md](LICENSE-CODE.md)（MIT）です。見本の文章は、このツールの説明用です。特定のゲームの画像や文章は含みません。

## ふしぎの木の実

「ゲーム」で『ゼルダの伝説 ふしぎの木の実』を開き、①大地、②時空・連動、③時空・おもいで、④大地・連動の順で進めます。以前に個別に読み込んだゲームは別の保存枠です。

「地図」から地上・収集・四季・海底・透明床を切り替えます。44枚のうち、16迷宮と両方の勇者の洞窟は階別の部屋と訪問順を表示し、7迷宮に「仕掛け」タブがあります。414枚のカードで、以前のカードIDを維持しています。地上は画面単位、区間図は要所の接続、ブロック図は一部の部屋を抜粋。全扉・全マス・全宝箱や抽選の所要時間は未検証です。

地名と座標・部屋記号は[nJOY](https://i-njoy.net/zd7_top.html)の各章と照合。地形の参照先は[ホロドラム](https://zeldawiki.wiki/wiki/Holodrum)、[ウーラ](https://i-njoy.net/zd7_d11.html)、[ラブレンヌ](https://zeldawiki.wiki/wiki/Labrynna)。指輪は[大地](https://zeldacollection.de/en/walkthroughs/oracle-of-seasons/all-64-magic-rings/)・[時空](https://zeldacollection.de/en/walkthroughs/oracle-of-ages/all-64-magic-rings/)も参照。地図は攻略用の独自の図です。



### 地図の確認範囲

[大地・通常](https://www.youtube.com/watch?v=h0XGRnVwDvs&t=794s) の13分14秒付近で四隅のブロックと鍵、[32分10秒付近](https://www.youtube.com/watch?v=h0XGRnVwDvs&t=1930s)で氷と南岸の岩、34分42秒付近でフシギの実を確認。[時空・連動](https://www.youtube.com/watch?v=eyzJTpR9934&t=20167s) の5時間36分付近で桟橋、5時間38分付近で図書館、[5時間45分付近](https://www.youtube.com/watch?v=eyzJTpR9934&t=20722s)で王宮から番人までを再生して照合。全編の検証や実機通しプレイは未実施。映像は同梱していません。

[海底と図書館](https://www.thonky.com/zelda-oracle-of-ages/ambi-palace)、[ミカヅキ島](https://zeldauniverse.net/guides/oracle-of-ages/sidequests/pieces-of-heart/)、[あらしの海](https://www.thonky.com/zelda-oracle-of-ages/sea-of-storms)、[四季の変化](https://i-njoy.net/zd7_d19.html)も照合。時空Lv8の石板は一覧と本文に座標差があるため、[北西の箱](https://www.youtube.com/watch?v=eyzJTpR9934&t=23594s)と[南東のトロッコ](https://www.youtube.com/watch?v=eyzJTpR9934&t=23906s)を[地下2階の部屋図](https://i-njoy.net/zd7_j08.html)と照合し、北西B1・南東F5としています。
