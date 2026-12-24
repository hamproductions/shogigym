import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Square, type PieceType } from 'tsshogi'
import { Box, Flex, Grid, styled } from 'styled-system/jsx'
import { Icon } from '@/app/icons'
import { BoardPad } from '@/app/modes/lesson/tasks/BoardPad'
import { pieceName } from '@/app/modes/lesson/tasks/feedback'
import { Button } from '@/app/ui/Button'
import { spokenMove, spokenSquare } from '@/features/board-keys/words'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import { HiddenText } from '@/features/sheets/sheets.styles'
import { localizeEnglish, squareName } from '@/utils/notation'
import type { Castle } from './castles'
import { shapeBoard } from './shape'
import type { CastleBuild } from './useCastleBuild'

function useStatus({ round, note, lost, lanceLost, wrong }: CastleBuild) {
  const { t, i18n } = useTranslation()
  const japanese = i18n.language === 'ja'
  const piece = (type: PieceType) => pieceName(type, i18n.language)
  if (note?.kind === 'theirs') return t('castles.theirs')
  if (note?.kind === 'cannotGo') return t('tasks.cannotGo')
  if (lanceLost) return t('castles.lanceLost')
  if (lost) return t('castles.noArrows')
  if (note && 'piece' in note) return t(`castles.${note.kind}`, { piece: piece(note.piece) })
  if (wrong?.pawn)
    return t('castles.pawnFirst', {
      piece: piece(wrong.piece),
      square: japanese ? squareName(Square.newByUSI(wrong.pawn)!) : localizeEnglish(wrong.pawn, 'en'),
    })
  if (wrong) return t(wrong.stuck ? 'castles.stuck' : 'castles.clearFirst', { piece: piece(wrong.piece) })
  return t(round === 1 ? 'castles.waits1' : 'castles.waits')
}

function Spoken({ build: { glowing, moves, sfen, next } }: { build: CastleBuild }) {
  const { t, i18n } = useTranslation()
  if (next) return <HiddenText> {t('castles.arrow', { n: moves + 1, move: spokenMove(sfen, next) })}</HiddenText>
  if (!glowing.length) return null
  const squares = glowing.map((usi) => spokenSquare(Square.newByUSI(usi)!)).join(i18n.language === 'ja' ? '、' : ', ')
  return <HiddenText> {t('castles.glowing', { squares })}</HiddenText>
}

function Progress({ home, total }: { home: number; total: number }) {
  const { t } = useTranslation()
  return (
    <Flex gap="1" role="img" aria-label={t('castles.home', { home, total })}>
      {Array.from({ length: total }, (_, i) => (
        <Box key={i} w="3" h="3" borderRadius="full" border="1.5px solid {colors.success}" bg={i < home ? 'success' : 'transparent'} />
      ))}
    </Flex>
  )
}

type TaskProps = { castle: Castle; name: string; build: CastleBuild }

function Tools({ castle, name, build }: TaskProps) {
  const { t } = useTranslation()
  const tools = useRef<HTMLDivElement>(null)
  const { round, moves, picture } = build
  useEffect(() => {
    if (picture) tools.current?.scrollIntoView({ block: 'nearest' })
  }, [picture])
  return (
    <Grid ref={tools} gap="2.5" scrollMarginBlock="2">
      <Flex flexWrap="wrap" gap="2">
        <Button minW="11" minH="11" disabled={!moves} onClick={build.undo} aria-label={t('tasks.undo')} title={t('tasks.undo')}>
          <Icon name="undo" size={16} />
        </Button>
        <Button minW="11" minH="11" disabled={!moves} onClick={build.restart} aria-label={t('tasks.restart')} title={t('tasks.restart')}>
          <Icon name="reset" size={16} />
        </Button>
        {round > 1 && (
          <Button minH="11" on={picture} onClick={build.look}>
            {t(picture ? 'castles.hide' : 'castles.look')}
          </Button>
        )}
      </Flex>
      {picture && (
        <Box w="100%" maxW="180px">
          <MiniBoard board={shapeBoard(castle)} label={t('castles.picture', { name })} />
        </Box>
      )}
    </Grid>
  )
}

export function CastleTask({ castle, name, build }: TaskProps) {
  const { t } = useTranslation()
  const { round, home, total, note } = build
  const status = useStatus(build)
  return (
    <Grid gap="2.5" p="4" borderRadius="lg" bg="accent.soft" boxShadow="inset 0 0 0 1px {colors.accent}">
      <Flex align="center" justify="space-between" gap="3">
        <styled.strong fontFamily="mincho" fontWeight="heavy" fontSize="lg" lineHeight="snug">
          {t(`castles.ask${round}`, { name })}
          <Spoken build={build} />
        </styled.strong>
        <Progress home={home.length} total={total} />
      </Flex>
      <styled.span
        role="status"
        minH="calc(2em * {lineHeights.snug})"
        color={note?.kind === 'arrived' ? 'success' : 'fg.default'}
        fontSize="sm"
        fontWeight={note ? 'bold' : undefined}
        lineHeight="snug"
      >
        {status}
      </styled.span>
      <Tools castle={castle} name={name} build={build} />
      <BoardPad />
    </Grid>
  )
}
