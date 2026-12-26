import { useEffect, useMemo, useRef, useState } from 'react'
import { InitialPositionSFEN } from 'tsshogi'
import { scoreWinRate, usiGame, usiPosition } from '@/utils/analysis'
import { analyze, engineSupported, useEngineStatus } from '@/utils/engine'
import { courseNodeAt, goodBranches, mainBranch, quizReply, rememberReply, strip } from '@/utils/book'
import i18n from '@/utils/i18n'
import { afterLanding } from '@/utils/landings'
import { chooseOpponentMove, playsLikeHuman, usesSearch } from '@/utils/opponentMove'
import { colorSide, positionOf } from '@/utils/shogi'
import { within } from '@/utils/within'
import { STRENGTH } from '@/appearance/settings'
import { rivalOf } from '@/data/opponents'
import { openingMove } from '@/features/opponents/openingMove'
import { goalMove, type Objective } from '@/features/small-games/goal'
import type { LessonMode } from '@/app/types'
import type { SparConfig } from '@/app/modes/spar/game'
import type { AiEnd } from '@/app/modes/spar/useSpar'
import { roundReply, useRound } from '@/app/modes/lesson/offbook/round'
import type { BoardSession } from './useBoardSession'
import { useLatest } from './useLatest'

export type Reply = { key: string; usi: string; note?: string; source: 'book' | 'ai'; until?: number }

type Pace = (move: { book: boolean; sharp: boolean }) => number

const HOPELESS = 0.03
const PATIENCE = 5000

const pieces = (sfen: string) => sfen.split(' ')[0].replace(/[^a-zA-Z]/g, '').length

