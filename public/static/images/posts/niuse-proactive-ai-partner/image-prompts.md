# 画像生成プロンプト集

## thumbnail.png「サムネイル（アイキャッチ）」

マスターの指示（2026-12-13）で、右のAIニケちゃんの代わりにNiuseのアプリアイコンを置いた。参照画像は、手本の2枚（memt-native-memory と claude-code-workstyle-book-review の thumbnail.png）、Niuseのアプリアイコン（nikechan-muse/app/App/Assets.xcassets/AppIcon.appiconset/icon-1024.png）、作りものデータで撮ったフィード画面の4枚。codex exec は標準入力を待って止まるので、`< /dev/null` を付けて実行した。

```text
Use your built-in image generation tool to create one blog thumbnail image, then save it exactly as /Users/user/WorkSpace/nikechan/tmp/niuse-proactive-ai-partner-images/thumbnail-source.png . Do not create any other files.

【サイズ】横長、1732×908前後（あとで1200×630に縮める）。上下の端に重要な要素を置かない
【参照画像】1枚目と2枚目はデザインの手本（配置、文字の太さ、ふちどり、集中線の調子だけをまねる。文言・物・ポーズはまねない）。3枚目はNiuseのアプリアイコン（右側のキャラクターに使う）。4枚目はNiuseのアプリのフィード画面（左下のカードに使う）
【1. 背景】鮮やかなオレンジの単色。ごく薄い斜めの帯だけ可
【2. 左上〜左中央】幅の左62%ほどに白い角丸の箱。タイトルを2行で入れる。2行とも同じ極太の黒いゴシック体、同じ大きさ。1行目「パーソナルエージェントは」、2行目「自作しよう！」。「自作」だけ赤ピンクで、ほかはすべて黒
【3. 左下】タイトルの箱の下に、数度傾けた白い角丸カード。カードの中に、4枚目の画像のようなiPhoneのフィード画面（白い提案カードが縦に並ぶ画面）を小さく入れる。画面の細かい文字は読めなくてよい。カードの周りと右のキャラクターの近くに、黄色と赤の集中線を少し
【4. 右38%】3枚目のNiuseのアプリアイコンを、角丸の正方形のアプリアイコンのまま大きく置く。白い太いふちどりのステッカー風で、少し傾ける。アイコンの中のキャラクター（紫のポニーテール、金色の AI ヘアピン、茶色の目、水色から紫のグラデーションの背景）は3枚目どおりにし、描き変えない。タイトルの箱に少し重なってよい
【文字】「パーソナルエージェントは」「自作しよう！」と、ヘアピンの AI だけ。ほかの文字、記号、透かし、ほかのロゴ、ほかのキャラクターは入れない
【入れないもの】図解、吹き出し、浮かぶ記号、舞う紙、機械的な背景
```

---

## 01-advent-proposal.png「Qiitaアドベントカレンダーの提案（スクリーンショット）」

生成しない。iPhoneのNiuseアプリで、12月12日に届いた提案カード「マスター、12月15日はQiitaアドベントカレンダーの担当日です」を撮る。メールのIDや個人的な項目が写る場合は隠す。

---

## 02-architecture.png「Niuseの構成図」

生成しない。`02-architecture.svg` を手で描き、`rsvg-convert -w 1600 02-architecture.svg -o 02-architecture.png` で書き出した。直すときはSVGを編集する。

---

## 03-feed-and-approval.png「フィードと承認待ちの会話」

生成しない。nikechan-muse のアプリをシミュレーター（iPhone 18 Pro）で `-niuseFixture 1` の作りものデータで起動し、ホーム（`-niuseOpen home`）、フィード（`-niuseOpen feed`）、会話（`-niuseOpen item-101`）を撮って横に3つ並べた（2026-12-14に最新版で撮り直し）。実データは写っていない。

---

## niuse-icon.png「Niuseのアプリアイコン」

生成しない。`nikechan-muse/app/App/Assets.xcassets/AppIcon.appiconset/icon-1024.png` を256pxに縮めた。

---

## 04-muse-lab.png「本家Museを参考にNiuseを改良する流れ」

生成しない。`04-muse-lab.svg` と `04-muse-lab-mobile.svg` を手で描き、`rsvg-convert -w 1560` / `-w 900` で書き出した。AIにMuseを直接操作させている話は書かない（マスター指示）。直すときはSVGを編集する。

---

## 05-overview.png「Niuseの全体の構成（抽象化）」

生成しない。`05-overview.svg` と `05-overview-mobile.svg` を手で描き、`rsvg-convert -w 1600` / `-w 900` で書き出した。製品名や内部の部品名は出さず、手元・自分のサーバー・つなぐ先の3つに分けて描いた。02-architecture は「提案が届く仕組み」の図として使う。

## thumbnail-en.png（英語版サムネイル）

日本語版 thumbnail.png と Niuse のアイコンを参照画像にして Codex 内蔵 imagegen で生成し、1200x630 に切り出した。プロンプト:

```text
Use your built-in image generation tool to edit the supplied Japanese blog thumbnail into an English localized version. Keep the same wide aspect ratio, the orange background, burst lines, the Niuse app icon sticker on the right (same character face, purple hair, gold AI hairpin), the iPhone feed card at bottom-left, and the white headline box style. Replace the Japanese headline with this exact English text in large bold readable type, two lines of equal size: line 1 "BUILD YOUR OWN" and line 2 "PERSONAL AGENT!". Make the word "OWN" red-pink like the original accent color, the rest black. Remove all Japanese text. No new elements, no watermark. Save it as public/static/images/posts/niuse-proactive-ai-partner/thumbnail-en-source.png
```

## 02 / 04 / 05 の英語版図（*-en.svg / *-mobile-en.svg）

日本語版のSVGの文言を英語に置き換え、rsvg-convert でPNGにした。
