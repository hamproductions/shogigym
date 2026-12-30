import { useEffect, useRef, useState, useLayoutEffect } from 'react'
import { styled } from 'styled-system/jsx'
import { Color, type ImmutablePosition } from 'tsshogi'
import { avatarSlot } from './avatars'
import { updateView } from '@/rendering/board3d/camera'
import { HALF_D, HALF_W, LEG, THICK, pieceSegments, setBoardDims } from '@/rendering/board3d/dimensions'
import { flipCameraOffset, resetTableFlip, saveSnapshot, startTableFlip, stepTableFlip } from '@/rendering/board3d/effects'
import { bindTableFlip } from '@/rendering/board3d/flipTap'
import { createFurigoma3D } from '@/rendering/board3d/furigoma'
import { bindPointer } from '@/rendering/board3d/interaction'
import { arrangeStands, zoneReporter } from '@/rendering/board3d/layout'
import { createMinimap } from '@/rendering/board3d/minimap'
import { yourSeat } from '@/rendering/board3d/pose'
import { pictureWatch } from '@/rendering/board3d/picture'
import { drawMarks } from '@/rendering/board3d/marks'
import { keepView } from '@/rendering/board3d/onScreen'
import { liftSelected, piecePreparation, rebuild, stepAnimations } from '@/rendering/board3d/pieces'
import { createPower, moveEvent, type Power } from '@/rendering/board3d/power'
import { buildScene, createRenderer, disposeRenderer, disposeScene } from '@/rendering/board3d/scene'
import { preparePieceEnvironment } from '@/rendering/board3d/materials'
import * as THREE from 'three'
import { disposePiece, pieceMesh } from '@/rendering/board3d/piece'
import { clearFaceTextures } from '@/rendering/board3d/textures'
import { disposeUnusedResource } from '@/rendering/board3d/resources'
import { shadowUpdater } from '@/rendering/board3d/shadows'
import { frameOf, placeCanvas, sameFrame, type Frame } from '@/rendering/board3d/stage'
import { shaderKeeper } from '@/rendering/board3d/shaders'
import type { Board3DProps, SceneState } from '@/rendering/board3d/types'
import { SNAPSHOT_EVENT } from '@/utils/events'
import { getSettings, loadBoardFont, playSound, subscribeSettings } from '@/appearance/settings'
import { nextTask } from '@/utils/nextTask'
import { answering } from '@/utils/pressFirst'
import { boardLabel } from './boardLabel'

export type { Board3DProps, BoardArrow, StandZones, ZoneRect } from '@/rendering/board3d/types'

const MOST_LOSSES = 3
const LOSSES_WITHIN = 60000
const ROOM_AFTER = 800
const WAITS_FOR_PEOPLE = 12000
let losses: number[] = []

// A dead GL context (lock screen, memory pressure) cannot be repaired in place, so rebuild the scene on a fresh renderer.
export function Board3D(props: Board3DProps) {
  const [epoch, setEpoch] = useState(0)
  const onContextLost = () => {
    const now = performance.now()
    losses = [...losses.filter((at) => now - at < LOSSES_WITHIN), now]
    if (losses.length > MOST_LOSSES) props.onFailed?.()
    else setEpoch((n) => n + 1)
  }
  return <Board3DScene key={epoch} {...props} onContextLost={onContextLost} />
}

