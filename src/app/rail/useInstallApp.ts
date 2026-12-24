import { useEffect, useState } from 'react'
import { useLatest } from '@/app/hooks/useLatest'
import { INSTALL_EVENT } from '@/utils/events'

type InstallPrompt = Event & { prompt: () => Promise<{ outcome: 'accepted' | 'dismissed' }> }

let globalInstallPrompt: InstallPrompt | null = null

const retainInstallPrompt = (event: Event) => {
  event.preventDefault()
  globalInstallPrompt = event as InstallPrompt
}

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', retainInstallPrompt)
  import.meta.hot?.dispose(() => window.removeEventListener('beforeinstallprompt', retainInstallPrompt))
}

const APP_WINDOW = '(display-mode: standalone), (display-mode: fullscreen)'

export const runsInstalled = () => window.matchMedia(APP_WINDOW).matches || !!(navigator as Navigator & { standalone?: boolean }).standalone

export function useInstallApp() {
  const [prompt, setPrompt] = useState<InstallPrompt | null>(() => globalInstallPrompt)
  const [installed, setInstalled] = useState(false)
  const [help, setHelp] = useState(false)
  useEffect(() => {
    if (!help) return
    const close = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.stopPropagation()
      setHelp(false)
    }
    window.addEventListener('keydown', close, true)
    return () => window.removeEventListener('keydown', close, true)
  }, [help])
  useEffect(() => {
    const media = window.matchMedia(APP_WINDOW)
    const sync = () => setInstalled(runsInstalled())
    const available = (event: Event) => {
      event.preventDefault()
      globalInstallPrompt = event as InstallPrompt
      setPrompt(event as InstallPrompt)
    }
    const complete = () => {
      setInstalled(true)
      globalInstallPrompt = null
      setPrompt(null)
      setHelp(false)
    }
    sync()
    media.addEventListener('change', sync)
    window.addEventListener('beforeinstallprompt', available)
    window.addEventListener('appinstalled', complete)
    return () => {
      media.removeEventListener('change', sync)
      window.removeEventListener('beforeinstallprompt', available)
      window.removeEventListener('appinstalled', complete)
    }
  }, [])
  const install = async () => {
    const activePrompt = prompt || globalInstallPrompt
    if (!activePrompt) return setHelp(true)
    globalInstallPrompt = null
    setPrompt(null)
    try {
      await activePrompt.prompt()
    } catch {
      setHelp(true)
    }
  }
  const installNow = useLatest(install)
  useEffect(() => {
    const asked = () => void installNow.current()
    window.addEventListener(INSTALL_EVENT, asked)
    return () => window.removeEventListener(INSTALL_EVENT, asked)
  }, [installNow])
  return { installed, install, help, closeHelp: () => setHelp(false) }
}
