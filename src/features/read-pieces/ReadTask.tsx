import { useTranslation } from 'react-i18next'
import { Color, type PieceType } from 'tsshogi'
import { Box, Flex, Grid, styled } from 'styled-system/jsx'
import { lookUp, signOf } from '@/app/hooks/whyNot'
import { MoveDiagram, PIECE_INFO } from '@/app/pieces'
import { Button } from '@/app/ui/Button'
import { KomaFace } from '@/app/ui/KomaFace'
import { pieceName } from '@/utils/pieceValues'
import type { ReadRound } from './useReadRound'

const Choice = styled('button', {
  base: {
    display: 'grid',
    placeItems: 'center',
    minH: '12',
    p: '2',
    borderRadius: 'lg',
    bg: 'card',
    boxShadow: 'inset 0 0 0 1px {colors.border.strong}',
    fontWeight: 'bold',
    fontSize: 'md',
    transition: 'background {durations.fast}',
    _hover: { bg: 'card.hover' },
    '&[data-mark=right]': { bg: 'success.soft', color: 'success', boxShadow: 'inset 0 0 0 2px {colors.success}' },
    '&[data-mark=wrong]': { bg: 'danger.soft', color: 'danger', boxShadow: 'inset 0 0 0 2px {colors.danger}' },
  },
})

const capital = (text: string) => text[0].toUpperCase() + text.slice(1)

/** Readers of Japanese know the sign, so they match it with its moves. Others match it with its name. */
function Choices({ round }: { round: ReadRound }) {
  const { i18n } = useTranslation()
  const { question, picked, choose } = round
  const ja = i18n.language === 'ja'
  const markOf = (type: PieceType) => (picked === null ? undefined : type === question.type ? 'right' : type === picked ? 'wrong' : undefined)
  return (
    <Grid gridTemplateColumns="repeat(3, minmax(0, 1fr))" gap="2">
      {question.choices.map((type, i) => (
        <Choice key={i} data-choice={type} data-mark={markOf(type)} aria-label={ja ? PIECE_INFO[type].moves : undefined} onClick={() => choose(type)}>
          {ja ? <MoveDiagram steps={PIECE_INFO[type].steps} reversed={false} /> : capital(pieceName(type))}
        </Choice>
      ))}
    </Grid>
  )
}

export function ReadTask({ round }: { round: ReadRound }) {
  const { t, i18n } = useTranslation()
  const { question, at, total, picked, right, shown } = round
  const piece = { type: question.type, color: Color.BLACK }
  return (
    <Grid gap="2.5">
      <Flex align="center" gap="3" minH="14">
        <KomaFace mark={signOf(piece)} size={48} />
        <Box flex="1" minW="0">
          <styled.strong display="block" fontFamily="mincho" fontWeight="heavy" fontSize="lg" lineHeight="snug">
            {t('readPieces.ask')}
          </styled.strong>
          <styled.span color="fg.muted" fontSize="xs" fontVariantNumeric="tabular-nums">
            {at + 1} / {total}
          </styled.span>
        </Box>
        {picked !== null && !right && (
          <Button variant="primary" size="lg" minH="11" flex="none" onClick={round.next}>
            {t('readPieces.next')}
          </Button>
        )}
        {picked === null && !shown && (
          <Button minH="11" flex="none" onClick={round.help}>
            {t('readPieces.help')}
          </Button>
        )}
      </Flex>
      <Choices round={round} />
      <styled.p
        role="status"
        minH="calc(2em * {lineHeights.snug})"
        m="0"
        color={picked === null ? 'fg.muted' : right ? 'success' : 'fg.default'}
        fontSize="sm"
        fontWeight={picked === null ? undefined : 'bold'}
        lineHeight="snug"
      >
        {picked !== null ? lookUp(t, i18n.language, piece, false) : question.lines ? t('readPieces.linesNote') : ''}
      </styled.p>
    </Grid>
  )
}
