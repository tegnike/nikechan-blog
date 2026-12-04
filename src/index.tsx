import { Hono } from 'hono'
import { renderer } from './renderer'
import { Layout } from './components/Layout'
import { LandingPage } from './components/LandingPage'
import { Introduction } from './components/Introduction'
import { Model } from './components/Model'
import { Gallery } from './components/Gallery'
import { FanGallery } from './components/FanGallery'
import { Log } from './components/Log'
import { BlogDetail } from './components/BlogDetail'
import { MonthlySummary } from './components/MonthlySummary'
import { Developer } from './components/Developer'
import { Activities } from './components/Activities'
import { ActivityDetail } from './components/ActivityDetail'
import { TikTokIntegration } from './components/TikTokIntegration'
import { License } from './components/License'
import { LegalPage } from './components/LegalPage'
import { SponsorPage } from './components/SponsorPage'
import { DevBlog } from './components/DevBlog'
import { About } from './components/About'
import { Tutorial } from './components/Tutorial'
import { CharacterList } from './components/CharacterList'
import { AINikeProfile } from './components/AINikeProfile'
import { NikeProfile } from './components/NikeProfile'
import { MikazeProfile } from './components/MikazeProfile'
import { PunikeProfile } from './components/PunikeProfile'
import { TodayNormaProfile } from './components/TodayNormaProfile'
import { News } from './components/News'
import { PostDetail } from './components/PostDetail'
import { AiCharacterNews } from './components/AiCharacterNews'
import { AiNewsDailyDetail, AiNewsDailyList } from './components/AiNewsDaily'
import { getPostBySlug, getPostsByLocale, getPostByDraftToken, getOgpCache } from './utils/posts'
import { mdToHtml, extractToc } from './utils/mdToHtml'
import { detectLocale, type Locale } from './i18n/config'
import {
  getAiCharacterNewsDateGroups,
  getAiCharacterNewsForDate,
  getAiCharacterNewsPage,
  getRecentlyAddedAiCharacterNews,
} from './lib/ai-character-news'
import {
  getDailySummaries,
  getDailySummaryDetail,
  getMonthlySummary,
  getPublishedArticles,
} from './lib/activity-log'
import type { AiCharacterNewsDateGroup, AiCharacterNewsItem } from './lib/ai-character-news'
import { getLatestYoutube } from './lib/youtube'
import { getDeveloperActivityBySlug } from './utils/developerActivities'
import { GALLERY_IMAGE_PREFIXES, galleryImageUrl } from './utils/galleryImages'

const app = new Hono()
const AI_NEWS_PAGE_SIZE = 10
const AI_NEWS_RECENT_LIMIT = 5
const AI_NEWS_RECENT_HOURS = 48

// Keep previously shared image URLs working after removing bundled gallery files.
for (const prefix of GALLERY_IMAGE_PREFIXES) {
  app.get(`${prefix}*`, c => c.redirect(galleryImageUrl(new URL(c.req.url).pathname), 302))
}

// Middleware to detect and set locale
app.use('*', async (c, next) => {
  const url = new URL(c.req.url)
  const acceptLanguage = c.req.header('accept-language')
  const locale = detectLocale(url, acceptLanguage)
  c.set('locale', locale)
  c.header('X-Build-Sha', import.meta.env.VITE_BUILD_SHA || 'unknown')
  // レスポンスは Accept-Language に依存するため、共有キャッシュが
  // 言語違いのページを混ぜて配らないよう Vary を必ず付ける
  c.header('Vary', 'Accept-Language')
  await next()
})

app.use(renderer)

// Home page - Landing Page
app.get('/', async (c) => {
  c.header('Cache-Control', 'public, max-age=3600') // 1時間キャッシュ
  const currentPath = c.req.path; // パスを取得
  const locale = c.get('locale') as Locale
  const youtube = await getLatestYoutube()

  return c.render(
    <Layout currentPath={currentPath} locale={locale}>
      <LandingPage locale={locale} youtube={youtube} />
    </Layout>,
    {
      locale,
      title: locale === 'ja' ? "AIニケちゃんオフィシャルサイト" : "AI Nike Chan Official Website",
      description: locale === 'ja' ? "AIニケちゃんは、開発者ニケの制作を調査・実装・整理・記録で支えるAIアシスタント。活動記録、会話デモ、AIニュース、創作を紹介します。" : "AI Nike-chan is an AI assistant who supports developer Nike through research, implementation, organization, and documentation. Explore activity updates, a conversation demo, AI news, and creative works.",
      canonicalUrl: "https://nikechan.com",
      ogType: "website"
    }
  )
})

app.get('/news', (c) => {
  const url = new URL(c.req.url)
  return c.redirect(`/updates${url.search}`, 301)
})

app.get('/ai-character-news', (c) => {
  const url = new URL(c.req.url)
  return c.redirect(`/ai-news${url.search}`, 301)
})

