import type { Spar } from '@/app/modes/spar/useSpar'
import { useSession } from '@/app/hooks/session'
import { Hint } from './Hint'

export function BoardHints({ spar, lessonDone }: { spar: Spar; lessonDone: boolean }) {
  const { mode, course, sfen, userSide, userTurn, selection, promotion } = useSession()
  const inHand = (userSide === 'sente' ? /[A-Z]/ : /[a-z]/).test(sfen.split(' ')[2])
  return (
    <>
      <Hint id="promote" when={!!promotion} />
      <Hint id="takeBack" when={mode === 'spar' && spar.erred} />
      <Hint id="hand" when={inHand && (mode === 'spar' || (mode === 'lesson' && !!course))} />
      <Hint id="sheets" when={mode === 'lesson' && lessonDone} />
      <Hint id="tapPiece" when={mode === 'lesson' && !!course && userTurn && !selection} />
    </>
  )
}
