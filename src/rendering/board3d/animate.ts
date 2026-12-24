import { PieceType } from 'tsshogi'
import { animateHistorical } from '@/rendering/historical/piece'
import { komaDepth, pieceScale } from './dimensions'
import { stepFlight } from './flight'
import { stepMarch } from './march'
import { flushMarks, stepMarks } from './marks'
import { stepPatrols, stepSpirits } from './patrol'
import { disposePiece } from './piece'
import { stepStroke } from './carried'
import type { PieceAnimation, SceneState } from './types'

export function stepPieceAnimation(anim: PieceAnimation, time: number) {
  if (anim.stroke) return stepStroke(anim, anim.stroke, time)
  if (anim.flight) return stepFlight(anim, time)
  if (anim.mesh.userData.historical && !anim.slide && anim.mesh.userData.motion) return stepMarch(anim, time)
  const historical = !!anim.mesh.userData.historical
  const t = Math.min(
    1,
    (time - anim.start) / (anim.duration ?? (historical ? (anim.flip ? 360 : anim.mesh.userData.striking ? 320 : 160) : anim.flip ? 550 : 220)),
  )
  const e = 1 - Math.pow(1 - t, 3)
  anim.mesh.position.lerpVectors(anim.from, anim.to, e)
  if (!anim.slide && !historical)
    anim.mesh.position.y = anim.to.y + Math.sin(Math.PI * t) * (historical ? (anim.mesh.userData.figure.userData.spec.body === 'horse' ? 0.35 : 0.03) : 0.5)
  if (historical) animateHistorical(anim.mesh, time, 1 - t, anim.mesh.userData.striking ? t : -1)
  if (anim.fromQ && anim.toQ) anim.mesh.quaternion.slerpQuaternions(anim.fromQ, anim.toQ, e)
  if (anim.flip) {
    anim.flip.position.copy(anim.mesh.position)
    if (historical) {
      anim.flip.scale.setScalar(Math.max(0.001, 1 - t * 2))
      anim.mesh.visible = t > 0.35
      anim.mesh.scale.setScalar(Math.max(0.001, Math.min(1, (t - 0.35) / 0.65)))
      animateHistorical(anim.flip, time, 1 - t)
    } else {
      anim.flip.rotation.z = Math.PI * e
      anim.flip.position.y += komaDepth(pieceScale(anim.flip.userData.type ?? anim.mesh.userData.type ?? PieceType.KING)) * e
    }
  }
  if (t < 1) return false
  anim.mesh.position.copy(anim.to)
  anim.mesh.visible = true
  if (historical) {
    anim.mesh.scale.setScalar(1)
    delete anim.mesh.userData.striking
  }
  if (anim.flip) {
    anim.flip.removeFromParent()
    disposePiece(anim.flip)
  }
  return true
}

export function stepAnimations(s: SceneState, time: number) {
  stepPatrols(s, time)
  for (const anim of [...s.animations]) {
    if (!stepPieceAnimation(anim, time)) continue
    s.animations.splice(s.animations.indexOf(anim), 1)
    anim.land?.()
  }
  flushMarks(s)
  stepMarks(s, time)
  s.check.step(time)
  s.gleam.step(time)
  stepSpirits(s, time)
}
