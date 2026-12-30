import * as THREE from 'three'
import { ramp, rise, type Kit, type Look } from '../kit'
import { A, B, H, KAMOI, LOOK, POST, TOKO, W } from './looks'

const MATS = [
  [0, 0, 2, 1],
  [2, 0, 2, 1],
  [0, 1, 1, 2],
  [1, 1, 2, 1],
  [3, 1, 1, 2],
  [1, 2, 1, 2],
  [2, 2, 1, 2],
  [0, 3, 1, 2],
  [3, 3, 1, 2],
  [1, 4, 2, 1],
  [0, 5, 2, 1],
  [2, 5, 2, 1],
]

const wallFrame = (turn: number, x: number, z: number) => new THREE.Matrix4().makeRotationY(turn).setPosition(x, 0, z)
export const WALLS = {
  px: wallFrame(-Math.PI / 2, A, 0),
  nx: wallFrame(Math.PI / 2, -A, 0),
  nz: wallFrame(0, 0, -B),
  pz: wallFrame(Math.PI, 0, B),
}

export function floor(kit: Kit) {
  for (const [x, y, w, h] of MATS) {
    const cx = -A + (x + w / 2) * W
    const cz = -B + (y + h / 2) * W
    const wide = w === 2
    const sx = (wide ? 2 * W : W) - 0.0015
    const sz = (wide ? W : 2 * W) - 0.0015
    const shade = (wide ? 1 : 0.93) * (0.98 + kit.random() * 0.04)
    kit.box('floor', LOOK.tatami, [cx - sx / 2, -0.03, cz - sz / 2], [cx + sx / 2, 0, cz + sz / 2], { bevel: 0.004, grain: wide ? 'z' : 'x', shade })
    for (const side of [-1, 1]) {
      const edge = 0.03
      if (wide)
        kit.box(
          'floor',
          LOOK.heri,
          [cx - sx / 2, -0.03, cz + side * (sz / 2 - edge / 2) - edge / 2],
          [cx + sx / 2, 0.0008, cz + side * (sz / 2 - edge / 2) + edge / 2],
          { bevel: 0.004 },
        )
      else
        kit.box(
          'floor',
          LOOK.heri,
          [cx + side * (sx / 2 - edge / 2) - edge / 2, -0.03, cz - sz / 2],
          [cx + side * (sx / 2 - edge / 2) + edge / 2, 0.0008, cz + sz / 2],
          { bevel: 0.004, grain: 'z' },
        )
    }
  }
}

function frame(kit: Kit, group: string, half: number, posts: number[], kokabe: Look | null = LOOK.plaster) {
  for (const u of posts) kit.box(group, LOOK.hinoki, [u - POST / 2, 0, -POST / 2], [u + POST / 2, H, POST / 2], { bevel: 0.006, grain: 'y' })
  kit.box(group, LOOK.hinoki, [-half, KAMOI, -0.045], [half, KAMOI + 0.04, 0.045], { bevel: 0.003 })
  kit.box(group, LOOK.hinoki, [-half, KAMOI + 0.04, 0.03], [half, KAMOI + 0.13, 0.075], { bevel: 0.005 })
  kit.box(group, LOOK.hinoki, [-half, -0.004, -0.045], [half, 0.003, 0.045])
  kit.box(group, LOOK.hinoki, [-half, H - 0.05, 0], [half, H, 0.06], { bevel: 0.003 })
  if (kokabe) kit.box(group, kokabe, [-half, KAMOI + 0.04, -0.03], [half, H, 0.02], { ao: rise(H, H - 0.5, 0.7) })
}

function panelFrame(kit: Kit, group: string, look: Look, u: number, w: number, y0: number, h: number, stile: number, depth: number, z: number) {
  for (const side of [-1, 1])
    kit.box(group, look, [u + side * (w / 2 - stile / 2) - stile / 2, y0, z - depth / 2], [u + side * (w / 2 - stile / 2) + stile / 2, y0 + h, z + depth / 2], {
      bevel: 0.002,
      grain: 'y',
    })
  for (const y of [y0, y0 + h - stile])
    kit.box(group, look, [u - w / 2 + stile, y, z - depth / 2], [u + w / 2 - stile, y + stile, z + depth / 2], { bevel: 0.002 })
}

