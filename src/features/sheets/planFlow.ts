import { PieceType, Square } from 'tsshogi'
import type { Text } from '@/data/strategies'
import type { Plan, PlanBranch } from '@/utils/plans'
import { positionOf, sideColor, type Side } from '@/utils/shogi'
import { pairUp, walkThrough, type Step } from './planWalk'
import type { FlowNode, SheetBoard } from './types'

type Crop = [number, number, number, number]
type Span = [number, number]

export type ShapeStage = 'pawns' | 'rook' | 'bishop' | 'majors' | 'king' | 'gold' | 'silver' | 'generals' | 'others'
export type ShapePicture = { stage: ShapeStage; board: SheetBoard; squares: string[]; /** The plan's steps this picture shows, as indexes. */ steps: number[] }
export type PlanShape = {
  /** The finished shape, as the plan gives it. */
  whole: SheetBoard
  /** One picture for each group of pieces, in the order a beginner sets them up. Empty when the shape cannot be rebuilt from the start position. */
  pictures: ShapePicture[]
  /** The squares the pieces end on, in the same order, for one numbered picture. */
  numbered: { stage: ShapeStage; squares: string[] }[]
  /** The plan's steps that no picture shows, as indexes. */
  loose: number[]
}

const START = 'lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1'
const TYPES = [PieceType.PAWN, PieceType.ROOK, PieceType.BISHOP, PieceType.KING, PieceType.GOLD, PieceType.SILVER, PieceType.KNIGHT, PieceType.LANCE]
const GROUPS = [[PieceType.PAWN], [PieceType.ROOK, PieceType.BISHOP], [PieceType.KING], [PieceType.GOLD, PieceType.SILVER], [PieceType.KNIGHT, PieceType.LANCE]]
const SUBJECT = /(角道|歩|飛車|角|玉|金|銀|桂|香)(二枚|だけ)?[をはも]/
const NAMED: Record<string, PieceType> = {
  角道: PieceType.PAWN,
  歩: PieceType.PAWN,
  飛車: PieceType.ROOK,
  角: PieceType.BISHOP,
  玉: PieceType.KING,
  金: PieceType.GOLD,
  銀: PieceType.SILVER,
  桂: PieceType.KNIGHT,
  香: PieceType.LANCE,
}
const LETTER: Partial<Record<PieceType, string>> = {
  [PieceType.PAWN]: 'p',
  [PieceType.LANCE]: 'l',
  [PieceType.KNIGHT]: 'n',
  [PieceType.SILVER]: 's',
  [PieceType.GOLD]: 'g',
  [PieceType.BISHOP]: 'b',
  [PieceType.ROOK]: 'r',
  [PieceType.KING]: 'k',
}

const ends = (usis: string[]) =>
  usis.flatMap((usi) => [usi[1] === '*' ? null : Square.newByUSI(usi.slice(0, 2)), Square.newByUSI(usi.slice(2, 4))]).flatMap((square) => square ?? [])

const extent = (values: number[]): Span => [Math.min(...values), Math.max(...values)]

function windowOf([low, high]: Span, size: number): Span {
  const from = Math.min(9 - size + 1, Math.max(1, Math.round((low + high) / 2 - (size - 1) / 2)))
  return [from, from + size - 1]
}

const sized = ([low, high]: Span, least: number, most: number) => Math.min(9, Math.max(least, Math.min(high - low + 3, Math.max(most, high - low + 1))))

const cropOf = (files: Span, ranks: Span, side: Side): Crop =>
  side === 'gote' ? [files[0], ranks[1], files[1], ranks[0]] : [files[1], ranks[0], files[0], ranks[1]]

const within = (usi: string, files: Span, ranks: Span) =>
  ends([usi]).every((square) => square.file >= files[0] && square.file <= files[1] && square.rank >= ranks[0] && square.rank <= ranks[1])

/** The part of the board where the squares are: five or six files wide, as tall as they need. */
function frame(groups: Square[][]) {
  const spans = groups.map((squares) => ({ files: extent(squares.map(({ file }) => file)), ranks: extent(squares.map(({ rank }) => rank)) }))
  const wide = Math.max(...spans.map(({ files }) => sized(files, 5, 6)))
  const tall = Math.max(...spans.map(({ ranks }) => sized(ranks, 5, 6)))
  return spans.map(({ files, ranks }) => ({ files: windowOf(files, wide), ranks: windowOf(ranks, tall) }))
}

