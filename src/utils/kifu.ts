import {
  Color,
  SpecialMoveType,
  Move,
  Position,
  Record,
  RecordFormatType,
  RecordMetadataKey,
  detectRecordFormat,
  type ImmutableNode,
  exportKIF,
  importCSA,
  importJKFString,
  importKI2,
  importKIF,
} from 'tsshogi'
import { COURSES, courseLoaded, loadedBookNodes, loadedCourses, type Course, type JosekiNode } from './model'
import { firstIllegalMove, unreadable, UnreadableGame, usiMoves } from './unreadableGame'
import type { DetectionPreset, DetectionResult } from './formationTags'

const START = 'lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1'
const LINK = /https?:\/\//
const USI_START = /^(?:position|sfen|startpos|moves)\b/
const BARE_USI = /^(?:[1-9][a-i][1-9][a-i]\+?|[PLNSGBR]\*[1-9][a-i])(?:\s+(?:[1-9][a-i][1-9][a-i]\+?|[PLNSGBR]\*[1-9][a-i]))*$/

/** A position or plain moves without anything around them, as the position editor copies them. */
export const isBareRecord = (text: string) => BARE_USI.test(text.trim()) || !!Position.newBySFEN(text.trim().replace(/\s+/g, ' '))

export type Game = {
  title: string
  players?: { sente?: string; gote?: string }
  startSfen: string
  moves: string[]
  /** The other lines of a record with variations, each from the start. */
  variations?: string[][]
  comments?: string[]
  ending?: string
  detectionPreset?: DetectionPreset
  detectionResult?: DetectionResult
}

export function decodeKifuFile(buffer: ArrayBuffer): string {
  const utf8 = new TextDecoder('utf-8', { fatal: false }).decode(buffer)
  if (!utf8.includes('�')) return utf8
  return new TextDecoder('shift_jis').decode(buffer)
}

export function parseGame(text: string): Game | UnreadableGame {
  const data = BARE_USI.test(text.trim()) ? `position startpos moves ${text.trim()}` : text.trim()
  if (!data) return new UnreadableGame('noMoves')
  const position = Position.newBySFEN(data.replace(/\s+/g, ' '))
  const format = position ? RecordFormatType.SFEN : detectRecordFormat(data)
  const record: Record | Error =
    format === RecordFormatType.KIF
      ? importKIF(data)
      : format === RecordFormatType.KI2
        ? importKI2(data)
        : format === RecordFormatType.CSA
          ? importCSA(data)
          : format === RecordFormatType.JKF
            ? importJKFString(data)
            : format === RecordFormatType.USEN
              ? Record.newByUSEN(data)
              : format === RecordFormatType.SFEN
                ? Record.newByUSI(`sfen ${position?.sfen ?? data}`)
                : Record.newByUSI(data)
  if (record instanceof Error) return unreadable(data, format, record)
  const moves = record.moves
    .map((node) => node.move)
    .filter((m): m is Move => m instanceof Move)
    .map((m) => m.usi)
  if (
    moves.length === 0 &&
    !position &&
    (format !== RecordFormatType.USI || !USI_START.test(data)) &&
    record.initialPosition.sfen.startsWith(START.slice(0, -2))
  )
    return new UnreadableGame(LINK.test(data) ? 'link' : 'noMoves')
  const tokens = format === RecordFormatType.USI || !format ? usiMoves(data) : []
  const illegal = tokens.length > moves.length ? moves.length + 1 : firstIllegalMove(record.initialPosition.sfen, moves)
  if (illegal) return new UnreadableGame('illegal', illegal)
  const nameOf = (...keys: RecordMetadataKey[]) => keys.map((key) => record.metadata.getStandardMetadata(key)).find(Boolean)
  const names = {
    sente: nameOf(RecordMetadataKey.BLACK_NAME, RecordMetadataKey.SHITATE_NAME),
    gote: nameOf(RecordMetadataKey.WHITE_NAME, RecordMetadataKey.UWATE_NAME),
  }
  const players = [names.sente, names.gote].filter(Boolean)
  const comments = record.moves.slice(0, moves.length + 1).map((node) => node.comment.trim())
  const last = record.moves[record.moves.length - 1]
  const actor = moves.length % 2 ? (record.initialPosition.color === Color.BLACK ? Color.WHITE : Color.BLACK) : record.initialPosition.color
  const ending = last && !(last.move instanceof Move) && last.ply > 0 ? `${actor === Color.BLACK ? '☗ Sente' : '☖ Gote'}: ${last.displayText}` : undefined
  const preset = /^手合割[：:]\s*(\S+)/m.exec(data)?.[1]
  const generalPresets = ['平手', '香落ち', '右香落ち', '角落ち', '飛車落ち', '飛香落ち', '二枚落ち', '二枚持ち', '三枚落ち', '四枚落ち', '六枚落ち']
  let detectionPreset: DetectionPreset | undefined =
    preset && generalPresets.includes(preset) ? { hirateLike: ['平手', '香落ち', '右香落ち'].includes(preset), generalPreset: true } : undefined
  const count = (value: string) => {
    if (!value) return 1
    if (/^\d+$/.test(value)) return Number(value)
    const digits = '〇一二三四五六七八九'
    if (value.includes('十')) {
      const [tens, units] = value.split('十')
      return (tens ? digits.indexOf(tens) : 1) * 10 + (units ? digits.indexOf(units) : 0)
    }
    return digits.indexOf(value)
  }
  const rawHand = /\bsfen\s+\S+\s+[bw]\s+(\S+)/.exec(data)?.[1] ?? (format === RecordFormatType.SFEN ? (position?.sfen ?? data).split(/\s+/)[2] : undefined)
  const kingHands = [0, 0] as [number, number]
  for (const [index, owner] of ['先手', '後手'].entries()) {
    const held = new RegExp(`^${owner}の持駒[：:]([^\\n]+)`, 'm').exec(data)?.[1]
    const king = held?.match(/[玉王]([〇一二三四五六七八九十\d]*)/)
    kingHands[index] = king
      ? count(king[1])
      : Number(new RegExp(`(\\d*)${index === 0 ? 'K' : 'k'}`).exec(rawHand ?? '')?.[1] || (rawHand?.includes(index === 0 ? 'K' : 'k') ? 1 : 0))
  }
  if (kingHands.some(Boolean)) detectionPreset = { ...detectionPreset, kingHands }
  const type = last && !(last.move instanceof Move) ? last.move.type : undefined
  const loses = [SpecialMoveType.RESIGN, SpecialMoveType.MATE, SpecialMoveType.TIMEOUT, SpecialMoveType.FOUL_LOSE, SpecialMoveType.LOSE_BY_DEFAULT].some(
    (value) => value === type,
  )
  const wins = [SpecialMoveType.FOUL_WIN, SpecialMoveType.WIN_BY_DEFAULT].some((value) => value === type)
  const detectionResult: DetectionResult | undefined =
    loses || wins
      ? {
          winner: loses ? (actor === Color.BLACK ? Color.WHITE : Color.BLACK) : actor,
          checkmate: type === SpecialMoveType.MATE,
          timeout: type === SpecialMoveType.TIMEOUT || undefined,
        }
      : type === SpecialMoveType.IMPASS
        ? { impasse: true, drawn: true }
        : type === SpecialMoveType.REPETITION_DRAW || type === SpecialMoveType.DRAW
          ? { drawn: true }
          : undefined
  return {
    detectionResult,
    detectionPreset,
    title: players.length ? players.join(' vs ') : 'Imported game',
    players: names.sente || names.gote ? names : undefined,
    startSfen: record.initialPosition.sfen,
    moves,
    variations: linesOf(record).slice(1),
    comments: comments.some(Boolean) ? comments : undefined,
    ending,
  }
}

