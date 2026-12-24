import { useEffect } from 'react'
import { useLatest } from '@/app/hooks/useLatest'
import { isDone, type TsumeState } from './state'

type Actions = { next: () => void; retry: () => void; tryAgain: () => void; hint: () => void; reveal: () => void }

function actionFor(key: string, state: TsumeState, { next, retry, tryAgain, hint, reveal }: Actions) {
  if (key === 'n' || (key === 'enter' && isDone(state))) return next
  if ((key === 'r' || key === 'enter') && state.status === 'wrong') return tryAgain
  if (key === 'r') return retry
  if (key === 'i') return hint
  return key === 's' && (state.status === 'playing' || state.status === 'wrong') ? reveal : null
}

export function useTsumeKeys(on: boolean, state: TsumeState | null, actions: Actions) {
  const latest = useLatest({ state, actions })
  useEffect(() => {
    if (!on) return
    const press = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || (e.target instanceof Element && e.target.closest('input, textarea, select, button, a, [contenteditable]')))
        return
      const { state, actions } = latest.current
      const action = state && actionFor(e.key.toLowerCase(), state, actions)
      if (!action) return
      e.preventDefault()
      action()
    }
    window.addEventListener('keydown', press)
    return () => window.removeEventListener('keydown', press)
  }, [on, latest])
}
