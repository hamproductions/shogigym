import { useTranslation } from 'react-i18next'
import { Box, Flex } from 'styled-system/jsx'
import { useSettings } from '@/appearance/settings'
import { Button } from '@/app/ui/Button'
import { chaptersOf } from '@/app/path'
import { Marks } from '@/app/ui/SideMark'
import { unitsForMain, type StrategyPage } from '@/data/curriculum'
import { chapterNameOf } from '@/features/path/names'
import { Small } from '@/features/path/path.styles'
import { askedBranches } from '@/features/which-one/rounds'
import { startChartRound } from '@/utils/events'
import type { Course } from '@/utils/model'
import type { Plan } from '@/utils/plans'
import { setupNames } from '../setupNames'
import { setupOf } from '@/utils/book'
import { nextStepOf } from './nextStep'
import { useChartGame } from './useChartGame'

/** The side the learner takes in the first lesson of their opening. */
const learnedSide = (main: string) => chaptersOf(unitsForMain(main))[0]?.userSide

type StrategyStartProps = { page: StrategyPage; plan?: Plan; onStudy: (course: Course) => void }

/** The one next step of a strategy, then the two ways to use it: recognise it, and play it. */
export function StrategyStart({ page, plan, onStudy }: StrategyStartProps) {
  const { t } = useTranslation()
  const { lang, mainStrategy } = useSettings()
  const game = useChartGame()
  const ja = lang === 'ja'
  const step = nextStepOf(page, mainStrategy)
  const setup = step && setupOf(step.course)
  const title = step && chapterNameOf(ja ? step.course.title : (step.course.titleEn ?? step.course.title), setup ? setupNames(ja).name(setup) : '')
  const side = page.mains.includes(mainStrategy) ? learnedSide(mainStrategy) : undefined
  const asks = !!plan && page.id !== 'handicap' && askedBranches(plan).length > 1
  return (
    <Box mt="3">
      {step && (
        <Button
          variant="primary"
          size="lg"
          w="100%"
          h="auto"
          minH="12"
          py="2"
          flexDirection="column"
          gap="0"
          whiteSpace="normal"
          onClick={() => onStudy(step.course)}
        >
          <span>{t(step.started ? 'path.continue' : 'path.start')}</span>
          <Small as="span" css={{ color: 'inherit', fontWeight: 'regular' }}>
            <Marks>{title!}</Marks>
          </Small>
        </Button>
      )}
      <Flex wrap="wrap" gap="2" mt="2" _empty={{ display: 'none' }}>
        {asks && (
          <Button
            variant={step ? 'secondary' : 'primary'}
            flex="1 1 140px"
            h="auto"
            minH="11"
            py="1.5"
            whiteSpace="normal"
            onClick={() => startChartRound(plan.id)}
          >
            {t('which.ask')}
          </Button>
        )}
        {game && plan && page.wing !== 'both' && (
          <Button
            flex="1 1 140px"
            h="auto"
            minH="11"
            py="1.5"
            whiteSpace="normal"
            onClick={() => game({ title: page.name, side: side ?? plan.build.side, own: page.mains })}
          >
            {t('mine.play')}
          </Button>
        )}
      </Flex>
    </Box>
  )
}