export function useOpponent(
  session: BoardSession,
  {
    lessonMode,
    halted,
    sparGame,
    small,
    taken,
    pace,
    onAiEnd,
    hold = false,
  }: {
    lessonMode: LessonMode
    halted: boolean
    sparGame: SparConfig
    small?: Objective
    taken: number
    pace: Pace
    onAiEnd: (end: AiEnd) => void
    hold?: boolean
  },
) {
  const { epoch } = useEngineStatus()
  const { mode, course, nodes, atEnd, cursor, toMove, userSide, liveSfen, preview, play, gameOver, game, sfens } = session
  const spar = mode === 'spar'
  const quiz = mode === 'lesson' && lessonMode === 'quiz'
  const played = useMemo(() => game.moves.slice(0, cursor), [game.moves, cursor])
  const round = useRound(quiz ? course : null, played)
  const end = sfens.length - 1
  const endTurn = useMemo(() => colorSide(positionOf(sfens[end]).color), [sfens, end])
  const base = spar ? sfens[end] : liveSfen
  const prev = sfens[end - 1]
  const turn = spar ? endTurn : toMove
  const [pending, setPending] = useState<Reply | null>(null)
  const paceRef = useLatest(pace)
  const endAiRef = useLatest(onAiEnd)
  const hopeless = useRef({ ply: -1, count: 0 })
  const strategy = sparGame.opening
  const habits = rivalOf(sparGame)?.habits

  useEffect(() => {
    if (
      (spar && !atEnd) ||
      (mode !== 'lesson' && !spar) ||
      (mode === 'lesson' && !course) ||
      turn === userSide ||
      halted ||
      (spar && strategy === undefined) ||
      gameOver ||
      round?.over
    )
      return
    let cancelled = false
    const controller = new AbortController()
    const started = performance.now()
    const sharp = positionOf(base).checked || (!!prev && pieces(base) < pieces(prev))
    const landAt = (book: boolean) => started + paceRef.current({ book, sharp })
    const book = (() => {
      if (mode !== 'lesson') return undefined
      if (!quiz || !course) return mainBranch(nodes?.get(strip(base)))
      const node = courseNodeAt(course, played, base, i18n.language)
      return (
        goodBranches(node).find((branch) => branch.usi === game.moves[cursor]) ??
        (round ? roundReply(round.path, course, node, played) : quizReply(course, node))
      )
    })()
    const run = async () => {
      if (book) return setPending({ key: base, usi: book.usi, note: book.note, source: 'book' })
      const finish = spar && small && goalMove(base, small, taken, sparGame.opponent, habits)
      if (finish) return setPending({ key: base, usi: finish, source: 'ai', until: landAt(false) })
      const level = STRENGTH[sparGame.opponent]
      const human = playsLikeHuman(sparGame.opponent)
      const evaluate = (sfen: string, movetime: number) => analyze(usiPosition(sfen), { multipv: 1, movetime, purpose: 'playing', signal: controller.signal })
      const planned =
        spar && strategy
          ? await openingMove({
              strategy,
              sfen: base,
              history: game.moves,
              bookPlies: level.bookPlies,
              planned: game.start === InitialPositionSFEN.STANDARD,
              evaluate: human || !engineSupported() ? undefined : evaluate,
            })
          : undefined
      if (cancelled) return
      if (planned) return setPending({ key: base, usi: planned.usi, note: planned.note, source: 'book', until: landAt(true) })
      if (mode === 'lesson' || (!human && !engineSupported())) return
      const think = () =>
        analyze(usiGame(game.start, game.moves), {
          multipv: level.pickFrom,
          movetime: level.movetime,
          book: !!strategy && !human,
          purpose: 'playing',
          signal: controller.signal,
        })
      const result = !human ? await think() : usesSearch(sparGame.opponent, habits) && engineSupported() ? await within(PATIENCE, think()) : undefined
      if (cancelled) return
      const best = result?.candidates[0]
      const top = best ? scoreWinRate(best.score) : 0
      const pick = chooseOpponentMove({
        sfen: base,
        strength: sparGame.opponent,
        maxLoss: level.maxLoss,
        habits,
        analysis: result,
        history: game.moves,
      })
      const ply = game.moves.length
      const lost = (sparGame.opponent === 'strong' || sparGame.opponent === 'max') && !!best && top < HOPELESS
      const { ply: seen, count } = hopeless.current
      hopeless.current = !lost ? { ply: -1, count: 0 } : seen === ply ? hopeless.current : { ply, count: seen === ply - 2 ? count + 1 : 1 }
      if (pick === 'resign' || hopeless.current.count >= 3) return endAiRef.current('resign')
      if (pick === 'win') return endAiRef.current('declare')
      if (pick) setPending({ key: base, usi: pick, source: 'ai', until: landAt(false) })
    }
    run().catch((error) => {
      if (!cancelled) console.warn('opponent analysis failed', error)
    })
    return () => {
      cancelled = true
      controller.abort()
    }
  }, [
    mode,
    spar,
    quiz,
    atEnd,
    cursor,
    turn,
    userSide,
    base,
    nodes,
    course,
    sparGame.opponent,
    small,
    taken,
    strategy,
    habits,
    halted,
    gameOver,
    epoch,
    game.start,
    game.moves,
    played,
    round,
    prev,
    paceRef,
    endAiRef,
  ])

  const counted = useRef<unknown>(null)
  useEffect(() => {
    if (!quiz || !course || !atEnd || !cursor || counted.current === game) return
    if (pending?.key !== sfens[cursor - 1] || pending.usi !== game.moves[cursor - 1]) return
    counted.current = game
    rememberReply(course, courseNodeAt(course, game.moves.slice(0, -1), sfens[cursor - 1]), pending.usi)
  }, [quiz, course, atEnd, cursor, game, sfens, pending])

  const due = !halted && !gameOver && !preview && pending && pending.key === base && (mode === 'lesson' || spar) && turn !== userSide ? pending : null
  const reply = due && (atEnd || mode === 'lesson') ? due : null

  const playRef = useLatest(play)
  const endRef = useLatest(end)
  const armed = atEnd
  useEffect(() => {
    if (!due || !armed || (spar && hold) || session.visualMoving || (mode === 'lesson' && lessonMode === 'study')) return
    const wait = spar ? Math.max(0, (due.until ?? 0) - performance.now()) : 1000
    return afterLanding(wait, () => (spar ? playRef.current(due.usi, endRef.current) : playRef.current(due.usi)))
  }, [due, armed, spar, hold, mode, lessonMode, playRef, endRef, session.visualMoving])

  return { reply, forget: () => setPending(null), land: () => due && spar && playRef.current(due.usi, endRef.current) }
}
