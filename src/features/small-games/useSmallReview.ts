import { useId, useMemo, useState, type MouseEvent } from 'react'
import { useTranslation } from 'react-i18next'
import type { Move } from 'tsshogi'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import { smallGameAt } from '@/app/modes/lesson/finish/smallGames'
import type { Game, Mode } from '@/app/types'
import { moveGloss } from '@/app/pieces'
import { focusBoard } from '@/features/board-keys/BoardKeys'
import type { BoardArrow } from '@/rendering/Board3D'
import { pieceWord } from '@/utils/coach/names'
import { squareName } from '@/utils/notation'
import { positionOf } from '@/utils/shogi'
import { scores } from './goal'
import { turningPoint, tryMove, type Attempt } from './turningPoint'

type Practice = { game: Game; mode: Mode; hint: boolean; previous: number }

function detail(move: Move) {
  return { piece: pieceWord(move.pieceType), square: squareName(move.to), target: move.capturedPieceType ? pieceWord(move.capturedPieceType) : '' }
}

export function useSmallReview(session: BoardSession, result: 'won' | 'lost' | null, drawer: (open: boolean) => void) {
  const { t } = useTranslation()
  const { mode, game, cursor, userSide, sfens, preview, setPreview, setSelection, setPromotion, setPeekFrom } = session
  const [practice, setPractice] = useState<Practice | null>(null)
  const triggerId = useId()
  const small = result && userSide === 'sente' ? smallGameAt(game.start) : undefined
  const point = useMemo(() => (small ? turningPoint(small, game.moves, sfens, result === 'won') : null), [small, game.moves, sfens, result])
  const active = !!point && practice?.game === game && practice.mode === mode && cursor === point.base && (!preview || !!preview.practice)
  const answer = useMemo(() => (active && point && preview?.step ? tryMove(point, preview.moves[0]) : null), [active, point, preview])
  if (!active && practice) {
    if (preview?.practice) setPreview(null)
    setPractice(null)
    setSelection(null)
    setPromotion(null)
    setPeekFrom(null)
  }

  if (!small || !point || !result) return null
  const { aim, base, example } = point
  const { kind, take } = small
  const last = positionOf(sfens.at(-2)!).createMoveByUSI(game.moves.at(-1)!)!
  const summary = kind === 'take' ? t(`smallGames.review.reason.${result}`, { ...detail(last), take }) : t(`smallGames.review.${result}.race`, detail(last))
  const label = t(result === 'won' ? 'smallGames.review.yourWin' : aim === 'opponent' ? 'smallGames.review.theirWin' : 'smallGames.review.choice', {
    ply: base + 1,
  })

  const clear = () => {
    session.exitPreview()
    session.setSelection(null)
    session.setPeekFrom(null)
    session.setPromotion(null)
  }
  const begin = (event: MouseEvent) => {
    clear()
    setPractice({ game, mode, hint: false, previous: cursor })
    session.setCursor(base)
    drawer(false)
    if (event.detail === 0) requestAnimationFrame(focusBoard)
  }
  const leave = (event: MouseEvent) => {
    clear()
    setPractice(null)
    session.setCursor(practice?.previous ?? game.moves.length)
    if (mode === 'analyze') drawer(true)
    if (event.detail === 0) requestAnimationFrame(() => document.getElementById(triggerId)?.focus())
  }
  const commit = (usi: string) => {
    if (!active) return false
    session.setSelection(null)
    if (!preview && tryMove(point, usi)) {
      setPractice((p) => p && { ...p, hint: false })
      session.setPreview({ base, moves: [usi], step: 1, title: '', practice: true })
    }
    return true
  }

  const explain = ({ move, result, reply }: Attempt) => {
    if (result === 'win') {
      if (!scores(small, move)) return t(aim === 'opponent' ? 'smallGames.review.lost.mate' : 'smallGames.review.won.mate')
      return t(`smallGames.review.${aim === 'opponent' ? 'lost' : 'won'}.${kind}`, { ...detail(move), take })
    }
    if (result === 'safe') return t(`smallGames.review.safe.${kind === 'take' && move.capturedPieceType ? 'took' : kind}`, detail(move))
    if (reply) return t(result === 'mate' ? 'smallGames.review.mate' : `smallGames.review.reply.${kind}`, detail(reply))
    return t(`smallGames.review.miss.${kind}`)
  }
  const arrows: BoardArrow[] = []
  if (answer?.reply) arrows.push({ usi: answer.reply.usi, color: '#c4442a' })
  else if (active && practice?.hint && !preview) arrows.push({ usi: example.usi, color: '#2f8f4e' })
  const success = answer?.result === 'safe' || answer?.result === 'win'
  const text = answer
    ? explain(answer)
    : active && practice?.hint && !preview
      ? moveGloss(point.sfen, example.usi)
      : t(`smallGames.review.${aim}.${kind}`, { count: point.needed })
  const action = preview ? t('smallGames.review.again') : t(practice?.hint ? 'smallGames.review.hide' : 'smallGames.review.show')
  const done = t(mode === 'analyze' ? 'smallGames.review.back' : 'smallGames.review.leave')
  const run = (event: MouseEvent) => {
    if (event.detail === 0) requestAnimationFrame(focusBoard)
    if (preview) return clear()
    setPractice((p) => p && { ...p, hint: !p.hint })
  }
  return {
    summary,
    label,
    triggerId,
    begin,
    active,
    commit,
    arrows,
    previous: practice?.previous ?? cursor,
    prompt: active ? { text, action, run, done, leave, success } : null,
  }
}

export type SmallReview = ReturnType<typeof useSmallReview>
