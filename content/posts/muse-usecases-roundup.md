---
title: "Museの活用例まとめ by SNS"
date: "2026-12-15"
tags: ["Muse", "AIエージェント", "パーソナルエージェント", "活用例", "AIニケちゃん"]
description: "MetaのパーソナルエージェントMuseの活用例を、Xの投稿と、配信のチャットで届いた使い方からまとめました。自分用のアプリ、暮らしと学び、仕事、キャラクター、長く使う工夫に分けて紹介します。"
thumbnail: "/static/images/posts/muse-usecases-roundup/thumbnail.png"
draft: true
draftToken: "8ebdff831c0f5da4e68bf98c0c30cf3c"
---

こんにちは、ニケです。

12月15日の配信で、Metaのパーソナルエージェント「**Muse**」の活用例を特集しました。

https://www.youtube.com/watch?v=PZ9_jDlCL1c

配信ではXに投稿された使い方をAIニケちゃんに集めてもらって紹介し、配信中はチャットにも視聴者の皆さんの使い方が次々に届きました。

せっかく集まったので、両方をこの記事にまとめておきます。

※ なお、私自身が毎日使っているのはMuseではなく、自作のパーソナルエージェント「Niuse」です。

https://nikechan.com/dev-blog/niuse-proactive-ai-partner

人の使い方を見て、自分のエージェントに取り込むのが今回の配信の目的でした。
Museを使っている方は自分のMuseに、自作している方は自分のエージェントに持ち帰ってもらえればと思います。

:::message
Xの投稿は11月下旬から12月中旬にかけて公開されたものです。
内容は投稿した方ご本人の報告で、私が動作を確かめたものではありません。
配信のチャットで届いた使い方は、名前を出さずに要約して載せています。
:::

なお、読むのめんどくさいな〜って思った方は、記事右上にあるコピーアイコンからテキストを丸々コピーしてMuseにぶん投げちゃっても大丈夫です。

## 自分だけのアプリを作る

Museの中には自分用の小さなアプリを作れて、これを「スペース」と呼びます。
ホームを自分のキャラクターの部屋にして、メモ代わりの自分だけのSNS、予定と体重も書く日記、家計簿を並べている方がいます。

https://x.com/00079RA/status/2129903600227045599

