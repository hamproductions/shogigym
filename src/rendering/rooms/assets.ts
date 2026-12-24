import * as THREE from 'three'
import type { RoomTextures } from './material'
import { COARSE, FINE } from './tiles'
import type { TileOrder, TileSheets } from './tiles.worker'

const ORDER: TileOrder = { fine: 1024, coarse: 512, soft: 512 }

export type TileSet = { fine: readonly string[]; coarse: readonly string[]; worker: () => Worker }

export const TILES: TileSet = {
  fine: FINE,
  coarse: COARSE,
  worker: () => new Worker(new URL('./tiles.worker.ts', import.meta.url), { type: 'module' }),
}

function stack(data: Uint8Array, size: number, layers: number) {
  const texture = new THREE.DataArrayTexture(data, size, size, layers)
  texture.format = THREE.RGBAFormat
  texture.colorSpace = THREE.SRGBColorSpace
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.magFilter = THREE.LinearFilter
  texture.minFilter = THREE.LinearMipmapLinearFilter
  texture.generateMipmaps = true
  texture.anisotropy = 16
  texture.needsUpdate = true
  return texture
}

function soft(data: Uint8Array, size: number) {
  const texture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat)
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.magFilter = THREE.LinearFilter
  texture.minFilter = THREE.LinearMipmapLinearFilter
  texture.generateMipmaps = true
  texture.needsUpdate = true
  return texture
}

function draw(set: TileSet) {
  let worker: Worker | undefined
  const sheets = new Promise<TileSheets>((resolve, reject) => {
    const drawing = (worker = set.worker())
    drawing.onmessage = (event: MessageEvent<TileSheets>) => {
      drawing.terminate()
      resolve(event.data)
    }
    drawing.onerror = (event) => {
      drawing.terminate()
      reject(new Error(event.message))
    }
    drawing.postMessage(ORDER)
  })
  return { sheets, cancel: () => worker?.terminate() }
}

export function roomTextures(set: TileSet = TILES) {
  const { sheets, cancel } = draw(set)
  return { textures: sheets.then((drawn) => upload(drawn, set)), cancel }
}

function upload(sheets: TileSheets, set: TileSet): RoomTextures & { dispose: () => void } {
  const fine = stack(sheets.fine, ORDER.fine, set.fine.length)
  const coarse = stack(sheets.coarse, ORDER.coarse, set.coarse.length)
  const layer = soft(sheets.soft, ORDER.soft)
  return { fine, coarse, soft: layer, dispose: () => [fine, coarse, layer].forEach((texture) => texture.dispose()) }
}

export function skyTexture(room: string, file = 'sky.webp', mirror = true) {
  const texture = new THREE.TextureLoader().load(`${import.meta.env.BASE_URL}rooms/${room}/${file}`)
  texture.colorSpace = THREE.SRGBColorSpace
  if (mirror) {
    texture.wrapS = THREE.RepeatWrapping
    texture.repeat.x = -1
  }
  texture.generateMipmaps = false
  texture.minFilter = THREE.LinearFilter
  return texture
}
