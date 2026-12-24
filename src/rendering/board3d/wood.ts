import * as THREE from 'three'
import type { PieceGrain } from '@/appearance/settings'
import { rng } from '@/rendering/roomFloor'

const SIZE = 256
const REACH = [0.75, 0.94, 0.5]

function cloud(random: () => number, cells: number, octaves: number) {
  const out = new Float32Array(SIZE * SIZE)
  let weight = 0.5
  for (let octave = 0; octave < octaves; octave++, cells *= 2, weight *= 0.5) {
    const grid = Float32Array.from({ length: cells * cells }, random)
    const step = cells / SIZE
    for (let y = 0; y < SIZE; y++) {
      const v = Math.floor(y * step)
      const fy = y * step - v
      const ty = fy * fy * (3 - 2 * fy)
      const row = v * cells
      const below = ((v + 1) % cells) * cells
      for (let x = 0; x < SIZE; x++) {
        const u = Math.floor(x * step)
        const fx = x * step - u
        const tx = fx * fx * (3 - 2 * fx)
        const next = (u + 1) % cells
        const top = grid[row + u] + (grid[row + next] - grid[row + u]) * tx
        const bottom = grid[below + u] + (grid[below + next] - grid[below + u]) * tx
        out[y * SIZE + x] += (top + (bottom - top) * ty) * weight
      }
    }
  }
  return out
}

let noise: THREE.DataTexture | null = null

export function woodNoise() {
  if (noise) return noise
  const random = rng(20260731)
  const channels = [cloud(random, 4, 2), cloud(random, 6, 4), cloud(random, 128, 1)]
  const data = new Uint8Array(SIZE * SIZE * 4)
  for (let i = 0; i < SIZE * SIZE; i++) {
    for (let c = 0; c < 3; c++) data[i * 4 + c] = Math.min(255, (channels[c][i] / REACH[c]) * 255)
    data[i * 4 + 3] = random() * 255
  }
  noise = new THREE.DataTexture(data, SIZE, SIZE)
  noise.wrapS = noise.wrapT = THREE.RepeatWrapping
  noise.magFilter = THREE.LinearFilter
  noise.minFilter = THREE.LinearMipmapLinearFilter
  noise.generateMipmaps = true
  noise.anisotropy = 4
  noise.needsUpdate = true
  return noise
}

export function cutOf(seed: number, out = new THREE.Vector4()) {
  const random = rng((Math.abs(seed) % 2147483646) + 1)
  random()
  random()
  return out.set(random(), random(), random(), random())
}