export function shoji(kit: Kit, group: string, u: number, track: number, shade = 1, w = W, h = KAMOI) {
  const z = track * 0.034 - 0.017
  const stile = 0.03
  panelFrame(kit, group, LOOK.shojiWood, u, w, 0, h, stile, 0.03, z)
  const koshi = 0.3
  kit.box(group, LOOK.koshi, [u - w / 2 + stile, stile, z - 0.004], [u + w / 2 - stile, stile + koshi, z + 0.004], { ao: rise(0, 0.3, 0.75) })
  kit.box(group, LOOK.shojiWood, [u - w / 2 + stile, stile + koshi, z - 0.013], [u + w / 2 - stile, stile + koshi + 0.024, z + 0.013], { bevel: 0.002 })
  const y0 = stile + koshi + 0.024
  const iw = w - 2 * stile
  const ih = h - stile - y0
  const cols = 4
  const rows = 6
  for (let c = 1; c < cols; c++)
    kit.box(group, LOOK.shojiWood, [u - iw / 2 + (iw * c) / cols - 0.004, y0, z - 0.008], [u - iw / 2 + (iw * c) / cols + 0.004, y0 + ih, z + 0.008], {
      grain: 'y',
    })
  for (let r = 1; r < rows; r++)
    kit.box(group, LOOK.shojiWood, [u - iw / 2, y0 + (ih * r) / rows - 0.004, z - 0.008], [u + iw / 2, y0 + (ih * r) / rows + 0.004, z + 0.008])
  kit.add(group, new THREE.PlaneGeometry(iw, ih).translate(u, y0 + ih / 2, z - 0.0085), LOOK.shojiPaper, { shade })
}

export function fusuma(kit: Kit, group: string, u: number, track: number, pull: number, w = W, h = KAMOI, y0 = 0, look: Look = LOOK.fusuma) {
  const z = track * 0.034 - 0.017
  const stile = 0.018
  panelFrame(kit, group, LOOK.lacquer, u, w, y0, h, stile, 0.022, z)
  kit.box(group, look, [u - w / 2 + stile, y0 + stile, z - 0.007], [u + w / 2 - stile, y0 + h - stile, z + 0.007], { ao: rise(y0, y0 + 0.5, 0.86) })
  const at = y0 + Math.min(0.82, h / 2)
  const ring = new THREE.TorusGeometry(0.026, 0.004, 6, 20).translate(u + pull * (w / 2 - 0.075), at, z + 0.008)
  kit.add(group, ring, LOOK.brass)
  kit.add(group, new THREE.CircleGeometry(0.023, 20).translate(u + pull * (w / 2 - 0.075), at, z + 0.0075), LOOK.lacquer)
}

function ranma(kit: Kit, group: string, u0: number, u1: number) {
  const y0 = KAMOI + 0.15
  const y1 = H - 0.07
  kit.box(group, LOOK.dark, [u0 - POST / 2, KAMOI + 0.04, -0.03], [u1 + POST / 2, H, -0.014])
  kit.box(group, LOOK.hinokiDark, [u0, y0, -0.012], [u1, y0 + 0.022, 0.012], { bevel: 0.002 })
  kit.box(group, LOOK.hinokiDark, [u0, y1 - 0.022, -0.012], [u1, y1, 0.012], { bevel: 0.002 })
  const count = Math.round((u1 - u0) / 0.024)
  for (let i = 0; i <= count; i++) {
    const u = u0 + ((u1 - u0) * i) / count
    kit.box(group, LOOK.shojiWood, [u - 0.004, y0 + 0.022, -0.006], [u + 0.004, y1 - 0.022, 0.006], { grain: 'y' })
  }
  for (const y of [y0 + (y1 - y0) / 3, y0 + ((y1 - y0) * 2) / 3]) kit.box(group, LOOK.shojiWood, [u0, y - 0.004, -0.008], [u1, y + 0.004, 0.008])
}

const bays = [-B, -W, W, B]

function shojiWall(kit: Kit) {
  kit.within(WALLS.px, () => {
    frame(kit, 'px', B, bays)
    const pairs = [
      [-B + W * 0.5 + 0.02, -B + W * 1.5 - 0.02],
      [-W + W * 0.5 + 0.02, -W + W * 1.5 - 0.02],
      [W + W * 0.5 + 0.02, W + W * 1.5 - 0.02],
    ]
    pairs[1] = [0.14, W * 0.5 - 0.02 + 0.0]
    pairs.forEach(([near, far], bay) => {
      shoji(kit, 'px', near, 1, bay === 1 ? 0.86 : 1)
      shoji(kit, 'px', far, 0, bay === 1 ? 0.9 : 1)
    })
  })
}

function fusumaWall(kit: Kit) {
  kit.within(WALLS.nx, () => {
    frame(kit, 'nx', B, bays, null)
    for (let bay = 0; bay < 3; bay++) {
      fusuma(kit, 'nx', bays[bay] + W * 0.5 + 0.02, 0, 1)
      fusuma(kit, 'nx', bays[bay] + W * 1.5 - 0.02, 1, -1)
      ranma(kit, 'nx', bays[bay] + POST / 2, bays[bay + 1] - POST / 2)
    }
  })
}

function plasterWall(kit: Kit) {
  kit.within(WALLS.pz, () => {
    frame(kit, 'pz', A, [0])
    kit.box('pz', LOOK.plaster, [0 + POST / 2, 0, -0.03], [A - POST / 2, KAMOI, 0.02], { ao: rise(0, 0.4, 0.8) })
    kit.box('pz', LOOK.hinokiDark, [POST / 2, 0, 0.02], [A - POST / 2, 0.09, 0.032], { bevel: 0.002 })
    fusuma(kit, 'pz', -W * 1.5 + 0.02, 0, 1)
    fusuma(kit, 'pz', -W * 0.5 - 0.02, 1, -1)
  })
}

