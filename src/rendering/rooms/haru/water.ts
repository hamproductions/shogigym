import * as THREE from 'three'
import { UNIT } from '../kit'
import { DECK, WATER } from './looks'
import { POND, shore } from './land'
import { air, airGlsl, farDepth } from './outside'

const METRE = UNIT.toFixed(5)

const vertexShader = /* glsl */ `
varying vec3 vAt;
varying vec3 vEye;
varying vec4 vClip;
${farDepth}
void main() {
  vAt = position / ${METRE};
  vEye = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz / ${METRE};
  vClip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = farAway(vClip);
}
`

const fragmentShader = /* glsl */ `
uniform sampler2D uSeen;
uniform sampler2D uSoft;
uniform float uLife;
uniform float uArrived;
varying vec3 vAt;
varying vec3 vEye;
varying vec4 vClip;
${airGlsl}
vec2 swell(vec2 p) {
  vec2 a = texture(uSoft, p * 0.21 + uLife * vec2(0.006, 0.004), 0.5).rg - 0.5;
  vec2 b = texture(uSoft, p.yx * 0.62 - uLife * vec2(0.009, 0.005), 0.5).rg - 0.5;
  return a * 0.9 + b * 0.5;
}
vec2 rings(vec2 p) {
  vec2 push = vec2(0.0);
  for (int i = 0; i < 6; i++) {
    float k = float(i);
    float clock = uLife / 7.0 + k * 0.37;
    float turn = floor(clock) * 1.7 + k * 2.3;
    float age = fract(clock);
    vec2 d = p - vec2(sin(turn) * 5.0, -5.6 + cos(turn * 1.3) * 3.0);
    float r = length(d);
    float front = age * 1.7;
    float wave = sin((r - front) * 42.0) * exp(-(r - front) * (r - front) / 0.0169) * (1.0 - age) * smoothstep(0.0, 0.06, age);
    push += d / max(r, 0.01) * wave;
  }
  return push;
}
void main() {
  vec3 toEye = vEye - vAt;
  float range = length(toEye);
  vec3 v = toEye / range;
  vec2 slope = swell(vAt.xz) * 0.5 + rings(vAt.xz) * 0.5;
  vec2 uv = vClip.xy / vClip.w * 0.5 + 0.5;
  vec2 bend = vec2(slope.x * 0.022, slope.y * 0.05) * smoothstep(0.0, 0.25, v.y + 0.1);
  uv += bend;
  vec2 smear = vec2(1.1, 2.2) / vec2(textureSize(uSeen, 0));
  vec3 seen = texture(uSeen, uv).rgb * 0.28;
  seen += (texture(uSeen, uv + vec2(0.0, smear.y)).rgb + texture(uSeen, uv - vec2(0.0, smear.y)).rgb) * 0.2;
  seen += (texture(uSeen, uv + vec2(smear.x, smear.y * 0.3)).rgb + texture(uSeen, uv - vec2(smear.x, smear.y * 0.3)).rgb) * 0.16;
  seen = mix(uAir.rgb * 0.5, seen, min(uArrived, 1.0));
  float graze = 1.0 - clamp(v.y + slope.y * 0.12, 0.0, 1.0);
  float mirror = mix(0.13, 0.97, graze * graze);
  vec2 out2 = abs(vAt.xz) - ${DECK.toFixed(3)};
  float under = smoothstep(-0.7, 0.35, length(max(out2, 0.0)) + min(max(out2.x, out2.y), 0.0));
  vec3 body = vec3(0.03, 0.075, 0.05) * mix(0.4, 1.0, under);
  mirror *= mix(0.25, 1.0, under);
  float clear = 0.74;
  float a = 1.0 - (1.0 - mirror) * clear;
  vec3 color = (seen * vec3(0.9, 0.95, 0.92) * mirror + body * (1.0 - mirror) * (1.0 - clear)) / a;
  float glint = pow(max(dot(normalize(vec3(slope.x * 0.6, 1.0, slope.y * 0.6)), normalize(uSunTo + v)), 0.0), 500.0);
  color += uSunLight * glint * 0.6;
  gl_FragColor = vec4(throughAir(color, range * 0.8), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`

