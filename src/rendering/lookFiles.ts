import type { Stands } from './board3d/framing'

const base = `${import.meta.env.BASE_URL}look/`

export const TABLE_VIEW = { sides: { width: 27, height: 14 }, columns: { width: 27, height: 14 }, strips: { width: 18, height: 20 } }
export const START_VIEW = { width: 10, height: 11 }

export const tableOf = (stands: Stands) => (stands === 'none' ? 'strips' : stands)

export const LOOK = {
  pieces: `${base}pieces.json`,
  lines: `${base}pieces-lines.json`,
  one: `${base}pieces-one.json`,
  start: `${base}start.webp`,
  stand: `${base}stand.webp`,
  surface: `${base}surface.webp`,
  board: (compact: boolean) => `${base}board-${compact ? 'compact' : 'wide'}.webp`,
  table: (stands: Stands) => `${base}table-${tableOf(stands)}.webp`,
}
