import { Color, PieceType, Square } from 'tsshogi'
import { detectTesuji } from '@/app/tesuji'
import { squareName } from '@/utils/notation'
import { exchangeGain, legalMove, opponentOf, playMove, worth } from './exchange'
import { named, pieceWord } from './names'
import { SERIOUS, type Idea, type Scene, type Values } from './scene'

const FORKS = ['両取り', 'ふんどしの桂', '割り打ちの銀', '王手飛車取り', '王手両取り']
const ROOKS = [PieceType.ROOK, PieceType.DRAGON]

function hits({ after, me, to }: Scene) {
  const again = after.clone()
  again.setColor(me)
  return after.board
    .listSquaresByColor(opponentOf(me))
    .flatMap((target) => {
      const { type } = after.board.at(target)!
      const take = type !== PieceType.KING && worth(type) >= SERIOUS && legalMove(again, to, target)
      const gain = take ? worth(type) - exchangeGain(playMove(again, take), target, take.pieceType) : 0
      return gain > 0 ? [{ target, gain }] : []
    })
    .sort((a, b) => b.gain - a.gain)
}

function holds(tactic: string, { after, move, foe, to, loss }: Scene, approved: boolean) {
  if (tactic === '突き捨ての歩') return false
  if (tactic === '捨て駒の王手') return approved && loss > 0 && !move.capturedPieceType
  if (tactic === '垂れ歩') return loss <= 0
  if (tactic === '底歩') return after.board.listSquaresByColor(foe).some((square) => square.rank === to.rank && ROOKS.includes(after.board.at(square)!.type))
  return true
}

export function tacticIdea(scene: Scene, sfen: string, usi: string, approved: boolean): Idea | null {
  const { after, to, me } = scene
  const tactic = detectTesuji(sfen, usi)?.ja
  if (!tactic || !holds(tactic, scene, approved)) return null
  const values: Values = { square: squareName(to), piece: pieceWord(after.board.at(to)!.type) }
  const home = me === Color.BLACK ? to.rank : 10 - to.rank
  const ahead = after.board.at(new Square(to.file, to.rank + (me === Color.BLACK ? -1 : 1)))
  if (tactic === '叩きの歩' && home >= 6 && ahead) return { kind: 'closeFile', values: { ...values, piece: pieceWord(ahead.type) } }
  if (!FORKS.includes(tactic)) return { kind: 'tactic', tactic, values }
  const targets = hits(scene)
  if (!targets.length || targets[0].gain < SERIOUS) return null
  const [first, second] = targets.map(({ target }) => named(after, target))
  const one = { ...values, first: first.piece, firstSquare: first.square }
  if (after.checked) return { kind: 'checkFork', tactic, values: one }
  return second ? { kind: 'fork', tactic, values: { ...one, second: second.piece, secondSquare: second.square } } : null
}
