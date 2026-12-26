import { hasReadyPieces, showsLines } from '@/appearance/defaultLook'
import { NARROW, flatGeometry, framing, plainTable, standsFor } from '@/rendering/board3d/framing'
import { LOOK, START_VIEW } from '@/rendering/lookFiles'
import { isRoom, type Room } from '@/appearance/rooms'
import { FIRST_ANGLE, abovePose, seatKind, seatPose } from '@/rendering/board3d/seatView'
import { aboveStill, boardRegion, placeStill, stillFile, stillRegion, turned } from '@/rendering/stills'
import { FLAT_SCREEN, PHONE_SCREEN, SHORT_SCREEN, TOUCH_SCREEN } from '@/utils/screens'
import { firstVisit } from './firstVisit'
import { BOOT_ID, BOOT_KEY, screenKey, type BootRecord } from './record'

declare const __BOOT_CLASSES__: { rail: string; panel: string; nav: string }

const U = 100
const BOARD_PATHS = /^\/(play|view|analyze|review|tsume|tesuji)?\/?$/
const NAV = 53
const BAND = 36
/** How far the board's place is from the upper and the lower edge of a phone. */
const PHONE_BARS: Record<string, [top: number, bottom: number]> = {
  '/': [98, 239.5],
  '/play': [101.5, 239.5],
  '/analyze': [101.5, 239.5],
  '/view': [101.5, 179],
  '/tsume': [82, 207.5],
  '/tesuji': [82, 207.5],
}
const WITH_EVAL_BAR = ['/play', '/view', '/analyze']
const GAMES = ['/play', '/view']
const STUDY_MODES = ['lesson', 'analyze', 'tsume', 'drill']
const EVAL_BAR = 22
const FIRST = 'lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1'
const FLOATING = 'border:0;border-radius:16px'

const read = (key: string) => {
  try {
    return JSON.parse(localStorage.getItem(key) ?? '{}')
  } catch {
    return {}
  }
}

const matches = (query: string) => matchMedia(query).matches

type Box = BootRecord['box']

function phone(here: string): { box: Box; band: number } {
  const { innerWidth: width, innerHeight: height } = window
  if (here === '/review') return { box: [0, 0, width, height - NAV - Math.max(0.34 * height, height - 62 - 1.28 * width)], band: 0 }
  const [top, bottom] = PHONE_BARS[here] ?? PHONE_BARS['/tsume']
  return { box: [0, top, width, height - top - bottom], band: BAND }
}

function shell(here: string, evalBar: boolean): { nav: number; rail: number; panel: number; box: Box; band: number } {
  if (matches(PHONE_SCREEN)) return { nav: NAV, rail: 0, panel: 0, ...phone(here) }
  const width = window.innerWidth
  const height = window.innerHeight
  const short = matches(SHORT_SCREEN)
  const rail = short ? 52 : 72
  const gutter = short ? 4 : 8
  const prefs = read('joseki-practice:panel:v1')
  const floating = prefs.side !== true && width >= 1100 && standsFor(width - 88, height - 16, plainTable(matches(TOUCH_SCREEN))).stands === 'sides'
  const wanted = prefs.width ?? Math.round(Math.min(400, Math.max(330, width * 0.26)))
  const panel = floating || prefs.hidden ? 0 : short ? Math.min(wanted, Math.max(width * 0.34, Math.min(232, width * 0.4))) : wanted
  const left = rail + gutter + (evalBar ? EVAL_BAR : 0)
  return { nav: 0, rail, panel, box: [left, gutter, width - panel - gutter - left, height - 2 * gutter], band: 0 }
}

const image = (href: string, x: number, y: number, width: number, height: number) =>
  `<image href="${href}" x="${x}" y="${y}" width="${width}" height="${height}" preserveAspectRatio="none"/>`

function drawing([, , width, height]: Box, start: boolean, lines: boolean) {
  const compact = matches(TOUCH_SCREEN)
  const table = plainTable(compact)
  const { stands, depth } = standsFor(width, height, table, start)
  const g = flatGeometry(stands, table, depth, U)
  const pieces =
    start && !lines ? image(LOOK.start, g.ox - (START_VIEW.width * U) / 2, g.oy - (START_VIEW.height * U) / 2, START_VIEW.width * U, START_VIEW.height * U) : ''
  const pad = width < NARROW ? 3 : 8
  const strips = stands === 'none' ? [] : [g.stands.top, g.stands.bottom]
  return {
    view: [-pad, -pad, g.width + 2 * pad, g.height + 2 * pad],
    art: image(LOOK.board(compact), g.bx, g.by, g.bw, g.bh) + strips.map((s) => image(LOOK.stand, s.x, s.y, s.w, s.h)).join('') + pieces,
  }
}

const picture = (src: string, { left, top, width, height }: ReturnType<typeof placeStill>, upsideDown = false) =>
  `<img src="${src}" alt="" style="position:fixed;max-width:none;left:${left}px;top:${top}px;width:${width}px;height:${height}px${upsideDown ? ';transform:rotate(180deg)' : ''}">`

