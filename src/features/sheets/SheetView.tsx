import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, Wrap } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import { BuildFromSheet } from '@/features/castles/BuildCastle'
import { Icon } from '@/app/icons'
import { RoundFromSheet } from '@/app/modes/drill/PieceRound'
import { Karuta } from '@/features/my-sheet/karuta/Karuta'
import { KARUTA, MINE } from '@/features/my-sheet/mySheet'
import { MySheetView } from '@/features/my-sheet/MySheetView'
import { MatesFromSheet } from '@/features/is-it-mate/MateRoundOffer'
import { ReadFromSheet } from '@/features/read-pieces/ReadOffer'
import { BackLink, Muted } from '@/app/panels/panels.styles'
import { Button } from '@/app/ui/Button'
import { MiniBoard } from './MiniBoard'
import type { Follow } from './FlowChart'
import { SheetBlocks } from './SheetBlocks'
import { SheetPrint } from './SheetPrint'
import { SheetStatus } from './SheetStatus'
import { BlockTitle, HiddenText, Remember, SheetTitle } from './sheets.styles'
import { markSeen, togglePin, useSheetMarks } from './sheetMarks'
import { useSheetBoard } from './useSheetBoard'
import { boardsOf, recallCards, useSheet, useText } from './useSheets'
import type { FlowLink, Sheet, SheetBoard } from './types'

type Actions = { onSheet?: (id: string) => void; onLink?: (link: FlowLink) => void; onRecall?: (id: string) => void }

function OpenSheet({ sheet, onSheet, onLink, onRecall }: { sheet: Sheet } & Actions) {
  const { t } = useTranslation()
  const words = useText()
  const { pinned } = useSheetMarks()
  const { mode, course } = useSession()
  const onBoard = mode === 'lesson' && !course
  const [tapped, setShown] = useState<SheetBoard | null>(null)
  const shown = tapped ?? boardsOf(sheet)[0]
  const isPinned = pinned.includes(sheet.id)
  const follow: Follow = (link) => (link.kind === 'sheet' ? onSheet && (() => onSheet(link.id)) : onLink && (() => onLink(link)))
  const links = (sheet.links ?? []).map((link) => ({ ...link, go: follow(link) })).filter(({ go }) => go)
  useSheetBoard(shown)
  useEffect(() => (sheet.id === MINE ? undefined : markSeen(sheet.id)), [sheet.id])
  return (
    <article>
      <SheetTitle>{words(sheet.title)}</SheetTitle>
      <Remember>
        <HiddenText>{`${t('sheets.remember')}: `}</HiddenText>
        {words(sheet.remember)}
      </Remember>
      <BuildFromSheet sheet={sheet.id} />
      <ReadFromSheet sheet={sheet.id} />
      <RoundFromSheet sheet={sheet.id} />
      <MatesFromSheet sheet={sheet.id} />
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
      <SheetBlocks blocks={sheet.blocks} shown={onBoard ? shown : (tapped ?? undefined)} onShow={setShown} follow={follow} />
      <Wrap gap="2" align="center" mt="4">
        {onRecall && recallCards(sheet).length > 0 && (
          <Button variant="primary" minH="11" onClick={() => onRecall(sheet.id)}>
            {t('sheets.recall')}
          </Button>
        )}
        {sheet.id !== MINE && (
          <Button on={isPinned} minH="11" onClick={() => togglePin(sheet.id)}>
            {isPinned && <Icon name="check" size={16} />}
            {t('sheets.pin')}
          </Button>
        )}
        <Button minH="11" onClick={() => window.print()}>
          {t('sheets.print')}
        </Button>
      </Wrap>
      {links.length > 0 && (
        <>
          <BlockTitle>{t('sheets.links')}</BlockTitle>
          <Wrap gap="2">
            {links.map(({ kind, id, label, go }) => (
              <Button key={`${kind}|${id}`} minH="11" h="auto" whiteSpace="normal" textAlign="left" onClick={go}>
                {words(label)}
              </Button>
            ))}
          </Wrap>
        </>
      )}
      <SheetPrint sheet={sheet} />
    </article>
  )
}

type ViewProps = { id: string; onBack: () => void } & Actions

function StoredSheet({ id, onBack, ...actions }: ViewProps) {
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

export function SheetView(props: ViewProps) {
  const { id, onBack, ...actions } = props
  if (id === KARUTA) return <Karuta onBack={onBack} onOpen={actions.onSheet} />
  if (id === MINE) return <MySheetView onBack={onBack}>{(sheet) => <OpenSheet sheet={sheet} {...actions} />}</MySheetView>
  return <StoredSheet {...props} />
}
