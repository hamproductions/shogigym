import { SquareText } from '@/app/modes/lesson/SquareText'
import { useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { LABELS } from '@/utils/analysis'
import i18n from '@/utils/i18n'
import { catalogLoaded, useCourseVersion } from '@/utils/model'
import { moveText } from '@/utils/shogi'
import { useSession } from '@/app/hooks/session'
import { FlipMarks } from '@/app/ui/SideMark'
import { lessonText, lineOf, mainBranch, setupOf } from '@/utils/book'
import { mistakeLabel, type ShownMistake as Mistake } from '@/utils/mistake'
import { sideMark } from '@/utils/notation'
import { moveGloss } from '@/app/pieces'
import type { Level } from '@/app/types'
import { Button } from '@/app/ui/Button'
import { Card } from '@/app/ui/Card'
import { Kbd } from '@/components/ui'
import { Box, styled } from 'styled-system/jsx'
import { Muted, NarrowColumn, Result } from '@/app/panels/panels.styles'
import { feedback, paneCard } from './lesson.styles'
import { QuestionCard } from './QuestionCard'
import { LearnPage, type LearnActions } from './LearnPage'
import { PanelSkeleton } from '@/app/panels/PanelSkeleton'
import { LessonGuide } from './LessonGuide'
import { LineDone } from './LineDone'
import { MistakeVerdict } from './MistakeVerdict'
import { PositionJump } from './PositionJump'
import { SeriesNav } from './SeriesNav'
import { isBeginnerUnit } from './finish/beginner'
import { FinishContext } from './finish/finishContext'
import type { PlayOut } from './finish/playOut'
import { ShownMistake } from './guide/ShownMistake'
import { nextCourseAfter, seriesOf } from './finish/series'
import type { Lesson } from './useLesson'
import { Marks } from '@/app/ui/SideMark'
import { AskWhatIf } from './offbook/AskWhatIf'
import { LeftLineCard } from './offbook/LeftLineCard'
import { RoundCard } from './offbook/RoundCard'
import { RoundDone } from './offbook/RoundDone'
import { WhatIfCard } from './offbook/WhatIfCard'
import { logPractice } from '@/app/daily'
import { trackOf } from '@/app/path'
import { markChapterFinished } from '@/data/curriculum'

type LessonPaneProps = {
  lesson: Lesson
  mistake: Mistake | null
  mistakePreview: boolean
  level: Level
  reply: { usi: string; note?: string } | null
  onPlayReply: (usi: string) => void
  lastNote?: string
  onBack: () => void
  onPlayOut?: PlayOut
  learn: LearnActions
}

export function LessonPane({ onPlayOut, ...pane }: LessonPaneProps) {
  const { level } = pane
  const finish = useMemo(() => ({ level, onPlayOut }), [level, onPlayOut])
  return (
    <FinishContext value={finish}>
      <LessonBody {...pane} />
    </FinishContext>
  )
}

function LessonBody({ lesson, mistake, mistakePreview, level, reply, onPlayReply, lastNote, onBack, learn }: Omit<LessonPaneProps, 'onPlayOut'>) {
  const { t } = useTranslation()
  const { study, course, game, liveSfen: sfen, userSide, lastMove, prevSfen, preview, atEnd, flipped } = useSession()
  const { lessonMode, score, justRight, checking, progress, done, asking, example, offBook, good, showAnswer } = lesson
  useCourseVersion()
  const { finishedNow } = lesson
  useEffect(() => {
    if (!done || !course || !lesson.readingComplete || !finishedNow()) return
    const opening = !setupOf(course)?.path
    const line = lineOf(course, lessonMode === 'quiz' || opening ? game.moves : [])
    if (lesson.node?.id !== line.end.id) return
    if (opening && (lesson.jumped || lesson.incompleteOpening)) return
    markChapterFinished(course.id)
    logPractice(trackOf(course), course.id)
  }, [done, course, lessonMode, game.moves, lesson.readingComplete, lesson.node?.id, lesson.jumped, lesson.incompleteOpening, finishedNow])
  if (!course && !catalogLoaded()) return <PanelSkeleton />
  if (!course) return <LearnPage lesson={lesson} level={level} {...learn} />
  const side = sideMark(userSide)
  const series = seriesOf(course, lesson)
  const nextCourse = series ? null : nextCourseAfter(course)
  const whatIf = preview && !mistake ? preview.title : null
  const theirs = reply ?? (lessonMode === 'quiz' ? undefined : mainBranch(lesson.node))
  const card = paneCard({ study: lessonMode === 'study' })
  const setup = setupOf(course)
  const beginner = isBeginnerUnit(course)
  const courseTitle = i18n.language === 'ja' ? course.title : (course.titleEn ?? course.title)
  const chapterTitle = courseTitle.replace(`${i18n.language === 'ja' ? setup?.ja : setup?.name}: `, '')
  if (setupOf(course)?.path && lessonMode === 'study' && !(mistakePreview && mistake && !beginner) && !offBook && !whatIf)
    return (
      <NarrowColumn display="grid" gridTemplateColumns="minmax(0, 1fr)" minH="100%">
        <LessonGuide course={course} lesson={lesson} series={series} mistake={mistake} shown={mistakePreview ? mistake : null} onRetry={onBack} />
      </NarrowColumn>
    )
  return (
    <NarrowColumn>
      {!study.simple && setup?.path && lessonMode === 'quiz' && (
        <styled.h3 m="0 0 {spacing.2}" fontFamily="mincho" fontSize="lg" lineHeight="snug" _narrow={{ order: '-3' }}>
          {lesson.visibleTitle(chapterTitle, t('app.lesson'))}
        </styled.h3>
      )}
      {lesson.revisedOpening && (
        <Muted role="status" m="0 0 {spacing.2}" _narrow={{ order: '-5' }}>
          {t('learn.revisedLine')}
        </Muted>
      )}
      {!study.simple && series && <SeriesNav series={series} lessonMode={lessonMode} />}
      {!study.simple && lessonMode === 'study' && <PositionJump course={course} lesson={lesson} />}
      {!study.simple && lesson.skipSetup && !mistake && (
        <Button minH="11" mb="2" onClick={lesson.skipSetup} _narrow={{ order: '-2' }}>
          {i18n.language === 'ja' ? '最初の問題まで進む' : 'Skip to the first question'}
        </Button>
      )}
      {!study.simple && progress && progress.total > 0 && (
        <styled.span color="fg.muted" fontSize="xs" fontWeight="bold">
          {progress.questions
            ? i18n.language === 'ja'
              ? `答えた問題 ${progress.done} / ${progress.total}`
              : `Questions answered ${progress.done} / ${progress.total}`
            : t(setup?.path ? 'lesson.yourMoves' : 'learn.lineMoves', { value: progress.done, total: progress.total })}
        </styled.span>
      )}
      {!study.simple && lessonMode === 'quiz' && (
        <styled.p
          display="flex"
          gap="3"
          m="{spacing.2.5} 0 0"
          fontWeight="bold"
          h="calc(1em * {lineHeights.normal})"
          overflowX="auto"
          whiteSpace="nowrap"
          flexShrink="0"
          _narrow={{ order: '-2', m: '0 0 {spacing.2.5}' }}
        >
          <styled.span className="right" flexShrink="0" color="success">
            ✓ {score.right}
          </styled.span>
          <styled.span className="wrong" flexShrink="0" color="danger">
            ✗ {score.wrong}
          </styled.span>
          {justRight && !mistake && !done && (
            <styled.span flexShrink="0" ml="1.5" fontWeight="medium" color="success">
              {t('lesson.rightThatIsTheLesson')}
            </styled.span>
          )}
        </styled.p>
      )}
      {lesson.round && !lesson.round.left && (
        <Muted m="{spacing.2} 0 0" _narrow={{ order: '-2', m: '0 0 {spacing.2.5}' }}>
          {t('offBook.round.running')}
        </Muted>
      )}
      {mistakePreview && mistake && beginner ? (
        <ShownMistake course={course} node={lesson.node} mistake={mistake} className={card} onBack={onBack} />
      ) : mistakePreview && mistake ? (
        <MistakeVerdict course={course} lesson={lesson} mistake={mistake} className={card} onBack={onBack} />
      ) : offBook ? (
        <LeftLineCard course={course} lesson={lesson} className={card} />
      ) : whatIf ? (
        <WhatIfCard course={course} className={card} />
      ) : lesson.round?.over ? (
        <RoundDone key={lesson.round.path.join()} course={course} lesson={lesson} round={lesson.round} className={card} />
      ) : example ? (
        <Card className={card}>
          <strong role="status">{t('learn.exampleMistake')}</strong>
          <Button variant="primary" minH="11" mt="2" onClick={() => onPlayReply(example.usi)}>
            <Marks>{t('learn.playExample', { move: moveText(sfen, example.usi) })}</Marks>
          </Button>
        </Card>
      ) : lesson.round?.asking && lesson.round.left && asking && !showAnswer ? (
        <RoundCard lesson={lesson} left={lesson.round.left} mistake={mistake} />
      ) : done ? (
        <LineDone lesson={lesson} course={course} series={series} nextCourse={nextCourse} className={card} />
      ) : lesson.questionOpen && !mistakePreview ? (
        <QuestionCard lesson={lesson} mistake={mistake} />
      ) : asking ? (
        <Card className={card}>
          {lessonMode === 'study' || showAnswer ? (
            <>
              <strong>
                <FlipMarks flipped={flipped}>{t('lesson.yourMoveAs', { side })}</FlipMarks>
              </strong>
              {good.map((g) => (
                <Box key={g.usi} mt="1.5">
                  <styled.span color="success" fontFamily="mincho" fontWeight="heavy" fontSize="xl">
                    <FlipMarks flipped={flipped}>{moveText(sfen, g.usi)}</FlipMarks>
                  </styled.span>
                  {level === 'new' && (
                    <styled.span display="block" color="fg.muted" fontSize="xs">
                      {moveGloss(sfen, g.usi)}
                    </styled.span>
                  )}
                  {g.note && (
                    <styled.p m="{spacing.0.5} 0 0" fontFamily="mincho">
                      <SquareText text={g.note} context={lesson.annotationText} />
                    </styled.p>
                  )}
                </Box>
              ))}
              <Muted>{t('lesson.playItOnTheBoard')}</Muted>
            </>
          ) : (
            <>
              <strong>
                <FlipMarks flipped={flipped}>{lesson.quizTask ?? t('lesson.yourMoveAsFindThe', { side })}</FlipMarks>
              </strong>
              <Button minH="11" variant="ghost" alignSelf="flex-start" mt="2" disabled={checking} onClick={lesson.revealAnswer}>
                {t('lesson.showMeTheAnswer')}
              </Button>
            </>
          )}
          <div className={feedback({ floating: lessonMode === 'study' })} role="status">
            {checking ? (
              <Muted m="0">{t('lesson.checkingThatMove')}</Muted>
            ) : mistake && !mistakePreview ? (
              <Result tone={lesson.aside ? 'none' : 'wrong'} bg={lesson.aside ? 'surface.2' : undefined}>
                <Marks>
                  {lesson.aside ??
                    t('lesson.wasLabel', {
                      move: moveText(sfen, mistake.usi),
                      label: LABELS[mistakeLabel(mistake) ?? 'mistake'].text,
                    })}
                </Marks>
              </Result>
            ) : null}
          </div>
        </Card>
      ) : (
        <Card className={card}>
          <strong>
            <Marks>{theirs ? t('lesson.theirMove', { move: moveText(sfen, theirs.usi) }) : t('lesson.theirMove2')}</Marks>
          </strong>
          {level === 'new' && theirs && (
            <styled.span display="block" color="fg.muted" fontSize="xs">
              {moveGloss(sfen, theirs.usi)}
            </styled.span>
          )}
          {theirs?.note && (
            <p>
              <SquareText text={theirs.note} context={lesson.annotationText} />
            </p>
          )}
          {theirs && (lessonMode === 'study' || !atEnd) ? (
            <Button variant="primary" onClick={() => onPlayReply(theirs.usi)}>
              {t('lesson.playTheirMove')} <Kbd>Space</Kbd>
            </Button>
          ) : (
            <Muted>{theirs ? t('lesson.comingInAMoment') : t('lesson.noBookReply')}</Muted>
          )}
          {theirs && lessonMode === 'study' && <AskWhatIf />}
        </Card>
      )}
      {lesson.foundLine && !lesson.questionOpen && !mistakePreview && (
        <styled.p m="{spacing.3} 0 0" color="success" fontSize="sm" fontWeight="bold" role="status">
          {lesson.foundLine}
        </styled.p>
      )}
      {lastMove && prevSfen && lastNote && !lesson.closingNote && !lesson.hidesAnswer && !mistakePreview && !lesson.round?.asking && !lesson.round?.over && (
        <Box m="{spacing.3} 0 0" fontFamily="mincho" fontSize="sm" lineHeight="mincho">
          <Muted as="span">
            <Marks>{t('lesson.lastMove', { move: moveText(prevSfen, lastMove) })}</Marks>
          </Muted>
          <styled.p m="{spacing.0.5} 0 0">
            <SquareText text={lastNote} context={lesson.annotationText} />
          </styled.p>
        </Box>
      )}
      {!lastMove && !lesson.hidesAnswer && course.root.comment && (
        <styled.p m="{spacing.3} 0 0" fontFamily="mincho" fontSize="sm" lineHeight="mincho">
          <SquareText text={lessonText(course.root.comment, course.root.commentEn, i18n.language, course) ?? ''} />
        </styled.p>
      )}
      {!study.simple && (
        <styled.button
          display="block"
          w="100%"
          mt="3"
          p="{spacing.2.5} {spacing.3}"
          border="1px dashed {colors.border.strong}"
          borderRadius="lg"
          textAlign="left"
          fontWeight="bold"
          fontSize="sm"
          transition="background {durations.fast}"
          _hover={{ bg: 'surface.2' }}
          onClick={lesson.explore}
        >
          {t('lesson.tryYourOwnMovesFrom')}
          <styled.span display="block" fontWeight="regular" fontSize="xs" color="fg.muted">
            {t('lesson.opensThisPositionInAnalyze')}
          </styled.span>
        </styled.button>
      )}
      {!study.simple && course.source && (
        <styled.details mt="4" color="fg.muted" fontSize="xs">
          <styled.summary cursor="pointer">{t('lesson.source')}</styled.summary>
          <styled.p m="{spacing.1.5} 0 0">{course.source}</styled.p>
        </styled.details>
      )}
    </NarrowColumn>
  )
}
