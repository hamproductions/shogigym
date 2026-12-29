import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { InitialPositionSFEN } from 'tsshogi'
import { hideMoveLines, playSound } from '@/appearance/settings'
import { PHONE_SCREEN } from '@/utils/screens'
import { logPractice } from '@/app/daily'
import { moveGloss } from '@/app/pieces'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import type { Task } from '@/app/stage/PhoneTask'
import { useLatest } from '@/app/hooks/useLatest'
import { figureMarks } from '@/app/modes/lesson/figureMarks'
import { firstGameCue, readsNotation } from '@/app/modes/lesson/guide/notation'
import { triedLine } from '@/app/modes/lesson/tasks/feedback'
import type { Mistakes } from '@/app/hooks/useMistake'
import { buildQueue, expectedMoves, isExpected, loadReview, mistakeKey, reviewCounts, reviewedSfen, type ReviewItem, type ReviewQueue } from '@/app/practice'
import type { Mode, Tab } from '@/app/types'
import { isWeak } from '@/utils/mistake'
import type { Mistake } from '@/utils/mistakes'
import { colorSide, moveText, positionOf } from '@/utils/shogi'
import { asksForWin, isRoundPiece } from './cards'
import { gameAnswer, lostDrop, replyText, savedPiece } from './gameAnswer'
import { arrowsOf, heatOf } from './marks'
import { questionOf } from './questions'
import { remember } from './remember'
import { answerNote, mistakeNote } from './reviewNote'
import { cardNumber, cardOf, following, isFirstGameCue, placeOf, scoreCard, type DrillState, type Outcome } from './state'
import { useOrigin } from './useOrigin'
import { useTapCard } from './useTapCard'
import { useCheckCard } from '@/features/is-it-mate/useCheckCard'
import { branchItem, chartRound } from '@/features/which-one/rounds'
import { useBranchCard } from '@/features/which-one/useBranchCard'
import { loadPlan } from '@/utils/plans'
import { stripOf, verdictOf } from './words'

const fresh = { result: null, hint: 0, checking: false, aside: undefined, other: undefined, fixed: undefined, shown: undefined }

type Deps = { mistakes: Mistakes; setTab: (tab: Tab) => void; setNudge: (text: string | null) => void }
type Settled = { played?: string; patch?: Partial<DrillState>; solved?: boolean; silent?: boolean }

