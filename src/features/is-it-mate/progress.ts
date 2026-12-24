import { sharedStore } from '@/utils/sharedStore'
import { cardKey, cardStore, getCard, isDueCard, recordWhenDue, type Card } from '@/utils/srs'
import { allChecks, checkById, type Check } from './positions'

export const ROUND = 6
const AGAIN = 2
const PREFIX = cardKey('mate-check', '')

const store = sharedStore('joseki-practice:is-it-mate:v1', ({ seen }) => ({ seen: Array.isArray(seen) ? (seen as string[]) : [] }))

export const checkKey = (id: string) => cardKey('mate-check', id)

export function rememberCheck(id: string, right: boolean) {
  const key = checkKey(id)
  if (!right || getCard(key)) recordWhenDue(key, right)
}

export const markPlayed = (id: string) => store.change(({ seen }) => ({ seen: [...seen.filter((other) => other !== id), id] }))

const idOf = ({ key }: Card) => key.slice(PREFIX.length)

/** Cards of positions that a newer version no longer has do not count. */
export const checkCards = () => Object.values(cardStore()).filter((card) => card.key.startsWith(PREFIX) && (!allChecks().length || !!checkById(idOf(card))))

const missed = (keep: (card: Card) => boolean) =>
  checkCards()
    .filter(keep)
    .sort((a, b) => a.due - b.due)
    .map(idOf)

export const countChecks = (now: number) => missed((card) => isDueCard(card, now)).length

export const dueChecks = (now: number) => missed((card) => isDueCard(card, now)).flatMap((id) => checkById(id) ?? [])

/** Missed ones first, then the ones never seen in their order, then the ones seen longest ago. */
export function nextRound(now = Date.now()): Check[] {
  const { seen } = store.get()
  const all = allChecks()
  const fresh = all.filter(({ id }) => !seen.includes(id))
  const old = seen.flatMap((id) => checkById(id) ?? [])
  return [...new Set([...dueChecks(now).slice(0, AGAIN), ...fresh, ...old])].slice(0, ROUND)
}
