import { drawCell, drawSheet, type EncodeRequest, type EncodeResponse } from './spriteEncoder'

const reader = new FileReaderSync()

function surface(width: number, height: number) {
  const canvas = new OffscreenCanvas(width, height)
  return { canvas, ctx: canvas.getContext('2d')! }
}

const encode = async (canvas: OffscreenCanvas, options?: ImageEncodeOptions) => reader.readAsDataURL(await canvas.convertToBlob(options))

async function run(request: EncodeRequest) {
  if (request.kind === 'image') {
    const { canvas, ctx } = surface(request.bitmap.width, request.bitmap.height)
    ctx.drawImage(request.bitmap, 0, 0)
    request.bitmap.close()
    return [await encode(canvas, { type: request.type, quality: request.quality })]
  }
  const { width, height, px, count } = request
  const sheet = surface(width, height)
  drawSheet(sheet.ctx, new Uint8Array(request.pixels), width, height)
  const cell = surface(px, px)
  const urls: string[] = []
  for (let index = 0; index < count; index++)
    for (const up of [true, false]) {
      drawCell(cell.ctx, sheet.canvas, index, width / px, px, up)
      urls.push(await encode(cell.canvas, { type: 'image/png' }))
    }
  return urls
}

const post = (response: EncodeResponse) => (self as unknown as Worker).postMessage(response)

self.addEventListener('message', ({ data }: MessageEvent<EncodeRequest>) => {
  run(data).then(
    (urls) => post({ id: data.id, urls }),
    (error: unknown) => post({ id: data.id, error: error instanceof Error ? error.message : String(error) }),
  )
})
