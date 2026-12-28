import { LESSON_SHEET, libraryHeight } from '@/app/hooks/useLayout'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { InitialPositionSFEN, Square } from 'tsshogi'
import { courseTitle, findPath, loadCourse, type Course, type JosekiNode } from '@/utils/model'
import { moveText, positionOf } from '@/utils/shogi'
import { putOff, recordMiss } from '@/utils/srs'
import { questionKey } from '@/app/modes/drill/positionCards'
import type { BoardArrow } from '@/rendering/Board3D'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import type { Mistakes } from '@/app/hooks/useMistake'
import type { Load, Snapshot } from '@/app/hooks/useModeSwitch'
import { courseNodeAt, goodBranches, lessonText, lineOf, mainBranch, setupOf, strip } from '@/utils/book'
import { sfenAfter, sideMark, squareName } from '@/utils/notation'
import { markOpened } from '@/app/practice'
import { freshScore, type LessonMode, type Score, type Tab } from '@/app/types'
import { moveGloss } from '@/app/pieces'
import { lessonLeadIn } from '@/utils/lessonLeadIn'
import { isLessonAnswer } from '@/utils/lessonMoves'
import { isBeginnerUnit, isStrategyUnit } from './finish/beginner'
import { figureMarks, type MentionMove } from './figureMarks'
import { readsNotation } from './guide/notation'
import type { SideLine } from './guide/script'
import { roundQuestion, setRound, useRound } from './offbook/round'
import { withoutAnswers } from './tasks/marks'
import { castleById } from '@/features/castles/castles'
import { clearLearnBoard, useLearnView } from './learnView'
import { lineProgress, openingSetup, studyBranch, studyQuestion } from './study'
import { useTask } from './tasks/useTask'
import { useAnswer, type Found } from './useAnswer'
import { useAttempts } from './useAttempts'
import { tellMissing } from '@/utils/missing'
import { useTrail, withTrail } from './useTrail'

const LESSON_GREEN = '#4f8a2a'
const LAST_TEXT = 999

type OpenOptions = { finished?: boolean; keepSheet?: boolean; signal?: AbortSignal }
type LessonDeps = { mistakes: Mistakes; load: Load; setTab: (tab: Tab) => void; setSheetOpen: (open: boolean, height?: number) => void; compact: boolean }

