import type * as THREE from 'three'
import { Color, Square, type ImmutablePosition } from 'tsshogi'
import { getSettings } from '@/appearance/settings'
import { calm } from '@/utils/calm'
import { squareX, squareZ } from './dimensions'
import type { Board3DProps, SceneState } from './types'

export const LIFT = 0.45
const captureSources = new WeakMap<ImmutablePosition, Set<string>>()

function legalCaptureSources(position: ImmutablePosition) {
  const cached = captureSources.get(position)
  if (cached) return cached
  const sources = new Set<string>()
  const squares = position.board.listNonEmptySquares()
  for (const color of [Color.BLACK, Color.WHITE]) {
    const ready = position.clone()
    ready.setColor(color)
    for (const from of squares.filter((square) => position.board.at(square)!.color === color)) {
      for (const to of squares.filter((square) => position.board.at(square)!.color !== color)) {
        const move = ready.createMove(from, to)
        if (move && (ready.isValidMove(move) || ready.isValidMove(move.withPromote()))) {
          sources.add(from.usi)
          break
        }
      }
    }
  }
  captureSources.set(position, sources)
  return sources
}

export const isLifted = (mesh: THREE.Object3D, props: Board3DProps) => {
  const sel = props.selected
  if (mesh.userData.baseY === undefined || sel === null) return false
  return sel instanceof Square
    ? !!(mesh.userData.square as Square | undefined)?.equals(sel)
    : !!mesh.userData.liftable && mesh.userData.type === sel && mesh.userData.color === props.selectedColor
}

export function liftSelected(s: SceneState, props: Board3DProps, dt: number) {
  if (s.flip) return
  const captures = getSettings().environment === 'battlefield' ? legalCaptureSources(props.position) : null
  let chosen: THREE.Object3D | null = null
  for (const mesh of s.pieces.children) {
    const base = mesh.userData.baseY as number | undefined
    if (mesh.userData.historical) {
      const selected = isLifted(mesh, props)
      const square = mesh.userData.square as Square | undefined
      const target = square && captures?.has(square.usi) ? 1 : 0
      mesh.userData.ready = selected
      mesh.userData.readiness = (mesh.userData.readiness ?? 0) + (target - (mesh.userData.readiness ?? 0)) * (1 - Math.exp(-dt * 10))
    }
    if (
      base === undefined ||
      mesh.userData.transient ||
      mesh.userData.arriving ||
      mesh.userData.held ||
      s.animations.some((a) => a.mesh === mesh || a.flip === mesh) ||
      s.drag?.mesh === mesh
    )
      continue
    const lifted = isLifted(mesh, props)
    if (lifted) chosen = mesh
    const target = base + (lifted && !mesh.userData.historical ? LIFT : 0)
    const k = 1 - Math.exp(-dt * 18)
    if (mesh.userData.historical) mesh.position.y = target
    else mesh.position.y += (target - mesh.position.y) * k
    const square = mesh.userData.square as Square | undefined
    if (square) {
      mesh.position.x += (squareX(square.file) - mesh.position.x) * k
      mesh.position.z += (squareZ(square.rank) - mesh.position.z) * k
    }
  }
  if (props.selected === null || chosen) s.avatars?.wait(calm() ? null : chosen)
}
