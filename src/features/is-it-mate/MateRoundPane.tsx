import { useTranslation } from 'react-i18next'
import { Box, Flex, styled } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import { Icon } from '@/app/icons'
import { BackLink, Muted } from '@/app/panels/panels.styles'
import { Button } from '@/app/ui/Button'
import { Card } from '@/app/ui/Card'
import { HiddenText, Remember } from '@/features/sheets/sheets.styles'
import { CheckAnswers } from './CheckAnswers'
import type { MateRound } from './useMateRound'

const Dot = styled('li', {
  base: {
    display: 'grid',
    placeItems: 'center',
    w: '7',
    h: '7',
    borderRadius: 'full',
    bg: 'surface.3',
    color: 'fg.muted',
    '&[aria-current]': { outline: '2px solid {colors.accent}' },
  },
  variants: { result: { right: { bg: 'success.fill', color: 'onFill' }, again: { bg: 'warning.soft', color: 'highlight' }, open: {} } },
})

function Places({ round }: { round: MateRound }) {
  const { t } = useTranslation()
  return (
    <styled.ol
      display="flex"
      gap="1.5"
      m="0"
      p="0"
      listStyle="none"
      aria-label={t('isItMate.places', { at: Math.min(round.at + 1, round.total), total: round.total })}
    >
      {round.results.map((right, i) => (
        <Dot key={i} result={right === undefined ? 'open' : right ? 'right' : 'again'} aria-current={i === round.at ? 'step' : undefined}>
          {right !== undefined && (
            <>
              <Icon name={right ? 'check' : 'reset'} size={16} />
              <HiddenText>{t(right ? 'isItMate.dotRight' : 'isItMate.dotAgain')}</HiddenText>
            </>
          )}
        </Dot>
      ))}
    </styled.ol>
  )
}

function Result({ round }: { round: MateRound }) {
  const { t } = useTranslation()
  return (
    <Card tone="good" mt="3">
      <styled.strong display="block" fontFamily="mincho" fontWeight="heavy" fontSize="xl" lineHeight="snug" role="status">
        {round.text}
      </styled.strong>
      {round.right < round.total && (
        <Muted mt="2" mb="0">
          {t('isItMate.comeBack')}
        </Muted>
      )}
      <Flex wrap="wrap" gap="2" mt="4">
        <Button variant="primary" minH="12" onClick={round.start}>
          {t('isItMate.more')}
        </Button>
        <Button minH="12" onClick={round.leave}>
          {t('isItMate.findMates')}
        </Button>
      </Flex>
    </Card>
  )
}

export function MateRoundPane({ round }: { round: MateRound }) {
  const { t } = useTranslation()
  const { study } = useSession()
  return (
    <>
      <BackLink minH="11" onClick={round.leave}>
        ‹ {t('isItMate.findMates')}
      </BackLink>
      {!study.simple && <Places round={round} />}
      {round.finished ? (
        <Result round={round} />
      ) : (
        <Box mt={study.simple ? '0' : '3'}>
          <CheckAnswers
            card={round.card}
            nextLabel={round.nextLabel}
            onNext={round.next}
            place={study.simple ? t('isItMate.places', { at: round.at + 1, total: round.total }) : undefined}
          />
        </Box>
      )}
      {!study.simple && <Remember mt="5">{t('isItMate.remember')}</Remember>}
    </>
  )
}
