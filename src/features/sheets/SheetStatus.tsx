import { useTranslation } from 'react-i18next'
import { Box } from 'styled-system/jsx'
import { Muted } from '@/app/panels/panels.styles'
import { Button } from '@/app/ui/Button'

type SheetStatusProps = { failed: boolean; onRetry: () => void; failure?: string }

export function SheetStatus({ failed, onRetry, failure }: SheetStatusProps) {
  const { t } = useTranslation()
  return (
    <Box role="status">
      <Muted>{failed ? (failure ?? t('sheets.failed')) : t('sheets.loading')}</Muted>
      {failed && (
        <Button minH="11" onClick={onRetry}>
          {t('sheets.retry')}
        </Button>
      )}
    </Box>
  )
}
