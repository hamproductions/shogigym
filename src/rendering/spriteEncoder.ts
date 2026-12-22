export type EncodeRequest =
  | { id: number; kind: 'sheet'; pixels: ArrayBuffer; width: number; height: number; px: number; count: number }
  | { id: number; kind: 'image'; bitmap: ImageBitmap; type: string; quality?: number }

export type EncodeResponse = { id: number; urls?: string[]; error?: string }

type Context = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D

export function drawSheet(ctx: Context, pixels: Uint8Array, width: number, height: number) {
  const image = ctx.createImageData(width, height)
  const row = width * 4
  for (let y = 0; y < height; y++) image.data.set(pixels.subarray(y * row, (y + 1) * row), (height - y - 1) * row)
  ctx.putImageData(image, 0, 0)
}

export function drawCell(ctx: Context, sheet: CanvasImageSource, index: number, columns: number, px: number, up: boolean) {
  ctx.clearRect(0, 0, px, px)
  ctx.save()
  if (!up) {
    ctx.translate(px, px)
    ctx.rotate(Math.PI)
  }
  ctx.drawImage(sheet, (index % columns) * px, Math.floor(index / columns) * px, px, px, 0, 0, px, px)
  ctx.restore()
}
