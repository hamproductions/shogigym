import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import type { Text } from '@/data/strategies'
import { AddToSheet } from '@/features/my-sheet/AddToSheet'
import { learnedCard } from '@/features/my-sheet/newCards'
import { titleOf, type Learned } from './entries'
import { NoteCard } from './NoteCard'
import { Line, Topic } from './notebook.styles'
import { markSeen } from './seen'
import { useNote } from './useNote'
import type { Board } from './useShown'
import { useVisible } from './useVisible'

export function LearnedCard({ entry, board, onOpenCourse }: { entry: Learned; board: Board; onOpenCourse?: (courseId: string) => void }) {
  const { t, i18n } = useTranslation()
  const [ref, visible] = useVisible<HTMLLIElement>()
  const note = useNote(entry, visible)
  const text = (value: Text) => (i18n.language === 'ja' ? value.ja : value.en)
  const title = text(titleOf(entry))
  const id = `learned:${entry.id}`
  const open = board.shown?.id === id
  const [first, ...rest] = note?.lines ?? []
  return (
    <NoteCard
      ref={ref}
      picture={note?.picture}
      label={t('notebook.pictureOf', { title })}
      open={open}
      bigBoard={board.bigBoard}
      onToggle={() => {
        if (!note) return
        markSeen(entry.id)
        board.toggle(id, note.picture)
      }}
      words={
        <>
          <Topic>
            <Marks>{title}</Marks>
          </Topic>
          {note?.question && (
            <styled.strong fontSize="sm">
              <Marks>{text(note.question)}</Marks>
            </styled.strong>
          )}
          {first && (
            <Line data-short={!open || undefined}>
              <Marks>{text(first)}</Marks>
            </Line>
          )}
        </>
      }
    >
      {rest.length > 0 && (
        <styled.ul display="grid" gap="2" m="0" pl="5">
          {rest.map((line) => (
            <li key={line.ja}>
              <Marks>{text(line)}</Marks>
            </li>
          ))}
        </styled.ul>
      )}
      {onOpenCourse && (
        <Button justifySelf="start" onClick={() => onOpenCourse(entry.course.id)}>
          {t('notebook.readAgain')}
        </Button>
      )}
      {note && <AddToSheet card={learnedCard(entry, note)} />}
    </NoteCard>
  )
}
