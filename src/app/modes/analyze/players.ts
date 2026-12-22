import type { Side } from '@/utils/shogi'

const KEY = 'joseki-practice:my-names:v1'
const LIMIT = 20

type Players = { sente?: string; gote?: string }

const plain = (name = '') =>
  name
    .replace(/\s*(?:\d+|[初二三四五六七八九十]+)\s*[級段].*$/, '')
    .replace(/\s*[(（[]?R?\d{3,4}[)）\]]?$/, '')
    .trim()
    .toLowerCase()

function myNames(): string[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]')
  } catch {
    return []
  }
}

export function rememberMe(name?: string) {
  const mine = plain(name)
  if (!mine) return
  try {
    localStorage.setItem(KEY, JSON.stringify([mine, ...myNames().filter((known) => known !== mine)].slice(0, LIMIT)))
  } catch (error) {
    console.warn('player name not saved', error)
  }
}

export function mySide(players: Players = {}): Side | null {
  const names = myNames()
  const [sente, gote] = [names.includes(plain(players.sente)), names.includes(plain(players.gote))]
  return sente === gote ? null : sente ? 'sente' : 'gote'
}
