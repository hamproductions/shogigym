import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { Box, Flex, styled } from 'styled-system/jsx'
import { Icon } from '@/app/icons'
import { Disclosure } from '@/app/ui/Disclosure'
import { Muted } from '@/app/panels/panels.styles'
import { KarutaButton } from '@/features/my-sheet/karuta/KarutaButton'
import { MySheetTile } from '@/features/my-sheet/MySheetTile'
import { CoverPicture } from './CoverPicture'
import { KnownCount } from './KnownCount'
import { SheetStatus } from './SheetStatus'
import { CardText, CardTitle, PictureButton, PictureGrid } from './sheets.styles'
import { useSheetMarks } from './sheetMarks'
import { MiniBoard } from './MiniBoard'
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

type CoverProps = { entry: SheetEntry; seen: boolean; known: boolean; onOpen: (id: string) => void; preview: boolean }

function BigPicture({ board, anchor, dismiss }: { board: SheetBoard; anchor: HTMLButtonElement; dismiss: (anchor: null) => void }) {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setReady(true), SETTLE_MS)
    const clear = () => dismiss(null)
    const close = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.stopPropagation()
      clear()
    }
    window.addEventListener('keydown', close, true)
    window.addEventListener('scroll', clear, true)
    window.addEventListener('resize', clear)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', close, true)
      window.removeEventListener('scroll', clear, true)
      window.removeEventListener('resize', clear)
    }
  }, [dismiss])
  if (!ready) return null
  const rect = anchor.getBoundingClientRect()
  const panel = anchor.closest('.app-panel-body')?.getBoundingClientRect()
  if (!panel) return null
  const margin = window.innerWidth - panel.right
  const outside = margin > rect.width + 32
  const left = !outside && rect.left - panel.left > panel.right - rect.right
  const above = rect.top - panel.top > panel.bottom - rect.bottom
  const across = outside ? margin : left ? rect.left - panel.left : panel.right - rect.right
  const down = above ? rect.top - panel.top : panel.bottom - rect.bottom
  const side = outside || across >= Math.min(360, down)
  const size = Math.min(480, panel.width - 16, panel.height - 16, (side ? across : down) - 8)
  if (size < rect.width) return null
  const x = outside ? panel.right : side ? (left ? rect.left - size : rect.right) : panel.left + (panel.width - size) / 2
  const y = side ? Math.max(panel.top + 8, Math.min(rect.top, panel.bottom - size - 8)) : above ? rect.top - size : rect.bottom
  return createPortal(
    <Box
      aria-hidden="true"
      position="fixed"
      zIndex="banner"
      pointerEvents="none"
      display="grid"
      placeItems="center"
      p="2"
      bg="panel"
      borderRadius="lg"
      boxShadow="md"
      gridTemplateRows="minmax(0, 1fr)"
      css={{ '& > svg': { maxH: '100%' } }}
      style={{ left: x, top: y, width: size, height: size }}
    >
      <MiniBoard board={{ ...board, crop: undefined }} label="" showHand />
    </Box>,
    document.body,
  )
}

function Shelf({ label, count, sample, open, children }: { label: string; count: number; sample?: SheetBoard; open: boolean; children: ReactNode }) {
  return (
    <Disclosure
      title={label}
      value={count}
      open={open}
      picture={
        sample && (
          <styled.span display="block" flex="none" w="16" aria-hidden="true">
            <MiniBoard board={sample} label="" />
          </styled.span>
        )
      }
    >
      <Box pb="3">{children}</Box>
    </Disclosure>
  )
}

function Cover({ entry, seen, known, onOpen, preview }: CoverProps) {
  const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null)
  const { t } = useTranslation()
  const words = useText()
  return (
    <li onPointerLeave={() => setAnchor(null)}>
      <PictureButton
        data-sheet={entry.id}
        onClick={() => onOpen(entry.id)}
        onPointerEnter={({ pointerType, currentTarget }) => preview && pointerType !== 'touch' && setAnchor(currentTarget)}
        onFocus={({ currentTarget }) => preview && currentTarget.matches(':focus-visible') && setAnchor(currentTarget)}
        onBlur={() => setAnchor(null)}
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
      {anchor && entry.cover && <BigPicture board={entry.cover} anchor={anchor} dismiss={setAnchor} />}
    </li>
  )
}

type ShelfProps = {
  onOpen: (id: string) => void
  folded?: boolean
  last?: string | null
}

export function SheetShelf({ onOpen, folded = false, last }: ShelfProps) {
  const { t } = useTranslation()
  const { value: entries, failed, retry } = useSheetIndex()
  const { pinned, seen, known } = useSheetMarks()
  const shelf = useRef<HTMLElement>(null)
  const ready = !!entries
  useEffect(() => {
    if (!ready || !last) return
    const card = shelf.current?.querySelector<HTMLButtonElement>(`[data-sheet="${CSS.escape(last)}"]`)
    if (!folded) card?.focus({ preventScroll: true })
    card?.scrollIntoView({ block: 'center' })
  }, [ready, last, folded])
  const shelves = entries && [
    { id: 'pinned', label: 'sheets.pinnedGroup', items: pinned.flatMap((id) => entries.find((entry) => entry.id === id) ?? []) },
    ...GROUPS.map((group) => ({ ...group, items: entries.filter((entry) => entry.group === group.id && !pinned.includes(entry.id)) })),
  ]
  return (
    <styled.section ref={shelf} aria-label={t('sheets.title')}>
      <MySheetTile onOpen={onOpen} />
      {!folded && entries && <KarutaButton entries={entries} onOpen={onOpen} />}
      {!folded && !!entries?.length && <KnownCount entries={entries} />}
      {entries && !entries.length && <Muted>{t('sheets.empty')}</Muted>}
      {!shelves && <SheetStatus failed={failed} onRetry={retry} />}
      {shelves
        ?.filter(({ items }) => items.length > 0)
        .map(({ id, label, items }) => (
          <Shelf
            key={id}
            label={t(label)}
            count={items.length}
            sample={!folded && id !== 'pinned' ? items[0].cover : undefined}
            open={id === 'pinned' || items.some((entry) => entry.id === last)}
          >
            <PictureGrid>
              {items.map((entry) => (
                <Cover key={entry.id} entry={entry} seen={entry.id in seen} known={entry.id in known} onOpen={onOpen} preview={!folded} />
              ))}
            </PictureGrid>
          </Shelf>
        ))}
    </styled.section>
  )
}
