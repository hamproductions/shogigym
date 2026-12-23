import { styled } from 'styled-system/jsx'

export const Heading = styled('h3', {
  base: {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: '2',
    m: '0',
    fontFamily: 'mincho',
    fontWeight: 'heavy',
    fontSize: 'lg',
  },
})

export const List = styled('ul', { base: { display: 'grid', gap: '2', m: '{spacing.2} 0 0', p: '0', listStyle: 'none' } })

export const Tiles = styled('ul', {
  base: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(min(150px, 100%), 1fr))',
    gap: '2',
    m: '{spacing.2} 0 0',
    p: '0',
    listStyle: 'none',
  },
})

export const Item = styled('li', { base: { layerStyle: 'card', overflow: 'hidden', '&[data-open]': { boxShadow: 'inset 0 0 0 2px {colors.accent}' } } })

export const Tap = styled('button', {
  base: { display: 'grid', gap: '3', w: '100%', p: '3', textAlign: 'left', _hover: { bg: 'card.hover' } },
  variants: {
    layout: {
      row: { gridTemplateColumns: '132px minmax(0, 1fr)', alignItems: 'start' },
      stack: { gridTemplateColumns: 'minmax(0, 1fr)', alignContent: 'start' },
    },
  },
  defaultVariants: { layout: 'row' },
})

export const PictureFrame = styled('span', {
  base: { display: 'block', w: '100%', maxW: '340px', mx: 'auto', borderRadius: 'sm', overflow: 'hidden' },
  variants: { blank: { true: { aspectRatio: '10 / 11', bg: 'surface.2' }, false: {} } },
  defaultVariants: { blank: false },
})

export const Words = styled('span', { base: { display: 'grid', gap: '1', minW: '0', lineHeight: 'normal' } })

export const Topic = styled('span', { base: { color: 'fg.muted', fontSize: 'xs', lineHeight: 'snug' } })

export const Line = styled('span', { base: { fontSize: 'sm', '&[data-short]': { lineClamp: '4' } } })

export const Hint = styled('span', {
  base: { display: 'inline-flex', alignItems: 'center', gap: '1', color: 'accent.text', fontSize: 'xs', fontWeight: 'bold' },
})

export const More = styled('div', { base: { display: 'grid', gap: '3', p: '{spacing.0} {spacing.3} {spacing.3}', fontSize: 'sm', lineHeight: 'normal' } })

export const MoveTag = styled('strong', {
  base: { px: '0.3em', borderRadius: 'xs', whiteSpace: 'nowrap' },
  variants: {
    kind: {
      played: { bg: 'color-mix(in srgb, #c4442a 24%, transparent)', boxShadow: 'inset 0 -2px 0 #c4442a' },
      better: { bg: 'color-mix(in srgb, #2f8f4e 24%, transparent)', boxShadow: 'inset 0 -2px 0 #2f8f4e' },
    },
  },
})
