import { useEffect, useState } from 'react'
import { reviewMove } from '@/utils/analysis'
import { engineSupported, scoreToCp, useEngineStatus } from '@/utils/engine'
import { isBookMove, strip } from '@/utils/book'
import { SUSPECT } from '@/utils/coach/moments'
import { toSente } from '@/utils/notation'
import { colorSide, positionOf, type Side } from '@/utils/shogi'
import { cachedReview, knownReview, rememberDraft, rememberReview } from '@/app/memory'

const QUICK = 90
const QUICK_FROM = 12

export type RatingProgress = { done: number; total: number; quick?: boolean }

type Options = {
  enabled: boolean
  sfens: string[]
  moves: string[]
  /** Rate both sides' moves; otherwise only `userSide`'s. */
  allSides: boolean
  userSide: Side
  cursor: number
  onScore: (key: string, cp: number) => void
}

/** Rates every unrated move of the current game in the background, whichever tab is open. */
export function useAutoRate({ enabled, sfens, moves, allSides, userSide, cursor, onScore }: Options): RatingProgress | null {
  const [state, setState] = useState<{ key: string; progress: RatingProgress } | null>(null)
  const { epoch } = useEngineStatus()
  const movesKey = moves.join(' ')
  const key = `${sfens[0]}|${movesKey}|${allSides}|${userSide}`
  useEffect(() => {
    if (!enabled || !engineSupported()) return
    const list = movesKey ? movesKey.split(' ') : []
    const todo = list.flatMap((usi, i) =>
      sfens[i] && !cachedReview(sfens[i], usi) && (allSides || colorSide(positionOf(sfens[i]).color) === userSide) ? [i] : [],
    )
    if (!todo.length) return
    let cancelled = false
    const controller = new AbortController()
    const timer = setTimeout(async () => {
      const rate = async (i: number, movetime: number, remember: typeof rememberReview) => {
        const review = await reviewMove(sfens[i], list[i], { movetime, inBook: await isBookMove(sfens[i], list[i]), idle: true, signal: controller.signal })
        if (cancelled) return
        const mover = colorSide(positionOf(sfens[i]).color)
        remember(sfens[i], list[i], review)
        onScore(strip(sfens[i]), scoreToCp(toSente(review.before, mover)))
        if (sfens[i + 1]) onScore(strip(sfens[i + 1]), scoreToCp(toSente(review.after, mover)))
      }
      const loss = (i: number) => {
        const known = knownReview(sfens[i], list[i])?.loss ?? 0
        return known >= SUSPECT ? known : 0
      }
      try {
        const quick = allSides && todo.length >= QUICK_FROM ? todo.filter((i) => !knownReview(sfens[i], list[i])) : []
        for (let n = 0; n < quick.length && !cancelled; n++) {
          setState({ key, progress: { done: list.length - quick.length + n, total: list.length, quick: true } })
          await rate(quick[n], QUICK, rememberDraft)
        }
        const deep = [...todo].sort((a, b) => loss(b) - loss(a) || a - b)
        for (let n = 0; n < deep.length && !cancelled; n++) {
          setState({ key, progress: { done: n, total: deep.length } })
          await rate(deep[n], 400, rememberReview)
        }
      } catch {
        if (!cancelled) setState(null)
        return
      }
      if (!cancelled) setState(null)
    }, 600)
    return () => {
      cancelled = true
      clearTimeout(timer)
      controller.abort()
    }
    // sfens/onScore are derived from the same inputs as `key`
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, key, cursor, epoch])
  return enabled && state?.key === key ? state.progress : null
}
