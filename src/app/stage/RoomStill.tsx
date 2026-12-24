import { useLayoutEffect, useRef, useState, type PointerEvent } from 'react'
import { Square, type ImmutablePosition } from 'tsshogi'
import { styled } from 'styled-system/jsx'
import type { Room } from '@/appearance/rooms'
import { setBoardDims } from '@/rendering/board3d/dimensions'
import { kindOfSeat, poseAbove, poseSeat } from '@/rendering/board3d/pose'
import { squareUnder, type Pose } from '@/rendering/board3d/seatView'
import { stageSize } from '@/rendering/board3d/stage'
import { arrangeStands } from '@/rendering/board3d/standLayout'
import { aboveStill, boardRegion, placeStill, stillFile, stillRegion, turned, type StillView } from '@/rendering/stills'
import { StillPieces } from './StillPieces'

const Picture = styled('img', { base: { position: 'fixed', zIndex: '-1', maxW: 'none', pointerEvents: 'none', userSelect: 'none' } })
const Taps = styled('div', { base: { position: 'absolute', inset: 'calc(-1 * var(--band, 0px)) 0' } })

const STILL = 10

type Placed = { view: StillView; stage: ReturnType<typeof stageSize>; pose: Pose }

function placeFor(host: Element, seated: boolean): Placed | null {
  setBoardDims()
  const stage = stageSize(host)
  if (!stage.w || !stage.h) return null
  const { stands } = arrangeStands(stage.w, stage.h, { seated })
  return seated ? { view: kindOfSeat(stage), stage, pose: poseSeat(stage) } : { view: aboveStill(stands), stage, pose: poseAbove(stage.w / stage.h, false, 0) }
}

/** The room as a picture, exactly where the live room will be. It is there before the first script of the page, and taps on it count. */
export function RoomStill({
  room,
  seated,
  position,
  flipped,
  start,
  pieces,
  onSquare,
  onShown,
  onMissing,
}: {
  room: Room
  seated: boolean
  position: ImmutablePosition
  flipped: boolean
  start: boolean
  pieces: boolean
  onSquare?: (square: Square) => void
  onShown: (shown: boolean) => void
  onMissing: () => void
}) {
  const host = useRef<HTMLDivElement>(null)
  const [placed, setPlaced] = useState<Placed | null>(null)
  useLayoutEffect(() => {
    const stage = host.current?.parentElement
    if (!stage) return
    const place = () => setPlaced(placeFor(stage, seated))
    place()
    const observer = new ResizeObserver(place)
    observer.observe(stage)
    window.addEventListener('resize', place)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', place)
    }
  }, [seated])
  useLayoutEffect(() => () => onShown(false), []) // eslint-disable-line react-hooks/exhaustive-deps
  const pressed = useRef<{ id: number; x: number; y: number } | null>(null)
  const press = (event: PointerEvent) => {
    pressed.current = event.isPrimary && event.button === 0 ? { id: event.pointerId, x: event.clientX, y: event.clientY } : null
  }
  const tap = (event: PointerEvent) => {
    const from = pressed.current
    pressed.current = null
    if (!placed || !onSquare || from?.id !== event.pointerId || Math.hypot(event.clientX - from.x, event.clientY - from.y) > STILL) return
    const under = squareUnder(placed.pose, placed.stage, event.clientX, event.clientY)
    if (!under) return
    onSquare(flipped ? new Square(10 - under.file, 10 - under.rank) : new Square(under.file, under.rank))
  }
  const around = flipped && !seated
  const region = placed && stillRegion(room, placed.view)
  const whole = placed &&
    region && { ...placeStill(around ? turned(region) : region, placed.stage, placed.pose), ...(around && { transform: 'rotate(180deg)' }) }
  const board = placed && start && placeStill(boardRegion(room, placed.view), placed.stage, placed.pose)
  return (
    <Taps ref={host} onPointerDown={press} onPointerUp={tap} onPointerCancel={() => (pressed.current = null)} data-room-still={position.sfen}>
      {placed && whole && (
        <Picture src={stillFile(room, placed.view)} alt="" style={whole} onLoad={() => onShown(true)} onError={onMissing} fetchPriority="high" />
      )}
      {placed && board && <Picture src={stillFile(room, placed.view, true)} alt="" style={board} fetchPriority="high" />}
      {placed && pieces && <StillPieces position={position} pose={placed.pose} stage={placed.stage} />}
    </Taps>
  )
}
