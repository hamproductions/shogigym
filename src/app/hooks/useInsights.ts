import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { cachedReview, useReviewVersion } from '@/app/memory'
import { isGameMode } from '@/app/types'
import { insightAt, type Insight } from '@/utils/coach/insight'
import { useFormationRules } from '@/utils/formationTags'
import { useCourseVersion } from '@/utils/model'
import type { BoardSession } from './useBoardSession'
import { useThreat } from './useThreat'

export function useInsights(session: BoardSession, assist: boolean): Insight[] {
  const { mode, sfens, game, cursor, userSide, ai, preview, gameOver } = session
  const { i18n } = useTranslation()
  const version = useReviewVersion()
  const rules = useFormationRules()
  const courses = useCourseVersion()
  const live = assist && !preview && cursor > 0 && (isGameMode(mode) || mode === 'view')
  const yoursLast = mode === 'spar' && (session.toMove === userSide) === false
  const candidate = useThreat(live && ai && !gameOver ? sfens[cursor] : null, yoursLast)
  return useMemo(() => {
    if (!live) return []
    const line = { sfens, moves: game.moves, preset: game.detectionPreset }
    return [cursor, cursor - 1].flatMap((ply) => {
      if (ply < 1) return []
      const review = cachedReview(sfens[ply - 1], game.moves[ply - 1]) ?? null
      return insightAt(line, ply, userSide, { review, candidate: ply === cursor ? candidate : undefined }) ?? []
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live, sfens, game.moves, game.detectionPreset, cursor, userSide, candidate, version, rules, courses, i18n.language])
}
