import { useTranslation } from 'react-i18next'
import { Flex, Grid, styled } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { HiddenText } from '@/features/sheets/sheets.styles'
import type { CheckCard } from './useCheckCard'
import { WAYS, type Ways } from './ways'

const Way = styled('li', {
  base: {
    display: 'flex',
    alignItems: 'center',
    gap: '1',
    px: '2',
    borderRadius: 'full',
    bg: 'surface.2',
    fontSize: 'sm',
    fontWeight: 'bold',
    whiteSpace: 'nowrap',
  },
  variants: { open: { true: { bg: 'success.soft', color: 'success' }, false: { color: 'fg.muted' } } },
})

function WaysOut({ ways }: { ways: Ways }) {
  const { t } = useTranslation()
  return (
    <styled.ul display="flex" flexWrap="wrap" gap="1.5" m="0" p="0" listStyle="none">
      {WAYS.map((way) => (
        <Way key={way} open={ways[way]}>
          {t(`isItMate.way.${way}`)}
          <span aria-hidden="true">{ways[way] ? '○' : '✕'}</span>
          <HiddenText>{t(ways[way] ? 'isItMate.open' : 'isItMate.closed')}</HiddenText>
        </Way>
      ))}
    </styled.ul>
  )
}

export type CheckAnswersProps = { card: CheckCard; nextLabel: string; onNext: () => void; place?: string }

function Buttons({ card, nextLabel, onNext }: CheckAnswersProps) {
  const { t } = useTranslation()
  if (card.phase === 'asking')
    return (
      <>
        <Button variant="primary" flex="1" minH="12" px="2" onClick={() => card.say(true)}>
          {t('isItMate.mateButton')}
        </Button>
        <Button variant="primary" flex="1" minH="12" px="2" onClick={() => card.say(false)}>
          {t('isItMate.notYetButton')}
        </Button>
      </>
    )
  if (card.phase === 'done')
    return (
      <Button variant="primary" flex="1" minH="12" onClick={onNext}>
        {nextLabel}
      </Button>
    )
  return card.show ? (
    <Button flex="1" minH="12" onClick={card.show}>
      {t('isItMate.show')}
    </Button>
  ) : null
}

/** Two large buttons, and after the answer what the board shows, in one line. The height never changes. */
export function CheckAnswers(props: CheckAnswersProps) {
  const { text, ways } = props.card
  return (
    <Grid gap="2" w="100%">
      <Flex align="center" gap="2">
        <Flex direction="column" justify="center" gap="1" flex="1" minW="0" minH="14" role="status">
          <styled.strong display="block" fontFamily="mincho" fontWeight="heavy" fontSize="lg" lineHeight="snug" textWrap="balance">
            {text}
          </styled.strong>
          {ways && <WaysOut ways={ways} />}
        </Flex>
        {props.place && (
          <styled.span alignSelf="flex-start" color="fg.muted" fontSize="xs" fontVariantNumeric="tabular-nums" whiteSpace="nowrap">
            {props.place}
          </styled.span>
        )}
      </Flex>
      <Flex gap="2" minH="12">
        <Buttons {...props} />
      </Flex>
    </Grid>
  )
}
