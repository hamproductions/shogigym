const HELD = 400
const LIFTED = 100
let until = 0

const hold = (ms: number) => () => {
  until = performance.now() + ms
}

const painted = () => {
  const mine = (until = performance.now() + LIFTED)
  requestAnimationFrame(() =>
    setTimeout(() => {
      if (until === mine) until = 0
    }, 0),
  )
}

if (typeof document !== 'undefined') {
  const options = { capture: true, passive: true }
  document.addEventListener('pointerdown', hold(HELD), options)
  for (const type of ['pointerup', 'pointercancel', 'keydown']) document.addEventListener(type, hold(LIFTED), options)
  document.addEventListener('click', painted, options)
}

const inputPending = () => {
  const scheduling = 'scheduling' in navigator ? navigator.scheduling : null
  return Boolean(
    typeof scheduling === 'object' &&
    scheduling !== null &&
    'isInputPending' in scheduling &&
    typeof scheduling.isInputPending === 'function' &&
    scheduling.isInputPending(),
  )
}

/** True from the start of a press until its answer is on the screen. Work that can wait does not start in that time. */
export const answering = () => performance.now() < until || (typeof navigator !== 'undefined' && inputPending())

export async function pressFirst() {
  while (answering()) await new Promise((resolve) => setTimeout(resolve, 16))
}
