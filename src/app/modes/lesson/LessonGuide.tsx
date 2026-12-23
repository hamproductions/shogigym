import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { coursesOf, setupOf } from '@/utils/book'
import { courseById, findPath, sideToMove, type Course, type JosekiMove } from '@/utils/model'
import { moveText } from '@/utils/shogi'
import { sideMark } from '@/utils/notation'
import { lessonLeadIn } from '@/utils/lessonLeadIn'
import type { ShownMistake } from '@/utils/mistake'
import { scrollPanelTop } from '@/app/hooks/useLayout'
import { useSession } from '@/app/hooks/session'
import { FlipMarks } from '@/app/ui/SideMark'
import { Button } from '@/app/ui/Button'
import { Box, Grid, styled } from 'styled-system/jsx'
import { BackLink } from '@/app/panels/panels.styles'
import { useFinish } from './finish/finishContext'
import { actionLabel } from './guide/actionLabel'
import { GuideHeader } from './guide/GuideHeader'
import { isBeginnerUnit } from './finish/beginner'
import { GuideReview } from './guide/GuideReview'
import { GuideText } from './guide/GuideText'
import { firstFigure, same, scriptOf } from './guide/script'
import { QuestionCard } from './QuestionCard'
import { TaskCard } from './tasks/TaskCard'
import type { Lesson } from './useLesson'
import { LessonReferences } from './LessonReferences'

type Series = {
  shuffle: (() => void) | null
  back: () => void
  nextTopic: (() => void) | undefined
}

const PLAY_MS = 650
const positions = new Map<string, number>()

type Props = { course: Course; lesson: Lesson; series: Series | null; mistake: ShownMistake | null }

