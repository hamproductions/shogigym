import { useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { otherSide, type Side } from '@/utils/shogi'
import { clockTime } from '@/utils/notation'
import { say } from '@/utils/voice'
import { TIME_CONTROLS, type TimeControl } from '@/appearance/settings'

type TimeControlSpec = (typeof TIME_CONTROLS)[keyof typeof TIME_CONTROLS]
export type ClockState = { sente: number; gote: number; byo: number; flagged: Side | null }

export type ClockFace = { text: string; active: boolean; low: boolean; out: boolean }

type Seen = { moves: number; ticking: Side }
type Timed = { spec: TimeControlSpec; clock: ClockState; seen?: Seen }

const freshClock = (tc: TimeControlSpec): ClockState => ({ sente: tc.main * 1000, gote: tc.main * 1000, byo: tc.byoyomi * 1000, flagged: null })

export function useGameClock({
  enabled,
  toMove,
  ticking,
  moveCount,
  stopped,
  userSide,
  timeControl: control,
}: {
  enabled: boolean
  toMove: Side
  ticking: Side
  moveCount: number
  stopped: boolean
  userSide: Side
  timeControl: TimeControl
}) {
  const { t } = useTranslation()
  const timeControl = TIME_CONTROLS[control] ?? TIME_CONTROLS.none
  const clockOn = timeControl.main + timeControl.byoyomi > 0
  const [timed, setTimed] = useState<Timed>(() => ({ spec: timeControl, clock: freshClock(timeControl) }))
  const { clock, seen } = timed
  const setClock = useCallback((edit: (clock: ClockState) => ClockState) => setTimed((timed) => ({ ...timed, clock: edit(timed.clock) })), [])
  const running = enabled && clockOn && !stopped && !clock.flagged && moveCount > 0

  const turned = (from: Seen): ClockState => {
    const moved = moveCount === from.moves + 1 && !stopped
    if (!moved && ticking === from.ticking) return clock
    const mover = otherSide(toMove)
    const gain = moved && (clock[mover] > 0 || !timeControl.byoyomi) ? timeControl.increment * 1000 : 0
    return { ...clock, [mover]: clock[mover] + gain, byo: timeControl.byoyomi * 1000 }
  }
  if (timed.spec !== timeControl) setTimed({ spec: timeControl, clock: freshClock(timeControl) })
  else if (enabled && (seen?.moves !== moveCount || seen.ticking !== ticking))
    setTimed({ ...timed, clock: seen && clockOn ? turned(seen) : clock, seen: { moves: moveCount, ticking } })

  useEffect(() => {
    if (!running) return
    let last = performance.now()
    const side = ticking
    const id = window.setInterval(() => {
      const now = performance.now()
      const dt = now - last
      last = now
      setClock((c) => {
        if (c.flagged) return c
        const main = c[side] - dt
        if (main > 0) return { ...c, [side]: main }
        if (!timeControl.byoyomi) return { ...c, [side]: 0, flagged: side }
        const byo = c.byo + main
        return byo > 0 ? { ...c, [side]: 0, byo } : { ...c, [side]: 0, byo: 0, flagged: side }
      })
    }, 100)
    return () => window.clearInterval(id)
  }, [running, ticking, timeControl, setClock])

  const spoken = useRef('')
  const byoyomiCalled = useRef(false)
  const fresh = useRef('')
  useEffect(() => {
    if (moveCount === 0) byoyomiCalled.current = false
  }, [moveCount])
  useEffect(() => {
    if (!running || ticking !== userSide || clock[ticking] > 0 || !timeControl.byoyomi) return
    const left = Math.ceil(clock.byo / 1000)
    const gone = timeControl.byoyomi - left
    const turn = `${ticking}|${moveCount}`
    if (left >= timeControl.byoyomi) fresh.current = turn
    if (fresh.current !== turn) return
    const key = `${turn}|${left}`
    if (spoken.current === key) return
    spoken.current = key
    if (left <= 9 && left >= 1) say(String(10 - left), true)
    else if (gone > 0 && gone % 10 === 0) say(`${gone}秒`, true)
    else if (gone === 0 && left === timeControl.byoyomi && timeControl.main > 0 && !byoyomiCalled.current) {
      byoyomiCalled.current = true
      say('秒読み', true)
    }
  }, [running, clock, ticking, userSide, timeControl, moveCount])
  useEffect(() => {
    if (clock.flagged === userSide) say('時間切れ', true)
  }, [clock.flagged, userSide])

  const face = (side: Side): ClockFace | undefined => {
    if (!enabled || !clockOn) return undefined
    const active = running && ticking === side
    const inByo = clock[side] <= 0 && timeControl.byoyomi > 0
    const ms = inByo ? (ticking === side ? clock.byo : timeControl.byoyomi * 1000) : clock[side]
    const total = Math.ceil(ms / 1000)
    const text = inByo
      ? t('app.byoyomi', { total })
      : timeControl.byoyomi > 0
        ? t('app.clockPlusByoyomi', { time: clockTime(total), byoyomi: timeControl.byoyomi })
        : clockTime(total)
    return { text, active, low: active && total <= 10, out: clock.flagged === side }
  }

  const restore = (saved: ClockState, savedControl: TimeControl) => setTimed({ spec: TIME_CONTROLS[savedControl] ?? TIME_CONTROLS.none, clock: saved })

  const remaining = (side: Side) => clock[side] + (timeControl.byoyomi ? (ticking === side ? clock.byo : timeControl.byoyomi * 1000) : 0)

  return {
    flagged: clock.flagged,
    face,
    remaining,
    spec: timeControl,
    reset: () => setTimed({ spec: timeControl, clock: freshClock(timeControl) }),
    state: clockOn ? clock : undefined,
    restore,
  }
}
