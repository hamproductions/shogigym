import { useEffect, useState } from 'react'
import type { Spar } from '@/app/modes/spar/useSpar'
import { useSession } from '@/app/hooks/session'
import { finishedChapters } from '@/data/curriculum'
import type { MessageKind } from '@/utils/coach/message'
import { Hint } from './Hint'
import { closeHint, useActiveHint, type HintId } from './hints'

const URGENT: MessageKind[] = ['check', 'mate', 'chance', 'danger']

const ONE_MOVE: (HintId | null)[] = ['teachMe', 'hand']

/** A tip has been read once the learner has made another move. */
function useTipsEnd(moves: number) {
  const active = useActiveHint()
  const [tip, setTip] = useState({ active, at: moves })
  if (tip.active !== active || moves < tip.at) setTip({ active, at: moves })
  const read = ONE_MOVE.includes(active) && tip.active === active && moves >= tip.at + 2
  useEffect(() => {
    if (read) closeHint()
  }, [read])
}

type BoardHintsProps = { spar: Spar; coachSays?: MessageKind; lessonDone: boolean; onTeach: () => void }

export function BoardHints({ spar, coachSays, lessonDone, onTeach }: BoardHintsProps) {
  const { mode, course, game, position, atEnd, sfen, userSide, userTurn, selection, promotion } = useSession()
  const moves = game.moves.length
  useTipsEnd(moves)
  const free = !(mode === 'spar' && (!atEnd || position.checked || spar.over || (coachSays && URGENT.includes(coachSays))))
  const inHand = (userSide === 'sente' ? /[A-Z]/ : /[a-z]/).test(sfen.split(' ')[2])
  const untaught = mode === 'spar' && !spar.origin && moves > 0 && !finishedChapters().size
  return (
    <>
      <Hint id="teachMe" when={untaught && free} act={onTeach} />
      <Hint id="promote" when={!!promotion} />
      <Hint id="takeBack" when={mode === 'spar' && spar.erred} />
      <Hint id="hand" when={inHand && free && ((mode === 'spar' && moves > 0) || (mode === 'lesson' && !!course))} />
      <Hint id="sheets" when={mode === 'lesson' && lessonDone} />
      <Hint id="tapPiece" when={mode === 'lesson' && !!course && userTurn && !selection} />
    </>
  )
}
