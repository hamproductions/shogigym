import { Welcome } from '@/app/modes/welcome/Welcome'
import type { AppModes } from './useModes'

type AppWelcomeProps = { modes: AppModes; lookAround: () => void }

export function AppWelcome({ modes, lookAround }: AppWelcomeProps) {
  const { layout, levels, training } = modes
  return (
    <Welcome
      place={layout.compact ? 'sheet' : 'panel'}
      onNew={() => {
        levels.setLevel('new')
        training.request()
      }}
      onKnow={() => {
        levels.setLevel('rules')
        training.request()
      }}
      onMore={levels.openGuide}
      onClose={lookAround}
    />
  )
}
