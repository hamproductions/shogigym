import { useTranslation } from 'react-i18next'
import { styled, Wrap } from 'styled-system/jsx'
import type { Confirm } from '@/app/types'
import { Button } from '@/app/ui/Button'
import { Dialog } from '@/app/ui/Dialog'
import { useFreshPress } from '@/app/ui/useFreshPress'

export function ConfirmDialog({ confirm, onClose }: { confirm: Confirm; onClose: () => void }) {
  const { t } = useTranslation()
  const press = useFreshPress()
  return (
    <Dialog label={t('app.confirm')} role="alertdialog" onBackdrop={onClose}>
      <styled.p mt="0" mx="0" mb="4">
        {confirm.text}
      </styled.p>
      <Wrap
        onPointerDownCapture={press.onPointerDownCapture}
        onPointerCancelCapture={press.onPointerCancelCapture}
        onClickCapture={press.onClickCapture}
        gap="2"
        align="center"
        justify="flex-end"
        mt="4"
      >
        <Button onClick={onClose} autoFocus>
          {confirm.no ?? t('app.keepPlaying')}
        </Button>
        <Button
          variant="primary"
          onClick={() => {
            confirm.run()
            onClose()
          }}
        >
          {confirm.yes ?? t('app.yesStartNew')}
        </Button>
      </Wrap>
    </Dialog>
  )
}
