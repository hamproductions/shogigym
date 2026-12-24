import * as THREE from 'three'
import type { Extra, ExtrasOrder } from './extras.worker'
import { SUN } from './looks'
import { TWIGS, VIEW } from './vista'

export function extras() {
  const view = new THREE.DataTexture(new Uint8Array([250, 200, 130, 255]), 1, 1)
  const twigs = new THREE.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1)
  view.colorSpace = THREE.SRGBColorSpace
  const worker = new Worker(new URL('./extras.worker.ts', import.meta.url), { type: 'module' })
  let disposed = false
  let open = false
  let waiting: Uint8Array | null = null
  let finish = () => {}
  const complete = new Promise<void>((resolve) => (finish = resolve))
  const show = () => {
    if (open && waiting && !disposed) fill(view, waiting, VIEW.width, VIEW.height, false)
  }
  const fill = (texture: THREE.DataTexture, data: Uint8Array, width: number, height: number, mipmaps: boolean) => {
    texture.dispose()
    texture.image = { data, width, height }
    texture.magFilter = THREE.LinearFilter
    texture.minFilter = mipmaps ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter
    texture.generateMipmaps = mipmaps
    texture.anisotropy = mipmaps ? 8 : 1
    texture.needsUpdate = true
  }
  worker.onmessage = ({ data }: MessageEvent<Extra>) => {
    if (disposed) return
    if ('twigs' in data) return fill(twigs, data.twigs, TWIGS, TWIGS, true)
    worker.terminate()
    waiting = data.view
    show()
    finish()
  }
  worker.onerror = (event) => {
    worker.terminate()
    console.warn('view not drawn', event.message)
    finish()
  }
  const order: ExtrasOrder = { sun: [SUN.turn, SUN.disc] }
  worker.postMessage(order)
  return {
    complete,
    view,
    twigs,
    reveal: () => {
      open = true
      show()
    },
    dispose: () => {
      disposed = true
      finish()
      worker.terminate()
      view.dispose()
      twigs.dispose()
    },
  }
}
