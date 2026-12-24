import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Flex, styled, Wrap } from 'styled-system/jsx'
import { LabelBadge } from '@/app/panels/panels.styles'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import { LABELS, scoreWinRate, type MoveReview } from '@/utils/analysis'
import { ideaOf, ideaText } from '@/utils/coach/ideas'
import type { Moment } from '@/utils/coach/moments'
import { problemOf } from '@/utils/coach/problem'
import { fixFor } from '@/utils/coach/topics'
import { moveText } from '@/utils/shogi'
import type { GameReviewFlow } from '../useReview'
import { LessonButton } from './LessonButton'
import { Card, Headline, Small, Told } from './review.styles'

function useDetail(moment: Moment) {
  const { i18n } = useTranslation()
  return useMemo(() => {
    const { sfen, usi, review } = moment
    const idea = ideaOf(sfen, review.best.move, { approved: true, review: { after: review.best.score } })
    return { idea, text: idea && ideaText(idea), problem: problemOf(sfen, usi, review, true) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moment, i18n.language])
}

const percent = (score: MoveReview['before']) => Math.round(scoreWinRate(score) * 100)

type Detail = ReturnType<typeof useDetail>
type PartProps = { flow: GameReviewFlow; moment: Moment; detail: Detail }

function Asking({ flow, moment, detail }: PartProps) {
  const { t } = useTranslation()
  const { phase, attempt, hinted } = flow
  const { sfen, usi } = moment
  const reply = () => {
    if (phase === 'checking') return t('ideas.review.checking')
    if (phase !== 'wrong' || !attempt) return t('ideas.review.tryBoard')
    const move = moveText(sfen, attempt.usi)
    if (attempt.usi === usi) return t('ideas.review.same', { move })
    return attempt.reason ? t('ideas.review.wrong', { move, reason: attempt.reason }) : t('ideas.review.wrongPlain', { move })
  }
  return (
    <>
      <Headline>
        <Marks>{t(flow.mine ? 'ideas.review.ask' : 'myGames.look.ask', { move: moveText(sfen, usi) })}</Marks>
      </Headline>
      <Small mt="2" role="status" css={{ '&[data-wrong]': { color: 'danger' } }} data-wrong={phase === 'wrong' || undefined}>
        <Marks>{reply()}</Marks>
      </Small>
      {hinted && detail.text && <Told>{detail.text.hint}</Told>}
      <Wrap gap="2" mt="3">
        {!hinted && (
          <Button minH="11" onClick={flow.hint}>
            {t('ideas.coach.hint')}
          </Button>
        )}
        <Button minH="11" onClick={flow.show}>
          {t('ideas.review.show')}
        </Button>
      </Wrap>
    </>
  )
}

function Answered({ flow, moment, detail, onLesson }: PartProps & { onLesson: (topicId: string) => void }) {
  const { t } = useTranslation()
  const { phase, attempt } = flow
  const { sfen, usi, review, tag } = moment
  const best = moveText(sfen, review.best.move)
  const other = phase === 'right' && !!attempt && attempt.usi !== review.best.move
  const key = phase === 'shown' ? 'ideas.review.answer' : other ? 'ideas.review.rightAlso' : 'ideas.review.right'
  return (
    <>
      <Headline color={phase === 'right' ? 'success' : undefined}>
        <Marks>{t(key, { move: other ? moveText(sfen, attempt.usi) : best })}</Marks>
      </Headline>
      {detail.text && (
        <Told tone="good">
          <strong>
            {other && <Marks>{`${best} `}</Marks>}
            {detail.text.name}
          </strong>
          <styled.p m="0">{detail.text.text}</styled.p>
          <Small mt="1">{detail.text.why}</Small>
        </Told>
      )}
      <Told tone="bad">
        <strong>
          <Marks>{moveText(sfen, usi)}</Marks>
        </strong>{' '}
        <Marks>{detail.problem}</Marks>
        <Small mt="1">{t(flow.mine ? 'ideas.review.cost' : 'myGames.look.cost', { before: percent(review.before), after: percent(review.after) })}</Small>
      </Told>
      <Wrap gap="2" mt="4">
        <Button minH="11" onClick={flow.showLine}>
          {t('ideas.coach.showLine')}
        </Button>
        <LessonButton id={fixFor(tag, detail.idea)} onLesson={onLesson} />
      </Wrap>
    </>
  )
}

export function Question({ flow, moment, onLesson }: { flow: GameReviewFlow; moment: Moment; onLesson: (topicId: string) => void }) {
  const { t } = useTranslation()
  const detail = useDetail(moment)
  const { index, moments, hidesAnswer } = flow
  const label = LABELS[moment.review.label]
  const total = moments?.length ?? 0
  return (
    <Card aria-live="polite">
      <Flex align="center" gap="2" mb="2" fontSize="sm">
        <LabelBadge w="22px" h="22px" fontSize="xs" style={{ ['--label' as string]: label.color }}>
          {label.symbol}
        </LabelBadge>
        <styled.span color="fg.muted" fontWeight="bold">
          {t('ideas.review.step', { n: index + 1, total, ply: moment.ply })}
        </styled.span>
        {!hidesAnswer && (
          <Button variant="primary" minH="11" ml="auto" onClick={flow.next}>
            {t(index + 1 < total ? 'ideas.review.next' : 'ideas.review.finish')}
          </Button>
        )}
      </Flex>
      {hidesAnswer ? <Asking flow={flow} moment={moment} detail={detail} /> : <Answered flow={flow} moment={moment} detail={detail} onLesson={onLesson} />}
    </Card>
  )
}
