import { CONTACT_EMAIL } from './ContactEmailLink'

const stats = [
  { label: '平均同時視聴者数', value: '約35人' },
  { label: '最大同時視聴者数（平均）', value: '約47人' },
  { label: '1回の視聴回数（中央値）', value: '約1,350回' },
  { label: '1回の総視聴時間（中央値）', value: '約80時間' },
  { label: '配信の回数', value: '月7〜9回' },
  { label: '1回の長さ', value: '約1時間' },
]

const otherAngles = [
  {
    src: '/static/images/sponsor/news-stream-slots-wide.webp',
    alt: 'スタジオ全体を正面から映した画面。赤枠のモニターがスポンサー枠',
    caption: 'スタジオの全景',
  },
  {
    src: '/static/images/sponsor/news-stream-slots-side-wall.webp',
    alt: 'スタジオを左から映した画面。赤枠のモニターがスポンサー枠',
    caption: '左から見たスタジオ',
  },
  {
    src: '/static/images/sponsor/news-stream-slots-backstage.webp',
    alt: 'スタジオを右側から見渡した画面。赤枠のモニターがスポンサー枠',
    caption: '右から見渡したスタジオ',
  },
]

const prohibited = [
  'ギャンブル、成人向けの商品・サービス',
  '政治活動、宗教の勧誘',
  '投資・暗号資産の勧誘、マルチ商法、情報商材',
  '法令や公序良俗に反するもの、第三者の権利を侵害するもの',
  'YouTubeのポリシーに反するもの',
]

const flow = [
  'メール、X DM、Discordのいずれかでご連絡ください。会社名、掲載したい商品・サービス、希望の掲載期間をお知らせください。',
  '空き枠と掲載内容を確認し、お受けできるかをお返事します。',
  '掲載用の画像をお送りください。',
  '請求書をお送りします。',
  '掲載を始めます。',
  '月に1回、数値の報告をお送りします。',
]

