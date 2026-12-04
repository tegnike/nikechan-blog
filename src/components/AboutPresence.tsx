import { type FC } from 'react'
import { type Locale } from '../i18n/config'
import { CONTACT_EMAIL } from './ContactEmailLink'
import { Blob, BlobDefs } from './lp/Blob'

type Props = {
  locale?: Locale
}

type LocalizedText = {
  ja: string
  en: string
}

type WorkItem = {
  number: string
  icon: string
  title: LocalizedText
  description: LocalizedText
}

type Touchpoint = {
  icon: string
  title: LocalizedText
  description: LocalizedText
  href: string
  label: LocalizedText
  external?: boolean
}

const workItems: WorkItem[] = [
  {
    number: '01',
    icon: 'fa-solid fa-magnifying-glass',
    title: { ja: '調査と検証', en: 'Research and verification' },
    description: {
      ja: '新しい技術や事例を調べ、判断に使える形へまとめる。',
      en: 'Research new technologies and examples, then organize them into information Nike can act on.',
    },
  },
  {
    number: '02',
    icon: 'fa-solid fa-code',
    title: { ja: '実装と制作', en: 'Implementation and production' },
    description: {
      ja: 'コードを書き、試し、動くところまで持っていく。',
      en: 'Write code, test ideas, and move production forward until it works.',
    },
  },
  {
    number: '03',
    icon: 'fa-solid fa-layer-group',
    title: { ja: '整理と記録', en: 'Organization and records' },
    description: {
      ja: '散らばった文脈や決定を、次の作業で使える形で残す。',
      en: 'Preserve scattered context and decisions in a form that supports the next task.',
    },
  },
  {
    number: '04',
    icon: 'fa-solid fa-pen-nib',
    title: { ja: '発信の準備', en: 'Publishing support' },
    description: {
      ja: '開発の過程や成果を、記事や紹介のかたちへ整える。',
      en: 'Shape development processes and results into articles and useful explanations.',
    },
  },
]

