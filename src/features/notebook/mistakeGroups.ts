import englishFacts from 'virtual:english-move-facts'
import i18n from '@/utils/i18n'
import type { Mistake } from '@/utils/mistakes'

export type Kind = 'missedMate' | 'allowsMate' | 'unprotected' | 'trade' | 'reply' | 'missedWin' | 'other'
export type MistakeGroup = { id: string; kind: Kind; items: Mistake[] }

const KINDS: [keyof typeof englishFacts, Kind][] = [
  ['missedMate', 'missedMate'],
  ['allowsMate', 'allowsMate'],
  ['leavesHanging', 'unprotected'],
  ['enPrise', 'unprotected'],
  ['canBeTaken', 'unprotected'],
  ['losesMaterial', 'trade'],
  ['strongestReply', 'reply'],
  ['bestWins', 'missedWin'],
]

const matcher = (template: string) =>
  new RegExp(
    `^${template
      .split(/\{\{.*?\}\}/)
      .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      .join('.+?')}$`,
    's',
  )

let matchers: [RegExp, Kind][] | null = null

function kindOf({ reasons }: Mistake): Kind {
  matchers ??= KINDS.flatMap(([key, kind]) =>
    [englishFacts[key], i18n.getResource('ja', 'translation', `moveFacts.${key}`) as string]
      .filter(Boolean)
      .map((template): [RegExp, Kind] => [matcher(template), kind]),
  )
  return matchers.find(([pattern]) => pattern.test(reasons[0] ?? ''))?.[1] ?? 'other'
}

export function groupMistakes(mistakes: Mistake[]): MistakeGroup[] {
  const groups = new Map<string, MistakeGroup>()
  for (const mistake of [...mistakes].reverse()) {
    const kind = kindOf(mistake)
    const id = kind === 'other' ? mistake.id : kind
    const group = groups.get(id)
    if (group) group.items.push(mistake)
    else groups.set(id, { id, kind, items: [mistake] })
  }
  return [...groups.values()]
}

const isJapanese = (text: string) => /[ぁ-ん]/.test(text.replaceAll('と', ''))

export const reasonIn = ({ reasons: [reason] }: Mistake, lang: string) => (reason && isJapanese(reason) === (lang === 'ja') ? reason : undefined)
