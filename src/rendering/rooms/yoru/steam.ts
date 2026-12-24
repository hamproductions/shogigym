import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { UNIT, type P3 } from '../kit'
import { TURN } from './looks'

const vertexShader = /* glsl */ `
attribute float aSeed;
uniform float uLife;
varying vec2 vUv;
varying float vSeed;
void main() {
  vUv = uv;
  vSeed = aSeed;
  vec3 p = position;
  float drift = uv.y * uv.y;
  p.x += sin(uLife * 0.31 + aSeed + uv.y * 3.0) * drift * 0.5;
  p.z += cos(uLife * 0.23 + aSeed * 1.7 + uv.y * 2.0) * drift * 0.5;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`

const fragmentShader = /* glsl */ `
uniform float uLife;
varying vec2 vUv;
varying float vSeed;
void main() {
  float t = uLife * 0.2 + vSeed;
  float bend = 0.13 * sin(vUv.y * 5.0 - t * 1.6) + 0.06 * sin(vUv.y * 11.0 - t * 2.3 + 1.0);
  float column = 1.0 - smoothstep(0.04, 0.34, abs(vUv.x - 0.5 + bend * vUv.y));
  float wisp = 0.55 + 0.45 * sin(vUv.y * 8.0 - t * 2.2 + sin(vUv.x * 7.0 + t) * 1.4);
  float fade = smoothstep(0.0, 0.16, vUv.y) * (1.0 - smoothstep(0.35, 1.0, vUv.y));
  gl_FragColor = vec4(vec3(0.62, 0.56, 0.48), column * wisp * fade * 0.15);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`

export function steam(cups: P3[], life: { value: number }) {
  const planes = cups.flatMap(([x, y, z], cup) =>
    [0, Math.PI / 2].map((turn) => {
      const plane = new THREE.PlaneGeometry(0.075, 0.2, 1, 10)
        .translate(0, 0.1, 0)
        .rotateY(turn + 0.5)
        .translate(x, y, z)
      const uv = plane.getAttribute('uv') as THREE.BufferAttribute
      plane.setAttribute(
        'aSeed',
        new THREE.Float32BufferAttribute(
          Array.from({ length: uv.count }, () => cup * 2.4 + turn),
          1,
        ),
      )
      return plane
    }),
  )
  const geometry = mergeGeometries(planes).applyMatrix4(TURN).scale(UNIT, UNIT, UNIT)
  const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: { uLife: life },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  })
  const mesh = new THREE.Mesh(geometry, material)
  mesh.renderOrder = 2
  return mesh
}
