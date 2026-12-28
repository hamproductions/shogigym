import { useTranslation } from 'react-i18next'
import { Flex } from 'styled-system/jsx'
import { Icon } from '@/app/icons'
import { Button } from '@/app/ui/Button'
import { YourGames } from '@/app/modes/drill/YourGames'
import { PanelContent } from '@/app/panels/panels.styles'
import { focusBoard } from '@/features/board-keys/BoardKeys'
import { PasteGame } from './PasteGame'
import type { AnalyzeGames } from './useAnalyzeGames'

type Props = {
  games: AnalyzeGames
  onPlay: () => void
  onOpen: () => void
  onTrends: () => void
  onExplore: () => void
}

export function GameLibrary({ games, onPlay, onOpen, onTrends, onExplore }: Props) {
  const { t } = useTranslation()
  return (
    <PanelContent className="app-panel-body" role="region" aria-label={t('nav.games')}>
      <YourGames onOpen={games.openSlot} onPlay={onPlay} />
      <PasteGame onImport={games.importGame} />
      <Flex gap="2" flexWrap="wrap">
        <Button minH="11" variant="ghost" onClick={onOpen} title={t('rail.openTitle')}>
          <Icon name="import" size={16} />
          {t('rail.open')}
        </Button>
        <Button minH="11" variant="ghost" onClick={onTrends} title={t('insights.railTitle')}>
          <Icon name="trends" size={16} />
          {t('insights.rail')}
        </Button>
        <Button
          id="explore-board"
          minH="11"
          variant="ghost"
          onClick={(event) => {
            onExplore()
            if (event.detail === 0) requestAnimationFrame(focusBoard)
          }}
        >
          {t('myGames.explore')} ›
        </Button>
      </Flex>
    </PanelContent>
  )
}