export function useLesson(session: BoardSession, { mistakes, load, setTab, setSheetOpen, compact }: LessonDeps) {
  const { t, i18n } = useTranslation()
  const { mode, course, nodes, liveSfen, cursor, game, preview, toMove, userSide, atEnd } = session
  const [lessonMode, setLessonMode] = useState<LessonMode>('study')
  const [answerAt, setAnswerAt] = useState<string | null>(null)
  const [score, setScore] = useState<Score>(freshScore)
  const [jumped, setJumped] = useState<'map' | 'back' | null>(null)
  const [justRight, setJustRight] = useState(false)
  const [revised, setRevised] = useState<Snapshot['game']>()
  const [pickerSetup, setPickerSetup] = useState<string | null>(null)
  const [mapOpen, setMapOpen] = useState(false)
  const learnView = useLearnView()
  const castle = castleById(learnView.castle)
  const building = castle
    ? t('castles.phone', { name: i18n.language === 'ja' ? castle.name.ja : castle.name.en })
    : learnView.reading
      ? t('readPieces.title')
      : undefined
  const [reading, setReading] = useState({ position: '', index: 0 })
  const [visit, setVisit] = useState<(SideLine & { course: string; from: number; reading: typeof reading }) | null>(null)
  const [asks, setAsks] = useState<Record<string, 'found' | 'helped'>>({})
  const [found, setFound] = useState<Found | null>(null)
  const tried = useAttempts()
  const answerKey = `${cursor}:${strip(liveSfen)}`
  const showAnswer = answerAt === answerKey

  const progress = useMemo(
    () => (course ? lineProgress(course, game.moves, cursor, lessonMode === 'quiz', tried.answered) : null),
    [course, cursor, game.moves, lessonMode, tried.answered],
  )

  const active = mode === 'lesson' && !!course
  const played = useMemo(() => game.moves.slice(0, cursor), [game.moves, cursor])
  const round = useRound(active && lessonMode === 'quiz' ? course : null, played)
  const node = useMemo(
    () => (active && course ? courseNodeAt(course, played, liveSfen, i18n.language) : undefined),
    [active, course, played, liveSfen, i18n.language],
  )
  const choices = goodBranches(node)
  const good = toMove === userSide ? choices.filter(isLessonAnswer) : choices
  const example = active && !preview && !good.length && choices.length ? mainBranch(node) : undefined
  const { setSourceMarks } = session
  const readingPosition = `${course?.id}:${played.join(' ')}:${liveSfen}`
  const readingParts = (course ? lessonText(node?.comment, node?.commentEn, i18n.language, course) : undefined)?.split('\n').filter(Boolean) ?? []
  const guided = lessonMode === 'study' && !!course && !!setupOf(course)?.path
  const figures = node?.figures
  const aligned = guided && figures?.length === readingParts.length
  const nextAsked = course && lessonMode === 'study' ? studyBranch(course, node) : undefined
  const setup = active && course && !guided && lessonMode === 'study' && !game.moves.length && !preview ? openingSetup(course) : undefined
  const readingCount = readingParts.length + (aligned && nextAsked && figures.at(-1)?.task ? 1 : 0)
  const readingIndex = reading.position === readingPosition ? Math.min(reading.index, Math.max(0, readingCount - 1)) : 0
  const figure = aligned ? figures[readingIndex] : undefined
  const courseId = course?.id
  const slot = useMemo(
    () => (active && !preview && courseId && figure?.task ? { id: `${courseId}:${figure.id}`, courseId, task: figure.task } : null),
    [active, preview, courseId, figure],
  )
  const task = useTask(session, slot)
  const readingComplete = !task.blocking && (!guided || readingIndex >= readingCount - 1)
  const askedBranch = readingComplete && !task.open ? nextAsked : undefined
  const asking = active && !preview && toMove === userSide && good.length > 0
  const offBook = active && !preview && !node
  const done = active && atEnd && !preview && !!node && node.branches.filter((b) => b.kind !== 'deviation').length === 0
  const incompleteOpening = !!course && done && !setupOf(course)?.path && !progress?.complete
  const openLine = useRef('')
  useEffect(() => {
    if (active && course && (atEnd || jumped === 'map') && !(done && readingComplete) && !preview) openLine.current = course.id
  }, [active, course, atEnd, done, readingComplete, preview, game.moves, jumped])
  const finishedNow = useCallback(() => !!course && openLine.current === course.id, [course])
  const waitingForReply = active && lessonMode === 'study' && !task.visible && !asking && !example && !done && !preview && !mistakes.mistake
  const question = asking && askedBranch && !asks[answerKey] ? studyQuestion(askedBranch, good.length, i18n.language) : undefined
  const questionOpen = !!question
  const unread = guided && asking && !!nextAsked && !questionOpen && !asks[answerKey]
  const secretUsi = questionOpen || unread ? nextAsked?.usi : undefined
  const concealTitle = !showAnswer && !asks[answerKey] && (lessonMode === 'quiz' || !!nextAsked)
  const titleNamesAnswer = (title: string) =>
    concealTitle &&
    choices.filter(isLessonAnswer).some(({ usi }) => {
      const target = Square.newByUSI(usi.slice(2, 4))
      return !!target && title.normalize('NFKC').includes(squareName(target))
    })
  const visibleTitle = (title: string, fallback: string) => (titleNamesAnswer(title) ? (titleNamesAnswer(fallback) ? t('app.lesson') : fallback) : title)
  const hidesAnswer = asking && (lessonMode === 'quiz' ? !showAnswer : !guided && !!secretUsi)
  const lastBranch = useMemo(
    () =>
      course && cursor > 0
        ? courseNodeAt(course, played.slice(0, -1), session.sfens[cursor - 1], i18n.language)?.branches.find((branch) => branch.usi === played.at(-1))
        : undefined,
    [course, cursor, played, session.sfens, i18n.language],
  )
  const closingNote = done && course && !setupOf(course)?.path ? lastBranch?.note : undefined
  const untold = !!task.task && readingParts[readingIndex] === task.done
  const annotationText = [
    guided ? (untold ? undefined : readingParts[readingIndex]) : course ? lessonText(node?.comment, node?.commentEn, i18n.language, course) : undefined,
    ...(!hidesAnswer && !secretUsi && !task.visible ? good.map((branch) => branch.note) : []),
    lastBranch?.note,
  ]
    .filter(Boolean)
    .join('\n')
  const { visible: taskShown, marked: taskMarked, decorate } = task
  const ended = guided && done && readingComplete && !taskShown && node.id === lineOf(course, []).end.id
  const trail = useTrail(ended, {
    id: courseId ?? '',
    sfens: session.sfens,
    moves: played,
    from: course ? lessonLeadIn(course.root).length : 0,
    side: userSide,
  })
  useEffect(() => {
    if (!active) return
    if (hidesAnswer) return setSourceMarks(null)
    const moves: MentionMove[] = []
    if (lastBranch && session.sfens[cursor - 1]) moves.push({ sfen: session.sfens[cursor - 1], usi: lastBranch.usi })
    if (done && !guided) return setSourceMarks(closingNote ? figureMarks([], liveSfen, false, closingNote, moves) : null)
    const walk = (at: JosekiNode) => {
      for (const branch of at.branches) {
        if (at === node && branch.usi === secretUsi) continue
        moves.push({ sfen: at.sfen, usi: branch.usi })
        if (branch.child) walk(branch.child)
      }
    }
    if (node) walk(node)
    if (course && node !== course.root) walk(course.root)
    const visible = secretUsi ? figures?.map((figure) => withoutAnswers(figure, [secretUsi.slice(2, 4)])) : figures
    const selected = guided && visible && visible.length === readingParts.length ? visible.slice(readingIndex, readingIndex + 1) : visible
    const marks = selected || annotationText ? figureMarks(selected ?? [], liveSfen, cursor === 0, annotationText, moves) : null
    setSourceMarks(withTrail(marks && taskMarked ? decorate(marks) : marks, trail, liveSfen))
  }, [
    active,
    figures,
    annotationText,
    course,
    node,
    lastBranch,
    session.sfens,
    liveSfen,
    cursor,
    setSourceMarks,
    guided,
    readingParts.length,
    readingIndex,
    hidesAnswer,
    closingNote,
    done,
    secretUsi,
    taskMarked,
    decorate,
    trail,
  ])
  const quizTask = (() => {
    if (course?.quizPrompt) return i18n.language === 'ja' ? course.quizPrompt.ja : course.quizPrompt.en
    if (course && setupOf(course)?.path && !course.quizTargets)
      return i18n.language === 'ja' ? 'この章で見た手を、ヒントなしで指してみましょう。' : 'Play the move from this chapter without hints.'
    if (!course?.quizTargets || !good[0]) return undefined
    const usi = good[0].usi
    const position = positionOf(liveSfen)
    const promoted = position.createMoveByUSI(`${usi}+`)
    const decline = !usi.endsWith('+') && promoted && position.isValidMove(promoted)
    return moveGloss(liveSfen, usi) + (decline ? (i18n.language === 'ja' ? ' 成らずに指してください。' : ' Do not promote.') : '')
  })()
  const arrows: BoardArrow[] =
    asking && !secretUsi && !task.visible && (lessonMode === 'study' || showAnswer)
      ? good.map((b) => ({ usi: b.usi, color: LESSON_GREEN, dashed: b.kind !== 'main' }))
      : []

  const setupTitle = (target: Course) => {
    const setup = setupOf(target)
    return (i18n.language === 'ja' ? setup?.ja : setup?.name) ?? ''
  }

  const reset = () => {
    setRevised(undefined)
    openLine.current = ''
    setRound(null)
    setJustRight(false)
    setReading({ position: '', index: 0 })
    setVisit(null)
    setAnswerAt(null)
    setScore(freshScore())
    tried.reset()
    setJumped(null)
    setAsks({})
    setFound(null)
  }

  const restore = (snapshot: Snapshot) => {
    setRevised(snapshot.revisedOpening ? snapshot.game : undefined)
    setVisit(null)
    tried.restore(snapshot)
    const at = sfenAfter(snapshot.game.start, snapshot.game.moves.slice(0, snapshot.cursor))
    const key = `${snapshot.cursor}:${strip(at)}`
    setAnswerAt(!snapshot.round && snapshot.lessonMode === 'quiz' && snapshot.lessonAttempts?.revealed?.includes(key) ? key : null)
    setLessonMode(snapshot.lessonMode)
    setScore(snapshot.score)
    setJumped(snapshot.jumped ?? null)
    if (snapshot.reading) setReading(snapshot.reading)
    setRound(snapshot.round && snapshot.course ? { courseId: snapshot.course.id, path: snapshot.round } : null)
  }

  const open = async (target: Course, sub: LessonMode = 'study', path?: string[], { finished, keepSheet, signal }: OpenOptions = {}) => {
    const c = await loadCourse(target).catch((error: unknown) => {
      if (!signal?.aborted) tellMissing('lesson', error)
    })
    if (!c || signal?.aborted) return false
    clearLearnBoard()
    markOpened(c.id)
    load(c.root.sfen, c.userSide, 'lesson', c)
    const leadIn = path ?? (setupOf(c)?.path ? lessonLeadIn(c.root) : [])
    if (leadIn.length) {
      session.setGame({ start: c.root.sfen, moves: leadIn })
      session.setCursor(leadIn.length)
    }
    if (finished) {
      setJumped('back')
      setReading({ position: `${c.id}:${leadIn.join(' ')}:${sfenAfter(c.root.sfen, leadIn)}`, index: LAST_TEXT })
    }
    setLessonMode(sub)
    setPickerSetup(setupOf(c)?.id ?? null)
    setTab('coach')
    if (!compact || !active || !keepSheet) setSheetOpen(compact, compact ? LESSON_SHEET : undefined)
    return true
  }

  const openAtEnd = async (target: Course) => {
    const full = await loadCourse(target).catch(() => undefined)
    if (!full) return open(target)
    const moves = lineOf(full, []).steps.map(({ usi }) => usi)
    return open(full, 'study', moves, { finished: true })
  }

  const leave = () => {
    load(InitialPositionSFEN.STANDARD, 'sente', 'lesson', null)
    setPickerSetup(null)
    if (compact) {
      const height = libraryHeight()
      setSheetOpen(height >= 50, height)
    }
  }

  const showBoard = () => {
    if (compact) setSheetOpen(true, LESSON_SHEET)
  }

  const switchLessonMode = (m: LessonMode) => {
    if (m === lessonMode) return
    if (m === 'quiz' && course) return void open(course, 'quiz')
    setLessonMode(m)
    if (compact) setSheetOpen(true, LESSON_SHEET)
    setAnswerAt(null)
  }

  const jumpTo = (nodeId: string) => {
    if (!course) return
    openLine.current = ''
    session.setPreview(null)
    if (lessonMode === 'quiz') setLessonMode('study')
    const path = findPath(course.root, nodeId) ?? []
    mistakes.setMistake(null)
    setScore(freshScore())
    setJumped('map')
    if (game.start !== course.root.sfen || !path.every((branch, i) => game.moves[i] === branch.usi))
      session.setGame({ start: course.root.sfen, moves: path.map((b) => b.usi) })
    session.setCursor(path.length)
    session.setSelection(null)
    session.setPromotion(null)
  }

  const backToLine = () => {
    let i = cursor
    while (i > 0 && !nodes?.get(strip(session.sfens[i]))) i--
    session.truncate(i)
  }

  const explore = () => {
    if (!course) return
    const moves = preview ? [...game.moves.slice(0, preview.base), ...preview.moves.slice(0, preview.step)] : game.moves.slice(0, cursor)
    const { start } = game
    const keepFlip = session.flipped
    load(start, 'sente', 'analyze', null)
    session.setGame({ start, moves })
    session.setCursor(moves.length)
    session.setFlipped(keepFlip)
    setTab('coach')
  }

  const { commit, checking, aside } = useAnswer(session, {
    mistakes,
    active,
    task,
    node,
    good,
    lessonMode,
    answerKey,
    showAnswer,
    unread,
    secretUsi,
    tried,
    readToQuestion: () => setReading({ position: readingPosition, index: readingCount - 1 }),
    setAsks,
    setFound,
    setScore,
    setJustRight,
    hideAnswer: () => setAnswerAt(null),
  })

  const instruction = () => {
    if (!course) return building ?? t('app.pickATechniqueOrAn')
    if (offBook) return t('app.offTheLessonLineGo')
    if (example) return t('learn.exampleMistake')
    if (round?.over) return t('offBook.round.over')
    if (round?.left && round.asking && !showAnswer) return t(roundQuestion(round.left))
    if (done && !task.task) return t('app.lineComplete')
    if (task.open) return task.miss ?? `${task.prompt} ${t('tasks.found', { found: task.found, total: task.task!.squares.length })}`
    if (questionOpen) return question!
    if (task.task) return task.done
    if (unread) return readingParts[readingIndex] ?? t('app.studyYourMove', { side: sideMark(userSide) })
    if (asking)
      return lessonMode === 'study'
        ? good[0]?.note && readsNotation(course)
          ? t('app.studyPlayWhy', { move: moveText(liveSfen, good[0].usi), note: good[0].note })
          : t('app.studyYourMove', { side: sideMark(userSide) })
        : showAnswer
          ? t('app.answerShownPlayTheGreen')
          : (quizTask ?? t('app.yourMoveAsFindThe', { me: sideMark(userSide) }))
    if (lessonMode === 'quiz') return t('app.theirReplyComesInA')
    if (isStrategyUnit(course)) return t('lesson.theirMove2')
    return compact ? t('app.theirMoveIsShownTap') : t('app.theirMoveIsShownPress')
  }

  const foundLine = (() => {
    if (!found || (cursor !== found.at && cursor !== found.at + 1)) return null
    if (found.lessonMate) return t('lesson.otherMate', { move: found.lessonMate })
    return t(Object.values(asks).at(-1) === 'found' ? 'lesson.foundIt' : 'lesson.gotThere')
  })()

  const noteHelp = (revealed: boolean) => {
    const hinted = tried.shown.includes(answerKey)
    if (!tried.revealed.includes(answerKey) && !tried.missed.includes(answerKey) && !tried.answered.includes(answerKey)) {
      const key = questionKey(liveSfen, course)
      if (revealed) recordMiss(key, course?.id, hinted)
      else if (!hinted) putOff(key, course?.id)
    }
    if (revealed) tried.mark('revealed', answerKey)
    tried.mark('shown', answerKey)
  }

  return {
    lessonMode,
    /** The panel tells a wrong move by itself, without the banner and the replay buttons. */
    guided: !!course && !!setupOf(course)?.path && isBeginnerUnit(course),
    round,
    score,
    attempts: tried.attempts,
    showAnswer,
    revealAnswer: () => {
      noteHelp(true)
      setAnswerAt(answerKey)
    },
    hintAnswer: () => {
      const move = good[0] && positionOf(liveSfen).createMoveByUSI(good[0].usi)
      if (!move) return
      noteHelp(false)
      mistakes.setMistake(null)
      session.setSelection({ from: move.from, color: move.color })
    },
    visibleTitle,
    skipSetup: setup && course ? () => void open(course, 'study', setup) : undefined,
    hasQuestion: !!nextAsked,
    question,
    questionOpen: !!secretUsi || task.open,
    compact,
    unread,
    task,
    untold,
    asks: Object.values(asks),
    answered: !!asks[answerKey],
    foundLine,
    foundOther: !!found?.lessonMate,
    hintQuestion: () => {
      const usi = askedBranch?.usi
      const move = usi && positionOf(liveSfen).createMoveByUSI(usi)
      if (!move) return
      noteHelp(false)
      mistakes.setMistake(null)
      session.setSelection({ from: move.from, color: move.color })
    },
    revealQuestion: () => {
      noteHelp(true)
      mistakes.setMistake(null)
      setAsks((seen) => ({ ...seen, [answerKey]: 'helped' }))
      setFound(null)
    },
    jumped: jumped === 'map' && course && !setupOf(course)?.path && done && progress?.complete ? null : jumped,
    justRight,
    checking,
    pickerSetup,
    setPickerSetup,
    showBoard,
    mapOpen,
    setMapOpen,
    reading,
    visit,
    setVisit,
    restoreReading: setReading,
    readingIndex,
    readingCount,
    readingComplete,
    setReadingIndex: (index: number) => setReading({ position: readingPosition, index }),
    progress,
    revisedOpening: revised === game && atEnd && !preview,
    node,
    good,
    example,
    asking,
    offBook,
    done,
    finishedNow,
    incompleteOpening,
    onlyWatched: incompleteOpening && !progress?.done,
    closingNote,
    waitingForReply,
    hidesAnswer,
    quizTask,
    annotationText,
    arrows,
    title: course
      ? guided
        ? setupTitle(course)
        : `${round ? t('offBook.round.start') : lessonMode === 'study' ? t('app.study') : t('app.quiz')}: ${visibleTitle(courseTitle(course, i18n.language), setupTitle(course))}`
      : (building ?? t('app.openingsPickALesson')),
    instruction,
    aside,
    reset,
    restore,
    open,
    openAtEnd,
    leave,
    switchLessonMode,
    jumpTo,
    backToLine,
    explore,
    commit,
  }
}

export type Lesson = ReturnType<typeof useLesson>
