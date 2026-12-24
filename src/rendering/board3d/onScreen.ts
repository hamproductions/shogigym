import type { Matrix4 } from 'three'
import type { SceneState } from './types'

const views = new WeakMap<Element, { matrix: Matrix4; canvas: HTMLCanvasElement; point: SceneState['camera']['position'] }>()

export function keepView(host: Element, { camera, root, renderer }: SceneState) {
  const view = views.get(host) ?? { matrix: camera.projectionMatrix.clone(), canvas: renderer.domElement, point: camera.position.clone() }
  view.matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(root.matrixWorld)
  views.set(host, view)
}

export function throughCamera(host: Element) {
  const view = views.get(host)
  if (!view) return null
  const { matrix, canvas, point } = view
  return (x: number, z: number) => {
    const { left, top, width, height } = canvas.getBoundingClientRect()
    const { x: across, y: up, z: depth } = point.set(x, 0, z).applyMatrix4(matrix)
    return { x: left + ((across + 1) / 2) * width, y: top + ((1 - up) / 2) * height, hidden: depth > 1 }
  }
}
