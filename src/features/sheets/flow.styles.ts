import { cva } from 'styled-system/css'
import { styled } from 'styled-system/jsx'

export const THEIRS = '#c4442a'
export const YOURS = '#4f8a2a'

export const Chart = styled('div', { base: { containerType: 'inline-size', minW: '0', lineHeight: 'snug' } })

export const Slot = styled('div', { base: { containerType: 'inline-size', minW: '0' } })

const box = cva({
  base: {
    layerStyle: 'card',
    display: 'flex',
    gap: '2',
    w: '100%',
    minW: '0',
    minH: '11',
    p: '2',
    textAlign: 'left',
    font: 'inherit',
    color: 'inherit',
    '&:is(button)': { cursor: 'pointer', transition: 'background {durations.fast}', _hover: { bg: 'card.hover' } },
    '&:focus-visible': { outline: '2px solid {colors.focus}', outlineOffset: '2px' },
    '[data-known] > &': { bg: 'success.soft' },
    '&[data-open]': { boxShadow: 'inset 3px 0 0 var(--tone), inset 0 0 0 2px {colors.accent}, {shadows.sm}' },
  },
  variants: {
    kind: {
      start: { '--tone': '{colors.fg.subtle}' },
      question: { '--tone': '{colors.highlight}' },
      do: { '--tone': '{colors.success}' },
      stop: { '--tone': '{colors.danger}' },
    },
    lay: {
      solo: { flexDirection: 'column', '@container (min-width: 420px)': { flexDirection: 'row', alignItems: 'center', gap: '3' } },
      pair: { flexDirection: 'var(--pair-dir, column)', alignItems: 'var(--pair-align, stretch)' },
      exit: { flexDirection: 'row', alignItems: 'center' },
    },
  },
})

export const NodeBox = styled('div', box)

export const NodeButton = styled('button', box)

export const Followed = styled('div', { base: { display: 'grid', alignContent: 'start', gap: '1.5', minW: '0' } })

export const BoardWrap = styled('span', {
  base: { display: 'block', flex: 'none', maxW: '100%' },
  variants: {
    lay: {
      solo: { w: '100%', maxW: '240px', maxH: '190px', alignSelf: 'center', '@container (min-width: 420px)': { w: '200px' } },
      pair: { w: 'var(--pair-board, 100%)' },
      exit: { w: '96px' },
    },
  },
})

export const Caption = styled('span', {
  base: { display: 'flex', alignItems: 'flex-start', gap: '1.5', flex: '1', minW: '0', fontSize: 'sm', fontWeight: 'medium' },
  variants: {
    kind: {
      start: { fontFamily: 'mincho', fontWeight: 'heavy', fontSize: 'md' },
      question: { fontWeight: 'bold', fontSize: 'md' },
      do: {},
      stop: {},
    },
  },
})

export const Words = styled('span', { base: { minW: '0', overflowWrap: 'break-word' } })

export const KindMark = styled('span', {
  base: {
    display: 'grid',
    placeItems: 'center',
    flex: 'none',
    w: '20px',
    h: '20px',
    borderRadius: 'full',
    fontSize: 'xs',
    fontWeight: 'bold',
    lineHeight: '1',
  },
  variants: {
    kind: {
      start: { bg: 'surface.3', color: 'fg.default' },
      question: { bg: 'warning.soft', color: 'highlight' },
      do: { bg: 'success.soft', color: 'success' },
      stop: { bg: 'danger.soft', color: 'danger' },
    },
  },
})

export const Chip = styled('span', {
  base: {
    display: 'inline-block',
    maxW: '100%',
    p: '{spacing.0.5} {spacing.2}',
    borderRadius: 'full',
    bg: 'surface.3',
    fontSize: 'xs',
    fontWeight: 'bold',
    color: 'fg.default',
    lineHeight: 'snug',
    overflowWrap: 'break-word',
    '&[data-known]': { bg: 'success.fill', color: 'onFill' },
  },
})

