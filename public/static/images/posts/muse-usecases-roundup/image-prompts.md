# 画像生成プロンプト集

作る画像は、サムネイル（日本語版・英語版）と、Xの投稿のカードです。

## thumbnail.png「サムネイル（アイキャッチ）」

Codex内蔵の imagegen で生成した（2026-12-15）。文言は1行目「Museの活用例」、2行目「みんなの使い方まとめ」（強調は「Muse」、件数は入れない）。背景は緑、左下の「物」はMuseのアプリアイコン、身ぶりは指さし。

- 参照画像：手本の2枚（memt-native-memory と claude-code-workstyle-book-review の thumbnail.png）、公式三面図（nikechan/docs/images/nikechan/nikechan-model-sheet.png）、Museのアプリアイコン
- 作業フォルダ：`tmp/muse-usecases-thumb/`（`tmp/` は git の管理外）
- このMacのシェルは x86_64 で動いていて `codex` がそのままでは起動しないので、`arch -arm64 <nvmのnode> <nvmのcodex> exec …` で実行した。標準入力待ちで止まらないよう `< /dev/null` を付ける
- 1回目は1行目の文字が2行目より大きかったので、直前の画像を参照にして文字の大きさだけをそろえ直した（2つ目の指示文）
- 左下のアイコンは生成のままだと線の形が少し違うので、公式のアイコンを同じ傾き（-6.5度、幅376px、中心 549,694）で重ねてから 1200×630 に縮めた（`magick … -composite`）

```text
Use your built-in image generation tool to create one blog thumbnail image, then save it exactly as /Users/user/WorkSpace/nikechan-blog/tmp/muse-usecases-thumb/thumbnail-source.png . Do not create any other files.

【サイズ】横長、1732×908前後（あとで1200×630に縮める）。上下の端に重要な要素を置かない
【参照画像】1枚目と2枚目はデザインの手本（配置、文字の太さ、ふちどり、集中線の調子だけをまねる。文言・物・ポーズはまねない）。3枚目はAIニケちゃんの公式三面図（外見だけに使う）。4枚目はMuseのアプリアイコン（左下のカードに使う）
【1. 背景】鮮やかな緑の単色。ごく薄い斜めの帯だけ可
【2. 左上〜左中央】幅の左62%ほどに白い角丸の箱。タイトルを2行で入れる。2行とも同じ極太の黒いゴシック体、同じ大きさ。1行目「Museの活用例」、2行目「みんなの使い方まとめ」。「Muse」だけ赤ピンクで、ほかはすべて黒
【3. 左下】タイトルの箱の下に、数度傾けた白い角丸カード。カードの中に、4枚目のMuseのアプリアイコン（白い角丸の正方形に、青い太い手書きの線で描いた波のようなMの字）を、形も色も描き変えずにそのまま大きく入れる。カードの周りとニケちゃんの近くに、黄色と赤の集中線を少し
【4. 右38%】AIニケちゃん。頭の大きいちびキャラ、白い太いふちどり、上半身から太ももまで。公式三面図どおりの外見（紫のポニーテール、金色のAIヘアピン、茶色の目、青緑のAITuber Tシャツ、水色地にピンク水玉のパーカー、白いショートパンツ）。ポニーテールは三面図より少し短め。片手で左下のカードを指さして、明るく笑っている。こちらを見ている。タイトルの箱に少し重なってよい
【文字】「Museの活用例」「みんなの使い方まとめ」と、ヘアピンの AI、Tシャツの AITuber だけ。ほかの文字、記号、透かし、ほかのロゴ、ほかのキャラクターは入れない
【入れないもの】図解、吹き出し、浮かぶ記号、舞う紙、機械的な背景
```

文字の大きさをそろえる修正：

```text
Use your built-in image generation tool to edit the first supplied image, then save the result exactly as /Users/user/WorkSpace/nikechan-blog/tmp/muse-usecases-thumb/thumbnail-source.png (overwrite). Do not create any other files.

1枚目は直前に作ったブログのサムネイル。2枚目はMuseのアプリアイコン（左下のカードの中身の正しい形）。
変えるのは次の1点だけ。
- 白いタイトルの箱の中の2行を、同じ文字の大きさ・同じ太さにそろえる。1行目「Museの活用例」を、2行目「みんなの使い方まとめ」と同じ大きさまで小さくし、2行とも左ぞろえにする。1行目の右に余白ができてよい。「Muse」は赤ピンク、ほかの文字は黒のまま
ほかはすべて1枚目のまま保つ（緑の背景、白い箱の位置と大きさ、左下の傾いた白いカードとMuseのアイコン、黄色と赤の集中線、右のAIニケちゃんの顔・髪・服・ポーズ、ヘアピンの AI、Tシャツの AITuber）。
左下のカードのアイコンは、2枚目の画像と同じ形（白い角丸の正方形に、青い太い手書きの線のM）にする。
文字は「Museの活用例」「みんなの使い方まとめ」「AI」「AITuber」だけ。新しい要素、記号、透かしは足さない。横長（1732×908前後）のまま。
```

## thumbnail-en.png（英語版サムネイル）

日本語版の画像を参照にして文言だけを英語に替えた。左下のアイコンは日本語版と同じ手順で公式のものを重ねた。

