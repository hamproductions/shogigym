import { defineLayerStyles } from '@pandacss/dev'

export const layerStyles = defineLayerStyles({
  card: {
    value: {
      '--tone': '{colors.card}',
      borderRadius: 'lg',
      background: 'color-mix(in srgb, var(--tone) 9%, {colors.card})',
      boxShadow: 'inset 0 0 0 1px {colors.border}, {shadows.sm}',
    },
  },
  disabled: {
    value: {
      cursor: 'not-allowed',
      opacity: '0.67',
      filter: 'grayscale(100%)',
    },
  },
})
