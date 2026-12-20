import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { fanArts } from '../src/utils/fanArtsData'
import { galleryItemsData } from '../src/utils/galleryData'
import { GALLERY_IMAGE_ORIGIN } from '../src/utils/galleryImages'
import { getOptimizedImageSources } from '../src/utils/imageOptimization'

type Entry = { key: string; bytes: number; sha256: string; staged?: boolean }
const entries: Entry[] = JSON.parse(await readFile(new URL('../content/gallery-image-manifest.json', import.meta.url), 'utf8'))
const knownKeys = new Set(entries.map(entry => entry.key))
if (knownKeys.size !== entries.length) throw new Error('Duplicate gallery image key')
if (new Set(fanArts.map(item => item.src)).size !== fanArts.length) throw new Error('Duplicate fan art')
for (const item of [...fanArts, ...galleryItemsData]) {
  const optimized = getOptimizedImageSources(item.src)
  if (!optimized) throw new Error(`Missing optimized sources: ${item.src}`)
  for (const url of [item.src, ...optimized.srcSet.split(', ').map(candidate => candidate.split(' ')[0])]) {
    const parsed = new URL(url)
    if (parsed.origin !== GALLERY_IMAGE_ORIGIN || !knownKeys.has(decodeURIComponent(parsed.pathname.slice(1)))) {
      throw new Error(`Unregistered gallery image: ${url}`)
    }
  }
}

async function loadImage(entry: Entry) {
  if (entry.staged) return readFile(new URL('../public/' + entry.key, import.meta.url))
  const response = await fetch(`${GALLERY_IMAGE_ORIGIN}/${encodeURI(entry.key)}`, { signal: AbortSignal.timeout(30000) })
  if (!response.ok || !response.headers.get('content-type')?.startsWith('image/')) {
    throw new Error(`Invalid image response (${response.status}): ${entry.key}`)
  }
  return Buffer.from(await response.arrayBuffer())
}

let next = 0
let verified = 0
await Promise.all(Array.from({ length: 6 }, async () => {
  while (next < entries.length) {
    const entry = entries[next++]
    const bytes = await loadImage(entry)
    if (bytes.length !== entry.bytes || createHash('sha256').update(bytes).digest('hex') !== entry.sha256) {
      throw new Error(`Image differs from manifest: ${entry.key}`)
    }
    verified++
  }
}))
const staged = entries.filter(entry => entry.staged).length
console.log(`Verified ${verified - staged} R2 images and ${staged} local previews: size, SHA-256, and gallery references.`)
