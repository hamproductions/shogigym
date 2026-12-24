const LIMIT = 1500

let since = 0
const waiting = new Set<() => void>()

export const takesOff = () => void (since = performance.now())

export function touchesDown() {
  since = 0
  const runs = [...waiting]
  waiting.clear()
  for (const run of runs) run()
}

/** Runs after `wait` ms, but never before the piece in the air has touched the board and lain there for `rest` ms. */
export function afterLanding(wait: number, run: () => void, rest = 0) {
  let timer = setTimeout(look, wait)
  const landed = () => {
    clearTimeout(timer)
    timer = setTimeout(run, rest)
  }
  function look() {
    const left = since && since + LIMIT - performance.now()
    if (left <= 0) return run()
    waiting.add(landed)
    timer = setTimeout(() => {
      waiting.delete(landed)
      run()
    }, left)
  }
  return () => {
    clearTimeout(timer)
    waiting.delete(landed)
  }
}
