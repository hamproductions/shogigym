import { useEffect, useMemo, useState } from 'react'
import { useDaily } from '@/app/daily'
import { finishedChapters } from '@/data/curriculum'
import { useSheetMarks } from '@/features/sheets/sheetMarks'
import { loadMistakes, mistakeId } from '@/utils/mistakes'
import { catalogLoaded, loadCatalog, useCourseVersion } from '@/utils/model'
import { learnedEntries } from './entries'
import { gameCards } from './gameCardStore'
import { goodMoves } from './goodMoves'
import { groupMistakes } from './mistakeGroups'
import { readWeek } from './week'

/** The biggest mistake of a game has a card of its own. */
function looseMistakes() {
  const kept = new Set(gameCards().map(({ id }) => id))
  return loadMistakes().filter((mistake) => !kept.has(mistakeId(mistake)))
}

export function useNotebook() {
  const daily = useDaily()
  const version = useCourseVersion()
  useEffect(() => void loadCatalog().catch((error) => console.warn('lessons not loaded', error)), [])
  const ready = catalogLoaded()
  const { pinned, seen } = useSheetMarks()
  const sheetIds = [...new Set([...pinned, ...Object.keys(seen).sort((a, b) => seen[b] - seen[a])])]
  const [groups] = useState(() => groupMistakes(looseMistakes()))
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const finished = useMemo(finishedChapters, [daily])
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const learned = useMemo(() => learnedEntries(finished), [finished, version])
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const week = useMemo(() => readWeek(), [daily])
  const pending = !ready && finished.size > 0
  const empty = !pending && !learned.length && !sheetIds.length && !groups.length && !gameCards().length && !goodMoves().length && !week.practised
  return { ready, pending, empty, learned, sheetIds, pinned, groups, week }
}
