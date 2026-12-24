import { Square } from 'tsshogi'
import type { SourceMarks } from '@/app/hooks/useBoardSession'
import type { Castle } from './castles'

const GREEN = '#4f8a2a'
const CASTLE_RED = '#b8432f'
const HOME = { color: 0x2f7d4f, badge: '#2f7d4f', opacity: 0.45, label: '✓' }
const NUMBER = { color: 0x4f8a2a, badge: GREEN, opacity: 0.25 }
const GLOW = { color: 0xffe14d, opacity: 0.8 }
const ARROWS_AT_ONCE = 3

type Look = { color: number; opacity: number; label?: string; badge?: string }
type CastleView = {
  castle: Castle
  name: string
  sfen: string
  made: number
  home: string[]
  glowing: string[]
  way: string[]
  done: boolean
}

function passed(usi: string) {
  const [from, to] = [Square.newByUSI(usi.slice(0, 2))!, Square.newByUSI(usi.slice(2, 4))!]
  const steps = Math.max(Math.abs(to.file - from.file), Math.abs(to.rank - from.rank))
  const at = (step: number) => new Square(from.file + ((to.file - from.file) / steps) * step, from.rank + ((to.rank - from.rank) / steps) * step).usi
  return Array.from({ length: steps - 1 }, (_, i) => at(i + 1))
}

function clearArrows(way: string[]) {
  const next = way.slice(0, ARROWS_AT_ONCE)
  const covered = next.findIndex((usi, i) => next.slice(0, i).some((before) => [...passed(before), before.slice(2, 4)].includes(usi.slice(2, 4))))
  return covered < 0 ? next : next.slice(0, covered)
}

const paint = (squares: string[], look: Look) =>
  squares.flatMap((usi) => {
    const square = Square.newByUSI(usi)
    return square ? [{ square, ...look }] : []
  })

export function castleMarks({ castle, name, sfen, made, home, glowing, way, done }: CastleView): SourceMarks {
  const shape = Object.keys(castle.shape)
  const next = clearArrows(way)
  const numbered = next.map((usi) => usi.slice(2, 4))
  const numbers = numbered.flatMap((usi, i) => paint([usi], { ...NUMBER, label: String(made + i + 1) }))
  const ticks = paint(
    home.filter((usi) => !numbered.includes(usi)),
    HOME,
  )
  return {
    at: sfen.split(' ')[0],
    arrows: next.map((usi, i) => ({ usi, color: GREEN, dashed: i > 0 })),
    heat: done ? paint(shape, { ...GLOW, badge: HOME.badge, label: HOME.label }) : [...ticks, ...numbers, ...paint(glowing, GLOW)],
    ...(done ? { castles: [{ squares: shape.flatMap((usi) => Square.newByUSI(usi) ?? []), color: CASTLE_RED, label: name }] } : {}),
  }
}
