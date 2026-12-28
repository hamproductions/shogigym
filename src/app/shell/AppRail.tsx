import { useSession } from '@/app/hooks/session'
import { Rail } from '@/app/rail/Rail'
import { SNAPSHOT_NAME } from '@/utils/events'
import type { AppModes } from './useModes'
import type { Windows } from './useWindows'

type Props = { modes: AppModes; windows: Windows; choosing: boolean; askGames: () => void; openReport?: () => void }

export function AppRail({ modes, windows, choosing, askGames, openReport }: Props) {
  const { mode, cursor } = useSession()
  const { recall, training, enterMode, layout, view, levels } = modes
  const { showSettings, setShowSettings, setPalette, setShowTrends, cameraOpen, setCameraOpen } = windows
  return (
    <Rail
      mode={recall.active ? 'lesson' : mode}
      training={{ on: !!training.active && !choosing, start: training.request, ...training.total }}
      onMode={(next) => {
        training.end()
        enterMode(next)
        if (next === 'analyze') {
          modes.gameList.back()
          askGames()
        }
      }}
      compact={layout.compact}
      view={view}
      settingsOpen={!!showSettings}
      onSettings={() => setShowSettings('general')}
      onRoom={() => setShowSettings('board')}
      onPalette={() => setPalette(true)}
      onTrends={() => setShowTrends(true)}
      camera={{ on: cameraOpen, toggle: () => setCameraOpen((v) => !v) }}
      onReport={openReport}
      onGuide={levels.openGuide}
      snapshotName={`${SNAPSHOT_NAME}-${mode}-${cursor}`}
    />
  )
}
