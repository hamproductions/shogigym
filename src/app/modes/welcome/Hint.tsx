import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import type { HTMLStyledProps } from 'styled-system/types'
import { Icon } from '@/app/icons'
import { Button } from '@/app/ui/Button'
import { useHint, type HintId } from './hints'

export function Hint({ id, when = true, ...styles }: { id: HintId; when?: boolean } & HTMLStyledProps<'div'>) {
  const { t } = useTranslation()
  const { shown, close } = useHint(id, when)
  if (!shown) return null
  return (
    <styled.div
      role="status"
      display="flex"
      alignItems="center"
      gap="1"
      maxW="min(100%, 340px)"
      py="1"
      pl="3"
      pr="1"
      borderRadius="md"
      bg="overlay"
      color="fg.default"
      fontSize="sm"
      lineHeight="snug"
      boxShadow="inset 0 0 0 1px {colors.border.strong}, {shadows.md}"
      pointerEvents="auto"
      {...styles}
    >
      <styled.span flex="1" minW="0">
        {t(`welcome.hints.${id}`)}
      </styled.span>
      <Button variant="icon" size="sm" flex="none" onClick={close} aria-label={t('welcome.hintClose')} title={t('welcome.hintClose')}>
        <Icon name="close" size={16} />
      </Button>
    </styled.div>
  )
}
