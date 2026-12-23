import { useEffect, useState } from 'react'
import { usiPosition } from '@/utils/analysis'
import { analyze, engineSupported, type Score } from '@/utils/engine'
import type { Side } from '@/utils/shogi'
import { judge } from './judgement'

export function useJudgement(sfen: string, side: Side, enabled: boolean) {
  const [found, setFound] = useState<{ sfen: string; score?: Score } | null>(null)
  const wanted = enabled && engineSupported()
  useEffect(() => {
    if (!wanted) return
    const controller = new AbortController()
    analyze(usiPosition(sfen), { multipv: 1, movetime: 700, signal: controller.signal }).then(
      (result) => !controller.signal.aborted && setFound({ sfen, score: result.candidates[0]?.score }),
      (error) => {
        if (controller.signal.aborted) return
        console.warn('end position not judged', error)
        setFound({ sfen })
      },
    )
    return () => controller.abort()
  }, [sfen, wanted])
  const here = found?.sfen === sfen ? found : null
  return { judgement: wanted && here?.score ? judge(sfen, side, here.score) : null, pending: wanted && !here }
}
