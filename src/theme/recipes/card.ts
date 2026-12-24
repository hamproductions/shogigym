import { defineSlotRecipe } from '@pandacss/dev'

export const card = defineSlotRecipe({
  className: 'card',
  slots: ['root', 'title', 'body'],
  base: {
    root: {
      '--tone': '{colors.card}',
      bg: 'color-mix(in srgb, var(--tone) 9%, {colors.card})',
      borderRadius: 'l3',
      boxShadow: 'inset 0 0 0 1px {colors.border}, {shadows.sm}',
      mt: '3',
      px: '4',
      py: '3',
      '& > strong': {
        display: 'block',
        fontFamily: 'mincho',
        fontSize: 'lg',
        fontWeight: 'heavy',
        lineHeight: 'snug',
      },
      '& > .app-btn': {
        mt: '2',
      },
      '& p': {
        fontSize: 'sm',
        lineHeight: 'normal',
        my: '1.5',
      },
    },
    title: {
      display: 'block',
      fontFamily: 'mincho',
      fontSize: 'lg',
      fontWeight: 'heavy',
      lineHeight: 'snug',
    },
    body: {},
  },
  variants: {
    tone: {
      neutral: {},
      good: { root: { '--tone': '{colors.success}' } },
      bad: { root: { '--tone': '{colors.danger}' } },
    },
  },
  defaultVariants: {
    tone: 'neutral',
  },
})
