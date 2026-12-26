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

const patterns = new Map<MoveFact, RegExp[]>()

export function isMoveReason(reason: string, key: MoveFact) {
  let tests = patterns.get(key)
  if (!tests) {
    tests = [englishFacts[key], i18n.getResource('ja', 'translation', `moveFacts.${key}`) as string].filter(Boolean).map(matcher)
    patterns.set(key, tests)
  }
  return tests.some((pattern) => pattern.test(reason))
}
