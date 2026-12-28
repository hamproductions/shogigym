import type * as THREE from 'three'
import type { Color, ImmutablePosition, PieceType, Square } from 'tsshogi'
import type { Stroke } from '@/rendering/avatars/stroke'
import type { AvatarCues, AvatarSlot, Wall } from '@/rendering/avatars'
import type { Surroundings } from './surroundings'
import type { PieceInstances } from './instances'
import type { BoardLoadingState } from '@/rendering/BoardLoading'
import type { CheckLight } from './check'
import type { Around } from './around'
import type { Angle, Pose, VIEWS } from './pose'
import type { SeatKind } from './seatView'
import type { StillView } from '@/rendering/stills'
import type { Frame } from './stage'
import type { Gleam } from './gleam'
import type { BattlefieldEffects } from '@/rendering/historical/effects'

export type BoardArrow = { usi: string; color: string; dashed?: boolean; label?: string; by?: Color }

export type ZoneRect = { left: number; top: number; width: number; height: number }
export type StandZones = { under: ZoneRect; over: ZoneRect; board: ZoneRect; floatingAvailable?: boolean }

export type Board3DProps = {
  coordinates?: boolean
  emptyStands?: boolean
  assetsReady?: boolean
  loadingState?: BoardLoadingState
  appearanceKey?: string
  position: ImmutablePosition
  furigoma?: boolean[]
  onFurigoma?: () => void
  onMoveLanded?: (sfen: string) => void
  onReady?: (ready: boolean) => void
  /** The room and the people are there too. */
  onWhole?: (whole: boolean) => void
  /** A still picture of the room lies behind the canvas until everything is drawn. */
  still?: boolean
  onStillFrame?: (frame: Frame) => void
  onFailed?: () => void
  flipped: boolean
  tilted: boolean
  /** The view from your own place at the board. */
  seated?: boolean
  /** A tap beside a square takes the nearest one that can be played. */
  forgiving?: boolean
  /** The room fills the whole app behind the board's own place. */
  wide?: boolean
  /** The player moved the camera away from the chosen view, or came back to it. */
  onLook?: (moved: boolean) => void
  lastMove?: string
  selected: Square | PieceType | null
  selectedColor?: Color
  targets: Square[]
  arrows: BoardArrow[]
  castles?: { squares: Square[]; color: string; label: string }[]
  peek?: Square[]
  heat?: { square: Square; color: number; opacity: number; label?: string; badge?: string }[]
  checkSquare?: Square | null
  pointer?: Square | null
  snapKey?: string
  peekFrom?: Square | null
  stamp?: { square: string; text: string; color: string } | null
  onSquare: (square: Square) => void
  onHand: (color: Color, type: PieceType) => void
  onDrop: (from: Square | PieceType, to: Square) => void
  movable?: Color | null
  premove?: Color | null
  onArrow?: (usi: string) => void
  onZones?: (zones: StandZones | null) => void
  sideRoom?: number
  cues?: AvatarCues
  cover?: boolean
  behind?: boolean
}

export type Latest = { readonly current: Board3DProps }

export type Stand = { stand: THREE.Mesh; side: number; legs: THREE.Mesh[] }

export type Body = {
  obj: THREE.Object3D
  v: THREE.Vector3
  w: THREE.Vector3
  center: THREE.Vector3
  half: THREE.Vector3
  keepFlat: boolean
  grounded: boolean
  landed: boolean
  sleeping?: boolean
  quietFor?: number
}

export type Block = { minX: number; maxX: number; minZ: number; maxZ: number; top: number }

export type Arena = {
  floor: number
  boxes: Block[]
  pits: Block[]
  room: Omit<Block, 'top'>
  ceil: number
  walls: Wall[]
}

export type TableFlip = {
  start: number
  bodies: Body[]
  arena: Arena
  rig: THREE.Group
  dust: Dust
  slammed: boolean
  lastClatter: number
  release: boolean
  way: number
}

export type Dust = { points: THREE.Points; burst: (at: THREE.Vector3, count: number, power: number) => void; step: (dt: number) => void }

export type Flight = {
  kind: 'move' | 'take' | 'back'
  wait: number
  air: number
  height: number
  lean: number
  half: number
  width: number
  depth: number
  axis: THREE.Vector3
  roll: [number, number]
  settle: number
}

export type PieceAnimation = {
  mesh: THREE.Object3D
  from: THREE.Vector3
  to: THREE.Vector3
  start: number
  duration?: number
  slide?: boolean
  fromQ?: THREE.Quaternion
  toQ?: THREE.Quaternion
  flip?: THREE.Object3D
  flight?: Flight
  stroke?: Stroke
  taken?: boolean
  /** This is the piece that was moved, not one that makes room. */
  mover?: boolean
  /** The sound of the contact, when the next move comes before it. */
  cut?: (() => void) | null
  land?: (() => void) | null
  impact?: (() => void) | null
}

export type SceneState = {
  room: Surroundings
  avatars?: AvatarSlot
  battlefieldFx?: BattlefieldEffects
  renderer: THREE.WebGLRenderer
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  /** The plain floor, shown only until the room is there. */
  plain: Set<THREE.Object3D>
  still: (view: StillView, board: boolean) => string | null
  /** The element that keeps the board's place and takes the taps. */
  stage?: HTMLElement
  frame?: Frame
  lens?: { half: number; shift: number; frame: Frame }
  views: typeof VIEWS
  /** The way to another view after the button. */
  glide: { from: Pose; t: number } | null
  pose?: Pose
  angle?: Angle
  seat?: SeatKind | null
  root: THREE.Group
  pieces: THREE.Group
  instances: PieceInstances
  marks: THREE.Group
  board: THREE.Mesh
  legs: THREE.Mesh[]
  stands: Stand[]
  placeStands: () => void
  handMeshes: THREE.Object3D[]
  tags: THREE.Object3D[]
  tilt: number
  tiltTarget: number
  spiritFlights: {
    id: number
    mesh: THREE.Object3D
    body?: THREE.Object3D
    camp: THREE.Object3D
    from: THREE.Vector3
    to: THREE.Vector3
    start: number
    duration: number
    revive: number
    merged?: boolean
    lastWisp?: number
  }[]
  animations: PieceAnimation[]
  check: CheckLight
  gleam: Gleam
  drag: { mesh: THREE.Object3D; from: Square | PieceType } | null
  around: Around
  tilePov?: THREE.Object3D | null
  tileSize?: THREE.Vector3 | null
  /** Another hand on the camera, for films and tests. */
  pilot?: { eye: THREE.Vector3; at: THREE.Vector3; lens: number } | null
  flip: TableFlip | null
  settled?: boolean
  /** The still picture is in sight: the view waits until the live room takes over. */
  held?: boolean
  snapKey?: string
  droppedAt?: number
  onLand?: (() => void) | null
  onImpact?: (() => void) | null
  steppedAt?: number
  shownMove?: string
  settle?: () => void
  releaseFlip?: () => void
  lastTime?: number
}