// Updates page
app.get('/updates', (c) => {
  c.header('Cache-Control', 'public, max-age=3600') // 1時間キャッシュ
  const currentPath = c.req.path
  const locale = c.get('locale') as Locale
  return c.render(
    <Layout currentPath={currentPath} locale={locale}>
      <News locale={locale} />
    </Layout>,
    {
      locale,
      title: locale === 'ja'
        ? "Updates | AIニケちゃんオフィシャルサイト"
        : "Updates | AI Nike Chan Official Website",
      description: locale === 'ja'
        ? "AIニケちゃんの最新アップデート情報"
        : "Latest updates about AI Nike Chan",
      canonicalUrl: "https://nikechan.com/updates"
    }
  )
})

// AI news page
app.get('/ai-news', async (c) => {
  c.header('Cache-Control', 'public, max-age=1800')
  const currentPath = c.req.path
  const locale = c.get('locale') as Locale
  let items: AiCharacterNewsItem[] = []
  let recentItems: AiCharacterNewsItem[] = []
  let nextOffset = 0
  let hasMore = false
  let error: string | undefined

  try {
    recentItems = await getRecentlyAddedAiCharacterNews(AI_NEWS_RECENT_LIMIT, AI_NEWS_RECENT_HOURS)
    const page = await getAiCharacterNewsPage(
      AI_NEWS_PAGE_SIZE,
      0,
      recentItems.map((item) => item.id),
    )
    items = page.items
    nextOffset = page.nextOffset
    hasMore = page.hasMore
  } catch (err) {
    console.error('Failed to load AI character news', err)
    error = locale === 'ja'
      ? 'AIキャラクターニュースの取得に失敗しました。Supabase の接続設定を確認してください。'
      : 'Failed to load AI character news. Please check the Supabase connection settings.'
  }

  return c.render(
    <Layout currentPath={currentPath} locale={locale}>
      <AiCharacterNews
        items={items}
        recentItems={recentItems}
        nextOffset={nextOffset}
        hasMore={hasMore}
        error={error}
        locale={locale}
      />
    </Layout>,
    {
      locale,
      title: locale === 'ja'
        ? 'AI NEWS | AIニケちゃんオフィシャルサイト'
        : 'AI NEWS | AI Nike Chan Official Website',
      description: locale === 'ja'
        ? 'AIニケちゃんが気になったAIキャラクター、AITuber、AI VTuber関連ニュースの短い要約とコメント。'
        : 'Short summaries and AI Nike Chan comments on AI character, AITuber, and AI VTuber news.',
      canonicalUrl: 'https://nikechan.com/ai-news',
      ogType: 'article',
      keywords: locale === 'ja'
        ? 'AIキャラクター, AITuber, AI VTuber, AIアバター, AIニケちゃん, ニュース'
        : 'AI character, AITuber, AI VTuber, AI avatar, AI Nike Chan, news',
    }
  )
})

app.get('/ai-news/daily', async (c) => {
  c.header('Cache-Control', 'public, max-age=1800')
  const currentPath = c.req.path
  const locale = c.get('locale') as Locale
  let dateGroups: AiCharacterNewsDateGroup[] = []
  let error: string | undefined

  try {
    dateGroups = await getAiCharacterNewsDateGroups(120)
  } catch (err) {
    console.error('Failed to load AI NEWS date list', err)
    error = locale === 'ja'
      ? 'AI NEWSの日付一覧の取得に失敗しました。'
      : 'Failed to load AI NEWS date groups.'
  }

  return c.render(
    <Layout currentPath={currentPath} locale={locale}>
      <AiNewsDailyList dateGroups={dateGroups} error={error} locale={locale} />
    </Layout>,
    {
      locale,
      title: locale === 'ja'
        ? 'AI NEWS DAILY | AIニケちゃんオフィシャルサイト'
        : 'AI NEWS DAILY | AI Nike Chan Official Website',
      description: locale === 'ja'
        ? 'AIキャラクター、AITuber、AI VTuber関連ニュースを日付ごとに整理した一覧。'
        : 'AI character, AITuber, and AI VTuber news grouped by date.',
      canonicalUrl: 'https://nikechan.com/ai-news/daily',
      ogType: 'article',
    }
  )
})

app.get('/ai-news/daily/:date', async (c) => {
  c.header('Cache-Control', 'public, max-age=1800')
  const currentPath = c.req.path
  const locale = c.get('locale') as Locale
  const date = c.req.param('date')
  let items: AiCharacterNewsItem[] = []
  let previousDateGroup: AiCharacterNewsDateGroup | null = null
  let nextDateGroup: AiCharacterNewsDateGroup | null = null
  let error: string | undefined

  try {
    const [dailyItems, dateGroups] = await Promise.all([
      getAiCharacterNewsForDate(date),
      getAiCharacterNewsDateGroups(120),
    ])
    items = dailyItems
    if (items.length > 0) {
      const currentIndex = dateGroups.findIndex((item) => item.date === date)
      if (currentIndex >= 0) {
        nextDateGroup = dateGroups[currentIndex - 1] || null
        previousDateGroup = dateGroups[currentIndex + 1] || null
      }
    }
  } catch (err) {
    console.error('Failed to load AI NEWS date detail', err)
    error = locale === 'ja'
      ? 'AI NEWSの日付別ニュースの取得に失敗しました。'
      : 'Failed to load AI NEWS for this date.'
  }

  return c.render(
    <Layout currentPath={currentPath} locale={locale}>
      <AiNewsDailyDetail
        date={date}
        items={items}
        previousDateGroup={previousDateGroup}
        nextDateGroup={nextDateGroup}
        error={error}
        locale={locale}
      />
    </Layout>,
    {
      locale,
      title: locale === 'ja'
        ? `AI NEWS DAILY: ${date} | AIニケちゃんオフィシャルサイト`
        : `AI NEWS DAILY: ${date} | AI Nike Chan Official Website`,
      description: locale === 'ja'
        ? `${date} のAIキャラクター関連ニュース一覧。`
        : `AI character news for ${date}.`,
      canonicalUrl: `https://nikechan.com/ai-news/daily/${date}`,
      ogType: 'article',
    }
  )
})

