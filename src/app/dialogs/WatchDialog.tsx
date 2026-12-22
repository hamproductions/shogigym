import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { styled, Wrap } from 'styled-system/jsx'
import type { Watch } from '@/app/modes/view/useWatch'
import { WatchOptions } from '@/app/stage/WatchOptions'
import { Button } from '@/app/ui/Button'
import { Dialog } from '@/app/ui/Dialog'
import { SegmentedField } from '@/app/ui/Segmented'

export type WatchOrder = 'random' | 'sente' | 'gote'

export function WatchDialog({ watch, onClose, onStart }: { watch: Watch; onClose: () => void; onStart: (order: WatchOrder) => void }) {
  const { t } = useTranslation()
  const [order, setOrder] = useState<WatchOrder>('random')
  return (
    <Dialog label={t('watch.title')} onBackdrop={onClose}>
      <styled.h2 mb="2">{t('watch.title')}</styled.h2>
      <WatchOptions watch={watch} />
      <SegmentedField<WatchOrder>
        label={t('watch.order')}
        value={order}
        options={[
          { v: 'random', t: t('watch.furigoma') },
          { v: 'sente', t: `${t('watch.kamite')} · ${t('common.sente')}` },
          { v: 'gote', t: `${t('watch.shimote')} · ${t('common.sente')}` },
        ]}
        onChange={setOrder}
      />
      <Wrap gap="2" align="center" justify="flex-end" mt="4">
        <Button onClick={onClose}>{t('app.cancel')}</Button>
        <Button variant="primary" autoFocus onClick={() => onStart(order)}>
          {t('newGame.start')}
        </Button>
      </Wrap>
    </Dialog>
  )
}
