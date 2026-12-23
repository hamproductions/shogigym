import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import { Circle, Grid, styled } from 'styled-system/jsx'
import { Icon } from '@/app/icons'
import { SvgPath, SvgText } from '@/app/ui/Svg'
import { OPPONENTS, type Opponent, type Win } from '@/data/opponents'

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

export function KomaFace({ mark }: { mark: string }) {
  const letters = [...mark]
  return (
    <svg viewBox="0 0 48 54" width="44" height="50" aria-hidden>
      <SvgPath d="M24 2 39 9 45 52H3L9 9Z" fill="koma.light" stroke="koma.dark" strokeWidth="1.5" strokeLinejoin="round" />
      {letters.map((letter, i) => (
        <SvgText
          key={i}
          x={24}
          y={letters.length > 1 ? 26 + i * 18 : 39}
          textAnchor="middle"
          fontFamily="mincho"
          fontWeight="heavy"
          fill="koma.ink"
          style={{ fontSize: letters.length > 1 ? 18 : 25 }}
        >
          {letter}
        </SvgText>
      ))}
    </svg>
  )
}

export function OpponentGrid({ value, beaten, onChange }: { value: string; beaten: Record<string, Win>; onChange: (opponent: Opponent) => void }) {
  const { t, i18n } = useTranslation()
  const ja = i18n.language === 'ja'
  const group = useId()
  return (
    <Grid role="radiogroup" aria-label={t('opponents.choose')} gridTemplateColumns="repeat(5, minmax(0, 1fr))" gap="1">
      {OPPONENTS.map((opponent) => (
        <Choice key={opponent.id}>
          <styled.input srOnly type="radio" name={group} checked={value === opponent.id} onChange={() => onChange(opponent)} />
          <KomaFace mark={opponent.mark} />
          <styled.span maxW="100%" fontSize="xs" fontWeight="bold" lineHeight="tight" textAlign="center" overflowWrap="anywhere">
            {ja ? opponent.name.ja : opponent.name.en}
          </styled.span>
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
