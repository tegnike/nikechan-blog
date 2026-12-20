import { GALLERY_IMAGE_ORIGIN, galleryImageUrl } from './galleryImages'

export type OptimizedImageSources = {
  src: string
  srcSet: string
}

type ImageRule = {
  sourcePrefix: string
  optimizedPrefix: string
  widths: [number, number]
}

const imageRules: ImageRule[] = [
  { sourcePrefix: '/images/illustrations/', optimizedPrefix: '/images/optimized/illustrations/', widths: [480, 960] },
  { sourcePrefix: '/images/fan_arts/', optimizedPrefix: '/images/optimized/fan_arts/', widths: [320, 640] },
  { sourcePrefix: '/images/models/', optimizedPrefix: '/images/optimized/models/', widths: [480, 960] },
  { sourcePrefix: '/images/tutorial/', optimizedPrefix: '/images/optimized/tutorial/', widths: [480, 960] },
  { sourcePrefix: '/images/guidlines/', optimizedPrefix: '/images/optimized/guidlines/', widths: [480, 960] },
  { sourcePrefix: '/images/logos/', optimizedPrefix: '/images/optimized/logos/', widths: [320, 640] },
  { sourcePrefix: '/images/thumbnails/', optimizedPrefix: '/images/optimized/thumbnails/', widths: [420, 840] },
  { sourcePrefix: '/static/images/posts/', optimizedPrefix: '/static/images/optimized/posts/', widths: [420, 840] },
  { sourcePrefix: '/static/images/news/', optimizedPrefix: '/static/images/optimized/news/', widths: [420, 840] },
]

const stripExtension = (path: string) => path.replace(/\.[^/.?#]+(?=$|[?#])/, '')

export const getOptimizedImageSources = (src: string): OptimizedImageSources | undefined => {
  const sourcePath = src.startsWith(`${GALLERY_IMAGE_ORIGIN}/`)
    ? src.slice(GALLERY_IMAGE_ORIGIN.length)
    : src
  const rule = imageRules.find(({ sourcePrefix }) => sourcePath.startsWith(sourcePrefix))
  if (!rule) return undefined

  const relativePath = sourcePath.slice(rule.sourcePrefix.length)
  // Encode spaces in file names so srcset remains a valid list of URL candidates.
  const optimizedBase = `${rule.optimizedPrefix}${stripExtension(relativePath)}`
  const [smallWidth, largeWidth] = rule.widths
  const small = encodeURI(galleryImageUrl(`${optimizedBase}-${smallWidth}.webp`))
  const large = encodeURI(galleryImageUrl(`${optimizedBase}-${largeWidth}.webp`))

  return {
    src: small,
    srcSet: `${small} ${smallWidth}w, ${large} ${largeWidth}w`,
  }
}
