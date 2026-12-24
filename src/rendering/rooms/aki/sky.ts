import * as THREE from 'three'
import { DISC } from './looks'
import { VIEW } from './vista'

const vertexShader = /* glsl */ `
varying vec3 vWay;
void main() {
  vWay = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const fragmentShader = /* glsl */ `
uniform sampler2D uView;
uniform vec3 uDisc;
varying vec3 vWay;
void main() {
  vec3 d = normalize(vWay);
  float turn = degrees(atan(d.x, -d.z)) / ${(2 * VIEW.half).toFixed(1)} + 0.5;
  float high = (degrees(asin(clamp(d.y, -1.0, 1.0))) - ${VIEW.low.toFixed(3)}) / ${(VIEW.high - VIEW.low).toFixed(3)};
  float side = 1.0 - abs(mod(turn, 2.0) - 1.0);
  vec4 seen = textureLod(uView, vec2(side, clamp(high, 0.001, 0.999)), 0.0);
  vec3 color = seen.rgb;
  float off = degrees(acos(clamp(dot(d, uDisc), -1.0, 1.0)));
  float disc = 1.0 - smoothstep(0.35, 1.75, off);
  vec3 halo = vec3(1.7, 0.74, 0.22) * exp(-off / 2.1) + vec3(0.42, 0.17, 0.045) * exp(-off / 6.5);
  color = color * color * 0.5 + color * 0.95;
  color += halo * mix(0.32, 1.0, seen.a) + vec3(5.0, 3.1, 1.25) * disc * disc * seen.a;
  gl_FragColor = vec4(color, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`

export function sky(view: THREE.Texture) {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(100, 48, 24),
    new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: { uView: { value: view }, uDisc: { value: new THREE.Vector3(...DISC) } },
      side: THREE.BackSide,
      depthTest: false,
      depthWrite: false,
    }),
  )
  mesh.renderOrder = -1001
  mesh.frustumCulled = false
  return mesh
}
