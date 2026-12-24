import * as THREE from 'three'
import { UNIT, type P3 } from '../kit'
import { turned } from './looks'

function draw(ctx: CanvasRenderingContext2D, w: number, h: number) {
  let seed = 37
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  ctx.fillStyle = '#e6dcc2'
  ctx.fillRect(0, 0, w, h)
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.5)
  sky.addColorStop(0, '#1f3f72')
  sky.addColorStop(0.45, 'rgba(70,110,150,0.55)')
  sky.addColorStop(1, 'rgba(230,220,194,0)')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, w, h * 0.5)
  ctx.fillStyle = '#f4ecd6'
  ctx.beginPath()
  ctx.arc(w * 0.72, h * 0.2, w * 0.1, 0, Math.PI * 2)
  ctx.fill()
  const peak = [w * 0.42, h * 0.3]
  const mountain = () => {
    ctx.beginPath()
    ctx.moveTo(-w * 0.1, h * 0.72)
    ctx.quadraticCurveTo(w * 0.24, h * 0.58, peak[0] - w * 0.05, peak[1])
    ctx.lineTo(peak[0] + w * 0.05, peak[1])
    ctx.quadraticCurveTo(w * 0.66, h * 0.58, w * 1.1, h * 0.7)
    ctx.lineTo(w * 1.1, h)
    ctx.lineTo(-w * 0.1, h)
    ctx.closePath()
  }
  mountain()
  ctx.fillStyle = '#34507c'
  ctx.fill()
  ctx.save()
  mountain()
  ctx.clip()
  ctx.fillStyle = '#f2ead6'
  ctx.beginPath()
  ctx.moveTo(peak[0] - w * 0.2, peak[1] - 4)
  ctx.lineTo(peak[0] + w * 0.2, peak[1] - 4)
  ctx.lineTo(peak[0] + w * 0.13, peak[1] + h * 0.1)
  for (let k = 5; k >= -5; k--) ctx.lineTo(peak[0] + (k / 5) * w * 0.12, peak[1] + h * (0.075 + (k % 2 ? 0.035 : 0)))
  ctx.closePath()
  ctx.fill()
  ctx.restore()
  ctx.fillStyle = '#1d2f52'
  ctx.beginPath()
  ctx.moveTo(0, h * 0.74)
  for (let x = 0; x <= w; x += w / 16) ctx.lineTo(x, h * (0.72 + 0.03 * Math.sin(x * 0.05) + 0.02 * random()))
  ctx.lineTo(w, h)
  ctx.lineTo(0, h)
  ctx.fill()
  ctx.strokeStyle = 'rgba(236,228,206,0.85)'
  ctx.lineWidth = 2
  const scale = w / 9
  for (let row = 0; row < 5; row++)
    for (let col = -1; col < 10; col++) {
      const cx = col * scale + (row % 2 ? scale / 2 : 0)
      const cy = h * 0.82 + row * scale * 0.42
      ctx.fillStyle = '#28487a'
      for (const r of [1, 0.72, 0.44]) {
        ctx.beginPath()
        ctx.arc(cx, cy + scale * 0.5, scale * 0.5 * r, Math.PI, 0)
        ctx.fill()
        ctx.stroke()
      }
    }
  ctx.fillStyle = '#b3352b'
  ctx.fillRect(w * 0.08, h * 0.06, w * 0.085, h * 0.2)
  ctx.fillStyle = '#f2ead6'
  ctx.font = `${w * 0.06}px "Shippori Mincho B1", "Hiragino Mincho ProN", serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ;['月', '下', '一', '局'].forEach((ch, i) => ctx.fillText(ch, w * 0.1225, h * (0.085 + i * 0.05)))
  for (let i = 0; i < 2600; i++) {
    ctx.fillStyle = `rgba(${random() < 0.5 ? '90,70,40' : '255,250,235'},${random() * 0.07})`
    ctx.fillRect(random() * w, random() * h, 2, 2)
  }
}

export function picture(at: P3, wide: number, tall: number) {
  const canvas = document.createElement('canvas')
  canvas.width = 384
  canvas.height = Math.round((384 * tall) / wide)
  draw(canvas.getContext('2d')!, canvas.width, canvas.height)
  const map = new THREE.CanvasTexture(canvas)
  map.colorSpace = THREE.SRGBColorSpace
  map.anisotropy = 8
  const geometry = new THREE.PlaneGeometry(wide * UNIT, tall * UNIT)
  const material = new THREE.MeshBasicMaterial({ map, color: 0x6a5e4e })
  const mesh = new THREE.Mesh(geometry, material)
  mesh.position.set(...turned(at)).multiplyScalar(UNIT)
  return mesh
}
