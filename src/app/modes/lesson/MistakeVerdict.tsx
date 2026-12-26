import { useTranslation } from 'react-i18next'
import { useSession } from '@/app/hooks/session'
import { LabelBadge, Muted, VerdictHead, VerdictTitle } from '@/app/panels/panels.styles'
import { Card } from '@/app/ui/Card'
import { Marks } from '@/app/ui/SideMark'
import { LABELS } from '@/utils/analysis'
import { mistakeHeadline, mistakeIsBad, type ShownMistake } from '@/utils/mistake'
import type { Course } from '@/utils/model'
import { moveText } from '@/utils/shogi'
import { styled } from 'styled-system/jsx'
import { triedLine } from './tasks/feedback'
import { MistakeActions } from './MistakeActions'
import type { Lesson } from './useLesson'

const Told = styled('p', { base: { '&[data-ahead]': { visibility: 'hidden' } } })

type Props = { course: Course; lesson: Lesson; mistake: ShownMistake; className?: string; onBack: () => void }

export function MistakeVerdict({ course, lesson, mistake, className, onBack }: Props) {
  const { t, i18n } = useTranslation()
  const { liveSfen: sfen, playing, preview } = useSession()
  const tried = mistake.note ? [] : triedLine(lesson.node, mistake.usi, i18n.language, course)
  const asked = lesson.lessonMode === 'quiz' || lesson.hasQuestion
  const answer = moveText(sfen, mistake.expected)
  const named = !asked
  const follows = preview && preview.moves.length > 1 ? t(playing ? 'lesson.theBoardIsPlayingOut' : 'lesson.thatIsHowItContinues') : ''
  const reasons = tried.length ? [] : (mistake.verdict?.reasons.filter((reason) => !asked || !reason.includes(answer)) ?? [])
  const extra = mistake.note ? reasons : reasons.slice(1)
  return (
    <Card tone={mistakeIsBad(mistake) ? 'bad' : 'good'} className={className}>
      <VerdictHead>
        {mistake.verdict && (
          <LabelBadge style={{ ['--label' as string]: LABELS[mistake.verdict.label].color }}>{LABELS[mistake.verdict.label].symbol}</LabelBadge>
        )}
        <VerdictTitle>
          <Marks>{tried.length ? t('lesson.notThatOne', { move: moveText(sfen, mistake.usi) }) : mistakeHeadline(moveText(sfen, mistake.usi), mistake)}</Marks>
        </VerdictTitle>
      </VerdictHead>
      {tried.length > 0 && (
        <div role="status">
          {tried.map(
            (text, i) =>
              text && (
                <Told key={i} data-ahead={(playing && !!preview && preview.step <= i) || undefined}>
                  <Marks>{text}</Marks>
                </Told>
              ),
          )}
        </div>
      )}
      {mistake.note && (
        <p>
          <Marks>{mistake.note}</Marks>
        </p>
      )}
      {!mistake.note && reasons[0] && (
        <p>
          <Marks>{reasons[0]}</Marks>
        </p>
      )}
      {mistake.verdict && !mistake.note && !tried.length && reasons.length === 0 && (
        <p>{mistakeIsBad(mistake) ? t('lesson.theOpponentGetsTheBetter') : t('lesson.nothingGoesWrongRightAway')}</p>
      )}
      {(named || follows) && (
        <Muted>
          <Marks>
            {named
              ? mistake.verdict && mistake.verdict.best.move !== mistake.expected && mistake.verdict.best.move !== mistake.usi
                ? t('lesson.theLessonMoveIsThe', { move: answer, move2: moveText(sfen, mistake.verdict.best.move) })
                : t('lesson.theLessonMoveIs', { move: answer })
              : ''}
          </Marks>
          {follows}
        </Muted>
      )}
      <MistakeActions onBack={onBack} />
      {extra.length > 0 && (
        <styled.details mt="2" key={mistake.usi}>
          <styled.summary cursor="pointer" minH="11" py="2.5" fontSize="sm" fontWeight="bold">
            {t('app.analysis')}
          </styled.summary>
          <styled.ul m="{spacing.1.5} 0" pl="4" fontSize="sm" lineHeight="normal">
            {extra.map((reason) => (
              <styled.li key={reason} css={{ '&:not(:first-child)': { mt: '1' } }}>
                <Marks>{reason}</Marks>
              </styled.li>
            ))}
          </styled.ul>
        </styled.details>
      )}
    </Card>
  )
}
