import * as THREE from 'three'
import type { MToonMaterial, VRM, VRMHumanBoneName } from '@pixiv/three-vrm'

type Kind = 'face' | 'skin' | 'hair' | 'cloth' | 'plain'
/** `lift` raises dark colours, `fill` the light that comes from everywhere, `gain` all light, `most` ends what several lamps add up to. */
type Look = { rim: number; power: number; lift: number; fill: number; gain: number; most: number }

const LOOKS: Record<Kind, Look> = {
  face: { rim: 0x3a2c26, power: 4, lift: 0, fill: 1.8, gain: 1.45, most: 1.1 },
  skin: { rim: 0x3a2c26, power: 4, lift: 0, fill: 1.4, gain: 0.95, most: 0.95 },
  hair: { rim: 0x2c3142, power: 3.5, lift: 1, fill: 2, gain: 1.15, most: 0.7 },
  cloth: { rim: 0x34343c, power: 3, lift: 2.4, fill: 1.8, gain: 1.2, most: 0.9 },
  plain: { rim: 0, power: 5, lift: 0, fill: 1.35, gain: 1, most: 2 },
}
const NIGHT_HAIR = { lit: new THREE.Color(0.036, 0.046, 0.096), shade: new THREE.Color(0.02, 0.024, 0.055) }
const CLOTH_SHADE = new THREE.Color(0.5, 0.47, 0.56)
const SKIN_SHADE = new THREE.Color(0.82, 0.5, 0.45)
const DARK = 0.05

const kindOf = (name: string): Kind =>
  /Face_\d+_SKIN|EYE|FACE/.test(name) ? 'face' : /SKIN/.test(name) ? 'skin' : /HAIR/.test(name) ? 'hair' : /CLOTH/.test(name) ? 'cloth' : 'plain'
const brightness = ({ r, g, b }: THREE.Color) => r * 0.21 + g * 0.72 + b * 0.07

const SHORTS_GLSL = 'if (avatarRest > uShorts.x && avatarRest < uShorts.y) diffuseColor.rgb = vec3(0.012, 0.012, 0.017);'

/** The top of the sleeve is drawn in a little, so that a lowered arm does not push it through the vest. */
const SLEEVE_GLSL = `#include <begin_vertex>
  if (uv.y < 0.37 && (uv.x < 0.28 || uv.x > 0.72)) transformed -= normalize(normal) * 0.010 * (1.0 - smoothstep(0.15, 0.2, abs(position.x)));`

const UPPER_ARM_GLSL = `#include <begin_vertex>
  avatarRest = position.y;
  float avatarArmAt = abs(position.x);
  transformed -= normalize(normal) * 0.012 * smoothstep(0.1, 0.13, avatarArmAt) * (1.0 - smoothstep(0.2, 0.235, avatarArmAt)) * step(1.1, position.y);`

/** Between these heights of the standing body the skin is covered by dark shorts, so that kneeling shows no bare hip. */
export function shortsOf(vrm: VRM) {
  vrm.scene.updateMatrixWorld(true)
  const height = (name: VRMHumanBoneName) => vrm.humanoid.getRawBoneNode(name)!.getWorldPosition(new THREE.Vector3()).y
  const [hip, knee] = [height('leftUpperLeg'), height('leftLowerLeg')]
  return new THREE.Vector2(hip + (knee - hip) * 0.55, height('hips') + 0.1)
}

/** Dark cloth and hair keep their folds and strands: the darker a colour, the more it is raised. */
const LIFT_GLSL = (lift: number) =>
  `vec3 avatarLift(vec3 c) { return c * (1.0 + ${lift.toFixed(2)} * exp(-14.0 * dot(c, vec3(0.21, 0.72, 0.07)))); }\nvoid main() {`

/** The characters take their light and the shine on their edges from the room, not from a painted one. */
export function dress(source: THREE.Material, shorts: THREE.Vector2, outlineDepth = 0) {
  const material = source as MToonMaterial
  if (!material.isMToonMaterial || material.userData.dressed) return
  const kind = kindOf(material.name)
  const { rim, power, lift, fill, gain, most } = LOOKS[kind]
  material.userData.dressed = true
  material.matcapTexture = null
  material.parametricRimColorFactor.set(rim)
  material.parametricRimFresnelPowerFactor = power
  material.parametricRimLiftFactor = 0
  material.rimLightingMixFactor = 1
  if (kind === 'cloth') {
    material.shadeColorFactor.copy(CLOTH_SHADE)
    material.shadingShiftFactor = -0.25
  }
  if (kind === 'skin') material.shadeColorFactor.copy(SKIN_SHADE)
  if (kind === 'hair' && brightness(material.color) < DARK) {
    material.color.copy(NIGHT_HAIR.lit)
    material.shadeColorFactor.copy(NIGHT_HAIR.shade)
  }
  const body = /Body/.test(material.name)
  const tops = /Tops/.test(material.name)
  if (body && kind === 'skin' && material.isOutline && outlineDepth) {
    material.polygonOffset = true
    material.polygonOffsetFactor = outlineDepth
    material.polygonOffsetUnits = outlineDepth
  }
  const base = material.onBeforeCompile.bind(material)
  material.onBeforeCompile = (shader, renderer) => {
    base(shader, renderer)
    if (tops) shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', SLEEVE_GLSL)
    if (body) {
      shader.uniforms.uShorts = { value: shorts }
      shader.vertexShader = shader.vertexShader
        .replace('void main() {', 'varying float avatarRest;\nvoid main() {')
        .replace('#include <begin_vertex>', UPPER_ARM_GLSL)
      shader.fragmentShader = shader.fragmentShader
        .replace('void main() {', 'uniform vec2 uShorts;\nvarying float avatarRest;\nvoid main() {')
        .replace('material.diffuseColor = diffuseColor.rgb;', `${SHORTS_GLSL}\n  material.diffuseColor = diffuseColor.rgb;`)
        .replace(
          'material.shadingShift = shadingShiftFactor;',
          'if (avatarRest > uShorts.x && avatarRest < uShorts.y) material.shadeColor = diffuseColor.rgb * 0.5;\n  material.shadingShift = shadingShiftFactor;',
        )
    }
    shader.fragmentShader = shader.fragmentShader
      .replace('void main() {', LIFT_GLSL(lift))
      .replace(
        'material.shadingShift = shadingShiftFactor;',
        'material.diffuseColor = avatarLift(material.diffuseColor);\n  material.shadeColor = avatarLift(material.shadeColor);\n  material.shadingShift = shadingShiftFactor;',
      )
      .replace(
        'reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;',
        `min((reflectedLight.directDiffuse + reflectedLight.indirectDiffuse * ${fill.toFixed(2)}) * ${gain.toFixed(2)}, material.diffuseColor * ${most.toFixed(2)});`,
      )
  }
  const key = material.customProgramCacheKey.bind(material)
  material.customProgramCacheKey = () => `${key()}|dressed ${kind}${body ? ' body' : tops ? ' tops' : ''}`
}
