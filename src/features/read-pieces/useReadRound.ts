import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { PieceType } from 'tsshogi'
import { playSound } from '@/appearance/settings'
import { useSession } from '@/app/hooks/session'
import { useLatest } from '@/app/hooks/useLatest'
import { usePlanBoard } from '@/app/modes/lesson/usePlanBoard'
import { legalTargets, positionOf } from '@/utils/shogi'
import { keepRead, keepRound, readPieces } from './progress'
import { askAgain, boardOf, newRound, placeOf, type Question } from './round'

const LOOK_MS = 900
const MOVES = { color: 0x4f8a2a, opacity: 0.55 }
const NO_MOVES: string[] = []

type Round = { questions: Question[]; at: number; picked: PieceType | null; helped: boolean }

const begin = (withLines: boolean): Round => ({ questions: newRound(readPieces(), withLines), at: 0, picked: null, helped: false })

export function useReadRound() {
  const { i18n } = useTranslation()
  const { liveSfen, setTrial } = useSession()
  const withLines = i18n.language !== 'ja'
  const [round, setRound] = useState(() => begin(withLines))
  const { questions, at, picked, helped } = round
  const over = at >= questions.length
  const question = questions[Math.min(at, questions.length - 1)]
  const { type, lines } = question
  const right = picked === type
  const shown = lines || helped || picked !== null

  const place = useMemo(() => ({ sfen: boardOf(type), side: 'sente' as const }), [type])
  const heat = useMemo(() => (shown ? legalTargets(positionOf(boardOf(type)), placeOf(type)).map((square) => ({ square, ...MOVES })) : []), [type, shown])
  usePlanBoard(place, NO_MOVES, NO_MOVES, heat)

  const help = () => {
    if (picked === null) setRound({ ...round, helped: true })
  }
  const helpNow = useLatest(help)
  useEffect(() => {
    if (liveSfen !== place.sfen) return
    setTrial({ base: liveSfen, sfens: [liveSfen], moves: [], onSquare: () => helpNow.current() })
    return () => setTrial(null)
  }, [liveSfen, place, setTrial, helpNow])

  const next = () => {
    if (at + 1 >= questions.length) {
      keepRound()
      playSound('complete')
    }
    setRound({ ...round, at: at + 1, picked: null, helped: false })
  }
  const nextNow = useLatest(next)
  useEffect(() => {
    if (!right) return
    const timer = setTimeout(() => nextNow.current(), LOOK_MS)
    return () => clearTimeout(timer)
  }, [right, at, nextNow])

  const choose = (choice: PieceType) => {
    if (over) return
    if (picked !== null) return right ? next() : undefined
    const good = choice === type
    if (good && !shown) keepRead(type)
    playSound(good ? 'right' : 'wrong')
    setRound({ ...round, picked: choice, questions: good ? questions : askAgain(questions, at) })
  }

  return { question, at, total: questions.length, picked, right, shown, over, choose, help, next, again: () => setRound(begin(false)) }
}

export type ReadRound = ReturnType<typeof useReadRound>
