import * as THREE from 'three'
import { UNIT, type P3 } from '../kit'
import { random } from '../tiles/tools'
import { past } from './land'
import { DECK, WATER } from './looks'
import { air, airGlsl, farDepth } from './outside'

const METRE = UNIT.toFixed(5)
const NEAR = 96
const FALLING = 290
const FLOATING = 520

const petalVertex = /* glsl */ `
attribute vec4 iPetal;
attribute vec4 iMove;
uniform float uLife;
varying float vLit;
varying float vRange;
varying float vTone;
uniform vec3 uSunTo;
${farDepth}
mat3 spin(vec3 a) {
  vec3 s = sin(a);
  vec3 c = cos(a);
  return mat3(c.y * c.z, c.y * s.z, -s.y, s.x * s.y * c.z - c.x * s.z, s.x * s.y * s.z + c.x * c.z, s.x * c.y, c.x * s.y * c.z + s.x * s.z, c.x * s.y * s.z - s.x * c.z, c.x * c.y);
}
void main() {
  vec3 eye = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz / ${METRE};
  vec3 at = iPetal.xyz;
  vec3 p = position * iPetal.w;
  vec3 n = vec3(0.0, 1.0, 0.0);
  if (iMove.w > 0.5) {
    float fall = iMove.w > 1.5 ? 2.5 : 3.8;
    float t = uLife * iMove.x + iMove.y;
    float drop = mod(fall - at.y + t, fall);
    at.y = ${WATER.toFixed(3)} + fall - drop;
    at.x += sin(t * 2.1 + iMove.z) * 0.28 - drop * 0.16;
    at.z += cos(t * 1.6 + iMove.z * 2.0) * 0.24;
    mat3 turn = spin(vec3(t * 3.1 + iMove.z, t * 2.3, t * 1.7 + iMove.y));
    vec2 roof = abs(at.xz) - ${(DECK + 0.1).toFixed(3)};
    vec2 seat = abs(at.xz) - vec2(1.15, 1.35);
    p = turn * p * max(step(0.0, max(roof.x, roof.y)), step(at.y, 1.9) * step(0.0, max(seat.x, seat.y)));
    n = turn * n;
  } else {
    float t = uLife * 0.02 * iMove.x;
    at.x += sin(t * 3.0 + iMove.y) * 0.12;
    at.z += cos(t * 2.0 + iMove.y) * 0.1;
    float c = cos(iMove.z + t);
    float s = sin(iMove.z + t);
    p = vec3(p.x * c - p.z * s, p.y * 0.3, p.x * s + p.z * c);
    at.y += 0.004 + 0.0007 * length(eye - at);
  }
  vRange = length(eye - at);
  vLit = 0.35 + 0.65 * abs(dot(n, uSunTo));
  vTone = fract(iMove.y * 7.3);
  gl_Position = farAway(projectionMatrix * viewMatrix * modelMatrix * vec4((at + p) * ${METRE}, 1.0));
}
`

const petalFragment = /* glsl */ `
varying float vLit;
varying float vRange;
varying float vTone;
${airGlsl}
void main() {
  vec3 color = mix(vec3(1.0, 0.55, 0.68), vec3(1.0, 0.84, 0.87), vTone) * (uSkyLight * 0.5 + uSunLight * 0.62 * vLit);
  gl_FragColor = vec4(throughAir(color, vRange), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`

export function petalShape() {
  const outline: [number, number, number][] = [
    [0, 0, 0],
    [0.3, 0.06, 0.32],
    [0.4, 0.1, 0.66],
    [0.2, 0.09, 1],
    [0, 0.02, 0.86],
    [-0.2, 0.09, 1],
    [-0.4, 0.1, 0.66],
    [-0.3, 0.06, 0.32],
  ]
  const centre: [number, number, number] = [0, 0, 0.5]
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
      outline.flatMap((p, k) => [...centre, ...p, ...outline[(k + 1) % outline.length]]),
      3,
    ),
  )
  return geometry.translate(0, 0, -0.5)
}