const CAMP: Record<Side, { files: Span; ranks: Span }> = { sente: { files: [1, 9], ranks: [1, 4] }, gote: { files: [1, 9], ranks: [6, 9] } }

function signFrame({ side, theirs, yours, look }: PlanBranch) {
  if (look === 'camp') return { seen: CAMP[side], played: frame([ends(yours)])[0] }
  if (look) {
    const [seen, played] = frame([[...look.flatMap((usi) => Square.newByUSI(usi) ?? []), ...ends(theirs.slice(0, 1))], ends(yours)])
    return { seen, played }
  }
  const squares = ends([...theirs, ...yours])
  const files = extent(squares.map((square) => square.file))
  const ranks = extent(squares.map((square) => square.rank))
  const together = !theirs.length || (files[1] - files[0] < 6 && ranks[1] - ranks[0] < 6)
  const frames = together ? frame([squares]) : frame([ends(theirs), ends(yours)])
  return { seen: frames[0], played: frames.at(-1)! }
}

export function branchBoards(branch: PlanBranch): { sign?: SheetBoard; answer: SheetBoard } {
  const { sfen, side, theirs, yours, look } = branch
  const flip = side === 'gote'
  const { seen, played } = signFrame(branch)
  const shown = ({ files, ranks }: typeof seen) => theirs.filter((usi) => within(usi, files, ranks))
  const rings = Array.isArray(look) ? look : undefined
  return {
    sign: theirs.length || look ? { sfen, flip, crop: cropOf(seen.files, seen.ranks, side), theirs: shown(seen), look: rings } : undefined,
    answer: { sfen, flip, crop: cropOf(played.files, played.ranks, side), arrows: yours, theirs: shown(played) },
  }
}

export function pocketBoard({ sfen, side, theirs, yours, look }: PlanBranch): SheetBoard {
  const rings = Array.isArray(look) ? look : []
  const [{ files, ranks }] = frame([[...rings.flatMap((usi) => Square.newByUSI(usi) ?? []), ...ends([...theirs, ...yours])]])
  return { sfen, flip: side === 'gote', crop: cropOf(files, ranks, side), arrows: yours, theirs, look: rings }
}

function stageOf(types: PieceType[]): ShapeStage {
  const has = (type: PieceType) => types.includes(type)
  if (has(PieceType.PAWN)) return 'pawns'
  if (has(PieceType.KING)) return 'king'
  if (has(PieceType.ROOK) || has(PieceType.BISHOP)) return has(PieceType.ROOK) && has(PieceType.BISHOP) ? 'majors' : has(PieceType.ROOK) ? 'rook' : 'bishop'
  if (has(PieceType.GOLD) || has(PieceType.SILVER)) return has(PieceType.GOLD) && has(PieceType.SILVER) ? 'generals' : has(PieceType.GOLD) ? 'gold' : 'silver'
  return 'others'
}

function sfenOf(pieces: Map<string, PieceType>, side: Side) {
  const rows = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((rank) =>
    [9, 8, 7, 6, 5, 4, 3, 2, 1]
      .map((file) => {
        const letter = LETTER[pieces.get(new Square(file, rank).usi)!]
        return letter ? (side === 'sente' ? letter.toUpperCase() : letter) : '1'
      })
      .join('')
      .replace(/1+/g, (run) => String(run.length)),
  )
  return `${rows.join('/')} b - 1`
}

