import type { TFunction } from 'i18next'
import { coachStrip } from '@/app/modes/coachStrip'
import { isGameMode, type Mode, type Tab, type Game } from '@/app/types'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import type { Trouble } from '@/app/hooks/useEngineTrouble'
import type { Task } from '@/app/stage/PhoneTask'
import type { Coach } from '@/app/hooks/useCoach'
import type { AppModes } from './useModes'

type StripInput = { mode: Mode; game: Game; modes: AppModes; says: Coach; t: TFunction }

export function stripOf({ mode, game, modes, says, t }: StripInput) {
  const { layout, board, spar, reviewFlow, analyze, setNudge } = modes
  return layout.compact && !layout.drawer && isGameMode(mode) && board.assist && !(mode === 'spar' && spar.over)
    ? coachStrip({
        coach: says,
        flow: reviewFlow,
        empty: mode === 'analyze' && !game.moves.length,
        paste: () => {
          const openPanel = () => layout.setDrawer(true)
          const read = navigator.clipboard?.readText?.() ?? Promise.reject(new Error('no clipboard'))
          read.then((text) => {
            const error = text.trim() ? analyze.importGame(text) : t('games.clipboardEmpty')
            if (error) setNudge(error)
            openPanel()
          }, openPanel)
        },
        openPanel: () => layout.setDrawer(true),
        t,
      })
    : null
}

type PhoneTaskInput = {
  session: BoardSession
  modes: AppModes
  trouble: Trouble | null
  strip: Task | null
  games: number
  picking: boolean
  instruction: string
  setTab: (tab: Tab) => void
  t: TFunction
}

export function phoneTaskOf({ session, modes, trouble, strip, games, picking, instruction, setTab, t }: PhoneTaskInput) {
  const { mode } = session
  const { layout, levels, spar, tsume, drill, tesuji, recall, lesson, opponent } = modes
  const studyReply = lesson.waitingForReply ? opponent.reply : null
  if (modes.board.smallReview?.active || (mode === 'spar' && spar.small && spar.over && session.atEnd && !session.preview && spar.endHidden !== session.sfen))
    return null
  return (
    (layout.compact && !layout.drawer ? trouble : null) ??
    (layout.compact && !layout.drawer && games > 0
      ? { text: t('shell.gamesHere', { count: games }), action: t('shell.openGames'), run: () => (setTab('coach'), layout.setDrawer(true)) }
      : strip) ??
    (layout.compact && !layout.drawer && mode === 'spar'
      ? spar.phoneTask(() => layout.setDrawer(true), levels.level)
      : layout.compact && !layout.drawer && mode === 'tsume'
        ? tsume.task()
        : layout.compact && !layout.drawer && mode === 'drill' && drill.item
          ? drill.task()
          : layout.compact && !layout.drawer && mode === 'tesuji' && !recall.active
            ? tesuji.task()
            : layout.compact && !layout.drawer && !isGameMode(mode) && mode !== 'view' && mode !== 'tsume'
              ? {
                  text: instruction,
                  action: studyReply
                    ? t('app.playTheirMove')
                    : picking
                      ? t('app.pickALesson')
                      : mode === 'drill' && !drill.item
                        ? t('app.pickAQueue')
                        : t('app.panel'),
                  run: () => (studyReply ? session.play(studyReply.usi) : layout.setDrawer(true)),
                }
              : null)
  )
}
