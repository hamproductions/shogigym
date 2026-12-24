import * as THREE from 'three'
import { UNIT } from '../kit'
import { random } from '../tiles/tools'
import { BASIN, boulders, onRock } from './garden'
import { EDGE, GROUND, SUNWARD, TURN, turned } from './looks'
import { PARTS, PLANS, autumn, crown, trees, type Card } from './maples'
import { leafing, shrubs } from './shrubs'
import { level } from './terrain'

const METRE = UNIT.toFixed(5)

const vertexShader = /* glsl */ `
attribute vec3 aTint;
attribute vec4 aLeaf;
attribute vec4 aFall;
uniform float uLife;
varying vec2 vUv;
varying vec3 vTint;
varying float vLight;
varying vec3 vAt;
varying vec3 vEye;
void main() {
  vec3 p = position;
  if (aFall.w > 0.0) {
    float t = fract(uLife * aFall.w + aFall.x);
    float a = uLife * 1.7 + aFall.x * 40.0;
    vec3 side = vec3(cos(a), 0.6 * sin(a * 0.7), sin(a));
    vec3 other = normalize(cross(side, vec3(0.3, 1.0, 0.2)));
    vec2 corner = aLeaf.xy * 2.0 - 1.0;
    corner = vec2(corner.x * 2.0 - 1.0, corner.y * 2.0 - 1.0);
    p += (normalize(side) * corner.x + other * corner.y) * aFall.z;
    p.y -= t * aFall.y;
    p.x += sin(t * 9.0 + aFall.x * 20.0) * 5.0 - t * 14.0;
    p.z += cos(t * 7.0 + aFall.x * 13.0) * 5.0 + t * 8.0;
  } else {
    float phase = p.x * 0.05 + p.z * 0.07;
    p += vec3(sin(uLife * 1.1 + phase), 0.5 * sin(uLife * 1.6 + phase * 1.7), cos(uLife * 0.9 + phase)) * 0.16 * aLeaf.w;
  }
  vUv = aLeaf.xy;
  vTint = aTint * aTint;
  vLight = aLeaf.z * 2.0;
  vAt = p / ${METRE};
  vEye = transpose(mat3(modelMatrix)) * (cameraPosition - modelMatrix[3].xyz) / ${METRE};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`

const fragmentShader = /* glsl */ `
uniform sampler2D uTwigs;
uniform vec3 uSun;
uniform vec4 uHaze;
varying vec2 vUv;
varying vec3 vTint;
varying float vLight;
varying vec3 vAt;
varying vec3 vEye;
void main() {
  vec4 t = texture2D(uTwigs, vUv);
  float a = clamp((t.a - 0.42) / max(fwidth(t.a), 0.02) + 0.5, 0.0, 1.0);
  if (a < 0.3) discard;
  vec3 away = vAt - vEye;
  vec3 plane = normalize(cross(dFdx(vAt), dFdy(vAt)));
  if (abs(dot(plane, normalize(away))) < 0.34) discard;
  float range = length(away);
  float toSun = max(dot(away / range, uSun), 0.0);
  vec3 tint = mix(vTint, vTint * vec3(0.78, 0.42, 0.4), t.g * 0.75);
  float wood = 1.0 - smoothstep(0.1, 0.22, t.r);
  tint = mix(tint, vec3(0.05, 0.03, 0.02), wood);
  float leaf = 0.35 + 1.15 * t.r;
  float through = vLight * vLight * (0.42 + 0.55 * pow(toSun, 6.0) + 2.4 * pow(toSun, 60.0));
  vec3 color = tint * leaf * (vec3(0.15, 0.12, 0.13) + vec3(3.1, 2.15, 1.2) * through);
  color = mix(color, uHaze.rgb, 1.0 - exp(-range * uHaze.a));
  gl_FragColor = vec4(color, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`

