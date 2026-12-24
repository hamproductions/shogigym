import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { stepDone, streak } from '@/app/daily'
import { Icon } from '@/app/icons'
import type { PlayOut } from '@/app/modes/lesson/finish/playOut'
import { BarButton, ControlIcon, ControlLabel, barIcon } from '@/app/stage/mode-bar.styles'
import { gameForToday } from '@/features/path/gameForToday'
import { playPathGame } from '@/features/path/usePathGame'
import { useEngineSupported } from '@/utils/engine'
import { canPlayAgainst } from '@/utils/opponentMove'
import type { Training } from './useTraining'
import { WindowGuard } from '@/app/ui/WindowGuard'
import { lazyWindow } from '@/app/ui/lazyWindow'

const DaySummary = lazyWindow(() => import('./DaySummary').then((m) => ({ default: m.DaySummary })))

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

const Steps = styled('span', {
  base: { '[data-in-panel] &': { display: 'block', minH: 'calc(2em * {lineHeights.snug})', lineHeight: 'snug', whiteSpace: 'normal' } },
})

const TextButton = styled(BarButton, { base: { _compact: { w: 'auto', px: '3' } } })

export function TrainingSteps({ training }: { training: Training }) {
  const { t } = useTranslation()
  const { active, log, steps, finished } = training
  const days = finished ? streak() : 0
  return (
    <Steps>
      {steps.map((kind) => {
        const complete = stepDone(log, kind)
        return (
          <Step key={kind} data-done={complete || undefined} aria-current={kind === active ? 'step' : undefined}>
            {complete && <Icon name="check" size={14} />}
            {t(`today.${kind}`)}
          </Step>
        )
      })}
      {days > 1 && <Step data-done>{t('today.streak', { count: days })}</Step>}
    </Steps>
  )
}

type ClosingProps = { training: Training; onPlay: () => void; onPlayOut: PlayOut }

function useClosingGame(wanted: boolean, { training, onPlay, onPlayOut }: ClosingProps) {
  const supported = useEngineSupported()
  const fitting = wanted ? gameForToday(training.level) : undefined
  const game = fitting && canPlayAgainst(fitting.strength, supported) ? fitting : undefined
  return { game, play: game ? () => playPathGame(game, onPlayOut) : onPlay }
}

export function TodaySummary(props: ClosingProps) {
  const { summary, setSummary } = props.training
  const { game, play } = useClosingGame(summary, props)
  const close = () => setSummary(false)
  if (!summary) return null
  return (
    <WindowGuard onClose={close}>
      <DaySummary training={props.training} game={game} onPlay={play} onClose={close} />
    </WindowGuard>
  )
}

export function TrainingControls(props: ClosingProps) {
  const { t } = useTranslation()
  const { active, now, total, done, upcoming, finished, resting, advance, setSummary } = props.training
  const { game, play } = useClosingGame(finished, props)
  if (!active || !now) return null
  const skip = t('today.skipStep', { step: t(`today.${active}`) })
  return (
    <>
      <styled.span
        display="none"
        _compact={{
          display: 'grid',
          flex: 'none',
          justifyItems: 'center',
          px: '0.5',
          fontSize: 'xs',
          fontWeight: 'bold',
          lineHeight: 'tight',
          whiteSpace: 'nowrap',
          fontVariantNumeric: 'tabular-nums',
        }}
        aria-hidden="true"
      >
        <styled.span color="fg.muted" fontSize="2xs">
          {t('today.short')} {total.done}/{total.goal}
        </styled.span>
        <styled.span color={finished ? 'success' : undefined}>
          {finished && '✓ '}
          {t(`today.${active}`)}
          {now.goal > 1 && ` ${now.done}/${now.goal}`}
        </styled.span>
      </styled.span>
      {upcoming && done && (
        <TextButton size="sm" variant={resting ? 'primary' : 'ghost'} onClick={advance}>
          {t('today.nextStep', { step: t(`today.${upcoming}`) })}
        </TextButton>
      )}
      {upcoming && !done && active === 'review' && (
        <TextButton size="sm" variant="ghost" onClick={advance}>
          {skip}
        </TextButton>
      )}
      {upcoming && !done && active !== 'review' && (
        <BarButton size="sm" variant="ghost" onClick={advance} title={skip} aria-label={skip}>
          <ControlIcon>
            <Icon name="last" size={18} className={barIcon} />
          </ControlIcon>
          <ControlLabel>{skip}</ControlLabel>
        </BarButton>
      )}
      {finished && !resting && (
        <styled.span flex="none" px="2" color="success" fontSize="sm" fontWeight="bold" whiteSpace="nowrap" _compact={{ display: 'none' }}>
          ✓ {t('path.day.done')}
        </styled.span>
      )}
      {finished && resting && (
        <TextButton size="sm" variant={active === 'lesson' || active === 'opening' ? 'ghost' : 'primary'} onClick={() => setSummary(true)}>
          {t('finish.day.open')}
        </TextButton>
      )}
      {finished && resting && (
        <TextButton size="sm" variant="ghost" onClick={play}>
          {t(game ? 'path.day.game' : 'today.play')}
        </TextButton>
      )}
    </>
  )
}
