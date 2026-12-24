import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, Wrap } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { Notebook } from '@/features/notebook/Notebook'
import { SheetShelf } from '@/features/sheets/SheetShelf'
import { SheetView } from '@/features/sheets/SheetView'
import { PlanLook } from './PlanLook'

type Book = 'plan' | 'sheets' | 'notebook'
type Look = { book: Book; sheet?: string; last?: string }

const BOOKS: { id: Book; label: string }[] = [
  { id: 'plan', label: 'flow.plan' },
  { id: 'sheets', label: 'learn.sheets' },
  { id: 'notebook', label: 'learn.notebook' },
]

export function useLookUp() {
  const [look, setLook] = useState<Look | null>(null)
  const show = (id: string) => setLook({ book: 'sheets', sheet: id })
  return { look, setLook, show, toggle: (id: string) => (id === look?.sheet ? setLook(null) : show(id)) }
}

export function LookUp({ state: { look, setLook, show }, plan }: { state: ReturnType<typeof useLookUp>; plan: boolean }) {
  const { t } = useTranslation()
  const page = useRef<HTMLDivElement>(null)
  const { book, sheet, last } = look ?? {}
  useEffect(() => {
    if (book && !last) page.current?.scrollIntoView({ block: 'start' })
  }, [book, sheet, last])
  return (
    <Box mb="4">
      <Wrap gap="2">
        {BOOKS.filter(({ id }) => plan || id !== 'plan').map(({ id, label }) => (
          <Button key={id} size="sm" minH="11" on={book === id} aria-expanded={book === id} onClick={() => setLook(book === id ? null : { book: id })}>
            {t(label)}
          </Button>
        ))}
      </Wrap>
      {look && (
        <Box ref={page} mt="3" pb="4" scrollMarginTop="3" borderBottom="1px solid {colors.border}">
          {book === 'plan' && plan && <PlanLook onSheet={show} />}
          {book === 'notebook' && <Notebook onOpenSheet={show} />}
          {book === 'sheets' && !sheet && <SheetShelf folded last={last} onOpen={show} />}
          {sheet && <SheetView id={sheet} onBack={() => setLook({ book: 'sheets', last: sheet })} onSheet={show} />}
        </Box>
      )}
    </Box>
  )
}
