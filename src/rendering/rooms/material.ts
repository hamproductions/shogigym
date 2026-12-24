import * as THREE from 'three'
import type { P3 } from './kit'
import { BLOCKS, LAMPS, PORTALS, fragmentShader, vertexShader } from './shader'
import { COARSE, FINE, type TileName } from './tiles'

export type Portal = { at: P3; facing: P3; color: number; power: number; spread?: number }
export type Lamp = { at: P3; color: number; power: number; size?: number }
export type Block = { at: P3; half: P3; round?: number; strength?: number }

export type Lighting<T extends string = TileName> = {
  indoor: [number, number]
  outdoor: [number, number]
  ambient: [number, number]
  room: [P3, P3]
  corner: number
  portals: Portal[]
  lamps: Lamp[]
  lampShade?: { at: [number, number]; half: [number, number]; y: number }
  sun?: {
    toward: P3
    color: number
    power: number
    gate: [number, number, number, number]
    eave: [number, number]
    canopy: [number, number, number, number, number]
  }
  paper: { color: number; glow: number }
  key: P3
  keyAt?: P3
  haze?: { color: number; density: number }
  blocks: Block[]
  bump: Partial<Record<T, number>>
  sheen: Partial<Record<T, number>>
}

export type RoomTextures = { fine: THREE.Texture; coarse: THREE.Texture; soft: THREE.Texture }

const rgb = (hex: number, power = 1) => new THREE.Color(hex).multiplyScalar(power)
const vec3 = (p: P3) => new THREE.Vector3(...p)
const pad = <T>(list: T[], size: number, empty: T) => [...list, ...Array.from({ length: size - list.length }, () => empty)]
const perLayer = (values: Partial<Record<string, number>>, names: readonly string[]) => names.map((name) => values[name] ?? 0)

export function roomMaterial(textures: RoomTextures, lighting: Lighting<string>, life: { value: number }, names: readonly string[] = [...FINE, ...COARSE]) {
  const { sun, haze, lampShade, portals, lamps, blocks, keyAt } = lighting
  const hazeColor = rgb(haze?.color ?? 0)
  return new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    side: THREE.DoubleSide,
    uniforms: {
      uFine: { value: textures.fine },
      uCoarse: { value: textures.coarse },
      uSoft: { value: textures.soft },
      uBump: { value: perLayer(lighting.bump, names) },
      uSheen: { value: perLayer(lighting.sheen, names) },
      uIndoorUp: { value: rgb(lighting.indoor[0], lighting.ambient[0]) },
      uIndoorDown: { value: rgb(lighting.indoor[1], lighting.ambient[0]) },
      uOutdoorUp: { value: rgb(lighting.outdoor[0], lighting.ambient[1]) },
      uOutdoorDown: { value: rgb(lighting.outdoor[1], lighting.ambient[1]) },
      uRoomMin: { value: vec3(lighting.room[0]) },
      uRoomMax: { value: vec3(lighting.room[1]) },
      uCorner: { value: lighting.corner },
      uPortal: {
        value: pad(
          portals.map((portal) => new THREE.Vector4(...portal.at, portal.spread ?? 0.4)),
          PORTALS,
          new THREE.Vector4(0, 0, 0, 1),
        ),
      },
      uPortalFacing: {
        value: pad(
          portals.map((portal) => vec3(portal.facing).normalize()),
          PORTALS,
          new THREE.Vector3(0, 1, 0),
        ),
      },
      uPortalColor: {
        value: pad(
          portals.map((portal) => rgb(portal.color, portal.power)),
          PORTALS,
          new THREE.Color(0),
        ),
      },
      uLamp: {
        value: pad(
          lamps.map((lamp) => new THREE.Vector4(...lamp.at, lamp.size ?? 0.05)),
          LAMPS,
          new THREE.Vector4(0, 0, 0, 1),
        ),
      },
      uLampColor: {
        value: pad(
          lamps.map((lamp) => rgb(lamp.color, lamp.power)),
          LAMPS,
          new THREE.Color(0),
        ),
      },
      uLampShade: { value: lampShade ? new THREE.Vector4(...lampShade.at, ...lampShade.half) : new THREE.Vector4() },
      uLampShadeY: { value: lampShade?.y ?? 0 },
      uSun: { value: sun ? vec3(sun.toward).normalize() : new THREE.Vector3(1, 0, 0) },
      uSunColor: { value: sun ? rgb(sun.color, sun.power) : new THREE.Color(0) },
      uGate: { value: sun ? new THREE.Vector4(...sun.gate) : new THREE.Vector4(1e4, 0, 0, 0) },
      uEave: { value: sun ? new THREE.Vector2(...sun.eave) : new THREE.Vector2(1e4, 1e4) },
      uCanopy: { value: sun ? new THREE.Vector4(sun.canopy[1], sun.canopy[2], sun.canopy[3], sun.canopy[4]) : new THREE.Vector4() },
      uCanopyX: { value: sun?.canopy[0] ?? 0 },
      uPaper: { value: rgb(lighting.paper.color, lighting.paper.glow) },
      uKey: { value: vec3(lighting.key).normalize() },
      uKeyAt: { value: keyAt ? new THREE.Vector4(...keyAt, 1) : new THREE.Vector4() },
      uHaze: { value: new THREE.Vector4(hazeColor.r, hazeColor.g, hazeColor.b, haze?.density ?? 0) },
      uBlock: {
        value: pad(
          blocks.map((block) => new THREE.Vector4(...block.at, block.round ?? 0)),
          BLOCKS,
          new THREE.Vector4(),
        ),
      },
      uBlockHalf: {
        value: pad(
          blocks.map((block) => new THREE.Vector4(...block.half, block.strength ?? 0.8)),
          BLOCKS,
          new THREE.Vector4(),
        ),
      },
      uBlocks: { value: Math.min(BLOCKS, blocks.length) },
      uLife: life,
    },
  })
}
