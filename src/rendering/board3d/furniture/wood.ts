import * as THREE from 'three'
import { rng } from '@/rendering/roomFloor'
import { uploadOnce } from '../uploads'

const SIZE = 1024

function surface(draw: (ctx: CanvasRenderingContext2D, random: () => number) => void, seed: number) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = SIZE
  draw(canvas.getContext('2d')!, rng(seed))
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.anisotropy = 8
  return uploadOnce(texture)
}

const TURN = Math.PI * 2

function straight(ctx: CanvasRenderingContext2D, random: () => number, height: number, lines: number, strength: number, broad = 0.12) {
  for (let i = 0; i < lines; i++) {
    const y = random() * height
    const sway = 0.6 + random() * 2.2
    const waves = 1 + Math.floor(random() * 2)
    const phase = random() * TURN
    const dark = random() < 0.68
    ctx.strokeStyle = dark ? `rgba(78,40,14,${strength * (0.25 + random() * 0.75)})` : `rgba(255,246,226,${strength * (0.3 + random() * 0.6)})`
    ctx.lineWidth = random() < broad ? 3 + random() * 7 : 0.7 + random() * 1.5
    if (ctx.lineWidth > 3) ctx.globalAlpha = 0.35
    for (const lap of [-height, 0, height]) {
      if (Math.abs(y + lap - height / 2) > height / 2 + 12) continue
      ctx.beginPath()
      for (let x = 0; x <= SIZE; x += 64) ctx.lineTo(x, y + lap + sway * Math.sin((TURN * waves * x) / SIZE + phase))
      ctx.stroke()
    }
    ctx.globalAlpha = 1
  }
}

export const mulberryTexture = () =>
  surface((ctx, random) => {
    ctx.fillStyle = 'rgb(240,234,226)'
    ctx.fillRect(0, 0, SIZE, SIZE)
    straight(ctx, random, SIZE, 420, 0.15)
    ctx.fillStyle = 'rgba(60,30,12,0.12)'
    for (let i = 0; i < 1500; i++) ctx.fillRect(random() * SIZE, random() * SIZE, 6 + random() * 22, 1)
  }, 41)

export const SIDE = { width: 998, height: 474 }
export const END = { width: 918, height: 474, top: 512 }

function rings(ctx: CanvasRenderingContext2D, random: () => number) {
  const { width, height, top } = END
  ctx.save()
  ctx.beginPath()
  ctx.rect(0, top - 8, width + 10, height + 16)
  ctx.clip()
  ctx.fillStyle = 'rgb(236,226,210)'
  ctx.fillRect(0, top - 8, width + 10, height + 16)
  const [cx, cy] = [-0.42 * width, top + 0.86 * height]
  const reach = Math.hypot(width - cx, cy - top + 10)
  let r = 0.36 * width
  while (r < reach) {
    const year = 3.2 + random() * 4
    r += year
    const wide = random() < 0.16
    ctx.strokeStyle = `rgba(104,58,20,${wide ? 0.17 : 0.07 + random() * 0.1})`
    ctx.lineWidth = wide ? 1.9 : 0.8 + random() * 0.7
    const phase = random() * TURN
    const wave = 1 + random() * 1.4
    const trace = (radius: number) => {
      ctx.beginPath()
      for (let k = 0; k <= 26; k++) {
        const angle = -0.98 + (1.4 * k) / 26
        const at = radius + wave * Math.sin(angle * 7 + phase * 0.12)
        ctx.lineTo(cx + at * Math.cos(angle), cy + at * Math.sin(angle))
      }
      ctx.stroke()
    }
    trace(r)
    ctx.strokeStyle = 'rgba(120,70,26,0.07)'
    ctx.lineWidth = year * 0.55
    trace(r - year * 0.3)
  }
  const heart = ctx.createRadialGradient(cx, cy, 0.36 * width, cx, cy, reach)
  heart.addColorStop(0, 'rgba(150,84,30,0.2)')
  heart.addColorStop(0.55, 'rgba(150,84,30,0.05)')
  heart.addColorStop(1, 'rgba(255,238,200,0.12)')
  ctx.fillStyle = heart
  ctx.fillRect(0, top - 8, width + 10, height + 16)
  ctx.strokeStyle = 'rgba(255,240,212,0.09)'
  ctx.lineWidth = 1
  for (let k = 0; k < 150; k++) {
    const angle = -0.98 + 1.4 * random()
    const near = (0.36 + random() * 0.9) * width
    ctx.beginPath()
    ctx.moveTo(cx + near * Math.cos(angle), cy + near * Math.sin(angle))
    ctx.lineTo(cx + (near + 90) * Math.cos(angle), cy + (near + 90) * Math.sin(angle))
    ctx.stroke()
  }
  ctx.restore()
}

export const kayaTexture = () =>
  surface((ctx, random) => {
    ctx.fillStyle = 'rgb(242,236,226)'
    ctx.fillRect(0, 0, SIZE, SIZE)
    ctx.save()
    ctx.beginPath()
    ctx.rect(0, 0, SIZE, SIDE.height + 12)
    ctx.clip()
    straight(ctx, random, SIDE.height + 12, 340, 0.085, 0.02)
    ctx.restore()
    rings(ctx, random)
  }, 73)

const QUIET = /* glsl */ `
#include <lights_fragment_maps>
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  radiance /= 1.0 + max( radiance.r, max( radiance.g, radiance.b ) ) * 5.0;
  #ifdef USE_CLEARCOAT
    clearcoatRadiance /= 1.0 + max( clearcoatRadiance.r, max( clearcoatRadiance.g, clearcoatRadiance.b ) ) * 5.0;
  #endif
#endif
`

export function quiet<T extends THREE.MeshStandardMaterial>(material: T) {
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <lights_fragment_maps>', QUIET)
  }
  material.customProgramCacheKey = () => 'quiet-wood'
  return material
}

export const WOOD = 'furniture-wood'

export const woodSurface = (map: THREE.Texture, envMap: THREE.Texture | null, more: THREE.MeshPhysicalMaterialParameters = {}) =>
  quiet(
    new THREE.MeshPhysicalMaterial({
      name: WOOD,
      map,
      vertexColors: true,
      roughness: 0.5,
      clearcoat: 0.22,
      clearcoatRoughness: 0.38,
      envMap,
      envMapIntensity: 0.35,
      ...more,
    }),
  )
