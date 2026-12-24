import { useTranslation } from 'react-i18next'
import { Kbd } from '@/components/ui'
import { focusBoard } from '@/features/board-keys/BoardKeys'
import { styled } from 'styled-system/jsx'

/** The way to the board for the keyboard; seen only while it has the focus. `skip` makes it the first stop of the page. */
export function BoardPad({ skip }: { skip?: boolean }) {
  const { t } = useTranslation()
  return (
    <styled.button
      type="button"
      position={skip ? 'fixed' : undefined}
      top={skip ? '3' : undefined}
      left={skip ? '3' : undefined}
      zIndex={skip ? 'skipLink' : undefined}
      minH="11"
      p="{spacing.2} {spacing.3}"
      borderRadius="md"
      bg="surface.2"
      color="fg.default"
      fontSize="sm"
      fontWeight="bold"
      textAlign="left"
      boxShadow="inset 0 0 0 1px {colors.border.strong}"
      css={{ '&:not(:focus-visible)': { srOnly: true } }}
      onClick={focusBoard}
      aria-keyshortcuts="B"
    >
      {t('access.toBoard')} <Kbd aria-hidden="true">B</Kbd>
    </styled.button>
  )
}
