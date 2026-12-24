import type * as THREE from 'three'
import type { RoomDims } from '@/rendering/roomFloor'
import type { RoomHandle } from '@/rendering/rooms/build'
import { isRoom, type Room } from '@/appearance/rooms'
import { getSettings } from '@/appearance/settings'

type Build = (root: THREE.Group, dims: RoomDims) => RoomHandle | void

const loaders: Record<Room, () => Promise<Build>> = {
  traditional: () => import('@/rendering/rooms/traditional').then((m): Build => m.buildRoom),
  casual: () => import('@/rendering/rooms/casual').then((m): Build => m.buildRoom),
  sakura: () => import('@/rendering/rooms/sakura').then((m): Build => m.buildRoom),
  momiji: () => import('@/rendering/rooms/momiji').then((m): Build => m.buildRoom),
}

const loading = new Map<Room, Promise<Build>>()
const loaded = new Map<Room, Build>()

function loadRoom(room: Room) {
  let promise = loading.get(room)
  if (!promise) {
    promise = loaders[room]().then(
      (build) => {
        loaded.set(room, build)
        return build
      },
      (error: unknown) => {
        loading.delete(room)
        throw error
      },
    )
    loading.set(room, promise)
  }
  return promise
}

const TRY_AGAIN_AFTER = 10000
const TRIES = 3

const notLoaded = (error: unknown) => console.warn('room not loaded', error)

export type Surroundings = {
  need: () => void
  shown: () => boolean
  whole: () => boolean
  lost: () => boolean
  prefetch: () => () => void
  dispose: () => void
}

export function surroundings(root: THREE.Group, dims: RoomDims): Surroundings {
  const { environment } = getSettings()
  const room = isRoom(environment) ? environment : 'traditional'
  let built = environment === 'battlefield'
  let disposed = false
  let asked = false
  let tries = 0
  let missed = 0
  let handle: RoomHandle | void
  const failed = () => {
    handle?.dispose()
    if (++tries < TRIES) window.setTimeout(() => (built = asked = false), TRY_AGAIN_AFTER)
  }
  root.userData.roomFailed = failed
  const build = (make: Build) => {
    if (built || disposed) return
    built = true
    try {
      handle = make(root, dims)
    } catch (error) {
      notLoaded(error)
      failed()
    }
  }
  return {
    shown: () => environment === 'battlefield' || !dims.floor.visible,
    lost: () => tries >= TRIES || missed >= TRIES,
    whole: () => environment === 'battlefield' || (!dims.floor.visible && !root.userData.waits),
    dispose: () => {
      disposed = true
      handle?.dispose()
    },
    need: () => {
      if (built || asked) return
      const ready = loaded.get(room)
      if (ready) return build(ready)
      asked = true
      loadRoom(room).then(build, (error) => {
        notLoaded(error)
        missed++
        window.setTimeout(() => (asked = false), TRY_AGAIN_AFTER)
      })
    },
    prefetch: () => {
      if (built)
        return () => {
          disposed = true
        }
      const idle = (run: () => void) => (typeof window.requestIdleCallback === 'function' ? window.requestIdleCallback(run) : window.setTimeout(run, 0))
      const timer = window.setTimeout(() => idle(() => void loadRoom(room).catch(notLoaded)), 3000)
      return () => window.clearTimeout(timer)
    },
  }
}