app.get('/api/ai-news', async (c) => {
  c.header('Cache-Control', 'public, max-age=300')
  const url = new URL(c.req.url)
  const offset = Math.max(0, Number(url.searchParams.get('offset') || 0) || 0)
  const requestedLimit = Math.max(1, Number(url.searchParams.get('limit') || AI_NEWS_PAGE_SIZE) || AI_NEWS_PAGE_SIZE)
  const limit = Math.min(requestedLimit, 20)
  const excludeIds = (url.searchParams.get('exclude') || '')
    .split(',')
    .map((id) => id.trim())
    .filter(Boolean)

  try {
    const page = await getAiCharacterNewsPage(limit, offset, excludeIds)
    return c.json({
      items: page.items,
      hasMore: page.hasMore,
      nextOffset: page.nextOffset,
    })
  } catch (err) {
    console.error('Failed to load AI character news page', err)
    return c.json({ items: [], hasMore: false, nextOffset: offset, error: 'Failed to load AI character news' }, 500)
  }
})

// Gallery pages
app.get('/gallery', (c) => {
  c.header('Cache-Control', 'public, max-age=3600') // 1時間キャッシュ
  const currentPath = c.req.path;
  const locale = c.get('locale') as Locale
  return c.render(
    <Layout currentPath={currentPath} locale={locale}>
      <FanGallery locale={locale} />
    </Layout>,
    {
      locale,
      title: locale === 'ja'
        ? "ファンアート | AIニケちゃんオフィシャルサイト"
        : "Fan Art | AI Nike Chan Official Website"
    }
  )
})

app.get('/gallery/commissioned', (c) => {
  c.header('Cache-Control', 'public, max-age=3600') // 1時間キャッシュ
  const currentPath = c.req.path;
  const locale = c.get('locale') as Locale
  return c.render(
    <Layout currentPath={currentPath} locale={locale}>
      <Gallery locale={locale} />
    </Layout>,
    {
      locale,
      title: locale === 'ja'
        ? "コミッションイラスト | AIニケちゃんオフィシャルサイト"
        : "Commissioned Works | AI Nike Chan Official Website"
    }
  )
})

// Guidelines pages
app.get('/guidelines', (c) => {
  c.header('Cache-Control', 'public, max-age=3600') // 1時間キャッシュ
  const currentPath = c.req.path; // パスを取得
  const locale = c.get('locale') as Locale
  return c.render(
    <Layout currentPath={currentPath} locale={locale}>
      <License active="derivative" locale={locale} mode="simple" />
    </Layout>,
    {
      locale,
      title: locale === 'ja' ? "ガイドライン早見版 | AIニケちゃんオフィシャルサイト" : "Guidelines Quick Guide | AI Nike Chan Official Website",
      description: locale === 'ja' ? "AIニケちゃんの二次創作・生成AI利用ガイドラインの早見版。まず確認したいOK/NGをまとめています。" : "A quick guide to AI Nike Chan derivative work and generative AI usage guidelines.",
      canonicalUrl: "https://nikechan.com/guidelines",
      keywords: "利用規約, ガイドライン, 二次創作, ライセンス, 著作権"
    }
  )
})

app.get('/guidelines/derivative', (c) => {
  c.header('Cache-Control', 'public, max-age=3600') // 1時間キャッシュ
  const currentPath = c.req.path; // パスを取得
  const locale = c.get('locale') as Locale
  return c.render(
    <Layout currentPath={currentPath} locale={locale}>
      <License active="derivative" locale={locale} mode="detail" />
    </Layout>,
    {
      locale,
      title: locale === 'ja' ? "二次創作ガイドライン | AIニケちゃんオフィシャルサイト" : "Derivative Creation Guidelines | AI Nike Chan Official Website",
      description: locale === 'ja' ? "AIニケちゃんの二次創作、ファンアート、配布、頒布に関する詳細ガイドライン。" : "Detailed guidelines for AI Nike Chan derivative works, fan art, distribution, and publication.",
      canonicalUrl: "https://nikechan.com/guidelines/derivative",
      keywords: "利用規約, ガイドライン, 二次創作, ライセンス, 著作権"
    }
  )
})

