import type { TFunction } from 'i18next'
import { moveText } from '@/utils/shogi'
import type { Mode } from '@/app/types'
import { mistakeIsBad, unjudged } from '@/utils/mistake'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import type { AppModes } from './useModes'

type InstructionInput = { session: BoardSession; modes: AppModes; cameraOpen: boolean; cameraLive: boolean; t: TFunction }

export function instructionOf({ session, modes, cameraOpen, cameraLive, t }: InstructionInput) {
  const { mode, preview, game } = session
  const { lesson, drill, tesuji, tsume, spar, watch, analyze, recall, mateRound, layout, opponent } = modes
  const { mistake } = modes.mistakes
  if (lesson.checking) return t('app.checkingThatMove')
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
