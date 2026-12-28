import type { TFunction } from 'i18next'
import type { Text } from '@/data/strategies'
import { readsNotation } from '@/app/modes/lesson/guide/notation'
import { tesujiName } from '@/app/tesuji'
import { pieceWord } from '@/utils/coach/names'
import { localizeSquares, sideMark } from '@/utils/notation'
import { pieceName } from '@/utils/pieceValues'
import { isMate, moveText, positionOf } from '@/utils/shogi'
import { isAiGame } from '@/utils/mistakes'
import { runsFar, stepsToo } from './pieces'
import { asksForWin, type MoveItem, type ReviewItem, type TapItem } from './cards'
import type { SheetReviewItem } from '@/features/sheets/recallReview'

/** Lesson questions that point back at an earlier step get words of their own here. */
let alone: Record<string, (Text & { why?: Text }) | undefined> = {}

export const loadQuestions = () =>
  import('./asks.json').then(
    (module) => {
      alone = module.default
    },
    (error) => console.warn('review questions not loaded', error),
  )

const short = (id: string) => id.replace(/^(task#)?lesson-/, '')
const say = (text: Text, lang: string) => (lang === 'ja' ? text.ja : localizeSquares(text.en))

export function answerReason(item: MoveItem, lang: string) {
  const why = alone[`${short(item.course.id)}|${item.accept[0]}`]?.why
  return why && say(why, lang)
}

export function gameName(game: string, t: TFunction) {
  if (!game) return t('myGames.oneOfYours')
  if (isAiGame(game)) return t('app.yourGameVsTheAi')
  return game === 'Imported game' ? t('review.anImportedGame') : game
}

function askedOf({ course, node }: MoveItem, lang: string) {
  const asked = node.branches.find((branch) => branch.kind === 'main' && branch.ask)
  if (!asked) return undefined
  const own = alone[`${short(course.id)}|${asked.usi}`]
  return own ? say(own, lang) : lang === 'ja' ? asked.ask : (asked.askEn ?? asked.ask)
}

function tapQuestion({ key, piece, task }: TapItem, t: TFunction, lang: string) {
  if (piece) return t(stepsToo(piece) ? 'cards.whereBoth' : runsFar(piece) ? 'cards.whereFar' : 'cards.where', { piece: pieceName(piece) })
  return say(alone[short(key)] ?? task.prompt, lang)
}

const withoutNumber = (title: string) => title.replace(/^[0-9０-９]+[\s　]+/, '')

function sheetQuestion({ card, sheet }: SheetReviewItem, t: TFunction, lang: string) {
  const { ask, title, board } = card
  if (ask) return say(ask, lang)
  if (isMate(board.sfen, board.answer)) return t('cards.mateNow')
  const side = sideMark(positionOf(board.sfen).color)
  return title ? t('cards.fromSheet', { sheet: say(sheet.title, lang), title: withoutNumber(say(title, lang)) }) : t('sheets.prompt', { side })
}

export function questionOf(item: ReviewItem, t: TFunction, lang: string): string {
  if (item.kind === 'tap') return tapQuestion(item, t, lang)
  if (item.kind === 'check') return t('isItMate.ask')
  if (item.kind === 'branch') return t('which.ask')
  if (item.kind === 'mistake' && item.mistake.trick) return t('myGames.albumAsk', { trick: tesujiName(item.mistake.trick, lang === 'ja' ? 'ja' : 'en') })
  if (item.kind === 'mistake' && item.capture) {
    if (item.capture.kind === 'loose') return t('cards.game.loose')
    if (item.capture.kind === 'trade') return t('cards.game.trade')
    const { piece, taken, promoted } = item.capture
    const values = { piece: pieceWord(piece), taken: pieceWord(taken) }
    return promoted ? t('cards.game.tookAndPromoted', { ...values, promoted: pieceWord(promoted) }) : t('cards.game.took', values)
  }
  if (item.kind === 'mistake')
    return t(asksForWin(item) ? 'cards.game.winNow' : 'review.inGameYouPlayed', {
      game: gameName(item.mistake.game, t),
      move: moveText(item.mistake.sfen, item.mistake.played),
    })
  if (item.kind === 'sheet') return sheetQuestion(item, t, lang)
  if (item.sources && readsNotation(item.course) && [...item.sources.values()].some(({ node }) => node !== item.node)) return t('cards.severalMoves')
  return askedOf(item, lang) ?? t('review.yourMoveAsPlayThe', { side: sideMark(item.course.userSide) })
}
