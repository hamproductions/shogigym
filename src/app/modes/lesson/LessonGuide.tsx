import { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { coursesOf, setupOf } from '@/utils/book'
import { courseById, findPath, sideToMove, type Course, type JosekiMove } from '@/utils/model'
import { sideMark } from '@/utils/notation'
import { afterLanding } from '@/utils/landings'
import { lessonLeadIn } from '@/utils/lessonLeadIn'
import type { ShownMistake as Mistake } from '@/utils/mistake'
import { scrollPanelTop } from '@/app/hooks/useLayout'
import { useSession } from '@/app/hooks/session'
import { Button } from '@/app/ui/Button'
import { Box, Flex, Grid, styled } from 'styled-system/jsx'
import { useFinish } from './finish/finishContext'
import { actionLabel } from './guide/actionLabel'
import { GuideHeader } from './guide/GuideHeader'
import { isBeginnerUnit, isStrategyUnit } from './finish/beginner'
import { GuideNav } from './guide/GuideNav'
import { GuideOptions } from './guide/GuideOptions'
import { GuideReview } from './guide/GuideReview'
import { GuideText } from './guide/GuideText'
import { readsNotation } from './guide/notation'
import { firstFigure, guideIndex, guideSteps, same, scriptOf, sideLines } from './guide/script'
import { ShownMistake } from './guide/ShownMistake'
import { textHere } from './guide/textHere'
import { useArrowKeys } from './guide/useArrowKeys'
import { QuestionCard } from './QuestionCard'
import { SquareText } from './SquareText'
import { TaskCard } from './tasks/TaskCard'
import type { Lesson } from './useLesson'
import { FoldedReferences } from './LessonReferences'

type Series = {
  shuffle: (() => void) | null
  back: () => void
  nextTopic: (() => void) | undefined
}

const PLAY_MS = 650
const REST_MS = 120
const positions = new Map<string, number>()

type Props = { course: Course; lesson: Lesson; series: Series | null; mistake: Mistake | null; shown: Mistake | null; onRetry: () => void }

export function LessonGuide({ course, lesson, series, mistake, shown, onRetry }: Props) {
  const { t, i18n } = useTranslation()
  const ja = i18n.language === 'ja'
  const brief = useFinish().level === 'new'
  const { study, game, cursor, setGame, setCursor, setSelection, setPromotion, play, liveSfen, lastMove, prevSfen } = useSession()
  const showDetails = !study.simple && (!brief || study.expanded)
  const setup = setupOf(course)
  const key = setup?.id ?? course.id
  const chapters = useMemo(() => (setup ? coursesOf(setup.courseIds) : [course]), [setup, course])
  const leadIn = lessonLeadIn(course.root)
  const script = useMemo(() => scriptOf(chapters), [chapters])
  const [hold, setHold] = useState(false)
  const [pending, setPending] = useState(false)
  const [selected, setIndexState] = useState(() => positions.get(key) ?? 0)
  const { visit, setVisit } = lesson
  const [playSlot, setPlaySlot] = useState<HTMLDivElement | null>(null)
  const setIndex = (value: number) => {
    positions.set(key, value)
    setIndexState(value)
  }
  const played = game.moves.slice(0, cursor)
  const index = guideIndex(script, course.id, played, selected)
  const here = script[index]
  const readingIndex = here?.anchor ? 0 : lesson.readingIndex
  const readingComplete = here?.anchor ? !lesson.unread : lesson.readingComplete
  const toQuestion = lesson.unread && (!!here?.anchor || readingIndex === lesson.readingCount - 2)
  const { task } = lesson
  const firstSteps = isBeginnerUnit(course)
  const notation = readsNotation(course)
  const strategy = isStrategyUnit(course)
  const steps = guideSteps(script, index, strategy, firstSteps && lesson.answered)
  const trip = visit?.course === course.id && index >= visit.at && index < visit.back && here?.variation ? visit : null
  const returning = trip && steps.next === trip.back
  const nextIndex = returning ? trip.from : steps.next
  const previousIndex = trip && steps.previous < trip.at ? trip.from : steps.previous
  const aside = trip?.from ?? steps.aside
  const stepIndex = steps.immediate
  const next = script[nextIndex]
  const advanceCount = next?.course === course.id && same(next.path.slice(0, played.length), played) ? next.path.length - played.length : 0

  const chapterEnd = !!here && !lesson.question && readingComplete && (!next || next.course !== course.id)
  const playInNav = chapterEnd && strategy && lesson.compact
  const firstFinish = chapterEnd && firstSteps
  const words = useRef<HTMLDivElement>(null)
  const finishCard = useRef<HTMLDivElement>(null)
  useEffect(() => {
    scrollPanelTop()
    const frame = requestAnimationFrame(() => {
      if (firstFinish && finishCard.current) return finishCard.current.scrollIntoView({ block: 'start' })
      const target = words.current ?? document.querySelector('[data-task-card][data-open], [data-question-card]')
      target?.scrollIntoView({ block: 'nearest' })
    })
    return () => cancelAnimationFrame(frame)
  }, [course.id, liveSfen, lesson.readingIndex, firstFinish])

  useEffect(() => {
    if (index < 0 || selected === index || pending) return
    positions.set(key, index)
    setIndexState(index)
  }, [index, selected, key, pending])

  const go = (target: number) => {
    const entry = script[target]
    if (!entry) return
    if (visit && !entry.variation) setVisit(null)
    setIndex(target)
    if (entry.course !== course.id) {
      const next = courseById(entry.course)
      if (!next) return
      setPending(true)
      void lesson.open(next, 'study', entry.path).finally(() => setPending(false))
      return
    }
    setSelection(null)
    setPromotion(null)
    if (trip?.from === target) lesson.restoreReading(trip.reading)
    if (entry.path.length === played.length + 1 && same(entry.path.slice(0, -1), played)) return play(entry.path.at(-1)!)
    if ((strategy && here?.variation && !entry.variation) || game.start !== course.root.sfen || !same(game.moves.slice(0, entry.path.length), entry.path))
      setGame({ start: course.root.sfen, moves: entry.path })
    setCursor(entry.path.length)
  }
  const finish = () => (series?.nextTopic ?? series?.back ?? lesson.leave)()
  const forward = () => {
    if (task.blocking) return task.nudge()
    if (lesson.question) return strategy ? undefined : lesson.revealQuestion()
    if (toQuestion) return lesson.setReadingIndex(lesson.readingCount - 1)
    if (!readingComplete) return lesson.setReadingIndex(readingIndex + 1)
    setHold(false)
    if (nextIndex < 0) return finish()
    go(nextIndex)
  }
  const back = () => {
    if (readingIndex > 0) return lesson.setReadingIndex(readingIndex - 1)
    setHold(true)
    go(previousIndex < 0 ? 0 : previousIndex)
  }

  const path: JosekiMove[] = lesson.node ? (findPath(course.root, lesson.node.id) ?? []) : []
  const nodes = [course.root, ...path.flatMap((b) => (b.child ? [b.child] : []))]
  const node = nodes.at(-1)!
  const immediate = script[stepIndex]
  const stepMove =
    immediate && immediate.course === course.id && immediate.path.length === played.length + 1 && same(immediate.path.slice(0, -1), played)
      ? immediate.path.at(-1)
      : undefined
  const theirTurn = !!stepMove && sideToMove(node) !== course.userSide

  useEffect(() => {
    if (!here || here.anchor || hold || pending || cursor < game.moves.length || !theirTurn || node.figures?.length) return
    return afterLanding(PLAY_MS, () => go(stepIndex), REST_MS)
  })

  useArrowKeys(!shown, forward, back)

  const upcoming = node.figures?.length ? undefined : firstFigure(node)
  const chapterName = (ja ? course.title : (course.titleEn ?? course.title)).replace(`${ja ? setup?.ja : setup?.name}: `, '')
  const text = textHere(t, ja, { course, entry: here, node, last: path.at(-1), ply: cursor, asked: !!lesson.question, lastMove, prevSfen })
  const body = (text ?? '').split('\n').filter(Boolean)
  const showTask = !!task.task && (!here?.anchor || task.open)
  const asked = !lesson.question && readingIndex === body.length ? node.branches.find((branch) => branch.kind === 'main' && branch.ask) : undefined
  const line = body[readingIndex] ?? (ja ? asked?.ask : (asked?.askEn ?? asked?.ask))
  const parts = here?.anchor ? 1 : lesson.readingCount
  const chapter = chapters.findIndex((c) => c.id === course.id)
  const end = nextIndex < 0 && chapterEnd
  const entering = !!next?.variation && !here?.variation
  const action = actionLabel(t, {
    toQuestion,
    readingComplete,
    next,
    here,
    course: course.id,
    advance: advanceCount,
    stepMove,
    theirTurn,
    sfen: liveSfen,
    notation: notation && !(strategy && theirTurn),
    nextTopic: !!series?.nextTopic,
  })
  const nextLabel = `${returning ? t('guide.backToMain') : action} ›`
  const yours = !!stepMove && !next?.variation && lesson.arrows.some((arrow) => arrow.usi === stepMove)
  const hint = here?.variation
    ? t('guide.viewingVariation')
    : yours
      ? t(notation ? 'guide.arrowHint' : 'guide.arrowTurn', { side: sideMark(course.userSide), action })
      : upcoming && !brief
        ? t('guide.stepOn')
        : ''
  const told = chapterEnd && firstSteps ? line?.replace(/\s*(?:覚え(?:ておこう|よう|ること)[：:]|Remember:).*$/, '') : line
  const shownText = !(showTask && lesson.untold) && !(chapterEnd && /^(覚え|Remember)/.test(told ?? '')) ? told : undefined
  const atStart = index === 0 && lesson.readingIndex === 0
  const setupLine = leadIn.length > 0 && cursor === leadIn.length && same(played, leadIn) && (
    <Button variant="ghost" minH="11" mb="2" onClick={() => go(script.findIndex((entry) => entry.course === course.id && entry.path.length === 0))}>
      {t('guide.fromStart')}
    </Button>
  )
  const oneMove = !task.blocking && !lesson.question && advanceCount > 1 && readingComplete && (
    <Button
      variant="ghost"
      minH="11"
      gridColumn="1 / -1"
      onClick={() => {
        setHold(true)
        go(stepIndex)
      }}
    >
      {t('guide.oneMove')}
    </Button>
  )
  const references = setup?.references && <FoldedReferences references={setup.references} ja={ja} />

  const page = (
    <>
      {showDetails && setupLine}
      {parts > 1 && showDetails && (
        <styled.p m="0 0 {spacing.2}" fontSize="xs" color="fg.muted">
          {t('guide.part', { at: readingIndex + 1, total: parts })}
        </styled.p>
      )}
      {lesson.foundLine && !lesson.question && !task.open && (lesson.foundOther || (!showTask && !chapterEnd)) && (
        <styled.p m="0 0 {spacing.2}" color="success" fontSize="sm" fontWeight="bold" role="status">
          {lesson.foundLine}
        </styled.p>
      )}
      <Grid gap="3" _narrow={shownText && lesson.question && !showTask ? { mb: '3' } : undefined}>
        {shownText && (
          <Grid
            ref={showTask || lesson.question || chapterEnd ? undefined : words}
            gap="3"
            scrollMarginTop="4"
            scrollMarginBottom="28"
            _narrow={task.open ? { display: 'none' } : undefined}
          >
            <GuideText key={shownText} text={shownText} context={lesson.annotationText} brief={brief} />
          </Grid>
        )}
        {showTask && (
          <TaskCard
            key={task.id}
            run={task}
            rule={shownText && <SquareText text={shownText} context={lesson.annotationText} />}
            onBack={!study.simple && task.blocking && !atStart ? back : undefined}
          />
        )}
      </Grid>

      {lesson.question && <QuestionCard lesson={lesson} mistake={mistake} onBack={study.simple || atStart ? undefined : back} />}
      {!study.simple && !chapterEnd && aside >= 0 && aside !== nextIndex && !task.blocking && (here?.variation || (!lesson.question && readingComplete)) && (
        <Button
          variant="ghost"
          minH="11"
          mt="2"
          onClick={() => {
            setHold(true)
            go(aside)
          }}
        >
          {t(here?.variation ? 'guide.backToMain' : 'guide.otherLine')}
        </Button>
      )}
      {!study.simple && chapterEnd && (
        <Box ref={finishCard} mt="5" scrollMarginTop="5">
          <GuideReview
            course={course}
            lesson={lesson}
            check={setup?.check}
            shuffle={series?.shuffle}
            end={end}
            playSlot={playInNav ? playSlot : null}
            lines={strategy ? sideLines(script, course.id, played) : []}
            onVisit={(line) => {
              setVisit({ ...line, course: course.id, from: index, reading: lesson.reading })
              setHold(true)
              go(line.at)
            }}
          />
        </Box>
      )}
      {showDetails && references}
    </>
  )

  return (
    <Flex direction="column" gap="2" minW="0">
      {!study.simple && (
        <GuideHeader
          ja={ja}
          script={script}
          at={index}
          chapters={chapters}
          chapter={chapter}
          ply={cursor}
          below={!!shown || !!lesson.question || task.open || (strategy && chapterEnd)}
          complete={chapterEnd}
          plain={firstSteps}
          onBack={series?.back ?? lesson.leave}
          onJump={(at) => {
            setVisit(null)
            setHold(true)
            lesson.setReadingIndex(0)
            go(at)
          }}
        />
      )}
      <Box flex="1 0 auto">
        {!study.simple && (
          <styled.h2 m="0 0 {spacing.3}" fontFamily="mincho" fontSize="lg" lineHeight="snug" _narrow={task.open ? { display: 'none' } : undefined}>
            {lesson.visibleTitle(chapterName, ja ? `第${chapter + 1}章` : `Chapter ${chapter + 1}`)}
          </styled.h2>
        )}
        {shown ? <ShownMistake course={course} node={lesson.node} mistake={shown} onBack={onRetry} /> : page}
      </Box>
      {(!study.simple || !task.open) && !shown && !lesson.question && !task.blocking && (
        <GuideNav
          hint={hint}
          label={nextLabel}
          playRef={playInNav ? setPlaySlot : undefined}
          aside={entering && readingComplete}
          weight={!chapterEnd ? 'primary' : firstSteps ? 'none' : 'secondary'}
          atStart={atStart}
          onBack={back}
          onNext={end ? finish : forward}
        >
          {showDetails && oneMove}
        </GuideNav>
      )}
      {!study.simple && !study.expanded && !shown && brief && (setupLine || oneMove || references) && (
        <GuideOptions>
          {setupLine}
          {oneMove}
          {references}
        </GuideOptions>
      )}
    </Flex>
  )
}
