import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Color, Square, type PieceType } from 'tsshogi'
import { playSound } from '@/appearance/settings'
import { useSession } from '@/app/hooks/session'
import { useLatest } from '@/app/hooks/useLatest'
import { scrollPanelTop } from '@/app/hooks/useLayout'
import { usePlanBoard } from '@/app/modes/lesson/usePlanBoard'
import { afterMove, begin, isFinished, keepAttempt, pieceOn, resumeAttempt, takeBack } from './attempt'
import type { Castle } from './castles'
import { castleMarks } from './marks'
import { homeSquares, inTheWay, lanceTooFar, START } from './shape'
import { firstRound, keepStars, type Round } from './stars'

const PLACE = { sfen: START, side: 'sente' as const }
const NO_MOVES: string[] = []

export function useCastleBuild(castle: Castle, name: string) {
  const { t } = useTranslation()
  const { liveSfen, selection, setSelection, registerTrial, setSourceMarks } = useSession()
  const [attempt, setAttempt] = useState(() => resumeAttempt(castle) ?? begin(castle, firstRound(castle)))
  usePlanBoard(PLACE)

  const { round, sfens, moves, ways, looked, picture, note, before } = attempt
  const sfen = sfens.at(-1)!
  const shape = Object.keys(castle.shape)
  const home = useMemo(() => homeSquares(castle, sfen), [castle, sfen])
  const done = isFinished(castle, sfen)
  const way = round === 1 && !done ? ways.at(-1) : NO_MOVES
  const stars = round > 1 && looked ? round - 1 : round
  const known = useMemo(() => (round < 3 ? home : home.filter((usi) => moves.some((move) => move.endsWith(usi)))), [round, home, moves])
  const glowing = round === 2 ? shape.filter((usi) => !home.includes(usi)) : NO_MOVES

  useEffect(() => keepAttempt(castle, attempt), [castle, attempt])

  const put = (from: Square, to: Square) => {
    const next = afterMove(castle, attempt, from, to)
    setAttempt(next)
    if (next.moves === moves) return
    const complete = isFinished(castle, next.sfens.at(-1)!)
    if (complete) keepStars(castle, stars)
    if (next.note?.kind === 'arrived') playSound(complete ? 'complete' : 'right')
    setSelection(null)
  }

  const press = (square: Square, dragged?: Square | PieceType) => {
    if (done) return
    const held = dragged instanceof Square ? dragged : selection?.from instanceof Square ? selection.from : null
    const own = pieceOn(sfen, square)?.color === Color.BLACK
    if (held?.equals(square)) return dragged ? undefined : setSelection(null)
    if (own && !dragged) {
      setAttempt({ ...attempt, note: null })
      return setSelection({ from: square, color: Color.BLACK })
    }
    if (held) put(held, square)
  }
  const pressNow = useLatest(press)
  const describeNow = useLatest(({ usi }: Square) => {
    if (known.includes(usi)) return t('castles.padHome')
    return round < 3 && usi in castle.shape ? t('castles.padGoal') : undefined
  })

  useEffect(() => {
    return registerTrial({
      base: liveSfen,
      sfens,
      moves,
      onSquare: (square, from) => pressNow.current(square, from),
      describe: (square) => describeNow.current(square),
      takes: () => !done,
      free: true,
    })
  }, [liveSfen, sfens, moves, done, registerTrial, pressNow, describeNow])
  useEffect(() => () => setSelection(null), [setSelection])

  const goals = glowing.join()
  useEffect(() => {
    const marks = castleMarks({ castle, name, sfen, made: moves.length, home: known, glowing: goals ? goals.split(',') : [], way: way ?? [], done })
    setSourceMarks(marks)
    return () => setSourceMarks((current) => (current === marks ? null : current))
  }, [castle, name, sfen, moves, known, goals, way, done, liveSfen, setSourceMarks])

  const start = (next: Round) => {
    setSelection(null)
    setAttempt(begin(castle, next))
    scrollPanelTop()
  }

  return {
    round,
    sfen,
    moves: moves.length,
    home,
    total: shape.length,
    done,
    looked,
    picture,
    note,
    stars,
    better: stars > before,
    glowing,
    next: way?.[0],
    lost: way === undefined,
    lanceLost: !done && lanceTooFar(castle, sfen),
    wrong: round === 2 && !done ? inTheWay(castle, sfen) : undefined,
    start,
    undo: () => {
      setSelection(null)
      setAttempt(takeBack(attempt))
    },
    restart: () => start(round),
    look: () => setAttempt({ ...attempt, picture: !picture, looked: true }),
  }
}

export type CastleBuild = ReturnType<typeof useCastleBuild>
