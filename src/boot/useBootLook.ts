import { useEffect } from 'react'
import { useLatest } from '@/app/hooks/useLatest'
import { BOOT_ID, BOOT_KEY, screenKey, type BootRecord } from './record'

const HANDOVER = 150

function remember(start: boolean) {
  const host = document.querySelector('[data-board-host]')?.getBoundingClientRect()
  if (!host?.width || !host.height) return
  const path = location.pathname.slice(import.meta.env.BASE_URL.length - 1).replace(/\/$/, '')
  const record: BootRecord = { screen: screenKey(), path, start, box: [host.left, host.top, host.width, host.height] }
  try {
    localStorage.setItem(BOOT_KEY, JSON.stringify(record))
  } catch (error) {
    console.warn('board place not saved', error)
  }
}

export function useBootLook(boardShown: boolean, start: boolean) {
  const latest = useLatest(start)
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
