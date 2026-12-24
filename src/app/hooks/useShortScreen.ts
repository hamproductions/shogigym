import { useSyncExternalStore } from 'react'
import { SHORT_SCREEN } from '@/utils/screens'

const subscribe = (listener: () => void) => {
  const media = matchMedia(SHORT_SCREEN)
  media.addEventListener('change', listener)
  return () => media.removeEventListener('change', listener)
}

/** A phone held sideways, or a computer window zoomed until it is as low as one. */
export const useShortScreen = () =>
  useSyncExternalStore(
    subscribe,
    () => matchMedia(SHORT_SCREEN).matches,
    () => false,
  )
