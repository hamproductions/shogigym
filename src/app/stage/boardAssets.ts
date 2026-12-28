import { useEffect, useRef, useState } from 'react'
import { loadBoardStyle } from '@/appearance/boardStyles'
import { loadPieceSet } from '@/appearance/pieceSets'
import { isRoom } from '@/appearance/rooms'
import { boardFailed, getSettings, loadBoardFont, loadPieceFont, useSettings, type Settings } from '@/appearance/settings'
import { preloadBakedPieces } from '@/app/hooks/useBakedPieces'
import { hasLook, loadLook } from '@/rendering/look'
import { engineSupported, holdEngine, prepareEngine } from '@/utils/engine'
import { markSettled } from '@/utils/settled'

export const loadBoard3D = () => import('@/rendering/Board3D')

export const solid = (environment: Settings['environment']) => environment !== 'diagram' && environment !== 'broadcast' && environment !== 'flat'

export const showsStandIn = (settings: Settings) => isRoom(settings.environment) && hasLook(settings)

export function preloadBoard() {
  const settings = getSettings()
  const { environment, pieceFont } = settings
  if (environment === 'diagram' || environment === 'broadcast') return
  if (environment === 'flat') {
    void preloadBakedPieces().catch(() => undefined)
    return
  }
  if (showsStandIn(settings)) void loadLook(settings).catch(() => undefined)
  void Promise.all([
    loadBoard3D(),
    loadPieceFont(pieceFont),
    loadBoardFont(),
    showsStandIn(settings) || import('@/rendering/board3d/scene').then(({ createRenderer, disposeRenderer }) => disposeRenderer(createRenderer())),
  ]).catch(() => undefined)
}

export function useEnginePreload(boardShown: boolean, boardReady: boolean) {
  const release = useRef<(() => void) | null>(null)
  useEffect(() => {
    release.current = holdEngine()
    return () => release.current?.()
  }, [])
  useEffect(() => {
    if (boardReady) release.current?.()
  }, [boardReady])
  useEffect(() => {
    if (!boardShown) return
    const start = () => {
      const engine = engineSupported() ? prepareEngine().catch((error) => console.warn('engine preload failed', error)) : Promise.resolve()
      void engine.then(markSettled)
    }
    if (typeof window.requestIdleCallback !== 'function') {
      const timer = window.setTimeout(start, 200)
      return () => window.clearTimeout(timer)
    }
    const idle = window.requestIdleCallback(start, { timeout: 2000 })
    return () => window.cancelIdleCallback(idle)
  }, [boardShown])
}

export function usePieceAssetsKey() {
  const settings = useSettings()
  const [ready, setReady] = useState<{ style: Settings['boardStyle']; key: string }>()
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    let live = true
    let done = 0
    setProgress(0)
    const loaded = () => {
      if (live) setProgress(++done)
    }
    Promise.all([
      loadPieceFont(settings.pieceFont).then(loaded),
      loadPieceSet(settings.pieceSet, settings.pieceGuide).then(loaded),
      loadBoardStyle(settings.boardStyle).then(loaded),
      document.fonts.load('800 64px "Shippori Mincho B1"').then(loaded),
    ])
      .catch((error: unknown) => {
        if (live) {
          setReady({ style: settings.boardStyle, key: `error:${error instanceof Error ? error.message : String(error)}` })
          if (solid(getSettings().environment)) boardFailed()
        }
        throw error
      })
      .then(
        () => live && setReady({ style: settings.boardStyle, key: `${settings.pieceFont}|${settings.pieceSet}|${settings.pieceGuide}|${settings.boardStyle}` }),
        () => undefined,
      )
    return () => {
      live = false
    }
  }, [settings.pieceFont, settings.pieceSet, settings.pieceGuide, settings.boardStyle])
  const key = ready?.style === settings.boardStyle ? ready.key : ''
  return { key, progress: { phase: 'assets' as const, done: progress, total: 4 } }
}
