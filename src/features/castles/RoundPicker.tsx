import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { Stars } from '@/app/modes/lesson/finish/Stars'
import { ROUNDS, type Round } from './stars'

const RoundButton = styled(
  'button',
  {
    base: {
      display: 'grid',
      justifyItems: 'center',
      alignContent: 'center',
      gap: '0.5',
      minH: '11',
      px: '1',
      borderRadius: 'md',
      color: 'fg.muted',
      fontSize: 'xs',
      fontWeight: 'bold',
      lineHeight: 'tight',
      _hover: { bg: 'card.hover' },
      '&[aria-pressed=true]': { bg: 'accent.soft', color: 'accent.text', boxShadow: 'inset 0 0 0 1px {colors.accent}' },
    },
  },
  { defaultProps: { type: 'button' } },
)

type PickerProps = { round: Round; won: number; finished: boolean; onPick: (round: Round) => void }

export function RoundPicker({ round, won, finished, onPick }: PickerProps) {
  const { t } = useTranslation()
  return (
    <styled.div role="group" aria-label={t('castles.rounds')} display="grid" gridTemplateColumns="repeat(3, minmax(0, 1fr))" gap="1.5">
      {ROUNDS.map((n) => (
        <RoundButton key={n} aria-pressed={n === round} onClick={() => (finished || n !== round) && onPick(n)}>
          <Stars count={won >= n ? 1 : 0} total={1} size="sm" still label={t(won >= n ? 'castles.starWon' : 'castles.starOpen')} />
          {t(`castles.round${n}`)}
        </RoundButton>
      ))}
    </styled.div>
  )
}
