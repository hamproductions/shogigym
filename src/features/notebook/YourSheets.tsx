import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import type { Text } from '@/data/strategies'
import type { SheetEntry } from '@/features/sheets/types'
import { useSheetIndex } from '@/features/sheets/useSheets'
import { Hint, Item, Line, PictureFrame, Tap, Words } from './notebook.styles'
import { Part } from './Part'

function SheetTile({ sheet, pinned, onOpen }: { sheet: SheetEntry; pinned: boolean; onOpen: (id: string) => void }) {
  const { t, i18n } = useTranslation()
  const text = (value: Text) => (i18n.language === 'ja' ? value.ja : value.en)
  const title = text(sheet.title)
  return (
    <Item>
      <Tap layout="stack" h="100%" onClick={() => onOpen(sheet.id)}>
        {sheet.cover && (
          <PictureFrame>
            <MiniBoard board={sheet.cover} label={t('notebook.pictureOf', { title })} />
          </PictureFrame>
        )}
        <Words>
          <styled.strong fontSize="sm">{title}</styled.strong>
          <Line>{text(sheet.remember)}</Line>
          {pinned && <Hint>{t('notebook.pinned')}</Hint>}
        </Words>
      </Tap>
    </Item>
  )
}

export function YourSheets({ ids, pinned, onOpen }: { ids: string[]; pinned: string[]; onOpen: (id: string) => void }) {
  const { t } = useTranslation()
  const { value: index } = useSheetIndex()
  const sheets = ids.flatMap((id) => index?.find((sheet) => sheet.id === id) ?? [])
  return (
    <Part title={t('notebook.sheets')} entries={sheets} tiles first={4}>
      {(sheet) => <SheetTile key={sheet.id} sheet={sheet} pinned={pinned.includes(sheet.id)} onOpen={onOpen} />}
    </Part>
  )
}
