import { useMemo, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Color, PieceType, Square } from 'tsshogi'
import { colorSide, legalTargets, promotionOptions } from '@/utils/shogi'
import { sideMark } from '@/utils/notation'
import type { LessonMode } from '@/app/types'
import type { BoardSession } from './useBoardSession'
import type { Mistakes } from './useMistake'
import { whyNot } from './whyNot'

type BoardInputDeps = {
  mistakes: Mistakes
  commit: (usi: string) => void
  lessonMode: LessonMode
  halted: boolean
  counting: boolean
  setNudge: (text: string | null) => void
}

export function useBoardInput(session: BoardSession, { mistakes, commit, lessonMode, halted, counting, setNudge }: BoardInputDeps) {
  const { t, i18n } = useTranslation()
  const refused = useRef('')
  const {
    mode,
    course,
    preview,
    atEnd,
    selection,
    setSelection,
    position,
    sfen,
    peekFrom,
    setPeekFrom,
    setPreview,
    setPlaying,
    userTurn,
    setPromotion,
    gameOver,
    userSide,
    visualMoving,
    trial,
  } = session
  const canMove = (userTurn && !(mode === 'spar' && halted)) || (mode === 'lesson' && !!course && lessonMode === 'study' && !preview)
  const targets = useMemo(() => (selection && selection.color === position.color ? legalTargets(position, selection.from) : []), [selection, position])
  const picking = mode === 'lesson' && !course
  const waiting = (color: Color) => mode === 'spar' && !userTurn && !halted && !gameOver && colorSide(color) === userSide
  const premove = (from: Square | PieceType, color: Color) => {
    setPeekFrom(null)
    if (!atEnd) return setSelection(null)
    setSelection({ from, color })
    setNudge(t('app.theAiIsThinking'))
  }
  const dropStaleMistake = () => {
    if (mistakes.mistake && !preview) mistakes.setMistake(null)
  }

  /** Says why the piece cannot go there. In a lesson it stays in the hand, and the same square tapped twice lets go. */
  const refuse = (from: Square | PieceType, to: Square) => {
    refused.current = mode === 'lesson' ? to.usi : ''
    if (mode !== 'lesson') setSelection(null)
    setNudge(whyNot(t, i18n.language, position, sfen, from, to))
  }

  const attempt = (from: Square | PieceType, to: Square) => {
    const options = promotionOptions(position, from, to)
    if (options.length === 0) {
      if (from instanceof Square && from.equals(to)) return setSelection(null)
      return refuse(from, to)
    }
    if (options.length === 1) return commit(options[0].usi)
    setPromotion(options)
  }

  /** With the control map on, a tap only counts a square. Dragging a piece still plays it. */
  const count = (square: Square) => {
    const reaches =
      canMove && peekFrom && position.board.at(peekFrom)?.color === position.color && legalTargets(position, peekFrom).some((to) => to.equals(square))
    if (reaches) setNudge(t('menus.closeToPlay'))
    setSelection(null)
    setPeekFrom(peekFrom?.equals(square) ? null : square)
  }

  const onSquare = (square: Square) => {
    if (visualMoving) return
    if (trial) return trial.onSquare(square)
    setPlaying(false)
    setNudge(null)
    if (preview) return setPreview(null)
    if (!atEnd && (mode === 'tsume' || mode === 'drill')) return
    if (counting) return count(square)
    if (selection && targets.some((sq) => sq.equals(square))) return attempt(selection.from, square)
    const piece = position.board.at(square)
    const again = refused.current === square.usi
    refused.current = ''
    if (selection && canMove && !again && selection.color === position.color && piece?.color !== selection.color) return refuse(selection.from, square)
    if (picking) return setPeekFrom(piece && !(peekFrom && peekFrom.equals(square)) ? square : null)
    if (selection?.from instanceof Square && selection.from.equals(square)) return setSelection(null)
    if (piece && piece.color === position.color && canMove) {
      setPeekFrom(null)
      dropStaleMistake()
      return setSelection({ from: square, color: piece.color })
    }
    if (piece && waiting(piece.color)) return premove(square, piece.color)
    setSelection(null)
    if (piece && piece.color !== position.color && (mode === 'drill' || mode === 'tsume' || (mode === 'lesson' && lessonMode === 'quiz')) && userTurn) {
      setNudge(t('app.thatIsTheOpponentS', { side: sideMark(position.color) }))
      return
    }
    setPeekFrom(peekFrom && peekFrom.equals(square) ? null : square)
  }

  const onHand = (color: Color, type: PieceType) => {
    if (visualMoving || trial) return
    if (preview) return setPreview(null)
    if (picking) return
    if (counting) return setNudge(t('menus.closeToPlay'))
    if (waiting(color)) {
      setPlaying(false)
      if (atEnd && selection && !(selection.from instanceof Square) && selection.from === type) return setSelection(null)
      return premove(type, color)
    }
    if (color !== position.color || !canMove) return
    setPlaying(false)
    setPeekFrom(null)
    if (selection && !(selection.from instanceof Square) && selection.from === type) return setSelection(null)
    dropStaleMistake()
    setSelection({ from: type, color })
  }

  const onDrop = (from: Square | PieceType, to: Square) => {
    if (visualMoving) return
    if (trial) return trial.onSquare(to, from)
    if (preview) return setPreview(null)
    if (picking || !canMove) return setSelection(null)
    setPlaying(false)
    setPeekFrom(null)
    attempt(from, to)
  }

  const cancelPromotion = () => {
    setPromotion(null)
    setSelection(null)
  }

  return { targets, canMove, onSquare, onHand, onDrop, cancelPromotion }
}
