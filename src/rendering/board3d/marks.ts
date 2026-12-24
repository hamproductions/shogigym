import * as THREE from 'three'
import { PieceType, Square, type ImmutablePosition } from 'tsshogi'
import { boardFontLoaded, coordinatesVisible, getSettings } from '@/appearance/settings'
import { HALF_D, HALF_W, MARGIN, SQ_D, squareX, squareZ } from './dimensions'
import { inTheAir } from './landing'
import { handSpot, handSurface } from './hand'
import { standCenter, standSize } from './layout'
import { arrowTag, badgeSprite, coordPlane, coordSprite, faceTextureRevision, labelSprite } from './textures'
import { layout } from './layout'
import { calm } from '@/utils/calm'
import { shortArrows } from '../shortArrows'
import type { Board3DProps, BoardArrow, SceneState } from './types'

const DROP_TYPE: Record<string, PieceType> = {
  P: PieceType.PAWN,
  L: PieceType.LANCE,
  N: PieceType.KNIGHT,
  S: PieceType.SILVER,
  G: PieceType.GOLD,
  B: PieceType.BISHOP,
  R: PieceType.ROOK,
}

// Marks are rebuilt on every arrow change; fresh materials force a shader-compile
// stall in the render loop, so reusable ones are cached and never disposed.
const sharedMaterials = new Map<string, THREE.MeshBasicMaterial>()
const sharedMaterial = (key: string, make: () => THREE.MeshBasicMaterial) => {
  let material = sharedMaterials.get(key)
  if (!material) {
    material = make()
    material.userData.shared = true
    sharedMaterials.set(key, material)
  }
  return material
}

const spare = new Map<string, THREE.MeshBasicMaterial[]>()
const spareOf = ({ transparent, depthTest, depthWrite, map, side }: THREE.MeshBasicMaterial) => {
  const key = [transparent, depthTest, depthWrite, !!map, side].join()
  if (!spare.has(key)) spare.set(key, [])
  return spare.get(key)!
}

/** The board waits for materials it has never drawn, so the marks of the next move take over those of the last one. */
function reuseMaterials(marks: THREE.Object3D, entering: Entering[]) {
  marks.traverse((object) => {
    const { material } = object as THREE.Mesh
    if (!(material instanceof THREE.MeshBasicMaterial) || material.userData.shared) return
    const known = spareOf(material).pop()
    if (!known) return
    known.color.copy(material.color)
    known.opacity = material.opacity
    known.map = material.map
    for (const entry of entering) if (entry.material === material) entry.material = known
    ;(object as THREE.Mesh).material = known
  })
}

const flatOnBoard = <T extends THREE.Object3D>(obj: T, square: Square, y: number) => {
  obj.rotation.x = -Math.PI / 2
  obj.position.set(squareX(square.file), y, squareZ(square.rank))
  return obj
}

export const squareTile = (color: number, opacity: number) =>
  new THREE.Mesh(new THREE.PlaneGeometry(0.98, 0.98 * SQ_D), new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false }))

export function squareFrame(inner: number, material: THREE.MeshBasicMaterial) {
  const frame = new THREE.Mesh(new THREE.RingGeometry(inner, 0.69, 4, 1, Math.PI / 4), material)
  frame.scale.set(1, SQ_D, 1)
  return frame
}

export const moveTarget = () =>
  new THREE.Mesh(new THREE.CircleGeometry(0.12, 24), new THREE.MeshBasicMaterial({ color: 0x5a3a1c, transparent: true, opacity: 0.5, depthWrite: false }))

function boardMarker(sprite: THREE.Sprite, width: number, height: number, flipped: boolean, occluded = false) {
  const material = new THREE.MeshBasicMaterial({
    map: sprite.material.map,
    transparent: true,
    depthTest: occluded || getSettings().environment === 'battlefield',
    depthWrite: false,
  })
  sprite.material.dispose()
  const image = material.map!.image as { width: number; height: number }
  const aspect = image.width / image.height
  const fittedHeight = Math.min(height, width / aspect)
  const marker = new THREE.Mesh(new THREE.PlaneGeometry(fittedHeight * aspect, fittedHeight), material)
  marker.renderOrder = 13
  marker.rotation.set(-Math.PI / 2, 0, flipped ? Math.PI : 0)
  return marker
}

