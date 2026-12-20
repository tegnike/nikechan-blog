import { type CSSProperties, type FC, type ReactNode } from 'react'
import { Locale } from '../i18n/config'
import { getCharacterImage } from '../lib/characterImages'
import { featuredCharacters } from '../utils/characterFanArt'
import { CharacterFanArt } from './CharacterFanArt'
import { ArrowLeft, Download, ExternalLink } from 'lucide-react'
import { Blob, BlobDefs } from './lp/Blob'

// 等身の低いキャラクターは立ち絵を小さく見せる（トップのキャラクター欄と同じ比率）
const heroScale: Record<string, number> = { punike: 0.62, today_norma: 0.74 }

interface ProfileItem {
  label: string
  value: string | ReactNode
}

interface HistoryItem {
  date: string
  label: string
  description: string | ReactNode
}

interface ProductItem {
  thumbnail?: { src: string; fit?: 'cover' | 'contain'; position?: string }
  name: string
  year: string
  description: string
  links?: Array<{ label: string; url: string }>
}

interface SupportLink {
  label: string
  url: string
  icon?: ReactNode
}

interface CharacterDetailProps {
  locale: Locale
  nameEn: string
  nameJa: string
  role: string
  heroSummary?: string
  heroSummaryEn?: string
  catchphrase: ReactNode
  catchphraseEn?: ReactNode
  catchphraseLines?: string[]
  catchphraseLinesEn?: string[]
  image: string
  icon: string
  accentColor: string
  profileItems: ProfileItem[]
  description: string[]
  youtubeVideoId?: string
  links?: Array<{
    label: string
    url: string
    icon?: ReactNode
  }>
  // Additional sections
  historyItems?: HistoryItem[]
  historyTitle?: string
  historyFooter?: ReactNode
  products?: ProductItem[]
  productsTitle?: string
  workSectionTitle?: string
  workNavLabel?: string
  workLayout?: 'split' | 'stacked'
  productsFirst?: boolean
  supportLinks?: SupportLink[]
  supportTitle?: string
  supportDescription?: string
  overviewSections?: ReactNode
  overviewNavLabel?: string
  customSections?: ReactNode
  currentCharacterId: string
  headerTitle?: string
  // Trihedral figure (三面図) for fan art reference
  trihedralFigure?: string
}

interface CharacterSectionHeadingProps {
  title: ReactNode
  headingId?: string
}

interface CharacterDisclosureProps {
  title: ReactNode
  description?: ReactNode
  children: ReactNode
  id?: string
}

export const CharacterSectionHeading: FC<CharacterSectionHeadingProps> = ({ title, headingId }) => (
  <div className="character-section-heading character-section-heading--additional">
    <h2 id={headingId}>{title}</h2>
  </div>
)

export const CharacterDisclosure: FC<CharacterDisclosureProps> = ({
  title,
  description,
  children,
  id,
}) => (
  <section className="character-chapter" id={id}>
    <div className="character-section-heading character-section-heading--additional">
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
    <div className="character-chapter__body">{children}</div>
  </section>
)

