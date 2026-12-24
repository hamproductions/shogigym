import * as THREE from 'three'
import { pieceStain, pieceTone, type PieceFinish, type PieceGrain, type Settings } from '@/appearance/settings'
import { meetRenderer, roomyPage, type GlyphLayer, type GlyphPage } from './glyphPages'
import { woodNoise, woodShader } from './wood'

type Part = 'face' | 'side'

type Ink = { bump: number; rough: number; shine: number; seep: number; halo: number; brush: number; cut: number; wear: number }

const PLAIN = { bump: 0, rough: 0.8, shine: 0.3, seep: 0, halo: 0, brush: 0, cut: 0, wear: 0 }

const INKS: Record<PieceFinish, Ink> = {
  insatsu: { ...PLAIN, seep: 0.03 },
  molded: { ...PLAIN, bump: 1, rough: 0.6, shine: 0.6, halo: 0.12 },
  fukabori: { ...PLAIN, bump: 1, rough: 0.35, shine: 0.8, halo: 0.2, cut: 1.4 },
  oshi: { ...PLAIN, rough: 0.95, shine: 0.05, seep: 0.016, halo: 0.34, wear: 1 },
  kaki: { ...PLAIN, bump: 0.9, rough: 0.42, shine: 0.6, halo: 0.08, brush: 1 },
  hori: { ...PLAIN, bump: 1.2, rough: 0.42, shine: 0.7, halo: 0.05, cut: 1 },
  horiume: { ...PLAIN, rough: 0.33, shine: 0.75 },
  moriage: { ...PLAIN, bump: 1.2, rough: 0.25, shine: 0.8, halo: 0.5 },
}

export type PieceSurface = {
  grain: PieceGrain | 'plain'
  tone: THREE.Color
  stain: THREE.Color
  depth: THREE.Vector2
  press: THREE.Vector4
  touch: THREE.Vector4
  matte: number
}

const surfaces = new Map<string, PieceSurface>()

export function pieceSurfaceOf({ pieceMaterial, pieceColor, pieceGrain }: Settings, finish: PieceFinish) {
  const plastic = pieceMaterial === 'plastic'
  const grain = plastic ? 'plain' : pieceGrain
  const key = `${pieceMaterial}|${pieceColor}|${grain}|${finish}`
  let surface = surfaces.get(key)
  if (!surface) {
    const { bump, rough, shine, seep, halo, brush, cut, wear } = INKS[finish]
    const [r, g, b] = pieceTone(pieceMaterial, pieceColor)
    const { absorbs, strength, depth } = pieceStain(pieceColor)
    surface = {
      grain,
      tone: new THREE.Color().setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace),
      stain: new THREE.Color(...absorbs),
      depth: new THREE.Vector2(strength, depth),
      press: new THREE.Vector4(bump, rough, shine, seep),
      touch: new THREE.Vector4(halo, brush, cut, wear),
      matte: plastic ? 0.42 : 0.78,
    }
    surfaces.set(key, surface)
  }
  return surface
}

const VERTEX_HEAD = `
#ifdef USE_INSTANCING
  attribute vec4 cut;
#else
  uniform vec4 cut;
#endif
flat varying vec4 vCut;
varying vec3 vGrain;
varying vec3 vFacing;
varying vec3 vGaze;
#ifdef FACE
  #ifdef USE_INSTANCING
    attribute vec4 glyph;
    attribute vec3 ink;
    attribute vec3 inkUnder;
  #else
    uniform vec4 glyph;
    uniform vec3 ink;
    uniform vec3 inkUnder;
  #endif
  attribute float inset;
  flat varying vec2 vGlyph;
  flat varying vec3 vInk;
  varying float vInset;
  varying vec2 vFaceUv;
  varying vec3 vAcross;
  varying vec3 vAlong;
#endif
`

const VERTEX_BODY = `
#include <begin_vertex>
vCut = cut;
vGrain = position;
vFacing = normal;
mat4 seat = modelMatrix;
#ifdef USE_INSTANCING
  seat = modelMatrix * instanceMatrix;
#endif
vGaze = transpose(mat3(seat)) * (cameraPosition - (seat * vec4(position, 1.0)).xyz);
#ifdef FACE
  vGlyph = normal.y > 0.0 ? glyph.xy : glyph.zw;
  vInk = normal.y > 0.0 ? ink : inkUnder;
  vInset = inset;
  vFaceUv = uv;
  mat3 placed = mat3(viewMatrix) * mat3(seat);
  vAcross = placed * vec3(sign(normal.y), 0.0, 0.0);
  vAlong = placed * vec3(0.0, 0.0, -1.0);
#endif
`

