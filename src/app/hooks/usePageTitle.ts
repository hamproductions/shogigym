import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router'
import type { Mode } from '@/app/types'
import { strategyById } from '@/data/strategies'
import { spellMarks } from '@/utils/notation'
import { useRouteParams } from './useRouteParams'

const NAMES: Partial<Record<Mode, string>> = { spar: 'nav.vsAi', view: 'nav.watch', analyze: 'nav.games', lesson: 'nav.learn' }

/** The prerendered titles are English for search engines; the open app names its page in the language of the learner. */
export function usePageTitle(mode: Mode, lessonTitle?: string) {
  const { t, i18n } = useTranslation()
  const { pathname } = useLocation()
  const { main } = useRouteParams()
  const strategy = mode === 'lesson' && main ? strategyById(main) : undefined
  const name = lessonTitle ?? (strategy ? (i18n.language === 'ja' ? strategy.ja : strategy.en) : t(NAMES[mode] ?? `modes.${mode}.name`))
  const title = `${spellMarks(name, i18n.language)} · ${t('access.site')}`
  useEffect(() => {
    document.title = title
  }, [title, pathname])
}
