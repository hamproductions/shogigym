import * as THREE from 'three'
import { Color, Square, type ImmutablePosition } from 'tsshogi'
import { getSettings } from '@/appearance/settings'
import { isNamed } from '@/rendering/namedCheck'
import { checkScene, wordSpot, WORD, type CheckLine, type CheckScene } from '@/rendering/checkWay'
import { calm } from '@/utils/calm'
import { whenSettled } from '@/utils/settled'
import { hasLegalMove, PIECE_CHAR } from '@/utils/shogi'
import { loadCheckBrush, paintSeal, paintWord, SEAL_SIZE, WORD_SIZE } from './checkBrush'
import { HALO, haloMaterial, lineMaterial, RIBBON, wordMaterial } from './checkShaders'
import { squareX, squareZ } from './dimensions'

const POINTS = 24
const ABOVE = 0.36
const REST = 0.5
const FADE = 0.14
const SHIVER = 0.34
const WORD_AT = 0.05
const WORD_IN = 0.15
const SEAL_AT = 0.17
const SEAL_IN = 0.09
const WORD_UNTIL = 0.85
const WORD_OUT = 0.18
const DONE = 1.4

export type CheckLight = ReturnType<typeof checkLight>

const clamp01 = (x: number) => Math.min(1, Math.max(0, x))

function ribbon() {
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array((POINTS + 1) * 6), 3))
  geometry.setAttribute('aWay', new THREE.BufferAttribute(new Float32Array((POINTS + 1) * 4), 2))
  geometry.setIndex(Array.from({ length: POINTS }, (_, i) => [i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2]).flat())
  const material = lineMaterial()
  const mesh = new THREE.Mesh(geometry, material)
  mesh.frustumCulled = false
  mesh.renderOrder = 14
  mesh.visible = false
  const position = geometry.attributes.position as THREE.BufferAttribute
  const way = geometry.attributes.aWay as THREE.BufferAttribute
  const lay = ({ from, leap }: CheckLine, king: Square) => {
    const x = squareX(from.file)
    const z = squareZ(from.rank)
    const dx = squareX(king.file) - x
    const dz = squareZ(king.rank) - z
    const length = Math.hypot(dx, dz)
    const side = { x: -dz / length, z: dx / length }
    const bend = leap ? 0.42 * Math.sign(dx || 1) * Math.sign(-dz || 1) : 0
    for (let i = 0; i <= POINTS; i++) {
      const u = i / POINTS
      const arch = Math.sin(Math.PI * u)
      const cx = x + dx * u + side.x * bend * arch
      const cz = z + dz * u + side.z * bend * arch
      const y = ABOVE + (leap ? 0.5 * arch : 0)
      for (const edge of [-1, 1]) {
        const at = i * 2 + (edge + 1) / 2
        position.setXYZ(at, cx + (side.x * edge * RIBBON) / 2, y, cz + (side.z * edge * RIBBON) / 2)
        way.setXY(at, u * length, edge)
      }
    }
    position.needsUpdate = way.needsUpdate = true
    material.uniforms.uLength.value = length
    mesh.visible = true
  }
  return { mesh, material, lay }
}

function board(size: number, depth: number, material: THREE.ShaderMaterial, y: number, order: number) {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(size, depth), material)
  mesh.rotation.x = -Math.PI / 2
  mesh.position.y = y
  mesh.renderOrder = order
  mesh.frustumCulled = false
  mesh.visible = false
  return mesh
}

function brushed(paint: (canvas: HTMLCanvasElement) => void) {
  const canvas = document.createElement('canvas')
  paint(canvas)
  const map = new THREE.CanvasTexture(canvas)
  map.anisotropy = 4
  return { canvas, map, material: wordMaterial(map) }
}

