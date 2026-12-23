import { useTranslation } from 'react-i18next'
import { Flex, styled } from 'styled-system/jsx'

const OUTLINE = 'M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.2-5.9 3.2 1.2-6.5L2.5 9.5l6.6-.9z'

const Star = styled('svg', {
  base: {
    w: '9',
    h: '9',
    fill: 'none',
    stroke: 'border.strong',
    strokeWidth: '1.6',
    strokeLinejoin: 'round',
    '&[data-won]': {
      fill: 'highlight',
      stroke: 'highlight',
      animationName: 'slide-from-bottom, fade-in',
      animationDuration: 'slowest',
      animationTimingFunction: 'ease-out',
      animationFillMode: 'backwards',
    },
  },
})

export function Stars({ count }: { count: number }) {
  const { t } = useTranslation()
  return (
    <Flex gap="1" flex="none" role="img" aria-label={t('finish.stars', { value: count })}>
      {[1, 2, 3].map((n) => (
        <Star key={n} viewBox="0 0 24 24" data-won={n <= count || undefined} style={{ animationDelay: `${(n - 1) * 140}ms` }}>
          <path d={OUTLINE} />
        </Star>
      ))}
    </Flex>
  )
}
