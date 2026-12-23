import { useTranslation } from 'react-i18next'
import { Box } from 'styled-system/jsx'
import { Muted } from '@/app/panels/panels.styles'
import { Button } from '@/app/ui/Button'

export function SheetStatus({ failed, onRetry }: { failed: boolean; onRetry: () => void }) {
  const { t } = useTranslation()
  return (
    <Box role="status">
      <Muted>{t(failed ? 'sheets.failed' : 'sheets.loading')}</Muted>
      {failed && (
        <Button minH="11" onClick={onRetry}>
          {t('sheets.retry')}
        </Button>
      )}
    </Box>
  )
}
