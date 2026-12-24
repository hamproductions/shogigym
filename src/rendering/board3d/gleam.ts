import * as THREE from 'three'
import type { PieceType } from 'tsshogi'
import { piecePolygon } from '@/rendering/koma'
import { komaDepth, pieceScale } from './dimensions'

const LASTS = 0.42

const fragment = `
uniform float uAt;
uniform float uOut;
varying vec2 vAt;
void main() {
  float d = vAt.x * 0.75 + vAt.y - mix(-0.95, 0.95, uAt);
  float band = exp(-d * d * 42.0) + 0.45 * exp(-pow(d + 0.22, 2.0) * 260.0);
  gl_FragColor = vec4(1.0, 0.8, 0.36, clamp(band, 0.0, 1.0) * uOut);
}`

const vertex = `
varying vec2 vAt;
void main() {
  vAt = position.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`

export type Gleam = ReturnType<typeof goldGleam>

/** A thin band of gold that runs once over a face that has just been turned. */
export function goldGleam(root: THREE.Group) {
  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    toneMapped: false,
    vertexShader: vertex,
    fragmentShader: fragment,
    uniforms: { uAt: { value: 0 }, uOut: { value: 0 } },
  })
  const mesh = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(piecePolygon(1).map(([x, y]) => new THREE.Vector2(x * 0.94, y * 0.94)))), material)
  mesh.renderOrder = 13
  mesh.visible = false
  root.add(mesh)
  let over: THREE.Object3D | null = null
  let start = 0
  return {
    play: (piece: THREE.Object3D, type: PieceType) => {
      over = piece
      start = performance.now()
      const scale = pieceScale(type)
      mesh.scale.set(scale, scale, 1)
      mesh.userData.height = komaDepth(scale) + 0.07
    },
    step: (time: number) => {
      if (!over) return
      const t = Math.max(0, time - start) / 1000 / LASTS
      mesh.visible = t < 1 && !!over.parent
      if (!mesh.visible) {
        over = null
        return
      }
      mesh.position.copy(over.position).setY(over.position.y + (mesh.userData.height as number))
      mesh.rotation.set(-Math.PI / 2, 0, 2 * Math.atan2(over.quaternion.y, over.quaternion.w))
      material.uniforms.uAt.value = t * t * (3 - 2 * t)
      material.uniforms.uOut.value = Math.min(1, Math.sin(Math.PI * t) * 1.6)
    },
  }
}