export function petals(life: { value: number }) {
  const next = random(901)
  const count = FALLING + FLOATING
  const at = new Float32Array(count * 4)
  const move = new Float32Array(count * 4)
  for (let i = 0; i < FALLING; i++) {
    const near = i < NEAR
    const front = i < NEAR * 0.6
    const x = near ? (next() - 0.5) * (front ? 4.6 : 6.4) : (next() - 0.5) * 17
    const z = near ? (front ? -1.45 - 2.4 * next() : 3.4 - next() * 5.6) : 5 - next() * 16
    at.set([x, WATER + next() * 2.5, z, near ? 0.036 + 0.026 * next() ** 2 : 0.028 + 0.014 * next()], i * 4)
    move.set([near ? 0.2 + 0.1 * next() : 0.26 + 0.16 * next(), next() * 9, next() * 6.28, near ? 2 : 1], i * 4)
  }
  for (let i = FALLING; i < count;) {
    const x = (next() - 0.5) * 17
    const z = 5.5 - next() * 18
    const t = past(x, z)
    if (t > -0.12 || (Math.abs(x) < DECK - 0.2 && Math.abs(z) < DECK - 0.2)) continue
    const raft = 0.5 + 0.5 * Math.sin(x * 1.1 + Math.sin(z * 0.9) * 1.7) * Math.sin(z * 1.35 + Math.sin(x * 0.7) * 1.4)
    const chance = raft ** 5 * 1.1 + 0.35 * Math.exp(t / 0.5) + 0.025
    if (next() > chance) continue
    at.set([x, WATER, z, 0.034 + 0.018 * next()], i * 4)
    move.set([0.5 + next(), next() * 6.28, next() * 6.28, 0], i * 4)
    i++
  }
  const geometry = new THREE.InstancedBufferGeometry()
  geometry.setAttribute('position', petalShape().getAttribute('position'))
  geometry.setAttribute('iPetal', new THREE.InstancedBufferAttribute(at, 4))
  geometry.setAttribute('iMove', new THREE.InstancedBufferAttribute(move, 4))
  geometry.instanceCount = count
  const material = new THREE.ShaderMaterial({
    vertexShader: petalVertex,
    fragmentShader: petalFragment,
    uniforms: { ...air, uLife: life },
    side: THREE.DoubleSide,
  })
  const mesh = new THREE.Mesh(geometry, material)
  mesh.frustumCulled = false
  return { mesh, triangles: count * 8, dispose: () => [geometry, material].forEach((item) => item.dispose()) }
}

const koiVertex = /* glsl */ `
attribute vec4 iPath;
attribute vec4 iFish;
uniform float uLife;
varying vec3 vBody;
varying vec3 vN;
varying float vKind;
varying float vSeed;
${farDepth}
void main() {
  float t = uLife * iFish.x + iFish.y;
  vec2 at = iPath.xy + vec2(cos(t) * iPath.z, (sin(t) * 1.2 + sin(t * 2.0) * 0.18) * iPath.w);
  vec2 ahead = normalize(vec2(-sin(t) * iPath.z, (cos(t) * 1.2 + cos(t * 2.0) * 0.36) * iPath.w)) * sign(iFish.x);
  vec3 p = position;
  float swim = sin(uLife * 3.4 + iFish.y * 5.0 + p.z * 6.0) * 0.09 * (1.0 - smoothstep(-0.9, 0.35, p.z));
  p.x += swim;
  vBody = position;
  vN = vec3(normal.x * ahead.y + normal.z * ahead.x, normal.y, -normal.x * ahead.x + normal.z * ahead.y);
  vKind = iFish.z;
  vSeed = iFish.y;
  p *= iFish.w;
  vec3 q = vec3(at.x + p.x * ahead.y + p.z * ahead.x, ${(WATER - 0.13).toFixed(3)} + p.y, at.y - p.x * ahead.x + p.z * ahead.y);
  gl_Position = farAway(projectionMatrix * viewMatrix * modelMatrix * vec4(q * ${METRE}, 1.0));
}
`

const koiFragment = /* glsl */ `
varying vec3 vBody;
varying vec3 vN;
varying float vKind;
varying float vSeed;
${airGlsl}
void main() {
  float patch1 = sin(vBody.z * 7.0 + vSeed * 3.0) + 0.7 * sin(vBody.x * 13.0 + vSeed * 7.0 + vBody.z * 4.0) + 0.3 * sin(vBody.z * 23.0 + vBody.x * 31.0);
  float fin = smoothstep(0.7, 0.8, -vBody.z) + smoothstep(0.16, 0.2, abs(vBody.x));
  float eye = 1.0 - smoothstep(0.018, 0.028, length(vec2(abs(vBody.x) - 0.095, vBody.z - 0.52)));
  vec3 white = vec3(1.0, 0.93, 0.86);
  vec3 color = mix(white, vec3(0.95, 0.1, 0.03), smoothstep(0.0, 0.12, patch1) * (1.0 - min(fin, 1.0)));
  color = mix(color, vec3(1.0, 0.46, 0.05), step(0.5, vKind));
  color = mix(color, vec3(0.03), eye);
  vec3 n = normalize(vN);
  float scales = 0.94 + 0.06 * sin(vBody.z * 90.0) * sin(vBody.x * 90.0);
  float light = (0.42 + 0.34 * n.y + 0.6 * max(dot(n, uSunTo), 0.0)) * mix(scales, 1.0, min(fin, 1.0));
  gl_FragColor = vec4(color * light * vec3(1.75, 1.5, 1.2), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`

