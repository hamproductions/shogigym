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
  const { cursor, preview } = useSession()
  const ja = i18n.language === 'ja'
  const conceal = lesson.questionOpen || (preview && !lesson.answered && lesson.node?.branches.some((branch) => branch.kind === 'main' && branch.ask))
  return (
    <styled.select
      aria-label={ja ? '解説の局面を選んで移動' : 'Jump to an explained position'}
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
      <option value={lesson.node?.id ?? ''}>{ja ? `局面を選ぶ・現在${cursor}手目` : `Choose a position · currently move ${cursor}`}</option>
      {positionsOf(course).map(({ id, ply, move }, i) => {
        if (id === lesson.node?.id) return null
        let label = t('lessonMap.initialPosition')
        if (ply && conceal) label = ja ? `解説${i}・${ply}手目` : `Position ${i} · move ${ply}`
        else if (ply) label = ja ? `${ply}手目 ${move}` : `Move ${ply} ${move}`
        return (
          <option key={id} value={id}>
            {label}
          </option>
        )
      })}
    </styled.select>
  )
}
