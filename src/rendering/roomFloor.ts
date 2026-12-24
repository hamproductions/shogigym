import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { CASUAL_ROOM, TABLE, TABLE_H, TATAMI_L, TATAMI_W, TRADITIONAL_ROOM, mm } from '@/utils/roomMetrics'

const UNIT = mm(1000)

export type RoomDims = { thick: number; leg: number; halfW: number; halfD: number; floor: THREE.Mesh }

const cache = new Map<string, unknown>()

export function once<T>(key: string, make: () => T): T {
  if (!cache.has(key)) cache.set(key, make())
  return cache.get(key) as T
}

export function rng(seed: number) {
  let s = seed
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

export type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => void

export function paint(key: string, w: number, h: number, draw: Draw, repeat = false) {
  return once(`tex:${key}`, () => {
    const canvas = document.createElement('canvas')
    canvas.width = w
    canvas.height = h
    draw(canvas.getContext('2d')!, w, h)
    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = 8
    if (repeat) texture.wrapS = texture.wrapT = THREE.RepeatWrapping
    return texture
  })
}

export function grainTexture(width: number, height: number, base: [number, number, number], lines: number, seed: number) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = `rgb(${base.join(',')})`
  ctx.fillRect(0, 0, width, height)
  let s = seed
  const rand = () => (s = (s * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < lines; i++) {
    const y = rand() * height
    const amp = 2 + rand() * 9
    const freq = 0.002 + rand() * 0.006
    const phase = rand() * 10
    const dark = rand() < 0.55
    ctx.strokeStyle = dark ? `rgba(110,62,22,${0.05 + rand() * 0.12})` : `rgba(255,226,170,${0.04 + rand() * 0.08})`
    ctx.lineWidth = 0.6 + rand() * 2.4
    ctx.beginPath()
    for (let x = 0; x <= width; x += 8) ctx.lineTo(x, y + Math.sin(x * freq + phase) * amp + Math.sin(x * freq * 3.1) * amp * 0.3)
    ctx.stroke()
  }
  return canvas
}

export const grain = (key: string, w: number, h: number, base: [number, number, number], lines: number, seed: number) =>
  paint(key, w, h, (ctx) => ctx.drawImage(grainTexture(w, h, base, lines, seed), 0, 0), true)

export function tableTexture(width: number, depth: number) {
  return paint('table', 1024, 1024, (ctx, w, h) => {
    ctx.fillStyle = 'rgb(170,98,43)'
    ctx.fillRect(0, 0, w, h)
    const r = rng(31)
    const seams = [0.34, 0.66]
    ctx.fillStyle = 'rgba(40,20,4,0.05)'
    ctx.fillRect(0, h * seams[0], w, h * (seams[1] - seams[0]))
    for (let i = 0; i < 260; i++) {
      const y = r() * h
      const sway = 1 + r() * 3
      const phase = r() * 6
      ctx.strokeStyle = r() < 0.6 ? `rgba(70,34,10,${0.07 + r() * 0.13})` : `rgba(235,150,80,${0.05 + r() * 0.09})`
      ctx.lineWidth = 0.6 + r() * 1.6
      ctx.beginPath()
      for (let x = 0; x <= w; x += 64) ctx.lineTo(x, y + Math.sin(x * 0.0022 + phase) * sway)
      ctx.stroke()
    }
    ctx.fillStyle = 'rgba(40,22,8,0.55)'
    for (const seam of seams) ctx.fillRect(0, h * seam - 1, w, 2)
    const end = (w * 0.068) / width
    for (const at of [0, w - end]) {
      ctx.fillStyle = 'rgb(152,91,42)'
      ctx.fillRect(at, 0, end, h)
      for (let i = 0; i < 34; i++) {
        ctx.fillStyle = r() < 0.6 ? `rgba(70,38,14,${0.03 + r() * 0.05})` : `rgba(255,200,130,${0.02 + r() * 0.03})`
        ctx.fillRect(at + r() * end, 0, 0.6 + r() * 1.6, h)
      }
      ctx.fillStyle = 'rgba(40,22,8,0.55)'
      ctx.fillRect(at ? at - 1 : end - 1, 0, 2, h)
    }
    ctx.save()
    ctx.translate(w / 2, h / 2)
    ctx.scale(w / width, (2 * h) / depth)
    const pool = ctx.createRadialGradient(0, 0, 0, 0, 0, 0.6)
    pool.addColorStop(0, 'rgba(20,8,0,0)')
    pool.addColorStop(1, 'rgba(20,8,0,0.39)')
    ctx.fillStyle = pool
    ctx.fillRect(-1, -1, 2, 2)
    ctx.restore()
    ctx.shadowColor = 'rgba(24,10,0,0.4)'
    ctx.shadowBlur = 26
    ctx.fillRect(w * (0.5 - 0.176 / width), h * (0.5 - 0.193 / depth), (w * 0.352) / width, (h * 0.386) / depth)
  })
}

export const tatamiMat = () =>
  paint('tatami-mat', 1024, 2048, (ctx, w, h) => {
    ctx.fillStyle = '#c9c6a2'
    ctx.fillRect(0, 0, w, h)
    const r = rng(11)
    for (let y = 0; y < h; y += 2) {
      const k = r()
      ctx.fillStyle = k < 0.5 ? `rgba(118,114,78,${0.08 + k * 0.28})` : `rgba(248,245,214,${(k - 0.5) * 0.34})`
      ctx.fillRect(0, y, w, 1)
      if (r() < 0.35) {
        ctx.fillStyle = 'rgba(96,92,58,0.12)'
        ctx.fillRect(r() * w, y, 40 + r() * 160, 1)
      }
    }
    const heri = 35
    ctx.fillStyle = '#20222f'
    ctx.fillRect(0, 0, heri, h)
    ctx.fillRect(w - heri, 0, heri, h)
    ctx.fillStyle = 'rgba(160,164,196,0.34)'
    for (let y = 0; y < h; y += 8)
      for (let x = (y / 8) % 2 ? 5 : 1; x < heri - 2; x += 8) {
        ctx.fillRect(x, y + 1, 3, 1)
        ctx.fillRect(x + 1, y, 1, 3)
        ctx.fillRect(w - heri + x, y + 1, 3, 1)
        ctx.fillRect(w - heri + x + 1, y, 1, 3)
      }
    ctx.fillStyle = 'rgba(30,26,14,0.45)'
    ctx.fillRect(0, 0, w, 2)
    ctx.fillRect(0, h - 2, w, 2)
  })

const KEY = new THREE.Vector3(0.85, 0.5, 0.05).normalize()
const SHADES = [
  { at: [0, 0.14, 0], half: [0.176, 0.14, 0.193], depth: 0.056 },
  { at: [-0.243, 0.259, -0.106], half: [0.06, 0.01, 0.06], depth: 0.056 },
  { at: [0.243, 0.259, 0.106], half: [0.06, 0.01, 0.06], depth: 0.056 },
  { at: [-0.6, 0.08, 0], half: [0.15, 0.08, 0.1], depth: 0.38 },
]

const FOOT = { x: 0.243, z: 0.106, half: 0.037 }

function footShade(x: number, z: number) {
  const reach = (side: number) => Math.hypot(Math.max(Math.abs(x - side * FOOT.x) - FOOT.half, 0), Math.max(Math.abs(z - side * FOOT.z) - FOOT.half, 0))
  return [-1, 1].reduce((open, side) => open * (1 - 0.195 * Math.exp(-reach(side) / 0.073)), 1)
}

function drawnShade(x: number, z: number) {
  let open = 1
  for (const { at, half, depth } of SHADES) {
    const reach = (px: number, py: number, pz: number) =>
      Math.hypot(Math.max(Math.abs(px - at[0]) - half[0], 0), Math.max(Math.abs(py - at[1]) - half[1], 0), Math.max(Math.abs(pz - at[2]) - half[2], 0))
    const lift = at[1] + half[1]
    const edge = Math.exp(-reach(x, 0, z) / 0.018)
    const soft = Math.exp(-reach(x + KEY.x * lift * 0.8, KEY.y * lift * 0.8, z + KEY.z * lift * 0.8) / (0.06 + lift * 0.3))
    open *= (1 - 0.24 * edge - 0.14 * Math.exp(-reach(x, 0, z) / 0.09) - 0.36 * soft) ** depth
  }
  return open
}

function morning(x: number) {
  const near = Math.min(0.58, Math.max(-0.58, x))
  return 0.705 + 0.119 * near + 0.26 * near ** 2 + 0.506 * near ** 3
}

const floorShade = (width: number, depth: number) =>
  paint('tatami-shade', 176, 264, (ctx, w, h) => {
    const image = ctx.createImageData(w, h)
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++) {
        const x = ((i + 0.5) / w - 0.5) * width
        const z = ((j + 0.5) / h - 0.5) * depth
        const light = Math.round(255 * morning(x) * drawnShade(x, z) * footShade(x, z))
        image.data.set([light, light, light * (0.7 + (0.34 * light) / 255), 255], (j * w + i) * 4)
      }
    ctx.putImageData(image, 0, 0)
  })

