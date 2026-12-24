import { useTranslation } from 'react-i18next'
import { Flex, styled } from 'styled-system/jsx'
import { useSettings } from '@/appearance/settings'
import { Card } from '@/app/ui/Card'
import { Marks } from '@/app/ui/SideMark'
import { TaskText } from '@/app/panels/panels.styles'
import type { Round } from './round'
import { isDone, roundOver, type TesujiState } from './state'
import { TaskHead } from './TaskHead'
import { questionText, roundScore, roundText } from './words'

export function RoundTask({ drill, round }: { drill: TesujiState; round: Round }) {
  const { t } = useTranslation()
  const { lang } = useSettings()
  const say = { t, lang }
  const right = drill.status === 'right'
  const played = round.at + (isDone(drill) ? 1 : 0)
  return (
    <>
      <TaskHead drill={drill} />
      <Flex h="1.5" mt="2" borderRadius="full" bg="surface.3" overflow="hidden" aria-hidden="true">
        <styled.span h="100%" bg="success" transition="width {durations.normal}" style={{ width: `${(played / round.boards.length) * 100}%` }} />
      </Flex>
      <TaskText css={{ '* + &': { mt: '2' } }}>{questionText(drill, say)}</TaskText>
      <div aria-live="polite">
        {isDone(drill) && (
          <Card tone={right ? 'good' : null} mt="3">
            <p>
              {right ? '✓ ' : ''}
              <Marks>{roundText(drill, say)}</Marks>
            </p>
            {roundOver(drill) && <strong>{roundScore(drill, t)}</strong>}
          </Card>
        )}
      </div>
    </>
  )
}
