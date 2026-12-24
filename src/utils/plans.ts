import { useEffect, useState } from 'react'
import { STRATEGY_PAGES, pageForMain } from '@/data/curriculum'
import type { Text } from '@/data/strategies'
import { PieceType, Square, type ImmutableBoard } from 'tsshogi'
import { localizeEnglish } from './notation'
import { shows } from './planSigns'
import { applyUsi, colorSide, positionOf, sideColor, type Side } from './shogi'

export type PlanPosition = { sfen: string; side: Side }
/** The last moves before the learner plays the answer of a branch in a real line. */
export type PlanRun = { start: string; moves: string[]; answer: string }
export type PlanBranch = PlanPosition & {
  id: string
  see: Text
  name: Text
  coming: Text
  answer: Text
  why: Text
  theirs: string[]
  yours: string[]
  detect: string[]
  sign?: string[]
  look?: string[] | 'camp'
  practise: string
  lead?: string[]
  learn?: string
  rival?: string
  run?: PlanRun
}
export type Plan = {
  id: string
  goal: Text
  insight: Text
  build: PlanPosition & { steps: Text[] }
  branches: PlanBranch[]
  mistakes: { do: Text; instead: Text; because: Text }[]
}

const files = import.meta.glob<Plan>('../data/plans/*.json', { import: 'default' })
const loaded = new Map<string, Plan>()
const fileOf = (id: string) => files[`../data/plans/${id}.json`]

const loading = new Map<string, Promise<unknown>>()
const failed = new Set<string>()

export const loadedPlan = (id: string) => loaded.get(id)

export function loadPlan(id: string) {
  const known = loading.get(id)
  if (known) return known
  const request = (fileOf(id)?.() ?? Promise.resolve(undefined)).then(
    (plan) => {
      failed.delete(id)
      if (plan) loaded.set(id, localizeEnglish(plan))
    },
    (error) => {
      loading.delete(id)
      failed.add(id)
      console.warn('game plan not loaded', error)
    },
  )
  loading.set(id, request)
  return request
}

export function usePlanState(id: string | undefined) {
  const [, refresh] = useState(0)
  const [attempt, setAttempt] = useState(0)
  const plan = id ? loaded.get(id) : undefined
  useEffect(() => {
    if (!id || plan) return
    let live = true
    void loadPlan(id).then(() => live && refresh((version) => version + 1))
    return () => {
      live = false
    }
  }, [id, plan, attempt])
  const retry = () => {
    if (id) failed.delete(id)
    setAttempt((count) => count + 1)
  }
  return { plan, failed: !!id && !plan && failed.has(id), retry }
}

export const usePlan = (id: string | undefined) => usePlanState(id).plan

const OPENING = 20
const RANGED: Record<number, string> = { 5: 'nakabisha', 6: 'shikenbisha', 7: 'sankenbisha', 8: 'mukaibisha' }
const RANGED_NAME = /^(?!右四間).*(四間|三間|中|向かい|振り)飛車/
const WITHOUT_RANGED_ANSWER = ['yokofudori', 'kakukoukan']
const STATIC_SHAPES: [string, RegExp][] = [
  ['migigyoku', /.右玉/],
  ['kakugawari', /角換わり/],
  ['aigakari', /相掛かり|ひねり飛車|塚田スペシャル/],
  ['yokofudori', /横歩取り|空中戦法|青野流|勇気流/],
  ['migishiken', /^右四間飛車/],
  ['gangi', /雁木/],
  ['ureshino', /嬉野流|鳥刺し/],
  ['kishu', /鬼殺し|筋違い角|アヒル|パックマン/],
  ['yagura', /^(?!ウソ|右|無責任|ムリヤリ).+矢倉|^矢倉.|脇システム|雀刺し/],
]
const AGAINST_RANGED: [string, RegExp][] = [
  ['kishu', /鬼殺し|筋違い角|アヒル/],
  ['ureshino', /嬉野流|鳥刺し/],
  ['migishiken', /^右四間飛車/],
  ['migigyoku', /.右玉/],
  ['bougin', /棒銀/],
  ['taifuri', /早仕掛け|急戦|定跡|ポンポン桂|超速|丸山ワクチン|居飛車穴熊|左美濃|天守閣|ミレニアム|エルモ/],
]

type Shape = { name: string; ply: number }

function boardShape(sfens: string[], side: Side) {
  const opening = sfens.slice(0, OPENING + 1).map((sfen) => positionOf(sfen).board)
  const own = (file: number, rank: number, by = side) => (by === 'sente' ? new Square(file, rank) : new Square(file, rank).opposite)
  const at = (board: ImmutableBoard, type: PieceType, file: number, rank: number) => {
    const piece = board.at(own(file, rank))
    return piece?.type === type && colorSide(piece.color) === side
  }
  const rookFile = (by: Side) =>
    opening.reduce((file, board) => {
      const seen = [8, 9].flatMap((rank) => [1, 2, 3, 4, 5, 6, 7, 8, 9].map((column) => [column, rank]))
      const rook = seen.find(([column, rank]) => {
        const piece = board.at(own(column, rank, by))
        return piece?.type === PieceType.ROOK && colorSide(piece.color) === by
      })
      return rook?.[0] ?? file
    }, 2)
  const now = opening.at(-1)!
  const file = rookFile(side)
  return {
    file,
    theirFile: rookFile(side === 'sente' ? 'gote' : 'sente'),
    committed: sfens.length > OPENING || ![6, 7].some((rank) => at(now, PieceType.PAWN, 2, rank)),
    closed: opening.some(
      (board) => at(board, PieceType.PAWN, 6, 6) && [7, 8, 9].some((rank) => [6, 7, 8].some((column) => at(board, PieceType.BISHOP, column, rank))),
    ),
    ishida: opening.some((board) => at(board, PieceType.PAWN, 7, 5)),
    fujii: file === 6 && opening.some((board) => at(board, PieceType.KING, 5, 9) && at(board, PieceType.SILVER, 4, 7) && at(board, PieceType.PAWN, 6, 6)),
    sidePawn: opening.some((board) => at(board, PieceType.ROOK, 3, 4)),
  }
}