function surface() {
  const turns = 72
  const rings = [0, 0.18, 0.36, 0.54, 0.72, 0.88, 1.02]
  const at: number[] = []
  const index: number[] = []
  for (const ring of rings)
    for (let k = 0; k <= turns; k++) {
      const a = (k / turns) * 2 * Math.PI
      const r = (shore(a) + 0.12) * ring
      at.push((POND[0] + Math.cos(a) * r) * UNIT, WATER * UNIT, (POND[1] + Math.sin(a) * r) * UNIT)
    }
  for (let r = 0; r + 1 < rings.length; r++)
    for (let k = 0; k < turns; k++) {
      const a = r * (turns + 1) + k
      index.push(a, a + 1, a + turns + 1, a + 1, a + turns + 2, a + turns + 1)
    }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(at, 3))
  geometry.setIndex(index)
  return geometry
}

export function pond(root: THREE.Group, holder: THREE.Group, soft: THREE.IUniform, life: { value: number }) {
  const seen = new THREE.WebGLRenderTarget(16, 16, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter })
  const scene = new THREE.Scene()
  scene.matrixWorldAutoUpdate = false
  const world = new THREE.Group()
  scene.add(world)
  const flip = new THREE.Matrix4().makeScale(1, -1, 1).setPosition(0, 2 * WATER * UNIT, 0)
  const geometry = surface()
  const arrived = { value: 0 }
  const waiting: THREE.Object3D[] = []
  let gone = false
  const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: { ...air, uSeen: { value: seen.texture }, uSoft: soft, uLife: life, uArrived: arrived },
    transparent: true,
    side: THREE.DoubleSide,
  })
  const mesh = new THREE.Mesh(geometry, material)
  mesh.renderOrder = 1
  mesh.frustumCulled = false
  const last: number[] = []
  const size = new THREE.Vector2()
  const eye = new THREE.Vector3()
  let sky: THREE.Object3D | null = null
  const prepare = (renderer: THREE.WebGLRenderer, camera: THREE.Camera) => {
    const before = renderer.getRenderTarget()
    renderer.setRenderTarget(seen)
    for (const object of waiting.splice(0))
      void renderer.compileAsync(object, camera, scene).then(() => {
        if (gone) return
        world.add(object)
        arrived.value++
      })
    renderer.setRenderTarget(before)
  }
  const look = (renderer: THREE.WebGLRenderer, camera: THREE.PerspectiveCamera) => {
    if (waiting.length) prepare(renderer, camera)
    if (!world.children.length) return
    renderer.getDrawingBufferSize(size)
    const shrink = Math.min(0.5, 960 / Math.max(size.x, size.y))
    const now = [...camera.matrixWorld.elements, ...camera.projectionMatrix.elements, ...holder.matrixWorld.elements, world.children.length, size.x, size.y]
    if (now.every((value, i) => Math.abs(value - (last[i] ?? Infinity)) < 1e-6)) return
    last.splice(0, last.length, ...now)
    seen.setSize(Math.max(16, Math.round(size.x * shrink)), Math.max(16, Math.round(size.y * shrink)))
    world.matrixAutoUpdate = false
    world.matrix.multiplyMatrices(holder.matrixWorld, flip)
    world.updateMatrixWorld(true)
    if (sky) sky.position.copy(world.worldToLocal(eye.setFromMatrixPosition(camera.matrixWorld)))
    world.updateMatrixWorld(true)
    const before = renderer.getRenderTarget()
    const { autoClear } = renderer
    const { autoUpdate } = renderer.shadowMap
    renderer.autoClear = true
    renderer.shadowMap.autoUpdate = false
    renderer.setRenderTarget(seen)
    renderer.render(scene, camera)
    renderer.setRenderTarget(before)
    renderer.autoClear = autoClear
    renderer.shadowMap.autoUpdate = autoUpdate
  }
  const attach = () => {
    const main = root.parent
    if (!main) return
    const before = main.onBeforeRender
    main.onBeforeRender = (...args: Parameters<THREE.Object3D['onBeforeRender']>) => {
      before.apply(main, args)
      const [renderer, , camera] = args as unknown as [THREE.WebGLRenderer, THREE.Scene, THREE.Camera]
      if (root.parent === main && holder.parent && camera instanceof THREE.PerspectiveCamera) look(renderer, camera)
    }
  }
  if (root.parent) attach()
  else root.addEventListener('added', attach)
  return {
    mesh,
    reflect: (object: THREE.Object3D, dome = false) => {
      if (dome) sky = object
      waiting.push(object)
    },
    dispose: () => {
      gone = true
      for (const item of [seen, geometry, material]) item.dispose()
    },
  }
}
