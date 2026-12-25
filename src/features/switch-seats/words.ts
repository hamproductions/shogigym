import type { TFunction } from 'i18next'
import { Square } from 'tsshogi'
import type { Lang } from '@/appearance/settings'
import { setupOfUnit } from '@/app/path'
import type { TesujiState } from '@/app/modes/tesuji/state'
import { haulOf } from '@/app/modes/tesuji/swap'
import { named } from '@/utils/coach/names'
import { pieceName, PIECE_VALUE } from '@/utils/pieceValues'
import { applyUsi, hasLegalMove, positionOf } from '@/utils/shogi'

type Say = { t: TFunction; lang: Lang }

const endsInMate = (sfen: string, line: string[]) => {
  const position = positionOf(line.reduce((at, usi) => applyUsi(at, usi) ?? at, sfen))
  return position.checked && !hasLegalMove(position)
}

export const seatPlace = ({ seat }: TesujiState, t: TFunction) =>
  seat!.again ? t('switchSeats.name') : t('switchSeats.place', { at: seat!.at, total: seat!.total })

export function seatQuestion({ item }: TesujiState, { t, lang }: Say) {
  const setup = setupOfUnit(item.unit!)
  const title = setup ? (lang === 'ja' ? setup.ja : setup.name) : ''
  return t('switchSeats.ask', { lesson: title.split(/：|？|: |\? /)[0] })
}

export function seatLast({ item }: TesujiState, t: TFunction) {
  return t('switchSeats.last', named(positionOf(item.sfen), Square.newByUSI(item.mistake!.slice(2, 4))!))
}

/** Joins the two sides: what the move costs the learner, and what it gave them here. */
export function seatResult({ item, status }: TesujiState, { t }: Say) {
  const line = item.line!
  const did = status === 'right' ? 'took' : 'missed'
  if (endsInMate(item.sfen, line)) return t(`switchSeats.${did}.mate`)
  const [best] = haulOf(item.sfen, line).yours.toSorted((a, b) => PIECE_VALUE[b] - PIECE_VALUE[a])
  return t(`switchSeats.${did}.piece`, { piece: pieceName(best) })
}
