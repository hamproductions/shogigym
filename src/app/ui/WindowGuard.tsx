import { Suspense, useEffect, useLayoutEffect, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { useLatest } from '@/app/hooks/useLatest'
import { Guard } from './Guard'
import { forgetFailedWindows } from './lazyWindow'
import { Notice } from './Notice'

let closeFailed: (() => void) | undefined

export function WindowProblem({ onClose }: { onClose?: () => void }) {
  const { t } = useTranslation()
  const [read, setRead] = useState(false)
  const close = onClose ?? (() => setRead(true))
  const closeNow = useLatest(close)
  useEffect(() => {
    const closeThis = () => closeNow.current()
    closeFailed = closeThis
    return () => {
      if (closeFailed === closeThis) closeFailed = undefined
      forgetFailedWindows()
    }
  }, [closeNow])
  if (read) return null
  return navigator.onLine ? (
    <Notice text={t('robust.window.failed')} action={t('robust.reload')} run={() => location.reload()} onClose={close} />
  ) : (
    <Notice text={t('robust.window.offline')} onClose={close} />
  )
}

type WindowGuardProps = { children: ReactNode; fallback?: ReactNode; onClose?: () => void }

export function WindowGuard({ children, fallback = null, onClose }: WindowGuardProps) {
  const isWindow = !!onClose
  useLayoutEffect(() => {
    if (isWindow) closeFailed?.()
  }, [isWindow])
  const closing = (reset: () => void) => () => {
    onClose?.()
    forgetFailedWindows()
    reset()
  }
  return (
    <Guard instead={(reset) => <WindowProblem onClose={onClose && closing(reset)} />}>
      <Suspense fallback={fallback}>{children}</Suspense>
    </Guard>
  )
}
