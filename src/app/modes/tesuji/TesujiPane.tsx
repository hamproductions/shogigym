import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Wrap } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import { ORIGIN_KEY, returnToGame, stored } from '@/app/modes/lesson/reading'
import { inTesujiFilter, tesujiDrills, tesujiStats } from '@/app/tesujiDrills'
import { Button } from '@/app/ui/Button'
import { SeatTask } from '@/features/switch-seats/SeatTask'
import { BackLink, Muted, NarrowColumn } from '@/app/panels/panels.styles'
import { DrillTask } from './DrillTask'
import { ROUND } from './pick'
import { roundOpen } from './progress'
import { RoundTask } from './RoundTask'
import { canHint, isDone, isOpen } from './state'
import { SwapTask } from './SwapTask'
import { TrickCards } from './TrickCards'
import { TrickTask } from './TrickTask'
import type { TesujiState, TesujiTrainer } from './useTesuji'
import { nextLabel } from './words'

function Score({ filter }: { filter: string }) {
  const { t } = useTranslation()
  const solved = new Set(tesujiStats().solved)
  const pool = tesujiDrills().filter((drill) => inTesujiFilter(drill, filter))
  if (!pool.length) return null
  return <Muted mt="3">{t('tesuji.solvedFirstTryOf', { value: pool.filter((drill) => solved.has(drill.id)).length, poolCount: pool.length })}</Muted>
}

function Task({ drill }: { drill: TesujiState }) {
  if (drill.swap) return <SwapTask drill={drill} />
  if (drill.seat) return <SeatTask drill={drill} />
  if (drill.round) return <RoundTask drill={drill} round={drill.round} />
  return drill.place ? <TrickTask drill={drill} place={drill.place} /> : <DrillTask drill={drill} />
}

const Big = ({ primary, onClick, children }: { primary?: boolean; onClick: () => void; children: ReactNode }) => (
  <Button variant={primary ? 'primary' : 'secondary'} minH="11" onClick={onClick}>
    {children}
  </Button>
)

function Answers({ trainer, drill }: { trainer: TesujiTrainer; drill: TesujiState }) {
  const { t } = useTranslation()
  if (drill.status === 'deciding')
    return (
      <>
        <Big primary onClick={() => trainer.choose(true)}>
          {t('tactics.swap.take')}
        </Big>
        <Big primary onClick={() => trainer.choose(false)}>
          {t('tactics.swap.leave')}
        </Big>
      </>
    )
  return drill.round && drill.status === 'asking' ? (
    <Big primary onClick={trainer.nothing}>
      {t('tactics.spot.nothing')}
    </Big>
  ) : null
}

function Actions({ trainer, drill, replaying, onBack }: { trainer: TesujiTrainer; drill: TesujiState; replaying: boolean; onBack: () => void }) {
  const { t } = useTranslation()
  if (replaying)
    return (
      <Big primary onClick={onBack}>
        {t('app.goBackAndTryAgain')}
      </Big>
    )
  return (
    <>
      <Answers trainer={trainer} drill={drill} />
      {canHint(drill) && (
        <Big onClick={trainer.hint}>{t(drill.status === 'picture' ? 'tactics.example' : drill.hint === 0 ? 'tesuji.hint' : 'review.moreHint')}</Big>
      )}
      {isOpen(drill) && !drill.swap && !drill.round && <Big onClick={trainer.reveal}>{t('tesuji.showAnswer')}</Big>}
      {isDone(drill) && (
        <Big primary onClick={trainer.next}>
          {t(nextLabel(drill))}
        </Big>
      )}
      {drill.earned && <Big onClick={() => trainer.start('mine')}>{t('tactics.mixMine')}</Big>}
      {drill.earned && roundOpen() && <Big onClick={() => trainer.start(ROUND)}>{t('tactics.filter.spot')}</Big>}
    </>
  )
}

export function TesujiPane({ trainer, drill, replaying, onBack }: { trainer: TesujiTrainer; drill: TesujiState; replaying: boolean; onBack: () => void }) {
  const { t } = useTranslation()
  const { place, swap, round, seat, filter } = drill
  const { study } = useSession()
  return (
    <NarrowColumn>
      {stored(ORIGIN_KEY) && <BackLink onClick={returnToGame}>‹ {t('review.backToGame')}</BackLink>}
      <Task drill={drill} />
      <Wrap gap="2" align="center" mt="3" _narrow={{ order: '-1' }} _empty={{ display: 'none' }}>
        <Actions trainer={trainer} drill={drill} replaying={replaying} onBack={onBack} />
      </Wrap>
      {!study.simple && !place && !swap && !round && !seat && filter !== 'mine' && <Score filter={filter} />}
      {!study.simple && <TrickCards current={filter} fresh={drill.earned ? place?.trick.id : undefined} onOpen={trainer.start} />}
    </NarrowColumn>
  )
}
