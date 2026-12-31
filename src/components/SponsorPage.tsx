import type { ReactNode } from 'react'
import type { Locale } from '../i18n/config'
import { CONTACT_EMAIL } from './ContactEmailLink'

type Props = {
  locale?: Locale
}

type Section = {
  heading: string
  body: ReactNode
}

const IMAGE_DIR = '/static/images/sponsor'

const linkProps = { className: 'underline', target: '_blank', rel: 'noopener noreferrer' } as const

const content = {
  ja: {
    title: 'ニュース配信のスポンサー枠',
    lead: 'AIニケちゃんがYouTubeで行っているAIニュース配信の画面に、企業の広告を掲載する枠を募集しています。',
    updated: '最終更新日: 2026年12月4日',
    placement: {
      text: '配信画面の右上にある2つのモニター（下の画像の赤枠）を、それぞれ1つのスポンサー枠にします。上下どちらの枠も料金は同じです。同時に掲載できるのは2社までです。',
      mainAlt: 'AIニュース配信の画面。右上の赤枠で囲んだ上下2つのモニターがスポンサー枠になる',
      mainCaption: '赤枠の上下2つのモニターに、それぞれ広告を表示します。スライドを読み上げる間は、この画角で映ります。',
      otherText: 'カメラは場面に合わせて切り替わります。ほかの画角でも、スポンサー枠は映ります。',
      archive: '広告は配信の映像に入るため、ライブ中だけでなく、配信のアーカイブでも表示されます。',
      angles: [
        { file: 'news-stream-slots-wide.webp', alt: 'スタジオ全体を正面から映した画面。赤枠のモニターがスポンサー枠', caption: 'スタジオの全景' },
        { file: 'news-stream-slots-side-wall.webp', alt: 'スタジオを左から映した画面。赤枠のモニターがスポンサー枠', caption: '左から見たスタジオ' },
        { file: 'news-stream-slots-backstage.webp', alt: 'スタジオを右側から見渡した画面。赤枠のモニターがスポンサー枠', caption: '右から見渡したスタジオ' },
      ],
    },
    stats: {
      intro: '2026年10〜11月に行ったニュース配信15回の実績です。',
      items: [
        { label: '平均同時視聴者数', value: '約35人' },
        { label: '最大同時視聴者数（平均）', value: '約47人' },
        { label: '1回の視聴回数（中央値）', value: '約1,350回' },
        { label: '1回の総視聴時間（中央値）', value: '約80時間' },
        { label: '配信の回数', value: '月7〜9回' },
        { label: '1回の長さ', value: '約1時間' },
      ],
      notes: [
        '視聴回数と総視聴時間はライブとアーカイブを合わせた数です。総視聴時間はライブとアーカイブでおよそ半分ずつです。',
        '扱う話題はAIキャラクター・AITuber、AIモデル、開発ツールなどです。',
        'これまでの実績であり、今後の視聴者数や視聴回数を保証するものではありません。',
      ],
    },
    pricing: {
      columns: ['期間', '1枠の料金'],
      rows: [
        ['通常（1か月）', '25,000円'],
        ['初回期間（お申し込み日〜2027年1月31日）', '20,000円'],
      ],
      notes: [
        '初回期間はスポンサー枠を始めるにあたっての特別な期間です。12月と1月は配信のお休みを含むため、2か月をまとめて1期間とし、お試しの料金にしています。',
        '上下2枠をまとめてお申し込みいただく場合は、2枠分の料金です（通常は月50,000円、初回期間のみ40,000円）。',
        '表示の金額がお支払いいただく金額です。日本の消費税は上乗せしません。運営者はポーランドに住んでおり、国外の事業者による「事業者向け電気通信利用役務の提供」にあたるため、貴社でリバースチャージ方式の対象となる場合があります。',
        '料金は今後変更することがあります。掲載が決まった後に、その期間の料金を上げることはありません。',
      ],
    },
    included: {
      items: [
        'スポンサー枠への画像の掲載（枠に「PR」と表示します）',
        '掲載した配信の概要欄への、PR表記つきのリンクの掲載',
        '月1回の報告（掲載した配信の視聴回数、総視聴時間、概要欄のリンクのクリック数）',
      ],
      note: '配信中に口頭で商品を紹介することは含みません。ご希望の場合は、別途ご相談ください。広告を掲載した配信にはYouTubeの「有料プロモーション」の設定をします。',
    },
    count: [
      '1期間（1か月、または初回期間）につき、最低6回のニュース配信に掲載します。',
      '1回として数えるのは、ニュースの形式で45分以上行い、スポンサー枠を表示した配信です。ゲームや企画の配信は数えません。',
      '期間中に6回に届かなかった場合は、足りない回数を翌月の最初の配信に回します。そのため、月の初めの数回は前の月のスポンサーの広告を表示することがあります。この場合も、各スポンサーの広告を6回掲載します。',
      '6回を超えて配信した回にも、その期間のスポンサーの広告を表示します（追加の料金はかかりません）。',
      '配信の日時は決まっておらず、事前にお約束できません。',
    ],
    payment: {
      emphasis: '運営者はポーランドに住んでいますが、お支払いは日本円で、日本の銀行口座へのお振り込みをお願いします。',
      before: 'こちらから請求書をお送りしますので、記載の口座へお振り込みください。',
      after: [
        'お支払いの期限は掲載する月の月末です。',
        '何か月か続けてお申し込みいただく場合は、全期間分の料金を最初の月の月末までにお支払いください。',
        '初回期間のお支払いの期限は2027年1月31日です。',
        '振込手数料はお客様のご負担でお願いします。',
      ],
    },
    cancel: [
      '期間の途中で掲載をやめたい場合は、ご連絡をいただいた後の配信から広告を外します。お支払いいただいた料金は返金しません。',
      '広告を表示した配信のアーカイブは、その後も公開されます。広告は映像に入っているため、アーカイブから消すことはできません。',
    ],
    image: [
      '横長（16:9）の画像1枚です。1920×1080ピクセルのPNGまたはJPGでお送りください。動画やアニメーションは使えません。',
      '画面の端が切れたり、キャラクターに一部が隠れたりすることがあります。ロゴや文字は画像の中央に寄せてください。',
      '上下2枠をまとめてお申し込みいただいた場合は、2枠をつなげて1枚の大きな画像として掲載することもできます。その場合は、縦に2枠分をつなげた1920×2160ピクセルの画像をお送りください。',
      '掲載を始める日の5日前までにお送りください。',
      '画像の差し替えは月に1回までお受けします。',
    ],
    prohibited: {
      intro: '次のような商品・サービスの広告は掲載しません。このほかにも、内容を確認したうえでお断りすることがあります。',
      items: [
        'ギャンブル、成人向けの商品・サービス',
        '政治活動、宗教の勧誘',
        '投資・暗号資産の勧誘、マルチ商法、情報商材',
        '法令や公序良俗に反するもの、第三者の権利を侵害するもの',
        'YouTubeのポリシーに反するもの',
      ],
      competitors: '同じ時期に、同じ業種の会社を上下の枠に並べて掲載することはしません。先にお申し込みいただいた会社を優先します。',
    },
    editorial: [
      '配信で扱うニュースの選び方や内容は、スポンサーとは関係なく決めます。',
      'スポンサーの商品・サービスや、その競合をニュースで扱うこともあります。',
      'スポンサーの商品・サービスをニュースで扱う場合は、スポンサーであることを配信中に伝えます。',
    ],
    flow: {
      steps: [
        'メール、X DM、Discordのいずれかでご連絡ください。会社名、掲載したい商品・サービス、希望の掲載期間をお知らせください。',
        '空き枠と掲載内容を確認し、お受けできるかをお返事します。',
        '掲載用の画像をお送りください。',
        '請求書をお送りします。',
        '掲載を始めます。',
        '月に1回、数値の報告をお送りします。',
      ],
      deadline: '初回特別料金は1枠20,000円です。お申し込み・掲載ともに2027年1月31日までです。通常料金の場合は、掲載開始月の前月末までにお申し込みください。',
      contact: (
        <>
          お申し込みとお問い合わせは
          <a href={`mailto:${CONTACT_EMAIL}`} className="break-all underline">メール（{CONTACT_EMAIL}）</a>
          、<a href="https://x.com/tegnike" {...linkProps}>X DM</a>
          、または<a href="https://discord.gg/nikechan" {...linkProps}>公式Discord</a>
          内での作者へのDMで受け付けています。
        </>
      ),
    },
    headings: [
      '1. 掲載する場所',
      '2. 配信の実績',
      '3. 料金',
      '4. 料金に含まれるもの',
      '5. 掲載する回数',
      '6. お支払い',
      '7. 途中での終了',
      '8. 掲載する画像',
      '9. 掲載をお断りするもの',
      '10. ニュースの内容について',
      '11. お申し込みの流れ',
    ],
  },
  en: {
    title: 'Sponsor Slots on Our AI News Streams',
    lead: 'We are offering ad slots for companies on the screen of the AI news livestreams that AI Nike-chan hosts on YouTube.',
    updated: 'Last updated: December 4, 2026',
    placement: {
      text: 'Each of the two monitors at the top right of the stream screen (outlined in red below) is one sponsor slot. Both slots cost the same. Up to two companies can be featured at a time.',
      mainAlt: 'The AI news stream screen. The two monitors outlined in red at the top right are the sponsor slots',
      mainCaption: 'Your ad appears on one of the two monitors outlined in red. This is the camera angle used while slides are being read.',
      otherText: 'The camera switches angles with the scene. The sponsor slots stay visible from the other angles too.',
      archive: 'Because the ad is part of the stream video, it appears not only during the live stream but also in the archived video.',
      angles: [
        { file: 'news-stream-slots-wide.webp', alt: 'The whole studio from the front. The monitors outlined in red are the sponsor slots', caption: 'Full view of the studio' },
        { file: 'news-stream-slots-side-wall.webp', alt: 'The studio from the left. The monitors outlined in red are the sponsor slots', caption: 'The studio from the left' },
        { file: 'news-stream-slots-backstage.webp', alt: 'The studio seen from the right side. The monitors outlined in red are the sponsor slots', caption: 'The studio from the right' },
      ],
    },
    stats: {
      intro: 'Results from 15 news streams held in October and November 2026.',
      items: [
        { label: 'Average concurrent viewers', value: 'About 35' },
        { label: 'Peak concurrent viewers (average)', value: 'About 47' },
        { label: 'Views per stream (median)', value: 'About 1,350' },
        { label: 'Watch time per stream (median)', value: 'About 80 hours' },
        { label: 'Streams per month', value: '7–9' },
        { label: 'Length of a stream', value: 'About 1 hour' },
      ],
      notes: [
        'Views and watch time include both the live stream and the archive. Watch time is split roughly half and half between them.',
        'Topics include AI characters and AITubers, AI models, and developer tools.',
        'These are past results and do not guarantee future viewer counts or views.',
      ],
    },
    pricing: {
      columns: ['Period', 'Price per slot'],
      rows: [
        ['Standard (one month)', '¥25,000'],
        ['Launch period (application date to January 31, 2027)', '¥20,000'],
      ],
      notes: [
        'The launch period is a special period for starting the sponsor program. Since December and January include breaks from streaming, we treat the two months as one period at a trial price.',
        'Booking both the top and bottom slots costs the price of two slots (¥50,000 per month as standard, ¥40,000 for the launch period only).',
        'The listed price is the amount you pay. Japanese consumption tax is not added. The operator lives in Poland, so for businesses in Japan this counts as a business-to-business telecommunications service provided by a foreign business, and the reverse-charge system may apply to your company.',
        'Prices may change in the future. Once a booking is confirmed, the price for that period will not be raised.',
      ],
    },
    included: {
      items: [
        'Your image in the sponsor slot (marked "PR" on the slot)',
        'A link marked as PR in the description of each stream that features your ad',
        'A monthly report (views and watch time of the streams with your ad, and clicks on the description link)',
      ],
      note: 'Verbal promotion of your product during the stream is not included. Please contact us separately if you would like it. Streams that feature an ad are marked with YouTube\'s "paid promotion" setting.',
    },
    count: [
      'Your ad will appear in at least 6 news streams per period (one month, or the launch period).',
      'A stream counts if it is a news-format stream of 45 minutes or longer with the sponsor slots shown. Game and special-project streams do not count.',
      'If fewer than 6 streams are held in a period, the remaining ones carry over to the first streams of the next month. This means the first few streams of a month may show the previous month\'s sponsors. Even in this case, each sponsor\'s ad appears in 6 streams.',
      'Streams beyond the sixth also show that period\'s sponsors (at no extra cost).',
      'Stream dates and times are not fixed and cannot be promised in advance.',
    ],
    payment: {
      emphasis: 'Although the operator lives in Poland, please pay in Japanese yen by bank transfer to a Japanese bank account.',
      before: 'We will send you an invoice. Please transfer the payment to the account listed on it.',
      after: [
        'Payment is due by the end of the month in which your ad runs.',
        'If you book several consecutive months, please pay for the whole booking by the end of the first month.',
        'Payment for the launch period is due by January 31, 2027.',
        'Bank transfer fees are to be paid by the customer.',
      ],
    },
    cancel: [
      'If you want to stop your ad partway through a period, we will remove it starting from the first stream after we hear from you. Fees already paid are not refunded.',
      'Archives of streams that showed your ad remain public. Because the ad is part of the video, it cannot be removed from the archive.',
    ],
    image: [
      'One landscape (16:9) image. Please send a 1920×1080 pixel PNG or JPG. Video and animation are not supported.',
      'The edges may be cut off, or part of the image may be hidden behind the character. Please keep logos and text near the center.',
      'If you book both the top and bottom slots, we can also show one large image across both. In that case, please send a 1920×2160 pixel image covering both slots stacked vertically.',
      'Please send the image at least 5 days before your ad starts.',
      'The image can be replaced up to once a month.',
    ],
    prohibited: {
      intro: 'We do not run ads for the following products and services. We may also decline other ads after reviewing their content.',
      items: [
        'Gambling, and adult products or services',
        'Political activities and religious solicitation',
        'Solicitation for investments or crypto assets, multi-level marketing, and get-rich-quick information products',
        'Anything illegal or against public order and morals, or that infringes the rights of others',
        'Anything that violates YouTube\'s policies',
      ],
      competitors: 'We do not place companies in the same industry in the top and bottom slots at the same time. The company that applied first takes priority.',
    },
    editorial: [
      'The choice and content of the news covered on the stream are decided independently of sponsors.',
      'We may cover a sponsor\'s products or services, or those of its competitors, in the news.',
      'When we cover a sponsor\'s products or services in the news, we will say during the stream that they are a sponsor.',
    ],
    flow: {
      steps: [
        'Contact us by email, X DM, or Discord. Please include your company name, the product or service you want to advertise, and the period you would like.',
        'We check slot availability and the ad content, and reply whether we can accept it.',
        'Send us the image for the ad.',
        'We send you an invoice.',
        'Your ad starts running.',
        'We send you a report with the numbers once a month.',
      ],
      deadline: 'The special launch rate is ¥20,000 per slot. The deadline for applications and the last day of ad placement are both January 31, 2027. For standard bookings, please apply by the end of the month before your ad starts.',
      contact: (
        <>
          For applications and questions, contact us by{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="break-all underline">email ({CONTACT_EMAIL})</a>
          , <a href="https://x.com/tegnike" {...linkProps}>X DM</a>
          , or a DM to the creator on our <a href="https://discord.gg/nikechan" {...linkProps}>official Discord</a>.
        </>
      ),
    },
    headings: [
      '1. Where your ad appears',
      '2. Stream results',
      '3. Pricing',
      '4. What is included',
      '5. Number of streams',
      '6. Payment',
      '7. Stopping early',
      '8. Ad image',
      '9. Ads we do not accept',
      '10. News content',
      '11. How to apply',
    ],
  },
}

export function SponsorPage({ locale = 'ja' }: Props) {
  const c = content[locale === 'en' ? 'en' : 'ja']

  const sections: Section[] = [
    {
      heading: c.headings[0],
      body: (
        <>
          <p>{c.placement.text}</p>
          <figure>
            <img
              src={`${IMAGE_DIR}/news-stream-slots-anchor.webp`}
              alt={c.placement.mainAlt}
              width={1280}
              height={720}
              loading="lazy"
            />
            <figcaption>{c.placement.mainCaption}</figcaption>
          </figure>
          <p>{c.placement.otherText}</p>
          <div className="not-prose grid grid-cols-1 md:grid-cols-3 gap-3 my-4">
            {c.placement.angles.map((angle) => (
              <figure key={angle.file} className="m-0">
                <img
                  src={`${IMAGE_DIR}/${angle.file}`}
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
          <p>{c.placement.archive}</p>
        </>
      ),
    },
    {
      heading: c.headings[1],
      body: (
        <>
          <p>{c.stats.intro}</p>
          <div className="not-prose grid grid-cols-2 md:grid-cols-3 gap-3 my-4">
            {c.stats.items.map((stat) => (
              <div key={stat.label} className="rounded-xl border border-slate-200 bg-white/70 p-4">
                <div className="text-xs text-slate-500">{stat.label}</div>
                <div className="mt-1 text-xl font-bold text-slate-800">{stat.value}</div>
              </div>
            ))}
          </div>
          <List items={c.stats.notes} />
        </>
      ),
    },
    {
      heading: c.headings[2],
      body: (
        <>
          <table>
            <thead>
              <tr>
                {c.pricing.columns.map((column) => <th key={column}>{column}</th>)}
              </tr>
            </thead>
            <tbody>
              {c.pricing.rows.map(([period, price]) => (
                <tr key={period}>
                  <td>{period}</td>
                  <td>{price}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <List items={c.pricing.notes} />
        </>
      ),
    },
    {
      heading: c.headings[3],
      body: (
        <>
          <List items={c.included.items} />
          <p>{c.included.note}</p>
        </>
      ),
    },
    { heading: c.headings[4], body: <List items={c.count} /> },
    {
      heading: c.headings[5],
      body: (
        <ul>
          <li>{c.payment.before}</li>
          <li><strong>{c.payment.emphasis}</strong></li>
          {c.payment.after.map((item) => <li key={item}>{item}</li>)}
        </ul>
      ),
    },
    { heading: c.headings[6], body: c.cancel.map((text) => <p key={text}>{text}</p>) },
    { heading: c.headings[7], body: <List items={c.image} /> },
    {
      heading: c.headings[8],
      body: (
        <>
          <p>{c.prohibited.intro}</p>
          <List items={c.prohibited.items} />
          <p>{c.prohibited.competitors}</p>
        </>
      ),
    },
    { heading: c.headings[9], body: <List items={c.editorial} /> },
    {
      heading: c.headings[10],
      body: (
        <>
          <ol>
            {c.flow.steps.map((step) => <li key={step}>{step}</li>)}
          </ol>
          <p>{c.flow.deadline}</p>
          <p>{c.flow.contact}</p>
        </>
      ),
    },
  ]

  return (
    <div className="character-page guideline-redesign legal-redesign min-h-screen">
      <section className="site-page-hero" aria-labelledby="sponsor-title">
        <div className="character-detail-hero__grid" aria-hidden="true" />
        <div className="site-page-hero__inner">
          <h1 id="sponsor-title">SPONSOR</h1>
          <p>{c.title}</p>
        </div>
      </section>

      <div className="relative">
        <div className="character-showcase-bg absolute inset-0" />
        <main className="designed-page-main relative z-10 max-w-5xl mx-auto px-4 py-8">
          <article className="glass-panel guideline-content-panel legal-content-panel p-6 md:p-8">
            <div className="legal-page-heading">
              <h2>{c.title}</h2>
              <p>{c.lead}</p>
              <p className="legal-updated">{c.updated}</p>
            </div>

            <div className="prose guideline-prose legal-prose max-w-none">
              {sections.map((section) => (
                <section key={section.heading}>
                  <h3>{section.heading}</h3>
                  {section.body}
                </section>
              ))}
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

function List({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  )
}
