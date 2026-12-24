import * as THREE from 'three'
import { STAND_SLAB } from '../dimensions'
import { BOX, plate, type StandShape } from './plate'
import { slab } from './shape'
import { mm } from './timber'

const PLATE = mm(11.5)
const INSET = mm(6)
const THICKNESS = mm(7)
const WALNUT = new THREE.Color(0x6f4a31)
const BODY = WALNUT.clone().multiplyScalar(0.9)

function apron(half: number, tall: number) {
  const k = Math.min(1, half / mm(48))
  const foot = half - mm(13 * k)
  const arch = tall * 0.5
  const shape = new THREE.Shape()
  shape.moveTo(-half, 0)
  shape.lineTo(-foot, 0)
  shape.quadraticCurveTo(-foot + mm(1.5 * k), arch * 0.62, -foot + mm(9 * k), arch * 0.6)
  shape.quadraticCurveTo(-foot + mm(10 * k), arch, -foot + mm(20 * k), arch)
  shape.lineTo(foot - mm(20 * k), arch)
  shape.quadraticCurveTo(foot - mm(10 * k), arch, foot - mm(9 * k), arch * 0.6)
  shape.quadraticCurveTo(foot - mm(1.5 * k), arch * 0.62, foot, 0)
  shape.lineTo(half, 0)
  shape.lineTo(half, tall)
  shape.lineTo(-half, tall)
  const bevel = mm(0.9)
  return new THREE.ExtrudeGeometry(shape, {
    depth: THICKNESS - 2 * bevel,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelOffset: -bevel,
    bevelSegments: 2,
    curveSegments: 8,
  }).translate(0, 0, bevel - THICKNESS)
}

export function lowStand(shape: StandShape) {
  const [w, d] = [shape.width / 2 - INSET, shape.depth / 2 - INSET]
  const top = BOX / 2 - PLATE
  const bottom = -BOX / 2
  const tall = top - bottom
  const wood = plate(shape, BOX / 2 - STAND_SLAB / 2, top, WALNUT)
  const shade = (p: THREE.Vector3) => {
    const t = (p.y - bottom) / tall
    return (0.72 + 0.28 * Math.min(1, t / 0.3)) * (0.62 + 0.38 * Math.min(1, (1 - t) / 0.22))
  }
  for (const side of [0, 1, 2, 3]) {
    const along = side % 2 ? d : w
    const out = side % 2 ? w : d
    const panel = apron(along, tall)
      .translate(0, bottom, out)
      .rotateY((side * Math.PI) / 2)
    wood.add(panel, { tint: BODY, grain: side % 2 ? 'z' : 'x', end: 0.8, shift: [0.27 * side, 0.4 + 0.19 * side], shade })
  }
  const inner = THICKNESS + mm(0.5)
  if (Math.min(w, d) > inner)
    wood.add(
      slab(w - inner, d - inner, mm(0.5), [
        [-Math.max(w, d), bottom + tall * 0.55, true],
        [mm(0.5), bottom + tall * 0.55, true],
        [mm(0.5), top, true],
      ]),
      { tint: BODY, shade: () => 0.3 },
    )
  return wood.build()
}