export const planks = () =>
  once('planks', () => {
    const texture = paint('planks-canvas', 1024, 1024, (ctx, w, h) => {
      const r = rng(5)
      const cols = 8
      const cw = w / cols
      for (let c = 0; c < cols; c++) {
        let y = -r() * h
        while (y < h) {
          const len = h * (0.45 + r() * 0.5)
          const k = 0.86 + r() * 0.24
          const img = grainTexture(Math.ceil(cw), 256, [Math.round(178 * k), Math.round(132 * k), Math.round(86 * k)], 30, Math.floor(r() * 1e6) + 1)
          ctx.save()
          ctx.translate(c * cw + cw, y)
          ctx.rotate(Math.PI / 2)
          ctx.drawImage(img, 0, 0, len, cw)
          ctx.restore()
          ctx.fillStyle = 'rgba(50,30,14,0.55)'
          ctx.fillRect(c * cw, y, cw, 2)
          y += len
        }
        ctx.fillStyle = 'rgba(50,30,14,0.5)'
        ctx.fillRect(c * cw, 0, 2, h)
      }
    })
    texture.repeat.set(1, 1)
    return texture
  })

const WARM = new THREE.Color(1, 0.86, 0.68)

export const standard = (key: string, params: THREE.MeshStandardMaterialParameters, glow = 0) =>
  once(`mat:${key}`, () => {
    const material = new THREE.MeshStandardMaterial(params)
    material.name = key
    if (glow) {
      material.emissive.copy(material.color).multiplyScalar(glow).multiply(WARM)
      material.emissiveMap = material.map
    }
    return material
  })

