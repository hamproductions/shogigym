import * as THREE from 'three'
import { ramp, type Kit, type P3 } from '../kit'
import { random } from '../tiles/tools'
import { LOOK } from './looks'

const AT = 2.15
const DEEP = -4.5
const BOUGHS: [number, number, number, number][] = [
  [-0.5, -0.55, 0.1, 0.5],
  [0.5, -0.2, -0.12, 0.52],
  [-0.45, 0.3, -0.08, 0.5],
  [0.45, 0.8, 0.1, 0.46],
  [-0.38, 1.25, 0, 0.42],
  [0.32, 1.7, -0.05, 0.38],
  [0, 2.3, 0, 0.32],
]

function needles(next: () => number, r: number) {
  const position: number[] = []
  const normal: number[] = []
  const tip = new THREE.Vector3()
  const side = new THREE.Vector3()
  const up = new THREE.Vector3()
  const tufts = Math.round(420 * r)
  for (let k = 0; k < tufts; k++) {
    const turn = next() * 2 * Math.PI
    const out = Math.sqrt(next())
    const x = Math.cos(turn) * out * r * 0.92
    const z = Math.sin(turn) * out * r * 0.8
    const y = r * 0.2 * (1 - out * out) * (0.5 + next() * 0.7) + Math.sin(turn * 3 + r * 9) * 0.02
    for (let j = 0; j < 11; j++) {
      const spin = (j / 11) * 2 * Math.PI + next()
      const lean = 0.35 + next() * 0.9
      tip.set(Math.cos(spin) * Math.sin(lean), Math.cos(lean), Math.sin(spin) * Math.sin(lean)).multiplyScalar(0.075 + next() * 0.035)
      side.set(-Math.sin(spin), 0, Math.cos(spin)).multiplyScalar(0.0042)
      position.push(x - side.x, y, z - side.z, x + side.x, y, z + side.z, x + tip.x, y + tip.y, z + tip.z)
      up.set(x / r, 0.9, z / r).normalize()
      for (let c = 0; c < 3; c++) normal.push(up.x, up.y, up.z)
    }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3))
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3))
  return geometry
}

export function pine(kit: Kit) {
  const g = 'out'
  const next = random(131)
  const trunk: P3[] = [
    [AT + 0.15, -3.4, DEEP - 0.2],
    [AT + 0.05, -1.8, DEEP - 0.1],
    [AT - 0.1, -0.5, DEEP],
    [AT + 0.08, 0.6, DEEP - 0.08],
    [AT - 0.05, 1.5, DEEP],
    [AT + 0.02, 2.3, DEEP - 0.04],
  ]
  kit.tube(g, LOOK.bark, trunk, 0.085, { sides: 10, taper: 0.028 })
  for (const [dx, y, dz, r] of BOUGHS) {
    const cx = AT + dx
    const cz = DEEP + dz
    kit.tube(
      g,
      LOOK.bark,
      [
        [AT, y - 0.25, DEEP],
        [AT + dx * 0.5, y - 0.1, DEEP + dz * 0.5],
        [cx, y - 0.02, cz],
      ],
      0.026,
      { sides: 6, taper: 0.01 },
    )
    kit.add(g, needles(next, r).translate(cx, y, cz), LOOK.pine, {
      paint: (p, _, tint) => tint.multiplyScalar(0.3 + 0.95 * ramp(p.y, y - 0.02, y + r * 0.36)),
    })
  }
}
