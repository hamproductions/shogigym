import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, styled } from 'styled-system/jsx'
import { hasOwnRules } from '@/app/modes/lesson/finish/smallGames'
import { gameRole, loadGames, resultOf } from '@/app/games'
import { useBatchRate } from '@/app/hooks/useBatchRate'
import { cachedReview, useReviewVersion } from '@/app/memory'
import { Dialog, DialogHeader } from '@/app/ui/Dialog'
import { Tabs } from '@/app/ui/Tabs'
import { useTabPanel } from '@/app/ui/useTabPanel'
import { Text } from '@/components/ui'
import type { FixRoute } from '@/utils/coach/topics'
import { useEngineSupported } from '@/utils/engine'
import { buildInsights, type InsightGame, type Insights } from '@/utils/insights'
import { mistakeId, type Mistake } from '@/utils/mistakes'
import { spellMarks } from '@/utils/notation'
import { Repeated } from './insights/Repeated'
import { Skills } from './insights/Skills'
import { Suggestions } from './insights/Suggestions'
import { ReportBar, ReportBarFill } from './report.styles'

const SHORTEST = 4
const ENOUGH_READ = 0.9
const TABS = ['fix', 'skills', 'recurring'] as const

type InsightTab = (typeof TABS)[number]

type Props = {
  onClose: () => void
  onPractice: (items: Mistake[]) => void
  onRoute: (route: FixRoute) => void
  onLesson: (topicId: string) => void
}

const repeatedMistakes = ({ recurring }: Insights): Mistake[] =>
  recurring.map(({ sfen, ply, best, example: { usi, review } }) => ({
    id: mistakeId({ sfen, played: usi }),
    sfen,
    played: usi,
    best,
    bestPv: review.best.pv,
    label: review.label,
    reasons: review.reasons,
    game: '',
    ply,
  }))

function Reading({ rated, total }: Insights['coverage']) {
  const { t } = useTranslation()
  return (
    <Box pb="4" role="status">
      <styled.p m="0" fontFamily="mincho" fontWeight="heavy" fontSize="lg" lineHeight="normal">
        {t('myGames.reading', { rated, total })}
      </styled.p>
      <ReportBar mt="3">
        <ReportBarFill style={{ ['--score' as string]: `${Math.round((rated / Math.max(1, total)) * 100)}%` }} />
      </ReportBar>
      <Text tone="muted" mt="3" mb="0">
        {t('myGames.readingThen')}
      </Text>
    </Box>
  )
}

export function InsightsDialog({ onClose, onPractice, onRoute, onLesson }: Props) {
  const supported = useEngineSupported()
  const { t, i18n } = useTranslation()
  const [stored] = useState(() => loadGames())
  const [tab, setTab] = useState<InsightTab>('fix')
  const panel = useTabPanel(tab)
  const version = useReviewVersion()
  const included: InsightGame[] = useMemo(
    () =>
      stored
        .filter((g) => gameRole(g) === 'mine' && g.moves.length >= SHORTEST && !hasOwnRules(g.start))
        .map((g) => ({ id: g.id, title: g.title, start: g.start, moves: g.moves, side: g.userSide, savedAt: g.savedAt, result: resultOf(g) })),
    [stored],
  )
  const progress = useBatchRate(included, true)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const insights = useMemo(() => buildInsights(included, cachedReview), [included, version])
  const { coverage, recurring } = insights
  const reading = supported && !!progress && coverage.rated < coverage.total * ENOUGH_READ
  const tips = progress ? insights.suggestions.filter(({ kind }) => kind !== 'punish' && kind !== 'steady') : insights.suggestions
  const practise = () => {
    onClose()
    onPractice(repeatedMistakes(insights))
  }
  return (
    <Dialog
      label={t('insights.title')}
      display="flex"
      flexDirection="column"
      w="min(720px, calc(100vw - 24px))"
      maxH="min(640px, calc(100dvh - 24px))"
      overflow="hidden"
      onBackdrop={onClose}
    >
      <DialogHeader title={t('insights.title')} closeLabel={t('viewer.close')} onClose={onClose} />
      <Text tone="muted" size="xs" mb="4" title={spellMarks(t('insights.scopeHint'), i18n.language)}>
        {t('insights.includedOf', { count: included.length, total: stored.length })}
      </Text>
      {!supported && (
        <Text tone="muted" size="sm" mb="4">
          {t('insights.noEngine')}
        </Text>
      )}
      {included.length === 0 && <Text mb="4">{stored.length > 0 ? t('insights.none') : t('insights.noGames')}</Text>}
      {included.length > 0 && reading && <Reading {...coverage} />}
      {included.length > 0 && !reading && (
        <>
          <Tabs
            panelId={panel.id}
            flex="none"
            items={TABS.map((id) => ({
              id,
              label: id === 'recurring' && recurring.length ? `${t('insights.recurring')} ${recurring.length}` : t(`insights.${id}`),
            }))}
            value={tab}
            onChange={setTab}
          />
          <Box {...panel} flex="1 1 auto" minH="min(340px, 50dvh)" overflowY="auto" pt="3">
            {tab === 'fix' && (
              <Suggestions
                tips={tips}
                repeated={recurring.length}
                onPractice={practise}
                onRoute={(route) => {
                  onClose()
                  onRoute(route)
                }}
                onLesson={(id) => {
                  onClose()
                  onLesson(id)
                }}
              />
            )}
            {tab === 'skills' && <Skills insights={insights} />}
            {tab === 'recurring' && <Repeated insights={insights} onPractice={practise} />}
          </Box>
        </>
      )}
    </Dialog>
  )
}
