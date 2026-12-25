import { styled } from 'styled-system/jsx'

const railButton = {
  w: '100%',
  maxW: '64px',
  minH: '58px',
  p: '{spacing.2} 0',
  flexDirection: 'column',
  justifyContent: 'center',
  gap: '1',
  color: 'fg.muted',
  '&[data-on]': { bg: 'accent.soft', color: 'accent.text', _hover: { bg: 'accent.soft', color: 'accent.text' } },
  _short: { w: '44px', minH: '44px', p: '0' },
} as const

const compactButton = {
  flex: '1',
  w: 'auto',
  minW: '0',
  maxW: 'none',
  minH: '44px',
  borderRadius: 'lg',
  '.app-shell[data-room] &': { minH: '40px' },
  gap: '4px',
  p: '0',
  justifyContent: 'center',
  '&[data-on]': { bg: 'accent.soft', color: 'accent.text', _hover: { bg: 'accent.soft', color: 'accent.text' } },
} as const

export const RailNav = styled('nav', {
  base: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1',
    minH: '0',
    p: '{spacing.3} 0',
    bg: 'surface.1',
    borderRight: '1px solid {colors.border}',
    overflowY: 'auto',
    scrollbarWidth: 'none',
    '.app-shell[data-fs] > &': { display: 'none' },
    '.app-shell[data-room] > &': {
      m: '{spacing.2} 0 {spacing.2} {spacing.2}',
      border: '0',
      borderRadius: 'xl',
      boxShadow: 'inset 0 0 0 1px {colors.border}, {shadows.md}',
    },
    _compact: {
      '.app-shell[data-room] > &': { m: '0 6px 6px' },
      gridRow: '3',
      flexDirection: 'row',
      alignItems: 'stretch',
      gap: '0',
      p: '4px',
      borderRight: '0',
      borderTop: '1px solid {colors.border}',
      overflow: 'hidden',
      '.app-shell[data-focus] > &': { display: 'none' },
      '.app-shell[data-covered] > &': { visibility: 'hidden' },
    },
    _short: { gap: '2px', pt: '1' },
  },
})

export const RailButton = styled('button', {
  base: {
    flex: 'none',
    display: 'flex',
    alignItems: 'center',
    borderRadius: 'md',
    transition: 'background {durations.fast}, color {durations.fast}',
    _hover: { bg: 'surface.2', color: 'fg.default' },
    _disabled: { opacity: '0.35' },
  },
  variants: {
    kind: {
      bar: {
        ...railButton,
        _compact: compactButton,
      },
      sound: { ...railButton, _compact: compactButton },
      menu: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        gap: '2.5',
        w: '100%',
        minH: '44px',
        p: '0 {spacing.3}',
        color: 'fg.default',
        '&[data-on]': { bg: 'accent.soft', _hover: { bg: 'accent.soft' } },
      },
    },
  },
  defaultVariants: { kind: 'bar' },
})

export const RailLabel = styled('span', {
  base: {
    maxW: '100%',
    lineHeight: 'tight',
    textAlign: 'center',
    textWrap: 'balance',
    fontFamily: 'sans',
    fontWeight: 'bold',
    '&.app-ja': { letterSpacing: 'normal' },
    _short: { display: 'none' },
  },
  variants: {
    kind: {
      bar: {
        fontSize: '2xs',
        _compact: { fontSize: 'min({fontSizes.2xs}, max(11px, 3.4vw))', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
      },
      sound: { fontSize: '2xs', _compact: { display: 'none' } },
      menu: { fontSize: 'md', _short: { display: 'inline' } },
    },
  },
  defaultVariants: { kind: 'bar' },
})

export const RailSlot = styled('div', { base: { position: 'relative', _compact: { flex: '1', display: 'flex', minW: '0' } } })
