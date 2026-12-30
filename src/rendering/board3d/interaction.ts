import * as THREE from 'three'
import { Color, PieceType, Square } from 'tsshogi'
import { LOOK_HOME_EVENT } from '@/utils/events'
import { ownSwipes } from '@/utils/ownSwipes'
import { bindAround, goHome } from './around'
import { squareAt, squareX, squareZ } from './dimensions'
import { squareFrame, squareTile } from './marks'
import { disposePiece, ghostPiece } from './piece'
import type { Latest, SceneState } from './types'

type Pick = { kind: 'square'; square: Square } | { kind: 'hand'; color: Color; type: PieceType } | { kind: 'arrow'; usi: string }

const LEGAL = { fill: 0x3fae5a, edge: 0x1f7a3a, opacity: 0.55 }
const FINGER = 24
const ABOUT = 1.5
const TWICE = 320
const ILLEGAL = { fill: 0x8a8a8a, edge: 0x5a5a5a, opacity: 0.3 }

const secondary = ({ pointerType, button, ctrlKey }: PointerEvent) => pointerType === 'mouse' && (button === 2 || (button === 0 && ctrlKey))

const squareOwner = (object: THREE.Object3D) => {
  let o: THREE.Object3D | null = object
  while (o && !o.userData.square) o = o.parent
  return o
}

function dropMarker(root: THREE.Group) {
  const fill = squareTile(LEGAL.fill, LEGAL.opacity)
  fill.rotation.x = -Math.PI / 2
  fill.visible = false
  const edge = squareFrame(0.62, new THREE.MeshBasicMaterial({ color: LEGAL.edge, depthWrite: false }))
  edge.position.z = 0.001
  fill.add(edge)
  root.add(fill)
  return {
    hide: () => void (fill.visible = false),
    show: (sq: Square | null, legal: boolean) => {
      fill.visible = !!sq
      if (!sq) return
      const look = legal ? LEGAL : ILLEGAL
      fill.position.set(squareX(sq.file), 0.008, squareZ(sq.rank))
      fill.material.color.set(look.fill)
      fill.material.opacity = look.opacity
      edge.material.color.set(look.edge)
    },
  }
}

