import { isRoom } from '@/appearance/rooms'
import { getSettings } from '@/appearance/settings'
import { DENSITY, SHARP, boardRegion, stillRegion, type StillView } from '@/rendering/stills'
import type { SceneState } from './types'

const QUALITY = 0.74

/** A picture of the scene as the camera sees it now: the whole room with an empty board, or the board alone with its pieces. The next frame puts the screen right again. */
export function takeStill(s: SceneState, view: StillView, board: boolean) {
  const { renderer, camera, scene, instances } = s
  const { environment } = getSettings()
  if (!isRoom(environment)) return null
  const { left, right, top, bottom } = board ? boardRegion(environment, view) : stillRegion(environment, view)
  const density = DENSITY[view] * (board ? SHARP[view] : 1)
  camera.fov = 90
  camera.setViewOffset(2 * density, 2 * density, density + left * density, density + top * density, (right - left) * density, (bottom - top) * density)
  renderer.setDrawingBufferSize(Math.round((right - left) * density), Math.round((bottom - top) * density), 1)
  s.pieces.visible = s.marks.visible = board
  instances.render(s.pieces, () => renderer.render(scene, camera))
  const picture = renderer.domElement.toDataURL('image/webp', QUALITY)
  s.pieces.visible = s.marks.visible = true
  s.frame = undefined
  s.lens = undefined
  return picture
}
