import { positionHash } from './positionHash.ts'

export const BOOK_SHARDS = 256

const DIGITS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'

export function bookSlot(sfen: string) {
  const hash = parseInt(positionHash(sfen), 36)
  const mark = Math.floor(hash / BOOK_SHARDS) % DIGITS.length ** 2
  return { shard: hash % BOOK_SHARDS, mark: DIGITS[Math.floor(mark / DIGITS.length)] + DIGITS[mark % DIGITS.length] }
}

export function holdsMark(marks: string, mark: string) {
  for (let at = marks.indexOf(mark); at >= 0; at = marks.indexOf(mark, at + 1)) if (at % 2 === 0) return true
  return false
}
