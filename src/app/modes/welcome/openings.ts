import type { SheetBoard } from '@/features/sheets/types'

export type OpeningPick = { id: string; text: 'pickBougin' | 'pickMigishiken' | 'pickShikenbisha' | 'pickNakabisha'; board: SheetBoard }

export const RECOMMENDED = 'bougin'

export const OPENING_PICKS: OpeningPick[] = [
  {
    id: 'bougin',
    text: 'pickBougin',
    board: { sfen: 'ln1gk1snl/1rs3gb1/2ppppppp/p8/1p5P1/9/PPPPPPPSP/1BG4R1/LNS1KG1NL b - 1', crop: [5, 4, 1, 9], arrows: ['2g2f'], good: ['2h'] },
  },
  {
    id: 'migishiken',
    text: 'pickMigishiken',
    board: { sfen: 'ln1g1k1nl/1r1s2gb1/p1ppps1pp/1p3pp2/9/2P1SPP2/PP1PP1NPP/1B3R3/LNSGKG2L b - 1', crop: [6, 4, 2, 9], arrows: ['4f4e'], good: ['4h'] },
  },
  {
    id: 'shikenbisha',
    text: 'pickShikenbisha',
    board: { sfen: 'ln3gsnl/1r2g1kb1/p2psp1p1/2p1p1p1p/1p7/2PP5/PPBSPPPPP/3RG1SK1/LN3G1NL b - 1', crop: [9, 4, 5, 9], arrows: ['6f6e'], good: ['6h'] },
  },
  {
    id: 'nakabisha',
    text: 'pickNakabisha',
    board: { sfen: 'ln3gsnl/1r1sg1kb1/p2pp2p1/2p2pp1p/1p7/2P1P4/PPBPSPPPP/4R1SK1/LN1G1G1NL b - 1', crop: [7, 4, 3, 9], arrows: ['5f5e'], good: ['5h'] },
  },
]
