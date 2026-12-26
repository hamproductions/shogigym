import { useCallback, useState } from 'react'
import type { Snapshot } from '@/app/hooks/useModeSwitch'
import { courseNodeAt, strip } from '@/utils/book'
import { isLessonAnswer } from '@/utils/lessonMoves'
import { sideToMove } from '@/utils/model'
import { applyUsi } from '@/utils/shogi'

type Attempts = Required<NonNullable<Snapshot['lessonAttempts']>>

const empty = (): Attempts => ({ answered: [], missed: [], shown: [], revealed: [] })

function oldQuizMoves({ game, course, lessonMode }: Snapshot) {
  const answered: string[] = []
  if (!course || lessonMode !== 'quiz') return answered
  let sfen = game.start
  for (const [ply, usi] of game.moves.entries()) {
    const node = courseNodeAt(course, game.moves.slice(0, ply), sfen)
    if (node && sideToMove(node) === course.userSide && node.branches.some((branch) => isLessonAnswer(branch) && branch.usi === usi))
      answered.push(`${ply}:${strip(sfen)}`)
    const next = applyUsi(sfen, usi)
    if (!next) break
    sfen = next
  }
  return answered
}

export function attemptsOf(snapshot: Snapshot): Attempts {
  const saved = snapshot.lessonAttempts
  return {
    answered: saved?.answered ?? oldQuizMoves(snapshot),
    missed: saved?.missed ?? [],
    shown: saved?.shown ?? [],
    revealed: saved?.revealed ?? [],
  }
}

export function useAttempts() {
  const [tried, setTried] = useState(empty)
  const attempts = useCallback(() => tried, [tried])
  const mark = (kind: keyof Attempts, key: string) => setTried((now) => (now[kind].includes(key) ? now : { ...now, [kind]: [...now[kind], key] }))
  const forgive = (key: string) => setTried((now) => ({ ...now, missed: now.missed.filter((entry) => entry !== key) }))
  return { ...tried, attempts, mark, forgive, reset: () => setTried(empty()), restore: (snapshot: Snapshot) => setTried(attemptsOf(snapshot)) }
}

export type Tried = ReturnType<typeof useAttempts>