export function useDrill(session: BoardSession, { mistakes, setTab, setNudge }: Deps) {
  const { t, i18n } = useTranslation()
  const [drill, setDrill] = useState<DrillState | null>(null)
  const { origin, setOrigin } = useOrigin()
  const modeNow = useLatest(session.mode)
  const item = session.mode === 'drill' ? cardOf(drill) : undefined
  const asking = !!item && !drill?.result
  const learning = asking && drill?.queue === 'new'
  const drillNow = useLatest(drill)
  const plain = !!item && isRoundPiece(item)
  useEffect(() => {
    if (!plain) return
    hideMoveLines(true)
    return () => hideMoveLines(false)
  }, [plain])

  /** On the phone the strip keeps the question, so everything else is said on the board. */
  const tell = (text: string) => {
    if (matchMedia(PHONE_SCREEN).matches) setNudge(text)
  }

  const show = (
    queue: ReviewQueue,
    items: ReviewItem[],
    index: number,
    { retry = false, outcomes = [], again }: Partial<Pick<DrillState, 'retry' | 'outcomes' | 'again'>> = {},
  ) => {
    const next = items[index]
    session.setMode('drill')
    session.exitPreview()
    session.setSelection(null)
    mistakes.setMistake(null)
    setNudge(null)
    setTab('coach')
    const moves = next && 'moves' in next ? next.moves : []
    const course = next && 'course' in next && next.kind !== 'tap' ? next.course : null
    const start = next?.kind === 'branch' ? next.start : (course?.root.sfen ?? (next ? reviewedSfen(next) : InitialPositionSFEN.STANDARD))
    const side = next?.kind === 'branch' ? next.branch.side : (course?.userSide ?? colorSide(positionOf(start).color))
    session.setGame({ start, moves })
    session.setCursor(moves.length)
    session.setPlyBase(next?.kind === 'mistake' ? next.mistake.ply - 1 : 0)
    session.setCourse(course)
    session.setUserSide(side)
    session.setFlipped(side === 'gote' && next?.kind !== 'check')
    if (!next && items.length && !retry) playSound('complete')
    setDrill({
      ...fresh,
      queue,
      items,
      index,
      turn: (drillNow.current?.turn ?? 0) + 1,
      base: moves.length,
      retry,
      outcomes,
      again,
      hint: next?.kind === 'win' ? 1 : 0,
    })
    if (next?.kind === 'win') {
      holdPiece(next)
      tell(t('cards.welcomeBack'))
    } else if (again?.length) tell(t('cards.askAgain'))
  }

  const holdPiece = (card: ReviewItem) => {
    const [usi] = expectedMoves(card)
    const move = usi && positionOf(reviewedSfen(card)).createMoveByUSI(usi)
    if (move) session.setSelection({ from: move.from, color: move.color })
  }

  const start = (queue: ReviewQueue, signal?: AbortSignal) => {
    setOrigin(undefined)
    const requested = modeNow.current
    return loadReview(queue).then(
      () => !signal?.aborted && modeNow.current === requested && show(queue, buildQueue(queue), 0),
      (error) => console.warn('review queue not loaded', error),
    )
  }
  const chart = (plan: string, signal?: AbortSignal) => {
    setOrigin('lesson')
    const requested = modeNow.current
    return loadPlan(plan).then(
      () => !signal?.aborted && modeNow.current === requested && show('chart', chartRound(plan).map(branchItem), 0),
      (error) => console.warn('chart round not loaded', error),
    )
  }
  const practice = (list: Mistake[], from?: Mode) => {
    setOrigin(from)
    show(
      'mistakes',
      list.map((mistake) => ({ kind: 'mistake', key: mistakeKey(mistake.id), mistake })),
      0,
    )
  }
  const startDefault = () => {
    const counts = reviewCounts()
    void start(counts.due === 0 && counts.mistakes > 0 ? 'mistakes' : 'due')
  }

  const logAnswer = ({ items, index }: DrillState, card: ReviewItem) => {
    if (!isRoundPiece(card)) logPractice('review', card.key)
    else if (!items.slice(index + 1).some(isRoundPiece)) logPractice('review', 'round')
  }

  const settle = (outcome: Outcome, { played, patch, solved = outcome !== 'wrong', silent }: Settled = {}) => {
    const now = drillNow.current
    const card = cardOf(now)
    if (!now || !card || now.result) return
    setNudge(null)
    if (!now.retry) {
      remember(card, outcome, played)
      logAnswer(now, card)
    }
    if (!silent) playSound(!solved ? 'wrong' : card.kind === 'win' ? 'complete' : 'right')
    const outcomes = scoreCard(now, outcome)
    setDrill({ ...now, ...fresh, ...patch, hint: now.hint, result: outcome === 'wrong' ? 'wrong' : 'right', outcomes })
  }

  const taps = useTapCard(session, item?.kind === 'tap' ? item : null, {
    place: placeOf(drill),
    over: !asking,
    onDone: (clean) => settle(clean ? 'right' : 'wrong', { solved: true }),
  })

  const check = useCheckCard(session, item?.kind === 'check' ? item : null, {
    place: placeOf(drill),
    onDone: (right) => settle(right ? 'right' : 'wrong', { silent: true }),
  })

  const which = useBranchCard(session, item?.kind === 'branch' ? item : null, {
    place: placeOf(drill),
    retry: !!drill?.retry,
    onDone: (right) => settle(right ? 'right' : 'wrong', { solved: true }),
  })

  const turnDown = (now: DrillState, patch: Partial<DrillState>) => {
    mistakes.setMistake(null)
    session.setSelection(null)
    setDrill({ ...now, checking: false, other: undefined, ...patch })
  }

  const judge = async (now: DrillState, card: Exclude<ReviewItem, { kind: 'tap' | 'check' | 'branch' }>, usi: string) => {
    const place = placeOf(now)
    const played = card.kind === 'position' ? card.node.branches.find((branch) => branch.usi === usi) : undefined
    const cue = card.kind === 'position' && !played && firstGameCue(card.course, expectedMoves(card)[0], usi)
    if (cue) return turnDown(now, { aside: cue })
    setDrill({ ...now, checking: true, aside: undefined })
    const source = card.kind === 'mistake' && !card.mistake.trick ? 'game' : undefined
    const reason = asksForWin(card) ? t('cards.game.stillPlaying') : undefined
    const verdict = await mistakes.show(usi, expectedMoves(card)[0], played, reason, source)
    if (verdict === null || placeOf(drillNow.current) !== place || drillNow.current?.result) return
    if (reason || played?.kind === 'deviation' || (verdict && isWeak(verdict.label)) || (!verdict && card.kind === 'sheet')) return settle('wrong')
    if (!verdict) return turnDown(now, { aside: 'unsure' })
    if (card.kind !== 'mistake') return turnDown(now, { aside: 'fine', other: [usi] })
    mistakes.setMistake(null)
    settle(now.hint ? 'helped' : 'right', { patch: { other: [usi, ...(verdict.reply?.pv.slice(0, 2) ?? [])] } })
    session.play(usi)
  }

  const commit = (usi: string) => {
    if (session.mode !== 'drill') return false
    if (item?.kind === 'check' || item?.kind === 'branch') {
      ;(item.kind === 'check' ? check : which).commit(usi)
      return true
    }
    if (!drill || !item || item.kind === 'tap' || drill.checking) {
      session.setSelection(null)
      return true
    }
    if (session.cursor !== drill.base || drill.result === 'right') return false
    const right = isExpected(item, usi)
    if (drill.result === 'wrong') {
      if (!right) session.setSelection(null)
      else {
        mistakes.setMistake(null)
        playSound('right')
        const outcomes = item.kind === 'mistake' && !item.mistake.trick && drill.outcomes[drill.index] === 'wrong' ? scoreCard(drill, 'helped') : drill.outcomes
        setDrill({ ...drill, fixed: true, outcomes })
      }
      return !right
    }
    if (right) {
      const guided = drill.hint > 0 || isFirstGameCue(drill.aside)
      settle(guided && item.kind !== 'win' ? 'helped' : 'right', { played: usi })
      return false
    }
    if (item.kind === 'win') {
      playSound('wrong')
      turnDown(drill, { aside: 'follow', hint: 2 })
      holdPiece(item)
    } else void judge(drill, item, usi)
    return true
  }

  const reveal = () => {
    session.setSelection(null)
    mistakes.setMistake(null)
    settle('wrong', { patch: { shown: true } })
  }
  const hint = () => {
    if (!drill || !item || !asking || item.kind === 'check' || item.kind === 'branch') return
    if (item.kind === 'tap' || (item.kind !== 'win' && drill.hint > 0)) return reveal()
    holdPiece(item)
    setNudge(null)
    setDrill(item.kind === 'win' ? { ...drill, hint: 2, aside: 'follow' } : { ...drill, hint: 1, aside: undefined })
  }
  const next = () => {
    if (!drill) return
    const { index, again } = following(drill)
    show(drill.queue, drill.items, index, { retry: !!again?.length, outcomes: drill.outcomes, again })
  }

  const question = item ? questionOf(item, t, i18n.language) : ''
  const personal = item?.kind === 'mistake' && !item.mistake.trick ? item.mistake : undefined
  const loss = item?.kind === 'mistake' && item.capture?.kind !== 'recapture' ? item.capture : undefined
  const { lastMove, prevSfen, preview, cursor } = session
  const answered = drill && (drill.result === 'right' || drill.fixed) && cursor === drill.base + 1 && !session.trial
  const other = drill?.other
  const gameText = useMemo(() => {
    if (!personal) return ''
    if (preview?.step === 0 && mistakes.previewing) return t('cards.game.start')
    if (!lastMove || !prevSfen) return ''
    if (!preview) {
      if (!answered || prevSfen !== personal.sfen) return ''
      if (loss && lastMove === personal.best) return savedPiece(loss, t)
      return gameAnswer(personal, lastMove, other)
    }
    if (!mistakes.previewing) return ''
    if (preview.step === 1 && mistakes.mistake?.reason) return t('cards.game.stillPlaying')
    const capture = preview.step === 2 && lostDrop(personal.sfen, preview.moves[0], lastMove)
    const reply = preview.step % 2 === 0 && replyText(prevSfen, lastMove, t)
    return capture || reply || moveGloss(prevSfen, lastMove)
  }, [personal, loss, lastMove, prevSfen, preview, answered, other, mistakes.previewing, mistakes.mistake?.reason, t])
  const atCard = !preview && cursor === drill?.base && !session.trial
  const positionCard = (item?.kind === 'position' || item?.kind === 'win') && readsNotation(item.course)
  const review = positionCard && mistakes.previewing && !mistakes.mistake?.known ? mistakes.mistake?.verdict : undefined
  const explanation = useMemo(() => {
    if (!positionCard || !drill?.result) return
    if (preview) return mistakes.previewing && prevSfen ? mistakeNote(item, preview, prevSfen, i18n.language, t, review) : undefined
    if (answered && lastMove) return answerNote(item, lastMove, i18n.language, t)
    if (atCard && drill.result === 'wrong' && !drill.fixed) return answerNote(item, item.accept[0], i18n.language, t)
  }, [item, drill, positionCard, review, preview, mistakes.previewing, prevSfen, answered, lastMove, atCard, i18n.language, t])
  const seen = { drill, item, learning, taps, check, which }
  const arrows = arrowsOf(seen, atCard)
  if (explanation && !atCard && lastMove && prevSfen)
    arrows.push(...figureMarks([], session.sfen, false, explanation, [{ sfen: prevSfen, usi: lastMove }]).arrows)
  const heat = preview && !gameText && !explanation ? [] : heatOf(seen, { question, lastMove, gameText: gameText || explanation })
  const [first] = drill?.items ?? []
  const plan = drill?.queue === 'chart' && first?.kind === 'branch' ? first.plan : undefined
  const selected = !!session.selection && drill?.hint === 1 && item?.kind !== 'win' && asking
  const words = { t, lang: i18n.language, drill, item, question, taps, selected, gameText }
  const alternative =
    answered && !preview && gameText && personal && lastMove !== personal.best
      ? t('cards.game.another', { move: moveText(personal.sfen, personal.best) })
      : undefined
  const correction =
    mistakes.previewing && mistakes.mistake && item?.kind === 'position' && !readsNotation(item.course)
      ? { course: item.course, node: item.node, mistake: mistakes.mistake, onBack: session.exitPreview }
      : null
  const more = drill && following(drill).index < drill.items.length
  const nextLabel = t(more ? 'cards.next' : 'cards.finish')
  const shortAction = asking ? 'think' : more ? 'next' : 'report'
  const helpLabel = item?.kind === 'tap' ? 'tasks.showMe' : drill?.hint && item?.kind !== 'win' ? 'tesuji.showAnswer' : 'review.hint'
  const help =
    asking && item.kind !== 'check' && item.kind !== 'branch' && !learning && !drill?.checking && drill?.aside !== 'follow'
      ? { action: t(helpLabel), run: hint }
      : undefined

  return {
    drill,
    item,
    asking,
    hidesAnswer: asking && !learning,
    arrows,
    heat,
    taps,
    check,
    which,
    question,
    selected,
    correction,
    personal,
    positionCard,
    pauseAfterReply: mistakes.previewing && !!(personal || review),
    gameText,
    explanation,
    alternative,
    verdict: verdictOf(words),
    title: item && drill?.again ? t('cards.onceMore') : item && drill ? t('app.reviewCardOf', cardNumber(drill)) : t('app.review'),
    instruction: () => stripOf(words),
    help,
    task: (): Task => {
      if (correction && session.preview) {
        const tried = triedLine(correction.node, correction.mistake.usi, i18n.language, correction.course)
        const text = tried[session.preview.step - 1] || t('guide.notThatMove')
        return { text, action: t('app.exitPreview'), run: session.exitPreview }
      }
      return {
        text: preview && explanation ? '' : stripOf(words),
        alternative,
        explanation,
        linked: !!gameText,
        quiet: asking || positionCard || !!gameText || !!explanation,
        shortAction: positionCard ? shortAction : undefined,
        ...(help ?? (drill?.checking || asking ? {} : { action: nextLabel, run: () => void next() })),
      }
    },
    nextLabel,
    plan,
    start,
    chart,
    startDefault,
    practice,
    origin,
    next,
    retry: () => drill && show(drill.queue, drill.items, drill.index, { retry: true, outcomes: drill.outcomes, again: drill.again }),
    hint,
    reveal,
    commit,
  }
}

export type Drill = ReturnType<typeof useDrill>
