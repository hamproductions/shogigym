import { useEffect } from 'react'
import { useLatest } from '@/app/hooks/useLatest'
import { stageSize } from '@/rendering/board3d/stage'
import { BOOT_ID, BOOT_KEY, screenKey, type BootRecord } from './record'

const HANDOVER = 150

function remember({ start, turned }: Pick<BootRecord, 'start' | 'turned'>) {
  const stage = document.querySelector('[data-board-host]')
  const host = stage && stageSize(stage)
  if (!host?.w || !host.h) return
  const path = location.pathname.slice(import.meta.env.BASE_URL.length - 1).replace(/\/$/, '')
  const record: BootRecord = { screen: screenKey(), path, start, turned, box: [host.left, host.top, host.w, host.h], free: [host.above, host.below] }
  try {
    localStorage.setItem(BOOT_KEY, JSON.stringify(record))
  } catch (error) {
    console.warn('board place not saved', error)
  }
}

export function useBootLook(boardShown: boolean, start: boolean, turned: boolean) {
  const latest = useLatest({ start, turned })
  useEffect(() => {
    if (!boardShown) return
    const handover = window.setTimeout(() => document.getElementById(BOOT_ID)?.replaceChildren(), HANDOVER)
    const leave = () => remember(latest.current)
    window.addEventListener('pagehide', leave)
    return () => {
      window.clearTimeout(handover)
      window.removeEventListener('pagehide', leave)
    }
  }, [boardShown, latest])
}