export function checkLight(root: THREE.Group, pieces: THREE.Group) {
  const group = new THREE.Group()
  const lines = [ribbon(), ribbon()]
  const word = brushed((canvas) => paintWord(canvas, '王手', ''))
  const seal = brushed((canvas) => paintSeal(canvas, '王'))
  const halo = board(HALO, HALO, haloMaterial(), 0.0075, 3)
  const wordMesh = board(WORD.halfW * 2, (WORD.halfW * 2 * WORD_SIZE.h) / WORD_SIZE.w, word.material, 0.9, 30)
  const sealMesh = board(0.5, (0.5 * SEAL_SIZE.h) / SEAL_SIZE.w, seal.material, 0.92, 31)
  group.add(...lines.map(({ mesh }) => mesh), halo, wordMesh, sealMesh)
  root.add(group)
  const halos = halo.material.uniforms
  let shown = ''
  let scene: CheckScene | null = null
  let king: THREE.Object3D | undefined
  let kingYaw = 0
  let start = 0
  let left = 0
  let running = false
  let spoken = false
  let hushed = 0
  let painted = ''
  const repaint = (text: string, below: string, mark: string) => {
    const key = `${text}|${below}|${mark}`
    if (painted === key) return
    painted = key
    paintWord(word.canvas, text, below)
    paintSeal(seal.canvas, mark)
    word.map.needsUpdate = seal.map.needsUpdate = true
  }
  const cancelBrush = whenSettled(() => void loadCheckBrush().then(() => (painted = '')))

  const findKing = () => {
    if (!scene || king?.parent === pieces) return
    king = pieces.children.find((mesh) => !mesh.userData.transient && (mesh.userData.square as Square | undefined)?.equals(scene!.king))
    kingYaw = king?.userData.color === Color.WHITE ? Math.PI : 0
  }
  const calmKing = () => {
    if (king?.parent === pieces) king.rotation.set(0, kingYaw, 0)
    king = undefined
  }
  const hideWord = () => {
    spoken = false
    wordMesh.visible = sealMesh.visible = false
  }
  const hide = () => {
    running = false
    scene = null
    calmKing()
    hideWord()
    halo.visible = false
    for (const { mesh } of lines) mesh.visible = false
  }
  const arrival = (line: { material: THREE.ShaderMaterial }) => 0.09 + 0.026 * (line.material.uniforms.uLength.value as number)

  const lay = (next: CheckScene) => {
    scene = next
    lines.forEach((line, i) => {
      line.mesh.visible = false
      const { uniforms } = line.material
      if (next.lines[i]) line.lay(next.lines[i], next.king)
      uniforms.uOut.value = 1
      uniforms.uHead.value = 99
      uniforms.uGlow.value = 0
      uniforms.uRest.value = REST
    })
    halo.position.x = squareX(next.king.file)
    halo.position.z = squareZ(next.king.rank)
    halo.visible = true
    halos.uAge.value = 9
    halos.uOut.value = 1
    left = 0
  }

  const speak = (position: ImmutablePosition, next: CheckScene, flipped: boolean) => {
    const mate = !hasLegalMove(position)
    const english = getSettings().lang === 'en'
    const giver = position.board.at(next.lines[0].from)!
    repaint(mate ? '詰み' : '王手', english ? (mate ? 'Checkmate' : 'Check') : '', next.lines.length > 1 ? '両' : PIECE_CHAR[giver.type])
    const spot = wordSpot(position, next)
    const turn = flipped ? -1 : 1
    wordMesh.position.set(spot.x, 0.9, spot.z)
    sealMesh.position.set(spot.x + 1.3 * turn, 0.92, spot.z - 0.04 * turn)
    wordMesh.rotation.z = flipped ? Math.PI : 0
    sealMesh.rotation.z = wordMesh.rotation.z - 0.1
    spoken = true
    hushed = 0
  }

  const step = (time: number) => {
    if (left) {
      const out = 1 - (time - left) / 1000 / FADE
      halos.uOut.value = Math.max(0, out)
      for (const { material } of lines) material.uniforms.uOut.value = Math.max(0, out)
      if (out > 0) return
      left = 0
      hide()
      return
    }
    if (!running || !scene) return
    const t = Math.max(0, time - start) / 1000
    const still = calm()
    let met = Infinity
    for (const line of lines) {
      if (!line.mesh.visible) continue
      const { uniforms } = line.material
      const arrives = arrival(line)
      met = Math.min(met, arrives)
      uniforms.uHead.value = still ? 99 : (uniforms.uLength.value as number) * clamp01(t / arrives) + Math.max(0, t - arrives) * 6
      uniforms.uGlow.value = still ? 0 : t < arrives ? 1 : Math.exp(-(t - arrives) * 3.6)
      uniforms.uRest.value = REST * (still ? clamp01(t / 0.2) : clamp01((t - arrives) / 0.3))
      uniforms.uOut.value = 1
    }
    const age = still ? 9 : t - met
    halos.uAge.value = Math.max(0, age)
    halos.uOut.value = still ? clamp01(t / 0.2) : 1
    halo.visible = age > 0
    findKing()
    if (king && !still) king.rotation.set(0, kingYaw + (age > 0 && age < SHIVER ? 0.13 * Math.sin(age * 56) * (1 - age / SHIVER) ** 1.4 : 0), 0)
    if (spoken && isNamed(shown)) hideWord()
    if (spoken) speakOn(time, still ? t : t - met, still)
    if (t < met + DONE || spoken) return
    lay(scene)
    calmKing()
    running = false
  }

  const speakOn = (time: number, t: number, still: boolean) => {
    const at = t - WORD_AT
    const end = hushed ? (time - hushed) / 1000 / 0.09 : (at - WORD_UNTIL) / WORD_OUT
    const out = 1 - clamp01(end)
    wordMesh.visible = at > 0
    sealMesh.visible = t > SEAL_AT || (still && at > 0)
    word.material.uniforms.uShown.value = still ? 1 : 1 - (1 - clamp01(at / WORD_IN)) ** 2
    word.material.uniforms.uOut.value = still ? Math.min(out, clamp01(at / 0.15)) : out
    const stamp = still ? 1 : clamp01((t - SEAL_AT) / SEAL_IN)
    seal.material.uniforms.uShown.value = 1
    seal.material.uniforms.uOut.value = out * stamp
    sealMesh.scale.setScalar(1 + 0.9 * (1 - stamp) ** 2)
    if (end >= 1) hideWord()
  }

  return {
    play: (position: ImmutablePosition, flipped: boolean, speaks: boolean) => {
      const next = checkScene(position)
      hide()
      shown = position.sfen
      if (!next?.lines.length) return
      lay(next)
      for (const { material } of lines) material.uniforms.uHead.value = 0
      halo.visible = false
      start = performance.now()
      running = true
      if (speaks) speak(position, next, flipped)
      step(start)
    },
    rest: (position: ImmutablePosition) => {
      if (shown === position.sfen) return
      shown = position.sfen
      const next = checkScene(position)
      hide()
      left = 0
      if (next?.lines.length) lay(next)
    },
    leave: () => {
      shown = ''
      if (!scene || left) return
      running = false
      calmKing()
      hideWord()
      left = performance.now()
    },
    hush: () => {
      if (spoken && !hushed) hushed = performance.now()
    },
    step,
    dispose: () => {
      cancelBrush()
      for (const { map } of [word, seal]) map.dispose()
    },
  }
}
