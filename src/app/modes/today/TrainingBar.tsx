import { Suspense, lazy, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { stepDone, streak } from '@/app/daily'
import { Icon } from '@/app/icons'
import { BarButton } from '@/app/stage/mode-bar.styles'
import type { Training } from './useTraining'

const DaySummary = lazy(() => import('./DaySummary').then((m) => ({ default: m.DaySummary })))

const Step = styled('span', {
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '1',
    mr: '3',
    fontVariantNumeric: 'tabular-nums',
    '&[data-done]': { color: 'success' },
    '&[aria-current]': { color: 'fg.default', fontWeight: 'bold' },
  },
})

const TextButton = styled(BarButton, { base: { _compact: { w: 'auto', px: '3' } } })

export function TrainingSteps({ training }: { training: Training }) {
  const { t } = useTranslation()
  const { active, log, steps, finished } = training
  const days = finished ? streak() : 0
  return (
    <>
      {steps.map((kind) => {
        const complete = stepDone(log, kind)
        const goal = log.goals?.[kind] ?? 0
        return (
          <Step key={kind} data-done={complete || undefined} aria-current={kind === active ? 'step' : undefined}>
            {complete && <Icon name="check" size={14} />}
            {t(`today.${kind}`)}
            {kind === active && ` ${Math.min(goal, log.done[kind] ?? 0)}/${goal}`}
          </Step>
        )
      })}
      {days > 1 && <Step data-done>{t('today.streak', { count: days })}</Step>}
    </>
  )
}

export function TrainingControls({ training, onPlay }: { training: Training; onPlay: () => void }) {
  const { t } = useTranslation()
  const [summary, setSummary] = useState(false)
  const { active, log, done, upcoming, finished } = training
  if (!active) return null
  const goal = log.goals?.[active] ?? 0
  return (
    <>
      <styled.span
        display="none"
        _compact={{ display: 'inline', flex: 'none', px: '2', fontSize: 'sm', fontWeight: 'bold', fontVariantNumeric: 'tabular-nums' }}
        aria-hidden="true"
      >
        {Math.min(goal, log.done[active] ?? 0)}/{goal}
      </styled.span>
      <TextButton size="sm" variant={done ? 'primary' : 'ghost'} onClick={finished ? () => setSummary(true) : training.advance}>
        {finished ? t('finish.day.open') : done ? t('today.nextStep', { step: t(`today.${upcoming!}`) }) : t('today.skip')}
      </TextButton>
      {finished && (
        <TextButton size="sm" variant="ghost" onClick={onPlay}>
          {t('today.play')}
        </TextButton>
      )}
      {summary && (
        <Suspense fallback={null}>
          <DaySummary training={training} onPlay={onPlay} onClose={() => setSummary(false)} />
        </Suspense>
      )}
    </>
  )
}
