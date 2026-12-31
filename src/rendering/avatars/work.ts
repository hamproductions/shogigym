import { nextBackgroundTurn } from '@/utils/nextTask'

export function avatarWork() {
  let revision = 0
  let active = false
  let closed = false
  let pending: (() => void)[] = []

  const run = async (steps: Generator<void>) => {
    if (closed) return
    const mine = revision
    active = true
    try {
      while (mine === revision && !steps.next().done) await nextBackgroundTurn()
    } finally {
      active = mine !== revision && !closed
      if (mine === revision) {
        const ready = pending
        pending = []
        for (const action of ready) action()
      }
    }
  }

  const after = (action: () => void) => {
    if (closed) return
    if (active) pending.push(action)
    else action()
  }

  const cancel = (dispose = false) => {
    revision++
    pending = []
    closed = dispose
    active = !dispose
  }

  return { run, after, cancel }
}
