import * as THREE from 'three'
import { rise, type Kit, type Look, type P3, type Paint } from '@/rendering/rooms/kit'
import { slab } from './shape'

type Size = { w: number; d: number; top: number; thick: number }
type Looks = { top: Look<string>; leg: Look<string> }

export const BREADBOARD = 0.068
const GAP = 0.0007
const LEG = { wide: 0.062, foot: 0.036, inset: 0.034 }

const lit =
  (w: number, d: number, [x, z]: [number, number]): Paint =>
  (p, n, tint) => {
    const out = Math.max(Math.abs(p.x - x) > w - 0.004 ? Math.abs(n.x) : 0, Math.abs(p.z - z) > d - 0.004 ? Math.abs(n.z) : 0)
    tint.multiplyScalar(1 + 4.5 * out)
  }

function plank(kit: Kit, look: Look<string>, lo: P3, hi: P3, shift: [number, number], shade: number, grain: 'x' | 'z', paint: Paint) {
  kit.within(new THREE.Matrix4().makeTranslation(-shift[0], 0, -shift[1]), () =>
    kit.box('table', look, [lo[0] + shift[0], lo[1], lo[2] + shift[1]], [hi[0] + shift[0], hi[1], hi[2] + shift[1]], { bevel: 0.0032, shade, grain, paint }),
  )
}

function rail(kit: Kit, look: Look<string>, length: number, tall: number, at: P3, along: 'x' | 'z') {
  const half = length / 2
  const shape = new THREE.Shape()
  shape.moveTo(-half, 0)
  shape.lineTo(half, 0)
  shape.lineTo(half, -tall)
  shape.quadraticCurveTo(half * 0.72, -tall * 0.72, half * 0.4, -tall * 0.7)
  shape.lineTo(-half * 0.4, -tall * 0.7)
  shape.quadraticCurveTo(-half * 0.72, -tall * 0.72, -half, -tall)
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.018,
    bevelThickness: 0.0015,
    bevelSize: 0.0015,
    bevelOffset: -0.0015,
    bevelSegments: 1,
    curveSegments: 8,
  })
  geometry.translate(0, 0, -0.009)
  if (along === 'z') geometry.rotateY(Math.PI / 2)
  kit.add('table', geometry.translate(...at), look, { grain: along })
}

export function nightTable(kit: Kit, { w, d, top, thick }: Size, { top: oak, leg }: Looks) {
  const low = top - thick
  const inner = w - BREADBOARD
  const seams = [-d, -d * 0.32, d * 0.32, d]
  for (let k = 0; k < 3; k++)
    plank(
      kit,
      oak,
      [-inner + GAP, low, seams[k] + (k ? GAP / 2 : 0)],
      [inner - GAP, top, seams[k + 1] - (k < 2 ? GAP / 2 : 0)],
      [k * 0.37 + 0.11, k * 0.53 + 0.2],
      [1.02, 0.93, 1.05][k],
      'x',
      lit(w, d, [k * 0.37 + 0.11, k * 0.53 + 0.2]),
    )
  kit.box('table', leg, [-inner - 0.004, low + 0.004, -d + 0.006], [inner + 0.004, top - 0.005, d - 0.006], { shade: 0.25 })
  for (const s of [-1, 1]) {
    const [near, far] = [s * inner, s * w]
    plank(
      kit,
      oak,
      [Math.min(near, far), low, -d - 0.0015],
      [Math.max(near, far), top + 0.0004, d + 0.0015],
      [s * 0.31, 0.47],
      s > 0 ? 0.9 : 0.95,
      'z',
      lit(w, d, [s * 0.31, 0.47]),
    )
    for (const z of [-0.84, -0.5, -0.16, 0.16, 0.5, 0.84])
      kit.add('table', new THREE.CylinderGeometry(0.0042, 0.0042, 0.001, 12).translate(s * (inner + 0.021), top + 0.0004, z * d), oak, {
        shade: 0.5,
        grain: 'y',
      })
  }
  const half = LEG.wide / 2
  const under = low
  for (const sx of [-1, 1])
    for (const sz of [-1, 1]) {
      const x = sx * (w - LEG.inset - half)
      const z = sz * (d - LEG.inset - half)
      const taper = (p: THREE.Vector3) => {
        const slim = LEG.foot / LEG.wide + (1 - LEG.foot / LEG.wide) * Math.min(1, p.y / (under - 0.1))
        p.x = sx * half + (p.x - sx * half) * slim
        p.z = sz * half + (p.z - sz * half) * slim
      }
      for (const sheet of slab(
        half,
        half,
        0.005,
        [
          [-half, 0, true],
          [0.003, 0, true],
          [0.005, 0.003],
          [0.005, 0.25],
          [0.005, under - 0.1],
          [0.005, under],
        ],
        { corner: 2, bend: taper },
      ))
        kit.add('table', sheet.translate(x, 0, z), leg, { grain: 'y', ao: rise(0, 0.1, 0.7) })
    }
  const tall = 0.072
  const [ax, az] = [w - LEG.inset - half, d - LEG.inset - half]
  for (const s of [-1, 1]) {
    rail(kit, leg, 2 * (ax - half) + 0.004, tall, [0, under, s * (az + 0.008)], 'x')
    rail(kit, leg, 2 * (az - half) + 0.004, tall, [s * (ax + 0.008), under, 0], 'z')
  }
}
