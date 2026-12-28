import type { TFunction } from 'i18next'
import { Square, type PieceType } from 'tsshogi'
import type { Lang } from '@/appearance/settings'
import { seatPlace, seatQuestion, seatResult } from '@/features/switch-seats/words'
import { tesujiByName, tesujiLabel } from '@/app/tesuji'
import { sideMark } from '@/utils/notation'
import { pieceName, PIECE_VALUE } from '@/utils/pieceValues'
import { moveText, positionOf } from '@/utils/shogi'
import { gainText, landing, lookSquares, spoilerOf } from './marks'
import type { TesujiItem } from './pick'
import { pieceHint } from './pieceHint'
import { allTricks } from './firstTricks'
import { tactics } from './progress'
import { boardOf } from './round'
import { roundOver, type TesujiState } from './state'
import { haulOf } from './swap'

type Say = { t: TFunction; lang: Lang }

const join = (lang: Lang, ...parts: (string | undefined | false)[]) => parts.filter(Boolean).join(lang === 'ja' ? '' : ' ')

/** The long question fits the small boards only; on a full board the shape it describes may stand somewhere else. */
const trickTask = ({ guided, place }: TesujiState) => place!.trick[guided && place!.step === 'tiny' ? 'ask' : 'short']

export function placeText(drill: TesujiState, { t, lang }: Say) {
  const { place, swap, round } = drill
  if (drill.seat) return seatPlace(drill, t)
  if (swap) return swap.again ? t('tactics.filter.take') : t('tactics.swap.place', { at: swap.at, total: swap.total })
  if (round) return t('tactics.spot.place', { at: round.at + 1, total: round.boards.length })
  if (!place) return ''
  const { trick, step, at, total, again, back } = place
  const name = trick.name[lang]
  if (again) return t('tactics.filter.mine')
  if (back) return t('tactics.placeBack', { name })
  return step === 'picture' ? t('tactics.newTrick', { name }) : t(step === 'tiny' ? 'tactics.place' : 'tactics.placeFull', { name, at, total })
}

export function questionText(drill: TesujiState, { t, lang }: Say) {
  const { place, item, status, round } = drill
  if (drill.swap) return t('tactics.swap.ask', { piece: pieceName(positionOf(item.sfen).board.at(Square.newByUSI(landing(item.answer))!)!.type) })
  if (round) return t('tactics.spot.ask')
  if (drill.seat) return seatQuestion(drill, { t, lang })
  if (!place) return t('app.toMoveFindTheTesuji', { side: sideMark(positionOf(item.sfen).color) })
  if (status === 'picture') return place.trick.short[lang]
  if (status === 'aiming') return place.trick.aim![lang]
  if (place.step === 'picture') return place.trick.name[lang]
  return place.again && !drill.hint && status === 'asking' ? t('tactics.again') : trickTask(drill)[lang]
}

/** Says what the coloured squares of the first hint are; empty when there is nothing to colour. */
export function colouredText(item: TesujiItem, t: TFunction) {
  const { board } = positionOf(item.sfen)
  const squares = lookSquares(item)
  if (!squares.length) return ''
  return squares.every((usi) => board.at(Square.newByUSI(usi)!)) ? t('tactics.hint.pieces', { count: squares.length }) : t('tactics.hint.square')
}

export function hintText(drill: TesujiState, { t, lang }: Say) {
  const { hint, place, item, swap } = drill
  if (!hint) return ''
  if (drill.status === 'picture' && place) return `${moveText(item.sfen, item.answer)} · ${place.trick.idea[lang]}`
  if (swap) return t('tactics.hint.guards')
  if (hint > 1) return pieceHint(item.sfen, item.answer, t)
  if (drill.seat) return colouredText(item, t)
  if (!place && drill.guided) return colouredText(item, t)
  if (!place) return t('tactics.hint.trick', { name: tesujiLabel(item.tesuji!, lang), task: '' }).trim()
  if (place.again) return t('tactics.hint.trick', { name: place.trick.name[lang], task: place.trick.short[lang] })
  return colouredText(item, t) || place.trick.idea[lang]
}

export function missText({ wrong, item, spoiler, fine, status, seat }: TesujiState, { t, lang }: Say) {
  if (status === 'picture' && wrong) return t('tactics.retryExample')
  if (status === 'aiming') return wrong ? t('tactics.aim.miss') : ''
  if (!wrong || status !== 'asking') return ''
  const move = moveText(item.sfen, wrong)
  return fine ? t(seat ? 'switchSeats.fine' : 'tactics.fine', { move }) : join(lang, t('tesuji.isNotItLookAgain', { move }), spoiler)
}

