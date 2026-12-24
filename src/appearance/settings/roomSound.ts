import { isRoom, type Room } from '../rooms'
import { current, subscribeSettings } from './store'

let rooms = 0
const watching = new Set<() => void>()

/** A page that shows a room calls this while it is open. Without one there is nothing to hear. */
export function showRoom() {
  rooms++
  watching.forEach((run) => run())
  return () => {
    rooms--
    watching.forEach((run) => run())
  }
}

export function onRoomShown(run: () => void) {
  watching.add(run)
  return () => void watching.delete(run)
}

export function soundingRoom(): Room | null {
  const { sound, roomSound, volume, environment } = current
  return rooms && sound && roomSound && volume > 0 && !document.hidden && isRoom(environment) ? environment : null
}

export function watchForRoom() {
  let stop = () => {}
  const wake = (event?: Event) => {
    if (!soundingRoom() || !(navigator.userActivation ? navigator.userActivation.hasBeenActive : event)) return
    stop()
    import('../ambience').then(
      ({ followRoom }) => followRoom(),
      (error) => {
        console.warn('room sound not loaded', error)
        listen()
      },
    )
  }
  const listen = () => {
    const gone = new AbortController()
    const forget = subscribeSettings(() => wake())
    const unwatch = onRoomShown(() => wake())
    for (const kind of ['pointerup', 'keydown', 'visibilitychange'] as const) document.addEventListener(kind, wake, { capture: true, signal: gone.signal })
    stop = () => {
      gone.abort()
      forget()
      unwatch()
    }
  }
  listen()
  wake()
}
