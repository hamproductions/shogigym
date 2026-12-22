import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, Flex, Grid, styled, Wrap } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import type { RatingProgress } from '@/app/hooks/useAutoRate'
import { cachedReview, knownReview, useReviewVersion } from '@/app/memory'
import { LabelBadge } from '@/app/panels/panels.styles'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import { LABELS, scoreWinRate } from '@/utils/analysis'
import { ideaOf, ideaText } from '@/utils/coach/ideas'
import { keyMoments, leftBookAt, practiceItems, reviewReady, storyOf, type Moment } from '@/utils/coach/moments'
import { problemOf } from '@/utils/coach/problem'
import { fixFor, LESSONS, topicSetup } from '@/utils/coach/topics'
import { useEngineSupported } from '@/utils/engine'
import { familiarName, formationOf, QUIET_NAMES } from '@/utils/formation'
import { useFormationRules } from '@/utils/formationTags'
import type { Mistake } from '@/utils/mistakes'
import { loadBookFor, useCourseVersion, type Course } from '@/utils/model'
import { moveText, otherSide, positionOf, sideColor, type Side } from '@/utils/shogi'
import type { AnalyzeGames } from './useAnalyzeGames'
import type { GameReviewFlow } from './useReview'

type GameReviewProps = {
  flow: GameReviewFlow
  games: AnalyzeGames
  progress: RatingProgress | null
  onLesson: (topicId: string) => void
  onCourse: (course: Course) => void
  onPractice: (items: Mistake[]) => void
  children: ReactNode
}

const Headline = styled('h2', { base: { m: '0', fontFamily: 'mincho', fontWeight: 'heavy', fontSize: 'xl', lineHeight: 'snug' } })
const Card = styled('section', { base: { layerStyle: 'card', mb: '4', p: '4' } })
const Small = styled('p', { base: { m: '0', color: 'fg.muted', fontSize: 'sm', lineHeight: 'normal' } })

function LessonButton({ id, onLesson }: { id: string | null | undefined; onLesson: (topicId: string) => void }) {
  const { t, i18n } = useTranslation()
  const topic = id && topicSetup(id)
  if (!topic) return null
  return <Button onClick={() => onLesson(id)}>{t('report.lesson', { title: i18n.language === 'ja' ? topic.ja : topic.name })}</Button>
}

function SidePicker({ games }: { games: AnalyzeGames }) {
  const { t } = useTranslation()
  const { players } = games
  return (
    <Card aria-label={t('ideas.review.which')}>
      <Headline>{t('ideas.review.which')}</Headline>
      <Grid mt="3" gap="2">
        {(['sente', 'gote'] as const).map((side) => (
          <Button key={side} minH="11" justifyContent="flex-start" variant="primary" onClick={() => games.chooseSide(side)}>
            <Marks>{t(`common.${side}`)}</Marks>
            {players?.[side] && (
              <styled.span overflow="hidden" textOverflow="ellipsis">
                {players[side]}
              </styled.span>
            )}
          </Button>
        ))}
        <Button minH="11" variant="ghost" onClick={() => games.chooseSide('study')}>
          {t('ideas.review.studying')}
        </Button>
      </Grid>
    </Card>
  )
}

