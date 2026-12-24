import { useTranslation } from 'react-i18next'
import { Flex, styled, Wrap } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import { Icon } from '@/app/icons'
import type { Spar } from '@/app/modes/spar/useSpar'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import { goalReached } from './judgement'
import { isRivalStart } from '@/features/opponents/handicap'
import { SmallGameShelf } from '@/features/small-games/SmallGameShelf'
import { TakenTally } from '@/features/small-games/TakenTally'
import { ownMoves, smallGameAt } from './smallGames'

export function PlayOutCard({ spar }: { spar: Spar }) {
  const { t, i18n } = useTranslation()
  const { sfens, game } = useSession()
  const { origin, small } = spar
  const backToGame = spar.backToGame && (
    <Button minH="11" onClick={spar.backToGame}>
      <Icon name="back" size={16} />
      {t('smallGames.backToGame')}
    </Button>
  )
  if (!origin)
    return (
      <>
        {backToGame && <styled.div mb="3">{backToGame}</styled.div>}
        {!game.moves.length && <SmallGameShelf layout="grid" onPlay={spar.playSmall} />}
      </>
    )
  const lang = i18n.language === 'ja' ? 'ja' : 'en'
  const name =
    smallGameAt(origin.sfen)?.name[lang] ?? (isRivalStart(origin.sfen) ? origin.title[lang] : undefined) ?? t('finish.game.from', { title: origin.title[lang] })
  const reached = goalReached(origin.goal, sfens, origin.side)
  return (
    <styled.section layerStyle="card" mb="3" p="{spacing.3} {spacing.4}" aria-label={name}>
      <styled.span display="block" color="fg.muted" fontSize="xs" fontWeight="bold">
        <Marks>{name}</Marks>
      </styled.span>
      {!small && !reached && (
        <styled.strong display="block" mt="1" lineHeight="snug">
          {t(`finish.goal.${origin.goal}`)}
        </styled.strong>
      )}
      {small && (
        <styled.p m="{spacing.1} 0 0" lineHeight="normal">
          {small.about[lang]}
        </styled.p>
      )}
      {small?.take && <TakenTally taken={spar.taken} goal={small.take} />}
      {small && !small.take && game.moves.length > 0 && (
        <styled.p m="{spacing.1} 0 0" color="fg.muted" fontSize="sm">
          {t('smallGames.soFar', { count: ownMoves(game.moves) })}
        </styled.p>
      )}
      <div role="status">
        {reached && (
          <Flex align="center" gap="2" mt="1">
            <styled.span flex="none" display="grid" placeItems="center" w="6" h="6" borderRadius="full" bg="success.fill" color="onFill">
              <Icon name="check" size={16} />
            </styled.span>
            <styled.strong fontFamily="mincho" fontSize="lg" lineHeight="snug">
              {t(`finish.reached.${origin.goal}`)}
            </styled.strong>
          </Flex>
        )}
      </div>
      <Wrap gap="2" mt="3">
        {spar.lastUserMove >= 0 && (
          <Button minH="11" onClick={spar.rematch}>
            <Icon name="reset" size={16} />
            {t(isRivalStart(origin.sfen) ? 'app.rematch' : 'finish.game.again')}
          </Button>
        )}
        {backToGame}
        {spar.backToLesson && (
          <Button minH="11" variant="ghost" onClick={spar.backToLesson}>
            <Icon name="back" size={16} />
            {t(origin.fromGame ? 'myGames.back' : 'finish.game.back')}
          </Button>
        )}
      </Wrap>
    </styled.section>
  )
}