function rangedPlan(shapes: Shape[], main: string | undefined, board: ReturnType<typeof boardShape>) {
  const { file, theirFile, closed, ishida, fujii } = board
  const base = RANGED[file]
  const early = (names: RegExp) => shapes.some(({ name, ply }) => ply <= OPENING && names.test(name))
  const surprise = early(/鬼殺し|筋違い角/)
  const traded = !closed && early(/角交換振り飛車|角道オープン|ダイレクト|逆棒銀|レグスペ/)
  const agrees =
    main === base ||
    (main === 'ishida' && (file === 7 || (file === 6 && ishida))) ||
    (main === 'kakukoukan' && !closed && base !== 'nakabisha') ||
    (main === 'kishu' && surprise)
  if (theirFile >= 5) return agrees && !WITHOUT_RANGED_ANSWER.includes(main!) ? main : surprise ? 'kishu' : 'aifuri'
  if (fujii) return 'fujii'
  if (agrees) return main
  return surprise ? 'kishu' : ishida && file === 7 ? 'ishida' : traded ? 'kakukoukan' : base
}

function staticPlan(shapes: Shape[], main: string | undefined, board: ReturnType<typeof boardShape>, general: boolean) {
  const latest = (pages: [string, RegExp][]) => {
    const seen = shapes.flatMap(
      ({ name, ply }) => (name === '角交換' && ply <= OPENING ? 'kakugawari' : pages.find(([, names]) => names.test(name))?.[0]) ?? [],
    )
    const found = seen.filter((page) => pages.some(([known]) => known === page) && !(page === 'yagura' && seen.includes('kakugawari')))
    return found.includes(main!) ? main : found.at(-1)
  }
  const wing = STRATEGY_PAGES.find((page) => page.id === main)?.wing
  if (board.sidePawn) return 'yokofudori'
  if (board.theirFile >= 5) {
    const keeps = main && wing === 'ibisha' && !general && !WITHOUT_RANGED_ANSWER.includes(main)
    return latest(AGAINST_RANGED) ?? (keeps ? main : 'taifuri')
  }
  const kept = wing !== 'furibisha' && main !== 'taifuri' ? main : undefined
  const named = (part: string) => shapes.some(({ name }) => name.includes(part))
  if (kept === 'bougin' && named('棒銀')) return kept
  return latest(STATIC_SHAPES) ?? kept ?? (named('矢倉') ? 'yagura' : pageForMain('ibisha')?.id)
}

export function planFor(shapes: Shape[], sfens: string[], side: Side, main: string) {
  const page = pageForMain(main)
  const board = boardShape(sfens, side)
  if (board.file >= 5) return rangedPlan(shapes, page?.id, board)
  if (page?.wing === 'furibisha' && !board.committed) return page.id
  return staticPlan(shapes, page?.id, board, main === 'ibisha')
}

const turnedTo = (sfen: string, side: Side) => sfen.replace(/ [bw] /, side === 'sente' ? ' b ' : ' w ')

function canPlayNow({ sfen: from, side: told, yours: [usi] }: PlanBranch, sfen: string, side: Side) {
  const [start, end] = [usi.slice(0, 2), usi.slice(2, 4)].map((square) => Square.newByUSI(square))
  if (!start || !end) return false
  const [here, there] = told === side ? [start, end] : [start.opposite, end.opposite]
  const piece = positionOf(sfen).board.at(here)
  if (piece?.color !== sideColor(side) || piece.type !== positionOf(from).board.at(start)?.type) return false
  return !!applyUsi(turnedTo(sfen, side), `${here.usi}${there.usi}${usi.slice(4)}`)
}

/** The advice for an opponent who shows no known shape. Only for plans that recognise all their other branches, and only while its first move fits the board. */
export function quietFor({ branches }: Plan, sfen: string, side: Side) {
  const unseen = branches.filter(({ detect, sign }) => !detect.length && !sign)
  return unseen.length === 1 && canPlayNow(unseen[0], sfen, side) ? unseen[0] : undefined
}

export function branchFor(plan: Plan, shapes: Shape[], sfens: string[], side: Side) {
  const names = shapes.filter(({ name, ply }) => ply <= OPENING || !RANGED_NAME.test(name)).map(({ name }) => name)
  const named = plan.branches.find((branch) => branch.detect.some((name) => names.includes(name)))
  if (named) return named
  const signed = plan.branches.filter((branch) => branch.sign)
  for (const sfen of signed.length ? sfens.toReversed() : []) {
    const seen = signed.find((branch) => branch.sign!.every((sign) => shows(sign, sfen, side)))
    if (seen) return seen
  }
  return undefined
}
