import { useEffect, useMemo, useRef, useState } from 'react'
import { InitialPositionSFEN } from 'tsshogi'
import { scoreWinRate, usiPosition } from '@/utils/analysis'
import { analyze, engineSupported, useEngineStatus } from '@/utils/engine'
import { courseNodeAt, goodBranches, mainBranch, quizReply, rememberReply, resolveAiStrategy, strategyReply, strip } from '@/utils/book'
import i18n from '@/utils/i18n'
import { chooseOpponentMove, playsLikeHuman, usesSearch } from '@/utils/opponentMove'
import { colorSide, otherSide, positionOf } from '@/utils/shogi'
import { STRENGTH, type SparGame } from '@/appearance/settings'
import { recordWin } from '@/data/opponents'
import type { LessonMode } from '@/app/types'
import type { AiEnd } from '@/app/modes/spar/useSpar'
import type { BoardSession } from './useBoardSession'
import { useLatest } from './useLatest'

export type Reply = { key: string; usi: string; note?: string; source: 'book' | 'ai'; until?: number }

type Pace = (move: { book: boolean; sharp: boolean }) => number

const HOPELESS = 0.03

const pieces = (sfen: string) => sfen.split(' ')[0].replace(/[^a-zA-Z]/g, '').length

export function useOpponent(
  session: BoardSession,
  {
    lessonMode,
    halted,
    sparGame,
    pace,
    onAiEnd,
    hold = false,
  }: { lessonMode: LessonMode; halted: boolean; sparGame: SparGame; pace: Pace; onAiEnd: (end: AiEnd) => void; hold?: boolean },
) {
  const { epoch } = useEngineStatus()
  const { mode, course, nodes, atEnd, cursor, toMove, userSide, liveSfen, preview, play, gameOver, game, sfens } = session
  const spar = mode === 'spar'
  const quiz = mode === 'lesson' && lessonMode === 'quiz'
  const end = sfens.length - 1
  const endTurn = useMemo(() => colorSide(positionOf(sfens[end]).color), [sfens, end])
  const base = spar ? sfens[end] : liveSfen
  const prev = sfens[end - 1]
  const turn = spar ? endTurn : toMove
  const [pending, setPending] = useState<Reply | null>(null)
  const paceRef = useLatest(pace)
  const endAiRef = useLatest(onAiEnd)
  const hopeless = useRef({ ply: -1, count: 0 })
  const fresh = game.moves.length === 0
  const [strategy, setStrategy] = useState(() => resolveAiStrategy(sparGame.aiStrategy, otherSide(userSide)))
  useEffect(() => {
    if (fresh) setStrategy(resolveAiStrategy(sparGame.aiStrategy, otherSide(userSide)))
  }, [fresh, game.start, sparGame.aiStrategy, userSide])

  useEffect(() => {
    if ((spar && !atEnd) || (mode !== 'lesson' && !spar) || (mode === 'lesson' && !course) || turn === userSide || halted || gameOver) return
    let cancelled = false
    const controller = new AbortController()
    const started = performance.now()
    const sharp = positionOf(base).checked || (!!prev && pieces(base) < pieces(prev))
    const landAt = (book: boolean) => started + paceRef.current({ book, sharp })
    const book = (() => {
      if (mode !== 'lesson') return undefined
      if (!quiz || !course) return mainBranch(nodes?.get(strip(base)))
      const node = courseNodeAt(course, game.moves.slice(0, cursor), base, i18n.language)
      return goodBranches(node).find((branch) => branch.usi === game.moves[cursor]) ?? quizReply(course, node)
    })()
    const run = async () => {
      if (book) return setPending({ key: base, usi: book.usi, note: book.note, source: 'book' })
      const level = STRENGTH[sparGame.opponent]
      const planned =
        spar && strategy && game.moves.length < level.bookPlies ? await strategyReply(strategy, otherSide(userSide), base, game.moves.length) : undefined
      if (cancelled) return
      if (planned) return setPending({ key: base, usi: planned.usi, note: planned.note, source: 'book', until: landAt(true) })
      const search = usesSearch(sparGame.opponent)
      if (mode === 'lesson' || (search && !engineSupported())) return
      const result = search
        ? await analyze(usiPosition(base), {
            multipv: level.pickFrom,
            movetime: level.movetime,
            book: !!strategy && !playsLikeHuman(sparGame.opponent),
            purpose: 'playing',
            signal: controller.signal,
          })
        : undefined
      if (cancelled) return
      const best = result?.candidates[0]
      const top = best ? scoreWinRate(best.score) : 0
      const pick = chooseOpponentMove({ sfen: base, strength: sparGame.opponent, maxLoss: level.maxLoss, analysis: result, history: game.moves })
      const ply = game.moves.length
      const lost = (sparGame.opponent === 'strong' || sparGame.opponent === 'max') && !!best && top < HOPELESS
      const { ply: seen, count } = hopeless.current
      hopeless.current = !lost ? { ply: -1, count: 0 } : seen === ply ? hopeless.current : { ply, count: seen === ply - 2 ? count + 1 : 1 }
      if (pick === 'resign' || hopeless.current.count >= 3) {
        if (game.start === InitialPositionSFEN.STANDARD) recordWin(sparGame.opponent, ply)
        return endAiRef.current('resign')
      }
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
    strategy,
    halted,
    gameOver,
    epoch,
    game.start,
    game.moves,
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

  const won = spar && game.start === InitialPositionSFEN.STANDARD && atEnd && !preview && gameOver && turn !== userSide
  useEffect(() => {
    if (won) recordWin(sparGame.opponent, game.moves.length)
  }, [won, sparGame.opponent, game.moves.length])

  const due = !halted && !gameOver && !preview && pending && pending.key === base && (mode === 'lesson' || spar) && turn !== userSide ? pending : null
  const reply = due && (atEnd || mode === 'lesson') ? due : null

  const playRef = useLatest(play)
  const endRef = useLatest(end)
  const armed = atEnd
  useEffect(() => {
    if (!due || !armed || (spar && hold) || session.visualMoving || (mode === 'lesson' && lessonMode === 'study')) return
    const wait = spar ? Math.max(0, (due.until ?? 0) - performance.now()) : 1000
    const timer = setTimeout(() => (spar ? playRef.current(due.usi, endRef.current) : playRef.current(due.usi)), wait)
    return () => clearTimeout(timer)
  }, [due, armed, spar, hold, mode, lessonMode, playRef, endRef, session.visualMoving])

  return { reply, forget: () => setPending(null), land: () => due && spar && playRef.current(due.usi, endRef.current) }
}
