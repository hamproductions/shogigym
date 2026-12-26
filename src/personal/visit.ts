import { firstVisit } from '@/boot/firstVisit'
import type { Sync } from '@/personal-sync'

let progress: Sync | undefined

export function checkOnArrival(sync: Sync) {
  progress = sync
}

export function newPlayer() {
  if (!firstVisit()) return false
  if (!progress) return true
  const { phase, staged, lastSynced } = progress.getStatus()
  if (staged) return false
  if (lastSynced === undefined && ['idle', 'checking', 'receiving', 'sending'].includes(phase)) return undefined
  return true
}

export function onArrival(decide: (first: boolean) => void) {
  if (!progress) return
  const check = () => {
    const first = newPlayer()
    if (first !== undefined) decide(first)
  }
  const stop = progress.subscribe(check)
  check()
  return stop
}
