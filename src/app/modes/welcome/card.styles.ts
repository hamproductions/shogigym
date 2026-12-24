import { css, cva } from 'styled-system/css'
import { styled } from 'styled-system/jsx'

export const CardRoot = styled(
  'section',
  cva({
    base: { display: 'flex', flexDirection: 'column', gap: '2.5', overflowY: 'auto', color: 'fg.default', fontSize: 'sm' },
    variants: {
      place: {
        panel: {
          layerStyle: 'card',
          flex: 'none',
          maxH: 'min(72dvh, 100% - {spacing.12})',
          m: '{spacing.3} {spacing.3} {spacing.1}',
          p: '2.5',
          _short: { gap: '1.5', maxH: 'calc(100% - {spacing.4})', m: '2' },
        },
        sheet: {
          position: 'fixed',
          left: '0',
          right: '0',
          bottom: '0',
          zIndex: 'sheet',
          maxH: 'max(var(--welcome-room, 179px), 236px)',
          gap: '2',
          p: '{spacing.2} {spacing.3} calc({spacing.2} + env(safe-area-inset-bottom))',
          borderRadius: '{radii.xl} {radii.xl} 0 0',
          bg: 'panel',
          boxShadow: 'inset 0 1px 0 {colors.border}, {shadows.sheet}',
          '&[data-step=opening]': { maxH: '72dvh' },
        },
      },
    },
  }),
)

export const CardRow = styled('div', { base: { display: 'flex', alignItems: 'center', gap: '2' } })

export const CardLine = styled('p', {
  base: { flex: '1', minW: '0', m: '0', fontFamily: 'mincho', fontSize: 'md', fontWeight: 'heavy', lineHeight: 'snug', _short: { fontSize: 'sm' } },
})

export const Ways = styled('div', { base: { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '2' } })

export const touchSize = css({ _coarse: { '& [data-part=item], & [data-part=trigger]': { minH: '11' } } })

export const TextLink = styled('button', {
  base: {
    minH: '8',
    px: '1',
    color: 'fg.default',
    fontSize: 'sm',
    fontWeight: 'medium',
    textDecoration: 'underline',
    textDecorationThickness: '1px',
    textUnderlineOffset: '3px',
    _hover: { textDecorationThickness: '2px' },
    _active: { color: 'accent.text' },
    _coarse: { minH: '11' },
  },
})

export const OpeningGrid = styled('div', { base: { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '2' } })

export const OpeningButton = styled('button', {
  base: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    gap: '1',
    p: '2',
    borderRadius: 'lg',
    bg: 'card',
    boxShadow: 'inset 0 0 0 1px {colors.border.strong}',
    textAlign: 'left',
    transition: 'box-shadow {durations.fast}',
    _hover: { boxShadow: 'inset 0 0 0 2px {colors.accent}' },
    _active: { bg: 'card.hover' },
    _motionReduce: { transition: 'none' },
  },
})

export const OpeningName = styled('strong', { base: { fontFamily: 'mincho', fontSize: 'md', fontWeight: 'heavy', lineHeight: 'snug' } })

export const OpeningText = styled('span', { base: { color: 'fg.muted', fontSize: 'xs', lineHeight: 'normal' } })

export const Recommended = styled('span', {
  base: {
    position: 'absolute',
    top: '1',
    left: '1',
    zIndex: '1',
    px: '1.5',
    py: '0.5',
    borderRadius: 'sm',
    bg: 'accent',
    color: 'accent.contrast',
    fontSize: 'xs',
    fontWeight: 'bold',
    lineHeight: 'tight',
  },
})
