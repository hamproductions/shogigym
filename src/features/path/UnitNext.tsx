import { useTranslation } from 'react-i18next'
import { useFinish } from '@/app/modes/lesson/finish/finishContext'
import { Marks } from '@/app/ui/SideMark'
import { Button } from '@/app/ui/Button'
import { nextTopicAfter } from '@/app/path'
import { Small } from './path.styles'
import type { Entry, Library } from './useLibrary'

type UnitNextProps = { library: Library; entry: Entry; main: boolean; onSetup: (id: string) => void; onChoose: () => void }

export function UnitNext({ library, entry: { courses }, main, onSetup, onChoose }: UnitNextProps) {
  const { t } = useTranslation()
  const { level } = useFinish()
  const next = courses.length ? nextTopicAfter(courses[courses.length - 1], level) : undefined
  if (!next) return null
  const variant = main ? 'primary' : 'secondary'
  if (next.kind === 'choose')
    return (
      <Button variant={variant} size="lg" w="100%" h="auto" minH="12" py="2" mt="3" whiteSpace="normal" onClick={onChoose}>
        {t('path.choose.title')}
      </Button>
    )
  return (
    <Button
      variant={variant}
      size="lg"
      w="100%"
      h="auto"
      minH="12"
      py="2"
      mt="3"
      flexDirection="column"
      gap="0"
      whiteSpace="normal"
      onClick={() => onSetup(next.setup.id)}
    >
      <span>{t('path.nextLesson')}</span>
      <Small css={{ color: 'inherit' }}>
        <Marks>{library.name(next.setup)}</Marks>
      </Small>
    </Button>
  )
}
