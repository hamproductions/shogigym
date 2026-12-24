import * as THREE from 'three'
import { pieceTone, type PIECE_FINISHES, type PieceFinish, type Settings } from '@/appearance/settings'
import { komaDepth, komaWidth } from './dimensions'
import { glyphLayer, type Shelf } from './glyphPages'
import { carvedTop, flatTop, glassBody, pieceBody, pieceBottom, pieceFaces } from './pieceGeometry'
import { PieceMaterial, pieceSurfaceOf } from './pieceMaterial'
import { lacquerMap, reliefNormal } from './relief'
import { faceCacheLimit, glyphTexture, letterGlyph, type FaceGlyph } from './textures'
import { cutOf } from './wood'

const SET_LAYERS = 40

type Build = {
  scale: number
  settings: Settings
  front: FaceGlyph
  back: FaceGlyph | null
  spec: (typeof PIECE_FINISHES)[PieceFinish] & { kind: PieceFinish }
  envMap: THREE.Texture | null
}

export function solidPiece({ scale, settings, front, back, spec, envMap, seed, shelf }: Build & { seed: number; shelf: Shelf }) {
  const surface = pieceSurfaceOf(settings, spec.kind)
  const cut = cutOf(seed)
  const layerOf = (face: FaceGlyph | null) =>
    face && glyphLayer({ glyph: face, finish: spec.kind, relief: spec.relief, shelf, limit: shelf === 'set' ? SET_LAYERS : faceCacheLimit() })
  const layers = [layerOf(front), layerOf(back)]
  const mesh = new THREE.Mesh(pieceBody(scale), new PieceMaterial().dress('side', surface, cut, envMap))
  const faces = new THREE.Mesh(pieceFaces(scale), new PieceMaterial().dress('face', surface, cut, envMap, layers))
  for (const part of [mesh, faces]) part.castShadow = part.receiveShadow = true
  mesh.userData.layers = layers.filter((layer) => layer)
  return mesh.add(faces)
}

export function glassPiece({ scale, settings, front, back, spec, envMap, segments, flat }: Build & { segments: number; flat: boolean }) {
  const { relief, kind } = spec
  const frosted = settings.pieceMaterial === 'frostedGlass'
  const lacquer = spec.coating === 'lacquer'
  const tone = `rgb(${pieceTone(settings.pieceMaterial, settings.pieceColor).join(',')})`
  const faceMaterial = (glyph: FaceGlyph) => {
    const map = glyphTexture(glyph.canvas())
    const shine = lacquerMap(map, lacquer ? 0.5 : 0)
    const normal = relief ? reliefNormal(map, relief * scale, komaWidth(scale), scale, kind) : null
    const material = new THREE.MeshPhysicalMaterial({
      map,
      forceSinglePass: true,
      alphaTest: 0.5,
      roughness: 1,
      roughnessMap: shine,
      normalMap: normal,
      normalScale: new THREE.Vector2(0.5, 0.5),
      clearcoat: lacquer ? Math.max(0.375, spec.gloss * 0.5) : 0,
      clearcoatMap: shine,
      clearcoatNormalMap: lacquer ? normal : null,
      clearcoatNormalScale: new THREE.Vector2(0.5, 0.5),
      clearcoatRoughness: lacquer ? 0.3 : 1,
      specularIntensity: lacquer ? 0.5 : 0.15,
      envMap,
      envMapIntensity: lacquer ? 0.35 : 0.08,
    })
    return { map, material }
  }
  const body = flat
    ? new THREE.MeshBasicMaterial({ color: tone, transparent: true, opacity: frosted ? 0.35 : 0.28, depthWrite: false })
    : new THREE.MeshPhysicalMaterial({
        color: tone,
        roughness: frosted ? 0.3 : 0.06,
        metalness: 0,
        transmission: 1,
        ior: 1.5,
        thickness: komaDepth(scale),
        attenuationColor: new THREE.Color(tone),
        attenuationDistance: frosted ? 8 : 2,
        clearcoat: frosted ? 0.08 : 0.5,
        clearcoatRoughness: frosted ? 0.4 : 0.15,
        envMap,
        envMapIntensity: frosted ? 0.2 : 0.6,
        side: THREE.DoubleSide,
        forceSinglePass: true,
      })
  const face = faceMaterial(front)
  const under = faceMaterial(back ?? letterGlyph('', false, { ...settings, pieceGuide: 'none' }))
  under.material.side = THREE.DoubleSide
  const top = new THREE.Mesh(relief > 0 ? carvedTop(scale, face.map, segments, spec) : flatTop(scale), face.material)
  const bottom = new THREE.Mesh(pieceBottom(scale), under.material)
  top.position.y = 0.028
  bottom.position.y = 0.0202
  return new THREE.Mesh(glassBody(scale), body).add(top, bottom)
}