function Question({ flow, onLesson }: { flow: GameReviewFlow; onLesson: (topicId: string) => void }) {
  const { t, i18n } = useTranslation()
  const { moment, phase, attempt, moments, index, hinted, hidesAnswer } = flow
  const detail = useMemo(() => {
    if (!moment) return null
    const { sfen, usi, review } = moment
    const idea = ideaOf(sfen, review.best.move, { review: { after: review.best.score } })
    return { idea, text: idea && ideaText(idea), problem: problemOf(sfen, usi, review, moment.tag) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moment, i18n.language])
  if (!moment || !detail || !moments) return null
  const { review } = moment
  const label = LABELS[review.label]
  const played = moveText(moment.sfen, moment.usi)
  const best = moveText(moment.sfen, review.best.move)
  const tried = attempt && moveText(moment.sfen, attempt.usi)
  const other = phase === 'right' && attempt?.usi !== review.best.move
  return (
    <Card aria-live="polite">
      <Flex align="center" gap="2" mb="2" fontSize="sm">
        <LabelBadge w="22px" h="22px" fontSize="xs" style={{ ['--label' as string]: label.color }}>
          {label.symbol}
        </LabelBadge>
        <styled.span color="fg.muted" fontWeight="bold">
          {t('ideas.review.step', { n: index + 1, total: moments.length, ply: moment.ply })}
        </styled.span>
        {!hidesAnswer && (
          <Button variant="primary" ml="auto" onClick={flow.next}>
            {t(index + 1 < moments.length ? 'ideas.review.next' : 'ideas.review.finish')}
          </Button>
        )}
      </Flex>
      {hidesAnswer ? (
        <>
          <Headline>
            <Marks>{t('ideas.review.ask', { move: played })}</Marks>
          </Headline>
          <Small mt="2" role="status" css={{ '&[data-wrong]': { color: 'danger' } }} data-wrong={phase === 'wrong' || undefined}>
            <Marks>
              {phase === 'checking'
                ? t('ideas.review.checking')
                : phase === 'wrong'
                  ? attempt!.usi === moment.usi
                    ? t('ideas.review.same', { move: tried })
                    : attempt!.reason
                      ? t('ideas.review.wrong', { move: tried, reason: attempt!.reason })
                      : t('ideas.review.wrongPlain', { move: tried })
                  : t('ideas.review.cost', { before: Math.round(scoreWinRate(review.before) * 100), after: Math.round(scoreWinRate(review.after) * 100) })}
            </Marks>
          </Small>
          {hinted && detail.text && (
            <styled.p m="{spacing.3} 0 0" pl="3" borderLeft="3px solid" borderLeftColor="highlight" lineHeight="normal">
              {detail.text.hint}
            </styled.p>
          )}
          <Small mt="3">{t('ideas.review.tryBoard')}</Small>
          <Wrap gap="2" mt="2">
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
      ) : (
        <>
          <Headline color={phase === 'right' ? 'success' : undefined}>
            <Marks>
              {t(phase === 'shown' ? 'ideas.review.answer' : other ? 'ideas.review.rightAlso' : 'ideas.review.right', { move: other ? tried : best })}
            </Marks>
          </Headline>
          {detail.text && (
            <Box mt="3" pl="3" borderLeft="3px solid" borderLeftColor="success" lineHeight="normal">
              <strong>
                {other && <Marks>{`${best} `}</Marks>}
                {detail.text.name}
              </strong>
              <styled.p m="0">{detail.text.text}</styled.p>
              <Small mt="1">{detail.text.why}</Small>
            </Box>
          )}
          <Box mt="3" pl="3" borderLeft="3px solid" borderLeftColor="danger" fontSize="sm" lineHeight="normal">
            <strong>
              <Marks>{played}</Marks>
            </strong>{' '}
            <Marks>{detail.problem}</Marks>
          </Box>
          <Wrap gap="2" mt="4">
            <Button minH="11" onClick={flow.showLine}>
              {t('ideas.coach.showLine')}
            </Button>
          </Wrap>
          <Box mt="3">
            <LessonButton id={fixFor(moment.tag, detail.idea)} onLesson={onLesson} />
          </Box>
        </>
      )}
    </Card>
  )
}

function Takeaway({
  moments,
  onLesson,
  onPractice,
  onAgain,
}: {
  moments: Moment[]
  onLesson: (id: string) => void
  onPractice: () => void
  onAgain: () => void
}) {
  const { t } = useTranslation()
  const costs = new Map<Moment['tag'], number>()
  for (const { tag, review } of moments) costs.set(tag, (costs.get(tag) ?? 0) + review.loss * (tag === 'other' ? 0.5 : 1))
  const [tag] = [...costs.entries()].sort((a, b) => b[1] - a[1])[0]
  return (
    <Card>
      <Small fontWeight="bold">{t('ideas.review.lesson')}</Small>
      <Headline mt="1">{t(`report.weak.${tag}.name`)}</Headline>
      <styled.p m="{spacing.2} 0 {spacing.4}" lineHeight="normal">
        {t(`report.weak.${tag}.fix`)}
      </styled.p>
      <Wrap gap="2">
        <Button variant="primary" minH="11" onClick={onPractice}>
          {t('ideas.review.practise')}
        </Button>
        <Button minH="11" onClick={onAgain}>
          {t('ideas.review.again')}
        </Button>
        <LessonButton id={LESSONS[tag][0]} onLesson={onLesson} />
      </Wrap>
      <Small mt="3">{t('ideas.review.saved')}</Small>
    </Card>
  )
}

function useBook(sfens: string[], moves: string[], side: Side) {
  const version = useCourseVersion()
  const [loaded, setLoaded] = useState('')
  const key = sfens.slice(0, 40).join('|')
  useEffect(() => {
    let live = true
    loadBookFor(key.split('|')).then(
      () => live && setLoaded(key),
      (error) => console.warn('opening book not loaded', error),
    )
    return () => {
      live = false
    }
  }, [key])
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => (loaded === key ? leftBookAt(sfens, moves, side) : null), [loaded, key, moves, side, version])
}

