import { Fragment, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import type { Stage } from '@/data/curriculum'
import { CurrentStation } from './CurrentStation'
import { LadderCard } from './LadderCard'
import { PathItem, Stop } from './path.styles'
import { RivalCall } from './RivalCall'
import { StationRow } from './StationRow'
import { waitingRival, type Station } from './stations'
import { nextRung } from './ladder'
import { useLadder } from './useLadder'

type PathMapProps = {
  stations: Station[]
  main?: string
  lesson?: { unit: string; title: string }
  beside?: ReactNode
  onContinue: () => void
  onStage: (stage: Stage) => void
  onLadder: (pieces: number) => void
}

export function PathMap({ stations, main, lesson, beside, onContinue, onStage, onLadder }: PathMapProps) {
  const { t } = useTranslation()
  const wins = useLadder()
  const reached = stations.findLastIndex(({ state, done }) => state === 'current' || done > 0)
  const calling = stations.find(waitingRival)
  const climbing = stations[0].ready && !!nextRung(wins)
  const item = (station: Station) => {
    const { stage, index, state } = station
    const rival = station === calling ? waitingRival(station) : undefined
    return (
      <Fragment key={stage.id}>
        <PathItem>
          <Stop data-state={state}>{index + 1}</Stop>
          <div>
            {state === 'current' ? (
              <CurrentStation station={station} main={main} lesson={lesson} onContinue={onContinue} onStage={() => onStage(stage)} />
            ) : (
              <StationRow station={station} main={main} onOpen={() => onStage(stage)} />
            )}
            {state === 'current' && beside}
            {rival && <RivalCall opponent={rival} />}
          </div>
        </PathItem>
        {state === 'current' && climbing && (
          <PathItem>
            <span />
            <LadderCard onOpen={onLadder} />
          </PathItem>
        )}
      </Fragment>
    )
  }
  const near = stations.slice(0, reached + 2)
  const far = stations.slice(reached + 2)
  return (
    <styled.section aria-label={t('path.title')}>
      <styled.ol role="list" m="0" p="0" listStyle="none">
        {near.map(item)}
      </styled.ol>
      {far.length > 0 && (
        <styled.details ml="9">
          <styled.summary minH="11" py="2.5" cursor="pointer" color="fg.muted" fontSize="sm" fontWeight="medium">
            {t('path.ahead', { count: far.length })}
          </styled.summary>
          <styled.ol role="list" m="0" ml="-9" p="0" listStyle="none">
            {far.map(item)}
          </styled.ol>
        </styled.details>
      )}
    </styled.section>
  )
}
