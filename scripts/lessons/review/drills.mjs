import { apply, attackers, inCheck, kingOf, letter, matingMoves, parse, squareOf, usiOf, whyIllegal } from './rules.mjs'
import { puzzles } from './collect.mjs'

const { drills, tsume } = puzzles()
const say = (kind, id, detail) => console.log(`${kind} | ${id} | ${detail}`)
const spot = (square) => [(square % 9) + 1, Math.floor(square / 9) + 1]
const shape = {
  頭金: ({ piece, ahead, aside }) => ['G', '+P', '+S', '+N', '+L'].includes(piece) && ahead === 1 && aside === 0,
  尻金: ({ piece, ahead, aside }) => ['G', '+P', '+S', '+N', '+L'].includes(piece) && ahead === -1 && aside === 0,
  肩銀: ({ piece, ahead, aside }) => piece === 'S' && ahead === 1 && aside === 1,
  一間竜: ({ next, side, king }) =>
    [...next.cells].some((cell, square) => {
      if (cell * side !== 15) return false
      const [df, dr] = [Math.abs(spot(square)[0] - king[0]), Math.abs(spot(square)[1] - king[1])]
      return (df === 2 && dr === 0) || (df === 0 && dr === 2)
    }),
  両王手: ({ checkers }) => checkers.length === 2,
  空き王手: ({ checkers, to }) => checkers.some((from) => from !== to),
  捨て駒の王手: ({ taken, check }) => check && taken,
  焦点の歩: ({ usi, takers }) => usi.startsWith('P*') && takers.length >= 2,
  叩きの歩: ({ usi, next, to, side }) => usi.startsWith('P*') && next.cells[to - 9 * side] * side < 0,
  合わせの歩: ({ usi, next, to, side }) => usi.startsWith('P*') && next.cells[to - 9 * side] === -side,
  垂れ歩: ({ usi, to, side }) => usi.startsWith('P*') && (side > 0 ? spot(to)[1] === 4 : spot(to)[1] === 6),
  突き捨ての歩: ({ piece, usi, takers }) => piece === 'P' && usi[1] !== '*' && takers.length > 0,
}

for (const { id, tesuji, sfen, answer, also = [] } of drills) {
  const position = parse(sfen)
  const side = position.turn
  if (whyIllegal(position, answer)) continue
  const next = apply(position, answer)
  const to = squareOf(answer.slice(2, 4))
  const kingAt = kingOf(next, -side)
  const king = spot(kingAt)
  const facts = {
    usi: answer,
    next,
    side,
    to,
    king,
    piece: letter(next.cells[to]),
    ahead: (spot(to)[1] - king[1]) * side,
    aside: Math.abs(spot(to)[0] - king[0]),
    checkers: attackers(next, kingAt, side),
    takers: attackers(next, to, -side),
    taken: attackers(next, to, -side).length > 0,
    check: inCheck(next),
  }
  if (shape[tesuji] && !shape[tesuji](facts)) say('name does not fit', id, `${tesuji}: ${answer} with the king on ${usiOf(kingAt)} in ${sfen}`)
  const [, name, ply] = /^tsume-(m\d-\d+)-(\d+)$/.exec(id) ?? []
  if (!name) continue
  const left = tsume.find((problem) => problem.id === name).mate - Number(ply)
  const solutions = matingMoves(position, left)
  for (const usi of also) if (!solutions.includes(usi)) say('accepts a move that does not mate in time', id, usi)
  if (!solutions.includes(answer)) say('answer does not mate in time', id, answer)
  const missing = solutions.filter((usi) => usi !== answer && !also.includes(usi))
  if (missing.length && left > 1) say('turns down another mate', id, missing.join(' '))
}