export function arrowMesh(arrow: BoardArrow, position: ImmutablePosition, stack = 0, flipped = false) {
  const mover = arrow.by ?? position.color
  const to = Square.newByUSI(arrow.usi.slice(2, 4))
  if (!to || !/^([1-9][a-i]|[PLNSGBR]\*)[1-9][a-i]\+?$/.test(arrow.usi)) return new THREE.Group()
  const end = new THREE.Vector3(squareX(to.file), 0.05, squareZ(to.rank))
  let start: THREE.Vector3
  let sourceSurface: { height: number; until: number; boardAt: number } | undefined
  if (arrow.usi[1] === '*') {
    const slot = handSpot(position, mover, DROP_TYPE[arrow.usi[0]]) ?? standCenter(mover)
    start = new THREE.Vector3(slot.x, 0.05, slot.z)
    const direction = end.clone().sub(start).setY(0).normalize()
    const center = standCenter(mover)
    const { width, depth } = standSize()
    const halfX = width / 2
    const halfZ = depth / 2
    const exit = (value: number, origin: number, middle: number, half: number) => (value === 0 ? Infinity : (middle + Math.sign(value) * half - origin) / value)
    const enter = (value: number, origin: number, half: number) => (value === 0 ? -Infinity : (-Math.sign(value) * half - origin) / value)
    sourceSurface = {
      height: handSurface(),
      until: Math.max(0, Math.min(exit(direction.x, start.x, center.x, halfX), exit(direction.z, start.z, center.z, halfZ))),
      boardAt: Math.max(enter(direction.x, start.x, HALF_W), enter(direction.z, start.z, HALF_D)),
    }
  } else {
    const from = Square.newByUSI(arrow.usi.slice(0, 2))
    if (!from) return new THREE.Group()
    start = new THREE.Vector3(squareX(from.file), 0.05, squareZ(from.rank))
  }
  return arrowBetween(arrow, start, end, stack, flipped, sourceSurface)
}

export function arrowBetween(
  arrow: Omit<BoardArrow, 'usi'> & { usi?: string },
  start: THREE.Vector3,
  end: THREE.Vector3,
  stack = 0,
  flipped = false,
  sourceSurface?: { height: number; until: number; boardAt: number },
) {
  const dir = end.clone().sub(start)
  const length = dir.length()
  const shaft = Math.max(0.01, length - 0.45)
  const w = arrow.dashed ? 0.06 : 0.09
  const head = arrow.dashed ? 0.2 : 0.26
  const material = sharedMaterial(
    `arrow:${arrow.color}:${arrow.dashed ? 1 : 0}`,
    () =>
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(arrow.color),
        transparent: true,
        opacity: arrow.dashed ? 0.7 : 0.82,
        depthWrite: false,
      }),
  )
  const tip = new THREE.Shape()
  tip.moveTo(head, shaft)
  tip.lineTo(0, length - 0.1)
  tip.lineTo(-head, shaft)
  tip.closePath()
  const shapes = [tip]
  const segment = arrow.dashed ? 0.16 : shaft
  const gap = arrow.dashed ? 0.1 : 0
  for (let y = 0; y < shaft - 0.001; y += segment + gap) {
    const top = Math.min(shaft, y + segment)
    const cuts = [y, ...(sourceSurface ? [sourceSurface.until, sourceSurface.boardAt].filter((at) => at > y && at < top) : []), top]
    for (let index = 1; index < cuts.length; index++) {
      const part = new THREE.Shape()
      part.moveTo(-w, cuts[index - 1])
      part.lineTo(w, cuts[index - 1])
      part.lineTo(w, cuts[index])
      part.lineTo(-w, cuts[index])
      part.closePath()
      shapes.push(part)
    }
  }
  const geometry = new THREE.ShapeGeometry(shapes)
  if (sourceSurface) {
    const vertices = geometry.attributes.position
    for (let index = 0; index < vertices.count; index++) {
      const blend = THREE.MathUtils.clamp((vertices.getY(index) - sourceSurface.until) / Math.max(0.001, sourceSurface.boardAt - sourceSurface.until), 0, 1)
      vertices.setZ(index, sourceSurface.height * (1 - blend))
    }
    geometry.computeVertexNormals()
  }
  const mesh = new THREE.Mesh(geometry, material)
  mesh.renderOrder = arrow.dashed ? 9 : 10
  mesh.rotation.x = -Math.PI / 2
  const group = new THREE.Group()
  group.add(mesh)
  group.position.copy(start).setY(0.008)
  group.rotation.y = Math.atan2(-dir.x, -dir.z)
  if (arrow.label) {
    const flip = flipped ? -1 : 1
    const tag = boardMarker(arrowTag(arrow.label, arrow.color), 0.56, 0.25, flipped, true)
    tag.userData.usi = arrow.usi
    tag.position.set(end.x, 0.004, end.z + (0.49 - stack * 0.25) * SQ_D * flip)
    tag.position.sub(group.position).applyAxisAngle(new THREE.Vector3(0, 1, 0), -group.rotation.y)
    tag.position.y = 0.004
    tag.rotation.z -= group.rotation.y
    group.add(tag)
  }
  return group
}

