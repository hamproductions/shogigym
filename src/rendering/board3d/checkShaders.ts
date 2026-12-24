import * as THREE from 'three'
import { SQ_D } from './dimensions'

export const HALO = 3.4
export const RIBBON = 0.42

const lineVertex = `
attribute vec2 aWay;
varying vec2 vWay;
void main() {
  vWay = aWay;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`

const lineFragment = `
uniform float uHead;
uniform float uLength;
uniform float uGlow;
uniform float uRest;
uniform float uOut;
varying vec2 vWay;
void main() {
  float s = vWay.x;
  if (s > uHead + 0.2) discard;
  float v = abs(vWay.y);
  float behind = uHead - s;
  float ends = smoothstep(0.34, 0.6, s) * mix(0.3, 1.0, smoothstep(0.36, 0.56, uLength - s));
  float lit = smoothstep(-0.02, 0.04, behind);
  float core = 1.0 - smoothstep(0.12, 0.24, v);
  float halo = exp(-v * v * 9.0);
  float trail = exp(-max(behind, 0.0) * 0.55);
  float head = exp(-pow(behind / 0.2, 2.0)) * exp(-v * v * 5.0);
  float point = uLength - 0.43 - s;
  float tip = smoothstep(-0.02, 0.01, point) * (1.0 - smoothstep(0.24, 0.26, point)) * (1.0 - smoothstep(-0.06, 0.02, v - point * 3.4));
  float flash = lit * ends * (core + halo * 0.5) * mix(0.55, 1.0, trail) * uGlow;
  float stay = lit * ends * smoothstep(0.42, 0.5, uLength - s) * (1.0 - smoothstep(0.1, 0.18, v)) * uRest;
  float a = max(max(flash, stay), max(tip * lit * max(uRest * 1.7, uGlow), head * uGlow));
  float hot = clamp(head * 1.2 + core * trail * uGlow * 0.55, 0.0, 1.0) * (1.0 - tip);
  gl_FragColor = vec4(mix(vec3(0.79, 0.16, 0.1), vec3(1.0, 0.93, 0.8), hot), clamp(a, 0.0, 1.0) * uOut);
}`

const haloVertex = `
varying vec2 vAt;
void main() {
  vAt = uv - 0.5;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`

const haloFragment = `
uniform float uAge;
uniform float uOut;
varying vec2 vAt;
float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
void main() {
  vec2 p = vAt * ${HALO.toFixed(2)};
  vec2 q = abs(p) - vec2(0.49, 0.49 * ${SQ_D.toFixed(5)});
  float edge = max(q.x, q.y);
  float r = length(p);
  float inside = 1.0 - smoothstep(-0.01, 0.01, edge);
  float soak = 1.0 - smoothstep(uAge * 7.0 - 0.2, uAge * 7.0, r + (noise(p * 7.0) - 0.5) * 0.3);
  float fill = inside * soak * (0.46 + 0.42 * exp(-uAge * 5.0));
  float frame = inside * smoothstep(-0.085, -0.07, edge) * smoothstep(0.02, 0.09, uAge);
  float reach = 0.5 + 1.05 * (1.0 - exp(-uAge * 5.0));
  float wave = r + (noise(p * 2.6 + 3.0) - 0.5) * 0.2 * reach + (noise(p * 9.0) - 0.5) * 0.05;
  float rim = 1.0 - smoothstep(0.0, 0.05 + uAge * 0.12, abs(wave - reach));
  float wash = smoothstep(reach - 0.75, reach, wave) * (1.0 - smoothstep(reach, reach + 0.05, wave)) * 0.35;
  float ink = (rim * 0.8 + wash) * pow(clamp(1.0 - uAge / 0.62, 0.0, 1.0), 1.3) * step(0.001, uAge) * (1.0 - inside);
  float a = max(max(fill, frame), ink);
  vec3 color = mix(vec3(0.84, 0.2, 0.11), vec3(0.7, 0.12, 0.08), max(frame, ink * 0.6));
  gl_FragColor = vec4(color, a * uOut);
}`

const wordFragment = `
uniform sampler2D uMap;
uniform float uShown;
uniform float uOut;
varying vec2 vAt;
void main() {
  vec2 at = vAt + 0.5;
  vec4 ink = texture2D(uMap, at);
  float bristle = 0.05 * sin(at.y * 60.0) + 0.03 * sin(at.y * 143.0 + 1.0);
  float a = ink.a * (1.0 - smoothstep(uShown * 1.25 - 0.1, uShown * 1.25, at.x + bristle)) * uOut;
  if (a < 0.004) discard;
  gl_FragColor = vec4(ink.rgb, a);
}`

const uniform = (value: number) => ({ value })
const shared = { transparent: true, depthWrite: false, toneMapped: false }

export const lineMaterial = () =>
  new THREE.ShaderMaterial({
    ...shared,
    side: THREE.DoubleSide,
    vertexShader: lineVertex,
    fragmentShader: lineFragment,
    uniforms: { uHead: uniform(0), uLength: uniform(1), uGlow: uniform(0), uRest: uniform(0), uOut: uniform(0) },
  })

export const haloMaterial = () =>
  new THREE.ShaderMaterial({ ...shared, vertexShader: haloVertex, fragmentShader: haloFragment, uniforms: { uAge: uniform(9), uOut: uniform(0) } })

export const wordMaterial = (map: THREE.Texture) =>
  new THREE.ShaderMaterial({
    ...shared,
    depthTest: false,
    vertexShader: haloVertex,
    fragmentShader: wordFragment,
    uniforms: { uMap: { value: map }, uShown: uniform(0), uOut: uniform(0) },
  })
