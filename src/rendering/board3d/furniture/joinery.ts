import * as THREE from 'three'
import { ramp, rise, type Kit, type Look, type P3 } from '@/rendering/rooms/kit'
import { slab } from './shape'

type Outline = [number, number][]

function board(outline: Outline, thick: number, holes: Outline[] = [], smooth = true) {
  const curve = (points: Outline) => {
    const line = new THREE.SplineCurve(points.map(([x, y]) => new THREE.Vector2(x, y)))
    return smooth ? line.getPoints(points.length * 3) : line.points
  }
  const shape = new THREE.Shape(curve(outline))
  for (const hole of holes)
    shape.holes.push(new THREE.Path(new THREE.SplineCurve([...hole, hole[0]].map(([x, y]) => new THREE.Vector2(x, y))).getPoints(hole.length * 3)))
  const bevel = 0.0012
  return new THREE.ExtrudeGeometry(shape, {
    depth: thick - 2 * bevel,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelOffset: -bevel,
    bevelSegments: 1,
  }).translate(0, 0, -thick / 2 + bevel)
}

const mirrored = (half: Outline): Outline => [...half, ...half.map(([x, y]): [number, number] => [-x, y]).reverse()]

function leaf(kit: Kit, look: Look<string>, at: P3, half: [number, number], thick: number, radius: number) {
  const [x, y, z] = at
  const far = Math.max(...half)
  const soft = thick * 0.32
  for (const sheet of slab(
    half[0],
    half[1],
    radius,
    [
      [-far, 0, true],
      [-soft * 1.6, 0],
      [-soft * 0.3, soft * 0.6],
      [0, thick * 0.5],
      [-soft * 0.2, thick - soft * 0.5],
      [-soft, thick, true],
      [-far, thick, true],
    ].map(([out, height, crease]) => [(out as number) + radius, height as number, !!crease]),
    { corner: 3 },
  ))
    kit.add('items', sheet.translate(x, y, z), look, { grain: 'z' })
}

const FRAME: Look = { tile: 'wood', size: 0.28, tint: 0x43291c, gloss: 0.62 }

export function clockTable(kit: Kit, x: number, top: number) {
  const thick = 0.008
  leaf(kit, FRAME, [x, top - thick, 0], [0.15, 0.104], thick, 0.006)
  const under = top - thick
  const side = board(
    [
      [0.086, 0],
      [0.0865, 0.012],
      [0.081, 0.03],
      [0.08, under - 0.001],
      [-0.08, under - 0.001],
      [-0.081, 0.03],
      [-0.0865, 0.012],
      [-0.086, 0],
      [-0.066, 0],
      [-0.061, 0.014],
      [-0.045, 0.026],
      [-0.024, 0.031],
      [-0.006, 0.0345],
      [0, 0.038],
      [0.006, 0.0345],
      [0.024, 0.031],
      [0.045, 0.026],
      [0.061, 0.014],
      [0.066, 0],
    ],
    0.009,
    [],
    false,
  ).rotateY(Math.PI / 2)
  for (const s of [-1, 1]) {
    kit.add('items', side.clone().translate(x + s * 0.118, 0, 0), FRAME, { grain: 'z', ao: rise(0, 0.04, 0.72) })
    kit.box('items', FRAME, [x + s * 0.1225, 0.047, -0.011], [x + s * 0.129, 0.06, 0.011], { bevel: 0.0015, grain: 'z' })
  }
  side.dispose()
  kit.box('items', FRAME, [x - 0.115, 0.047, -0.006], [x + 0.115, 0.06, 0.006], { bevel: 0.0015, shade: 0.8 })
}

const SLEEK: Look = { tile: 'wood', size: 0.25, tint: 0x55382a, gloss: 0.5 }

export function armRest(kit: Kit, x: number, z: number, cloth: Look) {
  const top = 0.31
  kit.box('items', cloth, [x - 0.058, top - 0.05, z - 0.222], [x + 0.058, top, z + 0.222], { bevel: 0.021, grain: 'z' })
  const plate = top - 0.055
  leaf(kit, SLEEK, [x, plate, z], [0.061, 0.226], 0.009, 0.005)
  const panel = board(
    mirrored([
      [0.05, 0.012],
      [0.049, 0.03],
      [0.037, 0.075],
      [0.031, 0.125],
      [0.034, 0.18],
      [0.046, 0.222],
      [0.05, plate],
    ]),
    0.012,
    [
      [
        [0, 0.178],
        [0.0085, 0.16],
        [0, 0.136],
        [-0.0085, 0.16],
      ],
    ],
  )
  for (const e of [-1, 1]) {
    kit.add('items', panel.clone().translate(x, 0, z + e * 0.168), SLEEK, {
      grain: 'y',
      ao: (p) => 0.7 + 0.3 * Math.min(ramp(p.y, 0.01, 0.07), ramp(plate - p.y, 0, 0.03)),
    })
    for (const sheet of slab(0.076, 0.0125, 0.004, [
      [-0.076, 0, true],
      [0.003, 0],
      [0.004, 0.0015],
      [0.004, 0.009],
      [0.001, 0.015],
      [-0.006, 0.0165, true],
      [-0.076, 0.0165, true],
    ]))
      kit.add('items', sheet.translate(x, 0, z + e * 0.168), SLEEK, { ao: rise(0, 0.012, 0.7) })
    kit.box('items', SLEEK, [x - 0.012, 0.068, z + e * 0.1665 - 0.02], [x + 0.012, 0.084, z + e * 0.1665 + 0.02], { bevel: 0.002, grain: 'z' })
    kit.box('items', { ...SLEEK, tint: 0x70503a }, [x - 0.003, 0.06, z + e * 0.181 - 0.0025], [x + 0.003, 0.094, z + e * 0.181 + 0.0025], {
      bevel: 0.001,
      grain: 'y',
    })
  }
  panel.dispose()
  kit.box('items', SLEEK, [x - 0.0085, 0.069, z - 0.162], [x + 0.0085, 0.083, z + 0.162], { bevel: 0.002, grain: 'z' })
}