export function tileUV(g: THREE.BufferGeometry, su: number, sv: number, ou = 0, ov = 0) {
  const uv = g.getAttribute('uv') as THREE.BufferAttribute
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * su + ou, uv.getY(i) * sv + ov)
  return g
}

export function warmLight(root: THREE.Group, x: number, y: number, z: number, floorY: number, intensity: number, angle: number) {
  const light = new THREE.SpotLight(0xffc48a, intensity, 0, angle, 1, 1.5)
  light.position.set(x, y, z)
  light.target.position.set(x, floorY, z)
  root.add(light, light.target)
}

function tatamiGeometry(A: number, B: number) {
  const layout = [
    [0, 0, 2, 1],
    [2, 0, 2, 1],
    [0, 1, 1, 2],
    [1, 1, 2, 1],
    [3, 1, 1, 2],
    [1, 2, 1, 2],
    [2, 2, 1, 2],
    [0, 3, 1, 2],
    [3, 3, 1, 2],
    [1, 4, 2, 1],
    [0, 5, 2, 1],
    [2, 5, 2, 1],
  ]
  return mergeGeometries(
    layout.map(([x, y, w, h]) => {
      const g = new THREE.PlaneGeometry(TATAMI_W, TATAMI_L).rotateX(-Math.PI / 2)
      if (w === 2) g.rotateY(Math.PI / 2)
      return g.translate(-A + (x + w / 2) * TATAMI_W, 0, -B + (y + h / 2) * TATAMI_W)
    }),
  )
}

export function furnishFloor(root: THREE.Group, dims: RoomDims, casual: boolean) {
  const floor = dims.floor
  root.add(floor)
  floor.rotation.set(0, 0, 0)
  if (casual) {
    const top = -dims.thick
    const floorY = top - TABLE_H
    const { halfX: A, halfZ: B } = CASUAL_ROOM
    floor.position.set(0, floorY, 0)
    floor.geometry = tileUV(new THREE.PlaneGeometry(2 * A, 2 * B).rotateX(-Math.PI / 2), (2 * A) / 34, (2 * B) / 34)
    floor.material = standard('planks', { map: planks(), roughness: 0.55 }, 0.24)
    const tableT = mm(30)
    const table = new THREE.Mesh(
      new THREE.BoxGeometry(2 * TABLE.halfW, tableT, 2 * TABLE.halfD).translate(0, top - tableT / 2, 0),
      once('mat:table', () => new THREE.MeshBasicMaterial({ map: tableTexture((2 * TABLE.halfW) / UNIT, (2 * TABLE.halfD) / UNIT), toneMapped: false })),
    )
    table.castShadow = true
    table.name = 'casual-table'
    root.add(table)
    const glow = new THREE.PointLight(0xffb978, 220, 90, 2)
    glow.position.set(-A + 7, floorY + mm(1450), -mm(1800) / 2 - 7)
    root.add(glow)
    warmLight(root, 0, top + mm(560) + 2, 0, floorY, 70, 1.15)
    return
  }
  const floorY = -dims.thick - dims.leg
  const { halfX: A, halfZ: B } = TRADITIONAL_ROOM
  floor.position.set(0, floorY, 0)
  floor.geometry = tatamiGeometry(A, B)
  floor.material = once('mat:tatami-plain', () => new THREE.MeshBasicMaterial({ map: tatamiMat(), toneMapped: false }))
  floor.receiveShadow = false
  const shade = new THREE.Mesh(
    new THREE.PlaneGeometry(2 * A, 2 * B).rotateX(-Math.PI / 2),
    once(
      'mat:tatami-shade',
      () =>
        new THREE.MeshBasicMaterial({
          map: floorShade((2 * A) / UNIT, (2 * B) / UNIT),
          blending: THREE.MultiplyBlending,
          premultipliedAlpha: true,
          transparent: true,
          depthWrite: false,
          toneMapped: false,
        }),
    ),
  )
  shade.position.y = 0.02
  floor.add(shade)
  warmLight(root, 0, floorY + mm(1480) - 1, 0, floorY, 150, 1.25)
  for (const [x, z] of [
    [A - 10, -B + 10],
    [-A + 10, B - 10],
  ]) {
    const light = new THREE.PointLight(0xffb36a, 260, 90, 2)
    light.position.set(x, floorY + mm(760) * 0.55, z)
    root.add(light)
  }
}
