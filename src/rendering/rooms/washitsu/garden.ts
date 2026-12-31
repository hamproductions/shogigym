import * as THREE from 'three'
import { rise, type Kit, type P3 } from '../kit'
import { basin, lantern, maple, rock } from './gardenThings'
import { A, B, EDGE, ENGAWA, FENCE, GROUND, H, LOOK, TOKO, W } from './looks'

const Z0 = -6.2
const Z1 = 5.2
const EAVE = A + 1.65

function veranda(kit: Kit) {
  const planks = 8
  const width = ENGAWA / planks
  const under = rise(-0.2, 0, 0.5)
  for (let i = 0; i < planks; i++) {
    const x0 = A + 0.06 + i * width
    kit.box('veranda', LOOK.engawa, [x0 + 0.001, -0.07, -B - TOKO - 0.5], [x0 + width - 0.001, -0.035, B + 0.5], {
      bevel: 0.002,
      grain: 'z',
      shade: 0.9 + kit.random() * 0.2,
    })
  }
  kit.box('veranda', LOOK.hinoki, [A - 0.05, -0.035, -B], [A + 0.06, -0.004, B], { bevel: 0.003, grain: 'z' })
  kit.box('veranda', LOOK.engawa, [EDGE - 0.03, -0.2, -B - TOKO - 0.5], [EDGE, -0.07, B + 0.5], { grain: 'z', shade: 0.7, ao: under })
  kit.box('veranda', LOOK.dark, [A, GROUND, -B - TOKO - 0.5], [EDGE - 0.25, -0.07, B + 0.5])
  for (const z of [-B, -W, W, B]) kit.box('px', LOOK.hinoki, [EDGE - 0.1, -0.035, z - 0.045], [EDGE - 0.01, 2.2, z + 0.045], { bevel: 0.006, grain: 'y' })
  kit.box('px', LOOK.hinoki, [EDGE - 0.11, 2.2, -B - TOKO - 0.5], [EDGE, 2.33, B + 0.5], { bevel: 0.005, grain: 'z' })
  const length = EAVE - A + 0.05
  const slope = Math.atan2(0.42, length)
  const roof = new THREE.BoxGeometry(length / Math.cos(slope), 0.02, 2 * B + TOKO + 1.2).rotateZ(-slope).translate((A - 0.05 + EAVE) / 2, 2.43, -TOKO / 2)
  kit.add('px', roof, LOOK.sugi, { grain: 'x', ao: () => 0.7 })
  for (let k = 0; k < 13; k++) {
    const z = -B - TOKO - 0.4 + (k * (2 * B + TOKO + 0.8)) / 12
    kit.add('px', new THREE.BoxGeometry(length / Math.cos(slope), 0.05, 0.04).rotateZ(-slope).translate((A - 0.05 + EAVE) / 2, 2.395, z), LOOK.hinoki, {
      ao: () => 0.8,
    })
  }
  kit.box('px', LOOK.plaster, [A - 0.02, H, -B], [A + 0.02, 2.66, B])
}

function ground(kit: Kit) {
  const moss = new THREE.PlaneGeometry(FENCE + 0.3 - A - 0.5, Z1 - Z0, 22, 40).rotateX(-Math.PI / 2).translate((FENCE + 0.3 + A + 0.5) / 2, 0, (Z0 + Z1) / 2)
  const position = moss.getAttribute('position') as THREE.BufferAttribute
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i)
    const z = position.getZ(i)
    position.setY(
      i,
      GROUND + 0.07 * Math.sin(x * 1.3) * Math.cos(z * 1.1) + 0.04 * Math.sin(x * 3.1 + z * 2.3) + 0.1 * Math.exp(-((x - 5) ** 2 + (z + 0.6) ** 2) / 1.2),
    )
  }
  moss.computeVertexNormals()
  kit.add('garden', moss, LOOK.moss)
  kit.add('garden', new THREE.PlaneGeometry(1.25, Z1 - Z0).rotateX(-Math.PI / 2).translate(EDGE + 0.325, GROUND + 0.075, (Z0 + Z1) / 2), LOOK.gravel)
  kit.box('garden', LOOK.stone, [EDGE + 0.94, GROUND, Z0], [EDGE + 0.98, GROUND + 0.09, Z1], { bevel: 0.01, shade: 0.7 })
}

