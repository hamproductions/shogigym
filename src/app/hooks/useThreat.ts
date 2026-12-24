import { useEffect, useState } from 'react'
import { usiPosition } from '@/utils/analysis'
import { passed } from '@/utils/coach/exchange'
import { analyze, engineSupported, type Candidate } from '@/utils/engine'
import { engineReady, positionOf } from '@/utils/shogi'

const MOVETIME = 300

export function useThreat(sfen: string | null, idle: boolean): Candidate | null | undefined {
  const [state, setState] = useState<{ key: string; candidate: Candidate | null } | null>(null)
  const key = (sfen && passed(positionOf(sfen))?.sfen) || ''
  const readable = !!key && engineSupported() && engineReady(key)
  useEffect(() => {
    if (!readable) return
    const controller = new AbortController()
    analyze(usiPosition(key), { multipv: 1, movetime: MOVETIME, idle, signal: controller.signal })
      .then(({ candidates }) => !controller.signal.aborted && setState({ key, candidate: candidates[0] ?? null }))
      .catch(() => !controller.signal.aborted && setState({ key, candidate: null }))
    return () => controller.abort()
  }, [key, readable, idle])
  if (!readable) return null
  return state?.key === key ? state.candidate : undefined
}
