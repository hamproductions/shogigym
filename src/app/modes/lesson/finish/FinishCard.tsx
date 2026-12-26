import type { ReactNode } from 'react'
import type { Text } from '@/data/strategies'
import type { Course } from '@/utils/model'
import type { SideLine } from '../guide/script'
import type { Lesson } from '../useLesson'
import { BeginnerFinish } from './BeginnerFinish'
import { isBeginnerUnit } from './beginner'
import { LineFinish } from './LineFinish'

export type FinishAction = { label: string; hint?: string; run: () => void }

export type FinishCardProps = {
  course: Course
  lesson: Lesson
  actions: FinishAction[]
  unitEnd: boolean
  playFirst?: boolean
  covered?: SideLine[]
  playSlot?: HTMLDivElement | null
  check?: { question: Text; answer: Text }
  className?: string
  children?: ReactNode
}

export const FinishCard = (props: FinishCardProps) => (isBeginnerUnit(props.course) ? <BeginnerFinish {...props} /> : <LineFinish {...props} />)
