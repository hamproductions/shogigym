import * as THREE from 'three'
import type { Kit, P3 } from '../kit'
import { random } from '../tiles/tools'
import { EYE, LOOK, MOON, onSky, type NightLook } from './looks'

const G = 'far'
const HAZE = new THREE.Color(0x3a4f8c)
const WARM = [0xff9438, 0xffac4a, 0xffbe64, 0xffd08a, 0xffe2b4, 0xff8442]
const tint = new THREE.Color()
const SHEEN = new THREE.Color(0xa8c4e8)

const DEG = Math.PI / 180
const level = (z: number, angle: number) => EYE[1] + (EYE[2] - z) * Math.tan(angle * DEG)
const bow = (x: number) => 0.012 * x * x

function faded(look: NightLook, far: number, shade = 1): NightLook {
  tint.set(look.tint).multiplyScalar(shade).lerp(HAZE, far)
  return { ...look, tint: tint.getHex(), glow: (look.glow ?? 0) * (1 - far * 0.5) + far * 0.22 }
}

function triangle(a: P3, b: P3, c: P3) {
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b, ...c], 3))
  return geometry
}

type Roof = { x: number; z: number; ridge: number; w: number; d: number; pitch: number; scale: number; far: number; shade: number; turn?: boolean }

function gable(kit: Kit, roof: Roof, wall: NightLook) {
  const { x, z, ridge, w, d, pitch, scale, far, shade } = roof
  const up = Math.tan(pitch) * (d / 2)
  const eave = ridge - up
  const length = d / 2 / Math.cos(pitch) + 0.1 * scale
  const tiles = faded({ ...LOOK.kawara, size: LOOK.kawara.size * scale }, far, shade)
  const frame = new THREE.Matrix4().makeRotationY(roof.turn ? Math.PI / 2 : 0).setPosition(x, 0, z)
  kit.within(frame, () => {
    for (const s of [-1, 1])
      kit.add(
        G,
        new THREE.BoxGeometry(w + 0.16 * scale, 0.03 * scale, length)
          .translate(0, 0, (s * length) / 2)
          .rotateX(s * pitch)
          .translate(0, ridge, 0),
        tiles,
        {
          grain: 'x',
          paint: (p, _, c) => {
            const t = Math.min(1, (ridge - p.y) / up)
            c.multiplyScalar(1.3 - 0.5 * t).lerp(SHEEN, 0.3 * (1 - t) ** 2)
          },
        },
      )
    const cap = 0.045 * scale
    const pieces = scale > 0.2 ? Math.max(3, Math.round(w / (0.3 * scale))) : 1
    for (let k = 0; k < pieces; k++) {
      const x0 = -w / 2 - 0.08 * scale + ((w + 0.16 * scale) * k) / pieces
      kit.add(
        G,
        new THREE.CylinderGeometry(cap, cap, ((w + 0.16 * scale) / pieces) * (pieces > 1 ? 0.94 : 1), pieces > 1 ? 10 : 5, 1, false, 0, Math.PI)
          .rotateZ(Math.PI / 2)
          .translate(x0 + (w + 0.16 * scale) / pieces / 2, ridge + 0.012 * scale, 0),
        faded({ ...LOOK.kawara, tile: 'flat', size: 1 }, far, shade * (0.92 + kit.random() * 0.2)),
      )
    }
    for (const s of [-1, 1]) {
      kit.box(
        G,
        faded(LOOK.kawara, far, shade * 0.7),
        [(s * w) / 2 + s * 0.06 * scale - 0.03 * scale, ridge - 0.02 * scale, -0.05 * scale],
        [(s * w) / 2 + s * 0.06 * scale + 0.03 * scale, ridge + 0.09 * scale, 0.05 * scale],
      )
      kit.add(G, triangle([(s * w) / 2, eave, -d / 2], [(s * w) / 2, eave, d / 2], [(s * w) / 2, ridge, 0]), wall)
    }
    kit.box(G, wall, [-w / 2, eave - 5 * scale - 1.2, -d / 2], [w / 2, eave, d / 2], { grain: 'y' })
  })
  return eave
}

