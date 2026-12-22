import { drawCell, drawSheet, type EncodeRequest, type EncodeResponse } from './spriteEncoder'

type Unsent<T> = T extends unknown ? Omit<T, 'id'> : never

const supported = () => typeof Worker !== 'undefined' && typeof OffscreenCanvas !== 'undefined' && 'convertToBlob' in OffscreenCanvas.prototype

function canvas2d(width: number, height: number) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  return { canvas, ctx: canvas.getContext('2d')! }
}

function localSheet(pixels: Uint8Array, width: number, height: number, px: number, count: number) {
  const sheet = canvas2d(width, height)
  drawSheet(sheet.ctx, pixels, width, height)
  const cell = canvas2d(px, px)
  return Array.from({ length: count }, (_, index) =>
    [true, false].map((up) => {
      drawCell(cell.ctx, sheet.canvas, index, width / px, px, up)
      return cell.canvas.toDataURL('image/png')
    }),
  ).flat()
}

export function createSpriteEncoder() {
  const worker = supported() ? new Worker(new URL('./spriteEncoder.worker.ts', import.meta.url), { type: 'module' }) : null
  const waiting = new Map<number, { resolve: (urls: string[]) => void; reject: (error: Error) => void }>()
  let next = 0
  let failure: Error | null = null
  const fail = (error: Error) => {
    failure = error
    waiting.forEach(({ reject }) => reject(error))
    waiting.clear()
  }
  worker?.addEventListener('message', ({ data }: MessageEvent<EncodeResponse>) => {
    const job = waiting.get(data.id)
    waiting.delete(data.id)
    if (data.urls) job?.resolve(data.urls)
    else job?.reject(new Error(data.error))
  })
  worker?.addEventListener('error', () => fail(new Error('sprite encoder unavailable')))
  const send = (request: Unsent<EncodeRequest>, transfer: Transferable[] = []) =>
    new Promise<string[]>((resolve, reject) => {
      if (failure) return reject(failure)
      const id = next++
      waiting.set(id, { resolve, reject })
      worker!.postMessage({ id, ...request }, transfer)
    })
  return {
    sheet: (pixels: Uint8Array<ArrayBuffer>, width: number, height: number, px: number, count: number) =>
      worker
        ? send({ kind: 'sheet', pixels: pixels.buffer, width, height, px, count }).catch(() => localSheet(pixels, width, height, px, count))
        : Promise.resolve(localSheet(pixels, width, height, px, count)),
    image: async (canvas: HTMLCanvasElement, type: string, quality?: number) => {
      if (!worker) return canvas.toDataURL(type, quality)
      const bitmap = await createImageBitmap(canvas)
      return send({ kind: 'image', bitmap, type, quality }, [bitmap]).then(
        ([url]) => url,
        () => canvas.toDataURL(type, quality),
      )
    },
    dispose: () => {
      worker?.terminate()
      waiting.clear()
    },
  }
}
