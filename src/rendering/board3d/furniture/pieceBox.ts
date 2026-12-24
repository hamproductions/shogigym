import * as THREE from 'three'
import { CLOTH, ramp, type Kit, type Look, type P3 } from '@/rendering/rooms/kit'
import { BOX_HALF } from './places'
import { slab, turn, type Ring } from './shape'

export * from './places'

const WOOD: Look = { tile: 'wood', size: 0.8, tint: 0x6c4e36, gloss: 0.3, glow: 0.07 }
const CORD: Look = { tile: 'flat', size: 1, tint: 0xc79a3e }
const SILK = new THREE.Color(0x7c2238)
const GOLD = new THREE.Color(0xe0b866)

function walls(half: [number, number], tall: number, wall: number): Ring[] {
  const far = Math.max(...half)
  return [
    [-far, 0, true],
    [0.0006, 0],
    [0.0018, 0.0012],
    [0.0018, tall - 0.0012],
    [0.0006, tall, true],
    [-wall, tall, true],
    [-wall, 0.005, true],
    [-far, 0.005, true],
  ]
}

function box(kit: Kit, group: string) {
  const [w, h, d] = [BOX_HALF[0], 2 * BOX_HALF[1], BOX_HALF[2]]
  for (const sheet of slab(w, d, 0.0018, walls([w, d], h, 0.0055)))
    kit.add(group, sheet, WOOD, { grain: 'z', ao: (p) => (Math.abs(p.x) < w - 0.004 && Math.abs(p.z) < d - 0.004 ? 0.3 + 0.7 * ramp(p.y, 0.004, h) : 1) })
  for (const s of [-1, 1]) kit.box(group, { ...WOOD, tint: 0x412c1e }, [-w + 0.004, h * 0.62, s * d - 0.0006], [w - 0.004, h * 0.62 + 0.0008, s * d + 0.0002])
  const lean = 1.05
  const run = h / Math.tan(lean)
  const frame = new THREE.Matrix4().makeRotationZ(-lean).setPosition(w + run + 0.0035, 0.0015, 0)
  const [lw, ld, lh] = [0.053, 0.069, 0.013]
  kit.within(frame, () => {
    for (const sheet of slab(lw, ld, 0.002, [
      [-ld, 0.008, true],
      [-0.0055, 0.008, true],
      [-0.0055, 0, true],
      [0.0008, 0],
      [0.002, 0.0012],
      [0.002, lh - 0.002],
      [0.0008, lh - 0.0006],
      [-0.0014, lh, true],
      [-ld, lh, true],
    ]))
      kit.add(group, sheet.translate(-lw, 0, 0), { ...WOOD, tint: 0x75553c }, { grain: 'z' })
  })
}

function bag(kit: Kit, group: string, x: number, z: number) {
  const tall = 0.062
  const outline: [number, number][] = [
    [0.018, 0],
    [0.029, 0.003],
    [0.035, 0.013],
    [0.0345, 0.024],
    [0.028, 0.035],
    [0.016, 0.0435],
    [0.0092, 0.047],
    [0.0125, 0.051],
    [0.019, 0.057],
    [0.0215, tall],
  ]
  const curve = new THREE.SplineCurve(outline.map(([r, y]) => new THREE.Vector2(r, y))).getPoints(18)
  const pleats = (p: THREE.Vector3, angle: number) => {
    const tight = ramp(p.y, 0.018, 0.044)
    const k = 1 + 0.11 * tight * Math.cos(angle * 11) + 0.03 * (1 - tight) * Math.sin(angle * 3 + 1)
    p.x *= k
    p.z *= k * (0.8 + 0.2 * tight)
    if (p.y > 0.05) p.y += 0.003 * Math.sin(angle * 4)
  }
  const inside: Ring[] = [
    [0.019, tall - 0.004],
    [0.006, 0.049],
  ]
  for (const sheet of turn([0, 0], [...curve.map((p): Ring => [p.x, p.y]), ...inside], { corner: 12, bend: pleats }))
    kit.add(
      group,
      sheet.translate(x, 0, z),
      { tile: 'cloth', size: 0.03, tint: 0xffffff, gloss: 0.18, glow: 0.1, flags: CLOTH },
      {
        ao: (p) => 0.55 + 0.45 * ramp(p.y, 0, 0.014),
        paint: (p, _, tint) => {
          const angle = Math.atan2(p.z - z, p.x - x)
          const row = p.y / 0.0115
          const flower = Math.cos(angle * 7 + Math.floor(row) * Math.PI) * Math.abs(Math.sin(row * Math.PI))
          tint.copy(SILK).lerp(GOLD, 0.9 * ramp(flower, 0.4, 0.7) * (1 - ramp(p.y, 0.036, 0.042)))
        },
      },
    )
  const ring: P3[] = Array.from({ length: 17 }, (_, k) => {
    const angle = (k / 16) * Math.PI * 2
    return [x + 0.0112 * Math.cos(angle), 0.0468 + 0.0012 * Math.sin(angle), z + 0.0112 * Math.sin(angle)]
  })
  kit.tube(group, CORD, ring, 0.0019, { sides: 5 })
  for (const [dx, dz] of [
    [0.034, 0.03],
    [0.046, 0.008],
  ]) {
    const end: P3 = [x + dx * 1.25, 0.0022, z + dz * 1.25]
    kit.tube(group, CORD, [[x + dx * 0.24, 0.046, z + dz * 0.24], [x + dx * 0.72, 0.036, z + dz * 0.72], [x + dx * 1.04, 0.012, z + dz * 1.04], end], 0.0014, {
      sides: 5,
    })
    const out = new THREE.Vector3(dx, 0, dz).normalize()
    kit.tube(group, CORD, [end, [end[0] + out.x * 0.007, 0.0034, end[2] + out.z * 0.007], [end[0] + out.x * 0.02, 0.002, end[2] + out.z * 0.02]], 0.0024, {
      sides: 6,
      taper: 0.0036,
    })
  }
}

export function pieceBox(kit: Kit, group: string, [x, z]: [number, number], y = 0, turned = 0.12) {
  kit.within(new THREE.Matrix4().makeRotationY(turned).setPosition(x, y, z), () => {
    box(kit, group)
    bag(kit, group, -0.004, 0.112)
  })
}