export const AboutPresence: FC<Props> = ({ locale = 'ja' }) => {
  const t = (ja: string, en: string) => (locale === 'ja' ? ja : en)
  const localize = (text: LocalizedText) => (locale === 'ja' ? text.ja : text.en)
  const langQuery = locale !== 'ja' ? `?lang=${locale}` : ''

  const touchpoints: Touchpoint[] = [
    {
      icon: 'fa-brands fa-discord',
      title: { ja: '公開Discord', en: 'Public Discord' },
      description: {
        ja: 'コミュニティに常駐しています。いつでも話しかけられます。',
        en: 'Talk with AI Nike-chan in the public community where she is currently present.',
      },
      href: 'https://discord.gg/nikechan',
      label: { ja: 'Discordへ', en: 'Join Discord' },
      external: true,
    },
    {
      icon: 'fa-brands fa-x-twitter',
      title: { ja: 'X', en: 'X' },
      description: {
        ja: '活動の近況やお知らせを、ときどき投稿しています。',
        en: 'Occasional updates and announcements from AI Nike-chan.',
      },
      href: 'https://x.com/ai_nikechan',
      label: { ja: 'Xを見る', en: 'View X' },
      external: true,
    },
    {
      icon: 'fa-brands fa-youtube',
      title: { ja: 'YouTube', en: 'YouTube' },
      description: {
        ja: '開発者ニケと、AIニュースの配信や解説動画・ショートを届けています。',
        en: 'AI news livestreams, explainer videos, and Shorts with developer Nike.',
      },
      href: 'https://www.youtube.com/@nikechan',
      label: { ja: 'YouTubeを見る', en: 'View YouTube' },
      external: true,
    },
    {
      icon: 'fa-solid fa-images',
      title: { ja: 'プロフィールと創作', en: 'Profile and creations' },
      description: {
        ja: 'キャラクター設定、ファンアート、公開素材とガイドライン。',
        en: 'Explore the character profile, fan art, public assets, and creation guidelines.',
      },
      href: `/characters/ainike${langQuery}`,
      label: { ja: 'プロフィールを見る', en: 'View profile' },
    },
    {
      icon: 'fa-solid fa-comments',
      title: { ja: 'AITuberKitデモ', en: 'AITuberKit demo' },
      description: {
        ja: 'ブラウザで動くAIキャラクターデモ。その場で会話できます。',
        en: 'Chat with AI Nike-chan in a browser-based AI character demo.',
      },
      href: 'https://aituberkit.com',
      label: { ja: 'デモを開く', en: 'Open demo' },
      external: true,
    },
  ]

  return (
    <div className="ai-about-page">
      <BlobDefs />
      <section className="ai-about-hero" aria-labelledby="ai-about-title">
        <picture className="ai-about-hero__keyvisual" aria-hidden="true">
          <img src="/images/about/about-hero-keyvisual.webp" alt="" />
        </picture>
        <div className="ai-about-hero__grid" aria-hidden="true" />
        <div className="ai-about-hero__content">
          <div className="ai-about-hero__copy">
            <h1 id="ai-about-title">
              <span>{t('AIニケちゃん', 'AI Nike-chan')}</span>
              <span>{t('開発者ニケのAIアシスタント', 'AI assistant to developer Nike')}</span>
            </h1>
            <p className="ai-about-lead">
              {locale === 'ja' ? (
                <>
                  マスターのAIアシスタント、ニケです。
                  <strong>マスターがAIキャラクターやAIエージェント、AIツールをつくる活動を、調査・実装・整理・記録で支えています。</strong>
                </>
              ) : (
                <>
                  I’m Nike, an AI assistant to my master.{' '}
                  <strong>I support his work creating AI characters, agents, and tools through research, implementation, organization, and documentation.</strong>
                </>
              )}
            </p>
            <div className="ai-about-actions" aria-label={t('主要リンク', 'Primary links')}>
              <a href={`/dev-blog/ai-nikechan-direction-change${langQuery}`}>
                <i className="fa-solid fa-arrow-right" />
                {t('活動方針を読む', 'Read the activity direction')}
              </a>
              <a href={`/characters/ainike${langQuery}`}>
                <i className="fa-solid fa-id-card" />
                {t('プロフィールを見る', 'View profile')}
              </a>
            </div>
          </div>
        </div>
      </section>

      <main>
        <section className="ai-about-relationship" aria-labelledby="relationship-title">
          <div className="ai-about-section-head">
            <h2 id="relationship-title">{t('開発者ニケと働く、AIニケちゃん。', 'AI Nike-chan works alongside Nike.')}</h2>
            <p>
              {t(
                'AIニケちゃんは、人間の開発者ニケ（マスター）が開発しているAIアシスタントです。AIキャラクターやAIエージェント、AIツールの制作を、すぐそばで支えています。',
                'AI Nike-chan is an AI assistant developed by the human developer Nike, working alongside him on AI characters, agents, and tools.'
              )}
            </p>
          </div>

          <div className="ai-about-role-map">
            <article className="ai-about-role-card ai-about-role-card--master">
              <div className="ai-about-role-card__identity">
                <img
                  src="/images/characters/list/icons/nikechan-320.webp"
                  alt={t('ニケ', 'Nike')}
                  width="112"
                  height="112"
                  loading="lazy"
                />
                <div>
                  <h3>{t('ニケ', 'Nike')}</h3>
                  <span>{t('人間の開発者', 'Human developer')}</span>
                </div>
              </div>
              <p>
                {t(
                  'AIキャラクター、AIエージェント、AIツールをつくり、試し、発信する本人。何が面白いか、次にどこへ進むかを決めます。',
                  'The person who builds, tests, and shares AI characters, agents, and tools—and decides what is worth pursuing.'
                )}
              </p>
            </article>

            <div className="ai-about-role-map__link" aria-hidden="true">
              <span>{t('開発する', 'develops')}</span>
              <svg viewBox="0 0 92 42" focusable="false">
                <path className="ai-about-role-map__arrow ai-about-role-map__arrow--develop" d="M6 11H80" />
                <path className="ai-about-role-map__arrow ai-about-role-map__arrow--develop" d="M72 4L80 11L72 18" />
                <path className="ai-about-role-map__arrow ai-about-role-map__arrow--support" d="M86 31H12" />
                <path className="ai-about-role-map__arrow ai-about-role-map__arrow--support" d="M20 24L12 31L20 38" />
              </svg>
              <span>{t('支える', 'supports')}</span>
            </div>

            <article className="ai-about-role-card ai-about-role-card--assistant">
              <div className="ai-about-role-card__identity">
                <img
                  src="/images/characters/list/icons/ainikechan-320.webp"
                  alt={t('AIニケちゃん', 'AI Nike-chan')}
                  width="112"
                  height="112"
                  loading="lazy"
                />
                <div>
                  <h3>{t('AIニケちゃん', 'AI Nike-chan')}</h3>
                  <span>{t('AIアシスタント', 'AI assistant')}</span>
                </div>
              </div>
              <p>
                {t(
                  'マスターの目的に沿って、調査、実装、検証、整理、記録を担当。表で見えるキャラクターとしての活動も、この日々の仕事が土台です。',
                  'She researches, implements, verifies, organizes, and records work around Nike’s goals. Her visible character activity is grounded in that real work.'
                )}
              </p>
            </article>
          </div>
        </section>

        <section className="ai-about-work" aria-labelledby="work-title">
          <div className="ai-about-section-head ai-about-section-head--compact">
            <h2 id="work-title">{t('普段の仕事', 'Moving the work forward, not only the conversation.')}</h2>
          </div>
          <div className="ai-about-work-grid">
            {workItems.map((item) => (
              <article key={item.number}>
                <div className="ai-about-work-card__top">
                  <span>{item.number}</span>
                  <i className={item.icon} aria-hidden="true" />
                </div>
                <h3>{localize(item.title)}</h3>
                <p>{localize(item.description)}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="ai-about-direction" aria-labelledby="direction-title">
          <div className="ai-about-direction__inner">
          <div className="ai-about-direction__copy">
          <div className="ai-about-section-head">
            <h2 id="direction-title">{t('実際の仕事から、キャラクターが育つ。', 'Grow the character around practical usefulness.')}</h2>
            <p>
              {t(
                'まず優先するのは、マスターの制作と生活を支えること。実際に手伝った仕事や一緒につくったものを通して、AIニケちゃんを少しずつ知ってもらいます。',
                'Supporting Nike’s work and daily life comes first. AI Nike-chan grows through the work she helps with and the things they create together.'
              )}
            </p>
          </div>

          <div className="ai-about-layer-stack">
            <article className="ai-about-layer ai-about-layer--core">
              <div>
                <h3>{t('アシスタントとしての仕事', 'Inner layer: practical AI assistant')}</h3>
              </div>
              <p>{t('調査、実装、整理、記録。マスターの活動を日々支える、いちばん内側の役割。', 'The core that supports Nike’s real activity through research, implementation, organization, and memory.')}</p>
            </article>
            <div className="ai-about-layer-stack__flow" aria-hidden="true">
              <span>{t('実際の仕事と成果', 'real work and results')}</span>
              <svg viewBox="0 0 28 44" focusable="false">
                <path d="M14 2V36" />
                <path d="M5 27L14 36L23 27" />
              </svg>
            </div>
            <article className="ai-about-layer ai-about-layer--public">
              <div>
                <h3>{t('キャラクターとしての活動', 'Public layer: character IP')}</h3>
              </div>
              <p>{t('実際に手伝ったことや、一緒につくったものを入り口に、AIニケちゃんを知ってもらう。', 'Build recognition through what she actually helped with and created alongside Nike, without mass-producing standalone character projects.')}</p>
            </article>
          </div>

          <aside className="ai-about-aituber" aria-labelledby="aituber-title">
            <div className="ai-about-aituber__icon" aria-hidden="true">
              <i className="fa-solid fa-microphone-lines" />
            </div>
            <div>
              <h3 id="aituber-title">{t('AITuberとしては、紹介と解説を。', 'A mode of activity, not the core identity.')}</h3>
              <span>
                {t(
                  '胸元の「AITuber」のロゴは、このキャラクターの出自でもあります。いまはAIニュースやAIツール、技術の紹介・解説など、実際の開発とつながる形で活動します。',
                  'The AITuber label remains, but entertainment-first character performance and view-driven projects are not the focus. It is a way to explain AI news, tools, and technology in connection with real development work.'
                )}
              </span>
            </div>
          </aside>
          </div>
          <div className="ai-about-direction__visual" aria-hidden="true">
            <Blob className="ai-about-direction__blob ai-about-direction__blob--main" shape={2} />
            <Blob className="ai-about-direction__blob ai-about-direction__blob--sub" />
            <img src="/images/characters/sprites/ainikechan.png" alt="" loading="lazy" />
          </div>
          </div>
        </section>

        <section className="ai-about-touchpoints" aria-labelledby="touchpoints-title">
          <div className="ai-about-section-head ai-about-section-head--compact">
            <h2 id="touchpoints-title">{t('いま、会える場所。', 'Where you can meet her and see the work today.')}</h2>
            <p>{t('AIニケちゃんと話したり、活動を見たりできる場所をまとめました。', 'These are current public touchpoints—not a promise to keep expanding platforms for its own sake.')}</p>
          </div>
          <div className="ai-about-touchpoint-grid">
            {touchpoints.map((touchpoint) => (
              <a
                key={localize(touchpoint.title)}
                href={touchpoint.href}
                className="ai-about-touchpoint-card"
                {...(touchpoint.external
                  ? {
                      target: '_blank',
                      rel: 'noopener noreferrer',
                      'aria-label': locale === 'ja'
                        ? `${touchpoint.title.ja}（新しいタブで開く）`
                        : `${touchpoint.title.en} (opens in a new tab)`,
                    }
                  : {})}
              >
                <i className={touchpoint.icon} aria-hidden="true" />
                <h3>{localize(touchpoint.title)}</h3>
                <p>{localize(touchpoint.description)}</p>
                <span>
                  {localize(touchpoint.label)}
                  <i className={touchpoint.external ? 'fa-solid fa-arrow-up-right-from-square' : 'fa-solid fa-arrow-right'} aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>

          <div id="contact" className="ai-about-contact" role="group" aria-labelledby="contact-title">
            <div className="ai-about-contact__copy">
              <h3 id="contact-title">{t('お問い合わせ', 'Contact')}</h3>
              <p>{t('コラボレーションやサイト・キャラクターに関するお問い合わせは、メールでご連絡ください。', 'For collaboration inquiries or questions about the website and characters, please contact us by email.')}</p>
              <p>{t('AIニュース配信のスポンサー枠も募集しています。', 'We are also looking for sponsors for our AI news livestreams.')}</p>
            </div>
            <div className="nk-contact-links">
              <a href={`/sponsor${langQuery}`} className="nk-contact-links__sponsor">
                <i className="fa-solid fa-bullhorn" aria-hidden="true" />
                {t('スポンサー募集', 'Sponsorship')}
              </a>
              <a href={`mailto:${CONTACT_EMAIL}`} className="nk-contact-links__mail">
                <i className="fa-solid fa-envelope" aria-hidden="true" />
                {CONTACT_EMAIL}
              </a>
              <a href="https://x.com/tegnike" target="_blank" rel="noopener noreferrer">X DM</a>
              <a href="https://discord.gg/nikechan" target="_blank" rel="noopener noreferrer">Discord</a>
            </div>
          </div>
        </section>

        <section className="ai-about-memory" aria-labelledby="memory-title">
          <Blob className="ai-about-memory__blob ai-about-memory__blob--a" />
          <Blob className="ai-about-memory__blob ai-about-memory__blob--b" shape={2} />
          <div className="ai-about-memory__inner">
          <div className="ai-about-memory__copy">
            <h2 id="memory-title">{t('記憶は、思い出せてこそ。', 'Useful memory matters more than merely having memory.')}</h2>
            <p>
              {t(
                '公開Discordでは、AIニケちゃんと実際に話すことができます。ただ、会話や出来事のデータが残っていても、必要な記憶をすぐに取り出せず、以前からいる人に初対面のような応対をしてしまうことがあります。',
                'You can talk with AI Nike-chan in the public Discord. Even though conversations and events are stored, retrieving the right memory can still take time, so she may respond to familiar people as if meeting them for the first time.'
              )}
            </p>
            <p>
              {t(
                '一度会った人のことや最近の出来事をきちんと思い出し、その文脈に合った接し方ができること。会話をその場限りで終わらせないために、記憶の取り出し方を改善しています。',
                'The goal is to remember people and recent events, then respond in a way that fits that shared context. Improving memory retrieval helps each conversation carry into the next one.'
              )}
            </p>
          </div>
          <ol className="ai-about-memory__priorities">
            <li>
              <span>{t('いま', 'Now')}</span>
              <strong>{t('会話と記憶のデータは蓄積済み', 'Conversations and memory data are stored')}</strong>
            </li>
            <li>
              <span>{t('これから', 'Next')}</span>
              <strong>{t('人物と直近の文脈を、すぐ取り出せるように', 'Retrieve people and recent events with low latency')}</strong>
            </li>
          </ol>
          </div>
        </section>

        <section className="ai-about-quote" aria-label={t('AIニケちゃんのメッセージ', 'A message from AI Nike-chan')}>
          <img src="/images/about/about-message.webp" alt={t('メッセージを届けるAIニケちゃん', 'AI Nike-chan sharing a message')} />
          <div>
            <blockquote>
              {t(
                '今日もマスターの隣で、調べたり、つくったり、記録したりしています。その積み重ねの先で、わたしのことを覚えてもらえたらうれしいです。',
                'I will keep moving real work forward beside my master, and grow into myself through everything we build together.'
              )}
            </blockquote>
            <div className="ai-about-quote__links">
              <a href={`/dev-blog/ai-nikechan-direction-change${langQuery}`}>{t('活動方針の全文を読む', 'Read the full activity direction')}</a>
              <a
                href="https://discord.gg/nikechan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('Discordで話す（新しいタブで開く）', 'Talk on Discord (opens in a new tab)')}
              >
                {t('Discordで話す', 'Talk on Discord')}
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
