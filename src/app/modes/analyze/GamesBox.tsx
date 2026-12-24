import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, Wrap } from 'styled-system/jsx'
import { loadGames } from '@/app/games'
import type { AiStrength } from '@/appearance/settings'
import { SavedGames } from './SavedGames'
import type { AnalyzeGames } from './useAnalyzeGames'
import { Button } from '@/app/ui/Button'
import { Badge } from '@/components/ui'
import { Muted } from '@/app/panels/panels.styles'
import { WindowGuard } from '@/app/ui/WindowGuard'
import { lazyWindow } from '@/app/ui/lazyWindow'

const ImportBox = lazyWindow(() => import('./ImportBox').then((m) => ({ default: m.ImportBox })))
const PositionEditorDialog = lazyWindow(() => import('./PositionEditor').then((m) => ({ default: m.PositionEditorDialog })))

type GamesBoxProps = { games: AnalyzeGames; level: AiStrength; browse?: boolean }

export function GamesBox({ games, level, browse = true }: GamesBoxProps) {
  const { t } = useTranslation()
  const [note, setNote] = useState<string | null>(null)
  const [editing, setEditing] = useState(false)
  const [view, setView] = useState<'none' | 'saved' | 'load'>('none')
  const current = games.slotId
  const stored = loadGames()
  const toggle = (next: 'saved' | 'load') => setView(view === next ? 'none' : next)
  return (
    <Box m="{spacing.3} 0 {spacing.3}" p="{spacing.2.5} 0 {spacing.3}" borderTop="1px solid {colors.border}" borderBottom="1px solid {colors.border}">
      <Wrap gap="2" align="center">
        <Button size="sm" onClick={() => setEditing(true)}>
          {t('positionEditor.title')}
        </Button>
        <Button
          size="sm"
          onClick={() =>
            setNote(games.saveSlot() ? (current ? t('games.savedUpdatedThisSlot') : t('games.savedToYourGames')) : t('games.couldNotSaveBrowserStorage'))
          }
        >
          {current ? t('games.saveChanges') : t('games.saveGame')}
        </Button>
        {browse && (
          <>
            <Button size="sm" on={view === 'saved'} onClick={() => toggle('saved')}>
              {t('games.savedGames')}{' '}
              <Badge asChild ml="1" px="1.5" bg="surface.3" fontSize="2xs">
                <span>{stored.length}</span>
              </Badge>
            </Button>
            <Button size="sm" on={view === 'load'} onClick={() => toggle('load')}>
              {t('games.loadAGame')}
            </Button>
          </>
        )}
        <Button
          size="sm"
          onClick={() =>
            navigator.clipboard.writeText(games.exportKif(level)).then(
              () => setNote(t('games.kifCopiedPasteItInto')),
              () => setNote(t('games.couldNotCopyToThe')),
            )
          }
        >
          {t('games.copyKif')}
        </Button>
      </Wrap>
      {note && <Muted m="{spacing.2} 0 0">{note}</Muted>}
      {editing && (
        <WindowGuard onClose={() => setEditing(false)}>
          <PositionEditorDialog games={games} onClose={() => setEditing(false)} />
        </WindowGuard>
      )}
      {view === 'saved' && <SavedGames games={games} />}
      {view === 'load' && (
        <WindowGuard>
          <ImportBox onImport={games.importGame} open />
        </WindowGuard>
      )}
    </Box>
  )
}
