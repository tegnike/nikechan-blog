import { getT, type Locale } from '../i18n/config'
import type { FanArtItem } from '../utils/characterFanArt'
import { GalleryItem } from './GalleryItem'

type Props = {
  art: FanArtItem
  locale: Locale
  inRow?: boolean
  duplicate?: boolean
}

export function FanArtCard({ art, locale, inRow, duplicate }: Props) {
  const author = art.author.startsWith('xxx_') ? undefined : `@${art.author}`
  const url = author ? `https://x.com/${encodeURIComponent(art.author)}` : undefined
  const t = getT(locale)
  const alt = art.alt?.[locale] ?? (author ? t('gallery:fan.altText', { author }) : t('gallery:fan.anonymous'))

  return (
    <figure className="nk-fan-card">
      <GalleryItem
        src={art.src}
        alt={alt}
        caption={author ?? ''}
        url={url}
        className={`nk-fan-card__image nk-hover-lift${art.alt ? ' nk-fan-card__image--full' : ''}`}
        imageSizes={inRow ? 'clamp(158px, 46vw, 236px)' : '(max-width: 768px) 50vw, 25vw'}
        duplicate={duplicate}
      />
      {author && (
        <figcaption>
          <a href={url} target="_blank" rel="noopener noreferrer" tabIndex={duplicate ? -1 : undefined}>
            {author}
          </a>
        </figcaption>
      )}
    </figure>
  )
}
