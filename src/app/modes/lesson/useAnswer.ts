import { useState, type Dispatch, type RefObject, type SetStateAction } from 'react'
import { useTranslation } from 'react-i18next'
import { playSound } from '@/appearance/settings'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import { useLatest } from '@/app/hooks/useLatest'
import type { Mistakes } from '@/app/hooks/useMistake'
import { moveGloss } from '@/app/pieces'
import type { LessonMode, Score } from '@/app/types'
import { usiPosition } from '@/utils/analysis'
import { lineOf } from '@/utils/book'
import { analyze, engineSupported } from '@/utils/engine'
import { isWeak, mistakeIsBad, unjudged } from '@/utils/mistake'
import { sideToMove, type JosekiMove, type JosekiNode } from '@/utils/model'
import { alsoMates, applyUsi, engineReady, isMate, moveText } from '@/utils/shogi'
import { putOff, record } from '@/utils/srs'
import { questionKey } from '@/app/modes/drill/positionCards'
import { within } from '@/utils/within'
import { pawnCue, readsNotation } from './guide/notation'
import type { TaskRun } from './tasks/useTask'

const PATIENCE = 6000

export type Found = { at: number; lessonMate?: string }
type Tried = RefObject<Set<string>>

type AnswerDeps = {
  mistakes: Mistakes
  active: boolean
  task: TaskRun
  node: JosekiNode | undefined
  good: JosekiMove[]
  lessonMode: LessonMode
  answerKey: string
  showAnswer: boolean
  unread: boolean
  secretUsi: string | undefined
  tried: { answered: Tried; missed: Tried; shown: Tried }
  readToQuestion: () => void
  setAsks: Dispatch<SetStateAction<Record<string, 'found' | 'helped'>>>
  setFound: (found: Found) => void
  setScore: Dispatch<SetStateAction<Score>>
  setJustRight: (right: boolean) => void
  hideAnswer: () => void
}

/** What a move of the learner on the lesson board means: the asked one, a mistake, or a fine move that is not the lesson's. */
export function useAnswer(session: BoardSession, deps: AnswerDeps) {
  const { t } = useTranslation()
  const { mode, course, liveSfen, cursor, game, preview, toMove, userSide, play } = session
  const { mistakes, active, task, node, good, lessonMode, answerKey: key, showAnswer, unread, secretUsi, tried, setAsks, setScore } = deps
  const [checking, setChecking] = useState(false)

  const place = `${mode}|${course?.id ?? ''}|${liveSfen}`
  const here = useLatest(place)
  const previewTheirMove = async (usi: string) => {
    const after = applyUsi(liveSfen, usi)
    const answer =
      after && engineSupported() && engineReady(after) ? await within(PATIENCE, analyze(usiPosition(after), { multipv: 1, movetime: 700 })) : undefined
    if (here.current !== place) return
    const line = answer?.candidates[0]?.pv.slice(0, 5) ?? []
    session.setSelection(null)
    mistakes.setMistake(null)
    session.startPreview([usi, ...line], t('app.ifTheyPlay', { move: moveText(liveSfen, usi) }), 1)
  }

  const comesLater = (usi: string) =>
    !!course &&
    lineOf(course, game.moves)
      .steps.slice(cursor + 1)
      .some((step) => step.usi === usi && sideToMove(step.node) === course.userSide)

  const commit = (usi: string) => {
    if (!active || preview) return false
    if (task.visible) {
      task.commit(usi)
      return true
    }
    if (toMove !== userSide) {
      if (node?.branches.some((b) => b.usi === usi && b.kind !== 'deviation')) play(usi)
      else void previewTheirMove(usi)
      return true
    }
    const goodMoves = good.map((b) => b.usi)
    if (!node || !goodMoves.length) return false
    const otherMate = alsoMates(liveSfen, goodMoves, usi)
    const ok = otherMate || goodMoves.includes(usi)
    const next = otherMate ? goodMoves.find((move) => isMate(liveSfen, move))! : usi
    const answered = tried.answered.current.has(key)
    const shown = showAnswer || tried.shown.current.has(key)
    const missedBefore = tried.missed.current.has(key)
    const assisted = shown || missedBefore
    const counted = (lessonMode === 'quiz' || !!secretUsi) && !answered
    if (counted && ok && !assisted) record(questionKey(liveSfen, course), true, course?.id)
    if (unread && !ok) deps.readToQuestion()
    if (secretUsi && ok) setAsks((seen) => ({ ...seen, [key]: assisted ? 'helped' : 'found' }))
    if (otherMate || (secretUsi && ok)) deps.setFound({ at: cursor + 1, lessonMate: otherMate ? moveGloss(liveSfen, next) : undefined })
    const known = node.branches.some((b) => b.usi === usi && b.kind === 'deviation')
    if (!ok) tried.missed.current.add(key)
    deps.setJustRight(ok && !answered && !assisted && lessonMode === 'quiz')
    if (ok && !answered) {
      tried.answered.current.add(key)
      setScore((sc) => (shown ? { ...sc, shown: (sc.shown ?? 0) + 1 } : assisted ? { ...sc, retried: (sc.retried ?? 0) + 1 } : { ...sc, right: sc.right + 1 }))
    }
    deps.hideAnswer()
    if (ok || known) playSound(ok ? 'right' : 'wrong')
    if (ok) {
      mistakes.setMistake(null)
      play(next)
      return true
    }
    if (!known && pawnCue(course, goodMoves[0])) {
      if (counted && !assisted) putOff(questionKey(liveSfen, course), course?.id)
      session.setSelection(null)
      session.setPromotion(null)
      mistakes.setMistake({ base: cursor, usi, expected: goodMoves[0], loss: null, known: false })
      return true
    }
    setChecking(true)
    void mistakes
      .show(
        usi,
        goodMoves[0],
        node.branches.find((b) => b.usi === usi),
      )
      .finally(() => setChecking(false))
      .then((verdict) => {
        if (verdict === null) return
        const missed = known || (verdict ? isWeak(verdict.label) : !comesLater(usi))
        if (!missed) return void (missedBefore || tried.missed.current.delete(key))
        if (!known) playSound('wrong')
        if (counted) record(questionKey(liveSfen, course), false, course?.id)
        if (!answered) setScore((sc) => ({ ...sc, wrong: sc.wrong + 1 }))
      })
    return true
  }

  const { mistake } = mistakes
  const aside = (() => {
    if (!active || !course || preview || !mistake || mistakeIsBad(mistake)) return undefined
    const cue = pawnCue(course, mistake.expected)
    if (cue) return t(`cards.aside.${cue}`)
    if (!readsNotation(course)) return t(comesLater(mistake.usi) ? 'guide.laterMove' : 'guide.alsoFine')
    const text = comesLater(mistake.usi) ? 'mine.order' : unjudged(mistake) ? 'robust.notJudged' : 'app.isAFineMoveBut'
    return t(text, { move: moveText(liveSfen, mistake.usi) })
  })()

  return { commit, checking, aside }
}
