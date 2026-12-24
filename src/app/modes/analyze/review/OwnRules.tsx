import { useTranslation } from 'react-i18next'
import { Button } from '@/app/ui/Button'
import type { AnalyzeGames } from '../useAnalyzeGames'
import type { GameReviewFlow } from '../useReview'
import { Card, Headline, Small } from './review.styles'

/** A small game that ends by its own rule. Marks for normal shogi would be wrong here. */
export function OwnRules({ flow, games }: { flow: GameReviewFlow; games: AnalyzeGames }) {
  const { t } = useTranslation()
  return (
    <Card>
      <Headline>{t(`myGames.ownRules.${games.result ?? 'open'}`)}</Headline>
      <Small mt="2">{t('myGames.ownRules.text')}</Small>
      <Button variant="primary" minH="11" mt="3" onClick={() => flow.line.show(1)}>
        {t('ideas.review.begin')}
      </Button>
    </Card>
  )
}