/** How the learner's pieces get from the start position to the plan's shape, grouped the way a beginner sets them up. */
export function planShape({ build }: Pick<Plan, 'build'>): PlanShape {
  const { sfen, side, steps: told } = build
  const flip = side === 'gote'
  const color = sideColor(side)
  const own = (position: string) => {
    const { board } = positionOf(position)
    return new Map(board.listNonEmptySquares().flatMap((square) => (board.at(square)!.color === color ? [[square.usi, board.at(square)!.type] as const] : [])))
  }
  const before = own(START)
  const after = own(sfen)
  let rebuilt = [...after.values()].every((type) => LETTER[type])
  const steps = TYPES.flatMap((type): Step[] => {
    const left = [...before].filter(([usi, kind]) => kind === type && after.get(usi) !== type).map(([usi]) => Square.newByUSI(usi)!)
    const reached = [...after].filter(([usi, kind]) => kind === type && before.get(usi) !== type).map(([usi]) => Square.newByUSI(usi)!)
    if (left.length !== reached.length) rebuilt = false
    const pairs =
      type === PieceType.PAWN
        ? reached.map((to) => ({ from: left.find(({ file }) => file === to.file) ?? to, to }))
        : left.length === reached.length
          ? pairUp(left, reached)
          : reached.map((to) => ({ from: to, to }))
    return pairs.map((pair) => ({ ...pair, type }))
  })
  const grouped = (groups: PieceType[][]) => groups.map((types) => steps.filter(({ type }) => types.includes(type))).filter((group) => group.length)
  const coarse = grouped(GROUPS)
  const planned = coarse.length < 3 ? grouped(TYPES.map((type) => [type])) : coarse
  const walked = rebuilt ? walkThrough(planned, before, color) : undefined
  const moved = walked ?? planned.map((group) => group.map((step) => ({ ...step, arrows: [] })))
  const touched = moved.flat().flatMap(({ from, to, arrows }) => [from, to, ...ends(arrows)])
  const all = touched.length ? touched : [...after.keys()].map((usi) => Square.newByUSI(usi)!)
  const files = extent(all.map((square) => square.file))
  const ranks = extent(all.map((square) => square.rank))
  const span = windowOf(files, sized(files, 5, 6))
  const rows: Span = side === 'sente' ? [Math.min(ranks[0], 6), 9] : [1, Math.max(ranks[1], 4)]
  const crop = cropOf(span, rows, side)
  const numbered = moved.map((group) => ({ stage: stageOf(group.map(({ type }) => type)), squares: group.map(({ to }) => to.usi) }))
  const shown = !!walked && moved.length > 1
  const home = told.map((step) => {
    const type = NAMED[SUBJECT.exec(step.ja)?.[1] ?? '']
    return shown && type !== undefined ? moved.findIndex((group) => group.some((piece) => piece.type === type)) : -1
  })
  const now = new Map(before)
  const pictures = moved.map((group, at): ShapePicture => {
    for (const { from } of group) now.delete(from.usi)
    for (const { to, type } of group) now.set(to.usi, type)
    return {
      stage: stageOf(group.map(({ type }) => type)),
      board: { sfen: sfenOf(now, side), flip, crop, arrows: group.flatMap(({ arrows }) => arrows) },
      squares: group.map(({ to }) => to.usi),
      steps: home.flatMap((picture, step) => (picture === at ? [step] : [])),
    }
  })
  return { whole: { sfen, flip, crop }, pictures: shown ? pictures : [], numbered, loose: home.flatMap((picture, step) => (picture < 0 ? [step] : [])) }
}

export const SHAPE = 'shape'
export const SEE = 'see'
const signId = (branch: string) => `sign:${branch}`
const answerId = (branch: string) => `answer:${branch}`

/** The branch a chart node belongs to, or nothing for the shape and the question. */
export const branchOfNode = (id: string) => (id.includes(':') ? id.slice(id.indexOf(':') + 1) : undefined)

export const nodeOfBranch = signId

type Words = { shape: Text; see: Text }

/** A plan as a chart: your shape, the question, then for each sign their move joined to your answer. Without `shape` it starts with the question. */
export function planFlow({ branches, ...plan }: Plan, words: Words, shape = true) {
  const signs = branches.flatMap((branch): FlowNode[] => {
    const { sign, answer } = branchBoards(branch)
    return [
      { id: signId(branch.id), kind: 'question', text: branch.see, board: sign, next: [{ to: answerId(branch.id) }] },
      { id: answerId(branch.id), kind: 'do', text: branch.answer, board: answer, next: [] },
    ]
  })
  const start: FlowNode[] = shape ? [{ id: SHAPE, kind: 'start', text: words.shape, board: planShape(plan).whole, next: [{ to: SEE }] }] : []
  const see: FlowNode = { id: SEE, kind: 'question', text: words.see, next: branches.map(({ id, name }) => ({ label: name, to: signId(id) })) }
  return { start: shape ? SHAPE : SEE, nodes: [...start, see, ...signs] }
}
