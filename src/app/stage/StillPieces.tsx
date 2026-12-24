import { styled } from 'styled-system/jsx'
import { Color, type ImmutablePosition } from 'tsshogi'
import { useBakedPieces } from '@/app/hooks/useBakedPieces'
import { squareX, squareZ, STAND_TOP } from '@/rendering/board3d/dimensions'
import { handLayout } from '@/rendering/board3d/handArrangement'
import type { Pose } from '@/rendering/board3d/seatView'
import type { stageSize } from '@/rendering/board3d/stage'
import { HandCount, Koma, U } from '@/rendering/flatBoard'
import { planeMatrix } from '@/rendering/stills'

const REACH = { x: 10, z: 8 }
const SIDES = [Color.BLACK, Color.WHITE]

const Sheet = styled('svg', {
  base: {
    position: 'fixed',
    left: '0',
    top: '0',
    zIndex: '-1',
    maxW: 'none',
    overflow: 'visible',
    transformOrigin: '0 0',
    pointerEvents: 'none',
    userSelect: 'none',
  },
})

/** The pieces of a game that is under way, laid flat on the still picture of the board and its stands. */
export function StillPieces({ position, pose, stage }: { position: ImmutablePosition; pose: Pose; stage: ReturnType<typeof stageSize> }) {
  const { baked } = useBakedPieces()
  if (!baked) return null
  const sheet = (y: number) => ({
    viewBox: [-REACH.x, -REACH.z, 2 * REACH.x, 2 * REACH.z].map((n) => n * U).join(' '),
    style: { width: 2 * REACH.x * U, height: 2 * REACH.z * U, transform: planeMatrix(pose, stage, { y, unit: U, left: REACH.x, top: REACH.z }) },
  })
  return (
    <>
      <Sheet {...sheet(0)} aria-hidden>
        {position.board.listNonEmptySquares().map((square) => {
          const { type, color } = position.board.at(square)!
          return (
            <g key={square.usi} transform={`translate(${squareX(square.file) * U} ${squareZ(square.rank) * U})`}>
              <Koma baked={baked} type={type} color={color} up={color === Color.BLACK} />
            </g>
          )
        })}
      </Sheet>
      <Sheet {...sheet(STAND_TOP)} aria-hidden>
        {SIDES.flatMap((color) =>
          handLayout(position, color).map(({ type, x, z, count }) => (
            <g key={`${color}${type}`} transform={`translate(${x * U} ${z * U})`}>
              <Koma baked={baked} type={type} color={color} up={color === Color.BLACK} />
              <HandCount count={count} x={color === Color.BLACK ? -0.42 : 0.34} up={color === Color.BLACK} />
            </g>
          )),
        )}
      </Sheet>
    </>
  )
}
