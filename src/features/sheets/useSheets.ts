import { useCallback, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Text } from '@/data/strategies'
import { localizeEnglish } from '@/utils/notation'
import { MINE, mySheet } from '@/features/my-sheet/mySheet'
import type { Sheet, SheetBoard, SheetCard, SheetEntry } from './types'

const INDEX = 'index'
const files = import.meta.glob<unknown>('../../data/sheets/*.json', { import: 'default' })
const loaded = new Map<string, unknown>()
const loading = new Map<string, Promise<unknown>>()

function load<T>(name: string): Promise<T> {
  const known = loading.get(name)
  if (known) return known as Promise<T>
  const file = files[`../../data/sheets/${name}.json`]
  const job = file ? file() : Promise.reject(new Error(`no cheat sheet "${name}"`))
  const ready = job.then((value) => {
    const localized = localizeEnglish(value)
    loaded.set(name, localized)
    return localized
  })
  loading.set(name, ready)
  ready.catch(() => loading.delete(name))
  return ready as Promise<T>
}

function useLoaded<T>(name: string) {
  const [, refresh] = useState(0)
  const [failed, setFailed] = useState<string | null>(null)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    if (loaded.has(name)) return
    let live = true
    load(name).then(
      () => live && refresh((version) => version + 1),
      (error) => {
        console.warn('cheat sheet not loaded', error)
        if (live) setFailed(name)
      },
    )
    return () => {
      live = false
    }
  }, [name, attempt])
  const retry = useCallback(() => {
    setFailed(null)
    setAttempt((count) => count + 1)
  }, [])
  return { value: loaded.get(name) as T | undefined, failed: failed === name, retry }
}

export function useText() {
  const { i18n } = useTranslation()
  return (value: Text) => (i18n.language === 'ja' ? value.ja : value.en)
}

export const hasSheet = (id: string) => id === MINE || `../../data/sheets/${id}.json` in files

export const loadSheet = (id: string) => (id === MINE ? Promise.resolve(mySheet()) : load<Sheet>(id))

export const useSheet = (id: string) => useLoaded<Sheet>(id)

export const loadSheetIndex = () => load<SheetEntry[]>(INDEX)

export const useSheetIndex = () => useLoaded<SheetEntry[]>(INDEX)

export type NumberedCard = { n: number; card: SheetCard }
export type RecallCard = { n: number; card: SheetCard & { board: SheetBoard & { answer: string } } }

const cardsOf = ({ blocks }: Sheet): NumberedCard[] =>
  blocks
    .flatMap((block) => (block.kind === 'cards' ? block.cards : block.kind === 'pairs' ? block.pairs.flatMap(({ good, bad }) => [good, bad]) : []))
    .map((card, n) => ({ n, card }))

export const recallCards = (sheet: Sheet) => cardsOf(sheet).filter((entry): entry is RecallCard => !!entry.card.board?.answer)

export const boardsOf = ({ blocks }: Sheet): SheetBoard[] =>
  blocks.flatMap((block) =>
    block.kind === 'cards'
      ? block.cards.flatMap(({ board }) => board ?? [])
      : block.kind === 'pairs'
        ? block.pairs.flatMap(({ good, bad }) => [good.board, bad.board].flatMap((board) => board ?? []))
        : block.kind === 'flow'
          ? block.nodes.flatMap(({ board }) => board ?? [])
          : [],
  )
