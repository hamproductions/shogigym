import { useContext, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { Button } from './Button'
import { InDialog } from './inDialog'

const PLACE = 'app-notices'

const Place = styled('div', {
  base: {
    position: 'fixed',
    top: 'calc(env(safe-area-inset-top) + {spacing.3})',
    left: '3',
    right: '3',
    zIndex: 'toast',
    maxW: '440px',
    mx: 'auto',
    fontFamily: 'sans',
    display: 'flex',
    flexDirection: 'column',
    gap: '2',
    pointerEvents: 'none',
    _empty: { display: 'none' },
  },
})

export const NoticePlace = () => <Place id={PLACE} />

const Box = styled('div', {
  base: {
    flex: 'none',
    p: '4',
    borderRadius: 'lg',
    bg: 'panel',
    color: 'fg.default',
    fontSize: 'md',
    lineHeight: 'snug',
    boxShadow: 'inset 0 0 0 1px {colors.border}, {shadows.lg}',
    pointerEvents: 'auto',
  },
})

const Actions = styled('div', { base: { display: 'flex', flexWrap: 'wrap', gap: '2', mt: '3' } })

type NoticeProps = { text: string; action?: string; run?: () => void; onClose: () => void; closeLabel?: string }

export function Notice({ text, action, run, onClose, closeLabel }: NoticeProps) {
  const { t } = useTranslation()
  const inDialog = useContext(InDialog)
  const [place, setPlace] = useState<HTMLElement | null>(null)
  useEffect(() => setPlace(document.getElementById(PLACE)), [])
  const box = (
    <Box role="alert">
      {text}
      <Actions>
        {run && (
          <Button variant="primary" minH="44px" onClick={run}>
            {action}
          </Button>
        )}
        <Button minH="44px" onClick={onClose}>
          {closeLabel ?? t('robust.close')}
        </Button>
      </Actions>
    </Box>
  )
  if (inDialog) return box
  return place && createPortal(box, place)
}
