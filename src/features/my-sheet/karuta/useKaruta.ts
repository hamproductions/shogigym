import { useEffect, useState } from 'react'
import { playSound } from '@/appearance/settings'
import { newRound, type Ask, type Pair } from './pairs'
import { sheetMarks } from '@/features/sheets/sheetMarks'
import type { SheetEntry } from '@/features/sheets/types'

type Round = { asks: Ask[]; at: number; tried: string[]; peek?: Pair; matched: boolean; missed: string[] }

const PEEK = 2600

const begin = (entries: SheetEntry[]): Round => ({ asks: newRound(entries, sheetMarks().seen), at: 0, tried: [], matched: false, missed: [] })

export function useKaruta(entries: SheetEntry[]) {
  const [round, setRound] = useState(() => begin(entries))
  const { asks, at, tried, peek, matched, missed } = round
  const ask = asks.at(at)

  useEffect(() => {
    if (!peek) return
    const timer = setTimeout(() => setRound((now) => ({ ...now, peek: undefined })), PEEK)
    return () => clearTimeout(timer)
  }, [peek])

  return {
    ask: at < asks.length ? ask : undefined,
    asks,
    at,
    tried,
    peek,
    matched,
    missed,
    choose: (line: Pair) => {
      if (!ask || matched || tried.includes(line.id)) return
      if (line.id === ask.pair.id) {
        playSound('right')
        return setRound({ ...round, peek: undefined, matched: true })
      }
      setRound({ ...round, tried: [...tried, line.id], peek: line, missed: [...new Set([...missed, ask.pair.id])] })
    },
    look: () => setRound({ ...round, peek: undefined }),
    next: () => {
      if (at + 1 === asks.length) playSound('complete')
      setRound({ ...round, at: at + 1, tried: [], peek: undefined, matched: false })
    },
    again: () => setRound(begin(entries)),
  }
}

export type KarutaRun = ReturnType<typeof useKaruta>
