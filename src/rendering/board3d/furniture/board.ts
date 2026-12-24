import * as THREE from 'three'
import type { BoardStyle } from '@/appearance/settings'
import { BOARD_TONE } from '@/rendering/koma'
import { CASUAL, HALF_D, HALF_W, LEG, THICK } from '../dimensions'
import { environmentMap } from '../materials'
import { profile, slab, turn, type Ring } from './shape'
import { Timber, mm, rgb } from './timber'
import { END, SIDE, kayaTexture, mulberryTexture, woodSurface } from './wood'

const BREAK = mm(1.5)
const BLOCK = mm(182)
const SIZE = 1024
const FOOT = mm(5)

function kaya(p: THREE.Vector3, n: THREE.Vector3): [number, number] {
  const down = Math.min(1, Math.max(0, (THICK / 2 - p.y) / BLOCK))
  if (Math.abs(n.y) > 0.8) return [((p.z / HALF_D + 1) / 2) * (SIDE.width / SIZE), 1 - (((p.x / HALF_W + 1) / 2) * SIDE.height) / SIZE]
  if (Math.abs(n.x) > Math.abs(n.z)) return [((p.z / HALF_D + 1) / 2) * (SIDE.width / SIZE) + (n.x > 0 ? 0.37 : 0), 1 - (down * SIDE.height) / SIZE]
  return [((p.x / HALF_W + 1) / 2) * (END.width / SIZE), 1 - (END.top + down * END.height) / SIZE]
}

function top() {
  const g = new THREE.PlaneGeometry(2 * (HALF_W - BREAK), 2 * (HALF_D - BREAK)).rotateX(-Math.PI / 2).translate(0, THICK / 2, 0)
  const position = g.getAttribute('position') as THREE.BufferAttribute
  const uv = g.getAttribute('uv') as THREE.BufferAttribute
  for (let i = 0; i < position.count; i++) uv.setXY(i, (position.getX(i) / HALF_W + 1) / 2, (1 - position.getZ(i) / HALF_D) / 2)
  return g
}

export function boardGeometry(style: BoardStyle) {
  const half = THICK / 2
  const bottom = -half + (CASUAL ? FOOT : 0)
  const tone = rgb(BOARD_TONE[style].board).lerp(new THREE.Color(1, 1, 1), 0.08)
  const hollow = HALF_W - mm(44)
  const rings: Ring[] = [
    ...(CASUAL
      ? ([[-HALF_D, bottom, true]] as Ring[])
      : ([
          [-HALF_D, bottom + mm(20), true],
          [-hollow - mm(16), bottom + mm(20), true],
          [-hollow, bottom, true],
        ] as Ring[])),
    [0, bottom, true],
    [BREAK, bottom + BREAK, true],
    [BREAK, bottom + mm(28)],
    [BREAK, half - BREAK, true],
    [0, half, true],
  ]
  const wood = new Timber().add(slab(HALF_W, HALF_D, BREAK, rings, { corner: 2 }), {
    tint: tone,
    uv: kaya,
    shade: (p, n) => {
      const edge = Math.abs(n.y) > 0.4 && Math.abs(n.y) < 0.9 ? 1.3 : 1
      const face = Math.abs(n.z) > 0.8 ? 1.16 : 1.22
      return edge * face * (CASUAL ? 1 : 0.8 + 0.2 * Math.min(1, (p.y - bottom) / mm(28)))
    },
  })
  if (CASUAL)
    for (const x of [-1, 1])
      for (const z of [-1, 1])
        wood.add(
          turn(
            [0, 0],
            [
              [mm(9), -half],
              [mm(9.5), bottom],
            ],
            { corner: 5 },
          ),
          { tint: new THREE.Color(0x17120e), at: [x * (HALF_W - mm(26)), 0, z * (HALF_D - mm(26))], uv: () => [0.5, 0.99] },
        )
  const body = wood.build()
  const count = wood.count
  const cover = top().toNonIndexed()
  const extra = cover.getAttribute('position').count
  const merged = new THREE.BufferGeometry()
  for (const name of ['position', 'normal', 'uv'] as const) {
    const [one, two] = [body.getAttribute(name), cover.getAttribute(name)]
    merged.setAttribute(name, new THREE.Float32BufferAttribute([...one.array, ...two.array], one.itemSize))
  }
  merged.setAttribute('color', new THREE.Float32BufferAttribute([...body.getAttribute('color').array, ...new Float32Array(extra * 3).fill(1)], 3))
  merged.addGroup(0, count, 0)
  merged.addGroup(count, extra, 1)
  body.dispose()
  cover.dispose()
  return merged
}

export const boardSides = () => woodSurface(kayaTexture(), environmentMap(), { roughness: 0.52, clearcoat: 0.16 })

const LEG_SHAPE: [number, number][] = [
  [17.5, 0],
  [19.5, 0.03],
  [19, 0.08],
  [15.5, 0.16],
  [17.5, 0.26],
  [27.5, 0.42],
  [37, 0.59],
  [39.5, 0.72],
  [36, 0.85],
  [28, 0.94],
  [25.5, 1],
]

const rib = (angle: number) => Math.abs((((angle * 8) / (2 * Math.PI)) % 1) * 2 - 1)

export function legsGeometry() {
  const tall = LEG
  const body = profile(
    LEG_SHAPE.map(([r, y]) => [mm(r), y * tall]),
    16,
  )
  const carve = (p: THREE.Vector3, angle: number) => {
    const t = p.y / tall
    const swell = Math.exp(-(((t - 0.64) / 0.3) ** 2))
    const depth = 0.05 + 0.25 * swell
    const k = 1 - depth * (1 - rib(angle) ** 1.6)
    p.x *= k
    p.z *= k
  }
  return new Timber()
    .add(turn([0, 0], [[0, 0, true], ...body.map(([r, y], i): Ring => [r, y, !i])], { corner: 12, bend: carve }), {
      tint: rgb([204, 160, 106]),
      wrap: true,
      at: [0, -LEG / 2, 0],
      shade: (p) => {
        const t = p.y / tall
        const groove = 1 - rib(Math.atan2(p.z, p.x) + 2 * Math.PI) ** 1.6
        return (0.55 + 0.45 * Math.min(1, (1 - t) / 0.22)) * (1 - 0.58 * groove * Math.exp(-(((t - 0.62) / 0.34) ** 2))) * (0.75 + 0.25 * Math.min(1, t / 0.12))
      },
    })
    .copies(
      [-1, 1].flatMap((x) =>
        [-1, 1].map((z) => ({ at: [x * 3.4, 0, z * 3.8] as [number, number, number], shift: [x * 0.13, z * 0.2 + x * 0.31] as [number, number] })),
      ),
    )
    .build()
}

export const legSurface = () => woodSurface(mulberryTexture(), environmentMap(), { roughness: 0.42, clearcoat: 0.35 })
