import { useLoadedCourses } from '@/utils/model'
import { UnitCard, pictured } from './UnitCard'
import type { Entry, Library } from './useLibrary'

type UnitListProps = { library: Library; entries: Entry[]; now?: string; onOpen: (setup: string) => void }

export function UnitList({ library, entries, now, onOpen }: UnitListProps) {
  const pictures = useLoadedCourses(entries.map((entry) => pictured(entry, library.finished)))
  return entries.map((entry, index) => (
    <UnitCard key={entry.setup.id} library={library} entry={entry} picture={pictures?.[index]} now={entry.setup.id === now} onOpen={onOpen} />
  ))
}
