import { useTranslation } from 'react-i18next'
import { Box, Stack } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import { useSettings } from '@/appearance/settings'
import { HaulRow } from '@/app/modes/tesuji/HaulRow'
import { isDone, type TesujiState } from '@/app/modes/tesuji/state'
import { haulOf } from '@/app/modes/tesuji/swap'
import { TaskHead } from '@/app/modes/tesuji/TaskHead'
import { hintText, missText, questionText } from '@/app/modes/tesuji/words'
import { Muted, Note, Result, TaskText } from '@/app/panels/panels.styles'
import { Card } from '@/app/ui/Card'
import { Marks } from '@/app/ui/SideMark'
import { moveText } from '@/utils/shogi'
import { seatLast, seatResult } from './words'

function Outcome({ drill }: { drill: TesujiState }) {
  const { t } = useTranslation()
  const { lang } = useSettings()
  const { item, status, missed, played } = drill
  const right = status === 'right'
  return (
    <Card tone={right ? 'good' : null} mt="3">
      <strong>
        {right ? '✓ ' : ''}
        <Marks>{moveText(item.sfen, played ?? item.answer)}</Marks>
      </strong>
      <p>{seatResult(drill, { t, lang })}</p>
      {missed && <Muted mb="0">{t('tactics.comesAgain')}</Muted>}
    </Card>
  )
}

export function SeatTask({ drill }: { drill: TesujiState }) {
  const { t } = useTranslation()
  const { lang } = useSettings()
  const { game } = useSession()
  const say = { t, lang }
  const { item, status, fine, hint } = drill
  const asking = status === 'asking'
  const miss = missText(drill, say)
  const { yours, theirs } = haulOf(item.sfen, item.line!.slice(0, game.moves.length))
  return (
    <>
      <TaskHead drill={drill} />
      <TaskText css={{ '* + &': { mt: '2' } }}>{questionText(drill, say)}</TaskText>
      <Muted mt="2" mb="0" _narrow={{ order: '-2' }}>
        {seatLast(drill, t)}
      </Muted>
      <Box aria-live="polite" _narrow={{ order: '-2' }}>
        {miss && (
          <Result tone={fine ? 'right' : 'wrong'} mt="3">
            <Marks>{miss}</Marks>
          </Result>
        )}
        {asking && hint > 0 && (
          <Note mt="3" mb="0">
            <Marks>{hintText(drill, say)}</Marks>
          </Note>
        )}
        {isDone(drill) && <Outcome drill={drill} />}
      </Box>
      {!asking && yours.length + theirs.length > 0 && (
        <Stack gap="1.5" mt="3">
          <HaulRow label={t('tactics.swap.you')} types={yours} />
          <HaulRow label={t('tactics.swap.they')} types={theirs} />
        </Stack>
      )}
    </>
  )
}
