import { forcesMate, inCheck, isMate, legalMoves, letter, matingMoves, parse, at, apply } from './rules.mjs'

const RANKS = '一二三四五六七八九'
export function picture(position) {
  const rows = ['   9  8  7  6  5  4  3  2  1']
  for (let rank = 1; rank <= 9; rank++) {
    let row = `${'abcdefghi'[rank - 1]} `
    for (let file = 9; file >= 1; file--) {
      const piece = position.cells[at(file, rank)]
      row += piece ? (piece > 0 ? letter(piece) : letter(piece).toLowerCase()).padStart(3) : '  .'
    }
    rows.push(`${row}  ${RANKS[rank - 1]}`)
  }
  const hand = (side) =>
    [7, 6, 5, 4, 3, 2, 1].flatMap((type) => (position.hand[side][type] ? [`${' PLNSGBR'[type]}${position.hand[side][type]}`] : [])).join(' ') || '-'
  return `${rows.join('\n')}\nSente holds ${hand(1)} | Gote holds ${hand(-1)} | ${position.turn > 0 ? 'Sente' : 'Gote'} to move`
}

if (process.argv[1]?.endsWith('show.mjs')) {
  const [, , sfen, ...moves] = process.argv
  let position = parse(sfen === 'start' ? 'lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b -' : sfen)
  for (const usi of moves) {
    if (!legalMoves(position).includes(usi)) throw new Error(`illegal ${usi}`)
    position = apply(position, usi)
  }
  console.log(picture(position))
  console.log({
    check: inCheck(position),
    mate: isMate(position),
    legal: legalMoves(position).length,
    mateIn1: matingMoves(position, 1),
    mateIn3: !inCheck(position) || forcesMate(position, 3) ? matingMoves(position, 3) : [],
  })
}
