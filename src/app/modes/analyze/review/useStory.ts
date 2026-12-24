import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useSession } from '@/app/hooks/session'
import { cachedReview, knownReview, useReviewVersion } from '@/app/memory'
import { keyMoments, leftBookAt, reviewReady, storyOf } from '@/utils/coach/moments'
import { bestOwnMove } from '@/utils/coach/praise'
import { useEngineSupported } from '@/utils/engine'
import { familiarName, formationOf, QUIET_NAMES } from '@/utils/formation'
import { useFormationRules } from '@/utils/formationTags'
import { loadBookFor, useCourseVersion } from '@/utils/model'
import { otherSide, positionOf, sideColor, type Side } from '@/utils/shogi'
import type { AnalyzeGames } from '../useAnalyzeGames'
import type { GameReviewFlow } from '../useReview'

const OPENING = 70
const BOOK = 40

type Line = GameReviewFlow['line']

export function useBook({ game, sfens }: Line) {
  const { userSide } = useSession()
  const version = useCourseVersion()
  const [loaded, setLoaded] = useState('')
  const key = sfens.slice(0, BOOK).join('|')
  useEffect(() => {
    let live = true
    loadBookFor(key.split('|')).then(
      () => live && setLoaded(key),
      (error) => console.warn('opening book not loaded', error),
    )
    return () => {
      live = false
    }
  }, [key])
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => (loaded === key ? leftBookAt(sfens, game.moves, userSide) : null), [loaded, key, game.moves, userSide, version])
}

/** The game in one sentence, once every move of the learner has been read. */
export function useStory({ game }: Line, { result, timedOut }: Pick<AnalyzeGames, 'result' | 'timedOut'>) {
  const { userSide } = useSession()
  const supported = useEngineSupported()
  const version = useReviewVersion()
  const ready = useMemo(
    () => !supported || reviewReady(game, userSide, knownReview, cachedReview),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [supported, game, userSide, version],
  )
  return useMemo(
    () =>
      ready
        ? {
            ...storyOf(game, userSide, knownReview, { result, timedOut }),
            moments: keyMoments(game, userSide, knownReview),
            good: bestOwnMove(game, userSide, knownReview),
          }
        : null,
    [ready, game, userSide, result, timedOut],
  )
}

export function usePlans({ game, sfens }: Line) {
  const { t, i18n } = useTranslation()
  const { userSide } = useSession()
  const rules = useFormationRules()
  return useMemo(() => {
    const cursor = Math.min(game.moves.length, OPENING)
    const plan = (side: Side) => {
      const line = { sfens, moves: game.moves, cursor, detectionPreset: game.detectionPreset }
      const { strategy, castle } = formationOf(positionOf(sfens[cursor]), sideColor(side), line)
      const names = [strategy, castle].filter((name): name is string => !!name && !QUIET_NAMES.includes(name))
      return names.flatMap((name) => familiarName(name, i18n.language) ?? []).join(' + ')
    }
    const [you, them] = [plan(userSide), plan(otherSide(userSide))]
    return rules && (you || them) ? { you: you || t('ideas.review.noPlan'), them: them || t('ideas.review.noPlan') } : null
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sfens, game, userSide, rules, i18n.language])
}
