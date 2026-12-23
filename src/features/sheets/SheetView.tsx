import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Square } from 'tsshogi'
import { Box, Wrap } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import { Icon } from '@/app/icons'
import { usePlanBoard } from '@/app/modes/lesson/usePlanBoard'
import { BackLink, Muted } from '@/app/panels/panels.styles'
import { Button } from '@/app/ui/Button'
import { MiniBoard } from './MiniBoard'
import { SheetBlocks } from './SheetBlocks'
import { SheetPrint } from './SheetPrint'
import { SheetStatus } from './SheetStatus'
import { BlockTitle, HiddenText, Remember, SheetTitle } from './sheets.styles'
import { markSeen, togglePin, useSheetMarks } from './sheetMarks'
import { boardsOf, recallCards, useSheet, useText } from './useSheets'
import type { Sheet, SheetBoard, SheetLink } from './types'

const GOOD = { color: 0x4f8a2a, opacity: 0.45 }
const BAD = { color: 0xc4442a, opacity: 0.45, label: '✕', badge: '#c4442a' }

const tint = <Look extends object>(squares: string[] | undefined, look: Look) =>
  (squares ?? []).flatMap((usi) => {
    const square = Square.newByUSI(usi)
    return square ? [{ square, ...look }] : []
  })

type Actions = { onLink?: (link: SheetLink) => void; onRecall?: (id: string) => void }

function useBigBoard(board: SheetBoard) {
  const place = useMemo(() => ({ sfen: board.sfen, side: board.flip ? ('gote' as const) : ('sente' as const) }), [board])
  const yours = useMemo(() => board.arrows ?? (board.answer ? [board.answer] : undefined), [board])
  const heat = useMemo(() => [...tint(board.dots, GOOD), ...tint(board.good, { ...GOOD, label: '○', badge: '#4f8a2a' }), ...tint(board.bad, BAD)], [board])
  usePlanBoard(place, board.theirs, yours, heat)
}

function OpenSheet({ sheet, onLink, onRecall }: { sheet: Sheet } & Actions) {
  const { t } = useTranslation()
  const words = useText()
  const { pinned } = useSheetMarks()
  const { mode, course } = useSession()
  const onBoard = mode === 'lesson' && !course
  const [tapped, setShown] = useState<SheetBoard | null>(null)
  const shown = tapped ?? boardsOf(sheet)[0]
  const isPinned = pinned.includes(sheet.id)
  useBigBoard(shown)
  useEffect(() => markSeen(sheet.id), [sheet.id])
  return (
    <article>
      <SheetTitle>{words(sheet.title)}</SheetTitle>
      <Remember>
        <HiddenText>{`${t('sheets.remember')}: `}</HiddenText>
        {words(sheet.remember)}
      </Remember>
      <Muted mt="3" mb="0">
        {t(onBoard ? 'sheets.tapHint' : 'learn.tapHere')}
      </Muted>
      {!onBoard && tapped && (
        <Box position="sticky" top="0" zIndex="1" py="2" bg="panel">
          <Box maxW="340px" mx="auto">
            <MiniBoard board={tapped} label={t('learn.bigger')} />
          </Box>
        </Box>
      )}
      <SheetBlocks blocks={sheet.blocks} shown={onBoard ? shown : (tapped ?? undefined)} onShow={setShown} />
      <Wrap gap="2" align="center" mt="4">
        {onRecall && recallCards(sheet).length > 0 && (
          <Button variant="primary" minH="11" onClick={() => onRecall(sheet.id)}>
            {t('sheets.recall')}
          </Button>
        )}
        <Button on={isPinned} minH="11" onClick={() => togglePin(sheet.id)}>
          {isPinned && <Icon name="check" size={16} />}
          {t('sheets.pin')}
        </Button>
        <Button minH="11" onClick={() => window.print()}>
          {t('sheets.print')}
        </Button>
      </Wrap>
      {onLink && !!sheet.links?.length && (
        <>
          <BlockTitle>{t('sheets.links')}</BlockTitle>
          <Wrap gap="2">
            {sheet.links.map((link) => (
              <Button key={`${link.kind}|${link.id}`} minH="11" h="auto" whiteSpace="normal" textAlign="left" onClick={() => onLink(link)}>
                {words(link.label)}
              </Button>
            ))}
          </Wrap>
        </>
      )}
      <SheetPrint sheet={sheet} />
    </article>
  )
}

export function SheetView({ id, onBack, ...actions }: { id: string; onBack: () => void } & Actions) {
  const { t } = useTranslation()
  const { value: sheet, failed, retry } = useSheet(id)
  return (
    <>
      <BackLink minH="11" onClick={onBack}>
        ‹ {t('sheets.back')}
      </BackLink>
      {sheet ? <OpenSheet key={sheet.id} sheet={sheet} {...actions} /> : <SheetStatus failed={failed} onRetry={retry} />}
    </>
  )
}
