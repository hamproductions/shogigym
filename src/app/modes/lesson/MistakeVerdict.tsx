import { useTranslation } from 'react-i18next'
import { useSession } from '@/app/hooks/session'
import { LabelBadge, Muted, VerdictHead, VerdictTitle } from '@/app/panels/panels.styles'
import { Button } from '@/app/ui/Button'
import { Card } from '@/app/ui/Card'
import { Marks } from '@/app/ui/SideMark'
import { LABELS } from '@/utils/analysis'
import { mistakeHeadline, mistakeIsBad, type ShownMistake } from '@/utils/mistake'
import type { Course } from '@/utils/model'
import { moveText } from '@/utils/shogi'
import { styled } from 'styled-system/jsx'
import { triedLine } from './tasks/feedback'
import type { Lesson } from './useLesson'

const Told = styled('p', { base: { '&[data-ahead]': { visibility: 'hidden' } } })

type Props = { course: Course; lesson: Lesson; mistake: ShownMistake; className?: string; onBack: () => void }

export function MistakeVerdict({ course, lesson, mistake, className, onBack }: Props) {
  const { t, i18n } = useTranslation()
  const { liveSfen: sfen, playing, preview } = useSession()
  const tried = mistake.note ? [] : triedLine(lesson.node, mistake.usi, i18n.language, course)
  const asked = !!lesson.node?.branches.some((branch) => branch.kind === 'main' && branch.ask)
  const answer = moveText(sfen, mistake.expected)
  const named = lesson.lessonMode === 'study' && !asked
  const follows = preview && preview.moves.length > 1 ? t(playing ? 'lesson.theBoardIsPlayingOut' : 'lesson.thatIsHowItContinues') : ''
  const reasons = tried.length ? [] : (mistake.verdict?.reasons.filter((reason) => !asked || !reason.includes(answer)) ?? [])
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
      {reasons.length > 0 && (
        <styled.ul m="{spacing.1.5} 0" pl="4" fontSize="sm" lineHeight="normal">
          {reasons.map((r) => (
            <styled.li key={r} css={{ '&:not(:first-child)': { mt: '1' } }}>
              <Marks>{r}</Marks>
            </styled.li>
          ))}
        </styled.ul>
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
      <Button variant="primary" onClick={onBack}>
        {t('lesson.goBackAndTryAgain')}
      </Button>
    </Card>
  )
}
