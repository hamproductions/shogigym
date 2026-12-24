import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import type { CoachReview } from '@/app/hooks/useMoveReview'
import { cachedReview, rememberReview } from '@/app/memory'
import { reviewMove } from '@/utils/analysis'
import { isBad } from '@/utils/mistake'
import { AI_GAME, saveMistakes } from '@/utils/mistakes'
import { colorSide, positionOf } from '@/utils/shogi'

type Reviews = { coach: CoachReview; ownRules: boolean; assist: boolean; setNudge: (text: string) => void }

export function useGameReviews({ mode, ai, atEnd, game, sfens, userSide }: BoardSession, { coach, ownRules, assist, setNudge }: Reviews) {
  const { t } = useTranslation()
  const { review, reviewAt } = coach

  useEffect(() => {
    if (ownRules || mode !== 'spar' || !ai || !atEnd || game.moves.length === 0) return
    const n = game.moves.length
    const before = sfens[n - 1]
    const usi = game.moves[n - 1]
    if (!before || colorSide(positionOf(before).color) === userSide || cachedReview(before, usi)) return
    const timer = setTimeout(() => {
      reviewMove(before, usi, { movetime: 400, idle: true })
        .then((r) => rememberReview(before, usi, r))
        .catch(() => undefined)
    }, 1500)
    return () => clearTimeout(timer)
  }, [ownRules, mode, ai, atEnd, game.moves, sfens, userSide])

  useEffect(() => {
    if (ownRules || mode !== 'spar' || !review || reviewAt === 0 || !isBad(review.label)) return
    const before = sfens[reviewAt - 1]
    const usi = game.moves[reviewAt - 1]
    if (!before || !usi || colorSide(positionOf(before).color) !== userSide) return
    const added = saveMistakes([
      {
        sfen: before,
        played: usi,
        best: review.best.move,
        bestPv: review.best.pv,
        label: review.label,
        reasons: review.reasons,
        game: AI_GAME,
        ply: reviewAt,
      },
    ])
    if (added && assist) setNudge(t('app.savedToReviewYouWill'))
  }, [ownRules, review, reviewAt, mode, userSide, sfens, game.moves, t, setNudge, assist])
}
