import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Box } from 'styled-system/jsx'
import { PickerIntro, PickerTitle } from '@/app/modes/lesson/lesson.styles'
import { Button } from '@/app/ui/Button'
import { GameCard } from './GameCard'
import { rungGame } from './games'
import { LADDER, nextRung } from './ladder'
import { Rungs } from './Rungs'
import { useLadder } from './useLadder'
import { usePathGame } from './usePathGame'

export function LadderView({ from, onUnit }: { from?: number; onUnit: (unit: string) => void }) {
  const { t } = useTranslation()
  const wins = useLadder()
  const playOf = usePathGame()
  const [chosen, setChosen] = useState(from ?? nextRung(wins)?.pieces ?? 0)
  const rung = LADDER.find(({ pieces }) => pieces === chosen) ?? LADDER[0]
  const game = rungGame(rung, wins[rung.pieces])
  return (
    <>
      <PickerTitle>{t('path.ladder.title')}</PickerTitle>
      <PickerIntro data-spaced>{t('path.ladder.about')}</PickerIntro>
      <Box my="3">
        <Rungs wins={wins} chosen={rung.pieces} onChoose={setChosen} />
      </Box>
      <GameCard key={game.id} game={game} onPlay={playOf(game)} />
      <Button variant="ghost" w="100%" minH="11" mt="2" onClick={() => onUnit(rung.unit)}>
        {t('path.ladder.plan')}
      </Button>
    </>
  )
}
