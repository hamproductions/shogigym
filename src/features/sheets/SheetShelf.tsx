import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { Box, Flex, styled } from 'styled-system/jsx'
import { Icon } from '@/app/icons'
import { Muted } from '@/app/panels/panels.styles'
import { CoverPicture } from './CoverPicture'
import { KnownCount } from './KnownCount'
import { SheetStatus } from './SheetStatus'
import { BlockTitle, CardText, CardTitle, PictureButton, PictureGrid, SheetTitle } from './sheets.styles'
import { useSheetMarks } from './sheetMarks'
import { useSheetBoard } from './useSheetBoard'
import { useSheetIndex, useText } from './useSheets'
import type { SheetBoard, SheetEntry, SheetGroup } from './types'

const SETTLE_MS = 120

const GROUPS: { id: SheetGroup; label: string }[] = [
  { id: 'start', label: 'sheets.groupStart' },
  { id: 'tactics', label: 'sheets.groupTactics' },
  { id: 'mates', label: 'sheets.groupMates' },
  { id: 'castles', label: 'sheets.groupCastles' },
  { id: 'openings', label: 'sheets.groupOpenings' },
]

type CoverProps = { entry: SheetEntry; seen: boolean; known: boolean; onOpen: (id: string) => void; onAim: (board: SheetBoard | null) => void }

function BigPicture({ board }: { board: SheetBoard }) {
  useSheetBoard(board)
  return null
}

function Cover({ entry, seen, known, onOpen, onAim }: CoverProps) {
  const { t } = useTranslation()
  const words = useText()
  return (
    <li>
      <PictureButton
        onClick={() => onOpen(entry.id)}
        onPointerEnter={({ pointerType }) => pointerType !== 'touch' && onAim(entry.cover ?? null)}
        onFocus={({ currentTarget }) => currentTarget.matches(':focus-visible') && onAim(entry.cover ?? null)}
      >
        {entry.cover && (
          <Box aria-hidden="true" w="100%">
            <CoverPicture board={entry.cover} label="" star={known ? 'still' : undefined} />
          </Box>
        )}
        <CardTitle>{words(entry.title)}</CardTitle>
        <CardText>{words(entry.remember)}</CardText>
        {(known || seen) && (
          <Flex mt="auto" align="center" gap="1" color="success" fontSize="xs" fontWeight={known ? 'bold' : undefined}>
            <Icon name="check" size={14} />
            {t(known ? 'sheets.known' : 'sheets.seen')}
          </Flex>
        )}
      </PictureButton>
    </li>
  )
}

export function SheetShelf({ onOpen }: { onOpen: (id: string) => void }) {
  const { t } = useTranslation()
  const { value: entries, failed, retry } = useSheetIndex()
  const { pinned, seen, known } = useSheetMarks()
  const [aimed, setAimed] = useState<SheetBoard | null>(null)
  const [shown, setShown] = useState<SheetBoard | null>(null)
  useEffect(() => {
    const timer = setTimeout(() => setShown(aimed), aimed ? SETTLE_MS : 0)
    return () => clearTimeout(timer)
  }, [aimed])
  const open = (id: string) => {
    flushSync(() => setShown(null))
    onOpen(id)
  }
  const shelves = entries && [
    { id: 'pinned', label: 'sheets.pinnedGroup', items: pinned.flatMap((id) => entries.find((entry) => entry.id === id) ?? []) },
    ...GROUPS.map((group) => ({ ...group, items: entries.filter((entry) => entry.group === group.id && !pinned.includes(entry.id)) })),
  ]
  return (
    <styled.section
      aria-label={t('sheets.title')}
      onPointerLeave={() => setAimed(null)}
      onBlur={({ currentTarget, relatedTarget }) => !currentTarget.contains(relatedTarget) && setAimed(null)}
    >
      {shown && <BigPicture board={shown} />}
      <SheetTitle>{t('sheets.title')}</SheetTitle>
      <Muted mt="1">{t(entries && !entries.length ? 'sheets.empty' : 'sheets.intro')}</Muted>
      {!!entries?.length && <KnownCount entries={entries} />}
      {!shelves && <SheetStatus failed={failed} onRetry={retry} />}
      {shelves
        ?.filter(({ items }) => items.length > 0)
        .map(({ id, label, items }) => (
          <Box key={id}>
            <BlockTitle>{t(label)}</BlockTitle>
            <PictureGrid>
              {items.map((entry) => (
                <Cover key={entry.id} entry={entry} seen={entry.id in seen} known={entry.id in known} onOpen={open} onAim={setAimed} />
              ))}
            </PictureGrid>
          </Box>
        ))}
    </styled.section>
  )
}
