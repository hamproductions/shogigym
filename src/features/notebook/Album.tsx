import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { tesujiByName, tesujiName } from '@/app/tesuji'
import { Button } from '@/app/ui/Button'
import { FlipMarks } from '@/app/ui/SideMark'
import { colorSide, moveText, positionOf } from '@/utils/shogi'
import { useGoodMoves, type AlbumMove } from './goodMoves'
import { movePicture } from './movePicture'
import { NoteCard } from './NoteCard'
import { Line, MoveTag, Topic } from './notebook.styles'
import { Part } from './Part'
import type { Board } from './useShown'

type Props = { board: Board; onAgain?: (id: string) => void }

function Card({ move, board, onAgain }: Props & { move: AlbumMove }) {
  const { t, i18n } = useTranslation()
  const { id, sfen, usi, trick, at } = move
  const lang = i18n.language === 'ja' ? 'ja' : 'en'
  const side = colorSide(positionOf(sfen).color)
  const picture = useMemo(() => movePicture(sfen, usi, side), [sfen, usi, side])
  const name = tesujiName(trick, lang)
  const text = moveText(sfen, usi)
  const date = new Intl.DateTimeFormat(lang, { month: 'long', day: 'numeric' }).format(new Date(at))
  return (
    <NoteCard
      picture={picture}
      label={t('myGames.albumPicture', { trick: name, move: text })}
      open={board.shown?.id === id}
      bigBoard={board.bigBoard}
      onToggle={() => board.toggle(id, picture)}
      words={
        <>
          <Topic>{t('myGames.albumDate', { date })}</Topic>
          <styled.strong fontSize="sm">{name}</styled.strong>
          <Line>
            <MoveTag kind="better">
              <FlipMarks flipped={side === 'gote'}>{text}</FlipMarks>
            </MoveTag>
          </Line>
        </>
      }
    >
      <styled.p m="0" color="fg.muted">
        {tesujiByName(trick)?.explain[lang]}
      </styled.p>
      {onAgain && (
        <Button variant="primary" minH="11" justifySelf="start" onClick={() => onAgain(id)}>
          {t('myGames.playAgain')}
        </Button>
      )}
    </NoteCard>
  )
}

export function Album({ board, onAgain }: Props) {
  const { t } = useTranslation()
  const moves = useGoodMoves()
  return (
    <Part title={t('myGames.album')} entries={moves}>
      {(move) => <Card key={move.id} move={move} board={board} onAgain={onAgain} />}
    </Part>
  )
}
