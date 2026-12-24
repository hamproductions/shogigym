import * as THREE from 'three'
import { ramp, rise, type Kit } from '../kit'
import { A, B, LOOK, TOKO } from './looks'

export function scroll(kit: Kit) {
  const x = -A / 2 - 0.1
  const z = -B - TOKO + 0.004
  const w = 0.47
  const top = 2.14
  const length = 1.56
  kit.add('nz', new THREE.PlaneGeometry(w, length).translate(x, top - length / 2, z), LOOK.scrollCloth)
  for (const [y, r] of [
    [top - length, 0.014],
    [top, 0.006],
  ])
    kit.add('nz', new THREE.CylinderGeometry(r, r, w + 0.04, 12).rotateZ(Math.PI / 2).translate(x, y, z + r), LOOK.keyaki)
  kit.tube(
    'nz',
    LOOK.tassel,
    [
      [x - 0.12, top, z + 0.004],
      [x, top + 0.17, z + 0.004],
      [x + 0.12, top, z + 0.004],
    ],
    0.0015,
    { sides: 4 },
  )
  return { x, y: top - length * 0.51, z: z + 0.0015, w: w * 0.72, h: length * 0.7 }
}

export function ikebana(kit: Kit) {
  const x = -0.42
  const z = -B - 0.42
  const y = 0.118
  kit.box('nz', LOOK.lacquer, [x - 0.15, y, z - 0.15], [x + 0.15, y + 0.012, z + 0.15], { bevel: 0.003 })
  kit.lathe(
    'nz',
    LOOK.celadon,
    [
      [0.0001, 0],
      [0.045, 0],
      [0.07, 0.035],
      [0.08, 0.09],
      [0.072, 0.15],
      [0.04, 0.19],
      [0.03, 0.21],
      [0.038, 0.225],
      [0.033, 0.225],
      [0.025, 0.2],
    ],
    [x, y + 0.012, z],
    { segments: 32, ao: rise(y, y + 0.08, 0.65) },
  )
  const base = new THREE.Vector3(x, y + 0.23, z)
  for (const [length, tilt, yaw, bend] of [
    [0.62, 0.42, 2.6, 0.5],
    [0.4, 0.2, 0.3, -0.3],
    [0.26, 0.75, -1.3, 0.4],
  ]) {
    const points = Array.from({ length: 7 }, (_, k) => {
      const t = k / 6
      const lean = tilt * (0.5 + 0.5 * t) + bend * t * t * 0.3
      return base
        .clone()
        .add(new THREE.Vector3(Math.sin(lean) * Math.cos(yaw + bend * t), Math.cos(lean), Math.sin(lean) * Math.sin(yaw + bend * t)).multiplyScalar(length * t))
    })
    kit.tube(
      'nz',
      LOOK.bark,
      points.map((p) => p.toArray()),
      0.006,
      { taper: 0.002 },
    )
    for (let k = 2; k < 7; k++)
      for (let j = 0; j < 2; j++) {
        const leaf = new THREE.SphereGeometry(1, 8, 4).scale(0.017, 0.004, 0.045).translate(0, 0, 0.045)
        leaf.rotateX(kit.random() * 1.2 - 0.6).rotateY(kit.random() * 6.28)
        kit.add('nz', leaf.translate(points[k].x, points[k].y, points[k].z), LOOK.camelliaLeaf, { shade: 0.8 + kit.random() * 0.4 })
      }
    const tip = points[6]
    kit.add('nz', new THREE.SphereGeometry(0.024, 12, 8).scale(1, 0.75, 1).translate(tip.x, tip.y, tip.z), LOOK.camellia, {
      ao: (p) => 0.7 + 0.3 * ramp(p.distanceTo(tip), 0.005, 0.024),
    })
    kit.add('nz', new THREE.SphereGeometry(0.008, 8, 6).translate(tip.x, tip.y + 0.016, tip.z), LOOK.tassel)
  }
}

export function shelfThings(kit: Kit) {
  const z = -B - TOKO + 0.17
  kit.lathe(
    'nz',
    LOOK.bronze,
    [
      [0.0001, 0],
      [0.03, 0],
      [0.045, 0.02],
      [0.05, 0.045],
      [0.042, 0.062],
      [0.036, 0.066],
      [0.03, 0.078],
      [0.012, 0.086],
      [0.008, 0.094],
      [0.0001, 0.096],
    ],
    [0.5, 1.078, z],
    { segments: 20 },
  )
  kit.box('nz', LOOK.lacquerRed, [1.22, 0.848, z - 0.055], [1.38, 0.908, z + 0.055], { bevel: 0.006 })
  kit.box('nz', LOOK.lacquer, [1.217, 0.908, z - 0.058], [1.383, 0.922, z + 0.058], { bevel: 0.004 })
}