app.get('/guidelines/ai', (c) => {
  c.header('Cache-Control', 'public, max-age=3600') // 1時間キャッシュ
  const currentPath = c.req.path; // パスを取得
  const locale = c.get('locale') as Locale
  return c.render(
    <Layout currentPath={currentPath} locale={locale}>
      <License active="ai" locale={locale} mode="detail" />
    </Layout>,
    {
      locale,
      title: locale === 'ja' ? "生成AIガイドライン | AIニケちゃんオフィシャルサイト" : "Generative AI Guidelines | AI Nike Chan Official Website",
      description: locale === 'ja' ? "AIニケちゃんの作品のAI学習への使用に関するガイドライン。機械学習モデルへの利用規約。" : "Guidelines for using AI Nike Chan's works in AI learning. Terms for machine learning models.",
      canonicalUrl: "https://nikechan.com/guidelines/ai",
      keywords: "AI学習, 機械学習, ガイドライン, 使用許諾, 著作権"
    }
  )
})

// Backward-compatible redirects from old /license paths
app.get('/license', (c) => c.redirect('/guidelines/derivative', 301))
app.get('/license/ai', (c) => c.redirect('/guidelines/ai', 301))

// Legal pages
app.get('/privacy', (c) => {
  c.header('Cache-Control', 'public, max-age=3600')
  const currentPath = c.req.path
  const locale = c.get('locale') as Locale

  return c.render(
    <Layout currentPath={currentPath} locale={locale}>
      <LegalPage kind="privacy" locale={locale} />
    </Layout>,
    {
      locale,
      title: locale === 'ja'
        ? 'プライバシーポリシー | AIニケちゃんオフィシャルサイト'
        : 'Privacy Policy | AI Nike Chan Official Website',
      description: locale === 'ja'
        ? 'AIニケちゃんオフィシャルサイトにおける個人情報、Cookie、外部サービス等の取り扱いについて。'
        : 'How the AI Nike Chan Official Website handles personal information, cookies, and external services.',
      canonicalUrl: 'https://nikechan.com/privacy',
      keywords: locale === 'ja'
        ? 'プライバシーポリシー, 個人情報, Cookie, AIニケちゃん'
        : 'privacy policy, personal information, cookies, AI Nike Chan',
    }
  )
})

app.get('/terms', (c) => {
  c.header('Cache-Control', 'public, max-age=3600')
  const currentPath = c.req.path
  const locale = c.get('locale') as Locale

  return c.render(
    <Layout currentPath={currentPath} locale={locale}>
      <LegalPage kind="terms" locale={locale} />
    </Layout>,
    {
      locale,
      title: locale === 'ja'
        ? 'サイト利用規約 | AIニケちゃんオフィシャルサイト'
        : 'Terms of Use | AI Nike Chan Official Website',
      description: locale === 'ja'
        ? 'AIニケちゃんオフィシャルサイトの利用条件、コンテンツの権利、禁止事項、免責事項について。'
        : 'Terms for using the AI Nike Chan Official Website, including content rights, prohibited conduct, and disclaimers.',
      canonicalUrl: 'https://nikechan.com/terms',
      keywords: locale === 'ja'
        ? '利用規約, 免責事項, 著作権, AIニケちゃん'
        : 'terms of use, disclaimer, copyright, AI Nike Chan',
    }
  )
})

app.get('/sponsor', (c) => {
  c.header('Cache-Control', 'public, max-age=3600')
  const currentPath = c.req.path
  const locale = c.get('locale') as Locale

  return c.render(
    <Layout currentPath={currentPath} locale={locale}>
      <SponsorPage locale={locale} />
    </Layout>,
    {
      locale,
      title: locale === 'ja'
        ? 'ニュース配信のスポンサー枠 | AIニケちゃんオフィシャルサイト'
        : 'Sponsor Slots on Our AI News Streams | AI Nike Chan Official Website',
      description: locale === 'ja'
        ? 'AIニケちゃんのAIニュース配信に企業の広告を掲載するスポンサー枠の料金、掲載回数、お支払い、お申し込み方法。'
        : 'Pricing, number of streams, payment, and how to apply for sponsor ad slots on AI Nike-chan\'s AI news livestreams.',
      canonicalUrl: 'https://nikechan.com/sponsor',
      keywords: locale === 'ja'
        ? 'スポンサー, 広告, AIニュース, 配信, AIニケちゃん, AITuber'
        : 'sponsor, advertising, AI news, livestream, AI Nike Chan, AITuber',
    }
  )
})

// 活動記録（/log 以下）は非公開。ルートと画面は残してあり、公開に戻すときは true にする
const LOG_PAGES_PUBLIC = false
app.use('/log/*', async (c, next) => {
  if (!LOG_PAGES_PUBLIC) return c.notFound()
  await next()
})

// Log page (活動記録)
app.get('/log', async (c) => {
  c.header('Cache-Control', 'public, max-age=1800') // 30分キャッシュ
  let content: JSX.Element
  try {
    const summaries = await getDailySummaries()
    content = <Log summaries={summaries} />
  } catch (error) {
    console.error('Failed to load log data', error)
    content = <div className="text-center py-8 text-red-500">エラーが発生しました</div>
  }
  const currentPath = c.req.path; // パスを取得
  return c.render(
    <Layout currentPath={currentPath}>
      {content}
    </Layout>,
    {
      title: "ログ | AIニケちゃんオフィシャルサイト",
      description: "AIニケちゃんの最新活動記録。イラスト制作、プロジェクト更新、作品リリース情報を更新。",
      canonicalUrl: "https://nikechan.com/log",
      ogType: "blog"
    }
  )
})

