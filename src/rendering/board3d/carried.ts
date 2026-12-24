import { poseOwn, poseTaken, type Stroke } from '@/rendering/avatars/stroke'
import { disposePiece } from './piece'
import type { PieceAnimation } from './types'

/** A piece in the hand of a character. The hand reads the same clock, so both stay together. */
export function stepStroke(anim: PieceAnimation, stroke: Stroke, time: number) {
  const t = Math.max(0, time - anim.start)
  const { marks } = stroke
  const contact = anim.taken ? marks.laid : marks.contact
  const landed = t >= contact
  if (anim.taken) poseTaken(stroke, t, anim.mesh)
  else {
    stroke.live = true
    stroke.now = t
    const { flip } = anim
    if (flip) {
      flip.visible = !landed
      anim.mesh.visible = landed
    }
    poseOwn(stroke, t, flip && !landed ? flip : anim.mesh)
    if (landed) stroke.mesh = anim.mesh
  }
  if (landed && anim.land) {
    const { land } = anim
    anim.land = null
    land()
  }
  if (t < (anim.taken ? marks.laid : marks.straight)) return false
  if (!anim.taken) stroke.live = false
  anim.mesh.position.copy(anim.to)
  anim.mesh.quaternion.copy(anim.toQ!)
  if (anim.flip) {
    anim.flip.removeFromParent()
    disposePiece(anim.flip)
  }
  return true
}
