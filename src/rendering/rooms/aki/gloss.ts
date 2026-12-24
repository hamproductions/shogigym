import type * as THREE from 'three'
import { GATE, MATS } from './looks'

const HELPERS = /* glsl */ `
vec3 outsideSeen(vec3 h, vec3 r) {
  float high = r.y / max(length(r.xz), 0.001);
  vec2 at = h.zy * 0.21 + r.zy * 0.45;
  float crown = texture(uSoft, at, 1.5).r * 0.6 + texture(uSoft, at * 2.7 + 0.3, 1.0).g * 0.4;
  vec3 glow = mix(vec3(1.0, 0.46, 0.13), vec3(0.6, 0.36, 0.24), smoothstep(0.1, 0.55, high));
  vec3 leaf = vec3(0.62, 0.13, 0.03);
  float sunny = exp(-abs(h.z - 0.75 + r.z * 3.0) * 0.9);
  return mix(leaf, glow, smoothstep(0.2, 0.8, crown + 0.22 * sunny)) * (0.3 + 0.75 * sunny);
}

vec3 polished(vec3 p, vec3 n, vec3 v) {
  vec3 r = reflect(-v, n);
  float t = (uGate.x - p.x) / max(r.x, 0.02);
  if (r.x <= 0.02 || t <= 0.0) return vec3(0.0);
  vec3 h = p + r * t;
  float soft = 0.02 + t * 0.03;
  float open = smoothstep(uGate.y - soft, uGate.y + soft, h.z) * (1.0 - smoothstep(uGate.z - soft, uGate.z + soft, h.z)) * (1.0 - smoothstep(uGate.w - soft, uGate.w + soft, h.y));
  open *= smoothstep(0.05, 0.05 + soft, abs(h.z - ${GATE.post.toFixed(2)}));
  return outsideSeen(h, r) * open;
}
`

const MIRROR = /* glsl */ `
  if (vMat.y > 0.0) {
    float skim = pow(1.0 - max(dot(n, v), 0.0), 3.0);
    vec3 mirror = polished(p, normalize(mix(normalize(vNormal), n, 0.55)), v) * (1.0 - outside);
    vec3 toFire = uLamp[0].xyz - p;
    float near = dot(toFire, toFire);
    float spark = pow(max(dot(n, normalize(toFire * inversesqrt(near) + v)), 0.0), mix(14.0, 120.0, vMat.y));
    color += vMat.y * ao * open * (mirror * (0.07 + 0.8 * skim) + uLampColor[0] * spark * 1.6 / (near + 0.12)) * (0.55 + 0.9 * tile.a);
  }
`

const CALM = /* glsl */ `
float calm(vec3 p) {
  return 0.85 * (1.0 - smoothstep(0.75, 1.6, length(p.xz))) * (1.0 - smoothstep(0.3, 0.6, p.y));
}
`

const QUIET = /* glsl */ `
  float top = smoothstep(0.86, 0.985, normalize(vEye - vec3(0.0, 0.28, 0.0)).y);
  if (top > 0.0 && layer == 0) {
    float across = clamp((p.z + ${MATS.toFixed(2)}) / ${(2 * MATS).toFixed(2)}, 0.0, 1.0);
    vec3 mat = vec3(0.85, 0.645, 0.345) * (0.76 + 0.24 * pow(across, 0.8)) * (0.9 + 0.17 * tile.a) * pow(vec3(open), vec3(0.24, 0.27, 0.36));
    gl_FragColor.rgb = mix(gl_FragColor.rgb, mat, top);
  }
`

const FILL = /* glsl */ `
  light += cloth * vec3(0.17, 0.13, 0.085) * vTint.a;
`

const WEAVE = /* glsl */ `uBump[layer] * (layer > 1 ? 1.0 : 1.0 - smoothstep(0.35, 1.1, length(fwidth(vUv)) * 1024.0)) * grad`

const POSTS = /* glsl */ `
    lit *= smoothstep(0.062 - soft, 0.062 + soft, abs(h.z - ${GATE.post.toFixed(2)}));
`

export function polish(material: THREE.ShaderMaterial) {
  const main = 'void main() {'
  const haze = '  color = mix(color, uHaze.rgb'
  const fuzz = '  float fuzz = pow('
  const sill = '    lit *= smoothstep(-soft, soft, h.y);\n'
  const spots = 'return lit * leaves(p);'
  const light = 'float sunlight(vec3 p) {'
  const last = '  #include <colorspace_fragment>\n'
  material.fragmentShader = material.fragmentShader
    .replace(light, CALM + light)
    .replace(spots, 'return lit * mix(leaves(p), 0.4, calm(p));')
    .replace(last, last + QUIET)
    .replace(main, HELPERS + main)
    .replace(haze, MIRROR + haze)
    .replace(sill, sill + POSTS)
    .replace(fuzz, FILL + fuzz)
    .replace('uBump[layer] * grad', WEAVE)
}
