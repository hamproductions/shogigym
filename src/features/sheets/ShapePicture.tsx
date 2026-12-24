import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import type { Plan } from '@/utils/plans'
import { MiniBoard } from './MiniBoard'
import { planShape } from './planFlow'

export function ShapePicture({ plan: { build } }: { plan: Plan }) {
  const { t } = useTranslation()
  const { whole } = useMemo(() => planShape({ build }), [build])
  return <MiniBoard board={whole} label={t('flow.shape')} />
}
