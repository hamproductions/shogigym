import type { Color, PieceType } from 'tsshogi'
import { pieceSegments } from './dimensions'
import { preparePieceEnvironment } from './materials'
import { pieceMesh } from './piece'
import type { SceneState } from './types'

export const scenePiece = (s: SceneState, type: PieceType, color: Color, seed?: number) =>
  pieceMesh(type, color, seed, pieceSegments(), undefined, preparePieceEnvironment(s.renderer, false))
