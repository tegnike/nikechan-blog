import { getT, type Locale } from '../i18n/config'
import { characterFanArt, featuredCharacters } from '../utils/characterFanArt'
import { fanArts } from '../utils/fanArtsData'
import { shuffle } from '../utils/galleryData'
import { withLang } from '../utils/langPath'
import { FanArtCard } from './FanArtCard'
import { GalleryToggle } from './GalleryToggle'

type Props = {
  locale?: Locale
  character?: string
}

const PAGE_SIZE = 24

export function FanGallery({ locale = 'ja', character }: Props) {
  const t = getT(locale)
  const selected = featuredCharacters.find(id => id === character)
  const items = selected ? characterFanArt(selected) : shuffle(fanArts)
  const cards = items.map(art => <FanArtCard key={art.src} art={art} locale={locale} />)
  const hasMore = cards.length > PAGE_SIZE

  return (
    <div className="character-page gallery-redesign min-h-screen">
      <section className="site-page-hero" aria-labelledby="gallery-title">
        <div className="character-detail-hero__grid" aria-hidden="true" />
        <div className="site-page-hero__inner">
          <h1 id="gallery-title">GALLERY</h1>
          <p>{locale === 'ja' ? 'AIニケちゃんと仲間たちのファンアート' : 'Fan art of AI Nike-chan and friends'}</p>
        </div>
      </section>

      {/* Main Content */}
      <div className="relative">
        <div className="character-showcase-bg absolute inset-0" />
        <div className="designed-page-main relative z-10 max-w-7xl mx-auto px-4 py-8">
          {/* Toggle */}
          <GalleryToggle active="fan" locale={locale} />

          {/* Notice */}
          <div className="mx-auto mt-6 w-full max-w-4xl">
            <div className="glass-panel px-6 py-4">
              <p className="text-sm leading-relaxed text-gray-700">
                {t('gallery:fan.notice')}
              </p>
            </div>
          </div>

          {featuredCharacters.length > 0 && (
            <nav className="nk-fan-filter" aria-label={t('home:characters.tabsLabel')}>
              <a href={withLang('/gallery', locale)} aria-current={!selected ? 'page' : undefined}>
                {locale === 'ja' ? 'すべて' : 'All'}
              </a>
              {featuredCharacters.map(id => (
                <a
                  key={id}
                  href={withLang(`/gallery?character=${id}`, locale)}
                  aria-current={id === selected ? 'page' : undefined}
                >
                  {t(`home:characters.items.${id}.name`)}
                </a>
              ))}
            </nav>
          )}

          <div className="mt-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4" data-fan-gallery-list>
              {cards.slice(0, PAGE_SIZE)}
            </div>
            {hasMore && (
              <>
                <div data-fan-gallery-sentinel className="mt-8 py-4 text-center text-sm text-gray-500" aria-hidden="true">
                  {t('gallery:fan.loading')}
                </div>
                <template data-fan-gallery-remaining data-fan-gallery-page-size={PAGE_SIZE}>
                  {cards.slice(PAGE_SIZE)}
                </template>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Decorative Footer Gradient */}
      <div className="character-footer h-16 relative overflow-hidden">
        <div className="character-footer-gradient absolute inset-0" />
      </div>
    </div>
  )
}
