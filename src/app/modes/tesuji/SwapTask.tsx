import { useTranslation } from 'react-i18next'
import { Box, Stack } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import { useSettings } from '@/appearance/settings'
import { Card } from '@/app/ui/Card'
import { Note, TaskText } from '@/app/panels/panels.styles'
import { HaulRow } from './HaulRow'
import type { TesujiState } from './state'
import { haulOf } from './swap'
import { TaskHead } from './TaskHead'
import { hintText, questionText, swapText } from './words'

export function SwapTask({ drill }: { drill: TesujiState }) {
  const { t } = useTranslation()
  const { lang } = useSettings()
  const { game } = useSession()
  const say = { t, lang }
  const { item, status, missed, hint } = drill
  const { yours, theirs } = haulOf(item.sfen, item.line!.slice(0, game.moves.length))
  return (
    <>
      <TaskHead drill={drill} />
      <TaskText css={{ '* + &': { mt: '2' } }}>{questionText(drill, say)}</TaskText>
      <Box aria-live="polite" _narrow={{ order: '-2' }}>
        {status === 'right' && (
          <Card tone={missed ? null : 'good'} mt="3">
            <strong>
              {missed ? '' : '✓ '}
              {swapText(drill, say)}
            </strong>
          </Card>
        )}
      </Box>
      {status === 'deciding' ? (
        <Note mt="3" mb="0">
          {hint ? hintText(drill, say) : t('tactics.swap.count')}
        </Note>
      ) : (
        <Stack gap="1.5" mt="3">
          <HaulRow label={t('tactics.swap.you')} types={yours} />
          <HaulRow label={t('tactics.swap.they')} types={theirs} />
        </Stack>
      )}
    </>
  )
}