const FRAGMENT_HEAD = (grain: PieceSurface['grain']) => `
flat varying vec4 vCut;
varying vec3 vGrain;
varying vec3 vFacing;
varying vec3 vGaze;
#ifdef FACE
  flat varying vec2 vGlyph;
  flat varying vec3 vInk;
  varying float vInset;
  varying vec2 vFaceUv;
  varying vec3 vAcross;
  varying vec3 vAlong;
  uniform mediump sampler2DArray glyphs;
  uniform vec4 press;
  uniform vec4 touch;
#endif
uniform float matte;
uniform sampler2D woodNoise;
${grain === 'plain' ? 'uniform vec3 woodTone;\nvec3 wood(vec3 p, vec3 facing, vec3 gaze) { return woodTone; }' : woodShader(grain)}
`

const MAP = `
vec3 gaze = normalize(vGaze);
vec3 timber = wood(vGrain, normalize(vFacing), gaze);
#ifdef FACE
  float covered = 0.0;
  vec2 slope = vec2(0.0);
  timber *= 1.0 - 0.08 * (1.0 - smoothstep(0.0, 0.2, vInset));
  diffuseColor.rgb = timber;
  vec2 texels = fwidth(vFaceUv) * 256.0;
  if (vGlyph.x >= 0.0) {
    float blurry = clamp(max(texels.x, texels.y) * 0.7, 0.1, 0.5);
    vec4 stroke = texture(glyphs, vec3(vFaceUv, vGlyph.x));
    vec4 hair = vec4(0.5);
    if (touch.y > 0.0) hair = texture2D(woodNoise, vFaceUv * vec2(2.1, 0.5) + vCut.xy);
    covered = smoothstep(0.5 - blurry, 0.5 + blurry, stroke.a + (hair.b - 0.5) * 0.2 * step(0.02, stroke.a));
    slope = (stroke.rg * 2.0 - 1.0) * press.x;
    vec3 lacquer = vGlyph.y >= 0.0 ? sRGBTransferEOTF(texture(glyphs, vec3(vFaceUv, vGlyph.y))).rgb : vInk;
    lacquer *= 1.0 - 0.36 * smoothstep(0.15, 0.28, lacquer.r - 2.5 * lacquer.g);
    timber *= 1.0 - touch.x * smoothstep(0.02, 0.6, stroke.b) * (1.0 - covered) * (1.0 - smoothstep(1.2, 3.5, max(texels.x, texels.y)));
    if (touch.y > 0.0) {
      float thick = smoothstep(0.35, 0.95, stroke.b + (hair.r - 0.5) * 0.7 + (hair.b - 0.5) * 0.22);
      lacquer = mix(lacquer + vec3(0.095, 0.03, 0.009), lacquer, thick);
      slope += (hair.br - 0.5) * vec2(0.32, 0.2) * thick;
    }
    if (touch.w > 0.0) {
      float patchy = texture2D(woodNoise, vFaceUv * 0.9 + vCut.yx).g;
      covered *= 0.993 - 0.028 * smoothstep(0.4, 0.75, patchy);
    }
    if (touch.z > 0.0) {
      vec2 aside = vec2(sign(vFacing.y) * gaze.x, -gaze.z) / max(0.5, abs(gaze.y));
      vec2 sunk = vFaceUv - aside * 0.021 * touch.z * mix(0.4, 1.0, smoothstep(0.4, 0.85, stroke.b));
      float floorOf = smoothstep(0.5 - blurry, 0.5 + blurry, texture(glyphs, vec3(sunk, vGlyph.x)).a);
      lacquer = mix(timber * vec3(0.36, 0.27, 0.2), lacquer, floorOf);
    }
    diffuseColor.rgb = mix(timber, lacquer + timber * press.w, covered);
  }
#else
  diffuseColor.rgb = timber;
#endif
`

