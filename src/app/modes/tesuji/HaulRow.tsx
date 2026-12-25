import { useTranslation } from 'react-i18next'
import type { PieceType } from 'tsshogi'
import { Flex, styled } from 'styled-system/jsx'
import { KomaFace } from '@/app/ui/KomaFace'
import { pieceName, PIECE_VALUE } from '@/utils/pieceValues'
import { PIECE_CHAR } from '@/utils/shogi'
import { worthOf } from './swap'

export function HaulRow({ label, types }: { label: string; types: PieceType[] }) {
  const { t } = useTranslation()
  return (
    <Flex align="center" gap="2" minH="58px" px="3" borderRadius="md" bg="surface.2">
      <styled.span flex="none" w="8.5em" fontSize="sm">
        {label}
      </styled.span>
      <Flex flex="1" gap="2" role="img" aria-label={types.map(pieceName).join(', ') || t('tactics.swap.none')}>
        {types.map((type, i) => (
          <Flex key={i} direction="column" align="center" fontSize="xs" color="fg.muted" fontVariantNumeric="tabular-nums" animation="fade-in {durations.slow}">
            <KomaFace mark={PIECE_CHAR[type]} size={30} />
            {PIECE_VALUE[type]}
          </Flex>
        ))}
      </Flex>
      <styled.strong flex="none" fontSize="xl" fontVariantNumeric="tabular-nums">
        {worthOf(types)}
      </styled.strong>
    </Flex>
  )
}