type Fold = { corners: [number, number][]; faces: number[] }
const FLAT: Fold = {
  corners: [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ],
  faces: [0, 1, 2, 0, 2, 3],
}
const DROOPED: Fold = {
  corners: [
    [-1, -1],
    [1, -1],
    [1, 0],
    [-1, 0],
    [1, 1],
    [-1, 1],
  ],
  faces: [0, 1, 2, 0, 2, 3, 3, 2, 4, 3, 4, 5],
}
const FOLDED: Fold = {
  corners: [
    [-1, -1],
    [0, -1],
    [0, 1],
    [-1, 1],
    [1, -1],
    [1, 1],
  ],
  faces: [0, 1, 2, 0, 2, 3, 1, 4, 5, 1, 5, 2],
}
const ROOM = 100_000
const half = THREE.DataUtils.toHalfFloat

class Sheets {
  private position = new Float32Array(ROOM * 3)
  private leaf = new Uint16Array(ROOM * 4)
  private tint = new Uint8Array(ROOM * 4)
  private fall = new Uint16Array(ROOM * 4)
  private faces: number[] = []
  private count = 0
  private spin = new THREE.Quaternion()
  private euler = new THREE.Euler()
  private home = new THREE.Vector3()
  private p = new THREE.Vector3()

  add({ at, size, turn, tilt, lean, bend = 0, cell, tint, light }: Card, sway: number, fall?: [number, number, number]) {
    const { spin, p, count } = this
    spin.setFromEuler(this.euler.set(tilt * Math.cos(lean), turn, tilt * Math.sin(lean), 'XZY'))
    const home = this.home.copy(at).applyMatrix4(TURN)
    const single = cell === 3
    const fold = single && bend ? FOLDED : bend > 0.55 ? DROOPED : FLAT
    const colour = [tint.r, tint.g, tint.b].map((c) => Math.sqrt(c) * 255)
    const falling = fall && [half(fall[0]), half(fall[1] * UNIT), half((size / 2) * UNIT), half(fall[2])]
    fold.corners.forEach(([u, v], k) => {
      const drop = single ? Math.abs(u) * bend * 0.28 : -bend * 0.34 * ((v + 1) / 2) ** 2
      if (fall) p.set(0, 0, 0)
      else
        p.set((u * size) / 2, drop * size, (v * size) / 2)
          .applyQuaternion(spin)
          .applyMatrix4(TURN)
      p.add(home)
        .multiplyScalar(UNIT)
        .toArray(this.position, (count + k) * 3)
      const across = ((cell % 2) + 0.004 + (u * 0.5 + 0.5) * 0.992) / 2
      const up = (Math.floor(cell / 2) + 0.004 + (v * 0.5 + 0.5) * 0.992) / 2
      this.leaf.set([across * 65535, up * 65535, Math.min(1, light / 2) * 65535, sway * 65535], (count + k) * 4)
      this.tint.set(colour, (count + k) * 4)
      if (falling) this.fall.set(falling, (count + k) * 4)
    })
    for (const k of fold.faces) this.faces.push(count + k)
    this.count += fold.corners.length
  }

  geometry() {
    const g = new THREE.BufferGeometry()
    const { count } = this
    g.setAttribute('position', new THREE.BufferAttribute(this.position.slice(0, count * 3), 3))
    g.setAttribute('aLeaf', new THREE.BufferAttribute(this.leaf.slice(0, count * 4), 4, true))
    g.setAttribute('aTint', new THREE.BufferAttribute(this.tint.slice(0, count * 4), 4, true))
    g.setAttribute('aFall', new THREE.Float16BufferAttribute(this.fall.slice(0, count * 4), 4))
    return g.setIndex(new THREE.Uint32BufferAttribute(this.faces, 1))
  }
}

