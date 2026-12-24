import { Fragment, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { styled, Wrap } from 'styled-system/jsx'
import { courseProgress } from '@/app/practice'
import type { LessonMode } from '@/app/types'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import { Muted } from '@/app/panels/panels.styles'
import { onKnownSide } from '@/app/modes/lesson/finish/series'
import { LessonCard } from '@/app/modes/lesson/LessonCard'
import { LessonReferences } from '@/app/modes/lesson/LessonReferences'
import { SquareText } from '@/app/modes/lesson/SquareText'
import { describedPosition, useDescribedBoard } from '@/app/modes/lesson/describedPosition'
import { PickerIntro, PickerTitle } from '@/app/modes/lesson/lesson.styles'
import { RANDOM_KEY, store } from '@/app/modes/lesson/reading'
import { strategyById } from '@/data/strategies'
import { useLoadedCourses, type Course, type Setup } from '@/utils/model'
import { ChapterList } from './ChapterList'
import { Small } from './path.styles'
import { UnitNext } from './UnitNext'
import type { Entry, Library } from './useLibrary'

type UnitViewProps = {
  library: Library
  entry: Entry
  onOpen: (course: Course, mode: LessonMode) => void
  onSetup: (id: string) => void
  onChoose: () => void
}

function Sources({ setup, ja }: { setup: Setup; ja: boolean }) {
  if (setup.references) return <LessonReferences references={setup.references} ja={ja} color="fg.muted" fontSize="sm" mt="2" />
  if (!setup.sources.length) return null
  return (
    <Muted mt="2">
      {ja ? '出典：' : 'Source: '}
      {setup.sources.map((url, index) => (
        <Fragment key={url}>
          {index > 0 && ' · '}
          <a href={url} target="_blank" rel="noreferrer">
            {url}
          </a>
        </Fragment>
      ))}
    </Muted>
  )
}

function LastQuestion({ question, answer }: { question: string; answer: string }) {
  return (
    <styled.details data-spaced m="{spacing.3} 0" p="{spacing.2} {spacing.3}" borderRadius="md" bg="card" boxShadow="inset 0 0 0 1px {colors.border}">
      <styled.summary cursor="pointer" fontWeight="bold">
        <Marks>{question}</Marks>
      </styled.summary>
      <p>
        <Marks>{answer}</Marks>
      </p>
    </styled.details>
  )
}

const isTheirPlan = ({ main, vs, intro }: Setup) => !!vs && vs !== main && strategyById(vs)?.about?.ja === intro.ja

export function UnitView({ library, entry, onOpen, onSetup, onChoose }: UnitViewProps) {
  const { t } = useTranslation()
  const { setup, courses } = entry
  const { ja, text, finished } = library
  const intro = text(setup.intro)
  const plan = setup.plan ? text(setup.plan) : ''
  const described = `${intro}\n${plan}`
  const loaded = useLoadedCourses(courses)
  const board = useMemo(
    () => (loaded ? (describedPosition(loaded, `${setup.intro.ja}\n${setup.plan?.ja ?? ''}`) ?? (setup.path ? null : (loaded[0]?.goalSfen ?? null))) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [setup.id, !!loaded],
  )
  useDescribedBoard(board, described)
  const read = (value: string) => (board ? <SquareText text={value} context={described} /> : <Marks>{value}</Marks>)
  const open = (course: Course, mode: LessonMode = 'study') => (store(RANDOM_KEY, null), onOpen(course, mode))
  const resume = courses.find((course) => !finished.has(course.id))
  const complete = courses.length > 0 && !resume
  const at = resume ? courses.indexOf(resume) : 0
  const quizzable = courses.filter((course) => courseProgress(course).total > 0)
  const random = () => {
    store(RANDOM_KEY, setup.id)
    const pool = onKnownSide(quizzable)
    onOpen(pool[Math.floor(Math.random() * pool.length)], 'quiz')
  }
  const next = setup.path && <UnitNext library={library} entry={entry} main={complete} onSetup={onSetup} onChoose={onChoose} />
  return (
    <>
      <PickerTitle>
        <Marks>{library.fullName(setup)}</Marks>
      </PickerTitle>
      {isTheirPlan(setup) && <Small css={{ mt: '2', fontWeight: 'bold' }}>{t('path.theirPlan')}</Small>}
      <PickerIntro data-spaced kind="overview">
        {read(intro)}
      </PickerIntro>
      {plan && (
        <PickerIntro data-spaced kind="plan">
          {read(plan)}
        </PickerIntro>
      )}
      {setup.path ? (
        <>
          {complete && next}
          {courses.length > 0 && (
            <Button variant={complete ? 'secondary' : 'primary'} w="100%" minH="11" m="{spacing.2} 0" onClick={() => open(resume ?? courses[0])}>
              {complete
                ? t('path.again')
                : at > 0
                  ? ja
                    ? `第${at + 1}章から続ける`
                    : `Continue with chapter ${at + 1}`
                  : ja
                    ? '第1章を始める'
                    : 'Start chapter 1'}
            </Button>
          )}
          {courses.length > 1 && <ChapterList library={library} entry={entry} loaded={loaded} onOpen={open} />}
          {setup.check && complete && <LastQuestion question={text(setup.check.question)} answer={text(setup.check.answer)} />}
          {!complete && next}
        </>
      ) : (
        <>
          {courses.length > 0 && (
            <Wrap gap="2" align="center" mt="2">
              <Button variant="primary" onClick={() => open(courses[0])}>
                {ja ? '最初の手順から学ぶ' : 'Study the first line'}
              </Button>
              {quizzable.length > 1 && <Button onClick={random}>{t('lesson.randomQuiz')}</Button>}
            </Wrap>
          )}
          {courses.map((course) => (
            <LessonCard key={course.id} course={course} prefix={library.name(setup)} onOpen={open} />
          ))}
        </>
      )}
      <Sources setup={setup} ja={ja} />
    </>
  )
}
