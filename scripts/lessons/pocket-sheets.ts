import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { Color, Position } from 'tsshogi'
import type { Sheet, SheetBoard, SheetCard } from '../../src/features/sheets/types'
import { pocketBoard, planShape, type ShapeStage } from '../../src/features/sheets/planFlow'
import type { Plan } from '../../src/utils/plans'
import { applyUsi } from '../../src/utils/shogi'
import type { Text } from './unit'

export type Pocket = { order: number; title: Text; remember: Text; signs: { branch: string; title: Text; text: Text }[] }
type Source = Plan & { pocket?: Pocket }

const PLANS = 'data/plans'
const BUILT = 'src/data/plans'
const ID = /^pocket-/
const WORDS: Record<'done' | 'build' | 'signs' | 'ask', Text> = {
  done: { ja: '完成した形', en: 'The finished shape' },
  build: { ja: 'この形を作る', en: 'Build this shape' },
  signs: { ja: 'これが見えたら、こう指す', en: 'See this? Play this' },
  ask: { ja: '相手の形を見て、作戦どおりの一手を指そう。', en: 'Look at their shape and play the move of your plan.' },
}

const read = <T>(file: string): T => JSON.parse(readFileSync(file, 'utf8')) as T
const flow = read<Record<'ja' | 'en', { flow: { stage: Record<ShapeStage, string> } }>>('src/locales/parts/flow.json')
const stageName = (stage: ShapeStage): Text => ({ ja: flow.ja.flow.stage[stage], en: flow.en.flow.stage[stage] })

const joined = (steps: Text[]): Text | undefined =>
  steps.length ? { ja: steps.map(({ ja }) => ja).join('。') + '。', en: steps.map(({ en }) => en).join('. ') + '.' } : undefined

export const isPocket = (id: string) => ID.test(id)

export const pocketIds = () =>
  readdirSync(PLANS)
    .filter((file) => file.endsWith('.json') && read<Source>(`${PLANS}/${file}`).pocket)
    .map((file) => `pocket-${file.slice(0, -5)}`)

const START = 'lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1'
const pieces = (sfen: string, side: 'b' | 'w') =>
  Position.newBySFEN(sfen)!
    .board.listNonEmptySquares()
    .flatMap((square) => {
      const { type, color } = Position.newBySFEN(sfen)!.board.at(square)!
      return color === (side === 'b' ? Color.BLACK : Color.WHITE) ? [`${type}@${square.usi}`] : []
    })
    .toSorted()
    .join(' ')
export function setupFaults({ blocks: [setup] }: Sheet) {
  if (setup.kind !== 'cards') return ['no setup pictures']
  const [{ board: whole }, ...steps] = setup.cards
  const side = whole!.flip ? 'w' : 'b'
  let at = START.replace(' b ', ` ${side} `)
  const faults = steps.flatMap(({ title, text, board }) => {
    if (!text) return [`${title.en}: no step of the plan tells what this picture shows`]
    for (const usi of board!.arrows ?? []) {
      const next = applyUsi(at, usi)
      if (!next) return [`${title.en}: ${usi} is not legal`]
      at = next.replace(/ [bw] /, ` ${side} `)
    }
    return pieces(at, side) === pieces(board!.sfen, side) ? [] : [`${title.en}: the arrows do not end in the picture`]
  })
  return pieces(at, side) === pieces(whole!.sfen, side) ? faults : [...faults, 'the steps do not end in the finished shape']
}
export const singleMoves = (sheet: Sheet): Sheet => ({
  ...sheet,
  blocks: sheet.blocks.map((block) =>
    block.kind === 'cards'
      ? {
          ...block,
          cards: block.cards.map((card) =>
            card.board ? { ...card, board: { ...card.board, theirs: undefined, arrows: card.board.answer ? [card.board.answer] : undefined } } : card,
          ),
        }
      : block,
  ),
})

export function pocketSheet(id: string): Sheet {
  const name = id.replace(ID, '')
  const { pocket, branches: told } = read<Source>(`${PLANS}/${name}.json`)
  if (!pocket) throw new Error(`data/plans/${name}.json has no pocket`)
  if (!existsSync(`${BUILT}/${name}.json`)) throw new Error('run build-plans.ts first')
  const plan = read<Plan>(`${BUILT}/${name}.json`)
  const { whole, pictures } = planShape(plan)
  const steps = pictures.map(({ stage, board, steps: at }): SheetCard => ({
    title: stageName(stage),
    text: joined(at.map((step) => plan.build.steps[step])),
    board,
  }))
  const signs = pocket.signs.map(({ branch: wanted, title, text }): SheetCard => {
    const branch = plan.branches.find((entry) => entry.id === wanted)
    if (!branch) throw new Error(`no branch ${wanted} in ${name}`)
    const turn = Position.newBySFEN(branch.sfen)!.color === (branch.side === 'sente' ? Color.BLACK : Color.WHITE)
    const board: SheetBoard = pocketBoard(branch)
    return { title, text, ask: WORDS.ask, board: turn ? { ...board, answer: branch.yours[0] } : board }
  })
  const practise = told.find(({ id: branch }) => branch === pocket.signs[0].branch)!.practise
  return {
    id,
    order: pocket.order,
    group: 'openings',
    title: pocket.title,
    remember: pocket.remember,
    blocks: [
      { kind: 'cards', title: WORDS.build, cards: [{ title: WORDS.done, board: whole }, ...steps] },
      { kind: 'cards', title: WORDS.signs, cards: signs },
    ],
    links: [{ kind: 'course', id: practise, label: { ja: '一つ目の形を練習する', en: 'Practice the first one' } }],
  }
}
