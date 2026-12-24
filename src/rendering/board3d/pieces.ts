import * as THREE from 'three'
import { Color, PieceType, Square, unpromotedPieceType, type ImmutablePosition } from 'tsshogi'
import { STAND_TOP, setCampLoad } from './dimensions'
import { paceOf } from '@/rendering/pace'
import { handLayout, handSpot, handSurface } from './hand'
import { inTheAir } from './landing'
import { launchBack, launchMove, showCheck, squarePoint } from './launch'
import { layout, standCenter } from './layout'
import { isLifted, LIFT } from './lift'
import { prepareMarch } from './march'
import { drawMarks } from './marks'
import { disposePiece, pieceMesh } from './piece'
import { retainResource } from './resources'
import { scenePiece } from './scenePiece'
import { badgeSprite, faceTextureRevision } from './textures'
import { guideKey } from '@/appearance/pieceHelp'
import { getSettings } from '@/appearance/settings'
import type { Board3DProps, SceneState } from './types'

export { stepAnimations, stepPieceAnimation } from './animate'
export { LIFT, liftSelected } from './lift'
export type { PieceAnimation } from './types'

const CAPTURE_SEED = Object.fromEntries(Object.values(PieceType).map((type, i) => [type, (i + 1) * 19349663]))

const placement = (sfen: string) => sfen.replace(/ [bw] (\S+).*/, ' $1')

