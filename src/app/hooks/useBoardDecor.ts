import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Color, Square } from 'tsshogi'
import { mentionedSquares, mentionColor, MENTION_OPACITY } from '@/app/modes/lesson/figureMarks'
import { isBeginnerUnit, isStrategyUnit } from '@/app/modes/lesson/finish/beginner'
import { hasOwnRules } from '@/app/modes/lesson/finish/smallGames'
import { opponentOf } from '@/utils/coach/exchange'
import { cardText, stripText, type Tone } from '@/utils/coach/message'
import type { Coach } from './useCoach'
import { LABELS, stampColor, type MoveReview } from '@/utils/analysis'
import type { Analysis } from '@/utils/engine'
import { formationName, formationOf } from '@/utils/formation'
import { useFormationRules } from '@/utils/formationTags'
import { kingSquare, legalTargets, PIECE_CHAR, reachable, sideColor } from '@/utils/shogi'
import type { BoardArrow } from '@/rendering/Board3D'
import { EMPTY_CELL, controlHeat, controlMap, focusHeat, type ControlCell } from '@/utils/control'
import type { BookHit } from '@/utils/book'
import { isWeak } from '@/utils/mistake'
import { sideMark, squareName } from '@/utils/notation'
import { sees } from '@/app/pieces'
import type { Tesuji } from '@/app/tesuji'
import type { Level, Tab } from '@/app/types'
import type { BoardSession } from './useBoardSession'
import type { ThinkingRun } from '@/features/think-with-me/useThinking'
import { lookUp } from './whyNot'

const SHU = '#c8442f'
const REPLY_BLUE = '#8fa6d8'
const REFUTE_BLUE = '#2b6cb0'
const LANE_AMBER = '#e0a23a'
const SENTE_BLUE = '#1f7ae0'
const GOTE_RED = '#d2402a'
const TONES: Record<Tone, { color: number; opacity: number }> = {
  take: { color: 0xf0b429, opacity: 0.85 },
  danger: { color: 0xd2402a, opacity: 0.5 },
  look: { color: 0x4aa3d9, opacity: 0.6 },
}

type DecorInput = {
  thinking: ThinkingRun
  candidateMove: string | null
  coach: Coach
  speaks: 'strip' | 'card' | null
  analysis: Analysis | null
  showBest: boolean
  tab: Tab
  spoilerFree: boolean
  reviewPrompt?: string
  sparOver: boolean
  /** The learner has to name the opening, so nothing on the board or the plates may. */
  nameless: boolean
  modeArrows: BoardArrow[]
  review: MoveReview | null
  reviewAt: number
  reply: { usi: string } | null
  upcoming: string | undefined
  hoverLane: string | null
  showControl: boolean
  showEscape: boolean
  level: Level
  nudge: string | null
  checking: boolean
  tesujiNote: Tesuji | null
  bookLast: BookHit | null
}