const wide = {
  '--flow-trunk': 'none',
  '--flow-wide': 'block',
  '--flow-arms': 'grid',
  '--flow-indent': '5px',
  '--flow-pad': '5px',
  '--flow-top': '0px',
  '--flow-justify': 'center',
} as const

export const ForkWrap = styled('div', {
  base: {
    '--flow-trunk': 'block',
    '--flow-wide': 'none',
    '--flow-arms': 'block',
    '--flow-indent': '22px',
    '--flow-pad': '0px',
    '--flow-top': '10px',
    '--flow-justify': 'flex-start',
  },
  variants: {
    cols: {
      many: {},
      two: { '@container (min-width: 520px)': wide },
      three: { '@container (min-width: 780px)': wide },
      four: { '@container (min-width: 1040px)': wide },
    },
  },
})

export const ForkBar = styled('svg', { base: { display: 'var(--flow-wide)', w: '100%', h: '14px', color: 'fg.subtle', overflow: 'visible' } })

export const Arms = styled('ul', {
  base: { display: 'var(--flow-arms)', gridTemplateColumns: 'repeat(var(--flow-cols), minmax(0, 1fr))', m: '0', p: '0', listStyle: 'none' },
})

export const Arm = styled('li', {
  base: { position: 'relative', minW: '0', pl: 'var(--flow-indent)', pr: 'var(--flow-pad)', pt: 'var(--flow-top)', pb: '1.5' },
})

export const Onward = styled('li', { base: { position: 'relative', minH: '30px', pl: '22px', pt: '10px', pb: '1.5' } })

export const Flat = styled('ul', { base: { m: '0', p: '0', listStyle: 'none' } })

export const FlatHead = styled('div', { base: { display: 'flex', alignItems: 'center', gap: '1', mt: '2', mb: '1', color: 'fg.subtle' } })

export const Rail = styled('svg', {
  base: {
    display: 'var(--flow-trunk)',
    position: 'absolute',
    top: '0',
    left: '0',
    w: '22px',
    h: '100%',
    color: 'fg.subtle',
    overflow: 'visible',
    pointerEvents: 'none',
  },
})

export const ArmHead = styled('div', { base: { display: 'flex', justifyContent: 'var(--flow-justify)', minH: '24px', alignItems: 'center', mb: '1' } })

export const Drop = styled('svg', { base: { display: 'var(--flow-wide)', w: '14px', h: '16px', mx: 'auto', color: 'fg.subtle' } })

export const Chain = styled('div', {
  base: {
    display: 'flex',
    flexDirection: 'column',
    '--pair-dir': 'row',
    '--pair-align': 'center',
    '--pair-board': '54%',
    '--joint-turn': '90deg',
  },
  variants: {
    steps: {
      two: {
        '@container (min-width: 280px)': { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto minmax(0, 1fr)', '--joint-turn': '0deg' },
        '@container (min-width: 280px) and (max-width: 519.98px)': { '--pair-dir': 'column', '--pair-align': 'stretch', '--pair-board': '100%' },
        '@container (min-width: 520px)': { '--pair-board': '150px' },
      },
      three: {
        '@container (min-width: 440px)': {
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) auto minmax(0, 1fr) auto minmax(0, 1fr)',
          '--joint-turn': '0deg',
        },
        '@container (min-width: 440px) and (max-width: 799.98px)': { '--pair-dir': 'column', '--pair-align': 'stretch', '--pair-board': '100%' },
        '@container (min-width: 800px)': { '--pair-board': '150px' },
      },
    },
  },
})

export const Joint = styled('div', {
  base: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5',
    minW: '26px',
    minH: '26px',
    maxW: '100%',
    color: 'fg.subtle',
  },
})

export const JointArrow = styled('svg', { base: { flex: 'none', w: '22px', h: '12px', my: '5px', transform: 'rotate(var(--joint-turn, 90deg))' } })

export const Again = styled('span', {
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '1.5',
    p: '{spacing.1.5} {spacing.2.5}',
    border: '1px dashed {colors.border.strong}',
    borderRadius: 'md',
    color: 'fg.muted',
    fontSize: 'sm',
  },
})

export const Detail = styled('div', { base: { mt: '2' } })
