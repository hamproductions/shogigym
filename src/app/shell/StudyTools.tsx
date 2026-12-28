import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Flex } from 'styled-system/jsx'
import { Icon } from '@/app/icons'
import { Muted } from '@/app/panels/panels.styles'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import type { StudyTools } from './useStudyTools'

export function StudyHelp({ movementTip, hints }: { movementTip: string | null; hints: ReactNode }) {
  if (!movementTip) return hints
  return (
    <>
      <Muted mt="2">
        <Marks>{movementTip}</Marks>
      </Muted>
      {hints}
    </>
  )
}

export function StudyButtons({ study, onBack }: { study: StudyTools; onBack: () => void }) {
  const { t } = useTranslation()
  const { review, simple, expanded, toggle } = study
  if (!simple && !expanded) return null
  return (
    <Flex
      align="center"
      justify={simple && !review ? 'space-between' : 'flex-end'}
      px="3"
      gap="2"
      flex="none"
      borderTop="1px solid {colors.border}"
      _compact={{ pb: simple ? 'env(safe-area-inset-bottom)' : undefined }}
    >
      {simple && !review && (
        <Button minH="11" minW="11" variant="icon" onClick={onBack} title={t('lesson.lessons')} aria-label={t('lesson.lessons')}>
          <Icon name="back" size={18} />
        </Button>
      )}
      <Button size="sm" minH="11" variant="ghost" aria-expanded={expanded} onClick={toggle}>
        <Icon name={expanded ? 'close' : 'menu'} size={16} />
        {t(review ? 'shell.places' : 'guide.options')}
      </Button>
    </Flex>
  )
}
