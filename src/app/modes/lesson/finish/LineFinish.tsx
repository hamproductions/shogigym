import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, styled, Wrap } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import { Button } from '@/app/ui/Button'
import { Card } from '@/app/ui/Card'
import { Marks } from '@/app/ui/SideMark'
import { useEngineSupported } from '@/utils/engine'
import { useFormationRules } from '@/utils/formationTags'
import { courseTitle } from '@/utils/model'
import { moveText } from '@/utils/shogi'
import { LineIdeas } from '../LineIdeas'
import { otherReplies } from './achievement'
import { lineToRemember } from './beginner'
import { CheckQuestion } from './CheckQuestion'
import { canPlayOn, isWholeGame } from './endPosition'
import type { FinishAction, FinishCardProps } from './FinishCard'
import { useFinish } from './finishContext'
import { FinishHeader } from './FinishHeader'
import { gainOf } from './gain'
import { GainPicture } from './GainPicture'
import { opponentFor } from './playOut'
import { RememberLine } from './RememberLine'
import { useFinishNote } from './useFinishNote'
import { useJudgement } from './useJudgement'

const REPLIES_SHOWN = 2
const REACHED = 0.7

export function LineFinish({ course, lesson, actions, playFirst = true, check, className, children }: FinishCardProps) {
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
    onPlayOut && playable && (whole ? supported : judgement && judgement.rate >= REACHED)
      ? {
          label: t('finish.play'),
          run: () => onPlayOut({ sfen: liveSfen, side: userSide, goal: judgement?.goal ?? 'open', courseId: course.id, title }, opponentFor(level)),
        }
      : undefined
  const first = play && playFirst && whole
  const [main, ...others] = first ? [play, ...actions] : play ? [...actions.slice(0, 1), play, ...actions.slice(1)] : actions
  const replies = otherReplies(course, moves).slice(0, REPLIES_SHOWN)

  return (
    <Card tone="good" className={className}>
      <FinishHeader course={course} lesson={lesson} moves={moves} />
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
      {main && (
        <Button variant="primary" size="lg" w="100%" minH="12" mt="2" onClick={main.run}>
          {main.label}
        </Button>
      )}
      {main === play && play && judgement && (
        <styled.p m="{spacing.1.5} 0 0" color="fg.muted" textAlign="center">
          {t(`finish.goal.${judgement.goal}`)}
        </styled.p>
      )}
      {others.length > 0 && (
        <Wrap gap="2" mt="3">
          {others.map(({ label, run }) => (
            <Button key={label} minH="11" onClick={run}>
              {label}
            </Button>
          ))}
        </Wrap>
      )}
      {replies.length > 0 && (
        <Box mt="3">
          <styled.span display="block" mb="1.5" color="fg.muted" fontSize="xs" fontWeight="bold">
            {t('finish.otherReplies')}
          </styled.span>
          <Wrap gap="2">
            {replies.map(({ id, sfen, usi }) => (
              <Button key={id} minH="11" variant="ghost" onClick={() => lesson.jumpTo(id)}>
                <Marks>{t('finish.whatIf', { move: moveText(sfen, usi) })}</Marks>
              </Button>
            ))}
          </Wrap>
        </Box>
      )}
      {children}
    </Card>
  )
}
