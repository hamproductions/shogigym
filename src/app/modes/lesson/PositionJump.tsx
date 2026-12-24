import { useTranslation } from 'react-i18next'
import { useSession } from '@/app/hooks/session'
import { strip } from '@/utils/book'
import type { Course, JosekiNode } from '@/utils/model'
import { moveText } from '@/utils/shogi'
import { styled } from 'styled-system/jsx'
import type { Lesson } from './useLesson'

function positionsOf(course: Course) {
  const out: { id: string; ply: number; move: string }[] = []
  const listed = new Set<string>()
  const walk = (node: JosekiNode, ply: number, move: string, explained: boolean) => {
    if (listed.has(strip(node.sfen))) return
    listed.add(strip(node.sfen))
    if (explained || node.comment || node.commentEn || node.figures?.length || node.branches.length !== 1) out.push({ id: node.id, ply, move })
    for (const branch of node.branches) if (branch.child) walk(branch.child, ply + 1, moveText(node.sfen, branch.usi), !!(branch.note || branch.noteEn))
  }
  walk(course.root, 0, '', true)
  return out
}

/** The list of explained positions of a course. */
export function PositionJump({ course, lesson }: { course: Course; lesson: Lesson }) {
  const { t, i18n } = useTranslation()
  const { cursor } = useSession()
  return (
    <styled.select
      aria-label={i18n.language === 'ja' ? '解説の局面を選んで移動' : 'Jump to an explained position'}
      value={lesson.node?.id ?? ''}
      minH="11"
      w="100%"
      minW="0"
      mb="2"
      px="2"
      border="1px solid {colors.border}"
      borderRadius="md"
      bg="panel"
      color="fg.default"
      fontSize="sm"
      _narrow={{ order: '1', mt: '3' }}
      onChange={(event) => lesson.jumpTo(event.target.value)}
    >
      <option value={lesson.node?.id ?? ''}>{i18n.language === 'ja' ? `局面を選ぶ・現在${cursor}手目` : `Choose a position · currently move ${cursor}`}</option>
      {positionsOf(course)
        .filter((point) => point.id !== lesson.node?.id)
        .map((point) => (
          <option key={point.id} value={point.id}>
            {point.ply === 0 ? t('lessonMap.initialPosition') : i18n.language === 'ja' ? `${point.ply}手目 ${point.move}` : `Move ${point.ply} ${point.move}`}
          </option>
        ))}
    </styled.select>
  )
}
