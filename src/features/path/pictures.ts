import { InitialPositionSFEN } from 'tsshogi'
import { OPENING_PICKS } from '@/app/modes/welcome/openings'
import type { SheetBoard } from '@/features/sheets/types'

const { STANDARD } = InitialPositionSFEN
const MINO = 'ln3gsnl/1r2g1kb1/p2psp1p1/2p1p1p1p/1p7/2PP5/PPBSPPPPP/3RG1SK1/LN3G1NL b - 1'
const BISHOPS_MEET = 'lnsgkgsnl/1r5b1/pppppp1pp/6p2/9/2P6/PP1PPPPPP/1B5R1/LNSGKGSNL b - 1'

const PICTURES: Record<string, SheetBoard> = {
  rules: { sfen: STANDARD, crop: [9, 5, 5, 9], arrows: ['7g7f'] },
  basics: { sfen: '9/5k3/9/2s6/9/9/2R6/4K4/9 b - 1', crop: [9, 3, 5, 7], arrows: ['7g7d'] },
  'first-strategy': { sfen: STANDARD, crop: [8, 5, 4, 9], arrows: ['5i6h', '4i5h'] },
  think: { sfen: '4k4/9/9/2s1g4/9/2S1P4/2R6/9/4K4 b - 1', crop: [8, 3, 4, 7], look: ['7d'], arrows: ['7f7e'], theirs: ['7d7e'] },
  tesuji: { sfen: '4k4/9/9/3g1r3/9/4N4/9/9/4K4 b - 1', crop: [7, 3, 3, 7], arrows: ['5f6d', '5f4d'] },
  endgame: { sfen: '4k4/4G4/4P4/9/9/9/9/9/1K7 w - 1', crop: [7, 1, 3, 5], good: ['5b'], look: ['5a'] },
  castles: { sfen: MINO, crop: [5, 5, 1, 9], good: ['2h', '3h', '4i', '5h'] },
  strategies: { sfen: OPENING_PICKS[0].board.sfen, crop: [4, 4, 1, 8], arrows: ['2g2f'] },
  advanced: { sfen: BISHOPS_MEET, arrows: ['8h2b+'] },
}

const OWN = ['first-strategy', 'strategies']

export const stagePicture = (stage: string, main?: string): SheetBoard =>
  (OWN.includes(stage) && OPENING_PICKS.find(({ id }) => id === main)?.board) || PICTURES[stage]
