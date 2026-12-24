import type { ImmutablePosition, Square } from 'tsshogi'
import { SQ_D, squareX, squareZ } from '@/rendering/board3d/dimensions'
import { throughCamera } from '@/rendering/board3d/onScreen'

type Point = { x: number; y: number; hidden?: boolean }
export type Project = (x: number, z: number) => Point
export type Rect = { x: number; y: number; w: number; h: number }

const AIR = 8
const LEAST = 26
const EDGE = 0.16
const LANES = Array.from({ length: 9 }, (_, i) => (i - 4) / 4)
const ROWS = Array.from({ length: 29 }, (_, i) => (i - 14) / 4)

const shared = (half: number, away: number, own: number) => Math.min(1, Math.max(0, half + own - Math.abs(away)) / (2 * own))
const within = (low: number, value: number, high: number) => Math.max(low, Math.min(high, value))

function spotOf(at: Project, square: Square) {
  const x = squareX(square.file)
  const z = squareZ(square.rank)
  const halfW = 0.42 * Math.abs(at(x + 0.5, z).x - at(x - 0.5, z).x)
  const halfH = 0.42 * Math.abs(at(x, z + SQ_D / 2).y - at(x, z - SQ_D / 2).y)
  return { ...at(x, z), halfW, halfH }
}

const covered = ({ x, y, w, h }: Rect, spot: ReturnType<typeof spotOf>) =>
  shared(w / 2, spot.x - x, Math.max(1, spot.halfW)) * shared(h / 2, spot.y - y, Math.max(1, spot.halfH))

export const liesOver = (rect: Rect, squares: Square[], at: Project) => squares.some((square) => covered(rect, spotOf(at, square)) > 0.1)

type Wanted = { position: ImmutablePosition; kept: Square[]; size: { width: number; height: number }; box: DOMRect; at: Project }

export function quietSpot({ position, kept, size, box, at }: Wanted) {
  const middle = at(0, 0)
  const widest = (box.width - 2 * AIR) / size.width
  const unit = Math.min(widest, Math.max(LEAST, Math.abs(at(0.5, 0).x - at(-0.5, 0).x) || 0))
  const w = size.width * unit
  const h = size.height * unit
  const inside = ({ x, y }: Point) => ({
    x: within(box.left + AIR + w / 2, x, box.right - AIR - w / 2),
    y: within(box.top + AIR + h / 2, y, box.bottom - AIR - h / 2),
  })
  const seen = !middle.hidden && middle.x > box.left && middle.x < box.right && middle.y > box.top && middle.y < box.bottom
  if (!seen) return { unit, on: null, rect: { ...inside({ x: box.left + box.width / 2, y: box.top + box.height * EDGE }), w, h } }
  const pieces = position.board.listNonEmptySquares().map((square) => spotOf(at, square))
  const guarded = kept.map((square) => spotOf(at, square))
  let best = { unit, on: { x: 0, z: 0 }, rect: { ...inside(middle), w, h } }
  let least = Infinity
  for (const row of ROWS)
    for (const lane of LANES) {
      const on = { x: lane * Math.max(0, 4.5 - size.width * 0.45), z: row * SQ_D }
      const rect = { ...inside(at(on.x, on.z)), w, h }
      const ink = { ...rect, w: w * 0.9, h: h * 0.74 }
      const cost =
        guarded.reduce((sum, spot) => sum + covered(ink, spot), 0) * 100 +
        pieces.reduce((sum, spot) => sum + covered(ink, spot), 0) +
        Math.abs(row) * 0.12 +
        Math.abs(on.x) * 0.08
      if (cost < least) {
        least = cost
        best = { unit, on, rect }
      }
    }
  return best
}

function gridOf(host: Element) {
  const grids = [...host.querySelectorAll('rect[fill=transparent]')].map((rect) => rect.getBoundingClientRect())
  return grids.sort((a, b) => b.width * b.height - a.width * a.height)[0]
}

/** The element of the board that is shown in this part of the page. */
export const boardHost = (wrap: Element) => {
  const hosts = [...wrap.querySelectorAll('[data-board-host]')]
  return hosts.find((host) => host.querySelector('svg')) ?? hosts[0] ?? wrap.querySelector('.app-board-scene')
}

export function boardOnScreen(host: Element, flipped: boolean): Project | null {
  const turn = flipped ? -1 : 1
  const grid = gridOf(host)
  if (!grid) return throughCamera(host)
  return (x, z) => ({ x: grid.left + grid.width * (0.5 + (turn * x) / 9), y: grid.top + grid.height * (0.5 + (turn * z) / 9 / SQ_D) })
}
