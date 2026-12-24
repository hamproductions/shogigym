import { Box, styled } from 'styled-system/jsx'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import { LIMIT, type MyCard } from './myCards'

const Frame = styled('li', { base: { minW: '0', aspectRatio: '10 / 11', borderRadius: 'sm', overflow: 'hidden' } })

/** The six places of the sheet as a small preview. A free place is a dashed frame. */
export function Slots({ cards }: { cards: MyCard[] }) {
  return (
    <styled.ul display="grid" gridTemplateColumns="repeat(6, minmax(0, 1fr))" gap="1.5" w="100%" m="0" p="0" listStyle="none" aria-hidden="true">
      {Array.from({ length: LIMIT }, (_, i) =>
        cards[i] ? (
          <Frame key={i}>
            <MiniBoard board={cards[i].board} label="" />
          </Frame>
        ) : (
          <Frame key={i}>
            <Box w="100%" h="100%" border="1.5px dashed {colors.border.strong}" borderRadius="sm" bg="surface.2" />
          </Frame>
        ),
      )}
    </styled.ul>
  )
}