const path: P3[] = [
  [EDGE + 0.95, 0.2, -0.5],
  [EDGE + 1.45, 0.19, -0.72],
  [EDGE + 1.95, 0.21, -0.6],
  [EDGE + 2.42, 0.18, -0.95],
  [EDGE + 2.8, 0.2, -1.45],
  [EDGE + 2.6, 0.17, 0.2],
  [EDGE + 3.1, 0.2, 0.75],
]
const boulders = [
  [5.6, 1.9, 0.5, 0.42],
  [5.9, -2.6, 0.42, 0.5],
  [4.1, -3.6, 0.3, 0.26],
  [3.3, 2.6, 0.34, 0.22],
  [6.0, -0.6, 0.36, 0.3],
]
const shrubs = [
  [5.2, 2.8, 0.55],
  [5.7, 3.5, 0.45],
  [4.6, -4.2, 0.6],
  [5.6, -4.8, 0.5],
  [6.0, -1.7, 0.4],
  [3.6, -4.9, 0.4],
  [3.9, 3.9, 0.5],
  [6.1, 0.7, 0.42],
]

function fence(kit: Kit) {
  const top = GROUND + 1.3
  const foot = rise(GROUND, GROUND + 0.4, 0.6)
  kit.box('garden', LOOK.fence, [FENCE, GROUND, Z0], [FENCE + 0.03, top, Z1], { grain: 'y', ao: foot })
  kit.box('garden', LOOK.fence, [A + 0.5, GROUND, Z0 - 0.03], [FENCE, top, Z0], { grain: 'y', ao: foot })
  kit.box('garden', LOOK.fence, [A + 0.5, GROUND, Z1], [FENCE, top, Z1 + 0.03], { grain: 'y', ao: foot })
  for (const y of [0.2, 0.7, 1.15]) {
    kit.add('garden', new THREE.CylinderGeometry(0.02, 0.02, Z1 - Z0, 6).rotateX(Math.PI / 2).translate(FENCE - 0.02, GROUND + y, (Z0 + Z1) / 2), LOOK.bamboo, {
      grain: 'z',
      shade: 0.8,
    })
    for (let z = Z0 + 0.3; z < Z1; z += 0.42)
      kit.box('garden', LOOK.rope, [FENCE - 0.045, GROUND + y - 0.024, z - 0.007], [FENCE + 0.002, GROUND + y + 0.024, z + 0.007])
  }
  for (let z = -6; z < 6; z += 2)
    kit.add('garden', new THREE.CylinderGeometry(0.035, 0.035, 1.36, 8).translate(FENCE - 0.03, GROUND + 0.68, z + 0.1), LOOK.fencePost, { grain: 'y' })
  kit.add('garden', new THREE.BoxGeometry(0.14, 0.03, Z1 - Z0).rotateZ(0.25).translate(FENCE + 0.01, top + 0.02, (Z0 + Z1) / 2), LOOK.bambooDark, {
    grain: 'z',
  })
}

export const garden: ((kit: Kit) => void)[] = [
  veranda,
  ground,
  (kit) => rock(kit, 'garden', LOOK.stone, [0.42, 0.3, 0.3], [EDGE + 0.33, GROUND + 0.16, -0.56], 3, 0.35),
  ...path.map(
    ([x, r, z], i) =>
      (kit: Kit) =>
        rock(kit, 'garden', LOOK.stone, [r * 1.15, 0.09, r], [x, GROUND + 0.09, z], 10 + i, 0.25, 0.9 + kit.random() * 0.2),
  ),
  ...boulders.map(
    ([x, z, s, h], i) =>
      (kit: Kit) =>
        rock(kit, 'garden', LOOK.stone, [s, h, s * 0.8], [x, GROUND + h * 0.25, z], 30 + i, 1, 0.8),
  ),
  ...shrubs.map(
    ([x, z, r], i) =>
      (kit: Kit) =>
        rock(kit, 'garden', LOOK.shrub, [r, r * 0.62, r * 0.9], [x, GROUND + r * 0.2, z], 50 + i, 1, 0.8 + kit.random() * 0.35),
  ),
  fence,
  lantern,
  basin,
  maple,
]
