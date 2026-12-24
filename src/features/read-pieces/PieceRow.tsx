import { useTranslation } from 'react-i18next'
import { Color } from 'tsshogi'
import { styled } from 'styled-system/jsx'
import { signOf } from '@/app/hooks/whyNot'
import { FIRST_PIECES } from '@/app/modes/drill/pieces'
import { KomaFace } from '@/app/ui/KomaFace'
import { pieceName } from '@/utils/pieceValues'
import { useReadPieces } from './progress'

const Slot = styled('li', {
  base: {
    display: 'grid',
    placeItems: 'center',
    filter: 'grayscale(1)',
    opacity: 0.35,
    transition: 'opacity {durations.normal}, filter {durations.normal}',
    '&[data-read]': { filter: 'none', opacity: 1 },
  },
})

/** The eight pieces. The ones the learner has read without help are lit. */
export function PieceRow({ size = 30 }: { size?: number }) {
  const { t } = useTranslation()
  const { read } = useReadPieces()
  return (
    <styled.ul
      display="grid"
      gridTemplateColumns="repeat(8, minmax(0, 1fr))"
      gap="1"
      flex="1"
      m="0"
      p="0"
      listStyle="none"
      aria-label={t('readPieces.count', { count: read.length })}
    >
      {FIRST_PIECES.map((type) => {
        const lit = read.includes(type)
        return (
          <Slot key={type} data-read={lit || undefined} aria-label={t(lit ? 'readPieces.lit' : 'readPieces.dark', { piece: pieceName(type) })}>
            <KomaFace mark={signOf({ type, color: Color.BLACK })} size={size} />
          </Slot>
        )
      })}
    </styled.ul>
  )
}
