import { InitialPositionSFEN } from 'tsshogi'
import type { useBoardInput } from '@/app/hooks/useBoardInput'
import { lazyWindow } from '@/app/ui/lazyWindow'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import type { AppModes } from './useModes'
import type { Windows } from './useWindows'

const CameraPanel = lazyWindow(() => import('@/features/camera/CameraPanel').then((m) => ({ default: m.CameraPanel })))

type AppCameraProps = {
  session: BoardSession
  modes: AppModes
  input: ReturnType<typeof useBoardInput>
  windows: Windows
  commit: (usi: string) => void
  docked: boolean
}

export function AppCamera({ session, modes, input, windows, commit, docked }: AppCameraProps) {
  const { mode, sfen, game, userSide, cursor } = session
  const { opponent, spar, load } = modes
  const { setCameraLive, setCameraOpen } = windows
  return (
    <CameraPanel
      live={mode === 'spar' ? session.sfens[session.sfens.length - 1] : sfen}
      line={session.sfens}
      moves={game.moves}
      userSide={userSide}
      opponent={mode === 'spar'}
      reply={mode === 'spar' ? opponent.reply?.usi : undefined}
      land={opponent.land}
      onLive={setCameraLive}
      canMove={input.canMove && !session.visualMoving && !session.promotion}
      busy={session.visualMoving}
      over={session.gameOver || (mode === 'spar' && spar.over)}
      commit={commit}
      undo={() => (mode === 'spar' ? spar.takeBack() : session.setCursor(Math.max(0, cursor - 1)))}
      promote={(from, to) => input.onDrop(from, to)}
      fresh={() => load(InitialPositionSFEN.STANDARD, 'sente', 'analyze', null)}
      onClose={() => setCameraOpen(false)}
      docked={docked}
    />
  )
}
