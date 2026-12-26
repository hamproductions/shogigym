import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import type { Drill } from '@/app/modes/drill/useDrill'
import type { Lesson } from '@/app/modes/lesson/useLesson'
import { isDone } from '@/app/modes/tesuji/state'
import type { TesujiTrainer as Tesuji } from '@/app/modes/tesuji/useTesuji'
import type { Tsume, TsumeLength } from '@/app/modes/tsume/useTsume'
import { reviewCounts, type ReviewQueue } from '@/app/practice'
import type { LessonMode } from '@/app/types'
import { Segmented } from '@/app/ui/Segmented'
import { Select } from '@/app/ui/Select'
import type { BarTraining } from './ModeBar'
import { BarButton, ControlIcon, ControlLabel, barSegments, barSelect } from './mode-bar.styles'
import { styled } from 'styled-system/jsx'
import { startMateRound } from '@/utils/events'

const LENGTHS: TsumeLength[] = [1, 3, 5, 7, 'all']

const Place = styled('span', {
  base: { w: '1.5', h: '3.5', borderRadius: '1px', boxShadow: 'inset 0 0 0 1px {colors.border.strong}' },
  variants: { result: { solved: { bg: 'success' }, failed: { bg: 'danger' }, shown: { bg: 'border.strong' } } },
})

function RoundPlaces({ places }: { places: Tsume['places'] }) {
  const { t } = useTranslation()
  const count = places.filter(Boolean).length
  return (
    <styled.span
      display="inline-flex"
      flex="none"
      gap="0.5"
      px="1"
      _compact={{ px: '0', '.app-shell[data-drawer-open] &': { display: 'none' } }}
      _short={{ px: '0' }}
      role="img"
      aria-label={t('mates.count', { count, total: places.length })}
    >
      {places.map((result, index) => (
        <Place key={index} result={result} />
      ))}
    </styled.span>
  )
}

const CHECKS = 'checks'

function MateMenu({ trainer, value }: { trainer: Tsume; value: string }) {
  const { t } = useTranslation()
  const start = (picked: string) => (picked === CHECKS ? startMateRound() : trainer.start(picked === 'all' ? 'all' : Number(picked)))
  return (
    <Select
      className={barSelect}
      value={value}
      label={t('tsume.problemLength')}
      options={[
        { value: CHECKS, label: t('isItMate.title') },
        ...LENGTHS.map((n) => ({ value: String(n), label: n === 'all' ? t('tsume.mixed') : t('tsume.mateIn', { n }) })),
      ]}
      onChange={start}
    />
  )
}

export function TsumeControls({ trainer, training, checking }: { trainer: Tsume; training?: BarTraining; checking: boolean }) {
  const { t } = useTranslation()
  const tsume = trainer.tsume
  if (!tsume) return checking && !training ? <MateMenu trainer={trainer} value={CHECKS} /> : null
  const solved = tsume.status === 'solved'
  const done = solved || tsume.status === 'shown'
  const nextLabel = t(trainer.roundOver ? 'mates.round.more' : 'tsume.nextProblem')
  if (training && !training.finished)
    return done && !training.stepDone ? (
      <BarButton size="sm" variant={solved ? 'primary' : 'secondary'} _compact={{ w: 'auto', px: '3' }} onClick={trainer.next}>
        {t('tsume.nextProblem')}
      </BarButton>
    ) : null
  return (
    <>
      <MateMenu trainer={trainer} value={String(tsume.length === 'all' ? 'all' : tsume.problem.mate)} />
      <BarButton
        size="sm"
        variant={solved ? 'primary' : 'secondary'}
        _compact={trainer.roundOver ? { w: 'auto', px: '3' } : undefined}
        onClick={trainer.next}
        title={nextLabel}
        aria-label={nextLabel}
      >
        <ControlLabel>{nextLabel}</ControlLabel>
        <ControlIcon>{trainer.roundOver ? nextLabel : t('tsume.next')}</ControlIcon>
      </BarButton>
      <RoundPlaces places={trainer.places} />
    </>
  )
}

