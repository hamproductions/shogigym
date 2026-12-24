import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { FlipMarks } from '@/app/ui/SideMark'
import { colorSide, moveText, positionOf } from '@/utils/shogi'
import { AddToSheet } from '@/features/my-sheet/AddToSheet'
import { mistakeCard } from '@/features/my-sheet/newCards'
import { useGameCards, type GameCard } from './gameCardStore'
import { NoteCard } from './NoteCard'
import { Line, MoveTag } from './notebook.styles'
import { Part } from './Part'
import { choicePicture } from './picture'
import type { Board } from './useShown'

type Props = { board: Board; onReview?: (id: string) => void }

function Card({ card, board, onReview }: Props & { card: GameCard }) {
  const { t } = useTranslation()
  const { id, sfen, played, best, rule } = card
  const side = colorSide(positionOf(sfen).color)
  const picture = useMemo(() => choicePicture(sfen, played, best, side), [sfen, played, best, side])
  const shown = `game:${id}`
  const moves = { played: moveText(sfen, played), better: moveText(sfen, best) }
  return (
    <NoteCard
      picture={picture}
      label={t('notebook.mistakePicture', moves)}
      open={board.shown?.id === shown}
      bigBoard={board.bigBoard}
      onToggle={() => board.toggle(shown, picture)}
      words={
        <>
          <styled.strong fontSize="sm">{t(`myGames.rule.${rule}`)}</styled.strong>
          {(['played', 'better'] as const).map((move) => (
            <Line key={move}>
              {t(`notebook.${move}`)}{' '}
              <MoveTag kind={move}>
                <FlipMarks flipped={side === 'gote'}>{moves[move]}</FlipMarks>
              </MoveTag>
            </Line>
          ))}
        </>
      }
    >
      {onReview && (
        <Button variant="primary" minH="11" justifySelf="start" onClick={() => onReview(id)}>
          {t('notebook.tryAgain')}
        </Button>
      )}
      <AddToSheet card={mistakeCard(card, { key: `myGames.rule.${rule}` })} />
    </NoteCard>
  )
}

export function GameCards({ board, onReview }: Props) {
  const { t } = useTranslation()
  const cards = useGameCards()
  return (
    <Part title={t('myGames.fromGames')} entries={cards}>
      {(card) => <Card key={card.id} card={card} board={board} onReview={onReview} />}
    </Part>
  )
}
