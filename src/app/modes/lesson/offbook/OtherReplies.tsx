import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, styled, Wrap } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import type { Course } from '@/utils/model'
import { moveText } from '@/utils/shogi'
import { otherReplies } from '../finish/achievement'
import type { SideLine } from '../guide/script'
import type { Lesson } from '../useLesson'

const SHOWN = 2

export function OtherReplies({ course, lesson, moves, covered }: { course: Course; lesson: Lesson; moves: string[]; covered?: SideLine[] }) {
  const { t } = useTranslation()
  const [all, setAll] = useState(false)
  const replies = otherReplies(course, moves)
    .filter((reply) => !covered?.some((line) => line.ply + 1 === reply.ply && line.move === reply.usi))
    .map((reply) => ({ ...reply, move: moveText(reply.sfen, reply.usi) }))
  const twice = (name: string) => replies.filter(({ move }) => move === name).length > 1
  if (!replies.length) return null
  const hidden = replies.length - SHOWN
  return (
    <Box mt="3">
      <styled.span display="block" mb="1.5" color="fg.muted" fontSize="xs" fontWeight="bold">
        {t('finish.otherReplies')}
      </styled.span>
      <Wrap gap="2">
        {replies.slice(0, all ? undefined : SHOWN).map(({ id, ply, move }) => (
          <Button key={id} minH="11" variant="ghost" onClick={() => lesson.jumpTo(id)}>
            <Marks>{t(twice(move) ? 'offBook.whatIfAt' : 'finish.whatIf', { ply, move })}</Marks>
          </Button>
        ))}
        {hidden > 0 && !all && (
          <Button minH="11" onClick={() => setAll(true)}>
            {t('offBook.more', { count: hidden })}
          </Button>
        )}
      </Wrap>
    </Box>
  )
}