const BarAnswer = styled(BarButton, { base: { _compact: { w: 'auto', px: '3' } } })

/** The answers that have no move on the board, for when the panel with its buttons is closed. */
function TesujiAnswers({ trainer }: { trainer: Tesuji }) {
  const { t } = useTranslation()
  const { drill } = trainer
  if (drill?.status === 'deciding')
    return (
      <>
        <BarAnswer size="sm" variant="primary" onClick={() => trainer.choose(true)}>
          {t('tactics.swap.take')}
        </BarAnswer>
        <BarAnswer size="sm" variant="primary" onClick={() => trainer.choose(false)}>
          {t('tactics.swap.leave')}
        </BarAnswer>
      </>
    )
  return drill?.round && drill.status === 'asking' ? (
    <BarAnswer size="sm" variant="primary" onClick={trainer.nothing}>
      {t('tactics.spot.nothing')}
    </BarAnswer>
  ) : null
}

export function TesujiControls({ trainer, training, panelHidden }: { trainer: Tesuji; training?: BarTraining; panelHidden: boolean }) {
  const { t } = useTranslation()
  const drill = trainer.drill
  if (!drill) return null
  const done = isDone(drill)
  const answers = panelHidden && <TesujiAnswers trainer={trainer} />
  if (training && !training.finished)
    return done && !training.stepDone ? (
      <BarButton size="sm" variant="primary" onClick={trainer.next}>
        {t('tesuji.next')}
      </BarButton>
    ) : (
      answers
    )
  return (
    <>
      {answers}
      <Select
        className={barSelect}
        value={trainer.filterValue}
        label={t('tesuji.tesujiType')}
        options={trainer.filters()}
        onChange={(value) => trainer.start(value)}
      />
      {done || !(drill.round || drill.swap) ? (
        <BarButton size="sm" variant={done ? 'primary' : 'secondary'} _compact={done ? { display: 'none' } : undefined} onClick={trainer.next}>
          {t('tesuji.next')}
        </BarButton>
      ) : null}
    </>
  )
}

export function LessonControls({ lesson }: { lesson: Lesson }) {
  const { t } = useTranslation()
  return (
    <>
      <Segmented<LessonMode>
        size="small"
        className={barSegments}
        label={t('lesson.lessonMode')}
        value={lesson.lessonMode}
        options={[
          { v: 'study', t: t('lesson.study') },
          { v: 'quiz', t: t('lesson.quiz') },
        ]}
        onChange={lesson.switchLessonMode}
      />
    </>
  )
}

export function ReviewControls({ drill }: { drill: Drill }) {
  const { t } = useTranslation()
  const counts = useMemo(() => reviewCounts(), [drill.drill?.queue, drill.drill?.turn, drill.drill?.result])
  const queues: { id: ReviewQueue; label: string; n: number }[] = [
    { id: 'due', label: t('review.due'), n: counts.due },
    { id: 'new', label: t('review.learnNew'), n: counts.new },
    { id: 'difficult', label: t('review.difficult'), n: counts.difficult },
  ]
  return (
    <Select
      className={barSelect}
      value={drill.drill?.queue ?? ''}
      label={t('review.reviewQueue')}
      options={[
        ...(drill.drill ? [] : [{ value: '', label: t('review.reviewQueue') }]),
        ...(drill.drill?.queue === 'today' ? [{ value: 'today', label: t('review.today') }] : []),
        ...(drill.plan ? [{ value: 'chart', label: t('plan.title') }] : []),
        { value: 'pieces', label: t('cards.round') },
        ...queues.map((q) => ({ value: q.id, label: `${q.label} (${q.n > 99 ? '99+' : q.n})` })),
        { value: 'mistakes', label: t('cards.game.due', { n: counts.mistakes > 99 ? '99+' : counts.mistakes }) },
      ]}
      onChange={(value) => value && drill.start(value as ReviewQueue)}
    />
  )
}
