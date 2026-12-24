import { hasReadyPieces, showsLines } from '@/appearance/defaultLook'
import { NARROW, flatGeometry, framing, plainTable, standsFor } from '@/rendering/board3d/framing'
import { LOOK, START_VIEW, TABLE_VIEW, tableOf } from '@/rendering/lookFiles'
import { FLAT_SCREEN, PHONE_SCREEN, SHORT_SCREEN, TOUCH_SCREEN } from '@/utils/screens'
import { BOOT_ID, BOOT_KEY, screenKey, type BootRecord } from './record'

declare const __BOOT_CLASSES__: { rail: string; panel: string; nav: string }

const U = 100
const BOARD_PATHS = /^\/(play|view|analyze|review|tsume|tesuji)?\/?$/
const PHONE_BARS = { top: 147.5, bottom: 179, nav: 53 }
const EVAL_BAR = 22

const read = (key: string) => {
  try {
    return JSON.parse(localStorage.getItem(key) ?? '{}')
  } catch {
    return {}
  }
}

const matches = (query: string) => matchMedia(query).matches

type Box = BootRecord['box']

function shell(evalBar: boolean) {
  const width = window.innerWidth
  const height = window.innerHeight
  if (matches(PHONE_SCREEN))
    return { nav: PHONE_BARS.nav, rail: 0, panel: 0, box: [0, PHONE_BARS.top, width, height - PHONE_BARS.top - PHONE_BARS.bottom] satisfies Box }
  const short = matches(SHORT_SCREEN)
  const rail = short ? 52 : 72
  const gutter = short ? 4 : 8
  const prefs = read('joseki-practice:panel:v1')
  const floating = prefs.side !== true && width >= 1100 && standsFor(width - 88, height - 16, plainTable(matches(TOUCH_SCREEN))).stands === 'sides'
  const wanted = prefs.width ?? Math.round(Math.min(400, Math.max(330, width * 0.26)))
  const panel = floating || prefs.hidden ? 0 : short ? Math.min(wanted, Math.max(width * 0.34, Math.min(232, width * 0.4))) : wanted
  const left = rail + gutter + (evalBar ? EVAL_BAR : 0)
  return { nav: 0, rail, panel, box: [left, gutter, width - panel - gutter - left, height - 2 * gutter] satisfies Box }
}

const image = (href: string, x: number, y: number, width: number, height: number) =>
  `<image href="${href}" x="${x}" y="${y}" width="${width}" height="${height}" preserveAspectRatio="none"/>`

function drawing([, , width, height]: Box, flat: boolean, start: boolean, lines: boolean) {
  const compact = matches(TOUCH_SCREEN)
  const table = plainTable(compact)
  const { stands, depth } = standsFor(width, height, table, flat && start)
  const g = flatGeometry(stands, table, depth, U)
  const pieces =
    start && !lines ? image(LOOK.start, g.ox - (START_VIEW.width * U) / 2, g.oy - (START_VIEW.height * U) / 2, START_VIEW.width * U, START_VIEW.height * U) : ''
  if (flat) {
    const pad = width < NARROW ? 3 : 8
    const strips = stands === 'none' ? [] : [g.stands.top, g.stands.bottom]
    return {
      view: [-pad, -pad, g.width + 2 * pad, g.height + 2 * pad],
      art: image(LOOK.board(compact), g.bx, g.by, g.bw, g.bh) + strips.map((s) => image(LOOK.stand, s.x, s.y, s.w, s.h)).join('') + pieces,
    }
  }
  const room = framing(stands, table, { narrow: width < NARROW, depth })
  const fit = Math.max((room.width * height) / width, room.height) * U
  const view = TABLE_VIEW[tableOf(stands)]
  return {
    view: [g.ox - (fit * width) / height / 2, g.oy - fit / 2, (fit * width) / height, fit],
    art: image(LOOK.table(stands), g.ox - (view.width * U) / 2, g.oy - (view.height * U) / 2, view.width * U, view.height * U) + pieces,
  }
}

function draw() {
  const target = document.getElementById(BOOT_ID)
  const path = location.pathname.slice(import.meta.env.BASE_URL.length - 1)
  if (!target || !BOARD_PATHS.test(path)) return
  const settings = read('joseki-practice:settings:v1')
  const environment = settings.environment ?? (matches(FLAT_SCREEN) ? 'flat' : 'traditional')
  const here = path.replace(/\/$/, '')
  const first = !localStorage.getItem('joseki-practice:level:v1')
  const { rail, panel, nav, box: guess } = shell(here === '/play' || (first && !here))
  const part = (name: string, style: string) => `<div class="${name}" style="${style}"></div>`
  const frame =
    (rail ? part(__BOOT_CLASSES__.rail, `width:${rail}px`) : '') +
    (panel ? part(__BOOT_CLASSES__.panel, `width:${panel}px`) : '') +
    (nav ? part(__BOOT_CLASSES__.nav, `height:${nav}px`) : '')
  const flat = environment === 'flat'
  if (!hasReadyPieces(settings) || !(flat || environment === 'traditional')) {
    target.innerHTML = frame
    return
  }
  const saved: Partial<BootRecord> = read(BOOT_KEY)
  const known = saved.screen === screenKey() && (!here || saved.path === here) ? saved.box : null
  const start = (first && (!here || here === '/play')) || (saved.start === true && saved.path === here)
  const box = known ?? guess
  const { view, art } = drawing(box, flat, start, showsLines(settings))
  target.innerHTML = `${frame}<svg viewBox="${view.join(' ')}" width="${box[2]}" height="${box[3]}" style="position:fixed;left:${box[0]}px;top:${box[1]}px;z-index:1;pointer-events:none">${art}</svg>`
  const preload = document.createElement('link')
  Object.assign(preload, { rel: 'preload', as: 'fetch', crossOrigin: 'anonymous', href: showsLines(settings) ? LOOK.lines : LOOK.pieces })
  document.head.append(preload)
}

try {
  draw()
} catch (error) {
  console.warn('first picture not drawn', error)
}
