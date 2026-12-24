import type * as THREE from 'three'
import type { Pose, StageSize } from './pose'

/** The board's own place, and the picture around it: the whole app when a room is on. */
export type Frame = StageSize & { left: number; top: number; width: number; height: number }

/**
 * Chrome (seen in 159) leaves out the parts of a WebGL canvas that opaque things in front hide, but counts them from the wrong edge:
 * a panel at the bottom cut a hole at the top. It never does so for a turned canvas, and this turn moves no pixel.
 */
const NEVER_CUT = 'rotate(0.0001deg)'
const WIDE = { position: 'fixed', left: '0', top: '0', width: '100%', height: '100dvh', zIndex: '-1', pointerEvents: 'none' } as const
const INSIDE = { position: '', left: '', top: '', width: '100%', height: '100%', zIndex: '', pointerEvents: 'none' } as const

export function placeCanvas(canvas: HTMLCanvasElement, wide: boolean) {
  Object.assign(canvas.style, wide ? WIDE : INSIDE, { transform: NEVER_CUT })
}

type Place = StageSize & { left: number; top: number }

export function stageSize(stage: Element, into = {} as Place): Place {
  const { left, top, bottom } = stage.getBoundingClientRect()
  const scene = stage.closest('.app-board-scene')?.getBoundingClientRect()
  into.w = stage.clientWidth
  into.h = stage.clientHeight
  into.left = left
  into.top = top
  into.above = scene ? Math.max(0, top - scene.top) : 0
  into.below = scene ? Math.max(0, scene.bottom - bottom) : 0
  return into
}

/** Fills `into`, because it is asked for every picture. */
export function frameOf(stage: HTMLElement, wide: boolean, into: Frame) {
  stageSize(stage, into)
  if (!into.w || !into.h) return null
  const shell = wide ? stage.closest('.app-shell') : null
  into.width = shell?.clientWidth ?? into.w
  into.height = shell?.clientHeight ?? into.h
  if (!shell) into.left = into.top = 0
  return into
}

const SIDES = ['w', 'h', 'above', 'below', 'left', 'top', 'width', 'height'] as const satisfies (keyof Frame)[]

export const sameFrame = (a: Frame, b: Frame) => SIDES.every((side) => a[side] === b[side])

export function aim(camera: THREE.PerspectiveCamera, { w, h, left, top, width, height }: Frame, { half, shift }: Pick<Pose, 'half' | 'shift'>) {
  camera.fov = (360 / Math.PI) * Math.atan(half)
  camera.setViewOffset(w, h, -left, -top - shift * h, width, height)
}
