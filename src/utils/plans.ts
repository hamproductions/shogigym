import { useEffect, useState } from 'react'
import { STRATEGY_PAGES, pageForMain } from '@/data/curriculum'
import type { Text } from '@/data/strategies'
import { PieceType, Square, type ImmutableBoard } from 'tsshogi'
import { colorSide, positionOf, type Side } from './shogi'

export type PlanPosition = { sfen: string; side: Side }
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
  practise: string
  lead?: string[]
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

export function usePlan(id: string | undefined) {
  const [, refresh] = useState(0)
  useEffect(() => {
    if (!id || loaded.has(id)) return
    let live = true
    fileOf(id)?.().then(
      (plan) => {
        loaded.set(id, plan)
        if (live) refresh((version) => version + 1)
      },
      (error) => console.warn('game plan not loaded', error),
    )
    return () => {
      live = false
    }
  }, [id])
  return id ? loaded.get(id) : undefined
}

const OPENING = 20
const RANGED: Record<number, string> = { 5: 'nakabisha', 6: 'shikenbisha', 7: 'sankenbisha', 8: 'mukaibisha' }
const RANGED_NAME = /^(?!右四間).*(四間|三間|中|向かい|振り)飛車/
const WITHOUT_RANGED_ANSWER = ['yokofudori', 'kakukoukan']
const STATIC_SHAPES: [string, RegExp][] = [
  ['migigyoku', /右玉/],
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
  ['migigyoku', /右玉/],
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

function shows(sign: string, sfen: string, side: Side) {
  const [type, usi] = sign.split('@')
  const seen = Square.newByUSI(usi)!
  const piece = positionOf(sfen).board.at(side === 'sente' ? seen : seen.opposite)
  return piece?.type === type && colorSide(piece.color) !== side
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
