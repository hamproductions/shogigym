import type { Analysis } from '@/utils/engineResults'

export const START_ANALYSIS_MS = 20000

const LINES: [cp: number, depth: number, pv: string][] = [
  [70, 22, '7g7f 8c8d 6i7h 4a3b 2g2f 8d8e 8h7g 3c3d 7i8h 2b7g+ 8h7g 3a4b'],
  [68, 22, '6i7h 8c8d 2g2f 8d8e 2f2e 4a3b 3i3h 7a7b 5i6h 6c6d 7g7f 7b6c'],
  [60, 22, '2g2f 8c8d 6i7h 8d8e 2f2e 4a3b 3i3h 1c1d 5i5h 5a5b 9g9f 9c9d'],
  [42, 22, '4i5h 8c8d 7g7f 3c3d 6g6f 8d8e 8h7g 4a3b 7i6h 7a6b 6i7h 3a4b'],
  [41, 22, '9g9f 8c8d 2g2f 8d8e 2f2e 4a3b 6i7h 7a7b 3i3h 8e8f 8g8f 8b8f'],
]

export const START_ANALYSIS: Analysis = {
  bestmove: '7g7f',
  candidates: LINES.map(([cp, depth, line], index) => {
    const pv = line.split(' ')
    return { multipv: index + 1, move: pv[0], score: { cp }, pv, depth }
  }),
}
