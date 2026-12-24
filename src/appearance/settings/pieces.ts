import i18n from '@/utils/i18n'
import { current } from './store'
import type { PieceColor, PieceFinish, PieceFont, PieceGrain, PieceMaterial } from './types'

const MINCHO = 'Shippori Mincho B1'

export const isFamilyKnown = (family: string) => [...document.fonts].some((face) => face.family.replace(/["']/g, '') === family)

async function familyKnown(family: string) {
  if (isFamilyKnown(family)) return
  const coming = [...document.querySelectorAll<HTMLLinkElement>('link[rel=stylesheet]')].filter((link) => !link.sheet)
  await Promise.all(
    coming.map(
      (link) =>
        new Promise<void>((resolve) => {
          link.addEventListener('load', () => resolve(), { once: true })
          link.addEventListener('error', () => resolve(), { once: true })
        }),
    ),
  )
}

export const PIECE_FONTS: Record<PieceFont, { label: string; family: string; weight: number; load: () => Promise<unknown> }> = {
  mincho: {
    get label() {
      return i18n.t('options.mincho')
    },
    family: MINCHO,
    weight: 800,
    load: () => familyKnown(MINCHO),
  },
  kaisho: {
    get label() {
      return i18n.t('options.kaisho')
    },
    family: 'Yuji Syuku',
    weight: 400,
    load: () => import('@fontsource/yuji-syuku/400.css'),
  },
  gyosho: {
    get label() {
      return i18n.t('options.gySho')
    },
    family: 'Yuji Boku',
    weight: 400,
    load: () => import('@fontsource/yuji-boku/400.css'),
  },
  antique: {
    get label() {
      return i18n.t('options.antique')
    },
    family: 'Zen Antique',
    weight: 400,
    load: () => import('@fontsource/zen-antique/400.css'),
  },
}

let boardFont = false

export const boardFontLoaded = () => boardFont

export async function loadBoardFont() {
  await familyKnown(MINCHO)
  await document.fonts.load(`800 64px "${MINCHO}"`, '123456789一二三四五六七八九')
  boardFont = true
}

export async function loadPieceFont(font: PieceFont) {
  const spec = PIECE_FONTS[font]
  await spec.load()
  await document.fonts.load(`${spec.weight} 100px "${spec.family}"`, '歩兵王将玉飛車角行金銀桂馬香成龍と全圭杏')
}

const optionLabel = (en: string, ja: string) => (i18n.language.startsWith('ja') ? ja : en)

export const PIECE_MATERIALS: Record<PieceMaterial, { label: string; tone: [number, number, number] }> = {
  satsuma: {
    get label() {
      return optionLabel('Satsuma boxwood', '薩摩つげ')
    },
    tone: [240, 210, 152],
  },
  mikura: {
    get label() {
      return optionLabel('Mikura boxwood', '御蔵島つげ')
    },
    tone: [246, 216, 144],
  },
  sham: {
    get label() {
      return optionLabel('Sham-tsuge', 'シャムつげ')
    },
    tone: [225, 196, 140],
  },
  tsubaki: {
    get label() {
      return optionLabel('Camellia', '椿')
    },
    tone: [235, 209, 179],
  },
  maki: {
    get label() {
      return optionLabel('Podocarpus', '槇')
    },
    tone: [234, 215, 168],
  },
  maple: {
    get label() {
      return optionLabel('Maple', 'イタヤ・楓')
    },
    tone: [245, 226, 190],
  },
  plastic: {
    get label() {
      return optionLabel('Plastic', 'プラスチック')
    },
    tone: [245, 227, 189],
  },
  glass: {
    get label() {
      return optionLabel('Glass', 'ガラス')
    },
    tone: [224, 241, 245],
  },
  frostedGlass: {
    get label() {
      return optionLabel('Frosted glass', 'すりガラス')
    },
    tone: [232, 240, 242],
  },
}

export const PIECE_COLORS: Record<PieceColor, { label: string; tone?: [number, number, number] }> = {
  natural: {
    get label() {
      return optionLabel('Natural', '自然色')
    },
  },
  light: {
    get label() {
      return optionLabel('Light', '白色')
    },
    tone: [250, 242, 222],
  },
  dark: {
    get label() {
      return optionLabel('Dark', '黒色')
    },
    tone: [48, 48, 48],
  },
  mahogany: {
    get label() {
      return optionLabel('Red brown', '赤茶色')
    },
    tone: [130, 43, 30],
  },
}

export const pieceTone = (material: PieceMaterial, color: PieceColor) => PIECE_COLORS[color].tone ?? PIECE_MATERIALS[material].tone

export const pieceStain = (color: PieceColor) =>
  color === 'natural' ? ({ absorbs: [0.58, 1, 1.65], strength: 1, depth: 0.38 } as const) : ({ absorbs: [0.7, 0.85, 1.05], strength: 0.8, depth: 0 } as const)

const UNDER_THE_LAMP = [1.02, 1.15, 1.36]
const toLinear = (value: number) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
const toScreen = (value: number) => (value <= 0.0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055)

export function swatchTone(material: PieceMaterial, color: PieceColor) {
  const tone = pieceTone(material, color)
  if (color !== 'natural' || material === 'plastic' || material === 'glass' || material === 'frostedGlass') return tone
  const { absorbs, depth } = pieceStain(color)
  return tone.map((channel, i) => Math.round(Math.min(1, toScreen(toLinear(channel / 255) * Math.exp(-depth * absorbs[i]) * UNDER_THE_LAMP[i])) * 255))
}

export const PIECE_GRAINS: Record<PieceGrain, { label: string }> = {
  itame: {
    get label() {
      return optionLabel('Flat grain', '板目')
    },
  },
  masame: {
    get label() {
      return optionLabel('Straight grain', '柾目')
    },
  },
  root: {
    get label() {
      return optionLabel('Root figure', '根杢')
    },
  },
  tiger: {
    get label() {
      return optionLabel('Tiger figure', '虎斑')
    },
  },
  lightning: {
    get label() {
      return optionLabel('Lightning figure', '稲妻杢')
    },
  },
}

export const pieceFinishOptions = (_material: PieceMaterial): PieceFinish[] => ['oshi', 'kaki', 'hori', 'horiume', 'moriage']
export const selectedPieceFinish = () => {
  const options = pieceFinishOptions(current.pieceMaterial)
  return options.includes(current.pieceFinish) ? current.pieceFinish : options[0]
}

export const PIECE_FINISHES: Record<PieceFinish, { label: string; hint: string; relief: number; gloss: number; coating: 'paint' | 'lacquer' }> = {
  insatsu: {
    get label() {
      return optionLabel('Printed', '印刷')
    },
    get hint() {
      return optionLabel('Flat printed characters.', '平面に印刷した文字。')
    },
    relief: 0,
    gloss: 0,
    coating: 'paint',
  },
  molded: {
    get label() {
      return optionLabel('Molded and painted', '成形・塗装')
    },
    get hint() {
      return optionLabel('Molded recesses filled with paint.', '成形したくぼみに塗料を充填。')
    },
    relief: -0.006,
    gloss: 0.25,
    coating: 'paint',
  },
  fukabori: {
    get label() {
      return optionLabel('Deep carved', '深彫り')
    },
    get hint() {
      return optionLabel('Deeply recessed characters.', '深く彫り込んだ文字。')
    },
    relief: -0.03,
    gloss: 0.4,
    coating: 'lacquer',
  },
  oshi: {
    get label() {
      return i18n.t('options.stamped')
    },
    get hint() {
      return i18n.t('options.stampedInkPressedOntoThe')
    },
    relief: 0.0015,
    gloss: 0,
    coating: 'paint',
  },
  kaki: {
    get label() {
      return i18n.t('options.written')
    },
    get hint() {
      return i18n.t('options.writtenLacquerPaintedStraightOnto')
    },
    relief: 0.004,
    gloss: 0.7,
    coating: 'lacquer',
  },
  hori: {
    get label() {
      return i18n.t('options.carved')
    },
    get hint() {
      return i18n.t('options.carvedCharactersCutIntoThe')
    },
    relief: -0.016,
    gloss: 0.4,
    coating: 'lacquer',
  },
  horiume: {
    get label() {
      return i18n.t('options.carvedFilled')
    },
    get hint() {
      return i18n.t('options.carvedThenTheGrooveFilled')
    },
    relief: 0,
    gloss: 1,
    coating: 'lacquer',
  },
  moriage: {
    get label() {
      return i18n.t('options.raisedLacquer')
    },
    get hint() {
      return i18n.t('options.horiumeThenLacquerBuiltUp')
    },
    relief: 0.012,
    gloss: 1,
    coating: 'lacquer',
  },
}