function castleBox({ squares, color, label }: { squares: Square[]; color: string; label: string }, flipped = false) {
  const xs = squares.map((sq) => squareX(sq.file))
  const zs = squares.map((sq) => squareZ(sq.rank))
  const minX = Math.min(...xs) - 0.5
  const maxX = Math.max(...xs) + 0.5
  const minZ = Math.min(...zs) - 0.5
  const maxZ = Math.max(...zs) + 0.5
  const group = new THREE.Group()
  const material = new THREE.MeshBasicMaterial({ color: new THREE.Color(color), transparent: true, opacity: 0.85, depthWrite: false })
  const t = 0.06
  const bar = (w: number, d: number, x: number, z: number) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), material)
    mesh.rotation.x = -Math.PI / 2
    mesh.position.set(x, 0.008, z)
    group.add(mesh)
  }
  bar(maxX - minX + t, t, (minX + maxX) / 2, minZ)
  bar(maxX - minX + t, t, (minX + maxX) / 2, maxZ)
  bar(t, maxZ - minZ, minX, (minZ + maxZ) / 2)
  bar(t, maxZ - minZ, maxX, (minZ + maxZ) / 2)
  const onGround = getSettings().environment === 'battlefield'
  const tag = onGround ? boardMarker(labelSprite(label, color), Math.min(2.4, Math.max(1, maxX - minX)), 0.28, flipped) : labelSprite(label, color)
  tag.position.set((minX + maxX) / 2, onGround ? 0.012 : 0.5, (minZ + maxZ) / 2 > 0 ? minZ - 0.22 : maxZ + 0.22)
  group.add(tag)
  return group
}

type Entering = { material: THREE.Material; opacity: number }
const entering = new WeakMap<SceneState, { marks: Entering[]; since: number }>()
const ENTER = 140

/** The marks of a move wait for the piece to touch the board, then fade in. */
export function stepMarks(s: SceneState, time: number) {
  stepWave(s, time)
  const fresh = entering.get(s)
  if (!fresh) return
  if (!fresh.since) {
    if (inTheAir(s)) return
    fresh.since = time
  }
  const shown = Math.min(1, Math.max(0, (time - fresh.since) / ENTER))
  for (const { material, opacity } of fresh.marks) material.opacity = opacity * shown
  if (shown === 1) entering.delete(s)
}

type Wave = { from: string; dots: { mesh: THREE.Object3D; delay: number }[]; since: number }
const waves = new WeakMap<SceneState, Wave>()
const PER_STEP = 16
const OPEN = 110

function openTargets(s: SceneState, { selected, selectedColor, targets, position }: Board3DProps, dots: THREE.Object3D[]) {
  const from = selected === null ? '' : `${selected instanceof Square ? selected.usi : `${selected}${selectedColor}`}|${position.sfen}`
  const wave = waves.get(s)
  if (wave && wave.from === from) {
    if (wave.since < 0) return
    dots.forEach((mesh, i) => wave.dots[i] && (wave.dots[i].mesh = mesh))
    return
  }
  const origin = selected instanceof Square ? selected : null
  const delays = targets.map((to) => (origin ? Math.max(Math.abs(to.file - origin.file), Math.abs(to.rank - origin.rank)) - 1 : 0) * PER_STEP)
  waves.set(s, { from, dots: dots.map((mesh, i) => ({ mesh, delay: delays[i] })), since: dots.length && !calm() ? 0 : -1 })
}

