import { isMoveReason, type MoveFact } from '@/utils/moveReasons'
import type { Mistake } from '@/utils/mistakes'

export type Kind = 'missedMate' | 'allowsMate' | 'unprotected' | 'trade' | 'reply' | 'missedWin' | 'other'
export type MistakeGroup = { id: string; kind: Kind; items: Mistake[] }

const KINDS: [MoveFact, Kind][] = [
  ['missedMate', 'missedMate'],
  ['allowsMate', 'allowsMate'],
  ['leavesHanging', 'unprotected'],
  ['enPrise', 'unprotected'],
  ['canBeTaken', 'unprotected'],
  ['losesMaterial', 'trade'],
  ['strongestReply', 'reply'],
  ['bestWins', 'missedWin'],
]

function kindOf({ reasons }: Mistake): Kind {
  return KINDS.find(([key]) => isMoveReason(reasons[0] ?? '', key))?.[1] ?? 'other'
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
