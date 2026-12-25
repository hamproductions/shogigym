import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { Input } from '@/components/ui'
import { Muted } from '@/app/panels/panels.styles'
import { STRATEGY_PAGES } from '@/data/curriculum'
import { TUTORIALS } from '@/data/tutorials'
import { PageCard, ResultCard, TutorialCard } from './EntryCards'
import { matchScore } from './names'
import type { Library } from './useLibrary'

const SHOWN = 30

export function SearchField({ library: { ja }, value, onChange }: { library: Library; value: string; onChange: (value: string) => void }) {
  const { t } = useTranslation()
  return (
    <Input
      mt="2"
      minH="11"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={ja ? '戦法、手筋、囲い、ルールを検索' : 'Search strategies, tactics, castles, rules…'}
      aria-label={t('picker.searchLessons')}
    />
  )
}

type SearchResultsProps = { library: Library; query: string; onSetup: (id: string) => void; onPage: (id: string) => void }

export function SearchResults({ library, query, onSetup, onPage }: SearchResultsProps) {
  const { ja, all, matches, tutorialEntry } = library
  const tutorials = TUTORIALS.filter(({ name }) => matches(name, query)).flatMap((tutorial) => {
    const entry = tutorialEntry(tutorial)
    return entry ? [{ tutorial, entry }] : []
  })
  const known = new Set(tutorials.map(({ entry }) => entry.setup.id))
  const ranked = all
    .filter(({ setup }) => !known.has(setup.id))
    .map((entry) => ({ entry, score: matchScore(entry, query) + Math.min(entry.courses.length, 5) }))
    .filter(({ score }) => score >= 30)
    .sort((a, b) => b.score - a.score)
  const pages = STRATEGY_PAGES.filter(({ name }) => matches(name, query))
  const count = ranked.length + tutorials.length
  return (
    <>
      {pages.map((page) => (
        <PageCard key={page.id} library={library} page={page} onOpen={onPage} />
      ))}
      {tutorials.map(({ tutorial, entry }) => (
        <TutorialCard key={`${entry.setup.id}-${tutorial.name.ja}`} library={library} entry={entry} label={tutorial.name} onOpen={onSetup} />
      ))}
      <styled.p data-spaced m="{spacing.1} 0" color="fg.muted" fontSize="xs">
        {ja ? `${count}件のレッスン` : `${count} ${count === 1 ? 'lesson' : 'lessons'}`}
      </styled.p>
      {ranked.slice(0, SHOWN).map(({ entry }) => (
        <ResultCard key={entry.setup.id} library={library} entry={entry} query={query} onOpen={onSetup} />
      ))}
      {count === 0 && pages.length === 0 && <Muted mt="2">{ja ? '見つかりませんでした。' : 'Nothing found.'}</Muted>}
    </>
  )
}
