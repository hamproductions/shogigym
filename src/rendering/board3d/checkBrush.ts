import inkMask from '@/app/stage/announcement-ink.webp'

export const WORD_SIZE = { w: 1080, h: 412 }
export const SEAL_SIZE = { w: 132, h: 168 }

const SUMI = '#1e1712'
const WASHI = '#fbf1de'
const SHU = '#c0341f'
const BRUSH = "'Yuji Boku', 'Yuji Syuku', 'Shippori Mincho B1', serif"

let ink: HTMLImageElement | null = null
let ready: Promise<void> | null = null

export function loadCheckBrush() {
  ready ??= (async () => {
    const image = new Image()
    image.src = inkMask
    await Promise.all([
      image.decode().then(() => {
        ink = image
      }),
      import('@fontsource/yuji-boku/400.css').then(() => document.fonts.load(`400 200px ${BRUSH}`, '王手詰み両飛角香桂銀金歩と龍馬')),
    ])
  })().catch((error) => console.warn('brush not loaded', error))
  return ready
}

export function paintWord(canvas: HTMLCanvasElement, text: string, below: string) {
  const { w, h } = WORD_SIZE
  canvas.width = w
  canvas.height = h
  const g = canvas.getContext('2d')!
  if (ink) {
    g.drawImage(ink, 0, 0, w, h)
    g.globalCompositeOperation = 'source-in'
  }
  g.fillStyle = SUMI
  g.fillRect(0, ink ? 0 : h * 0.22, w, ink ? h : h * 0.56)
  g.globalCompositeOperation = 'source-over'
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.fillStyle = WASHI
  g.font = `400 ${below ? 196 : 246}px ${BRUSH}`
  g.strokeStyle = WASHI
  g.lineWidth = 7
  g.lineJoin = 'round'
  g.strokeText(text, w * 0.45, h * (below ? 0.41 : 0.51))
  g.fillText(text, w * 0.45, h * (below ? 0.41 : 0.51))
  if (!below) return
  g.font = "700 52px 'Zen Kaku Gothic New', sans-serif"
  g.fillText(below, w * 0.45, h * 0.73)
}

export function paintSeal(canvas: HTMLCanvasElement, text: string) {
  const { w, h } = SEAL_SIZE
  canvas.width = w
  canvas.height = h
  const g = canvas.getContext('2d')!
  g.fillStyle = SHU
  g.beginPath()
  g.roundRect(4, 4, w - 8, h - 8, 12)
  g.fill()
  g.strokeStyle = WASHI
  g.lineWidth = 4
  g.strokeRect(15, 15, w - 30, h - 30)
  g.fillStyle = WASHI
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.font = `400 88px ${BRUSH}`
  g.strokeStyle = WASHI
  g.lineWidth = 4
  g.strokeText(text, w / 2, h / 2 + 4)
  g.fillText(text, w / 2, h / 2 + 4)
}
