import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'

const Seal = styled('span', {
  base: {
    position: 'absolute',
    zIndex: '1',
    display: 'grid',
    placeItems: 'center',
    borderRadius: 'full',
    bg: 'accent',
    color: 'accent.contrast',
    boxShadow: 'inset 0 0 0 1.5px {colors.accent}, inset 0 0 0 2.5px {colors.accent.contrast}, {shadows.sm}',
    fontFamily: 'mincho',
    fontWeight: 'heavy',
    lineHeight: '1',
    transform: 'rotate(-8deg)',
    pointerEvents: 'none',
  },
  variants: {
    on: {
      picture: { top: '-1.5', right: '-1.5', w: '7', h: '7', fontSize: 'sm' },
      card: {
        top: '-5',
        right: '-1.5',
        w: '10',
        h: '10',
        fontSize: 'lg',
        animation: 'app-announce-seal 180ms 420ms ease-out backwards',
        _motionReduce: { animation: 'none' },
      },
    },
  },
})

export function DoneSeal({ on }: { on: 'picture' | 'card' }) {
  const { t } = useTranslation()
  return (
    <Seal on={on} role="img" aria-label={t('shell.done')} title={t('shell.done')}>
      <span aria-hidden="true">済</span>
    </Seal>
  )
}