function lying(sheets: Sheets) {
  const next = random(811)
  const drop = (x: number, y: number, z: number, size: number, light: number, curl = 0.25) =>
    sheets.add(
      {
        at: new THREE.Vector3(x, y, z),
        size,
        turn: next() * 6.283,
        tilt: next() * curl,
        lean: next() * 6.283,
        cell: 3,
        tint: autumn(next(), new THREE.Color()),
        light,
      },
      0,
    )
  for (let k = 0; k < 46; k++) drop(-3 + 5.6 * next(), -0.027, EDGE + 0.04 + 0.6 * next() ** 1.6, 0.055 + 0.03 * next(), 0.85)
  for (let k = 0; k < 420; k++) {
    const x = -4.5 + 9 * next()
    const z = EDGE - 0.15 - 4.6 * next()
    drop(x, level(x, z) + 0.012 + 0.012 * next(), z, 0.06 + 0.035 * next(), 0.28 + 0.4 * next(), 0.7)
  }
  for (const rock of boulders)
    for (let k = 0; k < 7; k++) {
      const turn = next() * 6.283
      const at = onRock(rock, new THREE.Vector3(Math.cos(turn) * 0.62 * next(), 0.8, Math.sin(turn) * 0.62 * next()).normalize())
      drop(at.x, at.y + 0.008, at.z, 0.065 + 0.03 * next(), 0.6, 0.6)
    }
  for (const { plan } of trees())
    for (let k = 0; k < 26; k++) {
      const turn = next() * 6.283
      const far = 0.14 + 0.42 * next()
      const [x, z] = [plan.at[0] + Math.cos(turn) * far, plan.at[1] + Math.sin(turn) * far]
      drop(x, level(x, z) + 0.05 * Math.exp(-far * 5) + 0.02, z, 0.065 + 0.03 * next(), 0.5, 1)
    }
  for (let k = 0; k < 5; k++) drop(BASIN[0] - 0.1 + 0.2 * next(), GROUND + 0.376, BASIN[2] - 0.1 + 0.2 * next(), 0.06, 0.6, 0.05)
  for (const [x, z] of [
    [-2.35, -3.1],
    [0.42, -3.3],
    [1.5, -2.95],
    [0.78, -2.2],
  ])
    drop(x, 0.006, z, 0.062, 0.4, 0.15)
}

function falling(sheets: Sheets) {
  const next = random(821)
  for (let k = 0; k < 34; k++) {
    const at = new THREE.Vector3(-3 + 6.4 * next(), 1.9 + 0.5 * next(), -5.2 - 3 * next())
    sheets.add({ at, size: 0.06 + 0.025 * next(), turn: 0, tilt: 0, lean: 0, cell: 3, tint: autumn(next(), new THREE.Color()), light: 0.9 }, 0, [
      next(),
      2.35,
      0.05 + 0.03 * next(),
    ])
  }
}

export function foliage() {
  const sheets = new Sheets()
  const sun = new THREE.Vector3(...SUNWARD)
  const steps = [
    ...PLANS.flatMap((_, k) => Array.from({ length: PARTS }, (_, part) => () => crown(trees()[k], part).forEach((card) => sheets.add(card, 1)))),
    ...shrubs.map((shrub, k) => () => leafing(shrub, k, sun).forEach((card) => sheets.add(card, 0.4))),
    () => lying(sheets),
    () => falling(sheets),
  ]
  const mesh = (twigs: THREE.Texture, life: { value: number }, haze: THREE.Vector4) => {
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: { uTwigs: { value: twigs }, uSun: { value: new THREE.Vector3(...turned(SUNWARD)) }, uHaze: { value: haze }, uLife: life },
      side: THREE.DoubleSide,
      alphaToCoverage: true,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.ZeroFactor,
      blendSrcAlpha: THREE.ZeroFactor,
      blendDstAlpha: THREE.OneFactor,
    })
    const leaves = new THREE.Mesh(sheets.geometry(), material)
    leaves.frustumCulled = false
    return leaves
  }
  return { steps, mesh }
}
