import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Flex, styled } from 'styled-system/jsx'
import { Icon } from '@/app/icons'
import { Button } from '@/app/ui/Button'
import { FlipMarks } from '@/app/ui/SideMark'
import { colorSide, moveText, positionOf } from '@/utils/shogi'
import { AddToSheet } from '@/features/my-sheet/AddToSheet'
import { mistakeCard } from '@/features/my-sheet/newCards'
import { reasonIn, type MistakeGroup } from './mistakeGroups'
import { NoteCard } from './NoteCard'
import { Line, MoveTag } from './notebook.styles'
import { choicePicture } from './picture'
import type { Board } from './useShown'

export function MistakeCard({ group, board, onReview }: { group: MistakeGroup; board: Board; onReview?: (id: string) => void }) {
  const { t, i18n } = useTranslation()
  const [at, setAt] = useState(0)
  const count = group.items.length
  const mistake = group.items[at]
  const { sfen, played, best } = mistake
  const picture = useMemo(() => choicePicture(sfen, played, best, colorSide(positionOf(sfen).color)), [sfen, played, best])
  const flipped = picture.side === 'gote'
  const id = `mistake:${group.id}`
  const open = board.shown?.id === id
  const reason = reasonIn(mistake, i18n.language)
  const kind = t(`notebook.mistake.${group.kind}`)
  const step = (by: number) => {
    const next = (at + by + count) % count
    const { sfen, played, best } = group.items[next]
    setAt(next)
    board.show(id, choicePicture(sfen, played, best, colorSide(positionOf(sfen).color)))
  }
  const moves = { played: moveText(sfen, played), better: moveText(sfen, best) }
  return (
    <NoteCard
      picture={picture}
      label={t('notebook.mistakePicture', moves)}
      open={open}
      bigBoard={board.bigBoard}
      onToggle={() => board.toggle(id, picture)}
      words={
        <>
          <styled.strong fontSize="sm">{count > 1 ? t('notebook.repeated', { kind, count }) : kind}</styled.strong>
          {(['played', 'better'] as const).map((move) => (
            <Line key={move}>
              {t(`notebook.${move}`)}{' '}
              <MoveTag kind={move}>
                <FlipMarks flipped={flipped}>{moves[move]}</FlipMarks>
              </MoveTag>
            </Line>
          ))}
        </>
      }
    >
      {reason && (
        <styled.p m="0" color="fg.muted">
          <FlipMarks flipped={flipped}>{reason}</FlipMarks>
        </styled.p>
      )}
      <Flex align="center" justify="space-between" gap="2" flexWrap="wrap">
        {count > 1 && (
          <Flex align="center" gap="1">
            <Button variant="icon" minW="44px" minH="44px" aria-label={t('notebook.previousMistake')} onClick={() => step(-1)}>
              <Icon name="prev" size={18} />
            </Button>
            <styled.span fontVariantNumeric="tabular-nums" aria-live="polite">
              {at + 1} / {count}
            </styled.span>
            <Button variant="icon" minW="44px" minH="44px" aria-label={t('notebook.nextMistake')} onClick={() => step(1)}>
              <Icon name="next" size={18} />
            </Button>
          </Flex>
        )}
        {onReview && (
          <Button variant="primary" onClick={() => onReview(mistake.id)}>
            {t('notebook.tryAgain')}
          </Button>
        )}
      </Flex>
      <AddToSheet key={mistake.id} card={mistakeCard(mistake, { key: `notebook.mistake.${group.kind}` })} />
    </NoteCard>
  )
}
