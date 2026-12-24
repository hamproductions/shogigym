import { useTranslation } from 'react-i18next'
import { Box, Grid, styled, Wrap } from 'styled-system/jsx'
import { STRENGTH } from '@/appearance/settings'
import { Button } from '@/app/ui/Button'
import { jobStars, type Opponent, type Win } from '@/data/opponents'
import { Job } from '@/features/opponents/JobLine'
import { strategyById } from '@/data/strategies'
import { PositionView } from '@/rendering/PositionView'
import { aiStrategyId } from '@/utils/book'
import type { Side } from '@/utils/shogi'

type Props = { opponent: Opponent; side?: Side; aiStrategy: string; win?: Win; onHelp?: (unit: string) => void; onSheet?: (id: string) => void }

export function OpponentDetail({ opponent, side, aiStrategy, win, onHelp, onSheet }: Props) {
  const { t, i18n } = useTranslation()
  const ja = i18n.language === 'ja'
  const name = ja ? opponent.name.ja : opponent.name.en
  const strategy = strategyById(aiStrategyId(aiStrategy))
  const plays = aiStrategy === 'random' ? t('opponents.surprise') : strategy ? (ja ? strategy.ja : strategy.en) : t('opponents.noStrategy')
  const topic = ja ? opponent.help.label.ja : opponent.help.label.en
  const { sheet } = opponent
  const { sfen, move } = opponent.board
  return (
    <Grid gridTemplateColumns="minmax(0, 2fr) minmax(0, 3fr)" gap="3" mt="3" p="3" layerStyle="card" alignItems="start" aria-live="polite">
      <PositionView sfen={sfen} played={move} label={move ? t('opponents.boardLabel', { name }) : t('opponents.startBoard')} />
      <Box minW="0">
        <styled.p m="0" fontFamily="mincho" fontSize="lg" fontWeight="heavy" lineHeight="tight">
          {name}
        </styled.p>
        <styled.p m="{spacing.1} 0 0" color="fg.muted" fontSize="xs">
          {STRENGTH[opponent.strength].label} · {t('opponents.strategy')}: {plays}
        </styled.p>
        <styled.p m="{spacing.2} 0 0" fontSize="sm" lineHeight="normal">
          {ja ? opponent.watch.ja : opponent.watch.en}
        </styled.p>
        <Box mt="2">
          <Job job={opponent.job} side={side} done={!!jobStars()[opponent.id]} still />
        </Box>
        {win && (
          <styled.p m="{spacing.2} 0 0" color="success" fontSize="xs" fontWeight="bold">
            ✓ {t('opponents.beatenOn', win)}
          </styled.p>
        )}
        <Wrap gap="2" mt="2">
          {onHelp && (
            <Button variant="ghost" size="sm" minH="11" h="auto" maxW="100%" whiteSpace="normal" textAlign="left" onClick={() => onHelp(opponent.help.unit)}>
              {t('opponents.help', { topic })}
            </Button>
          )}
          {sheet && onSheet && (
            <Button variant="ghost" size="sm" minH="11" onClick={() => onSheet(sheet)}>
              {t('opponents.sheet')}
            </Button>
          )}
        </Wrap>
      </Box>
    </Grid>
  )
}
