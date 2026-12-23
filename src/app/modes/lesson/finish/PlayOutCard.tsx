import { useTranslation } from 'react-i18next'
import { Flex, styled, Wrap } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import { Icon } from '@/app/icons'
import type { Spar } from '@/app/modes/spar/useSpar'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import { goalReached } from './judgement'
import { smallGameAt } from './smallGames'

export function PlayOutCard({ spar }: { spar: Spar }) {
  const { t, i18n } = useTranslation()
  const { sfens } = useSession()
  const { origin } = spar
  if (!origin) return null
  const lang = i18n.language === 'ja' ? 'ja' : 'en'
  const name = smallGameAt(origin.sfen)?.name[lang] ?? t('finish.game.from', { title: origin.title[lang] })
  const reached = goalReached(origin.goal, sfens, origin.side)
  return (
    <styled.section layerStyle="card" mb="3" p="{spacing.3} {spacing.4}" aria-label={name}>
      <styled.span display="block" color="fg.muted" fontSize="xs" fontWeight="bold">
        <Marks>{name}</Marks>
      </styled.span>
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
            {t('finish.game.again')}
          </Button>
        )}
        {spar.backToLesson && (
          <Button minH="11" variant="ghost" onClick={spar.backToLesson}>
            <Icon name="back" size={16} />
            {t('finish.game.back')}
          </Button>
        )}
      </Wrap>
    </styled.section>
  )
}