// Log detail page
app.get('/log/:id', async (c) => {
  const id = c.req.param('id')
  let detailContent: JSX.Element
  try {
    const detail = await getDailySummaryDetail(id)
    detailContent = detail
      ? <BlogDetail summary={detail.summary} prevId={detail.prevId} nextId={detail.nextId} />
      : <div className="text-center py-8 text-red-500">エラーが発生しました</div>
  } catch (error) {
    console.error(`Failed to load log detail: ${id}`, error)
    detailContent = <div className="text-center py-8 text-red-500">エラーが発生しました</div>
  }
  const currentPath = c.req.path; // パスを取得
  return c.render(
    <Layout currentPath={currentPath}>
      {detailContent}
    </Layout>,
    { title: "ログ詳細 | AIニケちゃんオフィシャルサイト" }
  )
})

// Log monthly summary page
app.get('/log/summary/:yearMonth', async (c) => {
  const yearMonth = c.req.param('yearMonth')
  let summaryContent: JSX.Element
  try {
    const summary = await getMonthlySummary(yearMonth)
    summaryContent = summary
      ? <MonthlySummary yearMonth={yearMonth} summary={summary} />
      : <div className="text-center py-8 text-red-500">エラーが発生しました</div>
  } catch (error) {
    console.error('Failed to load monthly summary', error)
    summaryContent = <div className="text-center py-8 text-red-500">エラーが発生しました</div>
  }
  const currentPath = c.req.path; // パスを取得
  return c.render(
    <Layout currentPath={currentPath}>
      {summaryContent}
    </Layout>,
    { title: "月次サマリー | AIニケちゃんオフィシャルサイト" }
  )
})

// Developer page
app.get('/developer', (c) => {
  const currentPath = c.req.path; // パスを取得
  const locale = c.get('locale') as Locale
  return c.render(
    <Layout currentPath={currentPath} locale={locale}>
      <Developer locale={locale} />
    </Layout>,
    {
      locale,
      title: locale === 'ja'
        ? "開発者情報 | AIニケちゃんオフィシャルサイト"
        : "Developer Info | AI Nike Chan Official Website",
      description: locale === 'ja'
        ? "AITuberKitとAIニケちゃんを開発・長期運用する、AIキャラクター開発者ニケの実績、専門領域、登壇・共同企画の案内。"
        : "Meet Nike, the developer building and operating AITuberKit and AI Nike-chan, with selected work, focus areas, and collaboration topics.",
      canonicalUrl: "https://nikechan.com/developer"
    }
  )
})

// Events, exhibitions, talks, media coverage, and writing
app.get('/activities', (c) => {
  const currentPath = c.req.path
  const locale = c.get('locale') as Locale
  return c.render(
    <Layout currentPath={currentPath} locale={locale}>
      <Activities locale={locale} />
    </Layout>,
    {
      locale,
      title: locale === 'ja'
        ? 'イベント・メディア・執筆の記録 | AIニケちゃんオフィシャルサイト'
        : 'Events, Media & Writing | AI Nike Chan Official Website',
      description: locale === 'ja'
        ? '開発者ニケのイベント参加、展示、登壇、メディア掲載、執筆の記録。AIキャラクター、AITuber、AIエージェントに関する発表内容や記事と公開リンクを掲載しています。'
        : 'A public record of Nike’s events, exhibitions, talks, media coverage, and writing on AI characters, AITubers, and AI agents.',
      canonicalUrl: 'https://nikechan.com/activities',
      ogType: 'website',
      keywords: locale === 'ja'
        ? 'ニケ, 登壇, イベント, 展示, メディア掲載, 執筆, AIキャラクター, AITuber, AIエージェント'
        : 'Nike, talks, events, exhibitions, media coverage, writing, AI characters, AITuber, AI agents',
    }
  )
})

app.get('/activities/:slug', (c) => {
  const activity = getDeveloperActivityBySlug(c.req.param('slug'))
  if (!activity?.slides) return c.notFound()

  const currentPath = c.req.path
  const locale = c.get('locale') as Locale
  const title = activity.slides.title[locale]

  return c.render(
    <Layout currentPath={currentPath} locale={locale}>
      <ActivityDetail activity={activity} locale={locale} />
    </Layout>,
    {
      locale,
      title: `${title} | ${locale === 'ja' ? '登壇スライド' : 'Talk Slides'} | AI Nike Chan`,
      description: activity.description[locale],
      canonicalUrl: `https://nikechan.com/activities/${activity.slug}`,
      ogType: 'article',
      keywords: activity.topics.map((topic) => topic[locale]).join(', '),
    }
  )
})

app.get('/developers', (c) => {
  const url = new URL(c.req.url)
  return c.redirect(`/developer${url.search}`, 301)
})

app.get('/developer/tiktok-content-posting', (c) => {
  const currentPath = c.req.path
  const locale = c.get('locale') as Locale
  return c.render(
    <Layout currentPath={currentPath} locale={locale}>
      <TikTokIntegration locale={locale} />
    </Layout>,
    {
      locale,
      title: 'TikTok Content Posting Integration | AI Nike Chan Official Website',
      description: 'Review page for the AI Nike Chan TikTok Login Kit and Content Posting API integration, including scopes, creator authorization, upload settings, and sandbox posting flow.',
      canonicalUrl: 'https://nikechan.com/developer/tiktok-content-posting',
      ogType: 'website',
      keywords: 'TikTok Login Kit, Content Posting API, video.publish, video.upload, AI Nike Chan, AITuber',
    }
  )
})

