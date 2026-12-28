import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { CardText, CardTitle, PictureButton } from '@/features/sheets/sheets.styles'
import { LIMIT, useMyCards } from './myCards'
import { MINE } from './mySheet'
import { Slots } from './Slots'

/** The first place on the shelf of cheat sheets. */
export function MySheetTile({ onOpen }: { onOpen: (id: string) => void }) {
  const { t } = useTranslation()
  const cards = useMyCards()
  return (
    <PictureButton data-sheet={MINE} h="auto" mt="2" onClick={() => onOpen(MINE)}>
      {cards.length > 0 && <Slots cards={cards} />}
      <CardTitle display="flex" justifyContent="space-between" w="100%">
        {t('mySheet.title')}
        <styled.span color="fg.muted" fontWeight="medium" fontVariantNumeric="tabular-nums">
          {cards.length > LIMIT ? t('mySheet.collected', { n: cards.length }) : `${cards.length} / ${LIMIT}`}
        </styled.span>
      </CardTitle>
      {!cards.length && <CardText>{t('mySheet.empty')}</CardText>}
    </PictureButton>
  )
}
