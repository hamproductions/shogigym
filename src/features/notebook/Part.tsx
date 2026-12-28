import { useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { Disclosure } from '@/app/ui/Disclosure'
import { List, Tiles } from './notebook.styles'

const FIRST = 3
const STEP = 6

type Props<Entry> = { title: string; entries: Entry[]; tiles?: boolean; first?: number; action?: ReactNode; children: (entry: Entry) => ReactNode }

export function Part<Entry>({ title, entries, tiles, first = FIRST, action, children }: Props<Entry>) {
  const { t } = useTranslation()
  const [limit, setLimit] = useState(first)
  if (!entries.length) return null
  const hidden = entries.length - limit
  const Shelf = tiles ? Tiles : List
  return (
    <Disclosure title={title} value={entries.length}>
      <Shelf>{entries.slice(0, limit).map(children)}</Shelf>
      {(hidden > 0 || action) && (
        <styled.div display="flex" flexWrap="wrap" gap="2" mt="2">
          {hidden > 0 && (
            <Button minH="11" onClick={() => setLimit(limit + STEP)}>
              {t('notebook.showMore', { count: Math.min(STEP, hidden) })}
            </Button>
          )}
          {action}
        </styled.div>
      )}
    </Disclosure>
  )
}
