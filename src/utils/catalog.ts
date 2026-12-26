import { COURSE_SIDES } from '@/data/courseSides'
import { MATCHUPS } from '@/data/matchups'
import { TECHNIQUES, strategyById, type Level, type Matchup, type Text } from '@/data/strategies'
import { TITLES_EN } from '@/data/titlesEn'
import { isLessonAnswer } from './lessonMoves'
import type { Course, JosekiMove, JosekiNode, RawCourse } from './model'

type Side = 'sente' | 'gote'

export type Setup = {
  id: string
  main: string | null
  vs: string | null
  name: string
  ja: string
  intro: Text
  plan?: Text
  level: Level
  sources: string[]
  courseIds: string[]
  technique?: boolean
  basics?: boolean
  path?: string[]
  check?: { question: Text; answer: Text }
  references?: LessonReference[]
}

export type LessonReference = { title: string; url: string; license: string; adapted?: boolean }

export type LessonEntry = {
  id: string
  order: number
  title: Text
  path: string[]
  intro: Text
  source?: string
  references?: LessonReference[]
  check?: { question: Text; answer: Text }
  courses: RawCourse[]
}

const other = (side: Side): Side => (side === 'sente' ? 'gote' : 'sente')

export const primarySide = (raw: RawCourse): Side => raw.userSide ?? (raw.opponentStrategy === 'shikenbisha' ? other(raw.mySide) : raw.mySide)

export const courseIdFor = (raw: RawCourse, userSide: Side) => (userSide === primarySide(raw) ? raw.id : `${raw.id}@${userSide}`)

function mainLine(root: JosekiNode) {
  const moves: string[] = []
  let node: JosekiNode | null = root
  while (node) {
    const next: JosekiNode['branches'][number] | undefined = node.branches.find((b) => b.kind === 'main') ?? node.branches.find((b) => b.kind !== 'deviation')
    if (!next) break
    moves.push(next.usi)
    node = next.child
  }
  return moves
}

const sameGame = (a: RawCourse, b: RawCourse) => {
  if (a.root.sfen.split(' ').slice(0, 3).join(' ') !== b.root.sfen.split(' ').slice(0, 3).join(' ')) return false
  const [x, y] = [a.mainLine ?? mainLine(a.root), b.mainLine ?? mainLine(b.root)]
  const n = Math.min(x.length, y.length)
  return n > 0 && x.slice(0, n).every((usi, i) => usi === y[i])
}

export function sideOf(raw: RawCourse, strategy: string): Side | null {
  const sides = COURSE_SIDES[raw.id]
  if (!sides) return null
  const [sente, gote] = [sides[0].includes(strategy), sides[1].includes(strategy)]
  if (sente && gote) return primarySide(raw)
  return sente ? 'sente' : gote ? 'gote' : null
}

export const strategiesAt = (baseId: string, side: Side) => COURSE_SIDES[baseId]?.[side === 'sente' ? 0 : 1] ?? []

const isAboutThem = ({ title }: Matchup) => !title || /^(vs|Meeting) /.test(title.en)

function asMistake(move: JosekiMove): JosekiMove {
  const replies = move.child?.branches
  const reply = replies?.find((branch) => branch.kind === 'main') ?? replies?.[0]
  return {
    ...move,
    kind: 'deviation',
    punishNote: move.punishNote ?? reply?.note,
    punishNoteEn: move.punishNoteEn ?? reply?.noteEn,
  }
}

function japaneseView(text: string | undefined, author: Side) {
  const from = author === 'sente' ? '先手' : '後手'
  const against = author === 'sente' ? '後手' : '先手'
  return text?.replace(/(?<!交換|狙う)相手/g, against).replace(/こちら(?!の端|が得)/g, from)
}

function englishView(text: string | undefined, author: Side) {
  return text && /\b(you|your|yours|we|our|ours)\b/i.test(text) ? `${author === 'sente' ? 'Sente' : 'Gote'}’s view · ${text}` : text
}

function mirroredRoot(node: JosekiNode, side: Side, author: Side): JosekiNode {
  const mine = node.sfen.split(' ')[1] === (side === 'sente' ? 'b' : 'w')
  const choice = mine && node.branches.some(isLessonAnswer)
  const comment = japaneseView(node.comment, author)
  const commentEn = englishView(node.commentEn, author)
  let changed = comment !== node.comment || commentEn !== node.commentEn
  const branches = node.branches.map((branch) => {
    const child = branch.child && mirroredRoot(branch.child, side, author)
    const note = japaneseView(branch.note, author)
    const noteEn = englishView(branch.noteEn, author)
    const punishNote = japaneseView(branch.punishNote, author)
    const punishNoteEn = englishView(branch.punishNoteEn, author)
    const same =
      child === branch.child && note === branch.note && noteEn === branch.noteEn && punishNote === branch.punishNote && punishNoteEn === branch.punishNoteEn
    const next = same ? branch : { ...branch, child, note, noteEn, punishNote, punishNoteEn }
    const move = choice && branch.slip ? asMistake(next) : next
    changed ||= move !== branch
    return move
  })
  return changed ? { ...node, branches, comment, commentEn } : node
}

