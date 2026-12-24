import type { Text } from '@/data/strategies'
import type { Sheet, SheetCard } from '@/features/sheets/types'
import i18n from '@/utils/i18n'
import { myCards, type MyCard, type Words } from './myCards'

export const MINE = 'mine'
export const KARUTA = 'karuta'

const spoken = (text: string): Text => ({ ja: text, en: text })

const textOf = (words: Words): Text => ('key' in words ? spoken(i18n.t(words.key, words.values)) : words)

const cardOf = ({ title, text, board }: MyCard): SheetCard => ({ title: textOf(title), text: text && textOf(text), board })

/** The learner's own cheat sheet, in the shape of all the others. */
export const mySheet = (cards = myCards()): Sheet => ({
  id: MINE,
  order: 0,
  group: 'start',
  title: spoken(i18n.t('mySheet.title')),
  remember: spoken(i18n.t('mySheet.remember')),
  blocks: [{ kind: 'cards', cards: cards.map(cardOf) }],
})