export function GameReview({ flow, games, progress, onLesson, onCourse, onPractice, children }: GameReviewProps) {
  const { t, i18n } = useTranslation()
  const { game, sfens, userSide, setCursor } = useSession()
  const supported = useEngineSupported()
  const version = useReviewVersion()
  const rules = useFormationRules()
  const left = useBook(sfens, game.moves, userSide)
  const ready = useMemo(
    () => !supported || reviewReady(game, userSide, knownReview, cachedReview),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [supported, game, userSide, version],
  )
  const story = useMemo(
    () => (ready ? { ...storyOf(game, userSide, knownReview), moments: keyMoments(game, userSide, knownReview) } : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ready, game, userSide],
  )
  const plans = useMemo(() => {
    const cursor = Math.min(game.moves.length, 70)
    const plan = (side: Side) => {
      const { strategy, castle } = formationOf(positionOf(sfens[cursor]), sideColor(side), {
        sfens,
        moves: game.moves,
        cursor,
        detectionPreset: game.detectionPreset,
      })
      const names = [strategy, castle].filter((name): name is string => !!name && !QUIET_NAMES.includes(name))
      return names.flatMap((name) => familiarName(name, i18n.language) ?? []).join(' + ')
    }
    const [you, them] = [plan(userSide), plan(otherSide(userSide))]
    return rules && (you || them) ? { you: you || t('ideas.review.noPlan'), them: them || t('ideas.review.noPlan') } : null
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sfens, game, userSide, rules, i18n.language])
  const moments = flow.moments ?? story?.moments
  const finished = !!flow.moments && flow.index >= flow.moments.length
  if (!games.sideKnown) return <SidePicker games={games} />
  if (flow.moment)
    return (
      <>
        <Question key={flow.moment.ply} flow={flow} onLesson={onLesson} />
        <Button variant="ghost" size="sm" onClick={flow.stop}>
          {t('ideas.review.stop')}
        </Button>
      </>
    )
  return (
    <>
      <Card aria-live="polite">
        {story ? (
          <Headline>{t(`ideas.review.story.${story.key}`, { ply: story.ply })}</Headline>
        ) : (
          <Headline>{t(progress?.quick ? 'ideas.review.reading' : 'ideas.review.deep', { ...progress })}</Headline>
        )}
        {plans && <Small mt="2">{t('ideas.review.plans', plans)}</Small>}
        {left && (
          <Small mt="2">
            <Marks>{t('ideas.review.leftBook', { ply: left.ply, move: moveText(left.sfen, left.usi) })}</Marks>{' '}
            <styled.button textDecoration="underline" color="accent.text" onClick={() => onCourse(left.course)}>
              {t('ideas.review.openLesson')}
            </styled.button>
          </Small>
        )}
        {story && !finished && (
          <Flex align="center" gap="3" mt="4" flexWrap="wrap">
            {moments?.length ? (
              <>
                <Button variant="primary" size="lg" onClick={flow.begin}>
                  {t('ideas.review.begin')}
                </Button>
                <span>{t(moments.length === 1 ? 'ideas.review.moment_one' : 'ideas.review.moments', { count: moments.length })}</span>
              </>
            ) : (
              <>
                <span>{t('ideas.review.clean')}</span>
                <Button onClick={() => setCursor(1)}>{t('ideas.review.begin')}</Button>
              </>
            )}
          </Flex>
        )}
      </Card>
      {finished && flow.moments!.length > 0 && (
        <Takeaway moments={flow.moments!} onLesson={onLesson} onPractice={() => onPractice(practiceItems(game, flow.moments!))} onAgain={flow.begin} />
      )}
      <Flex align="center" justify="space-between" gap="2" mb="3">
        <Small>
          <Marks>{`${t('ideas.review.youWere')}: ${t(`common.${userSide}`)}${games.players?.[userSide] ? ` ${games.players[userSide]}` : ''}`}</Marks>
        </Small>
        <Button size="sm" variant="ghost" onClick={() => games.chooseSide(otherSide(userSide))}>
          {t('ideas.review.switch')}
        </Button>
      </Flex>
      <styled.details>
        <styled.summary cursor="pointer" py="2.5" fontWeight="bold">
          {t('ideas.review.numbers')}
        </styled.summary>
        <Box mt="3">{children}</Box>
      </styled.details>
    </>
  )
}
