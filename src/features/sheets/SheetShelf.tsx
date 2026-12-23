import { useTranslation } from 'react-i18next'
import { Box, Flex, styled } from 'styled-system/jsx'
import { Icon } from '@/app/icons'
import { Muted } from '@/app/panels/panels.styles'
import { MiniBoard } from './MiniBoard'
import { SheetStatus } from './SheetStatus'
import { BlockTitle, CardText, CardTitle, PictureButton, PictureGrid, SheetTitle } from './sheets.styles'
import { useSheetMarks } from './sheetMarks'
import { useSheetIndex, useText } from './useSheets'
import type { SheetEntry, SheetGroup } from './types'

const GROUPS: { id: SheetGroup; label: string }[] = [
  { id: 'start', label: 'sheets.groupStart' },
  { id: 'tactics', label: 'sheets.groupTactics' },
  { id: 'mates', label: 'sheets.groupMates' },
  { id: 'castles', label: 'sheets.groupCastles' },
  { id: 'openings', label: 'sheets.groupOpenings' },
]

function Cover({ entry, seen, onOpen }: { entry: SheetEntry; seen: boolean; onOpen: (id: string) => void }) {
  const { t } = useTranslation()
  const words = useText()
  return (
    <li>
      <PictureButton onClick={() => onOpen(entry.id)}>
        {entry.cover && (
          <Box aria-hidden="true" w="100%">
            <MiniBoard board={entry.cover} label="" />
          </Box>
        )}
        <CardTitle>{words(entry.title)}</CardTitle>
        <CardText>{words(entry.remember)}</CardText>
        {seen && (
          <Flex mt="auto" align="center" gap="1" color="success" fontSize="xs">
            <Icon name="check" size={14} />
            {t('sheets.seen')}
          </Flex>
        )}
      </PictureButton>
    </li>
  )
}

export function SheetShelf({ onOpen }: { onOpen: (id: string) => void }) {
  const { t } = useTranslation()
  const { value: entries, failed, retry } = useSheetIndex()
  const { pinned, seen } = useSheetMarks()
  const shelves = entries && [
    { id: 'pinned', label: 'sheets.pinnedGroup', items: pinned.flatMap((id) => entries.find((entry) => entry.id === id) ?? []) },
    ...GROUPS.map((group) => ({ ...group, items: entries.filter((entry) => entry.group === group.id && !pinned.includes(entry.id)) })),
  ]
  return (
    <styled.section aria-label={t('sheets.title')}>
      <SheetTitle>{t('sheets.title')}</SheetTitle>
      <Muted mt="1">{t(entries && !entries.length ? 'sheets.empty' : 'sheets.intro')}</Muted>
      {!shelves && <SheetStatus failed={failed} onRetry={retry} />}
      {shelves
        ?.filter(({ items }) => items.length > 0)
        .map(({ id, label, items }) => (
          <Box key={id}>
            <BlockTitle>{t(label)}</BlockTitle>
            <PictureGrid>
              {items.map((entry) => (
                <Cover key={entry.id} entry={entry} seen={entry.id in seen} onOpen={onOpen} />
              ))}
            </PictureGrid>
          </Box>
        ))}
    </styled.section>
  )
}
