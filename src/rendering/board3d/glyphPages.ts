import * as THREE from 'three'
import type { PieceFinish } from '@/appearance/settings'
import { GLYPH, layerBytes, paintBytes, readGlyph } from './glyphPixels'
import { cacheResource, evictResource } from './resources'

const FIRST = 16
const MOST = 256
const BYTES = GLYPH * GLYPH * 4

export type Shelf = 'set' | 'variant'
export type GlyphLayer = { page: GlyphPage; index: number; paint: number; ink: THREE.Color; dispose: () => void }

function arrayTexture(layers: number, onUpload: () => void) {
  const texture = new THREE.DataArrayTexture(new Uint8Array(BYTES * layers), GLYPH, GLYPH, layers)
  texture.magFilter = THREE.LinearFilter
  texture.minFilter = THREE.LinearMipmapLinearFilter
  texture.generateMipmaps = true
  texture.anisotropy = 8
  texture.onUpdate = onUpload
  texture.needsUpdate = true
  return texture
}

export class GlyphPage {
  private onCard = false
  readonly uniform = { value: this.texture(FIRST) }
  private free = Array.from({ length: FIRST }, (_, i) => FIRST - 1 - i)

  get room() {
    return this.free.length + MOST - this.uniform.value.image.depth
  }

  add(bytes: Uint8Array) {
    if (!this.free.length) this.grow()
    const index = this.free.pop()!
    const texture = this.uniform.value
    texture.image.data!.set(bytes, index * BYTES)
    if (this.onCard) texture.addLayerUpdate(index)
    texture.needsUpdate = true
    return index
  }

  private texture(layers: number) {
    this.onCard = false
    return arrayTexture(layers, () => (this.onCard = true))
  }

  remove(index: number) {
    this.free.push(index)
  }

  get empty() {
    return this.free.length === this.uniform.value.image.depth
  }

  uploadWhole() {
    this.onCard = false
    this.uniform.value.clearLayerUpdates()
  }

  private grow() {
    const old = this.uniform.value
    const had = old.image.depth
    const next = this.texture(Math.min(MOST, had * 2))
    next.image.data!.set(old.image.data as Uint8Array)
    for (let i = next.image.depth - 1; i >= had; i--) this.free.push(i)
    this.uniform.value = next
    old.dispose()
  }
}

const pages: Record<Shelf, GlyphPage[]> = { set: [], variant: [] }
const layers: Record<Shelf, Map<string, GlyphLayer>> = { set: new Map(), variant: new Map() }
const seen = new WeakSet<THREE.WebGLRenderer>()

export function meetRenderer(renderer: THREE.WebGLRenderer) {
  if (seen.has(renderer)) return
  seen.add(renderer)
  for (const page of [...pages.set, ...pages.variant]) page.uploadWhole()
}

export function roomyPage(shelf: Shelf = 'set') {
  let page = pages[shelf].find(({ room }) => room > 1)
  if (!page) pages[shelf].push((page = new GlyphPage()))
  return page
}

type Order = { glyph: { key: string; canvas: () => HTMLCanvasElement }; finish: PieceFinish; relief: number; shelf: Shelf; limit: number }

export function glyphLayer({ glyph, finish, relief, shelf, limit }: Order) {
  const kept = layers[shelf]
  const id = `${glyph.key}|${finish}|${relief}`
  const known = kept.get(id)
  if (known) {
    kept.delete(id)
    kept.set(id, known)
    return known
  }
  const pixels = readGlyph(glyph.canvas())
  const page = roomyPage(shelf)
  const index = page.add(layerBytes(pixels, finish, relief))
  const paint = pixels.painted ? page.add(paintBytes(pixels)) : -1
  const [r, g, b] = pixels.ink
  const layer: GlyphLayer = {
    page,
    index,
    paint,
    ink: new THREE.Color().setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace),
    dispose: () => {
      if (kept.get(id) === layer) return
      page.remove(index)
      if (paint >= 0) page.remove(paint)
    },
  }
  kept.set(id, cacheResource(layer))
  if (kept.size > limit) {
    const [oldId, old] = kept.entries().next().value!
    kept.delete(oldId)
    evictResource(old)
  }
  return layer
}

function evictAll(kept: Map<string, GlyphLayer>) {
  const old = [...kept.values()]
  kept.clear()
  old.forEach(evictResource)
}

export function clearGlyphLayers() {
  Object.values(layers).forEach(evictAll)
}

export function releaseVariantLayers() {
  evictAll(layers.variant)
  pages.variant = pages.variant.filter((page) => {
    if (page.empty) page.uniform.value.dispose()
    return !page.empty
  })
}
