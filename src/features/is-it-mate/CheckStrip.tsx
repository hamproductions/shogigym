import { Flex, styled } from 'styled-system/jsx'
import { useTranslation } from 'react-i18next'
import { Button } from '@/app/ui/Button'
import { CheckAnswers, type CheckAnswersProps } from './CheckAnswers'
import type { MateRound } from './useMateRound'

const Strip = styled('div', {
  base: { w: '100%', p: '{spacing.2} {spacing.2.5}', borderRadius: 'lg', bg: 'overlay', boxShadow: 'inset 0 0 0 1px {colors.border}' },
})

/** On the phone the two answers lie under the board. */
export const CheckStrip = (props: CheckAnswersProps) => (
  <Strip>
    <CheckAnswers {...props} />
  </Strip>
)

export function MateRoundStrip({ round }: { round: MateRound }) {
  const { t } = useTranslation()
  if (!round.finished) return <CheckStrip card={round.card} nextLabel={round.nextLabel} onNext={round.next} place={`${round.at + 1} / ${round.total}`} />
  return (
    <Strip>
      <Flex direction="column" justify="center" gap="2">
        <styled.strong minH="14" alignContent="center" fontFamily="mincho" fontWeight="heavy" fontSize="lg" lineHeight="snug" role="status">
          {round.text}
        </styled.strong>
        <Flex gap="2">
          <Button variant="primary" flex="1" minH="12" px="2" onClick={round.start}>
            {t('isItMate.more')}
          </Button>
          <Button flex="1" minH="12" px="2" onClick={round.leave}>
            {t('isItMate.findMates')}
          </Button>
        </Flex>
      </Flex>
    </Strip>
  )
}