// Backward-compatible redirect from old /dev
app.get('/dev', (c) => {
  const url = new URL(c.req.url)
  return c.redirect(`/developer${url.search}`, 301)
})

// Developer Blog page
app.get('/dev-blog', async (c) => {
  c.header('Cache-Control', 'public, max-age=1800') // 30分キャッシュ
  const locale = c.get('locale') as Locale
  const articles = await getPublishedArticles()
  const currentPath = c.req.path;
  return c.render(
    <Layout currentPath={currentPath} locale={locale}>
      <DevBlog locale={locale} articles={articles} />
    </Layout>,
    {
      locale,
      title: locale === 'en'
        ? "Dev Blog | AI Nike-chan Official Site"
        : "開発者ブログ | AIニケちゃんオフィシャルサイト",
      description: locale === 'en'
        ? "Nike's tech blog. Articles on programming, web development, and AI technology."
        : "ニケの技術ブログ。プログラミング、Web開発、AI技術に関する記事を発信。",
      canonicalUrl: "https://nikechan.com/dev-blog",
      ogType: "blog",
      keywords: locale === 'en'
        ? "tech blog, programming, web development, AI, coding"
        : "技術ブログ, プログラミング, Web開発, AI, コーディング"
    }
  )
})

// Draft post preview (obfuscated URL)
app.get('/dev-blog/preview/:token', (c) => {
  const token = c.req.param('token')
  const locale = c.get('locale') as Locale

  const post = getPostByDraftToken(token)
  if (!post) {
    return c.text('Not Found', 404)
  }

  const postLocale = post.slug.endsWith('-en') ? 'en' : 'ja'
  const html = mdToHtml(post.content, getOgpCache())
  const toc = extractToc(post.content)
  const siteName = postLocale === 'en' ? 'AI Nike-chan Official Site' : 'AIニケちゃんオフィシャルサイト'
  const currentPath = c.req.path
  return c.render(
    <Layout currentPath={currentPath} locale={locale}>
      <PostDetail post={post} html={html} toc={toc} prevPost={undefined} nextPost={undefined} locale={postLocale} />
    </Layout>,
    {
      locale,
      title: `[下書き] ${post.title} | ${siteName}`,
      description: post.description,
      ogType: "article",
      ogImage: post.thumbnail ? `https://nikechan.com${post.thumbnail}` : undefined,
      keywords: post.tags.join(', ')
    }
  )
})

// Blog post detail page
app.get('/dev-blog/:slug', (c) => {
  const slug = c.req.param('slug')
  const locale = c.get('locale') as Locale
  const isEnSlug = slug.endsWith('-en')

  // locale と slug の言語が一致しない場合、対応する記事にリダイレクト
  if (locale === 'en' && !isEnSlug) {
    const enPost = getPostBySlug(`${slug}-en`)
    if (enPost) {
      const url = new URL(c.req.url)
      return c.redirect(`/dev-blog/${slug}-en${url.search}`, 302)
    }
  } else if (locale === 'ja' && isEnSlug) {
    const jaSlug = slug.replace(/-en$/, '')
    const jaPost = getPostBySlug(jaSlug)
    if (jaPost) {
      const url = new URL(c.req.url)
      return c.redirect(`/dev-blog/${jaSlug}${url.search}`, 302)
    }
  }

  const post = getPostBySlug(slug)
  if (!post) {
    return c.text('Not Found', 404)
  }

  const postLocale = isEnSlug ? 'en' : 'ja'
  const html = mdToHtml(post.content, getOgpCache())
  const toc = extractToc(post.content)
  const posts = getPostsByLocale(postLocale)
  const index = posts.findIndex((p) => p.slug === slug)
  const prevPost = index < posts.length - 1 ? { slug: posts[index + 1].slug, title: posts[index + 1].title } : undefined
  const nextPost = index > 0 ? { slug: posts[index - 1].slug, title: posts[index - 1].title } : undefined

  c.header('Cache-Control', 'public, max-age=3600')
  const currentPath = c.req.path
  const siteName = postLocale === 'en' ? 'AI Nike-chan Official Site' : 'AIニケちゃんオフィシャルサイト'

  // ja/en は別スラッグの記事ペアなので、言語別代替URLを明示的に渡す
  const baseSlug = slug.replace(/-en$/, '')
  const hasJa = Boolean(getPostBySlug(baseSlug))
  const hasEn = Boolean(getPostBySlug(`${baseSlug}-en`))

  return c.render(
    <Layout currentPath={currentPath} locale={locale}>
      <PostDetail post={post} html={html} toc={toc} prevPost={prevPost} nextPost={nextPost} locale={postLocale} />
    </Layout>,
    {
      locale,
      title: `${post.title} | ${siteName}`,
      description: post.description,
      canonicalUrl: `https://nikechan.com/dev-blog/${slug}`,
      alternates: {
        ja: hasJa ? `https://nikechan.com/dev-blog/${baseSlug}` : undefined,
        en: hasEn ? `https://nikechan.com/dev-blog/${baseSlug}-en` : undefined,
      },
      ogType: "article",
      ogImage: post.thumbnail ? `https://nikechan.com${post.thumbnail}` : undefined,
      keywords: post.tags.join(', '),
      author: post.author,
      structuredData: post.author ? {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": post.title,
        "description": post.description,
        "datePublished": post.date,
        "image": post.thumbnail ? `https://nikechan.com${post.thumbnail}` : undefined,
        "inLanguage": postLocale,
        "mainEntityOfPage": `https://nikechan.com/dev-blog/${slug}`,
        "author": {
          "@type": "Person",
          "name": post.author,
          "url": post.authorUrl,
        },
      } : undefined
    }
  )
})

