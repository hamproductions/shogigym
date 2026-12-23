import { useTranslation } from 'react-i18next'
import { Box, Grid, styled } from 'styled-system/jsx'
import { STRENGTH } from '@/appearance/settings'
import { Button } from '@/app/ui/Button'
import type { Opponent, Win } from '@/data/opponents'
import { strategyById } from '@/data/strategies'
import { PositionView } from '@/rendering/PositionView'
import { aiStrategyId } from '@/utils/book'

type Props = { opponent: Opponent; aiStrategy: string; win?: Win; onHelp?: (unit: string) => void }

export function OpponentDetail({ opponent, aiStrategy, win, onHelp }: Props) {
  const { t, i18n } = useTranslation()
  const ja = i18n.language === 'ja'
  const name = ja ? opponent.name.ja : opponent.name.en
  const strategy = strategyById(aiStrategyId(aiStrategy))
  const plays = aiStrategy === 'random' ? t('opponents.surprise') : strategy ? (ja ? strategy.ja : strategy.en) : t('opponents.noStrategy')
  const topic = ja ? opponent.help.label.ja : opponent.help.label.en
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
        {win && (
          <styled.p m="{spacing.2} 0 0" color="success" fontSize="xs" fontWeight="bold">
            ✓ {t('opponents.beatenOn', win)}
          </styled.p>
        )}
        {onHelp && (
          <Button
            variant="ghost"
            size="sm"
            mt="2"
            minH="11"
            h="auto"
            maxW="100%"
            whiteSpace="normal"
            textAlign="left"
            onClick={() => onHelp(opponent.help.unit)}
          >
            {t('opponents.help', { topic })}
          </Button>
        )}
      </Box>
    </Grid>
  )
}