const listed = (types: PieceType[], { t, lang }: Say) =>
  types.length
    ? types.map((type) => `${pieceName(type)}${lang === 'ja' ? '' : ' '}${PIECE_VALUE[type]}`).join(lang === 'ja' ? '、' : ', ')
    : t('tactics.swap.none')

export function haulText({ item }: TesujiState, played: number, say: Say) {
  const { yours, theirs } = haulOf(item.sfen, item.line!.slice(0, played))
  return say.t('tactics.swap.short', { yours: listed(yours, say), theirs: listed(theirs, say) })
}

export function swapText({ item, status, missed }: TesujiState, { t, lang }: Say) {
  if (status !== 'right') return ''
  const { yours, theirs } = haulOf(item.sfen, item.line!)
  const names = (types: PieceType[]) => types.map((type) => pieceName(type)).join(lang === 'ja' ? '・' : ' and a ')
  const verdict = !missed ? 'right' : item.take ? 'should' : 'shouldNot'
  const why = !item.take ? 'loss' : item.line!.length === 1 ? 'free' : 'gain'
  return join(lang, t(`tactics.swap.${verdict}`), t(`tactics.swap.${why}`, { yours: names(yours), theirs: names(theirs) }))
}

export function roundText({ item, round, status }: TesujiState, { t, lang }: Say) {
  const { trick, quiet } = boardOf(round!)
  const name = trick.name[lang]
  if (!quiet) return join(lang, t(status === 'right' ? 'tactics.spot.found' : 'tactics.spot.there', { name }), item.gain?.[lang])
  const spoiler = spoilerOf(item, item.answer, t)?.text ?? ''
  return t(status === 'right' ? 'tactics.spot.quietYes' : 'tactics.spot.quiet', { move: moveText(item.sfen, item.answer), spoiler })
}

export const roundScore = ({ round }: TesujiState, t: TFunction, text: 'over' | 'score' = 'over') =>
  t(`tactics.spot.${text}`, { right: round!.right, total: round!.boards.length })

export const otherText = ({ item, played }: TesujiState, { t, lang }: Say) =>
  t('tactics.alsoRight', { move: moveText(item.sfen, played!), asked: moveText(item.sfen, item.answer), name: tesujiLabel(item.tesuji!, lang) })

export function resultText(drill: TesujiState, { t, lang }: Say) {
  if (drill.swap) return swapText(drill, { t, lang })
  if (drill.round) return roundText(drill, { t, lang })
  if (drill.seat) return seatResult(drill, { t, lang })
  if (drill.played) return otherText(drill, { t, lang })
  return gainText(drill.item, lang, t) || (drill.item.tesuji ? tesujiByName(drill.item.tesuji).explain[lang] : '')
}

export function earnedText({ place }: TesujiState, { t, lang }: Say) {
  return t('tactics.earned', { name: place!.trick.name[lang], owned: tactics().owned.length, total: allTricks().length })
}

export function nextLabel(drill: TesujiState) {
  if (drill.earned) return 'tactics.nextTrick'
  if (drill.place?.step === 'picture') return 'tactics.yourTurn'
  return roundOver(drill) ? 'tactics.spot.again' : 'tesuji.next'
}

function doneText(drill: TesujiState, say: Say) {
  if (roundOver(drill)) return join(say.lang, roundScore(drill, say.t, 'score'), resultText(drill, say))
  return drill.earned ? earnedText(drill, say) : resultText(drill, say)
}

export function messageOf(drill: TesujiState, played: number, say: Say): string {
  const { status } = drill
  if (status === 'running') return drill.seat ? say.t('switchSeats.watch') : haulText(drill, played, say)
  if (status === 'right' || status === 'shown') return `${status === 'right' && !(drill.swap && drill.missed) ? '✓ ' : ''}${doneText(drill, say)}`
  const miss = missText(drill, say)
  const hint = hintText(drill, say)
  if (status === 'aiming') return join(say.lang, miss, questionText(drill, say))
  if (hint) return hint
  if (miss) return miss
  return drill.targets.length ? say.t('tactics.aim.now') : questionText(drill, say)
}
