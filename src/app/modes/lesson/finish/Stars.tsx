import { useTranslation } from 'react-i18next'
import { Flex, styled } from 'styled-system/jsx'

export const STAR_PATH = 'M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.2-5.9 3.2 1.2-6.5L2.5 9.5l6.6-.9z'

const Star = styled('svg', {
  base: {
    fill: 'none',
    stroke: 'border.strong',
    strokeWidth: '1.6',
    strokeLinejoin: 'round',
    '&[data-won]': { fill: 'highlight', stroke: 'highlight' },
    '&[data-won]:not([data-still])': {
      animationName: 'slide-from-bottom, fade-in',
      animationDuration: 'slowest',
      animationTimingFunction: 'ease-out',
      animationFillMode: 'backwards',
    },
  },
  variants: { size: { sm: { w: '6', h: '6' }, md: { w: '9', h: '9' } } },
  defaultVariants: { size: 'md' },
})

type StarsProps = { count: number; total?: number; label?: string; still?: boolean; size?: 'sm' | 'md' }

export function Stars({ count, total = 3, label, still, size }: StarsProps) {
  const { t } = useTranslation()
  return (
    <Flex gap="1" flex="none" role="img" aria-label={label ?? t('finish.stars', { value: count })}>
      {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
        <Star
          key={n}
          size={size}
          viewBox="0 0 24 24"
          data-won={n <= count || undefined}
          data-still={still || undefined}
          style={{ animationDelay: `${(n - 1) * 140}ms` }}
        >
          <path d={STAR_PATH} />
        </Star>
      ))}
    </Flex>
  )
}