```text
Use your built-in image generation tool to edit the first supplied Japanese blog thumbnail into an English localized version, then save the result exactly as /Users/user/WorkSpace/nikechan-blog/tmp/muse-usecases-thumb/thumbnail-en-source.png . Do not create any other files.

Keep everything from the first image: the same wide aspect ratio (about 1732x908), the solid green background, the white rounded headline box at the same position and size, the tilted white card at bottom-left with the Muse app icon (second supplied image: a white rounded square with a thick blue hand-drawn M stroke), the yellow and red burst lines, and the AI Nike-chan character on the right (same face, purple ponytail, gold AI hairpin, teal AITuber T-shirt, light-blue hoodie with pink dots, white shorts, same pointing pose).
Change only the headline text. Replace the Japanese headline with this exact English text in the same extra-bold black gothic style, two lines of equal size, left-aligned: line 1 "MUSE USE CASES" and line 2 "HOW EVERYONE USES IT". Make only the word "MUSE" red-pink like the original accent color; all other headline letters black. Remove all Japanese text.
The only text in the image: "MUSE USE CASES", "HOW EVERYONE USES IT", "AI" on the hairpin, "AITuber" on the T-shirt. No new elements, no symbols, no watermark.
```

## サムネイルの作り直し（2026-12-15、いま使っている版）

背景がマイクラ記事の緑と重なったため、日英とも青に変え、Museのアプリアイコンを公式キャラクター「Jolly」に替えた。上の2つの指示文は、元になった緑の版のもの。

- 青は、公式アイコンの実測（#0050D8〜#0080F8）のうち明るい側の #0080F8。MemT記事の濃い青（#004EFD 前後）と見分けるため
- 参照画像：緑の版のサムネイル、Jollyの公式画像（手を振る姿、顔）

日本語版：

```text
1枚目の画像（ブログのサムネイル、1200×630px）を編集する。2枚目と3枚目は、Meta Muse の公式キャラクター「Jolly」の参照画像。変えるのは次の2点だけ。
1. 背景の緑を、明るくあざやかな青の単色 #0080F8 に変える。ごく薄い斜めの帯だけ可。紺や濃い青にしない。緑は一切残さない
2. 左下の、Mの字のアイコンが入った白い四角いカードを、四角い枠ごと完全に消す。その場所に、Jollyを1体、太い白いふちどりの切り抜きステッカー風に大きく置く。頭のてっぺんはタイトルの白い箱のすぐ下、足元は画面の下端で少し切れてよい。Jollyは2枚目の画像のとおり、片手を上げて笑っている（クリーム色のふわふわの毛、頭から体までひと続きのずんぐりした形、なめらかな楕円の顔、目を細めた笑顔、ほんのり赤いほほ）。人の手や耳、服、持ち物は足さない。立体的なぬいぐるみの質感のまま
左右の黄色と赤の集中線は、Jollyのまわりに合わせて置き直す。Jollyとニケちゃんの指や体は重ねない
ほかはすべて1枚目のまま保つ（白いタイトルの箱の位置と大きさ、2行の文字「Museの活用例」「みんなの使い方まとめ」の形と色、右のAIニケちゃんの顔・髪・服・指さしのポーズ、白いふちどり、ヘアピンの AI、Tシャツの AITuber）。
文字は「Museの活用例」「みんなの使い方まとめ」「AI」「AITuber」だけ。ロゴ、記号、透かし、ほかのキャラクターは足さない。1200×630pxの横長。
```

英語版（1枚目に上の日本語版、2枚目に緑の英語版を渡した）：

```text
Edit the first image (a Japanese blog thumbnail, 1200x630px) into its English version. The second image is the previous English thumbnail: use it ONLY as the reference for the headline lettering.
Change only the headline inside the white rounded box. Replace the Japanese with two lines, exactly as lettered in the second image (same font, size, position, colors): line 1 "MUSE USE CASES" with only "MUSE" in red-pink, line 2 "HOW EVERYONE USES IT" in black.
Keep everything else exactly as in the first image: the bright blue #0080F8 background, the white box position and size, the fluffy cream mascot with its thick white outline waving at the lower left, the yellow and red burst lines, and the character on the right (face, hair, AI hairpin, AITuber T-shirt, hoodie, shorts, pointing pose, white outline).
Do not bring over the green background or the white icon card from the second image. No Japanese text, no other text, no logos, no watermark. 1200x630px landscape.
```

---

## cards-*.jpg / cards-*-mobile.jpg「Xの投稿のカード」

画像生成ではなく、投稿の画像と本文からHTMLを組んでブラウザで撮影したものです。
1枚に投稿を2件ずつ載せ、PC用（幅1680px・2列）とスマホ用（幅840px・1列）を作ります。

- 作業フォルダ：`tmp/muse-usecases-cards/`（`tmp/` は git の管理外）
- `src/`：投稿の画像を切り出したもの。`posts.json`：投稿の本文・名前・日時
- `build.py`：`GROUPS` に書いた組（見出し、使う画像、動画かどうか、引用する本文）から `html/` と `manifest.json` を作る
- `shoot.cjs`：Playwright（Chrome）で各HTMLの `#root` を `out/<名前>.jpg` に撮る
- 作り直す手順：`python3 build.py && node shoot.cjs` → `out/cards-*.jpg` をこのフォルダへ写す → `public/static/images/optimized/posts/muse-usecases-roundup/` に幅420と840のwebpを作る（`cwebp -q 82 -resize <幅> 0`）

英語版（`cards-*-en.jpg` / `cards-*-mobile-en.jpg`）は、`build.py` の `EN` に書いた英語の見出しと抜粋の訳で同じように作る。日本語の投稿の抜粋は訳して「From the post (translated)」、英語の投稿は原文のまま「From the post」と表示する。

カードの決まり：

- 見出しは投稿の内容を1〜2行で要約したもの。いいね数や表示回数は載せない
- 動画の投稿は1コマを載せ、出典の行に「動画」の印を付ける
- 画像のない投稿は、本文の一部を「投稿から抜粋」として載せる
- 出典は「名前 @ハンドル 日付（日本時間）」。記事ではカードの下に投稿へのリンクを置く
