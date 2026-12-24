import * as THREE from 'three'
import { historicalPiece } from '@/rendering/historical/piece'
import { Color, PieceType, promotedPieceType, unpromotedPieceType } from 'tsshogi'
import { PIECE_FINISHES, getSettings, type PieceAppearance, pieceFinishOptions } from '@/appearance/settings'
import { pieceLook } from '@/appearance/pieceHelp'
import { loadedPiece, pieceCode } from '@/appearance/pieceSets'
import { pieceScale } from './dimensions'
import { PROMOTED, faceText } from '@/rendering/koma'
import { glassPiece, solidPiece } from './pieceBuild'
import { environmentMap } from './materials'
import { artGlyph, letterGlyph, type FaceGlyph } from './textures'
import { retainResource, releaseResource, type Resource } from './resources'

export { setTopCacheLimit } from './pieceGeometry'

const finish = (appearance?: PieceAppearance) => {
  const settings = { ...getSettings(), ...appearance }
  const options = pieceFinishOptions(settings.pieceMaterial)
  const selected = options.includes(settings.pieceFinish) ? settings.pieceFinish : options[0]
  const spec = PIECE_FINISHES[selected]
  return { ...spec, kind: selected }
}

export function disposePiece(piece: THREE.Object3D, keepCached = false) {
  if (piece.userData.historical) (piece as THREE.Mesh).geometry.dispose()
  const resources = piece.userData.pieceResources as Set<Resource> | undefined
  resources?.forEach((resource) => releaseResource(resource, keepCached))
  resources?.clear()
  piece.traverse((child) => {
    const material = (child as THREE.Mesh).material
    for (const item of Array.isArray(material) ? material : material ? [material] : []) {
      if (child instanceof THREE.Sprite) (item as THREE.SpriteMaterial).map?.dispose()
      item.dispose()
    }
  })
}

function faceGlyph(type: PieceType, color: Color, appearance?: PieceAppearance): FaceGlyph {
  const gote = color === Color.WHITE
  const set = appearance?.pieceSet ?? getSettings().pieceSet
  const look = { ...appearance, ...pieceLook({ ...getSettings(), ...appearance }, pieceCode(type, color)) }
  const art = set && set !== 'letters' ? loadedPiece(set, pieceCode(type, gote && type === PieceType.KING ? Color.WHITE : Color.BLACK)) : undefined
  if (art) return artGlyph(art, `${set}/${pieceCode(type, color)}/${look.pieceGuide}`, look)
  return letterGlyph(faceText(type, color, look.pieceStyle), PROMOTED.has(type), look, pieceCode(type, color))
}

/** A face that is not a shogi PieceType (variant boards): glyph text, promoted-ink flag, guide code and tile size. */
export type CustomFace = { text: string; promoted: boolean; code: string; scale: number; relief?: boolean }

export function pieceMesh(
  type: PieceType,
  color: Color,
  seed = [...pieceCode(unpromotedPieceType(type), color)].reduce((value, char) => value * 31 + char.charCodeAt(0), color === Color.BLACK ? 17 : 29),
  segments = 24,
  appearance?: PieceAppearance,
  envMap = environmentMap(),
  flat = false,
  custom?: CustomFace,
) {
  if (!custom && !flat && getSettings().environment === 'battlefield') {
    const mesh = historicalPiece(type, color, seed)
    mesh.userData.pieceFactory = pieceMesh
    return mesh
  }
  const scale = custom?.scale ?? pieceScale(type)
  const settings = { ...getSettings(), ...appearance }
  const front = custom ? letterGlyph(custom.text, custom.promoted, appearance, custom.code) : faceGlyph(type, color, appearance)
  const reverse = PROMOTED.has(type) ? unpromotedPieceType(type) : promotedPieceType(type)
  const back = custom || type === PieceType.KING || type === PieceType.GOLD ? null : faceGlyph(reverse, color, appearance)
  const spec = finish(appearance)
  const relief = custom?.relief === false ? 0 : spec.relief
  const glass = settings.pieceMaterial === 'glass' || settings.pieceMaterial === 'frostedGlass'
  const build = { scale, settings, front, back, spec: { ...spec, relief }, envMap }
  const mesh = glass ? glassPiece({ ...build, segments: Math.min(segments, 48), flat }) : solidPiece({ ...build, seed, shelf: custom ? 'variant' : 'set' })
  mesh.userData.grainSeed = seed
  mesh.userData.type = type
  mesh.userData.color = color
  if (custom) mesh.userData.custom = custom
  if (color === Color.WHITE) mesh.rotation.y = Math.PI
  const resources = new Set<Resource>(mesh.userData.layers)
  delete mesh.userData.layers
  mesh.traverse((object) => {
    const child = object as THREE.Mesh
    if (child.geometry) resources.add(child.geometry)
    for (const material of Array.isArray(child.material) ? child.material : child.material ? [child.material] : [])
      for (const [key, value] of Object.entries(material)) if (key !== 'envMap' && value instanceof THREE.Texture) resources.add(value)
  })
  resources.forEach(retainResource)
  mesh.userData.pieceResources = resources
  mesh.userData.pieceFactory = pieceMesh
  return mesh
}

export function ghostPiece(type: PieceType, color: Color) {
  const ghost = pieceMesh(type, color)
  ghost.traverse((o) => {
    const m = (o as THREE.Mesh).material
    for (const mat of Array.isArray(m) ? m : m ? [m] : []) {
      const clone = mat.clone()
      clone.transparent = true
      clone.opacity = 0.4
      clone.depthWrite = false
      ;(o as THREE.Mesh).material = clone
    }
    o.castShadow = false
  })
  return ghost
}
