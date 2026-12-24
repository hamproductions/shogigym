import * as THREE from 'three'
import { UNIT, type P3 } from '../kit'
import { random } from '../tiles/tools'
import { FIRE, KETTLE } from './hearth'
import { SUNWARD, turned } from './looks'

const FLAME = 0
const GLOW = 1
const SPARK = 2
const SMOKE = 3

const vertexShader = /* glsl */ `
attribute vec4 aSpan;
attribute float aSeed;
uniform float uLife;
varying vec2 vUv;
varying float vKind;
varying float vSeed;
varying float vAge;
varying vec3 vAt;
void main() {
  vUv = uv;
  vKind = aSpan.w;
  vSeed = aSeed;
  vAge = 0.0;
  mat4 mv = modelViewMatrix;
  vec3 right = normalize(vec3(mv[0][0], mv[1][0], mv[2][0]));
  vec3 up = vec3(0.0, 1.0, 0.0);
  vec3 p = position;
  if (vKind == 1.0 || vKind == 2.0) up = normalize(vec3(mv[0][1], mv[1][1], mv[2][1]));
  if (vKind == 2.0) {
    float t = fract(uLife * (0.17 + 0.09 * fract(aSeed * 7.3)) + aSeed);
    vAge = t;
    p.y += t * aSpan.z;
    p.x += sin(t * 9.0 + aSeed * 40.0) * (0.6 + 2.0 * t);
    p.z += cos(t * 7.0 + aSeed * 31.0) * (0.6 + 2.0 * t);
  }
  if (vKind == 3.0) {
    p.x += sin(uLife * 0.35 + aSeed + uv.y * 4.0) * uv.y * 2.4;
    p.z += cos(uLife * 0.28 + aSeed * 1.7 + uv.y * 3.0) * uv.y * 2.4;
    p -= normalize(vec3(mv[0][2], 0.0, mv[2][2])) * ${(0.26 * UNIT).toFixed(3)} * smoothstep(0.0, 0.15, uv.y);
  }
  p += right * (uv.x - 0.5) * aSpan.x * (vKind == 3.0 ? 0.35 + uv.y : 1.0) + up * (vKind == 0.0 || vKind == 3.0 ? uv.y : uv.y - 0.5) * aSpan.y;
  vAt = p;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`

const fragmentShader = /* glsl */ `
uniform float uLife;
uniform float uBreath;
varying vec2 vUv;
varying float vKind;
varying float vSeed;
varying float vAge;
varying vec3 vAt;
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float cloud(vec2 p) {
  return noise(p) * 0.55 + noise(p * 2.1 + 3.7) * 0.29 + noise(p * 4.3 + 9.1) * 0.16;
}
void main() {
  vec2 q = vec2(vUv.x * 2.0 - 1.0, vUv.y);
  vec3 color = vec3(0.0);
  if (vKind < 0.5) {
    float t = uLife * 1.15 + vSeed * 13.0;
    float lift = q.y * q.y;
    float sway = (cloud(vec2(q.y * 2.0 - t * 1.1, vSeed * 5.0)) - 0.5) * 1.1 * q.y;
    float body = cloud(vec2(q.x * 2.2 + vSeed * 7.0, q.y * 2.4 - t * 1.6));
    float width = 0.62 * pow(1.0 - q.y, 0.75) * smoothstep(-0.12, 0.16, q.y) * (0.62 + 0.75 * body);
    float d = abs(q.x + sway) - width;
    float shape = (1.0 - smoothstep(-0.26, 0.1, d)) * (1.0 - smoothstep(0.55, 1.0, q.y + (1.0 - body) * 0.45));
    float core = (1.0 - smoothstep(-0.42, 0.02, d)) * (1.0 - smoothstep(0.1, 0.72, q.y));
    color = mix(vec3(1.5, 0.2, 0.015), vec3(2.6, 0.95, 0.12), smoothstep(0.15, 0.7, shape)) * shape;
    color += vec3(1.7, 1.25, 0.45) * core;
    color *= 0.62 * (1.0 - 0.45 * lift) * uBreath;
  } else if (vKind < 1.5) {
    float r = length(vUv - 0.5) * 2.0;
    color = vec3(1.0, 0.34, 0.07) * pow(max(1.0 - r, 0.0), 2.6) * 0.3 * uBreath;
  } else if (vKind < 2.5) {
    float r = length(vUv - 0.5) * 2.0;
    color = vec3(3.2, 1.1, 0.18) * (1.0 - smoothstep(0.1, 1.0, r)) * smoothstep(0.0, 0.05, vAge) * pow(1.0 - vAge, 1.6) * step(0.45, fract(vSeed * 17.0 + floor(uLife * 0.17 + vSeed)));
  } else {
    float t = uLife * 0.16 + vSeed;
    float wisp = cloud(vec2(q.x * 1.6 + vSeed * 3.0, q.y * 3.2 - t * 2.2));
    float bend = (cloud(vec2(q.y * 2.6 - t * 1.4, vSeed)) - 0.5) * 1.3 * q.y;
    float column = 1.0 - smoothstep(0.05, 0.72, abs(q.x + bend));
    float fade = smoothstep(0.0, 0.12, q.y) * (1.0 - smoothstep(0.45, 1.0, q.y));
    color = mix(vec3(0.5, 0.26, 0.12), vec3(0.95, 0.66, 0.38), smoothstep(0.1, 0.5, q.y)) * column * smoothstep(0.34, 0.8, wisp) * fade * 0.17;
  }
  gl_FragColor = vec4(color, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`

