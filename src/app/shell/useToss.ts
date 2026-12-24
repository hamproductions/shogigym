import { useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLatest } from '@/app/hooks/useLatest'
import { calm } from '@/utils/calm'
import type { Side } from '@/utils/shogi'
import { say, sayFurigomaResult } from '@/utils/voice'
import type { AppModes } from './useModes'

const LASTS = 1400

export const pawnsOf = (faces: boolean[]) => faces.filter(Boolean).length
export const firstOf = (faces: boolean[]): Side => (pawnsOf(faces) >= 3 ? 'sente' : 'gote')

/** The five pawns that decide who begins. The result is drawn first, the toss only shows it. */
export function useToss() {
  const [faces, setFaces] = useState<boolean[] | null>(null)
  const [landed, setLanded] = useState(false)
  const end = useRef<(faces: boolean[]) => void>(() => {})
  const begin = useCallback(() => {
    const drawn = Array.from({ length: 5 }, () => Math.random() < 0.5)
    setLanded(false)
    if (calm()) end.current(drawn)
    else setFaces(drawn)
  }, [])
  const stop = useCallback(() => setFaces(null), [])
  return { faces, landed, setLanded, begin, stop, end }
}

export type Toss = ReturnType<typeof useToss>

/** It never takes longer than LASTS, and `finish` ends it at once. */
export function useTossEnd({ faces, setLanded, stop, end }: Toss, { watch, spar }: Pick<AppModes, 'watch' | 'spar'>, watching: boolean) {
  const { t } = useTranslation()
  const now = useLatest(faces)
  const start = useCallback(
    (drawn: boolean[]) => {
      const side = firstOf(drawn)
      if (watching) return watch.start(side)
      const pawns = pawnsOf(drawn)
      spar.startNew(side, spar.config)
      spar.setFurigomaBanner(t('toss.yours', { pawns, tokins: 5 - pawns, side: t(`common.${side}`) }))
    },
    [t, watching, watch, spar],
  )
  useEffect(() => {
    end.current = start
  }, [end, start])
  const finish = useCallback(() => {
    if (!now.current) return
    const drawn = now.current
    now.current = null
    stop()
    end.current(drawn)
  }, [now, stop, end])
  const land = useCallback(() => {
    if (!now.current) return
    setLanded(true)
    sayFurigomaResult(pawnsOf(now.current), watching)
  }, [now, setLanded, watching])
  useEffect(() => {
    if (!faces) return
    say(watching ? '振り駒を行います' : 'あなたの振り歩先です', true)
    const timer = window.setTimeout(finish, LASTS)
    return () => window.clearTimeout(timer)
  }, [faces, watching, finish])
  return { finish, land }
}
