import type { TFunction } from 'i18next'
import { Square } from 'tsshogi'
import { spokenMove, spokenSquare } from '@/features/board-keys/words'
import { moveText } from '@/utils/shogi'
import type { Mode } from '@/app/types'
import { mistakeIsBad, unjudged } from '@/utils/mistake'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import type { AppModes } from './useModes'

type InstructionInput = { session: BoardSession; modes: AppModes; cameraOpen: boolean; cameraLive: boolean; t: TFunction }

export function revealedAnswer({ sfen, mode, preview }: BoardSession, { lesson, drill }: AppModes, t: TFunction) {
  if (preview) return
  if (mode === 'lesson' && (lesson.showAnswer || lesson.answered)) {
    const answer = lesson.arrows[0]?.usi
    if (answer) return t('cards.answerIs', { move: spokenMove(sfen, answer) })
  }
  if (mode !== 'drill' || !drill.item || !drill.drill || drill.drill.fixed) return
  if (drill.item.kind === 'tap') {
    if (drill.drill.shown) return t('cards.targets', { squares: drill.item.task.squares.map((usi) => spokenSquare(Square.newByUSI(usi)!)).join(', ') })
    return drill.taps.miss
  }
  if (drill.drill.result !== 'wrong' && drill.drill.hint !== 2) return
  if (drill.item.kind === 'branch' || drill.item.kind === 'check') return
  const answer = drill.arrows[0]?.usi
  if (answer) return t('cards.answerIs', { move: spokenMove(sfen, answer) })
}

export function instructionOf({ session, modes, cameraOpen, cameraLive, t }: InstructionInput) {
  const { mode, preview, game } = session
  const { lesson, drill, tesuji, tsume, spar, watch, analyze, recall, mateRound, layout, opponent } = modes
  const { mistake } = modes.mistakes
  if (modes.board.smallReview?.prompt) return modes.board.smallReview.prompt.text
  if (lesson.checking) return t('app.checkingThatMove')
  if (drill.gameText) return drill.gameText
  if (preview && mistake)
    return mode === 'tesuji' && mistake.reason ? mistake.reason : mistakeIsBad(mistake) ? t('app.watchHowItGetsPunished') : t('app.watchWhatFollowsThenGo')
  if (lesson.aside && layout.compact) return lesson.aside
  if (mistake && !((mode === 'lesson' || mode === 'tesuji') && !layout.compact && !preview))
    return unjudged(mistake)
      ? t('robust.notJudged', { move: moveText(session.sfens[mistake.base], mistake.usi) })
      : mistakeIsBad(mistake)
        ? t('app.wasAMistakeTryAgain', { move: moveText(session.sfens[mistake.base], mistake.usi) })
        : t(mode === 'lesson' || mode === 'drill' ? 'app.isAFineMoveBut' : 'app.isAFineMoveNotIt', {
            move: moveText(session.sfens[mistake.base], mistake.usi),
          })
  if (preview) return t('app.previewWatchItPlayOut')
  if (mode === 'spar' && cameraOpen && cameraLive && opponent.reply)
    return t('app.playAiMoveOnBoard', { move: moveText(session.sfens[session.sfens.length - 1], opponent.reply.usi, game.moves.at(-1)) })
  if (recall.active) return recall.instruction()
  if (mateRound.active) return mateRound.text
  return { lesson, drill, tesuji, tsume, spar, view: watch, analyze }[mode].instruction()
}

export function titleOf(mode: Mode, { lesson, drill, tesuji, tsume, spar, watch, analyze, recall, mateRound }: AppModes) {
  return recall.active
    ? recall.title
    : mateRound.active
      ? mateRound.title
      : mode === 'lesson'
        ? lesson.title
        : mode === 'tsume'
          ? (tsume.title ?? analyze.title)
          : { drill, tesuji, spar, view: watch, analyze }[mode].title
}
