import { useTranslation } from 'react-i18next'
import { BackLink } from '@/app/panels/panels.styles'
import type { LessonMode } from '@/app/types'
import { Button } from '@/app/ui/Button'
import { styled } from 'styled-system/jsx'
import type { seriesOf } from './finish/series'

type Series = NonNullable<ReturnType<typeof seriesOf>>

export function SeriesNav({ series, lessonMode }: { series: Series; lessonMode: LessonMode }) {
  const { t } = useTranslation()
  return (
    <styled.nav display="flex" flexWrap="wrap" alignItems="center" gap="2" mb="2" fontSize="sm" fontWeight="bold" aria-label={t('lesson.series')}>
      <BackLink flexBasis="100%" textAlign="left" onClick={series.back}>
        ‹ {t('lesson.backToArticle')}
      </BackLink>
      <Button size="sm" disabled={!series.prev} onClick={() => series.prev?.(lessonMode)} aria-label={t('lesson.previousSequence')}>
        ‹
      </Button>
      <styled.span minWidth="7em" textAlign="center" fontVariantNumeric="tabular-nums">
        {series.tally
          ? t('lesson.randomTally', { count: series.tally.questions + 1, right: series.tally.right, wrong: series.tally.wrong })
          : t('lesson.sequenceOf', { value: series.at + 1, total: series.total })}
      </styled.span>
      <Button size="sm" disabled={!series.next} onClick={() => series.next?.(lessonMode)} aria-label={t('lesson.nextSequence')}>
        ›
      </Button>
      {series.shuffle && !series.random && (
        <Button size="sm" variant="ghost" onClick={series.shuffle}>
          {t('lesson.randomQuiz')}
        </Button>
      )}
    </styled.nav>
  )
}
