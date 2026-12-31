import { useState } from 'react'
import { Board3DScene } from './Board3DScene'
import type { Board3DProps } from './board3d/types'

export type { Board3DProps, BoardArrow, StandZones, ZoneRect } from './board3d/types'

const MOST_LOSSES = 3
const LOSSES_WITHIN = 60000
let losses: number[] = []

// A dead GL context (lock screen, memory pressure) cannot be repaired in place, so rebuild the scene on a fresh renderer.
export function Board3D(props: Board3DProps) {
  const [epoch, setEpoch] = useState(0)
  const onContextLost = () => {
    const now = performance.now()
    losses = [...losses.filter((at) => now - at < LOSSES_WITHIN), now]
    if (losses.length > MOST_LOSSES) props.onFailed?.()
    else setEpoch((n) => n + 1)
  }
  return <Board3DScene key={epoch} {...props} onContextLost={onContextLost} />
}
