import { useTranslation } from 'react-i18next'
import { Box, styled } from 'styled-system/jsx'
import { smallGameRecord, type SmallGame } from '@/app/modes/lesson/finish/smallGames'
import { Stars } from '@/app/modes/lesson/finish/Stars'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import { PictureButton } from '@/features/sheets/sheets.styles'
import { useText } from '@/features/sheets/useSheets'
import { HandPieces } from './HandPieces'

export function SmallGameTile({ smallGame, onPlay }: { smallGame: SmallGame; onPlay: (game: SmallGame) => void }) {
  const { t } = useTranslation()
  const text = useText()
  const name = text(smallGame.name)
  const { won, best } = smallGameRecord(smallGame)
  return (
    <PictureButton onClick={() => onPlay(smallGame)}>
      <Box position="relative" w="100%" aspectRatio="1.1" overflow="hidden">
        <MiniBoard board={smallGame.picture} label={t('finish.small.picture', { name })} />
        {won && (
          <Box position="absolute" top="1" right="1" p="0.5" borderRadius="full" bg="overlay">
            <Stars count={1} total={1} size="sm" still label={t('finish.small.star')} />
          </Box>
        )}
      </Box>
      <HandPieces sfen={smallGame.picture.sfen} />
      <styled.strong fontSize="xs" lineHeight="snug" wordBreak="auto-phrase">
        {name}
      </styled.strong>
      {best && (
        <styled.span mt="auto" color="fg.muted" fontSize="xs">
          {t('smallGames.best', { count: best })}
        </styled.span>
      )}
    </PictureButton>
  )
}
