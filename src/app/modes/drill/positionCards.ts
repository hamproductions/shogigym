import { InitialPositionSFEN } from 'tsshogi'
import { trainableHashes, type Course } from '@/utils/model'
import { positionHash } from '@/utils/positionHash'
import { cardKey, FIRST_POSITION, positionKey } from '@/utils/srs'
import { readsNotation } from '@/app/modes/lesson/guide/notation'

const FIRST_HASH = positionHash(InitialPositionSFEN.STANDARD)

const firstQuestion = (course: Course) => !readsNotation(course) && course.root.sfen === InitialPositionSFEN.STANDARD

export function questionKey(sfen: string, course: Course | null) {
  const key = positionKey(sfen)
  return key === FIRST_POSITION && course && firstQuestion(course) ? cardKey('first', course.id) : key
}

export function questionHashes(course: Course) {
  const hashes = trainableHashes(course)
  if (!firstQuestion(course)) return hashes
  return hashes?.map((hash) => (hash === FIRST_HASH ? cardKey('first', course.id) : hash))
}

export function savedHashes(key: string) {
  if (key.startsWith('first#')) return [key]
  return key.startsWith('pos#') ? [positionHash(key.slice(4))] : []
}