function Board3DScene(props: Board3DProps & { onContextLost: () => void }) {
  setBoardDims()
  const host = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  const piecesReady = useRef(false)
  const state = useRef<SceneState | null>(null)
  const latest = useRef(props)
  useLayoutEffect(() => {
    latest.current = props
  })
  useEffect(() => {
    latest.current.onReady?.(ready)
  }, [ready])
  useEffect(
    () => () => {
      latest.current.onReady?.(false)
      latest.current.onWhole?.(false)
      latest.current.onLook?.(false)
    },
    [],
  )
  const previous = useRef<ImmutablePosition | null>(null)
  const power = useRef<Power | null>(null)
  const flipTimer = useRef(0)
  const furigoma = useRef<ReturnType<typeof createFurigoma3D> | null>(null)
  const appearance = useRef<string | undefined>(undefined)
  const pieceFactory = useRef(pieceMesh)
  const zoneFactory = useRef(zoneReporter)
  useLayoutEffect(() => {
    zoneFactory.current = zoneReporter
  })

  useEffect(() => {
    const el = host.current!
    const renderer = createRenderer()
    const { wide = false } = latest.current
    placeCanvas(renderer.domElement, wide)
    el.appendChild(renderer.domElement)
    const minimap = getSettings().environment === 'battlefield' ? createMinimap(el) : null
    const s = buildScene(renderer)
    s.stage = el
    if (getSettings().environment !== 'battlefield') {
      s.avatars = avatarSlot({ root: s.root, camera: s.camera, dims: { thick: THICK, leg: LEG, halfW: HALF_W, halfD: HALF_D } })
      if (latest.current.cues) s.avatars.cue(latest.current.cues)
    }
    state.current = s
    if (import.meta.env.DEV) (window as unknown as { __dbg: SceneState }).__dbg = s
    const refresh = (animate = false, relayout = false) => {
      if (piecesReady.current && latest.current.assetsReady !== false) rebuild(s, latest.current, animate, null, false, relayout)
    }
    s.settle = () => refresh()
    const syncPower = () => {
      const on = getSettings().power
      if (on && !power.current) power.current = createPower(s)
      if (!on && power.current) {
        power.current.dispose()
        power.current = null
      }
    }
    syncPower()
    const unsubscribePower = subscribeSettings(syncPower)
    const renderRatio = () => Math.min(window.devicePixelRatio || 1, getSettings().environment === 'battlefield' ? 1.25 : Infinity)
    let pixelRatio = 0
    let arranged = false
    let resizePending = true
    let bufferPending = false
    let relayoutPending = false

    const measured = {} as Frame
    const resize = () => {
      const frame = frameOf(el, wide, measured)
      if (!frame) return false
      resizePending = false
      const seated = !!latest.current.seated
      const before = s.frame
      const ratioChanged = pixelRatio !== renderRatio()
      if (before && sameFrame(before, frame) && !ratioChanged && arranged === seated) return true
      pixelRatio = renderRatio()
      arranged = seated
      if (ratioChanged || before?.width !== frame.width || before.height !== frame.height) bufferPending = true
      s.frame = { ...frame }
      if (arrangeStands(frame.w, frame.h, { seated }).changed) relayoutPending = true
      return true
    }
    const observer = new ResizeObserver(() => {
      resizePending = true
    })
    observer.observe(el)

    const unbind = bindPointer(s, latest, refresh)
    const cancelPrefetch = s.room.prefetch()
    let reportFactory = zoneFactory.current
    let reportZones = reportFactory(s, latest)
    const updateShadows = shadowUpdater(s.scene)
    const picture = pictureWatch(renderer, s.scene, s.camera, (object) => s.instances.batched(object))
    let beforeRender = s.scene.onBeforeRender
    const renderWithShadows: THREE.Scene['onBeforeRender'] = (...args) => {
      beforeRender.apply(s.scene, args)
      updateShadows()
    }
    const board = new Set(s.root.children)
    /** Before the room and the people are there, only the board is drawn, over the still picture of the room. */
    const alone = (render: () => void) => {
      const hidden = s.root.children.filter((child) => child.visible && (s.plain.has(child) || !(board.has(child) || child.userData.board)))
      for (const child of hidden) child.visible = false
      try {
        render()
      } finally {
        for (const child of hidden) child.visible = true
      }
    }
    const draw = () => {
      const render = () => renderer.render(s.scene, s.camera)
      if (whole || !latest.current.still || s.flip) render()
      else alone(render)
    }
    const peopled = (time: number) => !getSettings().characters || !!s.avatars?.ready() || time - shownAt > WAITS_FOR_PEOPLE
    const complete = (time: number) => !wide || s.room.lost() || (s.room.whole() && peopled(time))

    let frame = 0
    let stale = true
    let rendered = false
    let stillFrame: Frame | undefined
    let looked = false
    let whole = false
    let told = false
    let shownAt = Infinity
    let warmed = false
    let live = true
    let boardFontReady = false
    let prepared = false
    const shaders = shaderKeeper(s, () => live)
    let onBoard = false
    const pressed = ({ target }: Event) => {
      onBoard = target instanceof Node && el.contains(target)
    }
    document.addEventListener('pointerdown', pressed, { capture: true, passive: true })
    const loop = (time: number) => {
      if (!told && !(rendered && onBoard) && answering()) {
        frame = requestAnimationFrame(loop)
        return
      }
      const dt = Math.min(0.5, (time - (s.lastTime ?? time)) / 1000)
      s.lastTime = time
      const measure = wide || resizePending || arranged !== !!latest.current.seated
      if (renderer.domElement.parentElement !== el || (measure && !resize())) {
        stale = true
        frame = requestAnimationFrame(loop)
        return
      }
      if (relayoutPending && piecesReady.current && latest.current.assetsReady !== false) {
        refresh(false, true)
        relayoutPending = false
      }
      if (s.tiltTarget > 0 || s.around.moved || s.flip || latest.current.seated) {
        s.room.need()
        s.avatars?.request()
      } else if (wide && time - shownAt > ROOM_AFTER) s.room.need()
      s.held = !whole && !!latest.current.still && !s.flip
      updateView(s, latest.current, dt)
      liftSelected(s, latest.current, dt)
      stepTableFlip(s, time, dt, refresh)
      stepAnimations(s, time)
      furigoma.current?.step(dt)
      power.current?.update(dt)
      const looks = s.around.moved || !!s.tilePov
      if (looks !== looked) latest.current.onLook?.((looked = looks))
      s.avatars?.ownBody('hand', latest.current.seated && s.frame ? yourSeat(s.frame).across : null)
      s.avatars?.update(dt * (power.current?.timeScale() ?? 1), s.flip?.way ?? 0, looks, prepared, !!power.current)
      const shake = flipCameraOffset(s, time)
      if (shake) s.camera.position.add(shake)
      const restoreCamera = power.current?.applyCamera()
      s.instances.sync(s.pieces)
      stale = picture.changed() || bufferPending || !rendered || stale
      prepared = (piecesReady.current || !warmed) && shaders.ready()
      const drew = stale && prepared
      if (drew) {
        warmed = true
        if (bufferPending) {
          renderer.setDrawingBufferSize(s.frame!.width, s.frame!.height, pixelRatio)
          bufferPending = false
        }
        beforeRender = s.scene.onBeforeRender
        s.scene.onBeforeRender = renderWithShadows
        try {
          s.instances.draw(draw)
        } finally {
          s.scene.onBeforeRender = beforeRender
        }
        stale = false
        picture.drawn()
        keepView(el, s)
        if (s.held && s.frame && s.frame !== stillFrame && !latest.current.behind) {
          stillFrame = s.frame
          latest.current.onStillFrame?.(s.frame)
        }
        shaders.drawn()
        if (whole && !told) {
          told = true
          latest.current.onWhole?.(true)
        }
      }
      if (!whole && rendered && complete(time)) whole = stale = true
      if (drew && !rendered && piecesReady.current && boardFontReady) {
        rendered = true
        shownAt = time
        setReady(true)
        if (!performance.getEntriesByName('board-first-frame').length) performance.mark('board-first-frame')
      }
      restoreCamera?.()
      if (shake) s.camera.position.sub(shake)
      if (reportFactory !== zoneFactory.current) {
        reportFactory = zoneFactory.current
        reportZones = reportFactory(s, latest)
      }
      reportZones()
      minimap?.draw(latest.current.position, latest.current.flipped)
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)

    const unbindFlip = bindTableFlip(s, el, { clear: () => power.current?.clear(), refresh })
    let lostTimer = 0
    // A browser may drop the GL context under memory pressure; once restored, rebuild every texture and piece.
    const onContextRestored = () => {
      window.clearTimeout(lostTimer)
      clearFaceTextures()
      latest.current.onContextLost()
    }
    const recoverIfLost = () => {
      if (live && renderer.getContext().isContextLost()) latest.current.onContextLost()
    }
    // Give the browser a moment to restore the context on its own before rebuilding.
    const onContextLost = () => {
      window.clearTimeout(lostTimer)
      lostTimer = window.setTimeout(recoverIfLost, 1500)
    }
    const onReturn = () => {
      if (document.visibilityState === 'hidden') return
      stale = true
      window.clearTimeout(lostTimer)
      lostTimer = window.setTimeout(recoverIfLost, 1000)
    }
    renderer.domElement.addEventListener('webglcontextlost', onContextLost)
    document.addEventListener('visibilitychange', onReturn)
    window.addEventListener('pageshow', onReturn)
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored)
    const onSnapshot = (event: Event) => saveSnapshot(s, (event as CustomEvent<string>).detail)
    window.addEventListener(SNAPSHOT_EVENT, onSnapshot)

    void loadBoardFont()
      .catch((error) => console.warn('board font not loaded', error))
      .then(() => {
        if (!live) return
        boardFontReady = true
        drawMarks(s, latest.current)
      })

    return () => {
      live = false
      window.clearTimeout(lostTimer)
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost)
      document.removeEventListener('visibilitychange', onReturn)
      window.removeEventListener('pageshow', onReturn)
      cancelAnimationFrame(frame)
      document.removeEventListener('pointerdown', pressed, { capture: true })
      furigoma.current?.dispose()
      furigoma.current = null
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored)
      window.clearTimeout(flipTimer.current)
      window.removeEventListener(SNAPSHOT_EVENT, onSnapshot)
      unbind()
      unbindFlip()
      minimap?.remove()
      cancelPrefetch()
      s.room.dispose()
      s.avatars?.dispose()
      s.check.dispose()
      observer.disconnect()
      unsubscribePower()
      power.current?.dispose()
      power.current = null
      s.instances.dispose()
      disposeScene(s.scene)
      disposeRenderer(renderer)
      if (renderer.domElement.parentElement === el) el.removeChild(renderer.domElement)
      state.current = null
      piecesReady.current = false
    }
  }, [])

  useEffect(() => {
    if (!piecesReady.current || props.assetsReady === false || appearance.current !== props.appearanceKey) return
    const prev = previous.current
    previous.current = props.position
    const s = state.current
    if (!s || (piecesReady.current && prev !== null && prev.sfen === props.position.sfen)) return
    resetTableFlip(s)
    window.clearTimeout(flipTimer.current)
    const changed = prev !== null
    const dragged = performance.now() - (s.droppedAt ?? 0) <= 400
    delete s.droppedAt
    const stepped = changed ? moveEvent(prev, props.position, latest.current.lastMove) : null
    const event = power.current ? stepped : null
    const fx = power.current
    let impacted = false
    s.onImpact =
      getSettings().environment === 'battlefield' && event?.capture
        ? () => {
            impacted = true
            power.current?.onMove({ ...event, promoted: false, check: null, mate: false, delay: 0, carried: true })
          }
        : null
    s.onLand =
      stepped && !latest.current.behind
        ? () => {
            if (getSettings().environment !== 'battlefield') playSound(stepped.capture ? 'capture' : 'move')
            latest.current.onMoveLanded?.(props.position.sfen)
            if (event) power.current?.onMove({ ...event, capture: impacted ? null : event.capture, delay: 0, carried: true })
          }
        : null
    rebuild(s, latest.current, changed && (!dragged || !!latest.current.lastMove?.endsWith('+')), prev, changed && dragged)
    piecesReady.current = true
    if (s.onLand && event) fx?.onMove({ ...event, delay: dragged ? 0 : 0.22 })
    if (event?.mate)
      flipTimer.current = window.setTimeout(() => {
        startTableFlip(s, event.color === Color.BLACK ? Color.WHITE : Color.BLACK)
      }, 4200)
    else if (!event) fx?.clear()
    s.onLand = null
    s.onImpact = null
  }, [props.position, props.assetsReady, props.appearanceKey])

  useEffect(() => {
    const s = state.current
    if (!s || props.assetsReady === false) return
    if (piecesReady.current && appearance.current === props.appearanceKey && pieceFactory.current === pieceMesh) {
      setReady(true)
      return
    }
    let live = true
    const initial = !piecesReady.current
    if (initial) setReady(false)
    const settings = getSettings()
    const pending = piecePreparation(s, latest.current.position)
    const uploaded = new Set<THREE.Texture>()
    const uploads: THREE.Texture[] = []
    let piece: THREE.Object3D | null = null
    const prepare = () => {
      if (!live) return
      const deadline = performance.now() + 6
      do {
        const texture = uploads.shift()
        if (texture) {
          s.renderer.initTexture(texture)
          continue
        }
        if (piece) {
          disposePiece(piece, true)
          piece = null
        }
        const next = pending.shift()
        if (!next) break
        piece = pieceMesh(next.type, next.color, next.grainSeed, pieceSegments(), settings, preparePieceEnvironment(s.renderer, false))
        for (const resource of piece.userData.pieceResources as Set<THREE.Texture | THREE.BufferGeometry>)
          if (resource instanceof THREE.Texture && !uploaded.has(resource)) {
            uploaded.add(resource)
            uploads.push(resource)
          }
      } while (performance.now() < deadline)
      if (uploads.length || pending.length || piece) {
        void nextTask().then(prepare)
        return
      }
      s.avatars?.reset?.()
      resetTableFlip(s)
      rebuild(s, latest.current, false)
      uploaded.forEach(disposeUnusedResource)
      piecesReady.current = true
      previous.current = latest.current.position
      appearance.current = props.appearanceKey
      pieceFactory.current = pieceMesh
      if (!initial) setReady(true)
    }
    void nextTask().then(prepare)
    return () => {
      live = false
      if (piece) disposePiece(piece)
      uploaded.forEach(disposeUnusedResource)
    }
  }, [props.appearanceKey, props.assetsReady, pieceMesh])

  useEffect(() => {
    const scene = state.current
    if (!scene || !props.furigoma) return
    const toss = createFurigoma3D(scene, props.furigoma, () => latest.current.onFurigoma?.())
    furigoma.current = toss
    return () => {
      toss.dispose()
      if (furigoma.current === toss) furigoma.current = null
    }
  }, [props.furigoma])

  useEffect(() => {
    if (state.current && props.cues) state.current.avatars?.cue(props.cues)
  }, [props.cues])

  useEffect(() => {
    if (state.current) drawMarks(state.current, latest.current)
  }, [
    props.coordinates,
    props.selected,
    props.targets,
    props.arrows,
    props.lastMove,
    props.castles,
    props.stamp,
    props.flipped,
    props.peek,
    props.peekFrom,
    props.checkSquare,
    props.pointer,
    props.heat,
  ])

  useEffect(() => {
    if (state.current) state.current.tiltTarget = props.tilted ? 1 : 0
  }, [props.tilted])

  return (
    <styled.div
      className="board3d"
      data-board-host
      ref={host}
      position={props.cover ? 'absolute' : 'relative'}
      inset={props.cover ? '0' : undefined}
      flex="1"
      minW="0"
      minH="0"
      touchAction="none"
      css={{
        '& canvas': { display: 'block' },
        '&[aria-busy=true] canvas': { visibility: 'hidden' },
        '&[data-wide]': { _before: { content: '""', position: 'absolute', inset: 'calc(-1 * var(--band, 0px)) 0' } },
      }}
      data-wide={props.wide || undefined}
      aria-busy={!ready}
      role="img"
      aria-label={boardLabel(props.position, props.lastMove)}
    ></styled.div>
  )
}