export function LessonGuide({ course, lesson, series, mistake }: Props) {
  const { t, i18n } = useTranslation()
  const ja = i18n.language === 'ja'
  const brief = useFinish().level === 'new'
  const { game, cursor, setGame, setCursor, setSelection, setPromotion, play, liveSfen, flipped, lastMove, prevSfen } = useSession()
  const setup = setupOf(course)
  const key = setup?.id ?? course.id
  const chapters = setup ? coursesOf(setup.courseIds) : [course]
  const leadIn = lessonLeadIn(course.root)
  const [script] = useState(() => scriptOf(chapters))
  const [hold, setHold] = useState(false)
  const [pending, setPending] = useState(false)
  const [index, setIndexState] = useState(() => positions.get(key) ?? 0)
  const setIndex = (value: number) => {
    positions.set(key, value)
    setIndexState(value)
  }
  const played = game.moves.slice(0, cursor)
  const here = script[index]
  const readingIndex = here?.anchor ? 0 : lesson.readingIndex
  const readingComplete = here?.anchor ? !lesson.unread : lesson.readingComplete
  const toQuestion = lesson.unread && (!!here?.anchor || readingIndex === lesson.readingCount - 2)
  const { task } = lesson
  const synced = !!here && here.course === course.id && same(here.path, played)
  const firstSteps = isBeginnerUnit(course)
  const straightOn = firstSteps && lesson.answered
  const nextIndex = script.findIndex((entry, i) => i > index && entry.pause && !(straightOn && (entry.variation || entry.anchor)))
  const previousIndex = script.findLastIndex((entry, i) => i < index && entry.pause)
  const next = script[nextIndex]
  const advanceCount = next?.course === course.id && same(next.path.slice(0, played.length), played) ? next.path.length - played.length : 0

  const words = useRef<HTMLDivElement>(null)
  useEffect(() => {
    scrollPanelTop()
    const frame = requestAnimationFrame(() => words.current?.scrollIntoView({ block: 'nearest' }))
    return () => cancelAnimationFrame(frame)
  }, [course.id, liveSfen, lesson.readingIndex])

  useEffect(() => {
    if (synced || pending) return
    const near = script.findIndex((entry, i) => i >= index - 1 && entry.course === course.id && same(entry.path, played))
    const found = near >= 0 ? near : script.findIndex((entry) => entry.course === course.id && same(entry.path, played))
    if (found >= 0) {
      positions.set(key, found)
      setIndexState(found)
    }
  })

  const go = (target: number) => {
    const entry = script[target]
    if (!entry) return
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
    if (entry.path.length === played.length + 1 && same(entry.path.slice(0, -1), played)) return play(entry.path.at(-1)!)
    if (game.start !== course.root.sfen || !same(game.moves.slice(0, entry.path.length), entry.path)) setGame({ start: course.root.sfen, moves: entry.path })
    setCursor(entry.path.length)
  }
  const finish = () => (series?.nextTopic ?? series?.back ?? lesson.leave)()
  const forward = () => {
    if (task.blocking) return task.nudge()
    if (lesson.question) return lesson.revealQuestion()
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
  const immediate = script[straightOn ? nextIndex : index + 1]
  const stepMove =
    immediate && immediate.course === course.id && immediate.path.length === played.length + 1 && same(immediate.path.slice(0, -1), played)
      ? immediate.path.at(-1)
      : undefined
  const theirTurn = !!stepMove && sideToMove(node) !== course.userSide

  useEffect(() => {
    if (here?.anchor || hold || pending || cursor < game.moves.length || !synced || !theirTurn || node.figures?.length) return
    const id = setTimeout(() => go(index + 1), PLAY_MS)
    return () => clearTimeout(id)
  })

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
      if (event.target instanceof HTMLElement && event.target.closest('input, textarea, select, [role="tab"], [contenteditable="true"], [data-board-pad]'))
        return
      event.preventDefault()
      event.stopImmediatePropagation()
      if (event.key === 'ArrowRight') forward()
      else back()
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  })

  const upcoming = node.figures?.length ? undefined : firstFigure(node)
  const figure = node.comment || node.commentEn ? node : undefined
  const lastNote = path.at(-1) && (ja ? path.at(-1)!.note : (path.at(-1)!.noteEn ?? path.at(-1)!.note))
  const chapterName = (ja ? course.title : (course.titleEn ?? course.title)).replace(`${ja ? setup?.ja : setup?.name}: `, '')
  const text = here?.anchor
    ? here.anchor === 'branch'
      ? ja
        ? `${cursor}手目に戻りました。ここから、別の手を見ます。`
        : `Back after move ${cursor}. Now look at another move.`
      : ja
        ? cursor === 0
          ? 'この章の最初の局面に戻りました。'
          : `レッスンの続きに戻りました（${cursor}手目）。`
        : cursor === 0
          ? 'Back at the start of this chapter.'
          : `Back to the lesson, after move ${cursor}.`
    : figure
      ? ja
        ? figure.comment
        : (figure.commentEn ?? figure.comment)
      : lesson.question && lastMove && prevSfen
        ? t('lesson.theyPlayed', { move: moveText(prevSfen, lastMove) })
        : (lastNote ??
          (lesson.question
            ? ''
            : ja
              ? '次の解説図まで、一手ずつ進めて駒の動きを確かめましょう。'
              : 'Follow each move on the board until the next explanation.'))
  const body = (text ?? '').split('\n').filter(Boolean)
  const showTask = !!task.task && (!here?.anchor || task.open)
  const asked = !lesson.question && readingIndex === body.length ? node.branches.find((branch) => branch.kind === 'main' && branch.ask) : undefined
  const line = body[readingIndex] ?? (ja ? asked?.ask : (asked?.askEn ?? asked?.ask))
  const parts = here?.anchor ? 1 : lesson.readingCount
  const chapter = chapters.findIndex((c) => c.id === course.id)
  const end = nextIndex < 0 && readingComplete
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
    nextTopic: !!series?.nextTopic,
  })
  const nextLabel = `${action} ›`
  const yours = !!stepMove && !next?.variation && lesson.arrows.some((arrow) => arrow.usi === stepMove)
  const hint = here?.variation
    ? t('guide.viewingVariation')
    : yours
      ? t('guide.arrowHint', { side: sideMark(course.userSide), action })
      : upcoming && !brief
        ? ja
          ? '手順を進めて、駒の動きを確かめましょう。'
          : 'Step through the moves and follow the pieces.'
        : ''
  const chapterEnd = readingComplete && (!next || next.course !== course.id)
  const told = chapterEnd && firstSteps ? line?.replace(/\s*(?:覚え(?:ておこう|よう|ること)[：:]|Remember:).*$/, '') : line
  const finishCard = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (chapterEnd && firstSteps) finishCard.current?.scrollIntoView({ block: 'nearest' })
  }, [chapterEnd, firstSteps, course.id])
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
        go(index + 1)
      }}
    >
      {t('guide.oneMove')}
    </Button>
  )
  const references = setup?.references && (
    <styled.details mt="3" color="fg.muted" fontSize="xs">
      <styled.summary cursor="pointer">{ja ? '参考資料' : 'References'}</styled.summary>
      <LessonReferences references={setup.references} ja={ja} mt="2" />
    </styled.details>
  )

  return (
    <Grid gridTemplateColumns="minmax(0, 1fr)" gap="2" _narrow={{ display: 'flex', flexDirection: 'column' }}>
      <GuideHeader
        ja={ja}
        script={script}
        at={index}
        chapters={chapters}
        chapter={chapter}
        ply={cursor}
        below={!!lesson.question || task.open}
        plain={firstSteps}
        onBack={series?.back ?? lesson.leave}
        onJump={(at) => {
          setHold(true)
          lesson.setReadingIndex(0)
          go(at)
        }}
      />
      <Box minHeight="0">
        <styled.h3 m="0 0 {spacing.3}" fontFamily="mincho" fontSize="lg" lineHeight="snug">
          {lesson.visibleTitle(chapterName, ja ? `第${chapter + 1}章` : `Chapter ${chapter + 1}`)}
        </styled.h3>
        {!brief && setupLine}
        {parts > 1 && !brief && (
          <styled.p m="0 0 {spacing.2}" fontSize="xs" color="fg.muted">
            {t('guide.part', { at: readingIndex + 1, total: parts })}
          </styled.p>
        )}
        {lesson.foundLine && !lesson.question && !task.open && (
          <styled.p m="0 0 {spacing.2}" color="success" fontSize="sm" fontWeight="bold" role="status">
            {lesson.foundLine}
          </styled.p>
        )}
        <Grid gap="3">
          {told && !(showTask && lesson.untold) && !(chapterEnd && /^(覚え|Remember)/.test(told)) && (
            <Grid ref={showTask || lesson.question || chapterEnd ? undefined : words} gap="3" scrollMarginTop="4" scrollMarginBottom="28">
              <GuideText key={told} text={told} context={lesson.annotationText} brief={brief} />
            </Grid>
          )}
          {showTask && <TaskCard key={task.id} run={task} onBack={task.blocking && !atStart ? back : undefined} />}
        </Grid>

        {lesson.question && <QuestionCard lesson={lesson} mistake={mistake} onBack={atStart ? undefined : back} />}
        {chapterEnd && (
          <Box ref={finishCard}>
            <GuideReview course={course} lesson={lesson} check={setup?.check} shuffle={series?.shuffle} end={end} />
          </Box>
        )}
        {!brief && references}
      </Box>
      {!lesson.question && !task.blocking && (
        <Grid
          position={chapterEnd && firstSteps ? 'static' : 'sticky'}
          bottom="0"
          zIndex="hud"
          gap="1.5"
          py="2"
          bg="panel"
          borderTop="1px solid {colors.border}"
          _compact={{ bottom: '-6' }}
        >
          {hint && (
            <styled.p minHeight="1.5em" m="0" overflow="hidden" color="fg.muted" fontSize="xs" role="status">
              <FlipMarks flipped={flipped}>{hint}</FlipMarks>
            </styled.p>
          )}
          <styled.nav display="grid" gridTemplateColumns="1fr 2fr" gap="2" mt="2" aria-label={ja ? '手順の移動' : 'Moves'}>
            <Button minH="11" disabled={atStart} onClick={back} aria-keyshortcuts="ArrowLeft">
              ‹ {ja ? '戻る' : 'Back'}
            </Button>
            {entering && readingComplete ? (
              <BackLink minH="11" onClick={forward} aria-keyshortcuts="ArrowRight">
                {nextLabel}
              </BackLink>
            ) : (
              !(chapterEnd && firstSteps) && (
                <Button minH="11" variant={chapterEnd ? 'secondary' : 'primary'} onClick={end ? finish : forward} aria-keyshortcuts="ArrowRight">
                  <FlipMarks flipped={flipped}>{nextLabel}</FlipMarks>
                </Button>
              )
            )}
            {!brief && oneMove}
          </styled.nav>
        </Grid>
      )}
      {brief && (setupLine || oneMove || references) && (
        <styled.details color="fg.muted" fontSize="sm">
          <styled.summary cursor="pointer" minH="11" alignContent="center">
            {t('guide.options')}
          </styled.summary>
          <Grid gap="2">
            {setupLine}
            {oneMove}
            {references}
          </Grid>
        </styled.details>
      )}
    </Grid>
  )
}
