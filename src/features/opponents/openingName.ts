import { strategyById } from '@/data/strategies'
import { aiStrategyId } from '@/utils/book'
import i18n from '@/utils/i18n'

export function openingName(aiStrategy: string) {
  const strategy = strategyById(aiStrategyId(aiStrategy))
  return strategy && (i18n.language === 'ja' ? strategy.ja : strategy.en)
}