export function courseLine(raw: RawCourse, side: Side, mirrored: boolean) {
  const { root, goalSfen } = raw
  if (!mirrored || !root.branches.length) return { root, goalSfen }
  const tree = mirroredRoot(root, side, raw.mySide)
  const moves = mainLine(tree)
  let goal = goalSfen
  if (goalSfen && tree !== root) {
    const original = raw.mainLine ?? mainLine(root)
    let node: JosekiNode | null = root
    for (const [i, usi] of original.entries()) {
      if (!node || node.sfen === goalSfen) break
      if (moves[i] !== usi) {
        goal = node.sfen
        break
      }
      node = node.branches.find((branch) => branch.usi === usi)?.child ?? null
    }
  }
  return { root: tree, goalSfen: goal, mainLine: moves }
}

export function buildCatalog(raws: RawCourse[], lessons: LessonEntry[] = []) {
  const byId = new Map(raws.map((r) => [r.id, r]))
  const courses = new Map<string, Course>()
  const setups: Setup[] = []
  const ownerOf = (raw: RawCourse, side: Side) => MATCHUPS.find((mu) => mu.courseIds.includes(raw.id) && sideOf(raw, mu.main) === side)
  const make = (raw: RawCourse, userSide: Side, setupId: string, main: string | null, vs: string | null) => {
    const id = courseIdFor(raw, userSide)
    const existing = courses.get(id)
    if (existing) return existing
    const mirrored = id !== raw.id
    const titleEn = raw.titleEn ?? TITLES_EN[raw.id]
    const course: Course = {
      ...raw,
      ...courseLine(raw, userSide, mirrored),
      id,
      baseId: raw.id,
      title: mirrored ? `相手の作戦「${raw.title}」` : raw.title,
      titleEn: mirrored ? `Their plan: “${titleEn ?? raw.title}”` : titleEn,
      userSide,
      notesFromOpponentView: userSide !== raw.mySide,
      setupId: ownerOf(raw, userSide)?.id ?? setupId,
      main,
      vs,
      mirrored,
    }
    courses.set(id, course)
    return course
  }
  const explicit = new Map<string, { raw: RawCourse; side: Side }[]>()
  for (const mu of MATCHUPS)
    explicit.set(
      mu.id,
      mu.courseIds.flatMap((id) => {
        const raw = byId.get(id)
        const side = raw && sideOf(raw, mu.main)
        return raw && side ? [{ raw, side }] : []
      }),
    )
  for (const mu of MATCHUPS) {
    const own = explicit.get(mu.id)!
    const list = [...own]
    const candidates = MATCHUPS.filter((r) => r.main === mu.vs && r.vs === mu.main)
      .flatMap((r) => explicit.get(r.id)!.map(({ raw, side }) => ({ raw, side: other(side) })))
      .filter(({ raw, side }) => strategiesAt(raw.id, side).includes(mu.main) && (!ownerOf(raw, side) || ownerOf(raw, side)?.id === mu.id))
      .sort((a, b) => Number(a.side !== a.raw.mySide) - Number(b.side !== b.raw.mySide))
    for (const c of candidates) if (!list.some((o) => o.side === c.side && (o.raw.id === c.raw.id || sameGame(o.raw, c.raw)))) list.push(c)
    const main = strategyById(mu.main)
    const vs = strategyById(mu.vs)
    setups.push({
      id: mu.id,
      main: mu.main,
      vs: mu.vs,
      // A matchup page is how to face the opponent's strategy, so say so instead of reusing its bare name.
      name: mu.title?.en ?? (vs ? (/\bvs\b/i.test(vs.en) ? vs.en : `vs ${vs.en}`) : mu.vs),
      ja: mu.title?.ja ?? (vs ? (vs.ja.includes('対') ? vs.ja : `対${vs.ja}`) : mu.vs),
      intro: (isAboutThem(mu) ? (vs?.about ?? main?.about) : (main?.about ?? vs?.about)) ?? { ja: '', en: '' },
      plan: mu.plan,
      level: mu.level,
      sources: mu.sources ?? [],
      courseIds: list.map(({ raw, side }) => make(raw, side, mu.id, mu.main, mu.vs).id),
      basics: mu.basics,
    })
  }
  for (const tech of TECHNIQUES)
    setups.push({
      id: tech.id,
      main: null,
      vs: null,
      name: tech.en,
      ja: tech.ja,
      intro: tech.intro,
      plan: tech.plan,
      level: 1,
      sources: tech.sources,
      technique: true,
      courseIds: tech.courseIds.flatMap((id) => {
        const raw = byId.get(id)
        return raw ? [make(raw, primarySide(raw), tech.id, null, null).id] : []
      }),
    })
  for (const lesson of lessons)
    setups.push({
      id: `lesson-${lesson.id}`,
      main: null,
      vs: null,
      name: lesson.title.en,
      ja: lesson.title.ja,
      intro: lesson.intro,
      level: 1,
      sources: (lesson.references ?? []).map((ref) => ref.url),
      references: lesson.references ?? [],
      path: lesson.path,
      check: lesson.check,
      courseIds: lesson.courses.map((raw) => make(raw, primarySide(raw), `lesson-${lesson.id}`, null, null).id),
    })
  return { courses: [...courses.values()], setups }
}
