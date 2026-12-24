import { useMemo, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Flex, styled } from 'styled-system/jsx'
import { Icon } from '@/app/icons'
import { BackLink } from '@/app/panels/panels.styles'
import { Button } from '@/app/ui/Button'
import { BlockTitle, SheetTitle } from '@/features/sheets/sheets.styles'
import type { Sheet } from '@/features/sheets/types'
import { useText } from '@/features/sheets/useSheets'
import { dropCard, useMyCards } from './myCards'
import { mySheet } from './mySheet'
import { Slots } from './Slots'

function useMySheet() {
  const { i18n } = useTranslation()
  const cards = useMyCards()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return { cards, sheet: useMemo(() => mySheet(cards), [cards, i18n.language]) }
}

function TakeOff({ sheet, ids }: { sheet: Sheet; ids: string[] }) {
  const { t } = useTranslation()
  const words = useText()
  const [block] = sheet.blocks
  if (block.kind !== 'cards') return null
  return (
    <styled.details mt="4">
      <styled.summary minH="11" alignContent="center" cursor="pointer" fontSize="sm" fontWeight="bold">
        {t('mySheet.change')}
      </styled.summary>
      <styled.ul m="0" p="0" listStyle="none">
        {block.cards.map(({ title }, i) => (
          <Flex as="li" key={ids[i]} align="center" justify="space-between" gap="2" fontSize="sm">
            {words(title)}
            <Button
              variant="icon"
              minW="11"
              minH="11"
              onClick={() => dropCard(ids[i])}
              aria-label={t('mySheet.takeOff', { title: words(title) })}
              title={t('mySheet.takeOff', { title: words(title) })}
            >
              <Icon name="close" size={16} />
            </Button>
          </Flex>
        ))}
      </styled.ul>
    </styled.details>
  )
}

export function MySheetView({ onBack, children }: { onBack: () => void; children: (sheet: Sheet) => ReactNode }) {
  const { t } = useTranslation()
  const { cards, sheet } = useMySheet()
  return (
    <>
      <BackLink minH="11" onClick={onBack}>
        ‹ {t('sheets.back')}
      </BackLink>
      {cards.length ? (
        <>
          {children(sheet)}
          <TakeOff sheet={sheet} ids={cards.map(({ id }) => id)} />
        </>
      ) : (
        <article>
          <SheetTitle mb="4">{t('mySheet.title')}</SheetTitle>
          <Slots cards={cards} />
          <BlockTitle>{t('mySheet.empty')}</BlockTitle>
          <styled.p m="0" color="fg.muted" fontSize="sm" lineHeight="normal">
            {t('mySheet.where')}
          </styled.p>
        </article>
      )}
    </>
  )
}
