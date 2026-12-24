import { useId, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Circle, Grid, styled } from 'styled-system/jsx'
import { Icon } from '@/app/icons'
import { KomaFace } from '@/app/ui/KomaFace'
import { STAR_PATH } from '@/app/modes/lesson/finish/Stars'
import { SvgPath } from '@/app/ui/Svg'
import { OPPONENTS, jobStars, type Opponent, type Win } from '@/data/opponents'

const Choice = styled('label', {
  base: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1',
    minW: '0',
    minH: '11',
    px: '0.5',
    py: '2',
    border: '2px solid transparent',
    borderRadius: 'md',
    cursor: 'pointer',
    transition: 'background {durations.fast}',
    _hover: { bg: 'surface.2' },
    '&:has(:checked)': { borderColor: 'accent', bg: 'accent.soft' },
    '&:has(:focus-visible)': { outline: '2px solid {colors.focus}', outlineOffset: '2px' },
  },
})

export function OpponentGrid({ value, beaten, onChange }: { value: string; beaten: Record<string, Win>; onChange: (opponent: Opponent) => void }) {
  const { t, i18n } = useTranslation()
  const ja = i18n.language === 'ja'
  const group = useId()
  const [stars] = useState(jobStars)
  return (
    <Grid role="radiogroup" aria-label={t('opponents.choose')} gridTemplateColumns="repeat(5, minmax(0, 1fr))" gap="1">
      {OPPONENTS.map((opponent) => (
        <Choice key={opponent.id}>
          <styled.input srOnly type="radio" name={group} checked={value === opponent.id} onChange={() => onChange(opponent)} />
          <KomaFace mark={opponent.mark} />
          <styled.span maxW="100%" fontSize="xs" fontWeight="bold" lineHeight="tight" textAlign="center" overflowWrap="anywhere">
            {ja ? opponent.name.ja : opponent.name.en}
          </styled.span>
          {stars[opponent.id] && (
            <styled.svg viewBox="0 0 24 24" w="5" h="5" pos="absolute" top="1" left="1" role="img" aria-label={t('opponents.goalDone')}>
              <SvgPath d={STAR_PATH} fill="highlight" />
            </styled.svg>
          )}
          {beaten[opponent.id] && (
            <Circle size="5" pos="absolute" top="1" right="1" bg="success.fill" color="onFill">
              <Icon name="check" size={14} />
              <styled.span srOnly>{t('opponents.beaten')}</styled.span>
            </Circle>
          )}
        </Choice>
      ))}
    </Grid>
  )
}
