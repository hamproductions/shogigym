import type { Analysis } from './engineResults'

export type Job = { priority: number; order: number; stopped: boolean; start: () => void }

export type Shared = {
  multipv: number
  movetime: number
  users: number
  listeners: Set<(analysis: Analysis) => void>
  controller: AbortController
  job: Job
  result: Promise<Analysis>
}

export const inflight = new Map<string, Shared>()

export function join(shared: Shared, onUpdate?: (analysis: Analysis) => void, signal?: AbortSignal): Promise<Analysis> {
  shared.users++
  if (onUpdate) shared.listeners.add(onUpdate)
  let left = false
  const leave = () => {
    if (left) return
    left = true
    shared.users--
    if (onUpdate) shared.listeners.delete(onUpdate)
    if (!shared.users) shared.controller.abort()
  }
  return new Promise<Analysis>((resolve, reject) => {
    const abort = () => {
      leave()
      reject(signal!.reason)
    }
    signal?.addEventListener('abort', abort, { once: true })
    shared.result.then(
      (analysis) => {
        signal?.removeEventListener('abort', abort)
        left = true
        resolve(analysis)
      },
      (error) => {
        signal?.removeEventListener('abort', abort)
        left = true
        reject(error)
      },
    )
  })
}