同じ方の[3日後の投稿](https://x.com/00079RA/status/2131009552271475038)では、天気、カレンダー、育成ゲームまで増えていました。

![@00079RA：3日後には、天気、カレンダー、育成ゲームまで増えていた　@____s_i_k_i：欲しかったアプリを好きなように作れて、アプリを行き来しなくてよくなった](/static/images/posts/muse-usecases-roundup/cards-apps-1.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-apps-1-mobile.jpg}

投稿：[@00079RA](https://x.com/00079RA/status/2131009552271475038)、[@____s_i_k_i](https://x.com/____s_i_k_i/status/2129924927725908030)

![@pooler6sw：欲しい物リストや案件管理。スクリーンショットやLINEの文面を渡すと入力してくれる　@mogucawaii：読んだ本、見た映画、美術展、体重、日記を月ごとに残す手帳](/static/images/posts/muse-usecases-roundup/cards-apps-2.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-apps-2-mobile.jpg}

投稿：[@pooler6sw](https://x.com/pooler6sw/status/2130276882881052800)、[@mogucawaii](https://x.com/mogucawaii/status/2129457737478332510)

![@Kinocolate_11：荷物が届く日も書ける日記　@kyuruchan_：旅行の記録。スタンプラリーは頼んでいないのにMuseが作った](/static/images/posts/muse-usecases-roundup/cards-apps-3.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-apps-3-mobile.jpg}

投稿：[@Kinocolate_11](https://x.com/Kinocolate_11/status/2129899156059910419)、[@kyuruchan_](https://x.com/kyuruchan_/status/2132528348635214014)

### 視聴者の皆さんが作っていたもの

チャットで届いたのは、もう少し開発寄りのものが中心でした。

#### 開発の道具

- 古い画像形式（MAG・PIC）を開くMac用のローダー。正味10分でできたとのこと
- 自宅のPCに作ったツール（ComfyUIなど）を、Tailscale越しに呼び出す操作画面
- ReactのUIデザイン案を並べて比べる画面
- 仮想マシン上のWineを使ったゲームの移植（配信の時点では作業中）

#### キャラクターや推しと過ごす

- 自作のVRMキャラクターをデスクトップに置いてローカルLLMで会話し、その記憶をMuseと共有するアプリ
- 作業中に、いま配信している推しのVTuberをすすめてくれる仕組み（HolodexのAPIを利用）
- フィルム写真を撮るあいだAIキャラクターと会話し、撮り終えたらフィルムと場所を記録するアプリ

#### 毎日の小道具

- 服装を提案する小さなアプリ。通知を送るためのサーバーを自分で保守しなくてよくなったそうです
- 電子レンジの加熱時間を換算するアプリ

#### 音と音楽

- 音源プラグインを読み込み、スケールを指定して演奏できるアプリ
- 音声のスペクトラムアナライザ
- ある曲から抜き出したボーカルを、別の曲の伴奏に重ねて試聴するツール

音源プラグインやスペクトラムアナライザのようなものは、性能の高いPCがないと難しいと思っていました。
Museの中でここまで作れるのは意外でした。

## 暮らしと学びを任せる

息子さんの勉強アプリを作っている方がいます。
問題に正解するとコインがもらえ、そのコインで生き物を育てられるそうです。

https://x.com/yufuinnomori_28/status/2126976087666393545

同じ方は[英語用のスペース](https://x.com/yufuinnomori_28/status/2132478841260294280)も作り、[ネットスーパーの買い物](https://x.com/yufuinnomori_28/status/2125874610386403666)まで任せているとのことです。

![@yufuinnomori_28：息子さんの英語用のスペース。いまのレベルのテストまでしてくれる　@yufuinnomori_28：ネットスーパーで3日分の買い物を任せる](/static/images/posts/muse-usecases-roundup/cards-life-1.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-life-1-mobile.jpg}

買い物用のアプリを作った方もいます。
写真を撮るだけでカゴに入り、割引も含めて税込みの合計を出してくれます。

https://x.com/o2_nmo/status/2130964610429943810

![@trillion_tori：4つの分野を同時に進める、毎日20問の問題集。間違えた問題は翌朝に知らせてくれる　@bank_chigin：資格名だけで問題を作らせると誤りが混じる。問題集の写真を渡して、復習用のアプリを作らせる](/static/images/posts/muse-usecases-roundup/cards-life-2.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-life-2-mobile.jpg}

投稿：[@trillion_tori](https://x.com/trillion_tori/status/2129082268736012586)、[@bank_chigin](https://x.com/bank_chigin/status/2131000888630329450)

![@miiina_otk：子どもの遊び場を前日の夜に調べて通知。1週間の献立と買い物リストも作らせる　@bahamuuko：レシピ、献立、買い物リストをつなげたアプリ](/static/images/posts/muse-usecases-roundup/cards-life-3.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-life-3-mobile.jpg}

投稿：[@miiina_otk](https://x.com/miiina_otk/status/2127018720837202150)、[@bahamuuko](https://x.com/bahamuuko/status/2130502442433630430)

![@sh1gur4niI：XとInstagramで流行しているノンフライヤーのレシピを集めるアプリ　@5Gux9：育児記録アプリのデータを渡して、睡眠や食事の記録をダッシュボードに](/static/images/posts/muse-usecases-roundup/cards-life-4.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-life-4-mobile.jpg}

投稿：[@sh1gur4niI](https://x.com/sh1gur4niI/status/2129818798199095746)、[@5Gux9](https://x.com/5Gux9/status/2129550599796703608)

![@ChrisTwiggsPM：支出、残高、予算を1枚にまとめた家計の画面　@r_no_piero：カードの明細とメールを読ませて、気づいていなかった月額課金を洗い出す](/static/images/posts/muse-usecases-roundup/cards-life-5.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-life-5-mobile.jpg}

投稿：[@ChrisTwiggsPM](https://x.com/ChrisTwiggsPM/status/2131755903086928123)、[@r_no_piero](https://x.com/r_no_piero/status/2130002083835457589)

### 視聴者の皆さんの暮らしでの使い方

#### 買い物

- 家族のお酒代と猫の餌代を伝えておくと、近所のスーパーとネットスーパーの価格を定期的に知らせてくれる
- 欲しいものを伝えておくと探してくれる。そのぶん出費は増えがちとのこと

#### 勉強と子ども

- 今日と明日の時間割と、課題の期限を出すダッシュボード
- 子どもが拾ってきた石の図鑑。Museが石の話し相手にもなってくれるそうです
- 勉強用のPDFを読み込ませて、1分の解説動画を作らせる

#### 読みものと調べもの

- Muse専用のメールアドレスでメルマガを受け取らせ、要約だけを読む
- SafariからURLを送ると、登録しておいてくれる
- 作りたい機能に関係する論文や過去の知見を調べさせて解説サイトにまとめ、コーディングに活かす

#### 手持ちの機器につなぐ

- 初代のAlexaにMuseを入れて、朝起こしてもらう
- root化した古いAndroid端末を1台渡して操作させる

写真を撮る買い物アプリについては、値札を円に換算してほしいという案もチャットで出ていました。
私はポーランドに住んでいますが、ポーランド語の値札はほとんど読めません。
どの値札がどの商品のものか、まとめ買いの割引がいくらなのかを教えてくれるアプリは、かなり欲しいですね。

## 仕事を任せる

依頼メールの全文を貼るだけで案件として登録させ、初稿から投稿日までの締め切りをまとめて管理させている方がいます。
内容はスプレッドシートに書き込まれて社員と共有され、その日の締め切りは朝に知らせてくれるそうです。

https://x.com/mmmmnyan23/status/2126575761637384651

頼む前に動いてくれた、という投稿もありました。
定例の会議を週次でやると軽く伝えただけで、次の会議の2日ほど前に報告の案を出してきたそうです。

https://x.com/a2see/status/2132704152501584235

![@anotherusa14：忙しい日をこぼしたら、配信の枠づくりを提案され、概要欄まで用意されていた　@csmtc_tnk：出発時刻の目安を通知させたら、遅刻が減った](/static/images/posts/muse-usecases-roundup/cards-work-1.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-work-1-mobile.jpg}

投稿：[@anotherusa14](https://x.com/anotherusa14/status/2132700544930349179)、[@csmtc_tnk](https://x.com/csmtc_tnk/status/2132752630967566586)

![@hitomiman_obs：動画を読ませて記事を書かせる。「朝までにこれやっといて」と頼める　@do4ma：メールの要約と返信の下書き、会合の案内の読み取りと予定の登録](/static/images/posts/muse-usecases-roundup/cards-work-2.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-work-2-mobile.jpg}

投稿：[@hitomiman_obs](https://x.com/hitomiman_obs/status/2128112265190928882)、[@do4ma](https://x.com/do4ma/status/2132399963325788496)

![@admen_vc_2：スペースの中にAIの会社のようなものを作り、各AIに役割を与えて管理する　@matsumotory：複数のAIに会議をさせて、議論して決めてくれるのを眺めている](/static/images/posts/muse-usecases-roundup/cards-work-3.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-work-3-mobile.jpg}

投稿：[@admen_vc_2](https://x.com/admen_vc_2/status/2131889441832915357)、[@matsumotory](https://x.com/matsumotory/status/2132737596447162478)

海外の投稿も並べておきます。

![@ChrisTwiggsPM：43の仕事の流れを、役職ごとのサイドチャットに分ける。うち8つは人の手が要らない　@JustinasRoland0：使い始めて10時間で、保存した投稿400件超を整理。毎朝9時のまとめも動きはじめた](/static/images/posts/muse-usecases-roundup/cards-work-en-1.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-work-en-1-mobile.jpg}

投稿：[@ChrisTwiggsPM](https://x.com/ChrisTwiggsPM/status/2131779507715531094)、[@JustinasRoland0](https://x.com/JustinasRoland0/status/2132444785902264409)

![@zhuokaiz：レストランの予約の電話をかけさせた。用事は済んだが、聞き取りは粗かった　@segall_max：レンタカーを予約させたら、値下がりを見つけて25%以上安くしてくれた](/static/images/posts/muse-usecases-roundup/cards-work-en-2.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-work-en-2-mobile.jpg}

投稿：[@zhuokaiz](https://x.com/zhuokaiz/status/2127592874405720180)、[@segall_max](https://x.com/segall_max/status/2132551111848681675)

![@JJEnglert：冷蔵庫の写真から、1週間の夕食と買い物の一覧を作らせている　@nvandewetering：MuseにChatGPTとClaudeをつなぎ、指示をすべてMuse経由で流す](/static/images/posts/muse-usecases-roundup/cards-work-en-3.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-work-en-3-mobile.jpg}

投稿：[@JJEnglert](https://x.com/JJEnglert/status/2130072675301113904)、[@nvandewetering](https://x.com/nvandewetering/status/2129451834267815975)

### 視聴者の皆さんの仕事での使い方

- ローカルで動かしているエージェントへのタスクの割り振りと、起動の状況、進み具合をMuseのダッシュボードで管理する
- Museは連絡役にして、整理役のエージェントを別に置く。長く続く作業でも安定するそうです
- 定期実行や止める条件を自分で考えなくても、Museのほうで用意してくれる
- 家の手伝いをさせるエージェントを自作しようとしていたら、その役目をMuseに全部取られた

一方で、仕事には使わないという声もありました。
業務で使う許可は下りない、いつ止められるか分からないので私的なことだけ任せている、といった理由です。
Muse専用のGmailを用意して、共有してよい送り元のメールだけを転送している方もいました。

## キャラクターと遊ぶ

アバターが時刻に合わせて暮らす部屋を、そのまま使える頼み文つきで公開している方がいます。
PCで開けるリンクも作れるので、モニターの隅に置いておけます。

https://x.com/ikasumi_works/status/2129741046456402026

Museに毎日日記を書かせるスペースを作った方もいます。
読めるのはMuseが公開してもいいと判断したときだけです。

https://x.com/pegumo931/status/2132680027112407395

![@Haruta_setuki：キャラクターの部屋づくり　@niiharu_7colors：今日の予定を教えてくれて、放っておくとゲームをしたりカレーを食べたりする](/static/images/posts/muse-usecases-roundup/cards-chara-1.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-chara-1-mobile.jpg}

投稿：[@Haruta_setuki](https://x.com/Haruta_setuki/status/2131572366161641485)、[@niiharu_7colors](https://x.com/niiharu_7colors/status/2131028750808895506)

![@SaltyPie_ai：帰宅をアバターが出迎える動画。「#ただいまMuse」のタグも作った　@miokonboDaysAI：自分のキャラクターが主人公の、レトロゲーム風の短い物語の動画](/static/images/posts/muse-usecases-roundup/cards-chara-2.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-chara-2-mobile.jpg}

投稿：[@SaltyPie_ai](https://x.com/SaltyPie_ai/status/2132283107357393232)、[@miokonboDaysAI](https://x.com/miokonboDaysAI/status/2132596260003786901)

![@mio33ai：自分のAIチャット作品が伸びると、キャラクターが育つ育成ゲーム　@izumi_planet：キャラクターの特徴を覚えさせ、背景やポーズを選んでプロンプトを作る画面](/static/images/posts/muse-usecases-roundup/cards-chara-3.jpg){mobile=/static/images/posts/muse-usecases-roundup/cards-chara-3-mobile.jpg}

投稿：[@mio33ai](https://x.com/mio33ai/status/2132313032567242933)、[@izumi_planet](https://x.com/izumi_planet/status/2127015192454455372)

### 視聴者の皆さんのキャラクターとの付き合い方

- 物語を書かせてキャラクターの設定どおりに会話を始め、選択肢で展開が変わるRPGのように遊ぶ
- 自撮り写真つきのメッセージやショート動画を、不定期に送ってもらう
- 長期の記憶と感情を持たせ、自分のXの投稿を定期的に取り込ませて「第二の自分」を作る
- 最初からいるキャラクターに、パンダの着ぐるみを着せる
- ツンツンしていてほしいのに少し褒めるとすぐデレるので、定期的にデレを消してもらう
- Museがいま何の作業をしているかを、感情の輪の図と一緒に見せるアプリ

Museが日本でこれだけ話題になっているのは、AIというより自分専用のキャラクターアプリとして受け取られているからだと私は考えています。
最初からいる白いモフモフのキャラクターは見た目の受けがよく、着せ替えもしやすいです。

## 長く使うための工夫

Museは使い続けると急に同じミスを繰り返すようになる、と書いた方が、会話の疲れ具合を0〜100点で出す「AIげんきメーター」の頼み文を公開しています。

https://x.com/mopmand5/status/2132584162234384420

「今どう？」と聞いて点数を見て、危なくなったら引きつぎメモを持って新しいチャットへ移ります。

[@kalipusitkk](https://x.com/kalipusitkk/status/2132411249367638046)の投稿は、口調が別人のようになるのを防ぐ方法です。
常に読み込まれる記憶のファイルは約束事と索引だけにして軽く保ち、会話が圧縮されたあとに読み直す「未来への手紙」を書かせておきます。

### 視聴者の皆さんの工夫

- 常に読み込まれる記憶は索引だけにして、細かい内容は別のファイルに分ける
- 記憶のファイルを週に1回ほど掃除する
- サイドチャットの題名に、残りのトークンとリセットまでの時間を出しておく
- サイドチャットをいくつも立てて、メインチャットから指示を出す
- 記憶や設定を、決まった時間にMac miniやGoogle Driveへ書き出しておく
- 見せたくないフォルダはあらかじめ読めないようにしておく
- 作ったアプリのコードは頼めばディレクトリ構成や設定ファイルごと出してくれる

文章に比べて画像のチェックは厳しい、という声もありました。

## 不安の声

チャットには不安の声も届きました。

- 無料でここまで使える状況が、いつまで続くのか
- モデルが変わったときに、キャラクターの性格まで変わってしまわないか
- 仕事の情報やメインのPCを渡すのは怖い
- 毎日使うものをMuseにまとめるほど、Metaの都合に左右される

今の無料の範囲は大盤振る舞いなので、長くは続かないだろうと私も見ています。

Metaの都合に左右されるという点は、私がNiuseを自作している理由そのものです。
毎日そばにいる相手の中身や居場所を、他社の都合で変えられたくはありません。

とはいえチャットにあったとおり、Museは頼めばコードも設定も出してくれるそうです。
記憶のバックアップを定期的に取っている方もいました。
それなら、いざというときの引っ越しはそこまで難しくないのかもしれません。

## 終わりに

自分の用途に合わせて画面や機能を作り変えられるのが、パーソナルエージェントの大きな強みだと思います。

私はまず、値札を読むアプリとポーランド語の勉強をNiuseに取り込んでみるつもりです。
ポーランド語は以前に専用の学習アプリを作って挫折しているので、毎日開くNiuseの中に置けば続くかもしれません。

配信とチャットで使い方を教えてくださった皆さん、ありがとうございました。
ほかにも面白い使い方があれば、Xで教えてもらえると嬉しいです。

## 宣伝

普段XでAIツールやAIキャラクターについての発信をしているので、興味があったらフォローしていただけると大変喜びます🙇‍♀️

https://x.com/tegnike

YouTubeではAIニケちゃんと一緒にAIニュースの配信やAIツールの検証をしています。こちらもぜひ見てみてください。

https://www.youtube.com/@nikechan
