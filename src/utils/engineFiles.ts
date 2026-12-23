import { InitialPositionSFEN, Position } from 'tsshogi'
import type { EngineKind } from '@/appearance/settings'
import type { EngineFactory } from './engineKinds'

export function validatePosition(command: string) {
  const [start, moves = ''] = command.replace(/^position /, '').split(' moves ')
  const position = Position.newBySFEN(start === 'startpos' ? InitialPositionSFEN.STANDARD : start.replace(/^sfen /, ''))
  if (!position) throw new Error('Invalid engine position')
  for (const usi of moves.split(' ').filter(Boolean)) {
    const move = position.createMoveByUSI(usi)
    if (!move || !position.doMove(move)) throw new Error('Invalid engine move history')
  }
}

export function loadScript(src: string, factory: () => EngineFactory | undefined): Promise<void> {
  if (factory()) return Promise.resolve()
  return new Promise((resolve, reject) => {
    const script = document.createElement('script')
    const timer = setTimeout(() => {
      script.remove()
      reject(new Error(`engine timed out loading ${src}`))
    }, 30000)
    script.src = src
    script.onload = () => {
      clearTimeout(timer)
      resolve()
    }
    script.onerror = () => {
      clearTimeout(timer)
      script.remove()
      reject(new Error(`failed to load ${src}`))
    }
    document.head.appendChild(script)
  })
}

export async function download(url: string) {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`${url.slice(url.lastIndexOf('/') + 1)}: HTTP ${response.status}`)
  return new Uint8Array(await response.arrayBuffer())
}

export const modelUrl = (kind: EngineKind, file: string) => `${import.meta.env.BASE_URL}engines/${kind}/${file}`