export const walls: ((kit: Kit) => void)[] = [shojiWall, fusumaWall, plasterWall]

export function ceiling(kit: Kit) {
  const boards = 8
  for (let i = 0; i < boards; i++) {
    const x0 = -A + (2 * A * i) / boards
    kit.box('up', LOOK.sugi, [x0, H, -B], [x0 + (2 * A) / boards + 0.004, H + 0.012, B], { grain: 'z', shade: 0.92 + kit.random() * 0.12 })
  }
  for (let k = 1; k < 12; k++) {
    const z = -B + (k * 2 * B) / 12
    kit.box('up', LOOK.hinokiDark, [-A, H - 0.03, z - 0.018], [A, H + 0.001, z + 0.018], { bevel: 0.003 })
  }
}

export function alcove(kit: Kit) {
  const g = 'nz'
  const back = TOKO
  kit.within(new THREE.Matrix4().makeRotationY(Math.PI).setPosition(0, 0, -B), () => {
    const deep = rise(-0.2, 0.5, 0.5)
    const recess: typeof deep = (p) => 0.62 + 0.38 * ramp(p.z, back, 0) * (0.75 + 0.25 * ramp(p.y, H, 1.2))
    kit.box(g, LOOK.hinoki, [-A, H - 0.05, -0.06], [A, H, 0], { bevel: 0.003 })
    kit.box(g, LOOK.plaster, [0, 2.01, -0.02], [A, H, 0.03])
    kit.box(g, LOOK.plaster, [-A, KAMOI + 0.04, -0.02], [0, H, 0.03])
    kit.box(g, LOOK.hinoki, [-A, KAMOI, -0.045], [-0.03, KAMOI + 0.04, 0.045], { bevel: 0.003 })
    kit.box(g, LOOK.plasterToko, [-A, 0, back], [A, H, back + 0.04], { ao: recess })
    for (const x of [-A, A]) kit.box(g, LOOK.plasterToko, [x - 0.02, 0, 0], [x + 0.02, H, back], { ao: recess })
    kit.box(g, LOOK.plasterToko, [-0.025, 0, 0.05], [0.025, H, back], { ao: recess })
    kit.box(g, LOOK.sugi, [-A, H - 0.012, 0], [A, H, back], { ao: () => 0.6 })
    kit.lathe(
      g,
      LOOK.log,
      [
        [0.068, 0],
        [0.066, 0.6],
        [0.063, 1.6],
        [0.06, H],
      ],
      [0, 0, 0],
      { segments: 20, grain: 'y' },
    )
    for (const x of [-A, A]) kit.box(g, LOOK.hinoki, [x - POST / 2, 0, -POST / 2], [x + POST / 2, H, POST / 2], { bevel: 0.006, grain: 'y' })
    kit.box(g, LOOK.hinokiDark, [0.06, 1.95, -0.03], [A - POST / 2, 2.01, 0.03], { bevel: 0.003 })
    kit.box(g, LOOK.lacquer, [0.06, -0.002, -0.045], [A - POST / 2, 0.12, 0.03], { bevel: 0.004 })
    kit.box(g, LOOK.keyaki, [0.025, 0.09, 0.03], [A, 0.118, back], { ao: recess })
    kit.box(g, LOOK.keyaki, [-A, -0.002, -0.04], [-0.025, 0.045, back], { bevel: 0.003, ao: recess })
    const d = 0.34
    kit.box(g, LOOK.keyaki, [-A * 0.6, 1.05, back - d], [-0.025, 1.078, back], { bevel: 0.003, ao: recess })
    kit.box(g, LOOK.keyaki, [-A, 0.82, back - d], [-A * 0.42, 0.848, back], { bevel: 0.003, ao: recess })
    kit.box(g, LOOK.keyaki, [-A * 0.51 - 0.012, 0.848, back - d * 0.5 - 0.012], [-A * 0.51 + 0.012, 1.05, back - d * 0.5 + 0.012], { grain: 'y' })
    kit.box(g, LOOK.keyaki, [-0.06, 1.078, back - d], [-0.025, 1.11, back], { bevel: 0.004, grain: 'z' })
    kit.box(g, LOOK.keyaki, [-A, 1.52, 0.02], [-0.025, 1.548, back], { bevel: 0.003, ao: deep })
    kit.box(g, LOOK.keyaki, [-A, 0.315, 0.02], [-0.025, 0.343, back], { bevel: 0.003 })
    const n = 4
    const width = (A - 0.03) / n
    kit.within(new THREE.Matrix4().makeRotationY(Math.PI).setPosition(0, 0, 0.07), () => {
      for (let k = 0; k < n; k++) {
        const u = 0.03 + width * (k + 0.5)
        fusuma(kit, g, u, k % 2, k % 2 ? -1 : 1, width + 0.01, KAMOI - 1.548, 1.548, LOOK.fusumaGold)
        fusuma(kit, g, u, k % 2, k % 2 ? -1 : 1, width + 0.01, 0.27, 0.045, LOOK.fusumaGold)
      }
    })
  })
}
