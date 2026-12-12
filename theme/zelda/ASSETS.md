# テーマの絵の枠

四つのフォルダは、この表と同じファイル名です。公式のスプライトは入れず、ここに描いた絵を置き換えて使います。

実画像の縦横比が違っても、画面は `contain` で枠の中に収めます。初代とリンクの冒険、神々のトライフォースはドットを保つため `image-rendering: pixelated` です。夢をみる島はなめらかに描きます。

背景が透けるファイルは、余白を透明にしてください。

| ファイル | 幅 | 高さ | 透過 | 収め方 | 役割 | 出す場所 |
| --- | ---: | ---: | --- | --- | --- | --- |
| link.svg | 32 | 32 | する | contain | 勇者の立ち姿 | タイトル横、画像の並び |
| link-walk.svg | 32 | 32 | する | contain | 勇者の歩き姿 | タイトル横のアニメーション |
| link-ready.svg | 32 | 32 | する | contain | アイテムを構えた勇者 | 進行バーの端、画像の並び |
| link-guard.svg | 32 | 32 | する | contain | 盾を構えた勇者 | カードがないとき、画像の並び |
| npc-fairy.svg | 32 | 32 | する | contain | 妖精 | TIPSの囲み、画像の並び |
| npc-elder.svg | 32 | 32 | する | contain | 案内する人 | カードがないとき、画像の並び |
| npc-shop.svg | 32 | 32 | する | contain | 店の人 | フッター、画像の並び |
| sword.svg | 30 | 30 | する | contain | 剣 | 章見出し、エネミータブ、戦闘タグ、アイテムの並び |
| shield.svg | 30 | 27 | する | contain | 盾 | アイテムの並び、画像の並び |
| bow.svg | 30 | 24 | する | contain | 弓 | アイテムの並び、画像の並び |
| boomerang.svg | 32 | 32 | する | contain | ブーメラン | アイテムの並び、画像の並び |
| bomb.svg | 30 | 27 | する | contain | 爆弾 | アイテムの並び、画像の並び |
| lamp.svg | 30 | 30 | する | contain | 明かり | アイテムタブ、画像の並び |
| bottle.svg | 30 | 27 | する | contain | 瓶 | 依頼タブ、画像の並び |
| key.svg | 24 | 30 | する | contain | 鍵 | 任意タグ、画像の並び |
| big-key.svg | 24 | 30 | する | contain | 大きな鍵 | トロフィーのタブとタグ、画像の並び |
| compass.svg | 30 | 24 | する | contain | コンパス | ルートタブ、進行タグ、画像の並び |
| map.svg | 30 | 24 | する | contain | 地図 | MAPボタン、画像の並び |
| heart.svg | 24 | 24 | する | contain | ハート | 期限の印、画像の並び |
| heart-half.svg | 24 | 24 | する | contain | 半分のハート | 画像の並び |
| heart-empty.svg | 24 | 24 | する | contain | 空のハート | 画像の並び |
| heart-container.svg | 36 | 24 | する | contain | ハートの器 | 進行バー、画像の並び |
| rupee-green.svg | 33 | 21 | する | contain | 緑の通貨 | 件数、リスト見出し、画像の並び |
| rupee-blue.svg | 33 | 21 | する | contain | 青の通貨 | 番号のないリスト、画像の並び |
| rupee-red.svg | 33 | 21 | する | contain | 赤の通貨 | アイテムの並び、画像の並び |
| enemy-small.svg | 32 | 32 | する | contain | 小さな敵 | 画像の並び |
| enemy-ranged.svg | 32 | 32 | する | contain | 遠距離の敵 | 画像の並び |
| enemy-soldier.svg | 32 | 32 | する | contain | 兵 | 小見出し、画像の並び |
| enemy-flying.svg | 32 | 32 | する | contain | 飛ぶ敵 | フッター、画像の並び |
| boss.svg | 32 | 32 | する | contain | ボス | 章見出し、画像の並び |
| boss-final.svg | 32 | 32 | する | contain | 最後のボス | 画像の並び |
| triforce.svg | 48 | 48 | する | contain | 三つの金の三角 | タイトル横、画像の並び |
| emblem.svg | 54 | 22 | する | contain | 紋章 | 画像の並び |
| icon-arms.svg | 24 | 24 | する | contain | 武具の印 | 画像の並び |
| icon-medal.svg | 24 | 24 | する | contain | 勲章の印 | 画像の並び |
| icon-path.svg | 24 | 24 | する | contain | 道の印 | 画像の並び |
| icon-pouch.svg | 24 | 24 | する | contain | 袋の印 | 画像の並び |
| icon-scroll.svg | 24 | 24 | する | contain | 巻物の印 | 画像の並び |
| logo.svg | 320 | 56 | する | contain | タイトルロゴの枠 | ヘッダー |
| hud.svg | 138 | 21 | する | contain | ヘッダーのハートと魔法 | ヘッダー |
| parchment.svg | 140 | 140 | する | repeat | 地上の地模様 | ページ背景 |
| dungeon.svg | 32 | 32 | しない | repeat | ダンジョンの床タイル | 画像の並びの地、エネミー画面 |
| grass.svg | 32 | 16 | しない | repeat | 草原タイル | タブの下 |
| hills.svg | 1200 | 90 | する | fill | ページ下の丘 | フッター |
| flourish.svg | 32 | 32 | する | contain | 章カードの隅 | 章カード |
| vine.svg | 220 | 24 | する | contain | 蔦の区切り | 画像の並びの下 |

機械向けの同じ一覧は [assets.json](assets.json) です。
