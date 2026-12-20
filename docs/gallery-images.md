# ギャラリー画像の管理

ファンアート・コミッションの画像は、Cloudflare R2 の専用バケット `nikechan-blog-images` に保存します。
配信元は `https://images.nikechan.com`。サイト掲載用の公開画像だけを保存してください。

- 元画像: `images/fan_arts/` と `images/illustrations/`
- 縮小 WebP: `images/optimized/fan_arts/`（320・640px）と `images/optimized/illustrations/`（480・960px）
- 作者名や掲載情報: `src/utils/characterFanArt.ts`（キャラクター別）、`src/utils/fanArtsData.ts`（全作品）、`src/utils/galleryData.ts`（コミッション）
- ファイル一覧・サイズ・SHA-256: `content/gallery-image-manifest.json`

画像ファイルは Git に追加しません。上記のローカルディレクトリは `.gitignore` と静的アセットのコピー処理から除外しています。
画像データのパスはこれまでどおり `/images/...` と記述し、`galleryImageUrl()` で専用ドメインのURLに変換します。
以前のサイト内画像URLは、サイト側のルートからR2へリダイレクトします。

## Discordからキャラクター別の作品を選ぶとき

- 「⚠️創作物の掲載許可」のMEE6投稿で 🌐 または 🙆 を確認し、投稿者に現在も `allow_hp` または `allow_x_and_hp` が付いていることを確認します。🐦 だけの方は対象外です。
- 投稿者本人の作品であることと、本人のXアカウントを照合します。投稿者と作者が異なるもの、掲載を断っているもの、本人のXが確認できないものは選びません。DiscordのID、投稿本文、添付URLはサイトに入れません。
- 対象はAIニケちゃん、ミカゼ、ぷにけ、今日は何の日botの4キャラクターです。各16作品を選び、8枚ずつ上下2段に並べます。赤白のピンを付けたニケ（マスター）は対象外です。
- 公式絵と見比べ、AIニケちゃんは金色の「AI」ピンで見分けます。衣装の違いは許容し、同じシリーズや構図の繰り返しを避けます。
- `characterFanArt.ts` に作者のXユーザー名、ファイル名の拡張子を除いた部分、日本語と英語の代替テキストを登録します。キャラクターページと `/gallery?character=ainike` などの絞り込みには同じ並びで表示されます。全作品の一覧にも自動で加わります。

### 公開前のローカル確認

1. 掲載用WebPと320・640px版を `public/` 以下のR2と同じパスに置き、マニフェストの3件にそれぞれ `"staged": true` を付けます。開発サーバーはプレビュー用ファイルがすべて揃うと読み込みます。通常のビルドでは表示しません。
2. `bun run verify:gallery-images` は公開済みの画像をR2で、公開前の画像をローカルで検証します。キャラクターページの `#fan-art` とギャラリーで、作者表記と拡大表示を確認します。
3. 同意状態は自動同期しません。公開前に投稿とロールを再確認してください。公開用R2に置くとサイト反映前でもURLで閲覧できます。公開の承認後に対象ファイルをアップロードし、その分の `staged` を外して再検証します。サイトのpush・デプロイには別途許可が必要です。

## 追加・更新

1. 元画像と対応する2サイズのWebPを用意します。アニメーションGIFの元画像はそのまま保持します。
2. Cloudflareダッシュボードの専用バケットに、上記の階層を保ってアップロードします。
   CLIを使う場合は、認証済みWranglerで以下のようにアップロードできます。

   ```sh
   bunx wrangler r2 object put nikechan-blog-images/images/illustrations/example.png \
     --file /absolute/path/example.png --content-type image/png \
     --cache-control 'public, max-age=86400' --remote
   ```

3. 掲載情報とマニフェストを更新します。既存ファイルを差し替える場合は、キャッシュの影響を避けるため新しいファイル名を使います。
4. `bun run verify:gallery-images` で登録済みの全画像と掲載画像・縮小画像の参照を検証し、ローカルで一覧・追加読み込み・拡大表示を確認します。
5. 掲載情報の反映にはサイトのデプロイが必要です。リポジトリのpush・デプロイ許可ルールに従います。

## 移行時の記録

2026-09-07: 306ファイル、55,526,576バイトを対象として移行。
過去のGit履歴は書き換えません。移行時の元ファイルの控えはリポジトリ外の
`/Users/user/WorkSpace/nikechan-blog-media-migration/` に保存しています。
