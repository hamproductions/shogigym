import { cva } from 'styled-system/css'
import { styled } from 'styled-system/jsx'

export const SheetTitle = styled('h2', {
  base: { m: '{spacing.2} 0 0', fontFamily: 'mincho', fontWeight: 'heavy', fontSize: 'xl', lineHeight: 'snug' },
})

export const Remember = styled('p', {
  base: {
    m: '{spacing.3} 0',
    p: '{spacing.3} {spacing.4}',
    borderRadius: 'lg',
    bg: 'warning.soft',
    fontFamily: 'mincho',
    fontWeight: 'heavy',
    fontSize: 'xl',
    lineHeight: 'snug',
    textWrap: 'balance',
    wordBreak: 'auto-phrase',
  },
})

export const BlockTitle = styled('h3', { base: { m: '{spacing.5} 0 {spacing.2}', fontSize: 'md', fontWeight: 'bold' } })

export const PictureGrid = styled('ul', {
  base: { display: 'grid', gap: '2.5', m: '0', p: '0', listStyle: 'none' },
  variants: {
    layout: {
      screen: { gridTemplateColumns: 'repeat(auto-fill, minmax(min(136px, 100%), 1fr))' },
      paper: { gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' },
      pair: { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
      pairs: { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', columnGap: '5' },
      list: { gridTemplateColumns: 'minmax(0, 1fr)' },
    },
  },
  defaultVariants: { layout: 'screen' },
})

const picture = cva({
  base: {
    layerStyle: 'card',
    display: 'flex',
    flexDirection: 'column',
    gap: '1',
    w: '100%',
    h: '100%',
    p: '2',
    textAlign: 'left',
    lineHeight: 'snug',
  },
  variants: {
    pressable: {
      true: { _hover: { bg: 'card.hover' }, '&[aria-pressed=true]': { boxShadow: 'inset 0 0 0 2px {colors.accent}' } },
    },
  },
})

export const PictureCard = styled('div', picture)

export const PictureButton = styled('button', picture, { defaultProps: { type: 'button', pressable: true } })

export const CardTitle = styled('strong', { base: { display: 'block', mt: '1', fontSize: 'sm', fontWeight: 'bold' } })

export const CardText = styled('span', { base: { display: 'block', color: 'fg.muted', fontSize: 'sm', lineHeight: 'normal' } })

export const ToneMark = styled('span', {
  base: { mr: '1', fontWeight: 'bold' },
  variants: { tone: { good: { color: 'success' }, bad: { color: 'danger' } } },
})

export const HiddenText = styled('span', { base: { srOnly: true } })

export const LadderRow = styled('li', { base: { display: 'grid', gridTemplateColumns: '36px 4.5em 1fr 2em', alignItems: 'center', gap: '2', fontSize: 'sm' } })

export const LadderTrack = styled('span', { base: { display: 'block', h: '3', borderRadius: 'full', bg: 'surface.3', overflow: 'hidden' } })

export const LadderBar = styled('span', { base: { display: 'block', h: '100%', borderRadius: 'full', bg: 'highlight', printColorAdjust: 'exact' } })

export const Paper = styled('section', {
  base: {
    position: 'fixed',
    top: '0',
    left: '-10000px',
    w: '186mm',
    bg: 'white',
    color: 'fg.default',
    colorScheme: 'light',
    fontFamily: 'sans',
    fontSize: 'sm',
    printColorAdjust: 'exact',
    _print: {
      position: 'static',
      mx: 'auto',
      '& &, body:has(> &) > :not(&)': { display: 'none' },
      '& &, html:has(> body > &), body:has(> &)': { bg: 'white' },
    },
  },
})
