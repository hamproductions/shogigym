import { PieceType } from 'tsshogi'
import type { Text } from '@/data/strategies'
import type { SheetBoard } from '@/features/sheets/types'

export type Castle = {
  id: string
  name: Text
  remember: Text
  sheet?: string
  line: string[]
  shape: Record<string, PieceType>
  crop: SheetBoard['crop']
}

const { KING, GOLD, SILVER, LANCE } = PieceType
const LEFT: SheetBoard['crop'] = [9, 5, 5, 9]
const RIGHT: SheetBoard['crop'] = [6, 5, 1, 9]
const TO_THE_RIGHT = ['2h6h', '5i4h', '4h3h', '3h2h']
const MINO = [...TO_THE_RIGHT, '3i3h', '6i5h']

export const CASTLES: Castle[] = [
  {
    id: 'boat',
    name: { ja: '舟囲い', en: 'Boat castle' },
    remember: { ja: '玉を左へ２つ、金を１つ。３手で出発', en: 'King two left, gold up one: three moves and go' },
    sheet: 'boat-castle',
    line: ['5i6h', '6h7h', '4i5h'],
    shape: { '7h': KING, '7i': SILVER, '6i': GOLD, '5h': GOLD },
    crop: [9, 5, 4, 9],
  },
  {
    id: 'mino',
    name: { ja: '美濃囲い', en: 'Mino castle' },
    remember: { ja: '玉は２八、銀は３八、４九の金は動かさない', en: 'King 2h, silver 3h, and the gold on 4i stays put' },
    sheet: 'mino',
    line: MINO,
    shape: { '2h': KING, '3h': SILVER, '4i': GOLD, '5h': GOLD },
    crop: RIGHT,
  },
  {
    id: 'high-mino',
    name: { ja: '高美濃', en: 'High Mino' },
    remember: { ja: '高美濃は上に強くなり、横が少し弱くなる。', en: 'High Mino gets stronger above and a little weaker from the side.' },
    sheet: 'high-mino',
    line: [...MINO, '4g4f', '5h4g'],
    shape: { '2h': KING, '3h': SILVER, '4i': GOLD, '4g': GOLD },
    crop: RIGHT,
  },
  {
    id: 'gold-mino',
    name: { ja: '金美濃', en: 'Gold Mino' },
    remember: { ja: '金美濃は、玉の横が金、そのとなりが銀。', en: 'In a Gold Mino the gold sits beside the king and the silver comes next.' },
    sheet: 'gold-mino',
    line: [...TO_THE_RIGHT, '4i3h', '3i4h'],
    shape: { '2h': KING, '3h': GOLD, '4h': SILVER },
    crop: RIGHT,
  },
  {
    id: 'left-mino',
    name: { ja: '左美濃', en: 'Left Mino' },
    remember: { ja: '左美濃は美濃の左右逆。急所に角がいる。', en: 'Left Mino is a mirrored Mino, with the bishop on the sore spot.' },
    sheet: 'left-mino',
    line: ['7g7f', '5i6h', '6h7h', '4i5h', '8h7g', '7h8h', '7i7h'],
    shape: { '8h': KING, '7h': SILVER, '6i': GOLD, '5h': GOLD },
    crop: LEFT,
  },
  {
    id: 'yagura',
    name: { ja: '矢倉囲い', en: 'Yagura castle' },
    remember: { ja: '銀は７七、金は７八と６七、玉は８八', en: 'Silver 7g, golds 7h and 6g, king 8h' },
    sheet: 'yagura',
    line: ['7g7f', '7i6h', '6h7g', '6g6f', '4i5h', '5h6g', '6i7h', '8h7i', '7i6h', '5i6i', '6i7i', '7i8h'],
    shape: { '8h': KING, '7h': GOLD, '7g': SILVER, '6g': GOLD },
    crop: LEFT,
  },
  {
    id: 'right-anaguma',
    name: { ja: '振り飛車穴熊', en: 'Ranging Rook Anaguma' },
    remember: { ja: '美濃の玉は２八。穴熊の玉は、その奥の隅。', en: 'A Mino king sits on 2h. An Anaguma king goes on into the corner.' },
    sheet: 'right-anaguma',
    line: [...TO_THE_RIGHT, '1i1h', '2h1i', '3i2h', '4i3i', '6i5h', '5h4h'],
    shape: { '1i': KING, '1h': LANCE, '2h': SILVER, '3i': GOLD, '4h': GOLD },
    crop: [5, 5, 1, 9],
  },
  {
    id: 'anaguma',
    name: { ja: '居飛車穴熊', en: 'Static Rook Anaguma' },
    remember: { ja: '玉はすみっこ、銀でふたをする', en: 'King in the corner, silver as the lid' },
    sheet: 'anaguma',
    line: ['7g7f', '5i6h', '6h7h', '8h7g', '7h8h', '9i9h', '8h9i', '7i8h', '6i7i', '4i5h', '5h6h', '6h7h'],
    shape: { '9i': KING, '9h': LANCE, '8h': SILVER, '7i': GOLD, '7h': GOLD },
    crop: LEFT,
  },
]

const AFTER_UNIT: Record<string, string[]> = {
  'castles-first': ['boat', 'mino', 'yagura'],
  'castles-funa': ['boat'],
  'castles-mino': ['mino', 'high-mino', 'gold-mino'],
  'castles-yagura': ['yagura'],
  'castles-hidarimino': ['left-mino'],
  'castles-anaguma': ['anaguma', 'right-anaguma'],
  'bougin-castles': ['boat', 'yagura'],
  'shiken-castles': ['mino', 'high-mino'],
  'yagura-build': ['yagura'],
}

export const castleById = (id: string | null | undefined) => CASTLES.find((castle) => castle.id === id)

export const castleOfSheet = (sheet: string) => CASTLES.find((castle) => castle.sheet === sheet)

export const castlesAfterUnit = (unit: string) => (AFTER_UNIT[unit] ?? []).flatMap((id) => castleById(id) ?? [])
