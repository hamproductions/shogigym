import * as THREE from 'three'

export type Cut = [THREE.Object3D, (p: THREE.Vector3) => boolean]

export function cutaway(root: THREE.Group, cuts: Cut[], sky: THREE.Object3D) {
  const local = new THREE.Vector3()
  root.add(sky)
  const attach = () => {
    const scene = root.parent
    if (!scene) return
    const before = scene.onBeforeRender
    scene.onBeforeRender = (...args: Parameters<THREE.Object3D['onBeforeRender']>) => {
      before.apply(scene, args)
      root.worldToLocal(local.setFromMatrixPosition(args[2].matrixWorld))
      sky.position.copy(local)
      for (const [group, test] of cuts) group.visible = test(local)
    }
  }
  if (root.parent) attach()
  else root.addEventListener('added', attach)
}

export function clearOfBoard(lamp: THREE.Vector3, radius: number) {
  return (p: THREE.Vector3) => {
    if (p.distanceTo(lamp) < radius + 2) return false
    if (p.y < lamp.y + radius * 0.5) return true
    const t = p.y / (p.y - lamp.y)
    return Math.hypot(p.x + (lamp.x - p.x) * t, p.z + (lamp.z - p.z) * t) > 12 + radius * t
  }
}

export function skyDome(map: THREE.Texture, turn = 0) {
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(100, 32, 16),
    new THREE.MeshBasicMaterial({ map, side: THREE.BackSide, depthTest: false, depthWrite: false }),
  )
  sky.renderOrder = -1001
  sky.frustumCulled = false
  sky.rotation.y = turn
  return sky
}

const DEG = Math.PI / 180

const viewVertex = /* glsl */ `
varying vec2 vUv;
varying float vRise;
void main() {
  vUv = uv;
  vRise = normalize(position).y;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const viewFragment = /* glsl */ `
uniform sampler2D map;
uniform vec4 haze;
varying vec2 vUv;
varying float vRise;
void main() {
  vec3 color = texture2D(map, vUv).rgb;
  float low = 1.0 - smoothstep(0.03, 0.4, vRise);
  float ground = smoothstep(-0.26, -0.04, vRise);
  gl_FragColor = vec4(mix(color, haze.rgb, haze.a * low * (0.45 + 0.55 * ground)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`

export function skyView(map: THREE.Texture, spread: number, above: number, below: number, haze = 0xfff3de, strength = 0.17) {
  const geometry = new THREE.SphereGeometry(99, 32, 12, Math.PI - spread * DEG, 2 * spread * DEG, (90 - above) * DEG, (above + below) * DEG)
  const uv = geometry.getAttribute('uv') as THREE.BufferAttribute
  for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i))
  const tint = new THREE.Color(haze)
  const material = new THREE.ShaderMaterial({
    vertexShader: viewVertex,
    fragmentShader: viewFragment,
    uniforms: { map: { value: map }, haze: { value: new THREE.Vector4(tint.r, tint.g, tint.b, strength) } },
    side: THREE.BackSide,
    depthTest: false,
    depthWrite: false,
  })
  const view = new THREE.Mesh(geometry, material)
  view.renderOrder = -1000
  view.frustumCulled = false
  return view
}
