import * as THREE from 'three'
import { UNIT, type P3 } from '../kit'
import { WATER } from './looks'
import { air, airGlsl, farDepth } from './outside'

export type Card = { at: P3; size: number; tile: number; turn: number; color: [number, number, number]; sway: number; thin: number }

const METRE = UNIT.toFixed(5)
const SIZE = 512
const TILES = 5
const BRIGHT = 2.5

const vertexShader = /* glsl */ `
attribute vec3 iAt;
attribute vec4 iShape;
attribute vec4 iColor;
uniform float uLife;
varying vec3 vCard;
varying vec4 vColor;
varying vec3 vAway;
varying float vSide;
varying float vHigh;
uniform vec3 uSunTo;
${farDepth}
void main() {
  vec3 eye = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz / ${METRE};
  float phase = iAt.x * 1.7 + iAt.z * 1.3;
  vec3 at = iAt + vec3(sin(uLife * 0.9 + phase + iAt.y), 0.35 * sin(uLife * 1.3 + phase * 2.0), cos(uLife * 0.7 + phase)) * iShape.w;
  vec3 away = eye - at;
  vec3 face = normalize(away);
  vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), face) + vec3(1e-5, 0.0, 0.0));
  vec3 up = cross(face, right);
  float c = cos(iShape.y);
  float s = sin(iShape.y);
  vec2 q = position.xy * iShape.x;
  vec3 out3 = right * (q.x * c - q.y * s) + up * (q.x * s + q.y * c);
  vec3 p = at + out3;
  vCard = vec3(position.x + 0.5, 0.5 - position.y, iShape.z);
  vColor = iColor;
  vAway = away;
  vSide = dot(out3 / iShape.x, uSunTo) * 2.0;
  vHigh = p.y;
  gl_Position = farAway(projectionMatrix * viewMatrix * modelMatrix * vec4(p * ${METRE}, 1.0));
}
`

const fragmentShader = /* glsl */ `
precision highp sampler2DArray;
uniform sampler2DArray uCards;
uniform float uMirror;
varying vec3 vCard;
varying vec4 vColor;
varying vec3 vAway;
varying float vSide;
varying float vHigh;
${airGlsl}
void main() {
  vec4 card = texture(uCards, vCard);
  vec2 texel = max(abs(dFdx(vCard.xy)), abs(dFdy(vCard.xy))) * ${SIZE}.0;
  float lod = max(log2(max(texel.x, texel.y)), 0.0);
  float a = card.a * (1.0 + lod * 0.22);
  a = clamp((a - 0.5) / max(fwidth(a), 0.02) + 0.5, 0.0, 1.0);
  if (a < 0.08 || (uMirror > 0.5 && (a < 0.5 || vHigh < ${WATER.toFixed(3)}))) discard;
  float range = length(vAway);
  float glow = pow(max(dot(-vAway / range, uSunTo), 0.0), 3.0);
  vec3 color = card.rgb * vColor.rgb * ${BRIGHT.toFixed(2)} * (1.0 + 0.2 * vSide);
  float rim = smoothstep(0.16, 0.44, length(vCard.xy - 0.5)) * vColor.a;
  color = mix(color, color * 0.5 + vec3(0.95, 0.66, 0.74), rim * 0.7);
  color += color * vColor.a * (0.25 + 1.3 * glow) * vec3(1.0, 0.78, 0.82);
  gl_FragColor = vec4(throughAir(color, range), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`

export function cardSheets() {
  const worker = new Worker(new URL('./cards.worker.ts', import.meta.url), { type: 'module' })
  const drawn = new Promise<THREE.DataArrayTexture>((resolve, reject) => {
    worker.onmessage = (event: MessageEvent<Uint8Array<ArrayBuffer>>) => {
      worker.terminate()
      const texture = new THREE.DataArrayTexture(event.data, SIZE, SIZE, TILES)
      texture.format = THREE.RGBAFormat
      texture.colorSpace = THREE.SRGBColorSpace
      texture.magFilter = THREE.LinearFilter
      texture.minFilter = THREE.LinearMipmapLinearFilter
      texture.generateMipmaps = true
      texture.anisotropy = 4
      texture.needsUpdate = true
      resolve(texture)
    }
    worker.onerror = (event) => {
      worker.terminate()
      reject(new Error(event.message))
    }
    worker.postMessage(SIZE)
  })
  return { drawn, cancel: () => worker.terminate() }
}

export function cardGeometry(cards: Card[]) {
  const at = new Float32Array(cards.length * 3)
  const shape = new Float32Array(cards.length * 4)
  const color = new Uint8Array(cards.length * 4)
  cards.forEach((card, i) => {
    at.set(card.at, i * 3)
    shape.set([card.size, card.turn, card.tile, card.sway], i * 4)
    color.set([...card.color.map((c) => Math.min(255, Math.max(0, (255 * c) / BRIGHT))), 255 * card.thin], i * 4)
  })
  const geometry = new THREE.InstancedBufferGeometry()
  const quad = new THREE.PlaneGeometry(1, 1)
  geometry.setIndex(quad.index)
  geometry.setAttribute('position', quad.getAttribute('position'))
  geometry.setAttribute('iAt', new THREE.InstancedBufferAttribute(at, 3))
  geometry.setAttribute('iShape', new THREE.InstancedBufferAttribute(shape, 4))
  geometry.setAttribute('iColor', new THREE.InstancedBufferAttribute(color, 4, true))
  geometry.instanceCount = cards.length
  return geometry
}

export const cardMaterial = (cards: THREE.Texture, life: { value: number }, mirror: boolean) =>
  new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: { ...air, uCards: { value: cards }, uLife: life, uMirror: { value: mirror ? 1 : 0 } },
    side: THREE.DoubleSide,
    alphaToCoverage: !mirror,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.ZeroFactor,
    blendSrcAlpha: THREE.ZeroFactor,
    blendDstAlpha: THREE.OneFactor,
  })
