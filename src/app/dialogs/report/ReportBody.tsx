import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { styled, Wrap } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import { MistakeDetail } from '@/app/ui/MistakeDetail'
import { LabelBadge } from '@/app/panels/panels.styles'
import { Text, type TextProps } from '@/components/ui'
import { LABELS } from '@/utils/analysis'
import { practiceItems } from '@/utils/coach/moments'
import { FIX_ROUTE, LESSONS, topicSetup, type FixRoute } from '@/utils/coach/topics'
import { useEngineSupported } from '@/utils/engine'
import { PHASES, type Report } from '@/utils/learning'
import type { Mistake } from '@/utils/mistakes'
import { moveText } from '@/utils/shogi'
import {
  ReportBar,
  ReportBarFill,
  ReportHeading,
  ReportList,
  ReportListBody,
  ReportListItem,
  ReportPattern,
  ReportPhase,
  ReportPhases,
  ReportPraiseItem,
  ReportSection,
  ReportShow,
} from '../report.styles'
import type { Progress } from './useRatings'

const SHOWN = 8

export function ReportText(props: TextProps) {
  return <Text m="0" lineHeight="snug" {...props} />
}

type Actions = {
  onShow: (ply: number) => void
  onRoute: (route: FixRoute) => void
  onPractice?: (items: Mistake[]) => void
  onLesson?: (topicId: string) => void
}
type ReportBodyProps = Actions & { report: Report; progress: Progress | null; waiting: string }

function Summary({ report }: { report: Report }) {
  const { t } = useTranslation()
  return (
    <>
      <ReportText>
        <strong>{t('report.summary', { total: report.rated, good: report.good })}</strong>{' '}
        {report.accuracy !== null && (
          <Text as="span" tone="muted" size="sm">
            {t('report.accuracy', { score: report.accuracy })}
          </Text>
        )}
      </ReportText>
      <ReportPhases aria-label={t('report.phases')}>
        {PHASES.map((phase) => (
          <ReportPhase key={phase}>
            <span>{t(`report.phase.${phase}`)}</span>
            <ReportBar>
              <ReportBarFill style={{ ['--score' as string]: `${report.phases[phase].score ?? 0}%` }} />
            </ReportBar>
            <Text as="span" tone="muted" size="sm">
              {report.phases[phase].mistakeRate === null ? t('report.few') : t('myGames.mistakeShare', { percent: report.phases[phase].mistakeRate })}
            </Text>
          </ReportPhase>
        ))}
      </ReportPhases>
    </>
  )
}

function Pattern({ report, onRoute, onLesson }: Pick<ReportBodyProps, 'report' | 'onRoute' | 'onLesson'>) {
  const { t, i18n } = useTranslation()
  const top = report.patterns.find(({ tag }) => tag !== 'other') ?? report.patterns[0]
  if (!top) return null
  const route = FIX_ROUTE[top.tag]
  const topics = onLesson ? LESSONS[top.tag].flatMap((id) => topicSetup(id) ?? []) : []
  return (
    <ReportPattern display="grid" gap="2">
      <ReportHeading>{t('report.pattern')}</ReportHeading>
      <strong>{t('report.patternCount', { name: t(`report.weak.${top.tag}.name`), count: top.count })}</strong>
      <ReportText>{t(`report.weak.${top.tag}.fix`)}</ReportText>
      <Wrap gap="2" align="center">
        {topics.map((topic) => (
          <Button key={topic.id} size="sm" minH="11" onClick={() => onLesson!(topic.id.replace(/^lesson-/, ''))}>
            {t('report.lesson', { title: i18n.language === 'ja' ? topic.ja : topic.name })}
          </Button>
        ))}
        {route && (
          <Button size="sm" minH="11" onClick={() => onRoute(route)}>
            {t(`report.fixWith.${route}`)}
          </Button>
        )}
      </Wrap>
    </ReportPattern>
  )
}

function Problems({ report, onShow }: Pick<ReportBodyProps, 'report' | 'onShow'>) {
  const { t } = useTranslation()
  return (
    <ReportSection>
      <ReportHeading>{t('report.problems')}</ReportHeading>
      {report.problems.length === 0 && <ReportText>{t('report.clean')}</ReportText>}
      <ReportList>
        {report.problems.slice(0, SHOWN).map(({ ply, sfen, usi, review, tag }) => (
          <ReportListItem key={ply}>
            <LabelBadge style={{ ['--label' as string]: LABELS[review.label].color }}>{LABELS[review.label].symbol}</LabelBadge>
            <ReportListBody>
              <strong>
                <Marks>{t('report.played', { ply, played: moveText(sfen, usi), loss: Math.round(review.loss * 100) })}</Marks>
              </strong>
              <MistakeDetail snug sfen={sfen} played={usi} best={review.best.move} tag={tag} loss={review.loss} reason={review.reasons[0]} />
            </ReportListBody>
            <ReportShow size="sm" minH="11" onClick={() => onShow(ply)}>
              {t('report.show')}
            </ReportShow>
          </ReportListItem>
        ))}
      </ReportList>
    </ReportSection>
  )
}

function Praise({ report }: { report: Report }) {
  const { t } = useTranslation()
  if (!report.praise.length) return null
  return (
    <ReportSection>
      <ReportHeading>{t('report.praise')}</ReportHeading>
      <ReportList>
        {report.praise.map(({ ply, sfen, usi, review }) => (
          <ReportPraiseItem key={ply}>
            <LabelBadge style={{ ['--label' as string]: LABELS[review.label].color }}>{LABELS[review.label].symbol}</LabelBadge>
            <strong>
              <Marks>{moveText(sfen, usi)}</Marks>
            </strong>
            <Text as="span" tone="muted" size="sm">
              {t('report.praiseMove', { ply, label: LABELS[review.label].text })}
            </Text>
          </ReportPraiseItem>
        ))}
      </ReportList>
    </ReportSection>
  )
}

/** Nothing is said about a game while it is being read: the worst moves are rated first. A reading that stopped shows what it has. */
export function ReportBody({ report, progress, waiting, onPractice, ...actions }: ReportBodyProps): ReactNode {
  const { t } = useTranslation()
  const supported = useEngineSupported()
  const partly = report.rated < report.total
  if (supported && (progress || (partly && !report.rated)))
    return (
      <ReportText tone="muted" size="sm" role="status">
        {progress ? t('report.rating', { done: report.rated, total: report.total }) : waiting}
      </ReportText>
    )
  return (
    <>
      {partly && (
        <ReportText tone="muted" size="sm">
          {supported ? t('coachReport.part', { done: report.rated, total: report.total }) : t('report.noEngine')}
        </ReportText>
      )}
      {report.rated === 0 ? (
        <ReportText tone="muted" size="sm">
          {waiting}
        </ReportText>
      ) : (
        <>
          <Summary report={report} />
          {onPractice && report.problems.length > 0 && (
            <styled.div display="grid" gap="1">
              <Button variant="primary" minH="11" onClick={() => onPractice(practiceItems(report.problems))}>
                {t('report.practiceMistakes', { count: report.problems.length })}
              </Button>
              <ReportText tone="muted" size="xs">
                {t('report.practiceHint')}
              </ReportText>
            </styled.div>
          )}
          <Pattern report={report} onRoute={actions.onRoute} onLesson={actions.onLesson} />
          <Problems report={report} onShow={actions.onShow} />
          <Praise report={report} />
        </>
      )}
    </>
  )
}