function playedMove(prev: ImmutablePosition, position: ImmutablePosition, usi: string) {
  const next = prev.clone()
  const move = next.createMoveByUSI(usi)
  return move && next.doMove(move) && placement(next.sfen) === placement(position.sfen) ? move : null
}
export function piecePreparation(s: SceneState, position: ImmutablePosition) {
  const grains = new Map(s.pieces.children.filter((mesh) => mesh.userData.square).map((mesh) => [mesh.userData.square.usi, mesh.userData.grainSeed as number]))
  const pending = position.board.listNonEmptySquares().map((square) => ({
    ...position.board.at(square)!,
    grainSeed: (grains.get(square.usi) ?? square.file * 73856093) ^ (square.rank * 19349663),
  }))
  for (const color of [Color.BLACK, Color.WHITE]) {
    const seen = new Map<PieceType, number>()
    for (const spot of handLayout(position, color)) {
      const nth = seen.get(spot.type) ?? 0
      seen.set(spot.type, nth + 1)
      pending.push({ type: spot.type, color, grainSeed: (nth + 1) * 83492791 + CAPTURE_SEED[spot.type] })
    }
  }
  const seen = new Set<string>()
  return pending.filter((piece) => {
    const key = `${piece.type}|${piece.color}`
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

export function rebuild(s: SceneState, props: Board3DProps, animate: boolean, prev: ImmutablePosition | null = null, placed = false, relayout = false) {
  const { position, lastMove } = props
  const now = performance.now()
  const pace = paceOf(s.steppedAt, now)
  const gap = now - (s.steppedAt ?? -Infinity)
  if (getSettings().environment === 'battlefield') {
    const load = Math.max(
      ...[Color.BLACK, Color.WHITE].map((color) =>
        [PieceType.ROOK, PieceType.BISHOP, PieceType.GOLD, PieceType.SILVER, PieceType.KNIGHT, PieceType.LANCE, PieceType.PAWN].reduce(
          (load, type) =>
            load +
            position.hand(color).count(type) * ([PieceType.ROOK, PieceType.BISHOP, PieceType.LANCE].includes(type) ? 4 : type === PieceType.KNIGHT ? 3 : 1),
          0,
        ),
      ),
    )
    if (load || lastMove?.[1] !== '*') setCampLoad(load)
  }
  const retired = [...s.pieces.children]
  const previousHands = new Set(s.handMeshes)
  if (relayout) {
    s.avatars?.reset?.()
    s.animations = s.animations.filter((animation) => !previousHands.has(animation.mesh))
  }
  const handSlides: SceneState['animations'] = []
  const transforms = new Map(retired.map((mesh) => [mesh, { position: mesh.position.clone(), quaternion: mesh.quaternion.clone(), visible: mesh.visible }]))
  const flips = new Set(s.animations.map((animation) => animation.flip))
  const available = new Set(retired.filter((mesh) => mesh.userData.type && !mesh.userData.transient && !flips.has(mesh)))
  const settings = getSettings()
  const appearance = JSON.stringify([
    faceTextureRevision,
    settings.environment,
    settings.pieceSet,
    settings.pieceFont,
    settings.pieceStyle,
    guideKey(settings),
    settings.pieceMaterial,
    settings.pieceColor,
    settings.pieceGrain,
    settings.pieceFinish,
  ])
  const take = (candidate: THREE.Object3D | undefined, type: PieceType, color: Color, seed: number) => {
    const reused = candidate && available.delete(candidate)
    const mesh = reused ? candidate : scenePiece(s, type, color, seed)
    if (
      reused &&
      (mesh.userData.pieceFactory !== pieceMesh || mesh.userData.appearance !== appearance || mesh.userData.type !== type || mesh.userData.color !== color)
    ) {
      const next = scenePiece(s, type, color, mesh.userData.grainSeed ?? seed)
      s.instances.remove(mesh)
      disposePiece(mesh)
      mesh.clear()
      ;(mesh as THREE.Mesh).geometry = next.geometry
      ;(mesh as THREE.Mesh).material = next.material
      mesh.add(...[...next.children])
      mesh.castShadow = next.castShadow
      mesh.receiveShadow = next.receiveShadow
      Object.assign(mesh.userData, next.userData)
    }
    mesh.userData.appearance = appearance
    mesh.scale.setScalar(1)
    mesh.rotation.set(0, color === Color.WHITE ? Math.PI : 0, 0)
    mesh.visible = true
    return mesh
  }
  if (prev) {
    s.steppedAt = now
    s.check.leave()
    for (const animation of s.animations) {
      if (animation.stroke) animation.stroke.live = false
      if (animation.land) animation.cut?.()
      const motion = animation.mesh.userData.motion
      if (motion?.camp) delete motion.camp.userData.arriving
      delete animation.mesh.userData.motion
      if (animation.flip) {
        animation.flip.removeFromParent()
        disposePiece(animation.flip)
      }
    }
    s.animations.length = 0
    animate = (animate || settings.environment === 'battlefield') && !!(lastMove && playedMove(prev, position, lastMove))
    if (!animate) {
      for (const flight of s.spiritFlights) {
        if (flight.camp.userData.arrivalToken === flight.id) {
          delete flight.camp.userData.arriving
          delete flight.camp.userData.arrivalToken
        }
      }
      s.spiritFlights.length = 0
    }
  }
  const grains = new Map(
    s.pieces.children.filter((mesh) => mesh.userData.square).map((mesh) => [(mesh.userData.square as Square).usi, mesh.userData.grainSeed as number]),
  )
  const move = prev && lastMove ? playedMove(prev, position, lastMove) : null
  const undone = prev && !move && s.shownMove && settings.environment !== 'battlefield' ? playedMove(position, prev, s.shownMove) : null
  s.shownMove = lastMove
  const victim =
    animate && settings.environment === 'battlefield' && move?.capturedPieceType
      ? [...available].find((mesh) => (mesh.userData.square as Square | undefined)?.equals(move.to))
      : undefined
  if (victim) available.delete(victim)
  const captureSeed = move?.capturedPieceType ? grains.get(move.to.usi) : undefined
  if (move && move.from instanceof Square) {
    const seed = grains.get(move.from.usi)
    grains.delete(move.from.usi)
    if (seed !== undefined) grains.set(move.to.usi, seed)
  }
  const existing = prev ? [] : [...s.pieces.children]
  s.pieces.clear()
  s.handMeshes = []
  let moved: { mesh: THREE.Object3D; color: Color; square: Square } | null = null
  for (const square of position.board.listNonEmptySquares()) {
    const piece = position.board.at(square)!
    const back = undone?.from instanceof Square && undone.from.equals(square)
    const source = move?.to.equals(square)
      ? move.from
      : back
        ? undone.to
        : undone?.capturedPieceType && undone.to.equals(square)
          ? unpromotedPieceType(undone.capturedPieceType)
          : square
    const candidate = [...available].find((mesh) =>
      source instanceof Square
        ? (mesh.userData.square as Square | undefined)?.equals(source)
        : !mesh.userData.square && mesh.userData.type === source && mesh.userData.color === (move ?? undone)?.color && mesh.userData.liftable,
    )
    const mesh = take(candidate, piece.type, piece.color, grains.get(square.usi) ?? (square.file * 73856093) ^ (square.rank * 19349663))
    mesh.position.copy(squarePoint(square))
    mesh.userData.square = square
    delete mesh.userData.arriving
    delete mesh.userData.arrivalToken
    delete mesh.userData.liftable
    mesh.userData.baseY = 0
    s.pieces.add(mesh)
    if (lastMove && lastMove.slice(2, 4) === square.usi) moved = { mesh, color: piece.color, square }
  }
  s.placeStands()
  for (const color of [Color.BLACK, Color.WHITE]) {
    const spots = handLayout(position, color)
    const seen = new Map<PieceType, number>()
    for (const spot of spots) {
      const nth = seen.get(spot.type) ?? 0
      seen.set(spot.type, nth + 1)
      const same = spots.filter((p) => p.type === spot.type).length
      const candidate =
        [...available].find((mesh) => !mesh.userData.square && mesh.userData.type === spot.type && mesh.userData.color === color) ??
        [...available].find(
          (mesh) =>
            (move?.capturedPieceType ? move.to : undone && !(undone.from instanceof Square) ? undone.to : null)?.equals(mesh.userData.square as Square) ??
            false,
        )
      const mesh = take(candidate, spot.type, color, (nth + 1) * 83492791 + CAPTURE_SEED[spot.type])
      mesh.rotation.y += spot.rot
      mesh.rotation.z = spot.roll ?? 0
      mesh.scale.setScalar(mesh.userData.historical ? 1 : 0.96)
      mesh.position.set(spot.x, handSurface() + (spot.lift ?? 0), spot.z)
      const previous = transforms.get(mesh)
      const patrolling = mesh.userData.historical && previousHands.has(mesh) && !relayout
      if (patrolling && previous) {
        mesh.position.copy(previous.position)
        mesh.quaternion.copy(previous.quaternion)
      }
      if (
        !relayout &&
        !patrolling &&
        previousHands.has(mesh) &&
        previous &&
        ((previous.position.x - spot.x) ** 2 + (previous.position.z - spot.z) ** 2 > 0.000001 || previous.quaternion.angleTo(mesh.quaternion) > 0.001) &&
        !s.animations.some((animation) => animation.mesh === mesh && animation.to.distanceTo(mesh.position) < 0.001)
      )
        handSlides.push({
          mesh,
          from: previous.position,
          to: mesh.position.clone(),
          fromQ: previous.quaternion,
          toQ: mesh.quaternion.clone(),
          start: now,
          duration: mesh.userData.historical ? 180 : 240,
          slide: true,
        })
      mesh.castShadow = false
      delete mesh.userData.square
      Object.assign(mesh.userData, {
        color,
        type: spot.type,
        baseY: mesh.position.y,
        liftable: mesh.userData.historical || nth === Math.floor(same / 2),
        campX: spot.x,
        campZ: spot.z,
      })
      if (mesh.userData.arriving) mesh.visible = false
      s.pieces.add(mesh)
      s.handMeshes.push(mesh)
      if (spot.count && spot.count > 1) {
        const badge = badgeSprite(String(spot.count), '#2a241e')
        const sign = color === Color.BLACK ? 1 : -1
        if (mesh.userData.historical) {
          const label = new THREE.Mesh(
            new THREE.PlaneGeometry(0.32, 0.32),
            new THREE.MeshBasicMaterial({ map: badge.material.map, transparent: true, depthWrite: false }),
          )
          badge.material.dispose()
          const resources = new Set<THREE.BufferGeometry | THREE.Texture>([label.geometry, label.material.map!])
          resources.forEach(retainResource)
          label.userData.pieceResources = resources
          label.rotation.x = -Math.PI / 2
          label.position.set(spot.x + 0.3, handSurface() + 0.008, spot.z + 0.35)
          s.pieces.add(label)
        } else {
          badge.position.set(
            spot.x + (layout.vertical ? -sign * 0.46 : layout.portrait ? sign * 0.3 : 0),
            layout.portrait ? 0.4 : STAND_TOP + 0.45,
            spot.z - sign * (layout.portrait ? 0.3 : 0.5),
          )
          s.pieces.add(badge)
        }
      }
    }
  }
  for (const old of existing) {
    const square = old.userData.square as Square | undefined
    if (!square && s.drag?.mesh !== old) continue
    const next = s.pieces.children.includes(old)
      ? old
      : square
        ? s.pieces.children.find((m) => (m.userData.square as Square | undefined)?.equals(square))
        : s.handMeshes.find(
            (m) => m.userData.type === old.userData.type && m.userData.color === old.userData.color && m.userData.liftable === old.userData.liftable,
          )
    if (!next) continue
    const transform = transforms.get(old)!
    next.position.copy(transform.position)
    next.quaternion.copy(transform.quaternion)
    next.visible = transform.visible
    for (const animation of s.animations) if (animation.mesh === old) animation.mesh = next
    if (next !== old) s.avatars?.swap(old, next)
    if (s.drag?.mesh === old) s.drag.mesh = next
  }
  if (!prev)
    for (const animation of s.animations) {
      if (animation.flip) s.pieces.add(animation.flip)
      if (animation.mesh.userData.transient) s.pieces.add(animation.mesh)
      const motion = animation.mesh.userData.motion
      for (const transient of [motion?.victim, motion?.spirit, motion?.body]) if (transient) s.pieces.add(transient)
    }
  for (const flight of s.spiritFlights) {
    s.pieces.add(flight.mesh)
    if (flight.body) s.pieces.add(flight.body)
  }
  const historical = !!moved?.mesh.userData.historical
  if (moved && prev && move && !historical && (animate || placed))
    launchMove({ s, props, prev, move, mesh: moved.mesh, at: transforms.get(moved.mesh), placed, previousHands, pace, gap, seed: captureSeed })
  else if (moved && prev && move && lastMove && (animate || (placed && historical && !!move.capturedPieceType))) {
    const { mesh } = moved
    const from =
      lastMove[1] === '*'
        ? (transforms.get(mesh)?.position.clone() ?? handSpot(prev, moved.color, move.pieceType) ?? standCenter(moved.color))
        : squarePoint(Square.newByUSI(lastMove.slice(0, 2)) ?? moved.square)
    const flip = move.promote ? scenePiece(s, move.pieceType, move.color, mesh.userData.grainSeed as number) : undefined
    if (flip) {
      flip.position.copy(from)
      s.pieces.add(flip)
      mesh.visible = false
    }
    mesh.userData.striking = !!move.capturedPieceType
    const initial = transforms.get(mesh)?.quaternion
    const duration = prepareMarch(s, { mesh, from, initial, move, promotes: !!flip, victim, captureSeed, previousHands })
    s.animations.push({ mesh, from, to: mesh.position.clone(), start: now, duration, flip, land: s.onLand, impact: s.onImpact })
    s.onLand = null
    mesh.position.copy(from)
  } else if (undone) launchBack({ s, undone, transforms, previousHands, pace })
  for (const slide of handSlides) {
    s.animations = s.animations.filter((animation) => animation.mesh !== slide.mesh)
    slide.mesh.position.copy(slide.from)
    slide.mesh.quaternion.copy(slide.fromQ!)
    s.animations.push(slide)
  }
  if (placed) {
    s.onLand?.()
    s.onLand = null
  }
  for (const mesh of s.pieces.children)
    if (!existing.length && !mesh.userData.historical && isLifted(mesh, props)) mesh.position.y = (mesh.userData.baseY as number) + LIFT
  if (!inTheAir(s)) showCheck(s, props, false)
  drawMarks(s, props)
  for (const mesh of retired) if (mesh.parent !== s.pieces) disposePiece(mesh)
}