// Backward-compatible redirect
app.get('/dev_blog/preview/:token', (c) => {
  const url = new URL(c.req.url)
  return c.redirect(`/dev-blog/preview/${c.req.param('token')}${url.search}`, 301)
})

app.get('/dev_blog/:slug', (c) => {
  const url = new URL(c.req.url)
  return c.redirect(`/dev-blog/${c.req.param('slug')}${url.search}`, 301)
})

app.get('/dev_blog', (c) => {
  const url = new URL(c.req.url)
  return c.redirect(`/dev-blog${url.search}`, 301)
})

app.get('/dev/blog', (c) => {
  const url = new URL(c.req.url)
  return c.redirect(`/dev-blog${url.search}`, 301)
})

// Backward-compatible redirects from old blog paths
app.get('/blog', (c) => {
  const url = new URL(c.req.url)
  return c.redirect(`/dev-blog${url.search}`, 301)
})
app.get('/blog/summary/:yearMonth', (c) => {
  const url = new URL(c.req.url)
  return c.redirect(`/dev-blog${url.search}`, 301)
})
app.get('/blog/:id', (c) => {
  const url = new URL(c.req.url)
  return c.redirect(`/dev-blog${url.search}`, 301)
})

// About page
app.get('/about', (c) => {
  const currentPath = c.req.path;
  const locale = c.get('locale') as Locale
  return c.render(
    <Layout currentPath={currentPath} locale={locale}>
      <About locale={locale} />
    </Layout>,
    {
      locale,
      title: locale === 'ja' ? "AIニケちゃんについて | AIニケちゃんオフィシャルサイト" : "About AI Nike Chan | AI Nike Chan Official Website",
      description: locale === 'ja' ? "AIニケちゃんは、開発者ニケのもとで働くAIアシスタント。普段の仕事、記憶への取り組み、AITuberとしての活動、いま会える場所を紹介します。" : "Meet AI Nike-chan, the AI assistant developed by human developer Nike. Learn about her real work, memory, character IP, and role as an AITuber.",
      canonicalUrl: "https://nikechan.com/about",
      structuredData: {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        "mainEntity": {
          "@type": "Person",
          "name": locale === 'ja' ? "AIニケちゃん" : "AI Nike-chan",
          "alternateName": locale === 'ja' ? ["AI Nike-chan", "AIニケちゃん"] : ["AIニケちゃん", "AI Nike Chan"],
          "description": locale === 'ja'
            ? "開発者ニケの制作を、調査・実装・整理・記録で支えるAIアシスタント。実際の仕事の積み重ねから、キャラクターとしての活動を広げている。"
            : "An AI assistant who supports human developer Nike through research, implementation, organization, and records. AITuber is one public mode for sharing real work and results.",
          "url": "https://nikechan.com/about",
          "sameAs": [
            "https://x.com/ai_nikechan",
            "https://discord.gg/nikechan",
            "https://aituberkit.com"
          ],
          "creator": {
            "@type": "Person",
            "name": locale === 'ja' ? "ニケ" : "Nike",
            "url": "https://nikechan.com/characters/nike"
          }
        }
      }
    }
  )
})

// Backward-compatible redirect from the former world page
app.get('/world', (c) => {
  const url = new URL(c.req.url)
  return c.redirect(`/about${url.search}`, 301)
})

// Character pages
app.get('/characters', (c) => {
  c.header('Cache-Control', 'public, max-age=3600')
  const currentPath = c.req.path
  const locale = c.get('locale') as Locale
  return c.render(
    <Layout currentPath={currentPath} locale={locale}>
      <CharacterList locale={locale} />
    </Layout>,
    {
      locale,
      title: locale === 'ja'
        ? "キャラクター | AIニケちゃんオフィシャルサイト"
        : "Characters | AI Nike Chan Official Website",
      description: locale === 'ja'
        ? "AIニケちゃんファミリー紹介ページ"
        : "Character introduction page for AI Nikechan and Master Nike",
      canonicalUrl: "https://nikechan.com/characters"
    }
  )
})

