import { Color, PieceType, Position, Square, reverseColor } from 'tsshogi'
import type { SheetBoard } from '../../src/features/sheets/types'
import { enginePositionIssue } from '../../src/utils/shogi'
import { isMate, judgeAnswer, judgePicture, mateClaim, movesThatMate } from './sheet-mate'
import type { Text } from './unit'

export type Report = { error: (where: string, message: string) => void; note: (where: string, message: string) => void }

const LAST_RANKS: Partial<Record<PieceType, number>> = { [PieceType.PAWN]: 1, [PieceType.LANCE]: 1, [PieceType.KNIGHT]: 2 }
const CROP = { min: 4, max: 6 }
const LISTS = ['arrows', 'theirs', 'dots', 'good', 'bad', 'look'] as const
const FIELDS = new Set<string>(['sfen', 'crop', 'flip', 'answer', 'also', ...LISTS])

const isMove = (usi: string) => /^([1-9][a-i][1-9][a-i]\+?|[RBGSNLP]\*[1-9][a-i])$/.test(usi)
const isDrop = (usi: string) => usi[1] === '*'
const targetOf = (usi: string) => usi.slice(2, 4)
const squaresOf = (usi: string) => (isDrop(usi) ? [targetOf(usi)] : [usi.slice(0, 2), targetOf(usi)])

function readPosition(sfen: string, fail: (message: string) => void) {
  const position = typeof sfen === 'string' && /^\S+ [bw] \S+ \d+$/.test(sfen) ? Position.newBySFEN(sfen) : null
  if (!position) return fail(`not a full SFEN (board, side to move, hands, move number): "${sfen}"`)
  const same = (text: string) => text.split(' ').slice(0, 3).join(' ')
  if (same(position.sfen) !== same(sfen)) return fail(`read as "${position.sfen}"; write it that way`)
  if (/K.*K/.test(sfen.split(' ')[0]) || /k.*k/.test(sfen.split(' ')[0])) fail('one side has two kings')
  const issue = enginePositionIssue(sfen)
  if (issue === 'inventory') fail('more pieces than a shogi set has')
  if (position.board.isChecked(reverseColor(position.color))) fail('the side that is not to move is in check')
  const pawns = new Set<string>()
  for (const square of position.board.listNonEmptySquares()) {
    const { type, color } = position.board.at(square)!
    const rank = color === Color.BLACK ? square.rank : 10 - square.rank
    if (rank <= (LAST_RANKS[type] ?? 0)) fail(`the ${type} on ${square.usi} could never move from there`)
    const file = `${color}${square.file}`
    if (type === PieceType.PAWN && pawns.has(file)) fail(`two unpromoted pawns of one side on file ${square.file} (nifu)`)
    if (type === PieceType.PAWN) pawns.add(file)
  }
  return position
}

function insideCrop({ crop, flip }: SheetBoard, report: (field: string, message: string) => void, note: (message: string) => void) {
  if (!crop) return () => true
  const [left, top, right, bottom] = crop
  if (crop.length !== 4 || !crop.every((n) => Number.isInteger(n) && n >= 1 && n <= 9)) {
    report('crop', 'needs [leftFile, topRank, rightFile, bottomRank], each 1 to 9')
    return () => true
  }
  if (flip ? left > right || top < bottom : left < right || top > bottom)
    report(
      'crop',
      flip ? "from Gote's side file numbers grow to the right and ranks shrink downwards" : 'the left file is the higher number, the top rank the lower',
    )
  const [wide, high] = [Math.abs(left - right) + 1, Math.abs(top - bottom) + 1]
  if (Math.max(wide, high) > CROP.max || Math.min(wide, high) < CROP.min) note(`crop is ${wide} by ${high} squares; 4 to 6 keeps the pieces large`)
  return (usi: string) => {
    const { file, rank } = Square.newByUSI(usi)!
    return file >= Math.min(left, right) && file <= Math.max(left, right) && rank >= Math.min(top, bottom) && rank <= Math.max(top, bottom)
  }
}

