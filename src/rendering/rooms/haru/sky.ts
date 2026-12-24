import * as THREE from 'three'
import { air } from './outside'

const vertexShader = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const fragmentShader = /* glsl */ `
uniform vec3 uSunTo;
uniform vec4 uAir;
varying vec3 vDir;
float hash(vec2 p) {
  uvec2 q = uvec2(ivec2(floor(p + 0.5)) + 32768) * uvec2(1597334673u, 3812015801u);
  return float((q.x ^ q.y) * 1597334673u) / 4294967295.0;
}
float value(vec2 p) {
  vec2 i = floor(p);
  vec2 f = p - i;
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float cloud(vec2 p) {
  return value(p) * 0.5 + value(p * 2.1 + 7.0) * 0.27 + value(p * 4.3 + 3.0) * 0.15 + value(p * 9.1) * 0.08;
}
float ridge(float turn, float k) {
  return 0.5 * sin(turn * (2.0 + k) + k * 2.1) + 0.3 * sin(turn * (4.0 + k * 2.0) + k * 5.0) + 0.14 * sin(turn * (11.0 + k * 3.0) + k) + 0.05 * sin(turn * 37.0 + k * 9.0);
}
void main() {
  vec3 d = normalize(vDir);
  float rise = d.y;
  float turn = atan(d.x, -d.z);
  vec3 color = mix(vec3(1.35, 1.22, 1.28), vec3(0.52, 0.88, 1.55), smoothstep(0.0, 0.34, rise));
  color = mix(color, vec3(0.3, 0.55, 1.1), smoothstep(0.25, 0.9, rise));
  vec2 at = d.xz / (max(rise, 0.0) + 0.16);
  float puff = smoothstep(0.5, 0.78, cloud(at * vec2(0.9, 1.6) + 4.0));
  color = mix(color, vec3(1.75, 1.68, 1.72), puff * 0.75 * smoothstep(0.02, 0.2, rise));
  color += vec3(0.5, 0.42, 0.34) * pow(max(dot(d, uSunTo), 0.0), 12.0);
  float soft = max(fwidth(rise), 0.0008);
  for (int i = 0; i < 4; i++) {
    float k = float(i);
    float top = 0.125 - k * 0.026 + (0.036 - k * 0.005) * ridge(turn, k) + 0.0025 * k * value(d.xz * 70.0 + k * 9.0);
    float inside = 1.0 - smoothstep(top - soft, top + soft, rise);
    vec3 hill = mix(vec3(0.6, 0.8, 1.2), vec3(0.34, 0.55, 0.44), k / 3.0);
    hill *= 0.92 + 0.16 * value(d.xz * 34.0 + vec2(k * 5.0, rise * 110.0));
    hill = mix(hill, uAir.rgb, 0.2 + 0.5 * smoothstep(0.0, 0.075, top - rise));
    color = mix(color, hill, inside);
  }
  gl_FragColor = vec4(color, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`

export function springSky() {
  const geometry = new THREE.SphereGeometry(100, 32, 16)
  const material = new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms: air, side: THREE.DoubleSide, depthTest: false, depthWrite: false })
  const make = () => {
    const mesh = new THREE.Mesh(geometry, material)
    mesh.renderOrder = -1001
    mesh.frustumCulled = false
    return mesh
  }
  return { mesh: make(), mirrored: make(), dispose: () => [geometry, material].forEach((item) => item.dispose()) }
}
