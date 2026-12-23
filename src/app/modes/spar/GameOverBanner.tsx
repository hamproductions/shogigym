import { useTranslation } from 'react-i18next'
import { Wrap } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import { useEngineSupported } from '@/utils/engine'
import { flipTable } from '@/utils/events'
import { useReviewVersion } from '@/app/memory'
import { TurningPoint } from '@/app/modes/lesson/finish/TurningPoint'
import type { Spar } from './useSpar'
import { Button } from '@/app/ui/Button'
import { Text } from '@/components/ui'
import { GameOverHeadline, GameOverPanel } from './game-over.styles'
import { Marks } from '@/app/ui/SideMark'

export function GameOverBanner({ spar, flatView }: { spar: Spar; flatView: boolean }) {
  const { t } = useTranslation()
  const { mode, gameOver, toMove, userSide, sfen } = useSession()
  useReviewVersion()
  const supported = useEngineSupported()
  const flagged = mode === 'spar' ? spar.flagged : null
  const winner = (side: 'sente' | 'gote') => t(side === 'sente' ? 'common.sente' : 'common.gote')
  const other = (side: 'sente' | 'gote') => (side === 'sente' ? 'gote' : 'sente')
  const aiEnded = mode === 'spar' && !gameOver ? spar.aiEnded : null
  const headline = aiEnded
    ? t(aiEnded === 'resign' ? 'app.aiResignedHeadline' : 'app.aiDeclaredHeadline')
    : flagged && !gameOver
      ? t('app.outOfTime')
      : spar.resigned && !gameOver
        ? t('app.resigned')
        : t('app.checkmate')
  const detail = aiEnded
    ? t(aiEnded === 'resign' ? 'app.aiResignedYouWin' : 'app.aiDeclaredWin')
    : flagged && !gameOver
      ? t(flagged === userSide ? 'app.youFlagged' : 'app.aiFlagged', { winner: winner(other(flagged)) })
      : spar.resigned && !gameOver
        ? t('app.youResigned', { winner: winner(other(userSide)) })
        : t(mode !== 'spar' ? 'app.wins' : other(toMove) === userSide ? 'app.youWin' : 'app.aiWins', { winner: winner(other(toMove)) })
  const summary = spar.summary()
  const lost =
    !!summary && (aiEnded ? aiEnded === 'declare' : flagged && !gameOver ? flagged === userSide : spar.resigned && !gameOver ? true : toMove === userSide)
  const { origin, backToLesson } = spar
  const mistaken = !!summary?.firstBad
  const main = lost ? (mistaken ? 'retry' : 'again') : backToLesson ? 'lesson' : mistaken ? 'review' : 'again'
  const tone = (kind: typeof main) => (kind === main ? 'primary' : 'secondary')
  const facts = summary && [t('app.gameMoves', { count: summary.moves }), ...(summary.reviewed ? [t('app.gameBadMoves', { count: summary.bad })] : [])]
  return (
    <GameOverPanel
      role="status"
      maxH="calc(100% - 16px)"
      overflowY="auto"
      css={{ '&[data-lost]': { top: '50%' } }}
      _compact={{ px: '4', py: '4' }}
      data-lost={lost || undefined}
    >
      <Button
        variant="icon"
        position="absolute"
        top="1"
        right="1"
        onClick={() => spar.setEndHidden(sfen)}
        aria-label={t('app.hideThisAndLookAt')}
        title={t('app.lookAtTheBoard')}
      >
        ×
      </Button>
      <GameOverHeadline>
        <Marks>{headline}</Marks>
      </GameOverHeadline>
      <span>
        <Marks>{detail}</Marks>
      </span>
      {facts && (
        <Text as="span" tone="muted" size="sm">
          <Marks>{facts.join(' · ')}</Marks>
        </Text>
      )}
      {lost && <TurningPoint summary={summary} rating={spar.assist && supported} side={userSide} onRetry={spar.retryFrom} />}
      {!lost && origin && <strong>{t(`finish.won.${origin.goal}`)}</strong>}
      {mode === 'spar' && (
        <Wrap gap="2" align="center" justifyContent="center" mt="1">
          {backToLesson && (
            <Button minH="11" variant={tone('lesson')} onClick={backToLesson}>
              {t('finish.game.back')}
            </Button>
          )}
          <Button minH="11" variant={tone('again')} onClick={spar.rematch}>
            {t(origin ? 'finish.game.again' : 'app.rematch')}
          </Button>
          <Button minH="11" variant={tone('review')} onClick={spar.reviewGame}>
            {t('app.reviewThisGame')}
          </Button>
          <Button minH="11" onClick={() => spar.setNewGameOpen(true)}>
            {t('app.newGame')}
          </Button>
          {!flatView && (
            <Button minH="11" onClick={flipTable}>
              {t('rail.tableFlip')}
            </Button>
          )}
        </Wrap>
      )}
    </GameOverPanel>
  )
}
