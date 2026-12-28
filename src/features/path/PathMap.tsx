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
  onLadder: (rung: string) => void
}

export function PathMap({ stations, main, lesson, beside, onContinue, onStage, onLadder }: PathMapProps) {
  const { t } = useTranslation()
  const wins = useLadder()
  const rival = stations.map(waitingRival).find(Boolean)
  const climbing = stations[0].ready && !!nextRung(wins)
  const item = (station: Station) => {
    const { stage, index, state } = station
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
          </div>
        </PathItem>
        {state === 'current' && rival && (
          <PathItem>
            <span />
            <RivalCall opponent={rival} />
          </PathItem>
        )}
        {state === 'current' && climbing && (
          <PathItem>
            <span />
            <LadderCard onOpen={onLadder} />
          </PathItem>
        )}
      </Fragment>
    )
  }
  const current = stations.findIndex(({ state }) => state === 'current')
  const visible = stations.slice(current, current + 4)
  const others = stations.filter((station) => !visible.includes(station))
  return (
    <styled.section aria-label={t('path.title')}>
      <styled.ol role="list" m="0" p="0" listStyle="none">
        {visible.map(item)}
      </styled.ol>
      {others.length > 0 && (
        <styled.details ml="9">
          <styled.summary minH="11" py="2.5" cursor="pointer" color="fg.muted" fontSize="sm" fontWeight="medium">
            {t('path.others', { count: others.length })}
          </styled.summary>
          <styled.ol role="list" m="0" ml="-9" p="0" listStyle="none">
            {others.map(item)}
          </styled.ol>
        </styled.details>
      )}
    </styled.section>
  )
}
