import { playSound } from '@/appearance/settings'

let rung = ''

export function ringOnce(key: string) {
  if (rung === key || !navigator.userActivation?.hasBeenActive) return
  rung = key
  playSound('complete')
}
