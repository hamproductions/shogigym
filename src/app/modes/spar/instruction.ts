import i18n from '@/utils/i18n'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import type { PlayOrigin } from '@/app/modes/lesson/finish/playOut'
import type { SmallGame } from '@/app/modes/lesson/finish/smallGames'
import type { Taken } from '@/features/small-games/outcome'
import { hasLegalMove, type Side } from '@/utils/shogi'
import type { AiEnd } from './useSpar'

type State = {
  session: BoardSession
  origin?: PlayOrigin
  small?: SmallGame
  smallWinner: Side | null
  taken: Taken
  aiEnded: AiEnd | null
  resigned: boolean
  flagged: Side | null
  repeated: 'draw' | 'win' | 'loss' | null
}

function yourMove({ session: { game, position }, origin, small, taken }: State) {
  const { t, language } = i18n
  if (position.checked) return t('app.checkYourKingIsIn')
  const started = game.moves.length > 0
  if (small && !started) return small.about[language === 'ja' ? 'ja' : 'en']
  if (small?.take) return t('smallGames.take.left', { count: small.take - taken.yours.length })
  return t(origin && !origin.fromGame && !started ? 'finish.game.yourMove' : 'app.yourMove')
}

export function sparInstruction(state: State) {
  const { t } = i18n
  const { session, small, smallWinner, aiEnded, resigned, flagged, repeated } = state
  const { position, atEnd, opponentMoving, userTurn, userSide } = session
  if (small && smallWinner) return t(`smallGames.${smallWinner === userSide ? 'won' : 'lost'}.${small.kind}`, { take: small.take })
  if (aiEnded) return t(aiEnded === 'resign' ? 'app.aiResignedYouWin' : 'app.aiDeclaredWin')
  if (resigned) return t('app.youResignedReviewTheGame')
  if (flagged) return t(flagged === userSide ? 'app.youFlagged' : 'app.aiFlagged', { winner: t(flagged === 'sente' ? 'common.gote' : 'common.sente') })
  if (repeated && atEnd) return t(`robust.repetition.${repeated}`)
  if (position.checked && !hasLegalMove(position)) return t('app.checkmateTheGameIsOver')
  if (!atEnd) return t('playing.looking')
  return opponentMoving || !userTurn ? t('app.theAiIsThinking') : yourMove(state)
}

export const inviteToSmallGames = (run: () => void) => ({ text: i18n.t('smallGames.invite'), action: i18n.t('smallGames.choose'), run, quiet: true })