export const CharacterDetail: FC<CharacterDetailProps> = ({
  locale,
  nameEn,
  nameJa,
  role,
  heroSummary,
  heroSummaryEn,
  catchphrase,
  catchphraseEn,
  catchphraseLines,
  catchphraseLinesEn,
  image,
  accentColor,
  profileItems,
  description,
  youtubeVideoId,
  links,
  historyItems,
  historyTitle,
  historyFooter,
  products,
  productsTitle,
  workSectionTitle,
  workNavLabel,
  workLayout = 'split',
  productsFirst = false,
  supportLinks,
  supportTitle,
  supportDescription,
  overviewSections,
  overviewNavLabel,
  customSections,
  currentCharacterId,
  trihedralFigure,
}) => {
  const heroImage = getCharacterImage(image)
  const fanArtCharacter = featuredCharacters.find(id => id === currentCharacterId)
  const langQuery = locale !== 'ja' ? `?lang=${locale}` : ''
  const displayCatchphrase = locale === 'ja' ? catchphrase : (catchphraseEn || catchphrase)
  const displayCatchphraseLines = locale === 'ja' ? catchphraseLines : (catchphraseLinesEn || catchphraseLines)
  const displayHeroSummary = locale === 'ja' ? heroSummary : (heroSummaryEn || heroSummary)
  // 全キャラクターリスト（固定順序: AIニケ, ニケ, ミカゼ, ぷにけ, 今日は何の日bot）
  const allCharacters = [
    {
      id: 'ainike',
      nameJa: 'AIニケちゃん',
      icon: '/images/characters/icons/ainikechan.png',
      color: '#5A4C97',
    },
    {
      id: 'nike',
      nameJa: 'ニケ',
      icon: '/images/characters/icons/nikechan.png',
      color: '#F9B1BC',
    },
    {
      id: 'mikaze',
      nameJa: 'ミカゼ',
      icon: '/images/characters/icons/mikaze.png',
      color: '#61A0DF',
    },
    {
      id: 'punike',
      nameJa: 'ぷにけ',
      icon: '/images/characters/icons/punike.png',
      color: '#F48E84',
    },
    {
      id: 'today_norma',
      nameJa: '今日は何の日bot',
      icon: '/images/characters/icons/today_norma.png',
      color: '#199286',
    },
  ]

  const characters = allCharacters.map((char) => ({
    ...char,
    current: char.id === currentCharacterId,
  }))

  return (
    <div
      className={`character-page character-detail-page character-detail-page--${currentCharacterId}`}
      style={{ '--char-color': accentColor } as CSSProperties}
    >
      <BlobDefs />
      <section className="nk-dhero" aria-labelledby="character-detail-title">
        <Blob className="nk-dhero__disc" shape={2} />
        <div className="nk-dhero__latin" aria-hidden="true">{nameEn}</div>
        <div className="site-shell nk-dhero__inner">
          <div className="nk-dhero__copy">
            {displayHeroSummary && <p className="nk-dhero__role">{displayHeroSummary}</p>}
            <h1 id="character-detail-title" className="nk-dhero__name">{nameJa}</h1>
            <p className="nk-dhero__line">
              {displayCatchphraseLines
                ? displayCatchphraseLines.map((line) => <span key={line}>{line}</span>)
                : displayCatchphrase}
            </p>
            {links && links.length > 0 && (
              <div className="nk-dhero__links" aria-label={locale === 'ja' ? '関連リンク' : 'Related links'}>
                {links.map((link) => (
                  <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
                    {link.icon}
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
          <div className="nk-dhero__art">
            <img
              src={heroImage?.src || image}
              srcSet={heroImage?.srcSet}
              sizes="(max-width: 860px) 80vw, 560px"
              alt={nameJa}
              width={heroImage?.width || 1792}
              height={heroImage?.height || 2400}
              decoding="async"
              fetchPriority="high"
              style={{ '--s': heroScale[currentCharacterId] ?? 1 } as CSSProperties}
            />
          </div>
        </div>
      </section>
      <main className="character-detail-main">
        <nav className="nk-subnav" aria-label={locale === 'ja' ? 'ページ内メニュー' : 'On this page'}>
          <a
            href={`/characters${langQuery}`}
            className="nk-subnav__back"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{locale === 'ja' ? '一覧に戻る' : 'Back to List'}</span>
          </a>
          <div className="nk-subnav__links">
            <a href="#profile">{locale === 'ja' ? 'プロフィール' : 'Profile'}</a>
            {overviewSections && (
              <a href="#overview">{overviewNavLabel || (locale === 'ja' ? '概要' : 'Overview')}</a>
            )}
            {trihedralFigure && <a href="#reference">{locale === 'ja' ? '三面図' : 'Reference'}</a>}
            {fanArtCharacter && <a href="#fan-art">{locale === 'ja' ? 'ファンアート' : 'Fan art'}</a>}
            {(historyItems || products || customSections) && (
              <a href="#explore">{workNavLabel || (locale === 'ja' ? '活動・作品' : 'Work & Activity')}</a>
            )}
            {customSections && <a href="#connect">{locale === 'ja' ? '連絡・支援' : 'Connect'}</a>}
            <a href="#characters">{locale === 'ja' ? 'キャラクター' : 'Characters'}</a>
          </div>
        </nav>

        <section className="character-profile-layout" id="profile" aria-label={locale === 'ja' ? 'プロフィール' : 'Profile'}>
          <div className="character-profile-card">
            <div className="character-section-heading">
              <h2>{nameJa}</h2>
            </div>
            <dl className="character-profile-data">
              {profileItems.map((item, index) => (
                <div key={index}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="character-description-card">
            <div className="character-section-heading">
              <h2>{role}</h2>
            </div>
            <div className="character-description-body">
              {description.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {youtubeVideoId && (
              <div className="character-video-frame">
                <iframe
                  src={`https://www.youtube.com/embed/${youtubeVideoId}`}
                  title="YouTube video"
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}
          </div>
        </section>

        {overviewSections && (
          <div className="character-overview-sections" id="overview">
            {overviewSections}
          </div>
        )}

      {/* Additional Sections */}
      {(historyItems || products || supportLinks || customSections || trihedralFigure || fanArtCharacter) && (
        <div className="character-additional-sections">
            {/* Trihedral Figure Section (三面図) */}
            {trihedralFigure && (
              <div className="glass-panel character-reference-panel" id="reference">
                <div className="character-reference-panel__copy">
                  <CharacterSectionHeading
                    title={locale === 'ja' ? '三面図（二次創作用）' : 'Reference Sheet (Fan Art)'}
                  />
                  <p>
                    {locale === 'ja'
                      ? '立ち絵や二次創作の資料として使える、正面・側面・背面の設定画です。'
                      : 'Front, side, and back views for illustration and fan-work reference.'}
                  </p>
                  <a
                    href={trihedralFigure}
                    download
                    className="character-reference-download"
                  >
                    <Download className="w-5 h-5" />
                    {locale === 'ja' ? '高解像度でダウンロード' : 'Download high resolution'}
                  </a>
                </div>
                <div className="character-reference-panel__visual">
                  <img
                    src={trihedralFigure}
                    alt={`${nameJa} ${locale === 'ja' ? '三面図' : 'Reference Sheet'}`}
                    width={2048}
                    height={1143}
                    loading="lazy"
                    decoding="async"
                    className="max-w-full h-auto"
                  />
                </div>
              </div>
            )}

            {fanArtCharacter && <CharacterFanArt character={fanArtCharacter} locale={locale} />}

            {(historyItems || products) && (
              <section className="character-work-section" id="explore">
                <CharacterSectionHeading
                  title={workSectionTitle || (locale === 'ja' ? '活動と制作' : 'Work and activity')}
                />
                <div className={`character-work-grid ${historyItems && products ? `character-work-grid--${workLayout}` : ''} ${productsFirst ? 'character-work-grid--products-first' : ''}`}>
                  {historyItems && historyItems.length > 0 && (
                    <section className="character-work-column character-work-column--history" id="timeline">
                      <header className="character-work-column__heading">
                        <h3>{historyTitle || 'HISTORY'}</h3>
                      </header>
                      <div className="character-history-list">
                        {historyItems.map((item, index) => (
                          <div
                            key={index}
                            className={`character-history-item${item.date ? '' : ' character-history-item--no-date'}`}
                          >
                            {item.date && <div className="character-history-date">{item.date}</div>}
                            <div className="character-history-label">{item.label}</div>
                            <div className="character-history-description">{item.description}</div>
                          </div>
                        ))}
                      </div>
                      {historyFooter && <div className="mt-6">{historyFooter}</div>}
                    </section>
                  )}

                  {products && products.length > 0 && (
                    <section className="character-work-column character-work-column--products" id="works">
                      <header className="character-work-column__heading">
                        <h3>{productsTitle || 'PRODUCTS'}</h3>
                      </header>
                      <div className="character-product-grid">
                        {products.map((product, index) => (
                          <article key={index} className="character-product-card">
                            {product.thumbnail && (
                              <div className={`character-product-card__thumbnail character-product-card__thumbnail--${product.thumbnail.fit || 'cover'}`}>
                                <img
                                  src={product.thumbnail.src}
                                  style={{ objectPosition: product.thumbnail.position }}
                                  alt=""
                                  width={800}
                                  height={450}
                                  loading="lazy"
                                  decoding="async"
                                />
                              </div>
                            )}
                            <div className="character-product-card__body">
                              <div className="character-product-card__heading">
                                <h3>{product.name}</h3>
                                <span>{product.year}</span>
                              </div>
                              <p>{product.description}</p>
                              {product.links && product.links.length > 0 && (
                                <div className="character-product-card__links">
                                  {product.links.map((link) => (
                                    <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
                                      <ExternalLink className="w-3 h-3" />
                                      {link.label}
                                    </a>
                                  ))}
                                </div>
                              )}
                            </div>
                          </article>
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              </section>
            )}

            {/* Custom Sections (e.g., LINE Stamp) */}
            {customSections}

            {/* Support Section */}
            {supportLinks && supportLinks.length > 0 && (
              <div className="glass-panel character-support-panel">
                <CharacterSectionHeading title={supportTitle || 'SUPPORT'} />
                {supportDescription && (
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {supportDescription}
                  </p>
                )}
                <div className="flex flex-wrap gap-4">
                  {supportLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-medium nk-hover-fill"
                      style={{ backgroundColor: accentColor }}
                    >
                      {link.icon}
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
        </div>
      )}

      {/* Character Navigation */}
        <nav id="characters" className="character-nav-section" aria-label={locale === 'ja' ? 'キャラクター一覧' : 'Characters'}>
          {characters.map((char) => (
            <a
              key={char.id}
              href={`/characters/${char.id}${langQuery}`}
              className={`character-nav-item ${char.current ? 'character-nav-item--current' : ''}`}
              style={{ '--char-color': char.color } as CSSProperties}
            >
              <img
                src={getCharacterImage(char.icon)?.src || char.icon}
                alt={char.nameJa}
                width={500}
                height={500}
                loading="lazy"
                decoding="async"
              />
              <span>{char.nameJa}</span>
            </a>
          ))}
        </nav>
      </main>
    </div>
  )
}
