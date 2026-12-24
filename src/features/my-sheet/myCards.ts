import { useSyncExternalStore } from 'react'
import type { Text } from '@/data/strategies'
import type { SheetBoard } from '@/features/sheets/types'
import { sharedStore } from '@/utils/sharedStore'

/** Words that are in the text files are kept as their key, so the card follows the language. */
export type Words = Text | { key: string; values?: Record<string, string | number> }
export type MyCard = { id: string; title: Words; text?: Words; board: SheetBoard }

export const LIMIT = 6

const usable = ({ cards }: Record<string, unknown>) => ({
  cards: Array.isArray(cards) ? (cards as MyCard[]).filter((card) => !!card?.id && !!card.title && !!card.board?.sfen).slice(0, LIMIT) : [],
})

const store = sharedStore('joseki-practice:my-sheet:v1', usable)

export const myCards = () => store.get().cards

export const useMyCards = () => useSyncExternalStore(store.subscribe, myCards, myCards)

export const putCard = (card: MyCard) => store.change(({ cards }) => ({ cards: [...cards.filter(({ id }) => id !== card.id), card].slice(-LIMIT) }))

export const dropCard = (id: string) => store.change(({ cards }) => ({ cards: cards.filter((card) => card.id !== id) }))

export const swapCard = (out: string, card: MyCard) => store.change(({ cards }) => ({ cards: cards.map((old) => (old.id === out ? card : old)) }))