function fish() {
  const body = new THREE.SphereGeometry(1, 12, 16).rotateX(Math.PI / 2)
  const position = body.getAttribute('position') as THREE.BufferAttribute
  for (let i = 0; i < position.count; i++) {
    const z = position.getZ(i)
    const girth = z > 0 ? 1 - 0.12 * z : 1 - 0.55 * z * z
    position.setXYZ(i, position.getX(i) * 0.155 * girth, position.getY(i) * 0.15 * girth, z * 0.72 - 0.05)
  }
  body.computeVertexNormals()
  const flat = body.toNonIndexed()
  const fan = (root: P3, tips: P3[]) => tips.slice(1).map((tip, k) => [...root, ...tips[k], ...tip])
  const wing = (side: number, z: number, long: number): P3[] =>
    [0, 1, 2, 3, 4].map((k) => [side * (0.1 + long * Math.sin(0.5 + k * 0.36)), -0.04, z + long * (0.42 - k * 0.3)])
  const fins = [
    ...fan(
      [0, 0, -0.66],
      [
        [0.02, 0.05, -0.72],
        [0.13, 0.03, -0.9],
        [0.2, 0.02, -1.16],
        [0.1, 0.01, -1.08],
        [0, 0, -0.93],
        [-0.1, 0.01, -1.08],
        [-0.2, 0.02, -1.16],
        [-0.13, 0.03, -0.9],
        [-0.02, 0.05, -0.72],
      ],
    ),
    ...[-1, 1].flatMap((side) => [...fan([side * 0.1, -0.03, 0.3], wing(side, 0.24, 0.24)), ...fan([side * 0.07, -0.03, -0.26], wing(side, -0.3, 0.12))]),
    ...fan(
      [0, 0.1, -0.05],
      [
        [0, 0.14, 0.22],
        [0.015, 0.24, 0.06],
        [0.02, 0.22, -0.12],
        [0, 0.12, -0.34],
      ],
    ),
  ]
  const at = [...(flat.getAttribute('position').array as Float32Array), ...fins.flat()]
  const normal = [...(flat.getAttribute('normal').array as Float32Array), ...fins.flatMap(() => [0, 1, 0, 0, 1, 0, 0, 1, 0])]
  return { at, normal }
}

export function koi(life: { value: number }) {
  const shoal = [
    [-0.6, -3.5, 1.5, 0.5, 0.13, 0.4, 0, 0.3],
    [0.5, -4.4, 1.9, 0.7, -0.1, 2.2, 0, 0.34],
    [0.9, -3.4, 1.2, 0.45, 0.12, 4.1, 1, 0.28],
    [-0.8, -5.0, 1.6, 0.6, -0.11, 1.1, 0, 0.32],
    [3.9, -0.6, 0.8, 1.0, 0.12, 3.0, 0, 0.3],
  ]
  const { at, normal } = fish()
  const geometry = new THREE.InstancedBufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(at, 3))
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3))
  geometry.setAttribute('iPath', new THREE.InstancedBufferAttribute(new Float32Array(shoal.flatMap((f) => f.slice(0, 4))), 4))
  geometry.setAttribute('iFish', new THREE.InstancedBufferAttribute(new Float32Array(shoal.flatMap((f) => f.slice(4))), 4))
  geometry.instanceCount = shoal.length
  const material = new THREE.ShaderMaterial({ vertexShader: koiVertex, fragmentShader: koiFragment, uniforms: { ...air, uLife: life }, side: THREE.DoubleSide })
  const mesh = new THREE.Mesh(geometry, material)
  mesh.frustumCulled = false
  return { mesh, triangles: (at.length / 9) * shoal.length, dispose: () => [geometry, material].forEach((item) => item.dispose()) }
}
