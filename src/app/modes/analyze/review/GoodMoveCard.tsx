import { useTranslation } from 'react-i18next'
import { Flex, styled } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import { goodMoves } from '@/features/notebook/goodMoves'
import { ideaText } from '@/utils/coach/ideas'
import type { GoodMove } from '@/utils/coach/praise'
import { moveText } from '@/utils/shogi'
import type { GameReviewFlow } from '../useReview'
import { Card, Headline, Small, Told } from './review.styles'

export function GoodMoveCard({ flow, good }: { flow: GameReviewFlow; good: GoodMove }) {
  const { t } = useTranslation()
  const { ply, sfen, usi, idea } = good
  const { name, text } = ideaText(idea)
  const kept = goodMoves().some((move) => move.sfen === sfen && move.usi === usi)
  return (
    <Card aria-live="polite">
      <Flex align="center" justify="space-between" gap="2" mb="2">
        <Small fontWeight="bold">{t(flow.mine ? 'myGames.good.title' : 'myGames.look.good')}</Small>
        <Button variant="primary" minH="11" onClick={flow.next}>
          {t(flow.moments?.length ? 'ideas.review.next' : 'ideas.review.finish')}
        </Button>
      </Flex>
      <Headline color="success">{name}</Headline>
      <Told tone="good">
        <strong>
          <Marks>{t('myGames.good.move', { ply, move: moveText(sfen, usi) })}</Marks>
        </strong>
        <styled.p m="0">
          <Marks>{text}</Marks>
        </styled.p>
      </Told>
      {kept && <Small mt="3">{t('myGames.good.kept')}</Small>}
    </Card>
  )
}
