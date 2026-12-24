import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { PieceType, Square } from 'tsshogi'
import { playSound } from '@/appearance/settings'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import { useLatest } from '@/app/hooks/useLatest'
import { figureMarks } from '@/app/modes/lesson/figureMarks'
import { missText, shake } from '@/app/modes/lesson/tasks/feedback'
import { taskMarks, withoutAnswers } from '@/app/modes/lesson/tasks/marks'
import { PIECE_INFO } from '@/app/pieces'
import { pieceName } from '@/utils/pieceValues'
import { positionOf, sideColor } from '@/utils/shogi'
import type { TapItem } from './cards'
import { lineTo } from './pieces'

type Miss = { square: string; text: string; rule?: string }
type Attempt = { place: string; found: string[]; slipped: boolean; miss: Miss | null }

const NO_MOVES: string[] = []

export function useTapCard(
  session: BoardSession,
  item: TapItem | null,
  { place, over, onDone }: { place: string; over: boolean; onDone: (clean: boolean) => void },
) {
  const { t, i18n } = useTranslation()
  const { liveSfen, setTrial } = session
  const [attempt, setAttempt] = useState<Attempt | null>(null)
  const { found, slipped, miss } = attempt?.place === place ? attempt : { found: NO_MOVES, slipped: false, miss: null }

  const missed = (square: Square) => {
    const position = positionOf(item!.sfen)
    const rule = item!.piece && PIECE_INFO[item!.piece].moves
    const text = item!.piece
      ? t('tasks.pieceCannotGo', { piece: pieceName(item!.piece), moves: rule })
      : missText(t, i18n.language, item!.task, position, square, sideColor(item!.side))
    setAttempt({ place, found, slipped: true, miss: { square: square.usi, text, rule } })
    playSound('wrong')
    shake('.app-board-scene')
  }

  const occupied = (square: Square) => !!item?.piece && !!positionOf(item.sfen).board.at(square)

  const press = (square: Square, from?: Square | PieceType) => {
    if (!item || over || from !== undefined || found.includes(square.usi)) return
    const { squares } = item.task
    if (occupied(square)) return
    if (!squares.includes(square.usi)) return missed(square)
    const now = [...new Set([...found, ...(item.piece ? lineTo(item, square) : [square.usi])])]
    setAttempt({ place, found: now, slipped, miss: null })
    if (now.length === squares.length) onDone(!slipped)
  }
  const pressNow = useLatest(press)
  const describeNow = useLatest(({ usi }: Square) => (found.includes(usi) ? t('tasks.padFound') : undefined))
  const takesNow = useLatest((square: Square) => !occupied(square) && !found.includes(square.usi))

  const sfens = useMemo(() => (item ? [item.sfen] : null), [item])
  useEffect(() => {
    if (!sfens) return
    setTrial({
      base: liveSfen,
      sfens,
      moves: NO_MOVES,
      onSquare: (square, from) => pressNow.current(square, from),
      describe: (square) => describeNow.current(square),
      takes: (square) => !over && takesNow.current(square),
    })
    return () => setTrial(null)
  }, [sfens, over, liveSfen, setTrial, pressNow, describeNow, takesNow])

  const marks = useMemo(() => {
    if (!item) return null
    const { task, sfen, figure } = item
    const reading = figureMarks(figure ? [withoutAnswers(figure, task.squares)] : [], sfen, false)
    const shown = {
      sfen,
      found: over ? task.squares : found,
      moved: false,
      miss: over ? null : (miss?.square ?? null),
    }
    return taskMarks(task, shown, reading)
  }, [item, over, found, miss])

  return {
    found: found.length,
    total: item?.task.squares.length ?? 0,
    miss: miss?.text,
    /** The same in two lines, for the strip on a phone. */
    missShort: miss?.rule ?? miss?.text,
    slipped,
    heat: marks?.heat ?? [],
    arrows: marks?.arrows ?? [],
  }
}

export type TapCard = ReturnType<typeof useTapCard>
