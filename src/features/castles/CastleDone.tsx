import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { styled, Wrap } from 'styled-system/jsx'
import { RememberLine } from '@/app/modes/lesson/finish/RememberLine'
import { Stars } from '@/app/modes/lesson/finish/Stars'
import { openCastle } from '@/app/modes/lesson/learnView'
import { Button } from '@/app/ui/Button'
import { Card } from '@/app/ui/Card'
import { useText } from '@/features/sheets/useSheets'
import { localizeEnglish } from '@/utils/notation'
import type { Castle } from './castles'
import { castleStars, nextCastle, type Round } from './stars'
import type { CastleBuild } from './useCastleBuild'

export function CastleDone({ castle, build }: { castle: Castle; build: CastleBuild }) {
  const { t } = useTranslation()
  const words = useText()
  const card = useRef<HTMLDivElement>(null)
  const { round, looked, better } = build
  const again = round > 1 && looked
  const following = round < 3 ? ((round + 1) as Round) : null
  const next = nextCastle(castle)
  const toNextRound = following && { label: t(`castles.next${following}`), run: () => build.start(following) }
  const toNextCastle = next && { label: t('castles.nextCastle', { name: words(next.name) }), run: () => openCastle(next.id) }
  const repeat = { label: t(again ? 'castles.withoutLooking' : 'castles.again'), run: build.restart }
  const [main, ...rest] = [again && repeat, toNextRound, toNextCastle, !again && repeat].flatMap((action) => action || [])
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (document.activeElement === document.body) card.current?.focus({ preventScroll: true })
      card.current?.scrollIntoView({ block: 'start' })
    })
    return () => cancelAnimationFrame(frame)
  }, [])
  return (
    <Card tone="good" mt="0" _narrow={{ mt: '0' }}>
      <styled.div ref={card} tabIndex={-1} outline="none" scrollMarginTop="4">
        <styled.div display="flex" alignItems="center" justifyContent="space-between" gap="2">
          <styled.strong role="status" fontFamily="mincho" fontWeight="heavy" fontSize="xl" _narrow={{ fontSize: 'lg' }} lineHeight="snug">
            {t('castles.done', { name: words(castle.name) })}
          </styled.strong>
          <Stars count={castleStars(castle)} still={!better} label={t('castles.stars', { value: castleStars(castle) })} />
        </styled.div>
        <RememberLine line={localizeEnglish(castle.remember)} />
        {!next && round === 3 && !again && (
          <styled.p m="{spacing.0} 0 {spacing.3}" fontWeight="bold">
            {t('castles.allDone')}
          </styled.p>
        )}
        <Button variant="primary" size="lg" w="100%" minH="12" h="auto" whiteSpace="normal" onClick={main.run}>
          {main.label}
        </Button>
        {again && (
          <styled.p m="{spacing.3} 0 0" fontSize="sm">
            {t('castles.lookedNote')}
          </styled.p>
        )}
        <Wrap gap="2" mt="3">
          {rest.map(({ label, run }) => (
            <Button key={label} minH="11" h="auto" whiteSpace="normal" onClick={run}>
              {label}
            </Button>
          ))}
        </Wrap>
      </styled.div>
    </Card>
  )
}
