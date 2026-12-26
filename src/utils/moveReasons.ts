import englishFacts from 'virtual:english-move-facts'
import i18n from './i18n'

export type MoveFact = keyof typeof englishFacts

const matcher = (template: string) =>
  new RegExp(
    `^${template
      .split(/\{\{.*?\}\}/)
      .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      .join('.+?')}$`,
    's',
  )

const earlier: Partial<Record<MoveFact, string[]>> = {
  enPrise: ['The {{piece}} you moved is left en prise on {{square}}', '動かした{{piece}}が{{square}}でタダで取られる形です'],
  missedMate: ['Missed a forced mate in {{count}}: {{line}}', '{{count}}手詰めを逃しました：{{line}}', 'エンジンが見つけた{{count}}手詰めの手順：{{line}}'],
  allowsMate: ['相手に{{count}}手詰めを許します：{{line}}'],
}

const patterns = new Map<MoveFact, RegExp[]>()

export function isMoveReason(reason: string, key: MoveFact) {
  let tests = patterns.get(key)
  if (!tests) {
    tests = [englishFacts[key], i18n.getResource('ja', 'translation', `moveFacts.${key}`) as string, ...(earlier[key] ?? [])].filter(Boolean).map(matcher)
    patterns.set(key, tests)
  }
  return tests.some((pattern) => pattern.test(reason))
}
