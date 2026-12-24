import { styled } from 'styled-system/jsx'

export const Headline = styled('h2', { base: { m: '0', fontFamily: 'mincho', fontWeight: 'heavy', fontSize: 'xl', lineHeight: 'snug' } })
export const Card = styled('section', { base: { layerStyle: 'card', mb: '4', p: '4' } })
export const Small = styled('p', { base: { m: '0', color: 'fg.muted', fontSize: 'sm', lineHeight: 'normal' } })
export const Told = styled('div', {
  base: { mt: '3', p: '{spacing.2} {spacing.3}', borderRadius: 'md', lineHeight: 'normal' },
  variants: {
    tone: { hint: { bg: 'warning.soft' }, good: { bg: 'color-mix(in srgb, {colors.success} 9%, {colors.card})' }, bad: { bg: 'danger.soft', fontSize: 'sm' } },
  },
  defaultVariants: { tone: 'hint' },
})
