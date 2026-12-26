import { useTranslation } from 'react-i18next'
import { useSession } from '@/app/hooks/session'
import { Marks } from '@/app/ui/SideMark'
import type { ShownMistake } from '@/utils/mistake'
import { moveText } from '@/utils/shogi'
import { QuestionFrame } from '../QuestionCard'
import type { Lesson } from '../useLesson'
import { roundQuestion, type Left } from './round'

export function RoundCard({ lesson, left, mistake }: { lesson: Lesson; left: Left; mistake: ShownMistake | null }) {
  const { t, i18n } = useTranslation()
  const { liveSfen } = useSession()
  const answer = lesson.good[0]
  const ask = i18n.language === 'ja' ? answer?.ask : (answer?.askEn ?? answer?.ask)
  return (
    <QuestionFrame
      status={
        lesson.checking
          ? t('lesson.checkingThatMove')
          : mistake
            ? (lesson.aside ?? t('lesson.notThatOne', { move: moveText(liveSfen, mistake.usi) }))
            : t(roundQuestion(left))
      }
      checking={lesson.checking}
      wrong={!!mistake && !lesson.checking && !lesson.aside}
      question={ask ?? t('offBook.round.find')}
      watch={mistake}
      onPiece={lesson.hintAnswer}
      onMove={lesson.revealAnswer}
    >
      <Marks>{t('offBook.round.they', { move: moveText(left.node.sfen, left.reply.usi) })}</Marks>
    </QuestionFrame>
  )
}
