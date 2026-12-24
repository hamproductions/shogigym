import type { Label } from './analysis'
import { savedList } from './saved'
import { saveText } from './saving'
import { cardKey, getCard } from './srs'

export type Mistake = {
  id: string
  sfen: string
  played: string
  best: string
  bestPv: string[]
  label: Label
  reasons: string[]
  game: string
  ply: number
  /** A good move of the learner, asked again. The name of its trick. */
  trick?: string
}

type NewMistake = Omit<Mistake, 'id'> & { id?: string }

const KEY = 'joseki-practice:mistakes:v1'

export const AI_GAME = 'ai'
const AI_GAME_BEFORE = ['AIとの対局', 'your game vs the AI']

export const isAiGame = (game: string) => game === AI_GAME || AI_GAME_BEFORE.includes(game)

/** The same move in the same position is one mistake, whichever screen noticed it. */
export const mistakeId = ({ sfen, played }: Pick<Mistake, 'sfen' | 'played'>) => `${sfen.split(' ').slice(0, 3).join(' ')}|${played}`

const progressOf = ({ id }: Mistake) => getCard(cardKey('mistake', id))?.level ?? -1

/** Older versions stored the same mistake twice. The copy with the most progress stands for both. */
function once(mistakes: Mistake[]) {
  const kept = new Map<string, Mistake>()
  for (const mistake of mistakes) {
    const id = mistakeId(mistake)
    const first = kept.get(id)
    if (!first || progressOf(mistake) > progressOf(first)) kept.set(id, mistake)
  }
  return [...kept.values()]
}

export function loadMistakes(): Mistake[] {
  return once(savedList<Mistake>(KEY).filter(({ sfen, played }) => !!sfen && !!played))
}

export function saveMistakes(items: NewMistake[]) {
  const existing = loadMistakes()
  const merged = once([...existing, ...items.map((item) => ({ ...item, id: mistakeId(item) }))])
  if (merged.length > existing.length) saveText(KEY, JSON.stringify(merged))
  return merged.length - existing.length
}

/** Saves the mistakes and returns them as they are stored, so that an answer counts for the card the learner already has. */
export function keepMistakes(items: NewMistake[]): Mistake[] {
  saveMistakes(items)
  const stored = new Map(loadMistakes().map((mistake) => [mistakeId(mistake), mistake]))
  return once(items.map((item) => stored.get(mistakeId(item)) ?? { ...item, id: mistakeId(item) }))
}
