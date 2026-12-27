import { useMemo } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import { finishedChapters } from '@/data/curriculum'
import { Button } from '@/app/ui/Button'
import { Card } from '@/app/ui/Card'
import { useEngineSupported } from '@/utils/engine'
import { canPlayAgainst } from '@/utils/opponentMove'
import { useFormationRules } from '@/utils/formationTags'
import { courseTitle } from '@/utils/model'
import { LineIdeas } from '../LineIdeas'
import { SquareText } from '../SquareText'
import { OtherReplies } from '../offbook/OtherReplies'
import { isStrategyUnit, lineToRemember } from './beginner'
import { CheckQuestion } from './CheckQuestion'
import { canPlayOn, isWholeGame } from './endPosition'
import type { FinishAction, FinishCardProps } from './FinishCard'
import { DoneSeal } from './DoneSeal'
import { useFinish } from './finishContext'
import { FinishHeader } from './FinishHeader'
import { gainOf } from './gain'
import { GainPicture } from './GainPicture'
import { ActionHint, OtherActions } from './OtherActions'
import { opponentFor } from './playOut'
import { RememberLine } from './RememberLine'
import { lessonFromHere } from './series'
import { useFinishNote } from './useFinishNote'
import { useJudgement } from './useJudgement'

const REACHED = 0.7

export function LineFinish({ course, lesson, actions, playFirst = true, check, className, covered, playSlot, children }: FinishCardProps) {
  const { t } = useTranslation()
  const { game, cursor, liveSfen, userSide } = useSession()
  const { level, onPlayOut } = useFinish()
  const rules = useFormationRules()
  const moves = useMemo(() => game.moves.slice(0, cursor), [game.moves, cursor])
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const gain = useMemo(() => gainOf(game.start, moves, userSide), [game.start, moves, userSide, rules])
  const line = course.ideas?.length ? undefined : lineToRemember(course, moves)
  const { kept, keep } = useFinishNote(course, lesson, course.ideas?.[0] ?? line, gain.squares)
  const supported = useEngineSupported()
  const playable = canPlayOn(liveSfen)
  const whole = isWholeGame(liveSfen)
  const { judgement, pending } = useJudgement(liveSfen, userSide, playable)
  const title = { ja: courseTitle(course, 'ja'), en: courseTitle(course, 'en') }

  const play: FinishAction | undefined =
    onPlayOut && playable && canPlayAgainst(opponentFor(level), supported) && (whole || (judgement && judgement.rate >= REACHED))
      ? {
          label: t('finish.play'),
          run: () => onPlayOut({ sfen: liveSfen, side: userSide, goal: judgement?.goal ?? 'open', courseId: course.id, title }, opponentFor(level)),
        }
      : undefined
  const first = play && playFirst && whole
  const [main, ...others] = first ? [play, ...actions] : play ? [...actions.slice(0, 1), play, ...actions.slice(1)] : actions
  const strategy = isStrategyUnit(course)
  const fromHere = first && strategy
  const continuation = strategy && moves.length > 0 && lessonFromHere(course, liveSfen, lesson)
  const primary = main && (
    <Button variant="primary" size="lg" w="100%" minH="12" mt="2" onClick={main.run}>
      {main.label}
    </Button>
  )

  return (
    <Card tone="good" className={className} position="relative">
      {((!lesson.jumped && !lesson.incompleteOpening) || finishedChapters().has(course.id)) && <DoneSeal on="card" />}
      {continuation && (
        <Button minH="11" mb="2" onClick={continuation}>
          {t('finish.practiceHere')}
        </Button>
      )}
      {covered && lesson.compact && children}
      <FinishHeader course={course} lesson={lesson} moves={moves} />
      {lesson.closingNote && (
        <styled.p m="{spacing.2} 0" fontFamily="mincho" lineHeight="mincho">
          <SquareText text={lesson.closingNote} />
        </styled.p>
      )}
      {fromHere &&
        (playSlot
          ? createPortal(
              <Button variant="primary" minH="11" aria-label={play.label} onClick={play.run}>
                {t('guide.playOut')}
              </Button>,
              playSlot,
            )
          : primary)}
      {covered && !lesson.compact && children}
      <GainPicture sfen={liveSfen} side={userSide} gain={gain} />
      {line && lesson.lessonMode === 'quiz' && <RememberLine line={line} />}
      {course.ideas?.length ? (
        <LineIdeas key={course.id} ideas={course.ideas} kept={kept} onKeep={keep} />
      ) : (
        check && <CheckQuestion key={course.id} {...check} />
      )}
      {playable && (judgement || pending) && (
        <styled.p
          minH="1.5em"
          fontWeight="bold"
          css={{ '&[data-outcome=ahead]': { color: 'success' }, '&[data-outcome=behind]': { color: 'danger' } }}
          data-outcome={!judgement ? undefined : judgement.rate >= 0.55 ? 'ahead' : judgement.rate <= 0.45 ? 'behind' : undefined}
          aria-busy={pending}
          role="status"
        >
          {judgement ? t(`finish.verdict.${judgement.verdict}`) : t('finish.judging')}
          {judgement && level === 'rules' && (
            <styled.span ml="2" color="fg.muted" fontWeight="regular" fontSize="xs">
              {t('finish.chance', { value: Math.round(judgement.rate * 100) })}
            </styled.span>
          )}
        </styled.p>
      )}
      {!fromHere && primary}
      {main?.hint && <ActionHint>{main.hint}</ActionHint>}
      {main === play && play && judgement && (
        <styled.p m="{spacing.1.5} 0 0" color="fg.muted" textAlign="center">
          {t(`finish.goal.${judgement.goal}`)}
        </styled.p>
      )}
      <OtherActions actions={others} />
      <OtherReplies course={course} lesson={lesson} moves={moves} covered={covered} />
      {!covered && children}
    </Card>
  )
}