export function bindPointer(s: SceneState, latest: Latest, rebuild: () => void) {
  const canvas = s.renderer.domElement
  const stage = canvas.parentElement!
  const active = () => canvas.parentElement === stage
  const raycaster = new THREE.Raycaster()
  const pointer = new THREE.Vector2()
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0)
  const drop = dropMarker(s.root)
  let down: { pick: Pick; x: number; y: number; pointerId: number } | null = null
  let ghost: THREE.Object3D | null = null
  let lastFree: { at: number; x: number; y: number } | null = null
  const around = bindAround(s)
  const home = () => {
    s.tilePov = null
    goHome(s.around)
  }
  const holds = (from: Pick) => {
    if (from.kind === 'arrow') return false
    const { movable, premove, position } = latest.current
    const owner = from.kind === 'square' ? position.board.at(from.square)?.color : from.color
    return owner != null && (owner === (movable === undefined ? position.color : movable) || owner === premove)
  }

  const ray = (event: MouseEvent) => {
    const rect = canvas.getBoundingClientRect()
    pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1)
    raycaster.setFromCamera(pointer, s.camera)
  }

  const localPoint = () => {
    const hit = new THREE.Vector3()
    if (!raycaster.ray.intersectPlane(plane, hit)) return null
    return s.root.worldToLocal(hit)
  }

  const distanceTo = (point: THREE.Vector3) => {
    const rect = canvas.getBoundingClientRect()
    const p = point.project(s.camera)
    return Math.hypot(((p.x - pointer.x) * rect.width) / 2, ((p.y - pointer.y) * rect.height) / 2)
  }

  const nearTag = () => {
    return s.tags
      .map((tag) => ({ tag, d: distanceTo(tag.getWorldPosition(new THREE.Vector3())) }))
      .filter((t) => t.d < 22)
      .sort((a, b) => a.d - b.d)[0]
  }

  /** From a low seat a piece stands in front of the square behind it. A place where the piece in hand may go wins. */
  const behind = (front: Square, square: Square, z: number) => {
    const { selected, targets } = latest.current
    if (square.equals(front) || !targets.some((target) => target.equals(square))) return false
    return (selected instanceof Square && selected.equals(front)) || Math.abs(z - squareZ(square.rank)) < 0.32
  }

  const pick = (): Pick | null => {
    const tag = latest.current.onArrow && nearTag()
    if (tag && !s.drag) return { kind: 'arrow', usi: tag.tag.userData.usi as string }
    const p = localPoint()
    const square = p && squareAt(p.x, p.z)
    const ground = square ? ({ kind: 'square', square } as const) : null
    if (s.drag) return ground
    const handHit = raycaster.intersectObjects(s.handMeshes, true)[0]
    if (handHit) {
      let owner = handHit.object
      while (owner.parent && !s.handMeshes.includes(owner)) owner = owner.parent
      return { kind: 'hand', ...(owner.userData as { color: Color; type: PieceType }) }
    }
    const pieceHit = raycaster.intersectObjects(s.pieces.children, true).find((h) => squareOwner(h.object))
    const front = pieceHit && (squareOwner(pieceHit.object)!.userData.square as Square)
    if (!front || (ground && behind(front, ground.square, p!.z))) return ground
    return { kind: 'square', square: front }
  }

  /** How far the finger is from the middle of what it touched. */
  const fromMiddle = (hit: Pick | null) => {
    if (hit?.kind === 'square') return distanceTo(s.root.localToWorld(new THREE.Vector3(squareX(hit.square.file), 0, squareZ(hit.square.rank))))
    const piece = hit?.kind === 'hand' && s.handMeshes.find(({ userData }) => userData.type === hit.type && userData.color === hit.color)
    return piece ? distanceTo(piece.getWorldPosition(new THREE.Vector3())) : Infinity
  }

  /** A finger on the edge of a square takes the place beside it that can be played, but never from an empty square it is closer to. */
  const aimed = (event: PointerEvent, hit: Pick | null): Pick | null => {
    const { forgiving, targets, selected, movable, premove, position } = latest.current
    if (!forgiving || event.pointerType === 'mouse' || hit?.kind === 'arrow' || (movable ?? premove) == null) return hit
    const mine = (color?: Color) => color !== undefined && (color === movable || color === premove)
    const places: { pick: Pick; at: () => THREE.Vector3 }[] = [
      ...(s.drag || selected !== null ? targets : []).map((square) => ({
        pick: { kind: 'square', square } as const,
        at: () => s.root.localToWorld(new THREE.Vector3(squareX(square.file), 0, squareZ(square.rank))),
      })),
      ...(s.drag ? [] : s.pieces.children)
        .filter((piece) => piece.userData.square && mine(position.board.at(piece.userData.square as Square)?.color))
        .map((piece) => ({
          pick: { kind: 'square', square: piece.userData.square as Square } as const,
          at: () => piece.getWorldPosition(new THREE.Vector3()),
        })),
      ...(s.drag ? [] : s.handMeshes)
        .filter((piece) => mine(piece.userData.color as Color))
        .map((piece) => ({
          pick: { kind: 'hand', color: piece.userData.color as Color, type: piece.userData.type as PieceType } as const,
          at: () => piece.getWorldPosition(new THREE.Vector3()),
        })),
    ]
    const same = (pick: Pick) =>
      pick.kind === 'square'
        ? hit?.kind === 'square' && pick.square.equals(hit.square)
        : pick.kind === 'hand' && hit?.kind === 'hand' && pick.type === hit.type && pick.color === hit.color
    if (places.some((place) => same(place.pick))) return hit
    const near = places.map((place) => ({ ...place, d: distanceTo(place.at()) })).sort((a, b) => a.d - b.d)[0]
    const taken = hit?.kind !== 'square' || !!position.board.at(hit.square)
    return near && near.d < Math.min(FINGER, fromMiddle(hit) * (taken ? ABOUT : 1)) ? near.pick : hit
  }

  const clearGhost = () => {
    if (ghost) {
      s.marks.remove(ghost)
      disposePiece(ghost)
    }
    ghost = null
  }

  const startDrag = (from: Pick) => {
    if (from.kind === 'arrow') return
    const mesh =
      from.kind === 'square'
        ? s.pieces.children.find((m) => (m.userData.square as Square | undefined)?.equals(from.square))
        : s.handMeshes.find((m) => m.userData.type === from.type && m.userData.color === from.color)
    if (!mesh) return
    const toMove = latest.current.movable === undefined ? latest.current.position.color : latest.current.movable
    const owner = from.kind === 'square' ? latest.current.position.board.at(from.square)?.color : from.color
    if (owner !== toMove) {
      if (owner == null || owner !== latest.current.premove) return
      down = null
      if (from.kind === 'square') latest.current.onSquare(from.square)
      else latest.current.onHand(from.color, from.type)
      return
    }
    if (from.kind === 'square') latest.current.onSquare(from.square)
    else latest.current.onHand(from.color, from.type)
    s.drag = { mesh, from: from.kind === 'square' ? from.square : from.type }
  }

  const showGhost = (sq: Square) => {
    const { drag } = s
    if (!drag) return
    const onBoard = drag.from instanceof Square ? latest.current.position.board.at(drag.from) : null
    const type = onBoard?.type ?? (drag.mesh.userData.type as PieceType | undefined)
    const color = onBoard?.color ?? (drag.mesh.userData.color as Color | undefined)
    if (type === undefined || color === undefined) return
    ghost = ghostPiece(type, color)
    ghost.position.set(squareX(sq.file), 0, squareZ(sq.rank))
    ghost.userData.at = sq.usi
    s.marks.add(ghost)
  }

  const onDown = (event: PointerEvent) => {
    if (!active()) return
    const fingers = around.press(event)
    stage.setPointerCapture(event.pointerId)
    if (fingers > 1) return letGo()
    if (event.button !== 0 || !event.isPrimary || secondary(event)) return
    if (s.flip || s.tilePov) {
      down = null
      return
    }
    ray(event)
    const hit = aimed(event, pick())
    if (!hit) return
    down = { pick: hit, x: event.clientX, y: event.clientY, pointerId: event.pointerId }
  }

  const onMove = (event: PointerEvent) => {
    if (!active()) return
    if (!s.drag && around.drag(event, !down || !holds(down.pick))) {
      down = null
      stage.style.cursor = 'grabbing'
      return
    }
    if (s.flip || s.tilePov) {
      stage.style.cursor = 'grab'
      return
    }
    ray(event)
    const hit = s.drag ? aimed(event, pick()) : pick()
    stage.style.cursor = hit && (hit.kind !== 'square' || latest.current.position.board.at(hit.square) || latest.current.targets.length) ? 'pointer' : 'grab'
    const hovered =
      hit?.kind === 'square'
        ? s.pieces.children.find((piece) => piece.userData.square?.equals(hit.square))
        : hit?.kind === 'hand'
          ? s.handMeshes.find((piece) => piece.userData.type === hit.type && piece.userData.color === hit.color)
          : undefined
    const spec = hovered?.userData.figure?.userData.spec
    stage.title = spec ? `${spec.name} · ${spec.moves}` : ''
    if (!down || event.pointerId !== down.pointerId) return
    const moved = Math.hypot(event.clientX - down.x, event.clientY - down.y) > 6
    if (!s.drag && moved) startDrag(down.pick)
    if (!s.drag) return
    const p = localPoint()
    if (p && !s.drag.mesh.userData.historical) s.drag.mesh.position.set(p.x, 0.6, p.z)
    const sq = hit?.kind === 'square' ? hit.square : null
    const legal = !!sq && (latest.current.targets ?? []).some((t) => t.equals(sq))
    if (ghost && (!legal || ghost.userData.at !== sq?.usi)) clearGhost()
    if (legal && sq && !ghost) showGhost(sq)
    if (sq) drop.show(sq, legal)
    else drop.hide()
  }

  const onUp = (event: PointerEvent) => {
    if (!active()) return
    if (around.release(event)) {
      down = null
      return
    }
    if (secondary(event)) return lookFromTile(event)
    if (event.button === 0 && s.tilePov) return exitOnClick(event)
    if (event.button !== 0 || (down && event.pointerId !== down.pointerId)) return
    if (s.flip) {
      down = null
      return
    }
    if (!s.drag) twice(event)
    if (!down) return
    ray(event)
    const hit = aimed(event, pick())
    if (s.drag) {
      const { from } = s.drag
      s.drag = null
      drop.hide()
      clearGhost()
      s.droppedAt = performance.now()
      if (hit?.kind === 'square') latest.current.onDrop(from, hit.square)
      rebuild()
    } else if (down && hit && Math.hypot(event.clientX - down.x, event.clientY - down.y) <= 6) {
      if (hit.kind === 'square') latest.current.onSquare(hit.square)
      else if (hit.kind === 'arrow') latest.current.onArrow?.(hit.usi)
      else latest.current.onHand(hit.color, hit.type)
    }
    down = null
  }

  const letGo = () => {
    down = null
    if (s.drag) {
      s.drag = null
      drop.hide()
      clearGhost()
      rebuild()
    }
  }
  const cancel = (event: PointerEvent) => {
    around.release(event)
    letGo()
  }

  /** The second tap on free space brings the chosen view back. */
  const twice = (event: PointerEvent) => {
    const free = !down || (down.pick.kind === 'square' && !latest.current.position.board.at(down.pick.square) && latest.current.selected === null)
    if (!free) return void (lastFree = null)
    const before = lastFree
    lastFree = { at: event.timeStamp, x: event.clientX, y: event.clientY }
    if (before && event.timeStamp - before.at < TWICE && Math.hypot(event.clientX - before.x, event.clientY - before.y) < FINGER) home()
  }

  const exitOnClick = (event: PointerEvent) => {
    ray(event)
    if (!raycaster.intersectObjects(s.pieces.children, true).length) home()
  }

  const noMenu = (event: Event) => {
    if (active()) event.preventDefault()
  }

  /** The right mouse button on a piece, let go where it was pressed, shows the board from there. */
  const lookFromTile = (event: PointerEvent) => {
    if (s.flip || s.held || s.around.busy) return
    if (s.tilePov) return home()
    ray(event)
    let tile: THREE.Object3D | null = raycaster.intersectObjects(s.pieces.children, true)[0]?.object ?? null
    while (tile && tile.parent !== s.pieces) tile = tile.parent
    if (!tile) return
    letGo()
    goHome(s.around)
    s.tilePov = tile
  }
  const onKey = (event: KeyboardEvent) => {
    if (!active() || !s.tilePov || event.key !== 'Escape') return
    event.preventDefault()
    event.stopImmediatePropagation()
    home()
  }
  const listeners = [
    ['contextmenu', noMenu],
    ['pointercancel', cancel],
    ['lostpointercapture', cancel],
    ['pointerdown', onDown],
    ['pointermove', onMove],
    ['pointerup', onUp],
  ] as [string, (event: Event) => void][]
  for (const [type, listener] of listeners) stage.addEventListener(type, listener)
  const release = ownSwipes(stage)
  stage.addEventListener('wheel', around.wheel, { passive: false })
  stage.ownerDocument.addEventListener('keydown', onKey, true)
  window.addEventListener(LOOK_HOME_EVENT, home)
  return () => {
    stage.removeAttribute('title')
    for (const [type, listener] of listeners) stage.removeEventListener(type, listener)
    release?.()
    stage.removeEventListener('wheel', around.wheel)
    stage.ownerDocument.removeEventListener('keydown', onKey, true)
    window.removeEventListener(LOOK_HOME_EVENT, home)
  }
}
