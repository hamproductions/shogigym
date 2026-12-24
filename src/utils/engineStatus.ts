import { useSyncExternalStore } from 'react'
import type { EngineKind } from '@/appearance/settings'
import { engineForPurpose } from './engineKinds'

export type EngineStatus = { kind: EngineKind; name: string; error: string; loading: boolean; epoch: number }

let status: EngineStatus = { kind: engineForPurpose(), name: '', error: '', loading: false, epoch: 0 }
const statusListeners = new Set<() => void>()

export function setStatus(patch: Partial<EngineStatus>) {
  status = { ...status, ...patch }
  statusListeners.forEach((l) => l())
}

function subscribeStatus(listener: () => void) {
  statusListeners.add(listener)
  return () => {
    statusListeners.delete(listener)
  }
}

export const currentStatus = () => status

export const useEngineStatus = () => useSyncExternalStore(subscribeStatus, currentStatus, currentStatus)
