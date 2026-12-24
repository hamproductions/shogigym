import type { Square } from 'tsshogi'
import { getSettings } from '@/appearance/settings'
import { practiceDate } from '@/app/daily'
import type { BranchItem } from '@/app/modes/drill/cards'
import { pageForMain } from '@/data/curriculum'
import { sfenAfter } from '@/utils/notation'
import { looksLike, tellingSquares } from '@/utils/planSigns'
import { loadPlan, loadedPlan, type Plan, type PlanBranch, type PlanRun } from '@/utils/plans'
import { colorSide, positionOf } from '@/utils/shogi'
import { LADDER, cardKey, cardStore, getCard, isDueCard, record, recordWhenDue, type Card } from '@/utils/srs'

export type BranchCard = { plan: Plan; branch: PlanBranch & { run: PlanRun }; choices: PlanBranch[]; start: string; moves: string[]; sfen: string }

const PREFIX = cardKey('branch', '')
const CHOICES = 3
export const ROUND = 4

export const branchKey = (plan: string, branch: string) => cardKey('branch', `${plan}:${branch}`)

const placeOf = ({ key }: Card) => key.slice(PREFIX.length).split(':') as [string, string]
export const branchCards = () => Object.values(cardStore()).filter(({ key }) => key.startsWith(PREFIX))

/** A branch gets its colour with the first right answer and keeps it. */
export function branchKnown(plan: string, branch: string) {
  const card = getCard(branchKey(plan, branch))
  return !!card && card.reviews > card.mistakes
}

/** The first right answer always counts, because the chart gets its colour from it. */
export function rememberBranch({ plan, branch }: BranchCard, right: boolean) {
  const key = branchKey(plan.id, branch.id)
  if (right && !branchKnown(plan.id, branch.id)) record(key, right)
  else recordWhenDue(key, right)
}

type Asked = BranchCard['branch']
export const askedBranches = ({ branches }: Pick<Plan, 'branches'>) => branches.filter((branch): branch is Asked => !!branch.run)

const steps = (a: Square, b: Square) => Math.max(Math.abs(a.file - b.file), Math.abs(a.rank - b.rank))

/** What to look at after a wrong pick: the opponent's pieces of the sign, where they stand now. */
export function tellingNow({ branch, sfen }: BranchCard) {
  const theirs = (at: string) => {
    const { board } = positionOf(at)
    return board
      .listNonEmptySquares()
      .flatMap((square) => (colorSide(board.at(square)!.color) === branch.side ? [] : [{ square, type: board.at(square)!.type }]))
  }
  const before = theirs(branch.sfen)
  const now = theirs(sfen)
  const found = tellingSquares(branch).flatMap((usi) => {
    const piece = before.find(({ square }) => square.usi === usi)
    if (!piece) return []
    const [nearest] = now.filter(({ type }) => type === piece.type).toSorted((a, b) => steps(a.square, piece.square) - steps(b.square, piece.square))
    return nearest ? [nearest.square.usi] : []
  })
  return [...new Set(found)]
}

function choicesOf({ id, branches }: Plan, branch: Asked, sfen: string) {
  const others = branches.filter((other) => other !== branch && !looksLike(other, sfen, branch.side))
  const turn = branches.indexOf(branch) + (getCard(branchKey(id, branch.id))?.reviews ?? 0)
  const picked = Array.from({ length: Math.min(CHOICES - 1, others.length) }, (_, i) => others[(turn + i * Math.ceil(others.length / 2)) % others.length])
  return branches.filter((entry) => entry === branch || picked.includes(entry))
}

export function cardFor(plan: Plan, branch: Asked): BranchCard {
  const { start, moves } = branch.run
  const sfen = sfenAfter(start, moves)
  return { plan, branch, choices: choicesOf(plan, branch, sfen), start, moves, sfen }
}

export const branchItem = (card: BranchCard): BranchItem => ({ ...card, kind: 'branch', key: branchKey(card.plan.id, card.branch.id) })

const need = (plan: string) => (a: Asked, b: Asked) => {
  const [one, other] = [a, b].map(({ id }) => getCard(branchKey(plan, id)))
  return Number(!!one) - Number(!!other) || (one?.due ?? 0) - (other?.due ?? 0)
}

/** The next branches of one chart: the ones without a colour first, then the ones seen longest ago. */
export const chartRound = (id: string): BranchCard[] => {
  const plan = loadedPlan(id)
  if (!plan) return []
  const asked = askedBranches(plan)
  return asked
    .toSorted(need(id))
    .slice(0, ROUND)
    .map((branch) => cardFor(plan, branch))
}

const ownPlan = () => pageForMain(getSettings().mainStrategy)?.id
const seenAt = ({ level, due }: Card) => due - LADDER[level - 1]

/** Once a day a started chart asks for one more of its branches. */
function newToday(now: number): BranchCard[] {
  const plan = loadedPlan(ownPlan() ?? '')
  const cards = branchCards()
  if (!plan || !cards.some((card) => placeOf(card)[0] === plan.id)) return []
  const today = practiceDate(now).toDateString()
  if (cards.some((card) => practiceDate(seenAt(card)).toDateString() === today)) return []
  return askedBranches(plan)
    .filter(({ id }) => !getCard(branchKey(plan.id, id)))
    .slice(0, 1)
    .map((branch) => cardFor(plan, branch))
}

const due = (now: number) => branchCards().filter((card) => isDueCard(card, now))

export function dueBranches(now: number): BranchCard[] {
  const again = due(now).flatMap((card) => {
    const [id, branchId] = placeOf(card)
    const plan = loadedPlan(id)
    const branch = plan && askedBranches(plan).find((entry) => entry.id === branchId)
    return plan && branch ? [cardFor(plan, branch)] : []
  })
  return [...again, ...newToday(now)]
}

export function loadBranches(now = Date.now()) {
  if (!branchCards().length) return Promise.resolve()
  return Promise.all([...new Set([...due(now).map((card) => placeOf(card)[0]), ownPlan() ?? ''])].filter(Boolean).map(loadPlan))
}
