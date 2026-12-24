import { attackerOf, type Problem } from '@/app/modes/tsume/problems'
import type { Trick } from '@/app/modes/tesuji/firstTricks'
import { titleOf, type Learned, type Note } from '@/features/notebook/entries'
import { mateBoard } from '@/features/notebook/mateBoard'
import { choicePicture } from '@/features/notebook/picture'
import { mistakeId } from '@/utils/mistakes'
import { colorSide, moveText, positionOf } from '@/utils/shogi'
import type { MyCard, Words } from './myCards'

export const learnedCard = (entry: Learned, { picture, lines }: Note): MyCard => ({
  id: `learned:${entry.id}`,
  title: titleOf(entry),
  text: lines[0],
  board: picture.small,
})

export function mistakeCard({ sfen, played, best }: { sfen: string; played: string; best: string }, title: Words): MyCard {
  const { small } = choicePicture(sfen, played, best, colorSide(positionOf(sfen).color))
  return {
    id: `mistake:${mistakeId({ sfen, played })}`,
    title,
    text: { key: 'mySheet.better', values: { move: moveText(sfen, best) } },
    board: { ...small, answer: best },
  }
}

export const mateCard = (problem: Problem): MyCard => ({
  id: `mate:${problem.id}`,
  title: problem.group ? { key: `mates.name.${problem.group}` } : { key: 'tsume.mateIn', values: { n: problem.mate } },
  board: { ...mateBoard(problem), answer: problem.pv.at(-1), ...(attackerOf(problem) === 'gote' ? { flip: true } : {}) },
})

export function trickCard({ id, name, keep, picture }: Trick): MyCard {
  const { sfen, answer, also, crop, marks } = picture
  const flip = colorSide(positionOf(sfen).color) === 'gote' ? { flip: true } : {}
  return { id: `trick:${id}`, title: name, text: keep, board: { sfen, crop, answer, also, good: marks, arrows: [answer], ...flip } }
}
