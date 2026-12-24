import type { Text } from '@/data/strategies'

export type SheetBoard = {
  sfen: string
  crop?: [number, number, number, number]
  arrows?: string[]
  theirs?: string[]
  dots?: string[]
  good?: string[]
  bad?: string[]
  look?: string[]
  flip?: boolean
  answer?: string
  also?: string[]
}

export type SheetCard = { title: Text; text?: Text; board?: SheetBoard; tone?: 'good' | 'bad'; ask?: Text }

export type SheetLinkKind = 'lesson' | 'course' | 'tesuji' | 'tsume' | 'sheet'

export type FlowLink = { kind: SheetLinkKind; id: string }

export type FlowNode = {
  id: string
  kind: 'start' | 'question' | 'do' | 'stop'
  text: Text
  board?: SheetBoard
  link?: FlowLink
  next: { label?: Text; to: string }[]
}

export type SheetBlock =
  | { kind: 'cards'; title?: Text; cards: SheetCard[] }
  | { kind: 'pairs'; title?: Text; pairs: { good: SheetCard; bad: SheetCard }[] }
  | { kind: 'ladder'; title?: Text; items: { piece: string; value: number; text?: Text }[] }
  | { kind: 'flow'; title?: Text; start: string; nodes: FlowNode[] }

export type SheetGroup = 'start' | 'tactics' | 'mates' | 'castles' | 'openings'

export type SheetLink = FlowLink & { label: Text }

export type Sheet = { id: string; order: number; group: SheetGroup; title: Text; remember: Text; blocks: SheetBlock[]; links?: SheetLink[] }

export type SheetEntry = Pick<Sheet, 'id' | 'order' | 'group' | 'title' | 'remember'> & { cover?: SheetBoard; recall?: number }