function stepWave(s: SceneState, time: number) {
  const wave = waves.get(s)
  if (!wave || wave.since < 0) return
  wave.since ||= time
  let open = true
  for (const { mesh, delay } of wave.dots) {
    const u = Math.min(1, Math.max(0.001, (time - wave.since - delay) / OPEN))
    mesh.scale.setScalar(u < 1 ? 1 - (1 - u) ** 3 + 0.35 * Math.sin(Math.PI * u) : 1)
    if (u < 1) open = false
  }
  if (open) wave.since = -1
}

const markKeys = new WeakMap<SceneState, string>()
const pendingMarks = new WeakMap<SceneState, Board3DProps>()

export function flushMarks(s: SceneState) {
  const props = pendingMarks.get(s)
  if (props && !s.animations.some((animation) => animation.mesh.userData.motion)) drawMarks(s, props)
}

export function drawMarks(s: SceneState, props: Board3DProps) {
  s.marks.visible = true
  if (getSettings().environment === 'battlefield' && s.animations.some((animation) => animation.mesh.userData.motion)) {
    pendingMarks.set(s, props)
    return
  }
  pendingMarks.delete(s)
  s.marks.visible = true
  const { lastMove, selected, selectedColor, targets, arrows, position, flipped } = props
  const settings = getSettings()
  const key = JSON.stringify([
    position.sfen,
    lastMove,
    selected,
    selectedColor,
    targets,
    arrows,
    flipped,
    props.checkSquare,
    props.pointer,
    props.peek,
    props.peekFrom,
    props.heat,
    props.castles,
    props.stamp,
    props.coordinates ?? coordinatesVisible(settings),
    settings.boardStyle,
    layout.portrait,
    layout.vertical,
    HALF_D,
    HALF_W,
    faceTextureRevision,
    boardFontLoaded(),
  ])
  if (markKeys.get(s) === key) return
  markKeys.set(s, key)
  s.marks.traverse((child) => {
    if (child instanceof THREE.Mesh) child.geometry.dispose()
    const material = (child as THREE.Mesh).material
    for (const item of Array.isArray(material) ? material : material ? [material] : []) {
      const map = (item as THREE.MeshBasicMaterial).map
      if (map && !map.userData.shared) map.dispose()
      if (item.userData.shared) continue
      const kept = item instanceof THREE.MeshBasicMaterial ? spareOf(item) : null
      if (!kept) item.dispose()
      else if (!kept.includes(item as THREE.MeshBasicMaterial)) kept.push(item as THREE.MeshBasicMaterial)
    }
  })
  s.marks.clear()
  const waits = inTheAir(s)
  const fresh: Entering[] = []
  entering.delete(s)
  const enter = (material: THREE.Material) => {
    if (!waits) return
    fresh.push({ material, opacity: material.opacity })
    material.opacity = 0
  }
  const tile = (square: Square, color: number, opacity: number) => {
    const mark = flatOnBoard(squareTile(color, opacity), square, 0.004)
    s.marks.add(mark)
    return mark.material
  }
  const tinted = new Set(props.heat?.map((entry) => entry.square.usi))
  if (lastMove && !tinted.has(lastMove.slice(0, 2)) && !tinted.has(lastMove.slice(2, 4))) {
    const to = Square.newByUSI(lastMove.slice(2, 4))
    if (to) enter(tile(to, 0xe8a63a, 0.55))
    if (lastMove[1] !== '*') {
      const from = Square.newByUSI(lastMove.slice(0, 2))
      if (from) tile(from, 0xe8a63a, 0.38)
    }
  }
  const besieged = settings.environment === 'battlefield' ? props.checkSquare : null
  if (besieged) tile(besieged, 0xe0301e, 0.6)
  if (selected instanceof Square) {
    tile(selected, 0xfff1c9, 0.45)
    s.marks.add(flatOnBoard(squareFrame(0.66, new THREE.MeshBasicMaterial({ color: 0xc8442f, depthWrite: false })), selected, 0.006))
  }
  if (selected !== null && !(selected instanceof Square) && selectedColor !== undefined) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.44, 0.48, 40), new THREE.MeshBasicMaterial({ color: 0xc8442f }))
    const slot = handSpot(position, selectedColor, selected) ?? standCenter(selectedColor)
    ring.rotation.x = -Math.PI / 2
    ring.position.set(slot.x, handSurface() + 0.008, slot.z)
    s.marks.add(ring)
  }
  const dots = targets.map((target) => flatOnBoard(moveTarget(), target, 0.006))
  if (dots.length) s.marks.add(...dots)
  openTargets(s, props, dots)
  for (const { from, to, color } of shortArrows(arrows, position)) {
    const paint = new THREE.Color(color).getHex()
    tile(from, paint, 0.3)
    tile(to, paint, 0.5)
    s.marks.add(flatOnBoard(squareFrame(0.6, new THREE.MeshBasicMaterial({ color: paint, depthWrite: false })), to, 0.006))
  }
  s.tags = []
  const stacked = new Map<string, number>()
  for (const arrow of arrows) {
    const end = arrow.usi.slice(2, 4)
    const stack = stacked.get(end) ?? 0
    if (arrow.label) stacked.set(end, stack + 1)
    const group = arrowMesh(arrow, position, stack, !!flipped)
    group.traverse((o) => o.userData.usi && s.tags.push(o))
    s.marks.add(group)
  }
  const flip = flipped ? -1 : 1
  if (props.coordinates ?? coordinatesVisible(settings))
    for (let i = 1; i <= 9; i++) {
      const file = coordPlane(String(i), MARGIN * 0.82, !!flipped)
      file.position.set(squareX(i), 0.006, -(HALF_D - MARGIN / 2) * flip)
      s.marks.add(file)
      const rank = coordPlane('一二三四五六七八九'[i - 1], MARGIN * 0.82, !!flipped)
      rank.position.set((HALF_W - MARGIN / 2) * flip, 0.006, squareZ(i))
      s.marks.add(rank)
    }
  for (const sq of props.peek ?? []) {
    tile(sq, 0xc8442f, 0.26)
    s.marks.add(flatOnBoard(squareFrame(0.62, new THREE.MeshBasicMaterial({ color: 0xb33a26, transparent: true, opacity: 0.7, depthWrite: false })), sq, 0.005))
  }
  if (props.peekFrom) tile(props.peekFrom, 0xc8442f, 0.22)
  for (const heat of props.heat ?? []) {
    tile(heat.square, heat.color, heat.opacity)
    if (heat.label && heat.badge) {
      const held = position.board.at(heat.square)
      const size = held ? 0.5 : 0.62
      const badge = boardMarker(badgeSprite(heat.label, heat.badge), size, size, !!flipped)
      badge.position.set(squareX(heat.square.file) + (held ? 0.3 * flip : 0), 0.012, squareZ(heat.square.rank) - (held ? 0.3 * SQ_D * flip : 0))
      s.marks.add(badge)
    } else if (heat.label) {
      const onGround = settings.environment === 'battlefield'
      const tag = onGround ? boardMarker(coordSprite(heat.label), 0.28, 0.28, !!flipped) : coordSprite(heat.label)
      if (!onGround) tag.scale.setScalar(0.34)
      tag.position.set(squareX(heat.square.file) + 0.32, onGround ? 0.014 : 0.06, squareZ(heat.square.rank) + 0.3)
      s.marks.add(tag)
    }
  }
  for (const castle of props.castles ?? []) s.marks.add(castleBox(castle, !!flipped))
  if (besieged) s.marks.add(flatOnBoard(squareFrame(0.6, new THREE.MeshBasicMaterial({ color: 0xc62a1a, depthWrite: false })), besieged, 0.007))
  if (props.pointer)
    for (const [inner, color, lift] of [
      [0.5, 0xffffff, 0.008],
      [0.57, 0x1746b8, 0.009],
    ])
      s.marks.add(flatOnBoard(squareFrame(inner, new THREE.MeshBasicMaterial({ color, depthWrite: false })), props.pointer, lift))
  const stamp = props.stamp && Square.newByUSI(props.stamp.square)
  if (props.stamp && stamp) {
    const badge = boardMarker(badgeSprite(props.stamp.text, props.stamp.color), 0.5, 0.5, !!flipped, true)
    enter(badge.material)
    badge.position.set(squareX(stamp.file) + 0.3 * flip, settings.environment === 'battlefield' ? 0.012 : 0.24, squareZ(stamp.rank) - 0.24 * SQ_D * flip)
    s.marks.add(badge)
  }
  reuseMaterials(s.marks, fresh)
  if (fresh.length) entering.set(s, { marks: fresh, since: 0 })
  if (selected !== null) s.check.hush()
}