function windows(kit: Kit, next: () => number, roof: Roof, eave: number, chance: number) {
  const { x, z, w, d, scale, far } = roof
  const size = 0.55 * scale
  const count = Math.max(1, Math.round(w / (2.6 * scale)))
  for (let k = 0; k < count; k++) {
    const at = x - w / 2 + (w * (k + 0.5)) / count + (next() - 0.5) * 0.4 * scale
    const on = next() < chance
    const look = on ? { ...LOOK.lit, tint: WARM[Math.floor(next() * WARM.length)], glow: 0.75 + next() * 0.8 } : LOOK.unlit
    const wide = size * (0.7 + next() * 0.7)
    const y = eave - (0.7 + next() * 0.25) * scale - size * 0.6
    if (roof.turn)
      kit.box(
        G,
        on ? look : faded(look, far),
        [x - d / 2 + (d * (k + 0.5)) / count - wide / 2, y, z + w / 2],
        [x - d / 2 + (d * (k + 0.5)) / count + wide / 2, y + size, z + w / 2 + 0.004],
      )
    else kit.box(G, on ? look : faded(look, far), [at - wide / 2, y, z + d / 2], [at + wide / 2, y + size, z + d / 2 + 0.004])
  }
}

function row(kit: Kit, next: () => number, z: number, angle: number, scale: number, far: number, reach: number, chance: number) {
  const step = 8.6 * scale
  for (let x = -reach + next() * step; x < reach; x += step * (0.85 + next() * 0.5)) {
    const turn = next() < 0.25
    const w = (turn ? 5.2 : 7) * scale * (0.85 + next() * 0.4)
    const d = (turn ? 7 : 5.4) * scale * (0.9 + next() * 0.25)
    const at = z + bow(x) + (next() - 0.5) * 2.4 * scale
    const roof: Roof = {
      x,
      z: at,
      ridge: level(at, angle + (next() - 0.5) * 0.35),
      w,
      d,
      pitch: 0.36 + next() * 0.08,
      scale,
      far,
      shade: 0.72 + next() * 0.4,
      turn,
    }
    const wall = faded(next() < 0.4 ? LOOK.houseDark : LOOK.house, far, 0.6 + next() * 0.4)
    const eave = gable(kit, roof, wall)
    windows(kit, next, roof, eave, chance)
    if (next() < 0.5) {
      const bush = 1.6 * scale * (0.7 + next() * 0.6)
      kit.add(
        G,
        new THREE.IcosahedronGeometry(1, 1)
          .scale(bush, bush * 0.9, bush * 0.8)
          .translate(x + (turn ? d : w) / 2 + bush * 0.9, eave - 1.2 * scale, at + d * 0.3),
        faded(LOOK.pine, far, 0.6),
      )
    }
  }
}

function streetLamp(kit: Kit, x: number, z: number, angle: number, scale: number) {
  const top = level(z, angle)
  kit.box(G, LOOK.sash, [x - 0.012 * scale, top - 5 * scale, z - 0.012 * scale], [x + 0.012 * scale, top, z + 0.012 * scale])
  kit.box(G, LOOK.sash, [x, top - 0.02 * scale, z - 0.01 * scale], [x + 0.5 * scale, top + 0.02 * scale, z + 0.01 * scale])
  kit.add(G, new THREE.SphereGeometry(0.14 * scale, 10, 8).translate(x + 0.5 * scale, top - 0.1 * scale, z), { ...LOOK.lit, tint: 0xf2ffe2, glow: 8 })
}

function hills(kit: Kit, next: () => number) {
  const steps = 72
  const spread = 68
  const edge = (k: number, wobble: number): P3 => {
    const turn = -spread + (2 * spread * k) / steps
    return onSky(turn, -12.45 + wobble * (0.2 * Math.sin(turn * 0.11 + 1.2) + 0.13 * Math.sin(turn * 0.29 + 0.4) + 0.05 * Math.sin(turn * 0.83)), 0.3)
  }
  const position: number[] = []
  for (let k = 0; k < steps; k++) {
    const a = edge(k, 1)
    const b = edge(k + 1, 1)
    position.push(a[0], -3, a[2], b[0], -3, b[2], ...b, a[0], -3, a[2], ...b, ...a)
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3))
  kit.add(G, geometry, LOOK.hill)
  for (let k = 0; k < 46; k++) {
    const [x, y, z] = onSky((next() - 0.5) * 2 * spread, -12.85 - next() ** 1.5 * 0.5, 0.32)
    const size = 0.004 + next() * 0.004
    kit.box(G, { ...LOOK.lit, tint: WARM[Math.floor(next() * WARM.length)], glow: 1 + next() * 2 }, [x - size, y, z], [x + size, y + size * 1.4, z + 0.004])
  }
}

