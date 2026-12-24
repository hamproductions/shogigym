import * as THREE from 'three'
import { PIECE_FONTS } from '@/appearance/settings'
import { UNIT } from '../kit'

const TEXT = '一歩千金'

function draw(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = '#f3ead4'
  ctx.fillRect(0, 0, w, h)
  let seed = 21
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < 5000; i++) {
    ctx.fillStyle = `rgba(150,120,70,${random() * 0.08})`
    ctx.fillRect(random() * w, random() * h, 2, 2)
  }
  ctx.fillStyle = '#17110f'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const size = Math.min(w * 0.78, (h * 0.86) / TEXT.length)
  ctx.font = `${size}px "Yuji Syuku", "Shippori Mincho B1", serif`
  ;[...TEXT].forEach((ch, i) => ctx.fillText(ch, w / 2, h * 0.05 + size * (i + 0.52)))
  const seal = size * 0.26
  const x = w * 0.5 + size * 0.24
  const y = h * 0.965 - seal
  ctx.fillStyle = '#b3302a'
  ctx.fillRect(x, y, seal, seal)
  ctx.fillStyle = '#f3ead4'
  ctx.font = `${seal * 0.42}px "Shippori Mincho B1", serif`
  ;['棋', '道', '人', '印'].forEach((ch, i) => ctx.fillText(ch, x + seal * (i % 2 ? 0.7 : 0.3), y + seal * (i < 2 ? 0.3 : 0.72)))
}

export function scrollText(place: { x: number; y: number; z: number; w: number; h: number }) {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = Math.round((512 * place.h) / place.w)
  const ctx = canvas.getContext('2d')!
  draw(ctx, canvas.width, canvas.height)
  const map = new THREE.CanvasTexture(canvas)
  map.colorSpace = THREE.SRGBColorSpace
  map.anisotropy = 16
  PIECE_FONTS.kaisho
    .load()
    .then(() => document.fonts.load('120px "Yuji Syuku"', TEXT))
    .then(() => {
      if (!canvas.width) return
      draw(ctx, canvas.width, canvas.height)
      map.needsUpdate = true
    })
    .catch(() => {})
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(place.w * UNIT, place.h * UNIT), new THREE.MeshBasicMaterial({ map, color: 0x8f8778 }))
  mesh.position.set(place.x * UNIT, place.y * UNIT, place.z * UNIT)
  return mesh
}
