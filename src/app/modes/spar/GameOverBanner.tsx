import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Flex, Wrap } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import { useEngineSupported } from '@/utils/engine'
import { isMate, moveText } from '@/utils/shogi'
import { flipTable } from '@/utils/events'
import { useReviewVersion } from '@/app/memory'
import { BackLink } from '@/app/panels/panels.styles'
import { finalTurn } from '@/app/modes/lesson/finish/turningPointText'
import { TurningPoint, TurnLabel } from '@/app/modes/lesson/finish/TurningPoint'
import { SmallGameEnd } from '@/features/small-games/SmallGameEnd'
import { usePresents } from '@/app/panels/usePresents'
import type { Spar } from './useSpar'
import { Button } from '@/app/ui/Button'
import { Text } from '@/components/ui'
import { useResultPress } from './useResultPress'
import { GameOverHeadline, GameOverPanel } from './game-over.styles'
import { RivalToken } from './RivalToken'
import { EasierGame, easierGame } from '@/features/opponents/EasierGame'
import { isRivalStart } from '@/features/opponents/handicap'
import { Job } from '@/features/opponents/JobLine'
import { useRivalGame } from '@/features/opponents/useRivalGame'
import { Marks } from '@/app/ui/SideMark'

export function GameOverBanner({ spar, flatView }: { spar: Spar; flatView: boolean }) {
  const { t, i18n } = useTranslation()
  const press = useResultPress()
  const { mode, gameOver, toMove, userSide, sfen, game, sfens } = useSession()
  useReviewVersion()
  const presents = usePresents(mode === 'spar' && spar.assist)
  const rivalGame = useRivalGame(spar)
  const supported = useEngineSupported()
  const flagged = mode === 'spar' ? spar.flagged : null
  const winner = (side: 'sente' | 'gote') => t(side === 'sente' ? 'common.sente' : 'common.gote')
  const other = (side: 'sente' | 'gote') => (side === 'sente' ? 'gote' : 'sente')
  const aiEnded = mode === 'spar' && !gameOver ? spar.aiEnded : null
  const repeated = mode === 'spar' && !gameOver ? spar.repeated : null
  const headline = repeated
    ? t('robust.repetition.headline')
    : aiEnded
      ? t(aiEnded === 'resign' ? 'app.aiResignedHeadline' : 'app.aiDeclaredHeadline')
      : flagged && !gameOver
        ? t('app.outOfTime')
        : spar.resigned && !gameOver
          ? t('app.resigned')
          : t('app.checkmate')
  const detail = repeated
    ? t(`robust.repetition.${repeated}`)
    : aiEnded
      ? t(aiEnded === 'resign' ? 'app.aiResignedYouWin' : 'app.aiDeclaredWin')
      : flagged && !gameOver
        ? t(flagged === userSide ? 'app.youFlagged' : 'app.aiFlagged', { winner: winner(other(flagged)) })
        : spar.resigned && !gameOver
          ? t('app.youResigned', { winner: winner(other(userSide)) })
          : t(mode !== 'spar' ? 'app.wins' : other(toMove) === userSide ? 'app.youWin' : 'app.aiWins', { winner: winner(other(toMove)) })
  const summary = spar.summary()
  const lost = mode === 'spar' && spar.outcome === 'lost'
  const { origin, backToLesson, backToGame, small } = spar
  const drawn = mode === 'spar' && spar.outcome === 'drawn'
  const easier = lost && !repeated ? easierGame(rivalGame) : undefined
  const ply = game.moves.length
  const last = lost && gameOver && !easier && !!summary && (!summary.worst || summary.worst.ply === ply - 1)
  const finishTurn = useMemo(() => (last ? finalTurn(sfens, game.moves) : null), [last, sfens, game.moves])
  const turn = finishTurn?.forced ? finishTurn : (summary?.worst ?? finishTurn)
  const beforeWin = mode === 'spar' && gameOver && spar.outcome === 'won' && !small && ply ? sfens[ply - 1] : undefined
  const finish = beforeWin && isMate(beforeWin, game.moves[ply - 1]) ? moveText(beforeWin, game.moves[ply - 1]) : null
  if (mode === 'spar' && small && !drawn && (!lost || small.kind !== 'battle')) return <SmallGameEnd spar={spar} smallGame={small} won={!lost} />
  const rival = mode === 'spar' ? spar.rival : undefined
  const named =
    rival && !repeated && aiEnded !== 'declare' && t(lost ? 'shell.lostTo' : 'shell.beat', { name: i18n.language === 'ja' ? rival.name.ja : rival.name.en })
  const mistaken = !repeated && !!turn
  const next = mode === 'spar' && !backToLesson ? spar.nextRival() : undefined
  const main = lost ? (easier ? 'easier' : mistaken ? 'retry' : 'again') : backToLesson ? 'lesson' : next ? 'next' : mistaken ? 'review' : 'again'
  const tone = (kind: typeof main) => (kind === main ? 'primary' : 'secondary')
  const facts = summary && [t('app.gameMoves', { count: summary.moves }), ...(summary.reviewed && !lost ? [t('app.gameBadMoves', { count: summary.bad })] : [])]
  return (
    <GameOverPanel
      onPointerDownCapture={press.onPointerDownCapture}
      onPointerCancelCapture={press.onPointerCancelCapture}
      onClickCapture={press.onClickCapture}
      role="status"
      top={drawn ? '50%' : undefined}
      maxH="calc(100% - 16px)"
      overflowY="auto"
      css={{
        '&[data-won]': { top: 'auto', bottom: '2', transform: 'translateX(-50%)' },
        '&[data-lost]': { top: '2', transform: 'translateX(-50%)' },
        '.app-board-wrap:has([data-decision=result]) > &': {
          position: 'relative',
          inset: 'auto',
          transform: 'none',
          alignSelf: 'center',
          flex: 'none',
          m: '2',
          maxW: 'min(440px, 44vw)',
          _compact: { maxW: 'min(36rem, calc(100% - 16px))', maxH: '52dvh', mt: '0' },
          '@media (max-height: 700px)': { py: '2', gap: '1' },
        },
        '&[data-fresh]': { animation: 'app-end-card 200ms 700ms ease-out backwards', _motionReduce: { animation: 'none' } },
      }}
      _compact={{ px: '4', py: '4', '@media (max-height: 700px)': { py: '2.5', gap: '1.5' } }}
      data-won={(mode === 'spar' && spar.outcome === 'won') || undefined}
      data-lost={lost || undefined}
      data-fresh={!spar.reopened || undefined}
    >
      <Button
        variant="icon"
        position="absolute"
        top="0"
        right="0"
        minW="11"
        minH="11"
        onClick={(event) => {
          spar.setEndHidden(sfen)
          if (event.detail === 0 && mode === 'spar') requestAnimationFrame(() => document.getElementById(spar.resultId)?.focus())
        }}
        aria-label={t('app.hideThisAndLookAt')}
        title={t('app.lookAtTheBoard')}
      >
        ×
      </Button>
      <Flex align="center" gap="3">
        {rival && <RivalToken mark={rival.mark} beaten={!lost && !drawn} />}
        <GameOverHeadline>
          <Marks>{headline}</Marks>
        </GameOverHeadline>
      </Flex>
      <span>
        <Marks>{named || detail}</Marks>
      </span>
      {facts && (
        <Text as="span" tone="muted" size="sm">
          <Marks>{facts.join(' · ')}</Marks>
        </Text>
      )}
      {presents && (
        <Text as="span" tone="muted" size="sm">
          {presents}
        </Text>
      )}
      {rivalGame?.job && <Job job={rivalGame.job} side={userSide} done={rivalGame.done} still={!rivalGame.done} />}
      {easier && rivalGame && <EasierGame spar={spar} game={rivalGame} easier={easier} />}
      {lost && summary && !repeated && !easier && !(flagged && !mistaken) && (
        <TurningPoint
          summary={summary}
          turn={turn}
          rating={spar.assist && supported}
          stopped={spar.resigned && !gameOver}
          side={userSide}
          actionId={spar.resultId}
          onOpen={turn?.forced ? spar.seeTurn : spar.retryFrom}
        />
      )}
      {!lost && !drawn && origin && <strong>{t(`finish.won.${origin.goal}`)}</strong>}
      {mode === 'spar' && (
        <Wrap gap="2" align="center" justifyContent="center" mt="1" maxW="100%">
          {finish && (
            <Button id={spar.resultId} minH="11" maxW="100%" whiteSpace="normal" h="auto" onClick={(event) => spar.retryFrom(ply, event)}>
              <TurnLabel>{t('finish.turn.finish', { ply, move: finish })}</TurnLabel>
            </Button>
          )}
          {backToLesson && (
            <Button minH="11" variant={tone('lesson')} onClick={backToLesson}>
              {t(origin?.fromGame ? 'myGames.back' : 'finish.game.back')}
            </Button>
          )}
          {backToGame && (
            <Button minH="11" onClick={backToGame}>
              {t('smallGames.backToGame')}
            </Button>
          )}
          {next && (
            <Button minH="11" variant={tone('next')} onClick={() => spar.setNewGameOpen(true, { opponent: next.strength, rival: next.id })}>
              {t('playing.next', { name: i18n.language === 'ja' ? next.name.ja : next.name.en })}
            </Button>
          )}
          <Button minH="11" variant={tone('again')} onClick={spar.rematch}>
            {t(origin && !isRivalStart(origin.sfen) ? 'finish.game.again' : 'app.rematch')}
          </Button>
          <Button minH="11" variant={tone('review')} onClick={spar.reviewGame}>
            {t('app.reviewThisGame')}
          </Button>
          <Button minH="11" onClick={() => spar.setNewGameOpen(true)}>
            {t('app.newGame')}
          </Button>
        </Wrap>
      )}
      {mode === 'spar' && !flatView && (
        <BackLink minH="11" fontSize="xs" onClick={flipTable}>
          {t('rail.tableFlip')}
        </BackLink>
      )}
    </GameOverPanel>
  )
}
