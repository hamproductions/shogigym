import * as THREE from 'three'
import type { Kit, Options } from '../kit'
import type { AutumnLook } from './looks'

export function plank(
  kit: Kit,
  group: string,
  look: AutumnLook,
  [x0, x1]: [number, number],
  [z0, z1]: [number, number],
  { y = 0, bevel = 0.003, ...options }: Options & { y?: number; bevel?: number } = {},
) {
  const g = new THREE.PlaneGeometry(1, 1, 3, 3).rotateX(-Math.PI / 2)
  const position = g.getAttribute('position')
  const normal = g.getAttribute('normal')
  const n = new THREE.Vector3()
  for (let i = 0; i < 16; i++) {
    const col = i % 4
    const row = Math.floor(i / 4)
    n.set(col === 0 ? -1 : col === 3 ? 1 : 0, 1, row === 0 ? -1 : row === 3 ? 1 : 0).normalize()
    position.setXYZ(i, [x0, x0 + bevel, x1 - bevel, x1][col], n.y < 1 ? y - bevel : y, [z0, z0 + bevel, z1 - bevel, z1][row])
    normal.setXYZ(i, n.x, n.y, n.z)
  }
  kit.add(group, g, look, options)
}
