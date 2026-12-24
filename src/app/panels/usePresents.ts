import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useSession } from '@/app/hooks/session'
import { cachedReview, useReviewVersion } from '@/app/memory'
import { presentsOf } from '@/utils/coach/presents'
import { playerMoves } from '@/utils/learning'

const NONE = { taken: 0, total: 0 }

export function usePresents(over: boolean) {
  const { t } = useTranslation()
  const { game, userSide } = useSession()
  const version = useReviewVersion()
  const { taken, total } = useMemo(
    () => (over && playerMoves(game, userSide).every(({ sfen, usi }) => cachedReview(sfen, usi)) ? presentsOf(game, userSide, cachedReview) : NONE),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [over, game.start, game.moves, userSide, version],
  )
  return total ? t('coachSays.presents', { taken, total }) : null
}
