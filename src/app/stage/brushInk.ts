import type { Announcement } from '@/app/hooks/useAnnouncements'
import latin from '@fontsource/shippori-mincho-b1/files/shippori-mincho-b1-latin-800-normal.woff2?url'
import hit from './announcement-ink.webp'
import front from './ink-front.webp'
import long from './ink-long.webp'
import pull1 from './ink-pull-1.webp'
import pull2 from './ink-pull-2.webp'
import pull3 from './ink-pull-3.webp'
import soak from './ink-soak.webp'
import thread from './ink-thread.webp'

export const BRUSH = "'Yuji Boku', 'Yuji Syuku', 'Shippori Mincho B1', serif"
export const PRINT = "'Ink Print', 'Shippori Mincho B1', serif"

const STAYS = 1660
const LONG_STAYS = 2200
export const DRIES = 340
const INK_PATIENCE = 4000
const LETTER_PATIENCE = 1500
const PULLS = [
  { ink: pull1, slope: -1.6, middle: 0.53 },
  { ink: pull2, slope: 0.9, middle: 0.47 },
  { ink: pull3, slope: -1.1, middle: 0.51 },
]
const LONG = { ink: long, slope: -0.8, middle: 0.51 }
const HIT = { ink: hit, slope: -7, middle: 0.52 }

export const masks = { front: `url(${front})`, soak: `url(${soak})`, thread: `url(${thread})` }

export const isJapanese = (name: string) => /[\u3040-\u9fff]/.test(name)

const isLong = (name: string) => [...name].length >= (isJapanese(name) ? 6 : 17)

export const staysOf = (name: string) => (isLong(name) ? LONG_STAYS : STAYS)

export const strokeOf = ({ name, check, key }: Announcement) => (check ? HIT : isLong(name) ? LONG : PULLS[key % PULLS.length])

const letters = () => import('@fontsource/yuji-boku/400.css')

let print: Promise<unknown> | null = null

function printLetters() {
  print ??= new FontFace('Ink Print', `url(${latin})`, { weight: '800' }).load().then(
    (face) => document.fonts.add(face),
    () => {
      print = null
    },
  )
  return print
}

const pictures = new Map<string, Promise<HTMLImageElement>>()

function picture(src: string) {
  const known = pictures.get(src)
  if (known) return known
  const image = new Image()
  image.crossOrigin = 'anonymous'
  image.src = src
  const drawn = image.decode().then(() => image)
  pictures.set(src, drawn)
  drawn.catch(() => pictures.delete(src))
  return drawn
}

const within = (ms: number, work: Promise<unknown>) =>
  Promise.race([
    work.then(
      () => true,
      () => false,
    ),
    new Promise<boolean>((done) => setTimeout(done, ms, false)),
  ])

export function warmInk() {
  void letters()
    .then(() => document.fonts.load(`400 40px ${BRUSH}`, '戦法囲い手筋王手'))
    .catch(() => undefined)
  for (const src of [pull1, pull2, pull3, long, hit, front, soak, thread]) picture(src).catch(() => undefined)
}

export async function inkReady(announce: Announcement) {
  const japanese = isJapanese(announce.name)
  const written = Promise.all([
    letters().then(() => document.fonts.load(`400 40px ${BRUSH}`, japanese ? announce.name + announce.seal : announce.seal)),
    japanese ? null : printLetters(),
  ])
  const [drawn] = await Promise.all([
    within(INK_PATIENCE, Promise.all([strokeOf(announce).ink, front, soak, thread].map(picture))),
    within(LETTER_PATIENCE, written),
  ])
  return drawn
}

export function inkSize({ name, check }: Announcement) {
  const japanese = isJapanese(name)
  const seal = check ? 0.62 : 0.54
  const pen = document.createElement('canvas').getContext('2d')!
  pen.font = japanese ? `400 100px ${BRUSH}` : `800 100px ${PRINT}`
  const perSize = pen.measureText(name).width / 100 + (japanese ? 0.1 : 0)
  const largest = japanese ? (check ? 1.2 : 1.06) : check ? 1.1 : 0.72
  const width = check ? 4.9 : Math.min(8.7, Math.max(5.4, (largest * perSize + seal + 0.2) / 0.68))
  const letter = Math.min(largest, (width * (japanese ? 0.78 : 0.84) - seal - 0.2) / perSize)
  return { width, height: check ? (4.9 * 412) / 1080 : 2.12, letter, seal }
}
