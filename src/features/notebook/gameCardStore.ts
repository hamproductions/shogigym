import { useSyncExternalStore } from 'react'
import type { Rule } from '@/utils/coach/rule'
import { mistakeId } from '@/utils/mistakes'
import { sharedStore } from '@/utils/sharedStore'

/** What one game taught: its biggest mistake with the line to remember. */
export type GameCard = { id: string; sfen: string; played: string; best: string; rule: Rule; at: number }

const LIMIT = 60

const usable = ({ cards }: Record<string, unknown>) => ({
  cards: Array.isArray(cards) ? (cards as GameCard[]).filter((card) => !!card?.sfen && !!card.played && !!card.best && !!card.rule) : [],
})

const store = sharedStore('joseki-practice:game-cards:v1', usable)

export function keepGameCard(card: Omit<GameCard, 'id' | 'at'>) {
  const id = mistakeId(card)
  store.change(({ cards }) => ({ cards: [{ ...card, id, at: Date.now() }, ...cards.filter((other) => other.id !== id)].slice(0, LIMIT) }))
}

export const gameCards = () => store.get().cards

export const useGameCards = () => useSyncExternalStore(store.subscribe, gameCards, gameCards)