const FIGURES: Record<PieceGrain, string> = {
  masame: `
    vec3 q = turned(p, (vCut.z - 0.5) * 0.12);
    float sway = texture2D(woodNoise, vec2(q.x * 0.55 + q.y * 0.3, q.z * 0.13) + vCut.xy).r - 0.5;
    float t = q.x + q.y * (vCut.w - 0.5) * 0.7 + sway * 0.12 + vCut.x * 9.0;
    density += rings(t, 36.0 + 12.0 * vCut.y) * 0.8;`,
  itame: `
    vec3 q = turned(p, (vCut.z - 0.5) * 0.3);
    float sway = texture2D(woodNoise, vec2(q.x * 0.5 + q.y * 0.3, q.z * 0.3) + vCut.xy).r - 0.5;
    float lean = (vCut.w < 0.5 ? -1.0 : 1.0) * (0.2 + 0.24 * vCut.y);
    float t = length(vec2(q.x - (vCut.x - 0.5) * 0.5, q.y + 0.3 + 0.3 * vCut.y + q.z * lean)) + sway * 0.15;
    density += rings(t + vCut.x * 7.0, 52.0) * 0.86;`,
  root: `
    vec3 q = turned(p, vCut.z * 6.283);
    vec2 bent = texture2D(woodNoise, q.xz * 0.3 + q.y * 0.2 + vCut.xy).rg - 0.5;
    vec2 knot = q.xz + bent * 0.8 - (vCut.yw - 0.5) * 1.1;
    float t = length(knot * vec2(1.0, 0.72)) + q.y * 0.55;
    density += rings(t + vCut.x * 7.0, 34.0) * 0.3;
    vec2 smoke = texture2D(woodNoise, q.xz * 0.5 + q.y * 0.3 + bent * 0.7 + vCut.wz).rg - 0.48;
    density += smoke.r * 0.8 + smoke.g * 0.75;
    silk = sin((knot.x - knot.y) * 17.0 + smoke.r * 9.0 + gaze.z * 2.0 + gaze.x) * 0.42;
  #ifdef FACE
    vec2 cell = q.xz * 4.6 + bent * 2.4 + vCut.xy * 40.0;
    vec4 eye = textureLod(woodNoise, (floor(cell) + 0.5) / 256.0, 0.0);
    float apart = length((fract(cell) - 0.35 - eye.ba * 0.3) * vec2(1.0, 0.7)) * (7.0 + eye.g * 7.0);
    density += step(0.68, eye.a) * (exp(-apart * apart * 1.8) - 0.3 * exp(-(apart - 1.6) * (apart - 1.6) * 2.0)) * 0.42;
  #endif`,
  tiger: `
    vec3 q = turned(p, (vCut.z - 0.5) * 0.14);
    float sway = texture2D(woodNoise, vec2(q.x * 0.55 + q.y * 0.3, q.z * 0.13) + vCut.xy).r - 0.5;
    float t = q.x + q.y * (vCut.w - 0.5) * 0.7 + sway * 0.14 + vCut.x * 9.0;
    density += rings(t, 42.0) * 0.45;
    vec2 torn = texture2D(woodNoise, vec2(q.x * 0.5, q.z * 0.85) + vCut.wz).rg;
    float band = sin((q.z + q.x * (vCut.y - 0.5) * 0.9 - q.y * 0.5) * 52.0 + (torn.r - 0.5) * 11.0 + gaze.z * 2.6 + gaze.x);
    silk = band * (0.3 + 1.0 * torn.g);`,
  lightning: `
    vec3 q = turned(p, (vCut.z - 0.5) * 0.24);
    vec2 broad = texture2D(woodNoise, vec2(q.x * 0.42 + q.y * 0.2, q.z * 0.42) + vCut.xy).rg - 0.5;
    float zig = abs(fract(q.x * 1.35 + broad.x * 0.9 + vCut.x) - 0.5) * 2.0;
    float jag = abs(fract(q.x * 5.2 + broad.y * 2.0 + vCut.y) - 0.5) * 0.3;
    float t = q.x + zig * q.z * 0.32 + broad.x * 0.2 + vCut.x * 9.0;
    density += rings(t, 40.0) * 0.45;
    float bolt = fract((q.z - q.y * 0.5) * 3.6 + zig * 1.15 + jag + broad.y * 1.5 + gaze.z * 0.8 + gaze.x * 0.4);
    float glow = smoothstep(0.0, 0.62, bolt) * (1.0 - smoothstep(0.68, 1.0, bolt));
    silk = (glow - 0.42) * 1.9 * (0.55 + 1.1 * clamp(broad.x + 0.5, 0.0, 1.0));`,
}

export const woodShader = (grain: PieceGrain) => `
uniform vec3 woodTone;
uniform vec3 woodStain;
uniform vec2 woodDepth;

vec3 turned(vec3 p, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return vec3(c * p.x - s * p.z, p.y, s * p.x + c * p.z);
}

float rings(float t, float count) {
  float at = t * count;
  float width = fwidth(at);
  float ring = floor(at);
  float along = at - ring;
  float own = textureLod(woodNoise, vec2((ring + 0.5) / 256.0, 0.377), 0.0).a;
  float season = textureLod(woodNoise, vec2(at * 0.016, 0.13), 0.0).r - 0.5;
  float line = along * along;
  line *= line * (1.0 - smoothstep(1.0 - clamp(width * 1.4, 0.1, 0.6), 1.0, along)) * mix(0.25, 1.5, own * own);
  return mix(line, 0.14, smoothstep(0.45, 1.1, width)) + season * 0.5;
}

vec3 wood(vec3 p, vec3 facing, vec3 gaze) {
  float density = 0.0;
  float silk = 0.0;
  ${FIGURES[grain]}
  vec4 fibre = texture2D(woodNoise, vec2((p.x + p.y) * 2.6, p.z * 0.17) + vCut.yx);
  float fine = (fibre.b - 0.5) * 0.26 + (fibre.r - 0.5) * 0.3;
#ifdef FACE
  density += fine - silk * 0.24;
  density = density * woodDepth.x + (vCut.w - 0.5) * 0.24 + woodDepth.y;
#else
  float end = smoothstep(0.55, 0.9, abs(facing.z));
  float wall = 1.0 - smoothstep(0.35, 0.95, facing.y);
  float rim = smoothstep(0.2, 0.55, facing.y) * (1.0 - smoothstep(0.85, 0.99, facing.y));
  float pores = texture2D(woodNoise, p.xy * 2.3 + vCut.xw).b - 0.5;
  density = density * (1.0 + end * 0.4) + mix(fine, pores * 0.42, end) - silk * 0.24 * (1.0 - 0.45 * end);
  density = density * woodDepth.x + (vCut.w - 0.5) * 0.24 + end * 0.24 + wall * 0.42 - rim * 0.42 + woodDepth.y;
#endif
  vec3 color = woodTone * exp(-density * woodStain);
#ifndef FACE
  color *= 1.0 - 0.17 * wall - 0.17 * end;
#endif
  return color;
}
`
