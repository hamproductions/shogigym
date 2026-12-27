import { useEffect, useLayoutEffect } from 'react'
import { useLatest } from '@/app/hooks/useLatest'
import { stageSize } from '@/rendering/board3d/stage'
import { BOOT_ID, BOOT_KEY, screenKey, type BootRecord } from './record'

const HANDOVER = 150

function remember({ start, turned, emptyStands }: Pick<BootRecord, 'start' | 'turned' | 'emptyStands'>) {
  const stage = document.querySelector('[data-board-host]')
  if (!stage) return
  const host = stageSize(stage)
  if (!host.w || !host.h) return
  const { width, height } = emptyStands === undefined ? { width: host.w, height: host.h } : stage.getBoundingClientRect()
  const path = location.pathname.slice(import.meta.env.BASE_URL.length - 1).replace(/\/$/, '')
  const record: BootRecord = {
    screen: screenKey(),
    path,
    start,
    turned,
    emptyStands,
    box: [host.left, host.top, width, height],
    free: [host.above, host.below],
  }
  try {
    localStorage.setItem(BOOT_KEY, JSON.stringify(record))
  } catch (error) {
    console.warn('board place not saved', error)
  }
}

export function useBootLook(boardShown: boolean, start: boolean, turned: boolean, emptyStands?: boolean) {
  const latest = useLatest({ start, turned, emptyStands })
  const flat = emptyStands !== undefined
  useLayoutEffect(() => {
    if (!boardShown) return
    const clear = () => document.getElementById(BOOT_ID)?.replaceChildren()
    if (flat) return clear()
    const handover = window.setTimeout(clear, HANDOVER)
    return () => window.clearTimeout(handover)
  }, [boardShown, flat])
  useEffect(() => {
    if (!boardShown) return
    const leave = () => remember(latest.current)
    window.addEventListener('pagehide', leave)
    return () => window.removeEventListener('pagehide', leave)
  }, [boardShown, latest])
}
