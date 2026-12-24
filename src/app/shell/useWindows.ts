import { useEffect, useState } from 'react'
import type { SettingsTab } from '@/app/dialogs/SettingsDialog'

const CAMERA_OPEN = 'joseki-practice:camera-open:v1'

export function useWindows() {
  const [palette, setPalette] = useState(false)
  const [showImport, setShowImport] = useState(false)
  const [cameraOpen, setCameraOpen] = useState(false)
  useEffect(() => {
    try {
      if (localStorage.getItem(CAMERA_OPEN) === '1') setCameraOpen(true)
    } catch {
      return
    }
  }, [])
  useEffect(() => {
    try {
      localStorage.setItem(CAMERA_OPEN, cameraOpen ? '1' : '0')
    } catch {
      return
    }
  }, [cameraOpen])
  const [cameraLive, setCameraLive] = useState(false)
  const [showTrends, setShowTrends] = useState(false)
  const [report, setReport] = useState(false)
  const [showSettings, setShowSettings] = useState<SettingsTab | null>(null)
  const [showViewer, setShowViewer] = useState(false)
  return {
    palette,
    setPalette,
    showImport,
    setShowImport,
    cameraOpen,
    setCameraOpen,
    cameraLive,
    setCameraLive,
    showTrends,
    setShowTrends,
    report,
    setReport,
    showSettings,
    setShowSettings,
    showViewer,
    setShowViewer,
  }
}

export type Windows = ReturnType<typeof useWindows>
