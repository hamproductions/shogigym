import { useSyncExternalStore } from 'react'
import type { PieceType } from 'tsshogi'
import { FIRST_PIECES } from '@/app/modes/drill/pieces'
import { sharedStore } from '@/utils/sharedStore'

type Read = { read: PieceType[]; rounds: number }

const store = sharedStore<Read>('joseki-practice:read-pieces:v1', ({ read, rounds }) => ({
  read: Array.isArray(read) ? FIRST_PIECES.filter((type) => read.includes(type)) : [],
  rounds: typeof rounds === 'number' ? rounds : 0,
}))

export const readPieces = () => store.get().read

export const keepRead = (type: PieceType) => store.change((kept) => (kept.read.includes(type) ? kept : { ...kept, read: [...kept.read, type] }))

export const keepRound = () => store.change((kept) => ({ ...kept, rounds: kept.rounds + 1 }))

export const useReadPieces = () => useSyncExternalStore(store.subscribe, store.get, store.get)
