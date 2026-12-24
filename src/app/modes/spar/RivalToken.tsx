import { useTranslation } from 'react-i18next'
import { Box, styled } from 'styled-system/jsx'
import { KomaFace } from '@/app/ui/KomaFace'

const Seal = styled('span', {
  base: {
    position: 'absolute',
    right: '-3',
    bottom: '-1',
    display: 'grid',
    placeItems: 'center',
    w: '7',
    h: '7',
    borderRadius: 'full',
    bg: 'accent',
    color: 'accent.contrast',
    boxShadow: 'inset 0 0 0 1.5px {colors.accent}, inset 0 0 0 2.5px {colors.accent.contrast}, {shadows.sm}',
    fontFamily: 'mincho',
    fontWeight: 'heavy',
    fontSize: 'sm',
    lineHeight: '1',
    transform: 'rotate(-8deg)',
    animation: 'app-announce-seal 180ms 420ms ease-out backwards',
    _motionReduce: { animation: 'none' },
  },
})

export function RivalToken({ mark, beaten }: { mark: string; beaten: boolean }) {
  const { t } = useTranslation()
  return (
    <Box position="relative" flex="none" mr={beaten ? '2' : undefined}>
      <KomaFace mark={mark} size={beaten ? 44 : 36} />
      {beaten && (
        <Seal role="img" aria-label={t('playing.won')}>
          <span aria-hidden="true">勝</span>
        </Seal>
      )}
    </Box>
  )
}