export function useBoardDecor(session: BoardSession, input: DecorInput) {
  const { t, i18n } = useTranslation()
  useFormationRules()
  const {
    position,
    sfen,
    sfens,
    preview,
    gameOver,
    cursor,
    game,
    peekFrom,
    mode,
    course,
    userSide,
    userTurn,
    atEnd,
    ai,
    assist,
    lastMove,
    sourceMarks,
    selection,
  } = session
  const {
    analysis,
    showBest,
    tab,
    spoilerFree,
    nameless,
    modeArrows,
    review,
    reviewAt,
    reply,
    upcoming,
    hoverLane,
    showControl,
    showEscape,
    level,
    nudge,
    checking,
    tesujiNote,
    bookLast,
  } = input

  const control = useMemo(() => controlMap(sfen, position), [sfen, position])
  if (input.thinking.open) {
    const { marks } = input.thinking
    return {
      arrows: marks?.arrows ?? [],
      heat: marks?.heat ?? [],
      peekTargets: [],
      peekFrom: null,
      note: null,
      movementTip: null,
      castles: [],
      nameless: true,
      stamp: null,
      checkSquare: null,
    }
  }
  const counted = showControl ? (peekFrom ?? (selection?.from instanceof Square ? selection.from : null)) : null
  const peekSquare = !counted && peekFrom && position.board.at(peekFrom) ? peekFrom : null
  const focusSquare = counted ?? (peekFrom && !position.board.at(peekFrom) ? peekFrom : null)
  const focusCell: ControlCell | null = focusSquare ? (control.get(focusSquare.usi) ?? EMPTY_CELL) : null
  const reading =
    (mode === 'lesson' || mode === 'drill' || mode === 'spar') && !spoilerFree && !preview && sourceMarks?.at === sfen.split(' ')[0] ? sourceMarks : null
  const { message, question, hint } = input.coach
  const coaching = input.speaks && assist && !preview && !input.reviewPrompt && !spoilerFree
  const speaking = coaching ? message : null
  const threat = speaking && !hint?.arrow ? speaking.arrow : null
  const marks = coaching ? (hint?.marks ?? speaking?.marks ?? []) : []
  const readingText = !hint || input.speaks === 'card'
  const prompt = input.reviewPrompt ?? (coaching && readingText ? question : undefined)
  const mentions = prompt
    ? mentionedSquares(prompt)
    : readingText && (speaking?.kind === 'idea' || speaking?.linked)
      ? mentionedSquares(input.speaks === 'strip' ? stripText(speaking) : cardText(speaking))
      : []
  const heat = [
    ...marks.map(({ usi, tone }) => ({ square: Square.newByUSI(usi)!, ...TONES[tone] })),
    ...mentions.map((usi) => ({ square: Square.newByUSI(usi)!, color: mentionColor(mentions, usi)!, opacity: MENTION_OPACITY })),
    ...(reading?.heat ?? []),
    ...(showControl && !counted ? controlHeat(control) : []),
    ...(focusSquare && focusCell ? [focusHeat(focusSquare, focusCell)] : []),
  ]

  const arrows: BoardArrow[] = []
  const best = analysis?.candidates[0]
  if (!gameOver && ai && assist && best && showBest && !spoilerFree && ((mode === 'analyze' || mode === 'view') && tab !== 'coach' ? true : tab === 'engine')) {
    for (const c of analysis!.candidates.slice(1)) if (c.move !== best.move) arrows.push({ usi: c.move, color: SHU, dashed: true })
    arrows.push({ usi: best.move, color: SHU, label: t('app.best') })
  }
  arrows.push(...modeArrows, ...(reading?.arrows ?? []))
  if (threat && !gameOver) arrows.push({ usi: threat, color: GOTE_RED, label: t('ideas.coach.threatMark'), by: opponentOf(position.color) })
  const shown = input.candidateMove ?? (coaching ? hint?.arrow : null)
  if (shown && assist && !spoilerFree && !preview && userTurn && atEnd && !gameOver) arrows.push({ usi: shown, color: LANE_AMBER })
  if (mode !== 'spar' && assist && review && isWeak(review.label) && tab === 'coach' && review.reply && reviewAt === cursor && !preview)
    arrows.push({ usi: review.reply.move, color: REFUTE_BLUE })
  if (reply && !(mode === 'lesson' && course && isStrategyUnit(course))) arrows.push({ usi: reply.usi, color: REPLY_BLUE })
  if (preview && upcoming) arrows.push({ usi: upcoming, color: REPLY_BLUE })
  if (hoverLane && !preview && tab === 'engine') arrows.push({ usi: hoverLane, color: LANE_AMBER })
  if (focusSquare && focusCell) {
    arrows.length = 0
    for (const sq of focusCell.s) arrows.push({ usi: `${sq.usi}${focusSquare.usi}`, color: SENTE_BLUE })
    for (const sq of focusCell.g) arrows.push({ usi: `${sq.usi}${focusSquare.usi}`, color: GOTE_RED })
  }

  const enemyColor =
    mode === 'analyze' || (mode === 'lesson' && !course)
      ? position.color === Color.BLACK
        ? Color.WHITE
        : Color.BLACK
      : userSide === 'sente'
        ? Color.WHITE
        : Color.BLACK
  const enemyKing = showEscape && mode === 'tsume' ? kingSquare(sfen, enemyColor) : null
  const peekTargets = peekSquare
    ? sees(sfen, peekSquare).filter((sq) => level !== 'new' || position.board.at(sq)?.color !== position.board.at(peekSquare)?.color)
    : enemyKing
      ? reachable(sfen, enemyKing)
      : []
  const peekPiece = peekSquare ? position.board.at(peekSquare) : null
  const heldSquare = mode === 'lesson' && course && !session.trial && userTurn && selection?.from instanceof Square ? selection.from : null
  const held = level === 'new' && !peekSquare && heldSquare ? position.board.at(heldSquare) : null
  const canMove = held && heldSquare && legalTargets(position, heldSquare).length > 0
  const peekNote =
    peekSquare && peekPiece
      ? level === 'new'
        ? lookUp(t, i18n.language, peekPiece, false)
        : t('app.pieceCovers', {
            piece: `${sideMark(peekPiece.color)}${PIECE_CHAR[peekPiece.type]}`,
            square: squareName(peekSquare),
            count: peekTargets.length,
          })
      : held
        ? lookUp(t, i18n.language, held, !canMove)
        : enemyKing
          ? peekTargets.length
            ? t('app.kingEscapes', { side: sideMark(enemyColor), count: peekTargets.length })
            : t('app.theKingYouAreAttacking', { side: sideMark(enemyColor) })
          : null
  const pieceAt = (sq: Square) => `${PIECE_CHAR[position.board.at(sq)!.type]}${squareName(sq)}`
  const reach = focusCell && { yours: focusCell[userSide === 'sente' ? 's' : 'g'].length, theirs: focusCell[userSide === 'sente' ? 'g' : 's'].length }
  const focusNote =
    focusSquare && focusCell && !counted
      ? level === 'new'
        ? t(reach && reach.yours + reach.theirs ? 'miss.reach' : 'miss.reachNone', { ...reach })
        : `${squareName(focusSquare)}: ☗ ${focusCell.s.length ? focusCell.s.map(pieceAt).join(' ') : t('app.none')} · ☖ ${focusCell.g.length ? focusCell.g.map(pieceAt).join(' ') : t('app.none')}${focusCell.s.length !== focusCell.g.length ? t('app.controlsIt', { value: focusCell.s.length > focusCell.g.length ? '☗' : '☖' }) : focusCell.s.length ? t('app.contested') : ''}`
      : null
  const checkHelp =
    mode === 'spar' && !input.sparOver && !assist && position.checked && userTurn && atEnd && !gameOver && !preview ? t('app.checkYourKingIsAttacked') : null
  const note =
    nudge ??
    (checking
      ? t('app.checkingThatMove')
      : (focusNote ??
        peekNote ??
        (tesujiNote && !(mode === 'spar' && assist)
          ? t('app.tesuji2', { ja: tesujiNote.ja, en: tesujiNote.en, explain: tesujiNote.explain[i18n.language === 'ja' ? 'ja' : 'en'] })
          : checkHelp)))

  const beginner = mode === 'lesson' && !!course && isBeginnerUnit(course)
  const named =
    nameless || hasOwnRules(session.game.start)
      ? []
      : !beginner
        ? [Color.BLACK, Color.WHITE]
        : course?.setupId.startsWith('lesson-castles-')
          ? [sideColor(userSide)]
          : []
  const castles = named.flatMap((color) => {
    const f = formationOf(position, color, { sfens, moves: game.moves, cursor, detectionPreset: game.detectionPreset })
    const label = f.castle && f.castle !== '居玉' && formationName(f.castle, i18n.language)
    return label && f.squares.length ? [{ squares: f.squares, color: color === Color.BLACK ? '#b8432f' : '#2f5d9b', label }] : []
  })
  const reviewedMove = !preview && reviewAt > 0 ? game.moves[reviewAt - 1] : undefined
  const stamp = !assist
    ? null
    : review && reviewedMove
      ? { square: reviewedMove.slice(2, 4), text: LABELS[review.label].symbol, color: stampColor(LABELS[review.label].color) }
      : lastMove && bookLast && mode !== 'lesson' && !(mode === 'drill' && course && isBeginnerUnit(course))
        ? { square: lastMove.slice(2, 4), text: '本', color: stampColor(LABELS.book.color) }
        : null

  return {
    arrows,
    heat,
    peekTargets,
    peekFrom: peekSquare ?? enemyKing,
    note,
    movementTip: canMove && note === peekNote ? note : null,
    castles: reading?.castles ?? castles,
    nameless,
    stamp,
    checkSquare: position.checked ? kingSquare(sfen, position.color) : null,
  }
}