export function SponsorPage() {
  return (
    <div className="character-page guideline-redesign legal-redesign min-h-screen">
      <section className="site-page-hero" aria-labelledby="sponsor-title">
        <div className="character-detail-hero__grid" aria-hidden="true" />
        <div className="site-page-hero__inner">
          <h1 id="sponsor-title">SPONSOR</h1>
          <p>ニュース配信のスポンサー枠</p>
        </div>
      </section>

      <div className="relative">
        <div className="character-showcase-bg absolute inset-0" />
        <main className="designed-page-main relative z-10 max-w-5xl mx-auto px-4 py-8">
          <article className="glass-panel guideline-content-panel legal-content-panel p-6 md:p-8">
            <div className="legal-page-heading">
              <h2>ニュース配信のスポンサー枠</h2>
              <p>
                AIニケちゃんがYouTubeで行っているAIニュース配信の画面に、企業の広告を掲載する枠を募集しています。
              </p>
              <p className="legal-updated">最終更新日: 2026年12月3日</p>
            </div>

            <div className="prose guideline-prose legal-prose max-w-none">
              <section>
                <h3>1. 掲載する場所</h3>
                <p>
                  配信画面の右上にある2つのモニター（下の画像の赤枠）を、それぞれ1つのスポンサー枠にします。上下どちらの枠も料金は同じです。同時に掲載できるのは2社までです。
                </p>
                <figure>
                  <img
                    src="/static/images/sponsor/news-stream-slots-anchor.webp"
                    alt="AIニュース配信の画面。右上の赤枠で囲んだ上下2つのモニターがスポンサー枠になる"
                    width={1280}
                    height={720}
                    loading="lazy"
                  />
                  <figcaption>赤枠の上下2つのモニターに、それぞれ広告を表示します。スライドを読み上げる間は、この画角で映ります。</figcaption>
                </figure>
                <p>カメラは場面に合わせて切り替わります。ほかの画角でも、スポンサー枠は映ります。</p>
                <div className="not-prose grid grid-cols-1 md:grid-cols-3 gap-3 my-4">
                  {otherAngles.map((angle) => (
                    <figure key={angle.src} className="m-0">
                      <img
                        src={angle.src}
                        alt={angle.alt}
                        width={1280}
                        height={720}
                        loading="lazy"
                        className="w-full h-auto"
                      />
                      <figcaption className="mt-1 text-xs text-slate-500">{angle.caption}</figcaption>
                    </figure>
                  ))}
                </div>
                <p>
                  広告は配信の映像に入るため、ライブ中だけでなく、配信のアーカイブでも表示されます。
                </p>
              </section>

              <section>
                <h3>2. 配信の実績</h3>
                <p>2026年10〜11月に行ったニュース配信15回の実績です。</p>
                <div className="not-prose grid grid-cols-2 md:grid-cols-3 gap-3 my-4">
                  {stats.map((stat) => (
                    <div key={stat.label} className="rounded-xl border border-slate-200 bg-white/70 p-4">
                      <div className="text-xs text-slate-500">{stat.label}</div>
                      <div className="mt-1 text-xl font-bold text-slate-800">{stat.value}</div>
                    </div>
                  ))}
                </div>
                <ul>
                  <li>視聴回数と総視聴時間はライブとアーカイブを合わせた数です。総視聴時間はライブとアーカイブでおよそ半分ずつです。</li>
                  <li>扱う話題はAIキャラクター・AITuber、AIモデル、開発ツールなどです。</li>
                  <li>これまでの実績であり、今後の視聴者数や視聴回数を保証するものではありません。</li>
                </ul>
              </section>

              <section>
                <h3>3. 料金</h3>
                <table>
                  <thead>
                    <tr>
                      <th>期間</th>
                      <th>1枠の料金</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>通常（1か月）</td>
                      <td>25,000円</td>
                    </tr>
                    <tr>
                      <td>初回期間（お申し込み日〜2027年1月31日）</td>
                      <td>20,000円</td>
                    </tr>
                  </tbody>
                </table>
                <ul>
                  <li>
                    初回期間はスポンサー枠を始めるにあたっての特別な期間です。12月と1月は配信のお休みを含むため、2か月をまとめて1期間とし、お試しの料金にしています。
                  </li>
                  <li>上下2枠をまとめてお申し込みいただく場合は、2枠分の料金です（通常は月50,000円、初回期間のみ40,000円）。</li>
                  <li>
                    表示の金額がお支払いいただく金額です。日本の消費税は上乗せしません。運営者はポーランドに住んでおり、国外の事業者による「事業者向け電気通信利用役務の提供」にあたるため、貴社でリバースチャージ方式の対象となる場合があります。
                  </li>
                  <li>
                    料金は今後変更することがあります。掲載が決まった後に、その期間の料金を上げることはありません。
                  </li>
                </ul>
              </section>

              <section>
                <h3>4. 料金に含まれるもの</h3>
                <ul>
                  <li>スポンサー枠への画像の掲載（枠に「PR」と表示します）</li>
                  <li>掲載した配信の概要欄への、PR表記つきのリンクの掲載</li>
                  <li>月1回の報告（掲載した配信の視聴回数、総視聴時間、概要欄のリンクのクリック数）</li>
                </ul>
                <p>
                  配信中に口頭で商品を紹介することは含みません。ご希望の場合は、別途ご相談ください。広告を掲載した配信にはYouTubeの「有料プロモーション」の設定をします。
                </p>
              </section>

              <section>
                <h3>5. 掲載する回数</h3>
                <ul>
                  <li>1期間（1か月、または初回期間）につき、最低6回のニュース配信に掲載します。</li>
                  <li>
                    1回として数えるのは、ニュースの形式で45分以上行い、スポンサー枠を表示した配信です。ゲームや企画の配信は数えません。
                  </li>
                  <li>
                    期間中に6回に届かなかった場合は、足りない回数を翌月の最初の配信に回します。そのため、月の初めの数回は前の月のスポンサーの広告を表示することがあります。この場合も、各スポンサーの広告を6回掲載します。
                  </li>
                  <li>6回を超えて配信した回にも、その期間のスポンサーの広告を表示します（追加の料金はかかりません）。</li>
                  <li>配信の日時は決まっておらず、事前にお約束できません。</li>
                </ul>
              </section>

              <section>
                <h3>6. お支払い</h3>
                <ul>
                  <li>こちらから請求書をお送りしますので、記載の口座へお振り込みください。</li>
                  <li>
                    <strong>運営者はポーランドに住んでいますが、お支払いは日本円で、日本の銀行口座へのお振り込みをお願いします。</strong>
                  </li>
                  <li>お支払いの期限は掲載する月の月末です。</li>
                  <li>何か月か続けてお申し込みいただく場合は、全期間分の料金を最初の月の月末までにお支払いください。</li>
                  <li>初回期間のお支払いの期限は2027年1月31日です。</li>
                  <li>振込手数料はお客様のご負担でお願いします。</li>
                </ul>
              </section>

              <section>
                <h3>7. 途中での終了</h3>
                <p>
                  期間の途中で掲載をやめたい場合は、ご連絡をいただいた後の配信から広告を外します。お支払いいただいた料金は返金しません。
                </p>
                <p>
                  広告を表示した配信のアーカイブは、その後も公開されます。広告は映像に入っているため、アーカイブから消すことはできません。
                </p>
              </section>

              <section>
                <h3>8. 掲載する画像</h3>
                <ul>
                  <li>横長（16:9）の画像1枚です。1920×1080ピクセルのPNGまたはJPGでお送りください。動画やアニメーションは使えません。</li>
                  <li>画面の端が切れたり、キャラクターに一部が隠れたりすることがあります。ロゴや文字は画像の中央に寄せてください。</li>
                  <li>
                    上下2枠をまとめてお申し込みいただいた場合は、2枠をつなげて1枚の大きな画像として掲載することもできます。その場合は、縦に2枠分をつなげた1920×2160ピクセルの画像をお送りください。
                  </li>
                  <li>掲載を始める日の5日前までにお送りください。</li>
                  <li>画像の差し替えは月に1回までお受けします。</li>
                </ul>
              </section>

              <section>
                <h3>9. 掲載をお断りするもの</h3>
                <p>次のような商品・サービスの広告は掲載しません。このほかにも、内容を確認したうえでお断りすることがあります。</p>
                <ul>
                  {prohibited.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p>同じ時期に、同じ業種の会社を上下の枠に並べて掲載することはしません。先にお申し込みいただいた会社を優先します。</p>
              </section>

              <section>
                <h3>10. ニュースの内容について</h3>
                <ul>
                  <li>配信で扱うニュースの選び方や内容は、スポンサーとは関係なく決めます。</li>
                  <li>スポンサーの商品・サービスや、その競合をニュースで扱うこともあります。</li>
                  <li>スポンサーの商品・サービスをニュースで扱う場合は、スポンサーであることを配信中に伝えます。</li>
                </ul>
              </section>

              <section>
                <h3>11. お申し込みの流れ</h3>
                <ol>
                  {flow.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <p>お申し込みは掲載を始める月の前の月のうちにお願いします（初回期間のお申し込みは2026年12月31日まで受け付けます）。</p>
                <p>
                  お申し込みとお問い合わせは
                  <a href={`mailto:${CONTACT_EMAIL}`} className="break-all underline">メール（{CONTACT_EMAIL}）</a>
                  、<a href="https://x.com/tegnike" className="underline" target="_blank" rel="noopener noreferrer">X DM</a>
                  、または<a href="https://discord.gg/nikechan" className="underline" target="_blank" rel="noopener noreferrer">公式Discord</a>
                  内での作者へのDMで受け付けています。
                </p>
              </section>
            </div>
          </article>
        </main>
      </div>

      <div className="character-footer h-16 relative overflow-hidden">
        <div className="character-footer-gradient absolute inset-0" />
      </div>
    </div>
  )
}
