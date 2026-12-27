import { getCard } from '@/utils/srs'
import type { MistakeItem, ReviewItem } from './cards'

const PER_CHAPTER = 2

type Kind = 'piece' | 'position' | 'branch' | 'task' | 'sheet' | 'mistake'

const DRAFT: Kind[] = ['position', 'piece', 'mistake', 'branch', 'position', 'sheet', 'position', 'task', 'position']
const REST: Kind[] = ['position', 'mistake', 'sheet', 'task', 'branch']
const PLAYED: Kind[] = ['piece', 'position', 'branch', 'task', 'sheet', 'mistake']

function kindOf(item: ReviewItem): Kind {
  if (item.kind === 'tap') return item.piece ? 'piece' : 'task'
  if (item.kind === 'check') return 'task'
  return item.kind === 'win' ? 'position' : item.kind
}

const levelOf = ({ key }: ReviewItem) => getCard(key)?.level ?? 0
const dueOf = ({ key }: ReviewItem) => getCard(key)?.due ?? 0

/** New and missed cards first, the ones that are known well later. */
export const byNeed = (a: ReviewItem, b: ReviewItem) => levelOf(a) - levelOf(b) || dueOf(a) - dueOf(b)

const chapterOf = (item: ReviewItem) => (item.kind === 'position' ? item.course.id : item.key)
const depthOf = (item: ReviewItem) => (item.kind === 'position' ? item.moves.length : 0)

/** Cards of one chapter follow the lesson, because a later board shows the answer to the question before it. */
const inLessonOrder = (items: ReviewItem[]) => {
  const chapters = [...new Set(items.map(chapterOf))]
  return chapters.flatMap((chapter) => items.filter((item) => chapterOf(item) === chapter).sort((a, b) => depthOf(a) - depthOf(b)))
}

/** A mixed handful of the due cards, the known ones first. The pieces are one round and take one place. */
export function mixCards(due: ReviewItem[], limit: number, first?: MistakeItem): ReviewItem[] {
  if (limit <= 0) return []
  const waiting = due.filter((item) => item.key !== first?.key).sort(byNeed)
  const slots = limit - (first ? 1 : 0)
  const pieces = waiting.filter((item) => kindOf(item) === 'piece')
  const picked: ReviewItem[] = []
  const full = (item: ReviewItem) => picked.filter((other) => chapterOf(other) === chapterOf(item)).length >= PER_CHAPTER
  const take = (kind: Kind) => {
    const wanted = waiting.filter((item) => kindOf(item) === kind)
    const card = wanted.find((item) => !full(item)) ?? wanted[0]
    return card ? waiting.splice(waiting.indexOf(card), 1) : []
  }
  for (const kind of DRAFT) if (picked.length < slots && !(first && kind === 'mistake')) picked.push(...take(kind))
  for (const kind of REST) for (let card = take(kind); card.length && picked.length < slots; card = take(kind)) picked.push(...card)
  const ordered = PLAYED.flatMap((kind) => {
    const chosen = picked.filter((item) => kindOf(item) === kind)
    return inLessonOrder((kind === 'piece' && chosen.length ? pieces : chosen).sort((a, b) => byNeed(b, a)))
  })
  return first ? [first, ...ordered] : ordered
}
