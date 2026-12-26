import { useTranslation } from 'react-i18next'
import { useSession } from '@/app/hooks/session'
import { smallGameAt } from '@/app/modes/lesson/finish/smallGames'
import { Button } from '@/app/ui/Button'
import type { AnalyzeGames } from '../useAnalyzeGames'
import type { GameReviewFlow } from '../useReview'
import { Card, Headline, Small, Told } from './review.styles'

/** A small game that ends by its own rule. Marks for normal shogi would be wrong here. */
export function OwnRules({ flow, games }: { flow: GameReviewFlow; games: AnalyzeGames }) {
  const { t, i18n } = useTranslation()
  const { game, smallReview } = useSession()
  const small = smallGameAt(game.start)
  const lang = i18n.language === 'ja' ? 'ja' : 'en'
  return (
    <Card>
      <Headline>{t(`myGames.ownRules.${games.result ?? 'open'}`)}</Headline>
      {small && (
        <Told>
          <b>{small.name[lang]}</b>
          <br />
          {small.about[lang]}
        </Told>
      )}
      {!smallReview?.active && (
        <>
          <Small mt="2">{smallReview?.summary ?? t('myGames.ownRules.text')}</Small>
          {smallReview && (
            <Button id={smallReview.triggerId} variant="primary" minH="11" mt="3" mr="2" onClick={smallReview.begin}>
              {smallReview.label}
            </Button>
          )}
          <Button minH="11" mt="3" onClick={() => flow.line.show(1)}>
            {t('ideas.review.begin')}
          </Button>
        </>
      )}
    </Card>
  )
}
