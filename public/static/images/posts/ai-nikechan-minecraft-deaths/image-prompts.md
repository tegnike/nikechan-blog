# 画像の元と、サムネイルの指示文

## thumbnail.png「サムネイル（アイキャッチ）」

参照画像: MemT記事とClaude Code本レビュー記事のサムネイル、公式三面図、`01-skin.png`

```text
【サイズ】1200×630px（OGP標準）の横長。上下の端に重要な要素を置かない
【参照画像】1枚目と2枚目はデザインの手本（配置、文字の太さ、ふちどり、集中線の調子だけをまねる。文言・物・ポーズはまねない）。3枚目はAIニケちゃんの公式三面図（外見だけに使う）。4枚目はブロック調ゲームの中のAIニケちゃんのスキン画像（左下のカードに使う）
【1. 背景】鮮やかな緑の単色。ごく薄い斜めの帯だけ可
【2. 左上〜左中央】幅の左62%ほどに白い角丸の箱。タイトルを2行で入れる。2行とも同じ極太の黒いゴシック体、同じ大きさ。1行目「マイクラで」、2行目「1,881回死にました」。「1,881回」だけ赤ピンクで、ほかはすべて黒
【3. 左下】タイトルの箱の下に、数度傾けた白い角丸カード。4枚目の画像の2体のブロック調キャラクターを、画像どおりの形と色で入れる。文字は入れない。カードの周りとニケちゃんの近くに、黄色と赤の集中線を少し
【4. 右38%】AIニケちゃん。頭の大きいちびキャラ、白い太いふちどり、上半身。公式三面図どおりの外見（紫のポニーテール、金色のAIヘアピン、茶色の目、青緑のAITuber Tシャツ、水色地にピンク水玉のパーカー、白いショートパンツ）。ポニーテールは三面図より少し短め。両手を頬に当てて、目を丸くして驚いている。こちらを見ている
【文字】「マイクラで」「1,881回死にました」と、ヘアピンの AI、Tシャツの AITuber だけ。ほかの文字、記号、透かし、ロゴ、ほかのキャラクターは入れない
【入れないもの】図解、吹き出し、浮かぶ記号、舞う紙、機械的な背景、血やけがの表現、ゲームの公式ロゴ
```

## 01-skin.png

`nikechan-minecraft/skin/preview.png` から、正面と斜めの2体を切り出したもの。AI画像生成は使っていない。

## 02-deaths.png

サーバーの死亡記録（2026-11-10〜12-15、ポーランド時間、合計1,881回）を日ごとに数えた棒グラフ。AI画像生成は使っていない。

## 03-on-fire.png / 04-respawn.png / 05-lava-search.png

2026-11-18（ポーランド時間）の観戦画面の録画から切り出した、実際のゲーム画面。AI画像生成は使っていない。
元: nikechan-live-studio の特集「2026-11-18-ai-minecraft-explained」の `vtr/raw.mp4`（306.5秒、328秒）と `research/shots/vtr-nether-lava.png`。

## 06-oak.png / 07-chicken.png / 08-sunken-gate.png（挿絵）

画面が残っていない場面の挿絵。参照画像: 公式三面図、`thumbnail.png`。3枚に共通の指示:

```text
【サイズ】1200×675pxの横長（16:9）。ブログ記事の本文に入れる挿絵。スマホの幅でも何の場面か一目で分かるように、要素は少なく大きく描く
【参照画像】1枚目はAIニケちゃんの公式三面図（外見はこれに従う）。2枚目は同じ記事のサムネイル（右側のちびキャラの絵柄、線の太さ、塗りだけをそろえる。文字、カード、背景、ポーズはまねない）
【人物】AIニケちゃん1人だけ。頭の大きいちびキャラ、全身。紫のポニーテール、金色のAIヘアピン、茶色の目、青緑のAITuber Tシャツ、水色地にピンク水玉の大きめパーカー、白いショートパンツ、紫系スニーカー
【世界】立方体のブロックでできたゲーム風の世界。地面、木、生き物はすべて角ばったブロック調
【文字】ヘアピンの AI と、Tシャツの AITuber だけ。ほかの文字、数字、記号、吹き出し、透かし、ロゴ、ゲームの操作画面は入れない
【入れないもの】血やけがの表現、ゲームの公式ロゴ、場面の説明にないキャラクターや生き物
```

### 06-oak.png

```text
【場面】一面の雪原。雪をかぶった濃い緑の角ばった針葉樹（トウヒ）が何本も立っている。AIニケちゃんは、こげ茶色の四角い木の板を両腕いっぱいに山積みで抱えたまま、片手を目の上にかざし、困った顔で遠くを見回して別の種類の木を探している。すぐ後ろも針葉樹だらけ。材料をもう持っているのに探し回っている、という可笑しさが伝わるように。昼、明るい空
```

### 07-chicken.png

```text
【場面】明るい草原。画面中央に角ばった木の柵があり、右の柵の内側に白いブロック調の鶏が1羽、落ち着いた顔で立っている。左の柵の外側で、AIニケちゃんが柵に両手をかけて身を乗り出し、目を輝かせて鶏を見つめ、口元がゆるんでいる。AIニケちゃんの足元には、角ばった小麦の束とパンが1つ置いたままになっている。ヴィーガンの約束をしたのに鶏が気になって仕方ない、という場面。武器は持たない
```

### 08-sunken-gate.png

```text
【場面】青い海の底。海藻と泡。画面右に、黒紫色の黒曜石ブロックでできた大きな四角い門の枠があり、上と横が欠けて壊れ、まわりに灰色の石レンガのブロックが散らばっている。門の中は空っぽで光っていない。画面左でAIニケちゃんが、両手を高く上げて満面の笑みで「見つけた」と大喜びしている。どう見てもただの壊れた門なのに、本人だけが大発見だと思っている可笑しさが伝わるように
```

## thumbnail-en.png

参照画像: `thumbnail.png`、公式三面図

```text
Edit the first attached image (the Japanese thumbnail) into an English version. Size 1200x630px.
Change ONLY the text inside the white rounded box at the upper left. Replace it with two lines of English in the same ultra-bold black gothic style, left-aligned, filling the box nicely without touching its edges:
Line 1: "I died 1,881 times"  (only "1,881" in the same red-pink, everything else black)
Line 2: "in Minecraft"  (black)
Keep everything else exactly as it is: the green background, the tilted white card with the two blocky characters, the yellow and red accent lines, and the character on the right (pose, face, hair, AI hairpin, AITuber T-shirt, polka-dot hoodie). The second attached image is the character's official model sheet, for appearance only.
No other text, no logos, no watermark.
```

## 02-deaths-en.png

`02-deaths.png` と同じデータの英語版。AI画像生成は使っていない。
