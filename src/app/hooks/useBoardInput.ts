import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Color, PieceType, Square } from 'tsshogi'
import { colorSide, legalTargets, promotionOptions } from '@/utils/shogi'
import { sideMark } from '@/utils/notation'
import { sees } from '@/app/pieces'
import type { LessonMode } from '@/app/types'
import type { BoardSession } from './useBoardSession'
import type { Mistakes } from './useMistake'

type BoardInputDeps = { mistakes: Mistakes; commit: (usi: string) => void; lessonMode: LessonMode; halted: boolean; setNudge: (text: string) => void }

export function useBoardInput(session: BoardSession, { mistakes, commit, lessonMode, halted, setNudge }: BoardInputDeps) {
  const { t } = useTranslation()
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

  const attempt = (from: Square | PieceType, to: Square) => {
    const options = promotionOptions(position, from, to)
    if (options.length === 0) return setSelection(null)
    if (options.length === 1) return commit(options[0].usi)
    setPromotion(options)
  }

  const onSquare = (square: Square) => {
    if (visualMoving) return
    if (trial) return trial.onSquare(square)
    setPlaying(false)
    if (preview) return setPreview(null)
    if (!atEnd && (mode === 'tsume' || mode === 'drill')) return
    if (selection && targets.some((sq) => sq.equals(square))) return attempt(selection.from, square)
    const piece = position.board.at(square)
    if (
      selection?.from instanceof Square &&
      piece?.color !== selection.color &&
      !waiting(selection.color) &&
      sees(sfen, selection.from).some((sq) => sq.equals(square))
    ) {
      setSelection(null)
      setNudge(position.board.at(selection.from)?.type === PieceType.KING ? t('app.yourKingCannotGoThere') : t('app.thatMoveWouldLeaveYour'))
      return
    }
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
