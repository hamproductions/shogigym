import { Box } from 'styled-system/jsx'
import { useSettings } from '@/appearance/settings'
import { useFinish } from '@/app/modes/lesson/finish/finishContext'
import { smallGameAfter } from '@/app/modes/lesson/finish/smallGames'
import { finishedChapters } from '@/data/curriculum'
import type { Course } from '@/utils/model'
import { openingChosen } from './openingChoice'
import { RivalCall } from './RivalCall'
import { stationsOf, waitingRival } from './stations'

export function StageRival({ course }: { course: Course }) {
  const { level } = useFinish()
  const { mainStrategy } = useSettings()
  if (smallGameAfter(course)) return null
  const finished = new Set([...finishedChapters(), course.id])
  const stations = stationsOf(level, openingChosen(level, finished) ? mainStrategy : undefined, finished)
  const station = stations.find(({ units }) => units.some(({ unit }) => course.setupId === `lesson-${unit}`))
  const rival = station && waitingRival(station)
  if (!rival) return null
  return (
    <Box mb="3">
      <RivalCall opponent={rival} />
    </Box>
  )
}
