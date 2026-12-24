import { useTranslation } from 'react-i18next'
import type { PieceType } from 'tsshogi'
import { Box, Flex, Stack, styled } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import { useSettings } from '@/appearance/settings'
import { Card } from '@/app/ui/Card'
import { KomaFace } from '@/app/ui/KomaFace'
import { Note, TaskText } from '@/app/panels/panels.styles'
import { pieceName, PIECE_VALUE } from '@/utils/pieceValues'
import { PIECE_CHAR } from '@/utils/shogi'
import type { TesujiState } from './state'
import { haulOf, worthOf } from './swap'
import { TaskHead } from './TaskHead'
import { hintText, questionText, swapText } from './words'

function Row({ label, types }: { label: string; types: PieceType[] }) {
  const { t } = useTranslation()
  return (
    <Flex align="center" gap="2" minH="58px" px="3" borderRadius="md" bg="surface.2">
      <styled.span flex="none" w="8.5em" fontSize="sm">
        {label}
      </styled.span>
      <Flex flex="1" gap="2" role="img" aria-label={types.map(pieceName).join(', ') || t('tactics.swap.none')}>
        {types.map((type, i) => (
          <Flex key={i} direction="column" align="center" fontSize="xs" color="fg.muted" fontVariantNumeric="tabular-nums" animation="fade-in {durations.slow}">
            <KomaFace mark={PIECE_CHAR[type]} size={30} />
            {PIECE_VALUE[type]}
          </Flex>
        ))}
      </Flex>
      <styled.strong flex="none" fontSize="xl" fontVariantNumeric="tabular-nums">
        {worthOf(types)}
      </styled.strong>
    </Flex>
  )
}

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
          <Row label={t('tactics.swap.you')} types={yours} />
          <Row label={t('tactics.swap.they')} types={theirs} />
        </Stack>
      )}
    </>
  )
}
