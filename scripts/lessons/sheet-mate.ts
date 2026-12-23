import { reverseColor, type Position } from 'tsshogi'
import { HAND_ORDER, hasLegalMove, legalTargets, promotionOptions } from '../../src/utils/shogi'

const DEFAULT_PLIES = 5
const JA_CLAIM = /詰み|詰む|詰ま[すせし]|詰んで|手詰/
const EN_CLAIM = /\b(check)?mate[sd]?\b/i
const JA_OTHER = /詰めろ|詰ま(ない|ず|なく|さない|せない)|詰み(ません|ではな|じゃな|にならな|にはならな|を防|を受|をよけ|から逃|を避)/g
const EN_OTHER = /\b(no|not|isn't|avoid\w*|prevent\w*|stop\w*|threat\w*|escap\w*|without)\b[^.]{0,20}?\b(check)?mate\b|\b(check)?mate threat/gi
const PLIES: Record<string, number> = { 1: 1, 3: 3, 5: 5, 7: 7, '１': 1, '３': 3, '５': 5, '７': 7, 一: 1, 三: 3, 五: 5, 七: 7 }

export const isMate = (position: Position) => position.checked && !hasLegalMove(position)

function legalMoves(position: Position) {
  const hand = position.hand(position.color)
  const own = position.board.listNonEmptySquares().filter((square) => position.board.at(square)!.color === position.color)
  return [...own, ...HAND_ORDER.filter((type) => hand.count(type) > 0)].flatMap((from) =>
    legalTargets(position, from).flatMap((to) => promotionOptions(position, from, to)),
  )
}

const after = (position: Position, move: ReturnType<typeof legalMoves>[number]) => {
  const next = position.clone()
  next.doMove(move)
  return next
}

export const movesThatMate = (position: Position) =>
  legalMoves(position)
    .filter((move) => isMate(after(position, move)))
    .map((move) => move.usi)

function forcesMate(position: Position, plies: number, seen = new Map<string, boolean>()): boolean {
  const key = `${position.sfen}|${plies}`
  const known = seen.get(key)
  if (known !== undefined) return known
  const checks = legalMoves(position)
    .map((move) => after(position, move))
    .filter((next) => next.checked)
  const found = checks.some((next) => !hasLegalMove(next)) || (plies >= 3 && checks.some((next) => matedWithin(next, plies - 1, seen)))
  seen.set(key, found)
  return found
}

const matedWithin = (position: Position, plies: number, seen = new Map<string, boolean>()): boolean =>
  isMate(position) || (plies >= 2 && position.checked && legalMoves(position).every((reply) => forcesMate(after(position, reply), plies - 1, seen)))

export type MateClaim = { plies?: number }

export function mateClaim(texts: { ja: string; en: string }[]): MateClaim | null {
  const ja = texts.map((text) => text.ja).join('。')
  const en = texts.map((text) => text.en).join('. ')
  if (!JA_CLAIM.test(ja.replace(JA_OTHER, '')) && !EN_CLAIM.test(en.replace(EN_OTHER, ''))) return null
  return { plies: PLIES[/([1357１３５７一三五七])手詰/.exec(ja)?.[1] ?? ''] }
}

export type MateVerdict = { level: 'ok' | 'note' | 'error'; message: string }

const verdict = (level: MateVerdict['level'], message = ''): MateVerdict => ({ level, message })

function opponentMates(position: Position) {
  const passed = position.clone()
  passed.setColor(reverseColor(position.color))
  return !passed.checked && forcesMate(passed, 3)
}

function threatensMate(position: Position, usi: string) {
  const played = after(position, position.createMoveByUSI(usi)!)
  if (played.checked) return false
  played.setColor(position.color)
  return forcesMate(played, 3)
}

export function judgeAnswer(position: Position, usi: string, { plies }: MateClaim): MateVerdict {
  const played = after(position, position.createMoveByUSI(usi)!)
  if (isMate(played)) return plies && plies > 1 ? verdict('error', `the text says ${plies}手詰, but ${usi} already mates`) : verdict('ok')
  if (plies)
    return matedWithin(played, plies - 1) ? verdict('ok') : verdict('error', `the text says ${plies}手詰, but ${usi} does not force mate in ${plies} plies`)
  if (opponentMates(position)) return verdict('note', `${usi} is not mate; read as a warning about the opponent's mate, which is real`)
  if (threatensMate(position, usi)) return verdict('note', `${usi} only threatens mate (詰めろ); make sure the text says so`)
  if (matedWithin(played, DEFAULT_PLIES - 1)) return verdict('note', `${usi} forces mate within ${DEFAULT_PLIES} plies but not at once; say how long it takes`)
  return verdict('error', `the text says mate, but after ${usi} the king can still get away`)
}

export function judgePicture(position: Position, arrows: string[]): MateVerdict {
  if (isMate(position)) return verdict('ok')
  const mated = arrows.some((usi) => {
    const mover = position.clone()
    const from = usi[1] === '*' ? null : mover.board.listNonEmptySquares().find((square) => square.usi === usi.slice(0, 2))
    const color = from ? mover.board.at(from)!.color : mover.color
    mover.setColor(color)
    const move = mover.createMoveByUSI(usi)
    return !!move && mover.isValidMove(move) && isMate(after(mover, move))
  })
  return mated ? verdict('ok') : verdict('note', 'the text says mate, but neither the position nor an arrow is mate; check the claim or add an answer')
}
