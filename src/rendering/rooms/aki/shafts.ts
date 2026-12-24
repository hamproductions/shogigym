import * as THREE from 'three'
import { UNIT } from '../kit'
import { DISC, FRONT, GATE, LINTEL, SUNWARD, turned } from './looks'

const vertexShader = /* glsl */ `
attribute vec3 aRay;
varying vec3 vRay;
varying vec3 vAt;
varying vec3 vEye;
void main() {
  vRay = aRay;
  vAt = position;
  vEye = transpose(mat3(modelMatrix)) * (cameraPosition - modelMatrix[3].xyz);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const fragmentShader = /* glsl */ `
uniform sampler2D uSoft;
uniform float uLife;
varying vec3 vRay;
varying vec3 vAt;
varying vec3 vEye;
uniform vec3 uDisc;
void main() {
  float x = vRay.x;
  float beam = texture2D(uSoft, vec2(x * 0.37 + uLife * 0.0012, vRay.z * 0.31 + 0.07), 1.0).b * 0.9 + texture2D(uSoft, vec2(x * 0.16, vRay.z * 0.7), 2.0).r * 0.5;
  float drift = texture2D(uSoft, vec2(x * 0.3 + uLife * 0.006, vRay.y * 0.35 - uLife * 0.009), 2.0).g;
  float edge = smoothstep(${GATE.from.toFixed(2)}, ${(GATE.from + 0.3).toFixed(2)}, x) * (1.0 - smoothstep(1.35, 1.7, x)) * smoothstep(0.05, 0.16, abs(x - ${GATE.post.toFixed(2)}));
  float fade = smoothstep(0.0, 1.1, vRay.y) * exp(-vRay.y * 0.42) * smoothstep(0.0, 0.18, vAt.y / ${UNIT.toFixed(4)});
  vec3 way = normalize(vAt - vEye);
  float near = smoothstep(8.0, 30.0, distance(vAt, vEye)) * smoothstep(0.95, 1.8, vAt.x / ${UNIT.toFixed(4)});
  near *= mix(1.0, 1.0 - smoothstep(0.93, 0.975, dot(way, uDisc)), smoothstep(-0.13, -0.08, way.y));
  float light = smoothstep(0.28, 0.95, beam) * (0.35 + 1.1 * drift) * edge * fade * near;
  gl_FragColor = vec4(vec3(1.0, 0.62, 0.28) * light * 0.11, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`

export function shafts(soft: THREE.Texture, life: { value: number }) {
  const position: number[] = []
  const ray: number[] = []
  const sheets = 5
  for (let k = 0; k < sheets; k++) {
    const high = 0.55 + ((LINTEL - 0.55) * (k + 0.5)) / sheets
    const long = Math.min(5.6, high / SUNWARD[1])
    for (const [u, s] of [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 0],
      [1, 1],
      [0, 1],
    ]) {
      const x = GATE.from + (GATE.to - GATE.from) * u
      const far = s * long
      position.push(...turned([x - SUNWARD[0] * far, high - SUNWARD[1] * far, FRONT - SUNWARD[2] * far]).map((v) => v * UNIT))
      ray.push(x, far, k * 0.37)
    }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3))
  geometry.setAttribute('aRay', new THREE.Float32BufferAttribute(ray, 3))
  const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: { uSoft: { value: soft }, uLife: life, uDisc: { value: new THREE.Vector3(...turned(DISC)) } },
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  })
  const mesh = new THREE.Mesh(geometry, material)
  mesh.renderOrder = 2
  mesh.frustumCulled = false
  return mesh
}
