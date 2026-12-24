const base = `${import.meta.env.BASE_URL}look/`

export const START_VIEW = { width: 10, height: 11 }

export const LOOK = {
  pieces: `${base}pieces.json`,
  lines: `${base}pieces-lines.json`,
  one: `${base}pieces-one.json`,
  start: `${base}start.webp`,
  stand: `${base}stand.webp`,
  surface: `${base}surface.webp`,
  board: (compact: boolean) => `${base}board-${compact ? 'compact' : 'wide'}.webp`,
}