function checkArrows(position: Position, moves: string[], color: Color, owner: string, report: (message: string) => void, note: (message: string) => void) {
  const reached = new Set<string>()
  const mover = position.clone()
  mover.setColor(color)
  for (const usi of moves) {
    if (isDrop(usi)) {
      const move = mover.createMoveByUSI(usi)
      if (!move || mover.hand(color).count(move.pieceType) === 0) report(`${usi} drops a piece that is not in ${owner} hand`)
      else if (mover.board.at(move.to)) report(`${usi} drops on an occupied square`)
    } else if (!reached.has(usi.slice(0, 2))) {
      const piece = mover.board.at(Square.newByUSI(usi.slice(0, 2))!)
      if (piece?.color !== color) report(`${usi} does not start on ${owner} piece`)
      else {
        const move = mover.createMoveByUSI(usi)
        if (!move || !mover.isValidMove(move)) note(`arrow ${usi} is not a legal move in this position`)
      }
    }
    reached.add(targetOf(usi))
  }
}

export function checkBoard(board: SheetBoard, texts: Text[], where: string, report: Report, tone?: 'good' | 'bad') {
  const fail = (field: string, message: string) => report.error(`${where}.${field}`, message)
  const note = (field: string, message: string) => report.note(`${where}.${field}`, message)
  for (const field of Object.keys(board)) if (!FIELDS.has(field)) fail(field, 'unknown field')
  const position = readPosition(board.sfen, (message) => void fail('sfen', message))
  if (!position) return
  const inside = insideCrop(board, fail, (message) => note('crop', message))
  for (const field of LISTS) {
    const values = board[field]
    if (values === undefined) continue
    if (!Array.isArray(values)) {
      fail(field, 'must be a list')
      return
    }
    const isArrow = field === 'arrows' || field === 'theirs'
    for (const usi of values) {
      if (!(isArrow ? isMove(usi) : /^[1-9][a-i]$/.test(usi))) {
        fail(field, `"${usi}" is not a USI ${isArrow ? 'move' : 'square'}`)
        return
      }
      const cut = (isArrow ? squaresOf(usi) : [usi]).find((square) => !inside(square))
      if (cut) fail(field, isArrow ? `${usi} touches ${cut}, which the crop cuts off` : `the crop cuts off ${cut}`)
    }
  }
  const learner = board.flip ? Color.WHITE : Color.BLACK
  const arrows = (field: 'arrows' | 'theirs', color: Color, owner: string) =>
    checkArrows(
      position,
      board[field] ?? [],
      color,
      owner,
      (message) => fail(field, message),
      (message) => note(field, message),
    )
  arrows('arrows', learner, "the learner's")
  arrows('theirs', reverseColor(learner), "the opponent's")
  const claim = tone === 'bad' ? null : mateClaim(texts)
  if (board.also && board.answer === undefined) fail('also', 'needs an answer')
  if (board.answer === undefined) {
    const verdict = claim ? judgePicture(position, [...(board.arrows ?? []), ...(board.theirs ?? [])]) : null
    if (verdict?.level === 'note') note('sfen', verdict.message)
    return
  }
  const usi = board.answer
  const move = isMove(usi) ? position.createMoveByUSI(usi) : null
  if (position.color !== learner)
    fail('answer', `it is the opponent's turn in the SFEN; ${board.flip ? 'with' : 'without'} flip the learner is ${board.flip ? 'w' : 'b'}`)
  if (!move || move.usi !== usi || !position.isValidMove(move)) return fail('answer', `"${usi}" is not a legal move here`)
  for (const other of board.also ?? []) {
    const second = isMove(other) ? position.createMoveByUSI(other) : null
    if (!second || other === usi || !position.isValidMove(second)) fail('also', `"${other}" is not another legal move here`)
  }
  const cut = squaresOf(usi).find((square) => !inside(square))
  if (cut) fail('answer', `${usi} touches ${cut}, which the crop cuts off`)
  if (board.arrows?.length && !board.arrows.includes(usi)) note('arrows', `the answer ${usi} is not among the arrows`)
  const verdict = claim ? judgeAnswer(position, usi, claim) : null
  if (verdict?.level === 'error') fail('answer', verdict.message)
  if (verdict?.level === 'note') note('answer', verdict.message)
  const played = position.clone()
  played.doMove(move)
  const others = movesThatMate(position).filter((other) => other !== usi)
  if (others.length && !isMate(played)) fail('answer', `${others.join(', ')} mates at once, so ${usi} is not the best move`)
  else if (others.length) note('answer', `${others.join(', ')} mates too; the recall accepts any mate in one`)
}
