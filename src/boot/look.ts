import { hasReadyPieces, showsLines } from '@/appearance/defaultLook'
import { NARROW, flatGeometry, framing, plainTable, standsFor } from '@/rendering/board3d/framing'
import { LOOK, START_VIEW } from '@/rendering/lookFiles'
import { isRoom, type Room } from '@/appearance/rooms'
import { FIRST_ANGLE, abovePose, seatKind, seatPose } from '@/rendering/board3d/seatView'
import { aboveStill, boardRegion, placeStill, stillFile, stillRegion, turned } from '@/rendering/stills'
import { FLAT_SCREEN, LESSON_SHEET, NARROW_SCREEN, PHONE_SCREEN, SHORT_SCREEN, TOUCH_SCREEN, loadSheetHeight } from '@/utils/screens'
import { firstVisit } from './firstVisit'
import { BOOT_ID, BOOT_KEY, screenKey, type BootRecord } from './record'

declare const __BOOT_CLASSES__: { rail: string; panel: string; nav: string }

const U = 100
const BOARD_PATHS = /^\/(play|view|analyze|review|tsume|tesuji)?\/?$/
const NAV = 53
const BAND = 36
const PLAY_BAND = 44
/** How far the board's place is from the upper and the lower edge of a phone. */
const PHONE_BARS: Record<string, [top: number, bottom: number]> = {
  '/play': [98, 239.5],
  '/analyze': [98, 239.5],
  '/view': [98, 179],
  '/tsume': [82, 207.5],
  '/tesuji': [82, 207.5],
}
const WITH_EVAL_BAR = ['/play', '/view', '/analyze']
const GAMES = ['/play', '/view']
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

function homeBoard({ mode, lesson, analyze, spar }: { mode?: string; lesson?: unknown; analyze?: unknown; spar?: unknown }) {
  if (!mode || mode === 'spar' || firstVisit()) return '/play'
  if (mode === 'analyze' && analyze) return '/analyze'
  if (mode === 'lesson' && lesson) return '/openings'
  if (mode === 'tsume') return '/tsume'
  if (mode === 'drill') return '/review'
  return spar ? '/play' : '/openings'
}

function boardBox([x, y, w, h]: Box): Box {
  if (matches(NARROW_SCREEN)) return [x, y, w, h]
  return [x + 8, y + 34, w - 16, h - 74]
}

function phone(here: string, playing: boolean, lessonSheet: number): { box: Box; band: number } {
  const { innerWidth: width, innerHeight: height } = window
  if (here === '/openings') return { box: [0, 0, width, height * (1 - lessonSheet / 100) - 56], band: 0 }
  if (here === '/review') return { box: [0, 0, width, height - NAV - Math.max(0.34 * height, height - 62 - 1.28 * width)], band: 0 }
  const [top, bottom] = PHONE_BARS[here] ?? PHONE_BARS['/tsume']
  const band = playing ? PLAY_BAND : BAND
  const extra = band - BAND
  const minHeight = playing ? Math.min(width * 0.88, 320) : 0
  return { box: [0, top + extra, width, Math.max(minHeight, height - top - bottom - 2 * extra)], band }
}

function shell(here: string, playing: boolean, lessonSheet: number): { nav: number; rail: number; panel: number; box: Box; band: number } {
  if (matches(PHONE_SCREEN)) return { nav: NAV, rail: 0, panel: 0, ...phone(here, playing, lessonSheet) }
  const width = window.innerWidth
  const height = window.innerHeight
  const short = matches(SHORT_SCREEN)
  const rail = short ? 52 : 72
  const gutter = short ? 4 : 8
  const prefs = read('joseki-practice:panel:v1')
  const docked = prefs.side ?? (here === '/openings' || here === '/analyze')
  const floating = !docked && width >= 1100 && standsFor(width - 88, height - 16, plainTable(matches(TOUCH_SCREEN))).stands === 'sides'
  const wanted = prefs.width ?? Math.round(Math.min(400, Math.max(330, width * 0.26)))
  const panel = floating || prefs.hidden ? 0 : short ? Math.min(wanted, Math.max(width * 0.34, Math.min(232, width * 0.4))) : wanted
  const left = rail + gutter + (WITH_EVAL_BAR.includes(here) ? (short ? 18 : EVAL_BAR) : 0)
  return { nav: 0, rail, panel, box: [left, gutter, width - panel - gutter - left, height - 2 * gutter], band: 0 }
}

const image = (href: string, x: number, y: number, width: number, height: number) =>
  `<image href="${href}" x="${x}" y="${y}" width="${width}" height="${height}" preserveAspectRatio="none"/>`

function drawing([, , width, height]: Box, start: boolean, lines: boolean, emptyStands: boolean) {
  const compact = matches(TOUCH_SCREEN)
  const table = plainTable(compact)
  const { stands, depth } = standsFor(width, height, table, emptyStands)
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
  const room = isRoom(environment) ? environment : null
  const session = read('joseki-practice:session:v2')
  const { spar } = session
  const route = here || homeBoard(session)
  const place = GAMES.includes(route) ? 'games' : 'study'
  const lessonSheet = route === '/openings' && session.lesson ? (loadSheetHeight() ?? LESSON_SHEET) : LESSON_SHEET
  const { rail, panel, nav, box: guess, band } = shell(route, route === '/play' && !room, lessonSheet)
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
  const sameBoard = saved.path === route || (!here && route === '/openings' && saved.path?.startsWith('/openings/') === true)
  const phoneLesson = route === '/openings' && matches(PHONE_SCREEN)
  const known = !phoneLesson && saved.screen === screenKey() && sameBoard ? saved.box : null
  const fresh = route === '/play' && (!spar || (!spar.moves?.length && (!spar.start || spar.start === FIRST)))
  const flipped = saved.turned === true && sameBoard
  const start = (fresh && !flipped) || (saved.start === true && sameBoard)
  const box = known ?? (flat ? boardBox(guess) : guess)
  if (room && angle === 'seat' && (flipped || settings.characters === false)) {
    target.innerHTML = frame
    return
  }
  if (room) {
    const plain = !hasReadyPieces(settings)
    target.innerHTML = roomPicture(room, angle === 'seat', box, (known && saved.free) || [band, band], start && !plain, showsLines(settings), flipped) + frame
    if (plain || (angle === 'seat' && start)) return
  } else {
    const game = route === '/play' ? spar : route === '/analyze' ? session.analyze : undefined
    const early = game?.start === FIRST && game.moves?.length <= 2
    const emptyLesson = route === '/openings' && !session.lesson?.moves?.length
    const emptyStands = sameBoard && saved.emptyStands !== undefined ? saved.emptyStands : start || early || emptyLesson
    const { view, art } = drawing(box, start, showsLines(settings), emptyStands)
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