function roomPicture(room: Room, seated: boolean, [left, top, w, h]: Box, [above, below]: [number, number], start: boolean, lines: boolean, flipped: boolean) {
  const table = plainTable(matches(TOUCH_SCREEN))
  const stage = { left, top, w, h, above, below }
  if (seated) {
    const seat = { ...table, chair: room === 'casual', narrow: w < NARROW }
    const view = seatKind(stage, seat)
    const pose = seatPose(stage, seat)
    const board = start && !lines ? picture(stillFile(room, view, true), placeStill(boardRegion(room, view), stage, pose)) : ''
    return picture(stillFile(room, view), placeStill(stillRegion(room, view), stage, pose)) + board
  }
  const { stands, depth } = standsFor(w, h, table)
  const shown = framing(stands, table, { narrow: w < NARROW, depth })
  const fit = Math.max((shown.width * h) / w, shown.height)
  const view = aboveStill(stands)
  const unit = h / fit
  const pieces =
    start && !lines
      ? `<img src="${LOOK.start}" alt="" style="position:fixed;max-width:none;left:${left + w / 2 - (START_VIEW.width * unit) / 2}px;top:${top + h / 2 - (START_VIEW.height * unit) / 2}px;width:${START_VIEW.width * unit}px;height:${START_VIEW.height * unit}px">`
      : ''
  const region = stillRegion(room, view)
  return picture(stillFile(room, view), placeStill(flipped ? turned(region) : region, stage, abovePose(fit)), flipped) + pieces
}

function draw() {
  const target = document.getElementById(BOOT_ID)
  const path = location.pathname.slice(import.meta.env.BASE_URL.length - 1)
  if (!target || !BOARD_PATHS.test(path)) return
  const settings = read('joseki-practice:settings:v1')
  const environment = settings.environment ?? (matches(FLAT_SCREEN) ? 'flat' : 'traditional')
  const here = path.replace(/\/$/, '')
  const first = firstVisit()
  const room = isRoom(environment) ? environment : null
  const { mode, spar } = read('joseki-practice:session:v2')
  const place = GAMES.includes(here) || (!here && !STUDY_MODES.includes(mode)) ? 'games' : 'study'
  const firstGame = !here && (first || !mode)
  const { rail, panel, nav, box: guess, band } = shell(firstGame ? '/' : here, WITH_EVAL_BAR.includes(here) || firstGame)
  const part = (name: string, style: string) => `<div class="${name}" style="${style}"></div>`
  const frame =
    (rail ? part(__BOOT_CLASSES__.rail, room ? `left:8px;top:8px;bottom:8px;width:${rail - 8}px;${FLOATING}` : `width:${rail}px`) : '') +
    (panel ? part(__BOOT_CLASSES__.panel, room ? `right:8px;top:8px;bottom:8px;width:${panel - 8}px;${FLOATING}` : `width:${panel}px`) : '') +
    (nav ? part(__BOOT_CLASSES__.nav, room ? `left:6px;right:6px;bottom:6px;height:${nav - 6}px;${FLOATING}` : `height:${nav}px`) : '')
  const flat = environment === 'flat'
  const angle = room ? (read('joseki-practice:angle:v1')[place] ?? FIRST_ANGLE) : 'above'
  if (!(flat || room) || angle === 'tilted' || (flat && !hasReadyPieces(settings))) {
    target.innerHTML = frame
    return
  }
  const saved: Partial<BootRecord> = read(BOOT_KEY)
  const known = saved.screen === screenKey() && (!here || saved.path === here) ? saved.box : null
  const fresh = here === '/play' && (!spar || (!spar.moves?.length && (!spar.start || spar.start === FIRST)))
  const flipped = saved.turned === true && saved.path === here
  const start = fresh || firstGame || (saved.start === true && saved.path === here)
  const box = known ?? guess
  if (room && angle === 'seat' && (flipped || settings.characters === false)) {
    target.innerHTML = frame
    return
  }
  if (room) {
    const plain = !hasReadyPieces(settings)
    target.innerHTML = roomPicture(room, angle === 'seat', box, (known && saved.free) || [band, band], start && !plain, showsLines(settings), flipped) + frame
    if (plain || (angle === 'seat' && start)) return
  } else {
    const { view, art } = drawing(box, start, showsLines(settings))
    target.innerHTML = `${frame}<svg viewBox="${view.join(' ')}" width="${box[2]}" height="${box[3]}" style="position:fixed;left:${box[0]}px;top:${box[1]}px;z-index:1;pointer-events:none">${art}</svg>`
  }
  const preload = document.createElement('link')
  Object.assign(preload, { rel: 'preload', as: 'fetch', crossOrigin: 'anonymous', href: showsLines(settings) ? LOOK.lines : LOOK.pieces })
  document.head.append(preload)
}

try {
  draw()
} catch (error) {
  console.warn('first picture not drawn', error)
}
