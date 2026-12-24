import { Color, Square } from 'tsshogi'
import { moveText, PIECE_CHAR, positionOf, type Side } from '@/utils/shogi'
import { sideMark } from '@/utils/notation'
import { moveParts, moveReading, squareName, squareParts } from './speech'
import type { CameraDebug, CameraStatus } from './useCamera'

export const debugText = (d: CameraDebug) =>
  [
    `fps ${d.fps.toFixed(1)} · motion ${d.motion.toFixed(2)}/${d.threshold.toFixed(2)} · noise ${d.noise.toFixed(3)} · still ${d.still}`,
    `grid ${d.locked.toFixed(1)} (settled ${d.lines.toFixed(1)}) · rot ${d.rotation} · lift ${d.lift.toFixed(2)}`,
    `board ply ${d.physicalPly} / app ply ${d.livePly} · pieces seen ${d.occupied.filter(Boolean).length}`,
    `decision ${d.decision || '-'} ×${d.streak}`,
    ...d.readings.map(
      (r) =>
        `${squareName(r.square)}: ${r.empty > 0.5 ? `empty ${(r.empty * 100).toFixed(0)}%` : r.top.map((x) => `${x.type}${(x.p * 100).toFixed(0)}%`).join(' ')}`,
    ),
  ].join('\n')

export function spokenParts(status: CameraStatus, live: string): string[] {
  const sideKey = (side: Side) => (side === 'sente' ? '先手' : '後手')
  switch (status.kind) {
    case 'expect':
      return status.move ? [...moveParts(moveText(status.move.sfen, status.move.usi, status.move.last)), 'cam:をさしてください'] : []
    case 'unknown':
      return status.covered ? ['cam:手が盤にかかっています'] : stepParts(status.cells, live)
    case 'watching':
      return status.ready ? ['cam:あなたの番です'] : []
    case 'ahead':
      return [`cam:いまは${sideKey(status.side)}の番です`, ...stepParts(status.cells, live)]
    case 'mismatch':
      return stepParts(status.cells, live)
    case 'takeback':
      return ['cam:待ったしました']
    case 'drop':
      return ['cam:どの駒を打ちましたか']
    default:
      return []
  }
}

export function spokenText(status: CameraStatus) {
  switch (status.kind) {
    case 'sent':
      return moveReading(moveText(status.sfen, status.usi, status.last))
    case 'expect':
      return status.move ? `${moveReading(moveText(status.move.sfen, status.move.usi, status.move.last))}、をさしてください` : ''
    case 'ahead':
      return `いまは ${status.side === 'sente' ? 'せんて' : 'ごて'}の ばんです`
    case 'drop':
      return 'どの こまを うちましたか'
    default:
      return ''
  }
}

const route = (usi: string) =>
  usi[1] === '*' ? '' : `（${squareName(Square.newByUSI(usi.slice(0, 2))!.index)}→${squareName(Square.newByUSI(usi.slice(2, 4))!.index)}）`

type Step = { from?: number; to?: number }

function plan(cells: number[], live: string): Step[] {
  const position = positionOf(live)
  const missing = cells.filter((c) => position.board.at(Square.newByIndex(c)))
  const left = cells.filter((c) => !position.board.at(Square.newByIndex(c)))
  const distance = (a: number, b: number) => Math.max(Math.abs((a % 9) - (b % 9)), Math.abs(Math.floor(a / 9) - Math.floor(b / 9)))
  const out: Step[] = missing.map((to) => ({ from: left.sort((a, b) => distance(a, to) - distance(b, to)).shift(), to }))
  return [...out, ...left.map((from) => ({ from }))]
}

function steps(cells: number[], live: string, t: (key: string, options?: Record<string, unknown>) => string) {
  const out = plan(cells, live).map(({ from, to }) =>
    to === undefined
      ? t('camera.stepRemove', { from: squareName(from!) })
      : from === undefined
        ? t('camera.stepPlace', { piece: squareContent(live, to, t), to: squareName(to) })
        : t('camera.stepMove', { from: squareName(from), to: squareName(to), piece: squareContent(live, to, t) }),
  )
  return out.slice(0, 3).join(' ') + (out.length > 3 ? t('camera.more', { count: out.length - 3 }) : '')
}

function stepParts(cells: number[], live: string) {
  const [first] = plan(cells, live)
  if (!first) return []
  const { from, to } = first
  if (to === undefined) return [...squareParts(from!), 'cam:の駒をどけてください']
  if (from === undefined) return [...squareParts(to), 'cam:に駒を置いてください']
  return [...squareParts(from), 'cam:の駒を', ...squareParts(to), 'cam:へうごかしてください']
}

function squareContent(live: string, cell: number, t: (key: string) => string) {
  const piece = positionOf(live).board.at(Square.newByIndex(cell))
  return piece ? `${piece.color === Color.BLACK ? '☗' : '☖'}${PIECE_CHAR[piece.type]}` : t('camera.emptySquare')
}

export function statusText(status: CameraStatus, t: (key: string, options?: Record<string, unknown>) => string, corners: number, live: string) {
  switch (status.kind) {
    case 'starting':
      return t('camera.starting')
    case 'phone':
      return t(status.link === 'error' ? 'camera.phoneLinkError' : 'camera.phoneWaiting')
    case 'ended':
      return t('camera.ended')
    case 'error':
      return t(status.reason === 'denied' ? 'camera.denied' : 'camera.unavailable')
    case 'calibrate':
      return t('camera.calibrate', { count: corners })
    case 'moving':
      return t('camera.moving')
    case 'watching':
      return t(status.ready ? 'camera.ready' : 'camera.waiting')
    case 'over':
      return t('camera.over')
    case 'partial':
      return t('camera.partial', {
        move: moveText(status.move.sfen, status.move.usi),
        missing: status.missing.map(squareName).join('・') || '—',
        extra: status.extra.length ? t('camera.partialExtra', { squares: status.extra.map(squareName).join('・') }) : '',
      })
    case 'unstable':
      return t('camera.unstable', { squares: status.cells.slice(0, 3).map(squareName).join('・') })
    case 'mismatch':
      return steps(status.cells, live, t) || t('camera.mismatch', { count: status.cells.length })
    case 'expect':
      return status.move
        ? t('camera.expect', { move: `${moveText(status.move.sfen, status.move.usi, status.move.last)}${route(status.move.usi)}` })
        : status.cells.length <= 6
          ? steps(status.cells, live, t)
          : t('camera.setup', { count: status.cells.length })
    case 'sent':
      return t('camera.sent', { move: moveText(status.sfen, status.usi, status.last) })
    case 'takeback':
      return t('camera.takeback')
    case 'ahead':
      return t('camera.ahead', { side: sideMark(status.side), steps: steps(status.cells, live, t) })
    case 'unknown':
      return status.covered ? t('camera.covered') : steps(status.cells, live, t)
    case 'shifted':
      return t('camera.shifted')
    case 'searching':
      return t('camera.searching')
    case 'drop':
      return t('camera.drop')
    default:
      return ''
  }
}
