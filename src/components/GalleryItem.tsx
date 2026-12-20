import { useGalleryModalContext } from '../context/GalleryModalContext'
import { getOptimizedImageSources } from '../utils/imageOptimization'

type GalleryItemProps = {
  src: string;
  alt: string;
  caption: string;
  url?: string;
  caption2?: string;
  url2?: string;
  className?: string;
  imageSizes?: string;
  duplicate?: boolean;
}

export function GalleryItem({ src, alt, caption, url, caption2, url2, className = '', imageSizes = '(max-width: 768px) 100vw, 66vw', duplicate }: GalleryItemProps) {
  const { openModal } = useGalleryModalContext()
  const optimizedImage = getOptimizedImageSources(src)

  const handleClick = () => {
    openModal({ src, caption, url, caption2, url2 })
  }

  return (
    <button
      type="button"
      tabIndex={duplicate ? -1 : undefined}
      data-gallery-copy={duplicate || undefined}
      onClick={handleClick}
      className={`relative group overflow-hidden rounded-lg cursor-pointer gallery-item ${className}`}
      data-src={src}
      data-caption={caption}
      data-url={url || ''}
      data-caption2={caption2 || ''}
      data-url2={url2 || ''}
    >
      <img
        src={optimizedImage?.src ?? src}
        srcSet={optimizedImage?.srcSet}
        sizes={optimizedImage ? imageSizes : undefined}
        alt={alt}
        className="w-full h-full object-cover"
        loading="lazy"
        decoding="async"
      />
    </button>
  )
}
