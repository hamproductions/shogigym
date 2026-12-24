import { styled } from 'styled-system/jsx'

export const StationName = styled('span', {
  base: {
    display: 'block',
    fontFamily: 'mincho',
    fontWeight: 'heavy',
    fontSize: 'md',
    lineHeight: 'snug',
    textWrap: 'balance',
    wordBreak: 'auto-phrase',
    _short: { fontSize: 'sm' },
  },
})

export const Small = styled('span', { base: { display: 'block', color: 'fg.muted', fontSize: 'xs', lineHeight: 'snug', wordBreak: 'auto-phrase' } })

export const RowButton = styled('button', {
  base: {
    layerStyle: 'card',
    display: 'grid',
    gridTemplateColumns: 'auto minmax(0, 1fr) auto',
    alignItems: 'center',
    gap: '3',
    w: '100%',
    minH: '11',
    p: '2',
    pr: '3',
    textAlign: 'left',
    transition: 'background {durations.fast}',
    _hover: { bg: 'card.hover' },
    _motionReduce: { transition: 'none' },
    _short: { display: 'flex', flexWrap: 'wrap', gap: '{spacing.1} {spacing.2}' },
    '&[data-far]': { bg: 'transparent', boxShadow: 'inset 0 0 0 1px {colors.border}' },
  },
})

export const PathItem = styled('li', {
  base: {
    position: 'relative',
    display: 'grid',
    gridTemplateColumns: '28px minmax(0, 1fr)',
    columnGap: '2',
    pb: '2.5',
    _before: { content: '""', position: 'absolute', left: '13px', top: '0', bottom: '0', w: '2px', bg: 'border.strong' },
    '&:first-child': { _before: { top: '4' } },
  },
})

export const Stop = styled('span', {
  base: {
    position: 'relative',
    display: 'grid',
    placeItems: 'center',
    w: '7',
    h: '7',
    mt: '2',
    borderRadius: 'full',
    border: '2px solid {colors.border.strong}',
    bg: 'panel',
    color: 'fg.muted',
    fontSize: 'sm',
    fontWeight: 'bold',
    lineHeight: '1',
    fontVariantNumeric: 'tabular-nums',
    '&[data-state=current]': { bg: 'accent', borderColor: 'accent', color: 'accent.contrast' },
  },
})

export const Track = styled('span', { base: { flex: '1', h: '1.5', borderRadius: 'full', bg: 'meter.track', overflow: 'hidden' } })

export const Walked = styled('span', { base: { display: 'block', h: '100%', bg: 'success.fill' } })
