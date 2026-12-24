import * as THREE from 'three'
import { UNIT } from '../kit'
import { SUN, WATER } from './looks'

const METRE = UNIT.toFixed(5)

export const farDepth = /* glsl */ `
vec4 farAway(vec4 clip) {
  float zFar = projectionMatrix[3][2] / (projectionMatrix[2][2] + 1.0);
  float turn = min(170.0, zFar * 0.45);
  if (clip.w <= turn) return clip;
  float rest = 1.0 - (projectionMatrix[3][2] / turn - projectionMatrix[2][2]);
  clip.z = clip.w - rest * turn;
  return clip;
}
`

export const airGlsl = /* glsl */ `
uniform vec3 uSunTo;
uniform vec3 uSunLight;
uniform vec3 uSkyLight;
uniform vec3 uGroundLight;
uniform vec4 uAir;
vec3 throughAir(vec3 color, float range) {
  return mix(color, uAir.rgb, 1.0 - exp(-max(range - 7.0, 0.0) * uAir.a));
}
`

export const air = {
  uSunTo: { value: new THREE.Vector3(...SUN).normalize() },
  uSunLight: { value: new THREE.Color(0xfff0dc).multiplyScalar(2.5) },
  uSkyLight: { value: new THREE.Color(0xdfe8ff).multiplyScalar(0.95) },
  uGroundLight: { value: new THREE.Color(0xb9a08a).multiplyScalar(0.4) },
  uAir: { value: new THREE.Vector4(1.6, 1.44, 1.52, 0.011) },
}

const vertexShader = /* glsl */ `
attribute vec4 aTint;
attribute vec4 aMat;
uniform float uLife;
varying vec3 vAt;
varying vec3 vNormal;
varying vec3 vEye;
varying vec2 vUv;
varying vec4 vTint;
flat varying vec4 vMat;
${farDepth}
void main() {
  vec3 p = position / ${METRE};
  if (mod(floor(aMat.w / 4.0), 2.0) > 0.5) p.xz += vec2(sin(uLife * 1.1 + p.x * 3.0 + p.z * 2.0), cos(uLife * 0.9 + p.x * 2.0)) * 0.012 * (p.y - ${WATER.toFixed(3)});
  vAt = p;
  vNormal = normal;
  vUv = uv;
  vTint = aTint;
  vMat = aMat;
  vEye = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz / ${METRE};
  gl_Position = farAway(projectionMatrix * viewMatrix * modelMatrix * vec4(p * ${METRE}, 1.0));
}
`

const fragmentShader = /* glsl */ `
precision highp sampler2DArray;
uniform sampler2DArray uFine;
uniform sampler2DArray uCoarse;
uniform sampler2D uSoft;
uniform float uMirror;
uniform float uLife;
varying vec3 vAt;
varying vec3 vNormal;
varying vec3 vEye;
varying vec2 vUv;
varying vec4 vTint;
flat varying vec4 vMat;
${airGlsl}
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float strewn(vec2 p, float cover) {
  float far = smoothstep(0.16, 0.6, max(fwidth(p.x), fwidth(p.y)));
  vec2 cell = floor(p);
  float a = hash(cell + 3.0) * 6.28;
  vec2 q = fract(p) - 0.5 - (vec2(hash(cell + 7.0), hash(cell + 13.0)) - 0.5) * 0.66;
  q = vec2(q.x * cos(a) - q.y * sin(a), (q.x * sin(a) + q.y * cos(a)) * 1.45);
  float petal = (1.0 - smoothstep(0.15, 0.2, length(q))) * step(hash(cell), cover * 1.25);
  return mix(petal, smoothstep(0.3, 0.62, cover) * 0.9, far);
}
void main() {
  if (uMirror > 0.5 && vAt.y < ${WATER.toFixed(3)}) discard;
  vec4 tile = vMat.x < 7.0 ? texture(uFine, vec3(vUv, vMat.x)) : texture(uCoarse, vec3(vUv, vMat.x - 7.0));
  vec3 soft = texture(uSoft, vAt.xz * 0.11 + vAt.y * 0.09).rgb;
  vec3 albedo = tile.rgb * vTint.rgb * (0.8 + 0.4 * soft.r);
  float ao = vTint.a;
  if (vMat.w > 31.5) {
    float cover = clamp(1.0 - vTint.a + (soft.g - 0.5) * 0.55 * step(0.02, 1.0 - vTint.a), 0.0, 1.0);
    float strewed = max(max(strewn(mat2(0.82, 0.57, -0.57, 0.82) * vAt.xz * 15.0, cover), strewn(mat2(0.34, -0.94, 0.94, 0.34) * vAt.xz * 12.5 + 5.0, cover)), strewn(mat2(-0.6, 0.8, -0.8, -0.6) * vAt.xz * 18.0 + 9.0, cover * 0.9));
    albedo = mix(albedo, mix(vec3(0.98, 0.42, 0.57), vec3(1.0, 0.64, 0.74), soft.r), strewed);
    ao = 1.0;
  }
  vec3 n = normalize(vNormal);
  vec3 dx = dFdx(vAt);
  vec3 dy = dFdy(vAt);
  vec3 r1 = cross(dy, n);
  vec3 r2 = cross(n, dx);
  float det = dot(dx, r1);
  n = normalize(abs(det) * n - 0.006 * sign(det) * (dFdx(tile.a) * r1 + dFdy(tile.a) * r2));
  vec3 toEye = vEye - vAt;
  float range = length(toEye);
  float leafy = step(0.5, mod(floor(vMat.w / 8.0), 2.0));
  float spots = texture(uSoft, vAt.xz * 0.23 + vAt.y * 0.2 + sin(uLife * 0.5) * 0.002, 1.0).b + texture(uSoft, vAt.zx * 0.41 + 0.3, 1.0).b * 0.7;
  float under = mix(1.0, smoothstep(0.12, 0.8, spots) * 0.75 + 0.3, 0.75 * (1.0 - leafy));
  float lit = mix(max(dot(n, uSunTo), 0.0), 0.4 + 0.35 * abs(dot(n, uSunTo)), leafy) * under;
  vec3 light = mix(uGroundLight, uSkyLight, n.y * 0.5 + 0.5) * ao + uSunLight * lit * mix(0.5, 1.0, ao);
  vec3 color = albedo * (light + vMat.z);
  float shine = pow(max(dot(n, normalize(uSunTo + toEye / range)), 0.0), 40.0);
  color += vMat.y * shine * uSunLight * 0.3 * under;
  float deep = max(${WATER.toFixed(3)} - vAt.y, 0.0);
  color = mix(color * mix(vec3(1.0), vec3(0.55, 0.8, 0.55), min(deep * 3.0, 1.0)), vec3(0.035, 0.07, 0.045), 1.0 - exp(-deep * 2.6));
  gl_FragColor = vec4(throughAir(color, range), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`

export function outside(room: THREE.ShaderMaterial, life: { value: number }, mirror: boolean) {
  const { uFine, uCoarse, uSoft } = room.uniforms
  return new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: { ...air, uFine, uCoarse, uSoft, uLife: life, uMirror: { value: mirror ? 1 : 0 } },
    side: THREE.DoubleSide,
  })
}
