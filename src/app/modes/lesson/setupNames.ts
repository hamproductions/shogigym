import { STAGES, STRATEGY_PAGES, pageForSetup } from '@/data/curriculum'
import { strategyById } from '@/data/strategies'
import type { Setup } from '@/utils/model'

const AGAINST = /^(vs |対)/

export const unitOf = (setup: Setup) => (setup.id.startsWith('lesson-') ? setup.id.slice('lesson-'.length) : null)

const pageOf = (setup: Setup) => {
  const unit = unitOf(setup)
  return unit ? STRATEGY_PAGES.find((page) => page.units.includes(unit)) : pageForSetup(setup)
}

const stageOf = (setup: Setup) => {
  const unit = unitOf(setup)
  return unit ? STAGES.find((stage) => stage.units.includes(unit)) : setup.technique ? STAGES.find((stage) => stage.id === 'tesuji') : undefined
}

export function setupNames(ja: boolean) {
  const text = (value: { ja: string; en: string }) => (ja ? value.ja : value.en)
  const name = (setup: Setup) => (ja ? setup.ja : setup.name)
  const fullName = (setup: Setup) => {
    const strategy = setup.main ? strategyById(setup.main) : undefined
    const named = setup.main === 'ibisha' && !AGAINST.test(name(setup))
    return strategy && !named ? `${text(strategy)} · ${name(setup)}` : name(setup)
  }
  const homeOf = (setup: Setup) => {
    const stage = stageOf(setup)
    if (stage) return { view: `stage:${stage.id}`, label: text(stage.name) }
    const page = pageOf(setup)
    return page ? { view: `strategy:${page.id}`, label: text(page.name) } : { view: null, label: ja ? '将棋を学ぶ' : 'Learn shogi' }
  }
  return { name, fullName, homeOf }
}