export function fire(life: { value: number }) {
  const next = random(907)
  const position: number[] = []
  const uv: number[] = []
  const span: number[] = []
  const seed: number[] = []
  const board = (at: P3, wide: number, tall: number, kind: number, reach = 0) => {
    const own = next()
    for (const [u, v] of [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 0],
      [1, 1],
      [0, 1],
    ]) {
      position.push(...turned(at).map((x) => x * UNIT))
      uv.push(u, v)
      span.push(wide * UNIT, tall * UNIT, reach * UNIT, kind)
      seed.push(own)
    }
  }
  const [x, y, z] = FIRE
  board([x, y + 0.1, z], 1.5, 1.5, GLOW)
  board([x, y + 0.06, z], 0.6, 0.6, GLOW)
  for (const [dx, dz, wide, tall] of [
    [0, 0, 0.2, 0.31],
    [0.05, 0.03, 0.15, 0.22],
    [-0.055, 0.02, 0.16, 0.25],
    [0.01, -0.05, 0.17, 0.27],
    [-0.02, 0.06, 0.13, 0.17],
    [0.085, -0.02, 0.1, 0.13],
    [-0.095, -0.015, 0.1, 0.14],
  ])
    board([x + dx, y - 0.01, z + dz], wide, tall, FLAME)
  for (let k = 0; k < 18; k++) board([x + (next() - 0.5) * 0.1, y + 0.05, z + (next() - 0.5) * 0.1], 0.009, 0.009, SPARK, 0.7 + 0.8 * next())
  for (let k = 0; k < 3; k++) board([x + (k - 1) * 0.05, y + 0.22, z], 0.5, 2.1, SMOKE)
  board([KETTLE[0] + 0.165, KETTLE[1] + 0.145, KETTLE[2] + 0.083], 0.12, 0.42, SMOKE)
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3))
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  geometry.setAttribute('aSpan', new THREE.Float32BufferAttribute(span, 4))
  geometry.setAttribute('aSeed', new THREE.Float32BufferAttribute(seed, 1))
  const breath = { value: 1 }
  const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: { uLife: life, uBreath: breath, uSun: { value: new THREE.Vector3(...turned(SUNWARD)) } },
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  })
  const mesh = new THREE.Mesh(geometry, material)
  mesh.renderOrder = 3
  mesh.frustumCulled = false
  const flicker = () => {
    const t = life.value
    breath.value = 1 + 0.045 * Math.sin(t * 2.3) + 0.03 * Math.sin(t * 5.1 + 1) + 0.02 * Math.sin(t * 8.7 + 2)
    return breath.value
  }
  return { mesh, flicker }
}
