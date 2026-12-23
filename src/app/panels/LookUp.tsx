import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, Wrap } from 'styled-system/jsx'
import type { LearnTab } from '@/app/modes/lesson/learnView'
import { Button } from '@/app/ui/Button'
import { Notebook } from '@/features/notebook/Notebook'
import { SheetShelf } from '@/features/sheets/SheetShelf'
import { SheetView } from '@/features/sheets/SheetView'

type Book = Exclude<LearnTab, 'lessons'>

const BOOKS: Book[] = ['sheets', 'notebook']

export function LookUp() {
  const { t } = useTranslation()
  const [open, setOpen] = useState<Book | null>(null)
  const [sheet, setSheet] = useState<string | null>(null)
  const show = (id: string | null) => (setOpen('sheets'), setSheet(id))
  return (
    <Box mb="4">
      <Wrap gap="2">
        {BOOKS.map((book) => (
          <Button
            key={book}
            size="sm"
            minH="11"
            on={open === book}
            aria-expanded={open === book}
            onClick={() => (setOpen(open === book ? null : book), setSheet(null))}
          >
            {t(`learn.${book}`)}
          </Button>
        ))}
      </Wrap>
      {open && (
        <Box mt="3" pb="4" borderBottom="1px solid {colors.border}">
          {open === 'notebook' ? (
            <Notebook onOpenSheet={show} />
          ) : sheet ? (
            <SheetView id={sheet} onBack={() => setSheet(null)} />
          ) : (
            <SheetShelf onOpen={show} />
          )}
        </Box>
      )}
    </Box>
  )
}
