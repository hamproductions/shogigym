import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { useGlide } from '@/app/hooks/useGlide'
import { SideMark } from '@/app/ui/SideMark'
import { evalBarNumber } from './stage.styles'
import { spellMarks } from '@/utils/notation'

const EvalTrack = styled('div', {
  base: {
    position: 'relative',
    flex: 'none',
    alignSelf: 'stretch',
    w: 'var(--eval-bar-width)',
    mr: '0',
    overflow: 'hidden',
    bg: '#1d1a17',
    boxShadow: 'inset 0 0 0 1px {colors.border}',
    _compact: { display: 'none' },
  },
})

export function EvalBar({ rate, flipped }: { rate: number; flipped: boolean }) {
  const { t, i18n } = useTranslation()
  const sente = Math.round(rate * 100)
  const bottomShare = flipped ? 1 - rate : rate
  const fill = useGlide<HTMLDivElement>('height', bottomShare * 100)
  return (
    <EvalTrack title={spellMarks(t('app.winChance', { value: sente, value2: 100 - sente }), i18n.language)} aria-label={t('app.winChanceShort')}>
      <styled.div ref={fill} position="absolute" left="0" right="0" bottom="0" bg="#f1eadb" style={{ height: `${bottomShare * 100}%` }} />
      <span className={evalBarNumber({ place: bottomShare >= 0.5 ? 'bottom' : 'top' })}>
        <SideMark side={rate >= 0.5 ? 'sente' : 'gote'} flipped={flipped} />
        <br />
        {Math.round(Math.max(rate, 1 - rate) * 100)}
        <styled.small display="block" fontSize="9px" lineHeight="1">
          %
        </styled.small>
      </span>
    </EvalTrack>
  )
}

export const EvalSlot = () => <EvalTrack visibility="hidden" aria-hidden="true" />
