import { createContext, useContext } from 'react'
import type { Level } from '@/app/types'
import type { PlayOut } from './playOut'

type Finish = { level: Level; onPlayOut?: PlayOut }

export const FinishContext = createContext<Finish>({ level: 'new' })

export const useFinish = () => useContext(FinishContext)
