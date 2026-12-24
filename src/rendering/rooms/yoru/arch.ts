import * as THREE from 'three'
import { ramp, rise, type Kit, type Look } from '../kit'
import { A, B, DECK, H, KAMOI, LOOK, POST, STEP, WINDOW } from './looks'

const WALL = 0.06
export const DOOR = { x0: -1.7, x1: -0.8 }

const wallFrame = (turn: number, x: number, z: number) => new THREE.Matrix4().makeRotationY(turn).setPosition(x, 0, z)
const WALLS = {
  px: wallFrame(-Math.PI / 2, A, 0),
  nx: wallFrame(Math.PI / 2, -A, 0),
  nz: wallFrame(0, 0, -B),
  pz: wallFrame(Math.PI, 0, B),
}

export function floor(kit: Kit) {
  kit.box('floor', LOOK.dark, [-A, -0.05, -B], [A, -0.021, B])
  const width = 0.11
  for (let x = -A; x < A - 0.001; x += width) {
    let z = -B - kit.random() * 1.2
    while (z < B) {
      const end = Math.min(B, z + 0.9 + kit.random() * 1.2)
      kit.box('floor', LOOK.floor, [x, -0.02, Math.max(-B, z)], [Math.min(A, x + width) - 0.0015, 0, end - 0.0015], {
        grain: 'z',
        shade: 0.86 + kit.random() * 0.26,
      })
      z = end
    }
  }
}

function trim(kit: Kit, group: keyof typeof WALLS, half: number, posts: number[], gaps: [number, number][] = []) {
  kit.within(WALLS[group], () => {
    for (const u of posts) kit.box(group, LOOK.post, [u - POST / 2, 0, -0.01], [u + POST / 2, H, POST * 0.45], { bevel: 0.005, grain: 'y' })
    kit.box(group, LOOK.post, [-half, KAMOI, 0], [half, KAMOI + 0.045, 0.03], { bevel: 0.003 })
    kit.box(group, LOOK.post, [-half, H - 0.06, 0], [half, H, 0.035], { bevel: 0.003 })
    let from = -half
    const runs: [number, number][] = [...gaps, [half, half]]
    for (const [g0, g1] of runs) {
      if (g0 > from) kit.box(group, LOOK.post, [from, 0, 0], [g0, 0.07, 0.014], { bevel: 0.002 })
      from = g1
    }
  })
}

export function walls(kit: Kit) {
  const ao = rise(0, 0.5, 0.82)
  kit.box('nx', LOOK.plaster, [-A - WALL, 0, -B], [-A, H, B], { ao })
  kit.box('px', LOOK.plaster, [A, 0, -B], [A + WALL, H, B], { ao })
  kit.box('pz', LOOK.plaster, [-A, 0, B], [DOOR.x0, H, B + WALL], { ao })
  kit.box('pz', LOOK.plaster, [DOOR.x1, 0, B], [A, H, B + WALL], { ao })
  kit.box('pz', LOOK.plaster, [DOOR.x0, KAMOI, B], [DOOR.x1, H, B + WALL])
  kit.box('nz', LOOK.plaster, [-A, 0, -B - WALL], [WINDOW.x0, H, -B], { ao })
  kit.box('nz', LOOK.plaster, [WINDOW.x1, 0, -B - WALL], [A, H, -B], { ao })
  kit.box('nz', LOOK.plaster, [WINDOW.x0, KAMOI, -B - WALL], [WINDOW.x1, H, -B])
  const bays = [-B, -0.9, 0.9, B]
  trim(kit, 'px', B, bays)
  trim(kit, 'nx', B, bays)
  trim(kit, 'nz', A, [-A, WINDOW.x0 - POST / 2, WINDOW.x1 + POST / 2, A], [[WINDOW.x0, WINDOW.x1]])
  trim(kit, 'pz', A, [-A, -DOOR.x1 - POST / 2, -DOOR.x0 + POST / 2, A], [[-DOOR.x1, -DOOR.x0]])
}

function panelFrame(kit: Kit, group: string, look: Look, cx: number, z: number, w: number, h: number, stile: number, depth: number) {
  for (const s of [-1, 1])
    kit.box(group, look, [cx + s * (w / 2 - stile / 2) - stile / 2, 0.012, z - depth / 2], [cx + s * (w / 2 - stile / 2) + stile / 2, h, z + depth / 2], {
      bevel: 0.002,
      grain: 'y',
    })
  for (const y of [0.012, h - stile])
    kit.box(group, look, [cx - w / 2 + stile, y, z - depth / 2], [cx + w / 2 - stile, y + stile, z + depth / 2], { bevel: 0.002 })
}

function shoji(kit: Kit, group: string, cx: number, z: number, shade = 1, w = WINDOW.pane, h = KAMOI) {
  const stile = 0.03
  panelFrame(kit, group, LOOK.shojiWood, cx, z, w, h, stile, 0.03)
  const iw = w - 2 * stile
  const y0 = 0.012 + stile
  const ih = h - stile - y0
  const cols = 3
  const rows = 8
  for (let c = 1; c < cols; c++)
    kit.box(group, LOOK.shojiWood, [cx - iw / 2 + (iw * c) / cols - 0.004, y0, z - 0.008], [cx - iw / 2 + (iw * c) / cols + 0.004, y0 + ih, z + 0.008], {
      grain: 'y',
    })
  for (let r = 1; r < rows; r++)
    kit.box(group, LOOK.shojiWood, [cx - iw / 2, y0 + (ih * r) / rows - 0.004, z - 0.008], [cx + iw / 2, y0 + (ih * r) / rows + 0.004, z + 0.008])
  kit.add(group, new THREE.PlaneGeometry(iw, ih).translate(cx, y0 + ih / 2, z - 0.0085), LOOK.shojiPaper, { shade })
}