const ROUGHNESS = `
#ifdef FACE
  float roughnessFactor = min(1.0, mix(matte, press.y, covered) + length(fwidth(slope)) * 0.55);
#else
  float roughnessFactor = matte;
#endif
`

const NORMAL = `
#ifdef FACE
  normal = normalize(normal + normalize(vAcross) * slope.x + normalize(vAlong) * slope.y);
#endif
`

const GLOW = `
#ifndef FACE
  totalEmissiveRadiance = diffuseColor.rgb * vec3(0.17, 0.12, 0.075) * (1.0 - smoothstep(0.2, 0.9, vFacing.y));
#endif
`

const SHINE = `
#include <lights_physical_fragment>
#ifdef FACE
  float shine = mix(0.35, press.z, covered);
#else
  float shine = 0.35;
#endif
material.specularColor *= shine;
material.specularColorBlended = material.specularColor;
material.specularF90 = shine;
`

const NO_INK = new THREE.Color(0, 0, 0)

const SHEEN = `
#include <lights_fragment_end>
#ifdef FACE
  float tipped = smoothstep(0.05, 0.35, length(slope));
  reflectedLight.directSpecular *= mix(1.0, mix(0.2, 1.0, tipped), covered);
  reflectedLight.indirectSpecular /= 1.0 + reflectedLight.indirectSpecular * 24.0 * covered;
#endif
`

export class PieceMaterial extends THREE.MeshStandardMaterial {
  cut = new THREE.Vector4()
  glyph = new THREE.Vector4(-1, -1, -1, -1)
  ink = NO_INK
  inkUnder = NO_INK
  part: Part = 'side'
  surface!: PieceSurface
  page: GlyphPage | null = null

  dress(part: Part, surface: PieceSurface, cut: THREE.Vector4, envMap: THREE.Texture | null, [front, back]: (GlyphLayer | null)[] = []) {
    woodNoise()
    this.part = part
    this.surface = surface
    this.cut = cut
    this.envMap = envMap
    this.envMapIntensity = 0.4
    if (part === 'side') return this
    this.defines = { ...this.defines, FACE: '' }
    this.page = (front ?? back)?.page ?? roomyPage()
    this.glyph.set(front?.index ?? -1, front?.paint ?? -1, back?.index ?? -1, back?.paint ?? -1)
    this.ink = front?.ink ?? NO_INK
    this.inkUnder = back?.ink ?? NO_INK
    return this
  }

  override copy(source: PieceMaterial) {
    super.copy(source)
    this.defines = { ...source.defines }
    this.glyph.copy(source.glyph)
    const { cut, ink, inkUnder, part, surface, page } = source
    return Object.assign(this, { cut, ink, inkUnder, part, surface, page })
  }

  override customProgramCacheKey() {
    return `piece/${this.part}/${this.surface.grain}`
  }

  override onBeforeCompile(shader: THREE.WebGLProgramParametersWithUniforms, renderer: THREE.WebGLRenderer) {
    meetRenderer(renderer)
    const { surface, cut, glyph, ink, inkUnder } = this
    const { grain, tone, stain, depth, press, touch, matte } = surface
    const values = { cut, glyph, ink, inkUnder, woodNoise: woodNoise(), woodTone: tone, woodStain: stain, woodDepth: depth, press, touch, matte }
    for (const [name, value] of Object.entries(values)) shader.uniforms[name] = { value }
    if (this.page) shader.uniforms.glyphs = this.page.uniform
    shader.vertexShader = `${VERTEX_HEAD}${shader.vertexShader}`.replace('#include <begin_vertex>', VERTEX_BODY)
    shader.fragmentShader = shader.fragmentShader
      .replace('void main() {', `${FRAGMENT_HEAD(grain)}\nvoid main() {`)
      .replace('#include <map_fragment>', MAP)
      .replace('#include <roughnessmap_fragment>', ROUGHNESS)
      .replace('#include <normal_fragment_maps>', NORMAL)
      .replace('#include <emissivemap_fragment>', GLOW)
      .replace('#include <lights_physical_fragment>', SHINE)
      .replace('#include <lights_fragment_end>', SHEEN)
  }

  sharedTextures() {
    return this.page ? [this.page.uniform.value, woodNoise()] : [woodNoise()]
  }
}