/** Every line from the start up to its last allowed move, the played one first. */
function linesOf({ first, initialPosition }: Record): string[][] {
  const lines: string[][] = []
  const walk = (node: ImmutableNode, path: string[]) => {
    const { move } = node
    const line = move instanceof Move ? [...path, move.usi] : path
    if (!node.next) lines.push(line)
    for (let next = node.next; next; next = next.branch) walk(next, line)
  }
  walk(first, [])
  return lines.map((line) => line.slice(0, (firstIllegalMove(initialPosition.sfen, line) || line.length + 1) - 1))
}

const strip = (sfen: string) => sfen.split(' ').slice(0, 3).join(' ')

const bookIndex = new Map<string, { course: Course; node: JosekiNode }[]>()
const indexed = new Set<string>()
let bookVersion = -1

function grouped<T>(items: T[], keyOf: (item: T) => string) {
  const groups = new Map<string, T[]>()
  for (const item of items) {
    const group = groups.get(keyOf(item))
    if (group) group.push(item)
    else groups.set(keyOf(item), [item])
  }
  return groups
}

export function bookLookup(sfen: string) {
  if (bookVersion !== loadedCourses()) {
    bookVersion = loadedCourses()
    for (const course of COURSES) {
      if (indexed.has(course.id) || !courseLoaded(course)) continue
      indexed.add(course.id)
      const walk = (node: JosekiNode) => {
        const key = strip(node.sfen)
        const hits = bookIndex.get(key)
        if (hits) hits.push({ course, node })
        else bookIndex.set(key, [{ course, node }])
        node.branches.forEach((b) => b.child && b.kind !== 'deviation' && walk(b.child))
      }
      walk(course.root)
    }
  }
  const loaded = bookIndex.get(strip(sfen)) ?? []
  const pending = loadedBookNodes(sfen).filter((hit) => hit.book)
  if (!loaded.length && !pending.length) return []
  const ofCourse = grouped(loaded, (hit) => hit.course.id)
  const ofFile = grouped(pending, (hit) => hit.baseId)
  return COURSES.flatMap((course) =>
    courseLoaded(course) ? (ofCourse.get(course.id) ?? []) : (ofFile.get(course.baseId)?.map(({ node }) => ({ course, node })) ?? []),
  )
}

export function exportGame(start: string, lines: string[][], names: { sente?: string; gote?: string; title?: string } = {}, played?: number): string {
  const record = Record.newByUSI(`sfen ${start}`)
  if (record instanceof Error) return ''
  for (const line of lines) {
    record.goto(0)
    for (const usi of line) {
      const move = record.position.createMoveByUSI(usi)
      if (!move || !record.append(move)) break
    }
  }
  record.goto(0)
  if (names.sente) record.metadata.setStandardMetadata(RecordMetadataKey.BLACK_NAME, names.sente)
  if (names.gote) record.metadata.setStandardMetadata(RecordMetadataKey.WHITE_NAME, names.gote)
  if (names.title) record.metadata.setStandardMetadata(RecordMetadataKey.TITLE, names.title)
  if (played) record.metadata.setStandardMetadata(RecordMetadataKey.DATE, new Date(played).toLocaleDateString('ja-JP'))
  return exportKIF(record)
}
