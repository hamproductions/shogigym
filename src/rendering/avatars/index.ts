import type * as THREE from 'three'
import { Color } from 'tsshogi'
import { whenSettled } from '@/utils/settled'
import type { Mood } from './posture'
import type { Stroke } from './stroke'
import { isRoom } from '@/appearance/rooms'
import { getSettings, subscribeSettings, type Environment } from '@/appearance/settings'

export type AvatarCues = {
  /** Whose move it is in a running game. */
  turn: Color | null
  resigned: Color | null
  /** A new key makes both bow. */
  bowKey: string
  nodKey: string
  nodColor: Color | null
  moodKey: string
  moods: [Color, Mood][]
}

export type Wall = { minX: number; maxX: number; minZ: number; maxZ: number; minY?: number; maxY?: number }

export type AvatarPhase = 'reach' | 'grip' | 'carry' | 'place' | 'press' | 'withdraw' | 'idle'

export type AvatarInspect = {
  color: Color
  phase: AvatarPhase
  t: number
  target: THREE.Vector3
  pole: THREE.Vector3
  pinch: THREE.Vector3
  piece: THREE.Vector3 | null
  hand: THREE.Object3D
  pose: Record<string, number[]> | null
  applied: Record<string, number[]>
}

/** 'hand' draws only the hand and forearm of the player on the side of the camera, for a view through the player's own eyes. */
export type OwnBody = 'full' | 'hand'

/** How the opponent sits across from your own eyes: bent forward (degrees), closer to the board, looking at which row and sitting how much lower while at rest (board units). */
export type Across = { lean: number; close: number; gaze: number; low?: number }

export type AvatarController = {
  ownBody: (mode: OwnBody, across?: Across | null) => void
  playMove: (stroke: Stroke) => void
  /** Both hands go home. */
  rest: () => void
  /** The owner of a chosen piece brings the hand to the edge of the board. */
  wait: (piece: THREE.Object3D | null) => void
  ready: (color: Color) => boolean
  cue: (cues: AvatarCues) => void
  update: (dt: number, flip: number, orbit: boolean, prepared?: boolean, staged?: boolean) => Promise<void>
  walls: () => Wall[]
  swap: (from: THREE.Object3D, to: THREE.Object3D) => void
  reset: () => void
  inspect: () => AvatarInspect[]
  dispose: () => void
}

export type AvatarOptions = {
  root: THREE.Object3D
  camera: THREE.Camera
  environment: 'traditional' | 'casual'
  dims: { thick: number; leg: number; halfW: number; halfD: number }
  base: string
  random?: () => number
}

export const AVATAR_MODELS = [
  { color: Color.BLACK, file: 'avatars/sendagaya-shino.vrm', height: 1.6 },
  { color: Color.WHITE, file: 'avatars/sakurada-fumiriya.vrm', height: 1.74 },
] as const

export const avatarRoom = (environment: Environment) => (environment === 'casual' ? 'casual' : isRoom(environment) ? 'traditional' : null)

export const loadAvatars = (options: AvatarOptions) => import('./controller').then((m) => m.createAvatars(options))

export function avatarSlot(options: Omit<AvatarOptions, 'environment' | 'base'>) {
  const base = import.meta.env.BASE_URL
  const environment = avatarRoom(getSettings().environment)
  let controller: AvatarController | null = null
  let loading = false
  let failed = false
  let wanted = false
  let disposed = false
  let cues: AvatarCues | null = null
  let body: [OwnBody, (Across | null)?] = ['full']
  const enabled = () => !!environment && getSettings().characters && !disposed
  const drop = () => {
    controller?.dispose()
    controller = null
  }
  const start = () => {
    if (!environment || loading || failed || controller || !enabled()) return
    loading = true
    loadAvatars({ ...options, environment, base })
      .then((c) => {
        loading = false
        if (!enabled()) return c.dispose()
        controller = c
        c.ownBody(...body)
        if (cues) c.cue(cues)
      })
      .catch((error) => {
        loading = false
        failed = true
        console.warn('characters not loaded', error)
      })
  }
  const unsubscribe = subscribeSettings(() => {
    if (!enabled()) drop()
    else if (wanted) start()
  })
  const request = () => {
    wanted = true
    start()
  }
  const cancel = environment ? whenSettled(request) : undefined
  return {
    request,
    ready: () => !!controller,
    reset: () => controller?.reset(),
    walls: () => controller?.walls() ?? [],
    inspect: () => controller?.inspect() ?? [],
    swap: (from: THREE.Object3D, to: THREE.Object3D) => controller?.swap(from, to),
    playMove: (stroke: Stroke) => controller?.playMove(stroke),
    rest: () => controller?.rest(),
    wait: (piece: THREE.Object3D | null) => controller?.wait(piece),
    ownBody: (...next: [OwnBody, (Across | null)?]) => {
      body = next
      controller?.ownBody(...next)
    },
    waits: (color: Color) => !!controller?.ready(color),
    cue: (next: AvatarCues) => {
      cues = next
      controller?.cue(next)
    },
    update: (dt: number, flip: number, orbit: boolean, prepared?: boolean, staged?: boolean) => controller?.update(dt, flip, orbit, prepared, staged),
    dispose: () => {
      disposed = true
      cancel?.()
      unsubscribe()
      drop()
    },
  }
}

export type AvatarSlot = Omit<ReturnType<typeof avatarSlot>, 'reset'> & { reset?: () => void }

const GOOD = new Set(['!!', '!', '★', '◎'])

export type CueInput = {
  playing: boolean
  /** A game between two players, which begins and ends with a bow. */
  formal: boolean
  /** The last position is shown and the game goes on. */
  live: boolean
  winner: Color | 'drawn' | null
  resigned: boolean
  checked: boolean
  userColor: Color
  toMove: Color
  gameKey: string
  lastMove?: string
  ply: number
  stamp?: { square: string; text: string } | null
}

const across = (color: Color) => (color === Color.BLACK ? Color.WHITE : Color.BLACK)

export function avatarCues({ playing, formal, live, winner, resigned, checked, userColor, toMove, gameKey, lastMove, ply, stamp }: CueInput): AvatarCues {
  const good = playing && !!lastMove && !!stamp && GOOD.has(stamp.text) && stamp.square === lastMove.slice(2, 4) && toMove !== userColor
  const ended = formal && winner !== null
  const decided = ended && winner !== 'drawn' ? winner : null
  return {
    turn: playing && live && !ended ? toMove : null,
    resigned: playing && resigned ? userColor : null,
    bowKey: ended ? `${gameKey}|end` : formal && !ply ? gameKey : '',
    nodKey: good ? `${ply}|${lastMove}` : '',
    nodColor: good ? across(userColor) : null,
    moodKey: decided !== null ? `${gameKey}|${decided}` : playing && checked ? `${ply}|check` : '',
    moods:
      decided !== null
        ? [
            [decided, 'won'],
            [across(decided), 'lost'],
          ]
        : [[toMove, 'check']],
  }
}
