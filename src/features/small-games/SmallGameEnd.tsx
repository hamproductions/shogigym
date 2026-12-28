import { useTranslation } from 'react-i18next'
import { Flex, styled, Wrap } from 'styled-system/jsx'
import { Square } from 'tsshogi'
import { useSession } from '@/app/hooks/session'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import { knowsSmallGame, ownMoves, smallGameFollowing, smallGameRecord, type SmallGame } from '@/app/modes/lesson/finish/smallGames'
import { Stars } from '@/app/modes/lesson/finish/Stars'
import { useResultPress } from '@/app/modes/spar/useResultPress'
import { GameOverHeadline, GameOverPanel } from '@/app/modes/spar/game-over.styles'
import type { Spar } from '@/app/modes/spar/useSpar'
import { BackLink } from '@/app/panels/panels.styles'
import { Button } from '@/app/ui/Button'
import { useText } from '@/features/sheets/useSheets'

const wonLine = (kind: SmallGame['kind'], possible: number | undefined, count: number) => (possible && count <= possible ? 'fast' : kind)

const LOW_ROWS = 7

function endsLow({ position, gameOver, lastMove, flipped }: BoardSession) {
  const square = gameOver ? position.board.findKing(position.color) : Square.newByUSI(lastMove?.slice(2, 4) ?? '')
  return !!square && (flipped ? 10 - square.rank : square.rank) >= LOW_ROWS
}

export function SmallGameEnd({ spar, smallGame, won }: { spar: Spar; smallGame: SmallGame; won: boolean }) {
  const { t, i18n } = useTranslation()
  const press = useResultPress()
  const space = i18n.language === 'ja' ? '' : ' '
  const text = useText()
  const session = useSession()
  const { sfen, game, smallReview } = session
  const count = ownMoves(game.moves)
  const { best = count } = smallGameRecord(smallGame)
  const next = smallGameFollowing(smallGame)
  const { possible, take } = smallGame
  const kind = spar.smallWinner || smallGame.kind === 'hunt' ? smallGame.kind : 'battle'
  const lesson = won ? spar.nextLesson?.() : undefined
  const offersNext = !spar.backToLesson || knowsSmallGame(next)
  return (
    <GameOverPanel
      onPointerDownCapture={press.onPointerDownCapture}
      onPointerCancelCapture={press.onPointerCancelCapture}
      onClickCapture={press.onClickCapture}
      role="status"
      data-high={endsLow(session) || undefined}
      css={{ top: 'auto', bottom: '2', transform: 'translateX(-50%)', '&[data-high]': { top: '2', bottom: 'auto', _compact: { top: 'auto', bottom: '2' } } }}
      px="5"
      py="4"
      maxH="calc(100% - 16px)"
      overflowY="auto"
      _compact={{ px: '4', py: '3' }}
    >
      <Button
        variant="icon"
        position="absolute"
        top="0"
        right="0"
        minW="11"
        minH="11"
        onClick={() => spar.setEndHidden(sfen)}
        aria-label={t('app.hideThisAndLookAt')}
        title={t('app.lookAtTheBoard')}
      >
        ×
      </Button>
      <Flex align="center" justify="center" gap="2" px="7">
        {won && <Stars count={1} total={1} size="sm" label={t('finish.small.star')} />}
        <GameOverHeadline css={{ fontSize: 'xl', letterSpacing: 'normal' }}>
          {t(won ? `smallGames.won.${kind}` : 'smallGames.lost.title', { take })}
        </GameOverHeadline>
      </Flex>
      <styled.p m="0" maxW="34ch" textWrap="balance" css={{ '&:lang(en)': { wordBreak: 'keep-all' } }}>
        {smallReview && kind === 'take' && won && smallReview.summary + space}
        {won
          ? t(`smallGames.line.${wonLine(kind, possible, count)}`, { count, possible })
          : (smallReview?.summary ?? t(`smallGames.lost.${spar.repeated ? 'repeated' : kind}`, { take }))}
        {won && best < count && space + t('smallGames.yourBest', { count: best })}
      </styled.p>
      <Wrap gap="2" justify="center" mt="1">
        {smallReview && (
          <Button id={smallReview.triggerId} minH="11" variant={won ? 'secondary' : 'primary'} onClick={smallReview.begin}>
            {smallReview.label}
          </Button>
        )}
        {lesson && (
          <Button minH="11" variant="primary" onClick={lesson.run}>
            {t(lesson.label)}
          </Button>
        )}
        <Button minH="11" variant={won || smallReview ? 'secondary' : 'primary'} onClick={spar.rematch}>
          {t('smallGames.again')}
        </Button>
        {offersNext && (
          <Button minH="11" h="auto" whiteSpace="normal" variant={won && !lesson ? 'primary' : 'secondary'} onClick={() => spar.playSmall(next)}>
            {t('smallGames.next', { name: text(next.name) })}
          </Button>
        )}
      </Wrap>
      {spar.backToGame && (
        <Button minH="11" onClick={spar.backToGame}>
          {t('smallGames.backToGame')}
        </Button>
      )}
      {spar.backToLesson && (
        <BackLink minH="11" onClick={spar.backToLesson}>
          {t('finish.game.back')}
        </BackLink>
      )}
    </GameOverPanel>
  )
}
