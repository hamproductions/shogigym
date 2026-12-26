import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, styled } from 'styled-system/jsx'
import { Icon } from '@/app/icons'
import { Button } from '@/app/ui/Button'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import { CardTitle, PictureButton } from '@/features/sheets/sheets.styles'
import { useText } from '@/features/sheets/useSheets'
import { dropCard, LIMIT, putCard, swapCard, useMyCards, type MyCard } from './myCards'
import { mySheet } from './mySheet'

function SwapOut({ cards, onPick }: { cards: MyCard[]; onPick: (id: string) => void }) {
  const { t } = useTranslation()
  const words = useText()
  const [block] = mySheet(cards).blocks
  const shown = block.kind === 'cards' ? block.cards : []
  return (
    <Box w="100%">
      <styled.strong display="block" mb="2" fontSize="sm">
        {t(cards.length > LIMIT ? 'mySheet.merged' : 'mySheet.full')}
      </styled.strong>
      <styled.ul display="grid" gridTemplateColumns="repeat(3, minmax(0, 1fr))" gap="2" m="0" p="0" listStyle="none">
        {shown.map(({ title, board }, i) => (
          <li key={cards[i].id}>
            <PictureButton onClick={() => onPick(cards[i].id)}>
              <Box aria-hidden="true" w="100%">
                <MiniBoard board={board!} label="" />
              </Box>
              <CardTitle fontSize="xs">{words(title)}</CardTitle>
            </PictureButton>
          </li>
        ))}
      </styled.ul>
    </Box>
  )
}

/** Puts a picture on the learner's own cheat sheet. When all six places are taken, one picture makes room. */
export function AddToSheet({ card }: { card: MyCard }) {
  const { t } = useTranslation()
  const cards = useMyCards()
  const [choosing, setChoosing] = useState(false)
  const on = cards.some(({ id }) => id === card.id)
  const press = () => {
    if (on) return dropCard(card.id)
    if (cards.length < LIMIT) return putCard(card)
    setChoosing(!choosing)
  }
  return (
    <>
      <Button minH="11" justifySelf="start" on={on} aria-expanded={!on && cards.length >= LIMIT ? choosing : undefined} onClick={press}>
        <Icon name={on ? 'check' : 'library'} size={16} />
        {t(on ? 'mySheet.added' : 'mySheet.add')}
      </Button>
      {choosing && !on && (
        <SwapOut
          cards={cards}
          onPick={(id) => {
            swapCard(id, card)
            setChoosing(false)
          }}
        />
      )}
    </>
  )
}
