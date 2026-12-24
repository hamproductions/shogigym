import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { UNIT } from '../kit'
import { EYE, MOON, SKY, onSky, turned } from './looks'

const TOP = 32
const SPAN = 100
const DEG = Math.PI / 180
const STOPS: [number, number, number, number][] = [
  [-90, 5, 7, 13],
  [-25, 10, 15, 30],
  [-14.5, 26, 34, 66],
  [-12.9, 96, 100, 150],
  [-11.6, 86, 98, 158],
  [-9.5, 58, 78, 146],
  [-5, 35, 51, 106],
  [5, 23, 35, 82],
  [25, 13, 21, 56],
  [90, 6, 11, 32],
]
const WARM: [number, number, number, number][] = [
  [-14.5, 0, 0, 0],
  [-12.9, 96, 34, 4],
  [-11.8, 60, 18, -4],
  [-10, 20, 4, -4],
  [-6, 0, 0, 0],
]
const CLOUDS: [number, number, number, number, number][] = [
  [-28, -11.2, 16, 0.22, 0.5],
  [4, -10.3, 22, 0.3, 0.45],
  [31, -11.5, 14, 0.2, 0.5],
  [-52, -9.6, 20, 0.35, 0.35],
  [58, -9.9, 18, 0.3, 0.4],
  [14, -8.2, 26, 0.4, 0.25],
]

function along(stops: [number, number, number, number][], at: number, out: number[]) {
  let k = 0
  while (k + 2 < stops.length && stops[k + 1][0] < at) k++
  const a = stops[k]
  const b = stops[k + 1]
  const t = Math.min(1, Math.max(0, (at - a[0]) / (b[0] - a[0])))
  const s = t * t * (3 - 2 * t)
  for (let c = 0; c < 3; c++) out[c] = a[c + 1] + (b[c + 1] - a[c + 1]) * s
}

function painter(size: number) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')!
  const image = ctx.createImageData(size, size)
  const moon = new THREE.Vector3(...onSky(MOON.turn, MOON.angle, 0)).sub(new THREE.Vector3(...EYE)).normalize()
  const ray = new THREE.Vector3()
  const cool = [0, 0, 0]
  const warm = [0, 0, 0]
  let seed = 91
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const line = (y: number) => {
    const theta = (TOP + ((y + 0.5) / size) * SPAN) * DEG
    for (let x = 0; x < size; x++) {
      const phi = ((x + 0.5) / size) * 2 * Math.PI
      ray.set(Math.sin(phi) * Math.sin(theta), Math.cos(theta), Math.cos(phi) * Math.sin(theta)).multiplyScalar(SKY.r)
      ray.set(ray.x + SKY.at[0] - EYE[0], ray.y + SKY.at[1] - EYE[1], ray.z + SKY.at[2] - EYE[2])
      const angle = Math.atan2(ray.y, Math.hypot(ray.x, ray.z)) / DEG
      const turn = Math.atan2(ray.x, -ray.z) / DEG
      along(STOPS, angle, cool)
      along(WARM, angle, warm)
      const west = Math.exp(-((turn / 60) ** 2))
      let veil = 0
      for (const [at, high, wide, tall, strength] of CLOUDS) veil += strength * Math.exp(-(((turn - at) / wide) ** 2) - ((angle - high) / tall) ** 2)
      const halo = 26 * Math.exp(-((Math.acos(Math.min(1, ray.normalize().dot(moon))) / DEG / 1.6) ** 2))
      const i = (y * size + x) * 4
      for (let c = 0; c < 3; c++) {
        const base = cool[c] + warm[c] * west
        image.data[i + c] = base + (([30, 36, 70][c] - base) * Math.min(0.6, veil) + halo * [1, 0.95, 0.8][c] + (random() - 0.5) * 1.8)
      }
      image.data[i + 3] = 255
    }
  }
  const band = (from: number, to: number) => {
    for (let y = from; y < to; y++) line(y)
    ctx.putImageData(image, 0, 0, 0, from, size, to - from)
  }
  return { canvas, band }
}

export function backdrop(done: (mesh: THREE.Mesh) => void, size = 512, bands = 4) {
  const high = size / bands
  let paint: ReturnType<typeof painter>
  return [
    () => {
      paint = painter(size)
    },
    ...Array.from({ length: bands }, (_, k) => () => paint.band(k * high, (k + 1) * high)),
    () => done(dome(paint.canvas)),
  ]
}

function dome(canvas: HTMLCanvasElement) {
  const radius = SKY.r * UNIT
  const band = new THREE.SphereGeometry(radius, 64, 24, 0, 2 * Math.PI, TOP * DEG, SPAN * DEG)
  const caps = [
    new THREE.SphereGeometry(radius, 64, 4, 0, 2 * Math.PI, 0, TOP * DEG),
    new THREE.SphereGeometry(radius, 64, 4, 0, 2 * Math.PI, (TOP + SPAN) * DEG, (180 - TOP - SPAN) * DEG),
  ]
  caps.forEach((cap, k) => {
    const uv = cap.getAttribute('uv') as THREE.BufferAttribute
    for (let i = 0; i < uv.count; i++) uv.setY(i, k ? 0.001 : 0.999)
  })
  const map = new THREE.CanvasTexture(canvas)
  map.colorSpace = THREE.SRGBColorSpace
  map.wrapS = THREE.RepeatWrapping
  map.generateMipmaps = false
  map.minFilter = THREE.LinearFilter
  const geometry = mergeGeometries([band, ...caps])
  const material = new THREE.MeshBasicMaterial({ map, side: THREE.BackSide, depthWrite: false })
  const mesh = new THREE.Mesh(geometry, material)
  mesh.position.set(...turned(SKY.at)).multiplyScalar(UNIT)
  mesh.renderOrder = 1
  mesh.frustumCulled = false
  return mesh
}

export function beyond() {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(100, 12, 6),
    new THREE.MeshBasicMaterial({ color: 0x131f48, side: THREE.BackSide, depthTest: false, depthWrite: false }),
  )
  mesh.renderOrder = -1001
  mesh.frustumCulled = false
  return mesh
}
