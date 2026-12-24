import type { VRM } from '@pixiv/three-vrm'

type Face = { blink: number; nextBlink: number; happy: number; sad: number }

const KIND = 0.3

export function showFace(vrm: VRM, state: Face, dt: number, random: () => number) {
  state.nextBlink -= dt
  if (state.nextBlink < 0) {
    state.blink = 0.14
    state.nextBlink = 2 + random() * 4
  }
  state.blink = Math.max(0, state.blink - dt)
  const blink = state.blink > 0 ? Math.sin((state.blink / 0.14) * Math.PI) : 0
  const em = vrm.expressionManager
  if (em) {
    em.setValue('blink', Math.max(blink, state.sad * 0.25))
    em.setValue('happy', state.happy * 0.6)
    em.setValue('relaxed', KIND * (1 - state.sad) * (1 - state.happy))
    em.setValue('sad', state.sad * 0.6)
  }
}
