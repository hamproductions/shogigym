import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useOffBookNotes, type OffBookNote } from '@/app/modes/lesson/offbook/notes'
import { Button } from '@/app/ui/Button'
import { FlipMarks } from '@/app/ui/SideMark'
import { applyUsi, moveText } from '@/utils/shogi'
import { NoteCard } from './NoteCard'
import { Line, MoveTag, Topic } from './notebook.styles'
import { Part } from './Part'
import { choicePicture } from './picture'
import type { Board } from './useShown'

type Props = { board: Board; onOpenCourse?: (courseId: string) => void }

function OffBookCard({ note, board, onOpenCourse }: Props & { note: OffBookNote }) {
  const { t, i18n } = useTranslation()
  const { sfen, reply, answer, side } = note
  const asked = applyUsi(sfen, reply) ?? sfen
  const picture = useMemo(() => choicePicture(asked, reply, answer, side), [asked, reply, answer, side])
  const id = `off-book:${note.id}`
  const flipped = side === 'gote'
  const moves = { reply: moveText(sfen, reply), answer: moveText(asked, answer) }
  const lang = i18n.language === 'ja' ? 'ja' : 'en'
  return (
    <NoteCard
      picture={picture}
      label={t('offBook.note.picture', moves)}
      open={board.shown?.id === id}
      bigBoard={board.bigBoard}
      onToggle={() => board.toggle(id, picture)}
      words={
        <>
          <Topic>{note.title[lang]}</Topic>
          <Line>
            {t('offBook.note.reply')}{' '}
            <MoveTag kind="played">
              <FlipMarks flipped={flipped}>{moves.reply}</FlipMarks>
            </MoveTag>
          </Line>
          <Line>
            {t('offBook.note.answer')}{' '}
            <MoveTag kind="better">
              <FlipMarks flipped={flipped}>{moves.answer}</FlipMarks>
            </MoveTag>
          </Line>
          <Line>
            <FlipMarks flipped={flipped}>{note.text[lang]}</FlipMarks>
          </Line>
        </>
      }
    >
      {onOpenCourse && (
        <Button justifySelf="start" onClick={() => onOpenCourse(note.course)}>
          {t('notebook.readAgain')}
        </Button>
      )}
    </NoteCard>
  )
}

export function OffBookNotes({ board, onOpenCourse }: Props) {
  const { t } = useTranslation()
  const notes = useOffBookNotes()
  return (
    <Part title={t('offBook.note.title')} entries={notes}>
      {(note) => <OffBookCard key={note.id} note={note} board={board} onOpenCourse={onOpenCourse} />}
    </Part>
  )
}
