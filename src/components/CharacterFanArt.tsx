import { ArrowRight, Pause, Play } from 'lucide-react'
import type { Locale } from '../i18n/config'
import { characterFanArt, type FanArtCharacter } from '../utils/characterFanArt'
import { withLang } from '../utils/langPath'
import { FanArtCard } from './FanArtCard'

type Props = {
  character: FanArtCharacter
  locale: Locale
}

export function CharacterFanArt({ character, locale }: Props) {
  const items = characterFanArt(character)
  const ja = locale === 'ja'
  const pauseLabel = ja ? '自動スクロールを一時停止' : 'Pause scrolling'
  // 1段5枚に満たない場合は、同じ絵が左右に並ばないよう1段にまとめる。
  const middle = Math.ceil(items.length / 2)
  const rows = items.length >= 10 ? [items.slice(0, middle), items.slice(middle)] : [items]
  return (
    <section className="nk-fan-art" id="fan-art" aria-labelledby="fan-art-title">
      <div className="nk-fan-art__header">
        <div className="character-section-heading character-section-heading--additional">
          <h2 id="fan-art-title">{ja ? 'ファンアート' : 'Fan art'}</h2>
        </div>
        <button
          type="button"
          className="nk-fan-art__pause nk-hover-fill"
          aria-label={pauseLabel}
          data-resume={ja ? '自動スクロールを再開' : 'Resume scrolling'}
          data-pause={pauseLabel}
          aria-controls="fan-art-rows"
        >
          <Pause size={17} aria-hidden="true" />
          <Play size={17} aria-hidden="true" />
        </button>
        <a className="nk-btn" href={withLang(`/gallery?character=${character}`, locale)}>
          {ja ? 'ギャラリー' : 'View in gallery'} <ArrowRight aria-hidden="true" />
        </a>
      </div>
      <div className="nk-fan-art__band" id="fan-art-rows">
        {rows.map(row => (
          <div className="nk-fan-art__window" data-gallery-row key={row[0].src}>
            <div className="nk-fan-art__track">
              {[false, true].map(duplicate => (
                <div key={String(duplicate)} className="nk-fan-art__set" aria-hidden={duplicate || undefined}>
                  {row.map(art => (
                    <FanArtCard key={art.src} art={art} locale={locale} inRow duplicate={duplicate} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