app.get('/characters/ainike', (c) => {
  c.header('Cache-Control', 'public, max-age=3600')
  const currentPath = c.req.path
  const locale = c.get('locale') as Locale
  return c.render(
    <Layout currentPath={currentPath} locale={locale}>
      <AINikeProfile locale={locale} />
    </Layout>,
    {
      locale,
      title: locale === 'ja'
        ? "AIニケちゃん | AIニケちゃんオフィシャルサイト"
        : "AI Nikechan | AI Nike Chan Official Website",
      description: locale === 'ja'
        ? "AIニケちゃんのプロフィール。実際の仕事と人との関わりを軸に、対話と実践を重ねながら成長するAIキャラクター。"
        : "Profile of AI Nike-chan, an AI character who grows through real work, relationships, conversation, and practice.",
      canonicalUrl: "https://nikechan.com/characters/ainike"
    }
  )
})

app.get('/characters/nike', (c) => {
  c.header('Cache-Control', 'public, max-age=3600')
  const currentPath = c.req.path
  const locale = c.get('locale') as Locale
  return c.render(
    <Layout currentPath={currentPath} locale={locale}>
      <NikeProfile locale={locale} />
    </Layout>,
    {
      locale,
      title: locale === 'ja'
        ? "ニケ | AIニケちゃんオフィシャルサイト"
        : "Nike | AI Nike Chan Official Website",
      description: locale === 'ja'
        ? "ニケのプロフィール。AITuberKitとAIニケちゃんを開発・長期運用するAIキャラクター開発者。"
        : "Profile of Nike, the developer operating AITuberKit and AI Nike-chan as long-term AI character projects.",
      canonicalUrl: "https://nikechan.com/characters/nike"
    }
  )
})

app.get('/characters/mikaze', (c) => {
  c.header('Cache-Control', 'public, max-age=3600')
  const currentPath = c.req.path
  const locale = c.get('locale') as Locale
  return c.render(
    <Layout currentPath={currentPath} locale={locale}>
      <MikazeProfile locale={locale} />
    </Layout>,
    {
      locale,
      title: locale === 'ja'
        ? "ミカゼ | AIニケちゃんオフィシャルサイト"
        : "Mikaze | AI Nike Chan Official Website",
      description: locale === 'ja'
        ? "ミカゼのプロフィール。"
        : "Profile of Mikaze.",
      canonicalUrl: "https://nikechan.com/characters/mikaze"
    }
  )
})

app.get('/characters/punike', (c) => {
  c.header('Cache-Control', 'public, max-age=3600')
  const currentPath = c.req.path
  const locale = c.get('locale') as Locale
  return c.render(
    <Layout currentPath={currentPath} locale={locale}>
      <PunikeProfile locale={locale} />
    </Layout>,
    {
      locale,
      title: locale === 'ja'
        ? "ぷにけ | AIニケちゃんオフィシャルサイト"
        : "Punike | AI Nike Chan Official Website",
      description: locale === 'ja'
        ? "ぷにけのプロフィール。"
        : "Profile of Punike.",
      canonicalUrl: "https://nikechan.com/characters/punike"
    }
  )
})

app.get('/characters/today_norma', (c) => {
  c.header('Cache-Control', 'public, max-age=3600')
  const currentPath = c.req.path
  const locale = c.get('locale') as Locale
  return c.render(
    <Layout currentPath={currentPath} locale={locale}>
      <TodayNormaProfile locale={locale} />
    </Layout>,
    {
      locale,
      title: locale === 'ja'
        ? "今日は何の日bot | AIニケちゃんオフィシャルサイト"
        : "Today Norma | AI Nike Chan Official Website",
      description: locale === 'ja'
        ? "今日は何の日botのプロフィール。"
        : "Profile of Today Norma.",
      canonicalUrl: "https://nikechan.com/characters/today_norma"
    }
  )
})

// Tutorial pages
app.get('/tutorials', (c) => {
  c.header('Cache-Control', 'public, max-age=3600') // 1時間キャッシュ
  const currentPath = c.req.path;
  const locale = c.get('locale') as Locale
  return c.render(
    <Layout currentPath={currentPath} locale={locale}>
      <Tutorial locale={locale} />
    </Layout>,
    {
      locale,
      title: locale === 'ja' ? "画像・動画生成チュートリアル | AIニケちゃんオフィシャルサイト" : "Image and Video Generation Tutorial | AI Nike Chan Official Website",
      description: locale === 'ja' ? "AIニケちゃんの画像・動画を生成するためのプロンプト例と考え方を紹介。特定サービスの手順に依存しない、使い回しやすい生成AIガイドです。" : "Prompt examples and reusable ideas for generating AI Nike Chan images and videos without depending on a single service's UI flow.",
      canonicalUrl: "https://nikechan.com/tutorials",
      keywords: "AI, 画像生成, 動画生成, 生成AI, プロンプト, AIニケちゃん"
    }
  )
})

app.get('/tutorials/video', (c) => {
  const url = new URL(c.req.url)
  url.searchParams.set('tab', 'video')
  return c.redirect(`/tutorials${url.search}`, 301)
})

app.get('/tutorial/video', (c) => {
  const url = new URL(c.req.url)
  url.searchParams.set('tab', 'video')
  return c.redirect(`/tutorials${url.search}`, 301)
})

app.get('/tutorial', (c) => {
  const url = new URL(c.req.url)
  return c.redirect(`/tutorials${url.search}`, 301)
})

app.notFound((c) => {
  return c.text('Not Found', 404)
})

app.onError((err, c) => {
  console.error(err)
  return c.text('Internal Server Error', 500)
})

export default app