function crescent(kit: Kit) {
  const r = 0.06
  const shape = new THREE.Shape()
  for (let k = 0; k <= 24; k++) {
    const a = -Math.PI / 2 + (Math.PI * k) / 24
    shape[k ? 'lineTo' : 'moveTo'](-r * Math.cos(a), r * Math.sin(a))
  }
  for (let k = 0; k <= 24; k++) {
    const a = Math.PI / 2 - (Math.PI * k) / 24
    shape.lineTo(-r * 0.7 * Math.cos(a), r * Math.sin(a))
  }
  kit.add(G, new THREE.ShapeGeometry(shape).rotateZ(0.6).translate(...onSky(MOON.turn, MOON.angle, 0.2)), LOOK.moon)
  const next = random(5)
  for (let k = 0; k < 44; k++) {
    const [x, y, z] = onSky((next() - 0.5) * 130, -10.6 + next() ** 0.8 * 40, 0.2)
    const size = 0.005 + next() ** 3 * 0.008
    kit.box(G, { ...LOOK.moon, tint: 0xdfe6ff, glow: 0.8 + next() * 2.5 }, [x - size, y - size, z], [x + size, y + size, z + 0.003])
  }
}

function pine(kit: Kit) {
  const g = 'out'
  const at = 2.15
  const deep = -4.5
  const trunk: P3[] = [
    [at + 0.15, -3.4, deep - 0.2],
    [at + 0.05, -1.8, deep - 0.1],
    [at - 0.1, -0.5, deep],
    [at + 0.08, 0.6, deep - 0.08],
    [at - 0.05, 1.5, deep],
    [at + 0.02, 2.3, deep - 0.04],
  ]
  kit.tube(g, LOOK.bark, trunk, 0.085, { sides: 8, taper: 0.028 })
  const boughs: [number, number, number, number][] = [
    [-0.5, -0.55, 0.1, 0.5],
    [0.5, -0.2, -0.12, 0.52],
    [-0.45, 0.3, -0.08, 0.5],
    [0.45, 0.8, 0.1, 0.46],
    [-0.38, 1.25, 0, 0.42],
    [0.32, 1.7, -0.05, 0.38],
    [0, 2.3, 0, 0.32],
  ]
  for (const [dx, y, dz, r] of boughs) {
    const cx = at + dx
    const cz = deep + dz
    kit.tube(
      g,
      LOOK.bark,
      [
        [at, y - 0.25, deep],
        [at + dx * 0.5, y - 0.1, deep + dz * 0.5],
        [cx, y - 0.04, cz],
      ],
      0.026,
      { sides: 5, taper: 0.01 },
    )
    for (let k = 0; k < 4; k++) {
      const turn = (k * 2 * Math.PI) / 4 + y * 3
      kit.add(
        g,
        new THREE.IcosahedronGeometry(1, 2)
          .scale(r * 0.55, r * 0.17, r * 0.5)
          .translate(cx + Math.cos(turn) * r * 0.36, y + (k % 2) * 0.035, cz + Math.sin(turn) * r * 0.3),
        LOOK.pine,
        { shade: 0.75 + kit.random() * 0.45 },
      )
    }
  }
}

export function town(kit: Kit) {
  const next = random(77)
  const profile: [number, number][] = [
    [-3.5, -2.4],
    [-5.1, -1.3],
    [-6.2, level(-6.2, -16.5)],
    [-6.7, level(-6.7, -15.75)],
    [-7.2, level(-7.2, -14.2)],
    [-7.6, level(-7.6, -13.2)],
  ]
  const slope = new THREE.PlaneGeometry(13, 1, 12, profile.length - 1).rotateX(-Math.PI / 2)
  const position = slope.getAttribute('position') as THREE.BufferAttribute
  for (let i = 0; i < position.count; i++) {
    const [z, y] = profile[Math.round((position.getZ(i) + 0.5) * (profile.length - 1))]
    position.setY(i, y)
    position.setZ(i, z + bow(position.getX(i)))
  }
  slope.computeVertexNormals()
  kit.add(G, slope, LOOK.ground)
  const near: [number, number, number, number, number, boolean][] = [
    [-2.9, -5.85, -15.95, 2.6, 1.1, false],
    [0.1, -5.9, -15.75, 2.9, 1.1, false],
    [2.75, -5.8, -16.1, 1.3, 2.0, true],
    [4.6, -5.7, -15.8, 2.1, 1.1, false],
    [-5.2, -5.6, -15.7, 2.0, 1.1, false],
  ]
  for (const [x, z, angle, w, d, turn] of near)
    gable(kit, { x, z, ridge: level(z, angle), w, d, pitch: 0.47, scale: 0.25, far: 0.06, shade: 0.82 + next() * 0.3, turn }, faded(LOOK.house, 0.1, 0.7))
  row(kit, next, -6.72, -14.1, 0.1, 0.3, 5.8, 0.75)
  row(kit, next, -7.22, -13.1, 0.05, 0.5, 5.3, 0.6)
  streetLamp(kit, 1.15, -6.36, -14.95, 0.1)
  streetLamp(kit, -3.3, -6.3, -15.0, 0.1)
  hills(kit, next)
  crescent(kit)
  pine(kit)
}