export function windowWall(kit: Kit) {
  const g = 'nz'
  const { x0, x1, pane } = WINDOW
  kit.box(g, LOOK.post, [x0, -0.004, -B - 0.1], [x1, 0.012, -B + 0.07], { bevel: 0.003 })
  for (let k = 0; k < 4; k++) panelFrame(kit, g, LOOK.sash, x0 + (k + 0.5) * pane, -B - 0.035 - (k % 2) * 0.03, pane + 0.03, KAMOI, 0.03, 0.026)
  shoji(kit, g, x0 + pane / 2, -B + 0.018, 0.92)
  shoji(kit, g, x0 + pane / 2 + 0.05, -B + 0.05)
  const out = -B - 0.1
  for (let k = 0; k < 6; k++) {
    const z1 = out - (DECK * k) / 6
    kit.box('out', LOOK.deck, [-2.1, -0.07, z1 - DECK / 6 + 0.006], [2.1, -0.02, z1], { shade: 0.85 + kit.random() * 0.3 })
  }
  for (const x of [-2.08, -1.1, 1.75]) kit.box('out', LOOK.sash, [x - 0.014, -0.07, out - DECK], [x + 0.014, 0.9, out - DECK + 0.028])
  kit.box('out', LOOK.sash, [-2.1, 0.9, out - DECK - 0.008], [2.1, 0.93, out - DECK + 0.036], { bevel: 0.004 })
}

export function step(kit: Kit) {
  const { x, z, y } = STEP
  const edge = 0.035
  const ao = rise(0, 0.14, 0.6)
  kit.box('floor', LOOK.kamachi, [x - edge, 0, -B], [x, y, z], { bevel: 0.004, grain: 'z', ao })
  kit.box('floor', LOOK.kamachi, [-A, 0, z - edge], [x - edge, y, z], { bevel: 0.004, ao })
  const mx = (x - edge + A) / 2
  const mz = (z - edge + B) / 3
  for (let i = 0; i < 2; i++)
    for (let j = 0; j < 3; j++) {
      const x0 = -A + i * mx
      const z0 = -B + j * mz
      const turn = (i + j) % 2 === 1
      kit.box('floor', LOOK.tatami, [x0, y - 0.03, z0], [x0 + mx - 0.0015, y - 0.001, z0 + mz - 0.0015], {
        bevel: 0.004,
        grain: turn ? 'x' : 'z',
        shade: turn ? 0.9 : 1,
      })
    }
}

export function ceiling(kit: Kit) {
  const boards = 16
  for (let i = 0; i < boards; i++) {
    const x0 = -A + (2 * A * i) / boards
    kit.box('up', LOOK.ceiling, [x0, H, -B], [x0 + (2 * A) / boards + 0.004, H + 0.012, B], { grain: 'z', shade: 0.9 + kit.random() * 0.14 })
  }
  for (const z of [-1.8, -0.9, 0, 0.9, 1.8]) kit.box('up', LOOK.beam, [-A, H - 0.14, z - 0.045], [A, H + 0.001, z + 0.045], { bevel: 0.004 })
}

export function doorway(kit: Kit) {
  const g = 'pz'
  const { x0, x1 } = DOOR
  const lit = (p: THREE.Vector3, _: THREE.Vector3, tint: THREE.Color) =>
    tint.multiplyScalar(0.06 + 0.94 * Math.exp(-(((p.x - x0 - 0.1) / 0.55) ** 2) - ((p.y - 0.75) / 0.7) ** 2) * ramp(p.z, B, B + 0.8))
  const back = new THREE.PlaneGeometry(x1 - x0 + 0.4, H, 14, 20).rotateY(Math.PI).translate((x0 + x1) / 2, H / 2, B + 0.8)
  kit.add(g, back, LOOK.hall, { paint: lit })
  kit.box(g, LOOK.post, [x0 - 0.2, 0, B + 0.785], [x1 + 0.2, 0.07, B + 0.8])
  for (const [x, turn] of [
    [x0, Math.PI / 2],
    [x1, -Math.PI / 2],
  ])
    kit.add(g, new THREE.PlaneGeometry(0.8 - WALL, H, 8, 20).rotateY(turn).translate(x, H / 2, B + (0.8 + WALL) / 2), LOOK.hall, { paint: lit })
  kit.box(g, { ...LOOK.floor, glow: 0.1 }, [x0, -0.02, B], [x1, 0, B + 0.8], { grain: 'z' })
  kit.box(g, LOOK.kamachi, [x0 - 0.04, 1.925, B - 0.035], [x1 + 0.04, 1.945, B - 0.015], { bevel: 0.006 })
  const strips = 3
  const w = (x1 - x0 - 0.04) / strips
  for (let k = 0; k < strips; k++) {
    const cloth = new THREE.PlaneGeometry(w - 0.012, 0.86, 8, 6)
    const position = cloth.getAttribute('position') as THREE.BufferAttribute
    for (let i = 0; i < position.count; i++) {
      const hang = 0.43 - position.getY(i)
      position.setZ(i, Math.sin(position.getX(i) * 14 + k * 2.1) * 0.012 * hang + Math.sin(hang * 5 + k) * 0.006)
    }
    cloth.computeVertexNormals()
    kit.add(g, cloth.translate(x0 + 0.02 + w * (k + 0.5), 1.93 - 0.43, B - 0.025), LOOK.noren, { ao: rise(0.9, 1.4, 0.75) })
  }
}
