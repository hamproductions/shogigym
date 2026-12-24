import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { NoteCard } from '@/features/notebook/NoteCard'
import { Topic } from '@/features/notebook/notebook.styles'
import { Part } from '@/features/notebook/Part'
import type { Board } from '@/features/notebook/useShown'
import { useText } from '@/features/sheets/useSheets'
import type { Trophy } from './useTrophies'

export function Trophies({ trophies, board }: { trophies: Trophy[]; board: Board }) {
  const { t } = useTranslation()
  const text = useText()
  return (
    <Part title={t('smallGames.caught')} entries={trophies}>
      {({ smallGame, best, picture }) => {
        const id = `small:${smallGame.id}`
        const name = text(smallGame.name)
        return (
          <NoteCard
            key={id}
            picture={picture}
            label={t('notebook.pictureOf', { title: name })}
            open={board.shown?.id === id}
            bigBoard={board.bigBoard}
            onToggle={() => board.toggle(id, picture)}
            words={
              <>
                <styled.strong fontSize="sm">{name}</styled.strong>
                <Topic>{t('smallGames.best', { count: best })}</Topic>
              </>
            }
          />
        )
      }}
    </Part>
  )
}
