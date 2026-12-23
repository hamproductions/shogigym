import { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Icon } from '@/app/icons'
import { PanelSkeleton } from '@/app/panels/PanelSkeleton'
import { Button } from '@/app/ui/Button'
import { Segmented } from '@/app/ui/Segmented'
import { setSettings, useSettings, type Lang } from '@/appearance/settings'
import { Text } from '@/components/ui'
import { CardLine, CardRoot, CardRow, TextLink, Ways, touchSize } from './card.styles'
import { FirstMove } from './FirstMove'

const OpeningChoice = lazy(() => import('./OpeningChoice').then((m) => ({ default: m.OpeningChoice })))

export type WelcomeProps = {
  place: 'panel' | 'sheet'
  onNew: () => void
  onKnow: () => void
  onMore: () => void
  onClose: () => void
}

const LANGUAGES: { v: Lang; t: string }[] = [
  { v: 'ja', t: '日本語' },
  { v: 'en', t: 'English' },
]

function useRoomUnderBoard(on: boolean) {
  const [room, setRoom] = useState<number | null>(null)
  useLayoutEffect(() => {
    if (!on) return
    const measure = () => {
      const board = document.querySelector('[data-board-host]')?.getBoundingClientRect()
      setRoom(board ? Math.max(120, Math.floor(window.innerHeight - board.bottom)) : null)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [on])
  return room
}

export function WelcomeCard({ place, onNew, onKnow, onMore, onClose }: WelcomeProps) {
  const { t } = useTranslation()
  const { lang } = useSettings()
  const [step, setStep] = useState<'hello' | 'opening'>('hello')
  const room = useRoomUnderBoard(place === 'sheet')
  const root = useRef<HTMLElement>(null)
  const moved = useRef(false)
  useEffect(() => {
    if (moved.current) root.current?.focus()
    moved.current = true
  }, [step])
  const close = (
    <Button variant="icon" size="lg" flex="none" onClick={onClose} aria-label={t('welcome.close')} title={t('welcome.close')}>
      <Icon name="close" />
    </Button>
  )
  const question = (
    <CardRow>
      <CardLine>{t('welcome.line')}</CardLine>
      {close}
    </CardRow>
  )
  return (
    <CardRoot
      ref={root}
      place={place}
      data-step={step}
      tabIndex={-1}
      aria-label={t('welcome.title')}
      style={room ? { ['--welcome-room' as string]: `${room}px` } : undefined}
    >
      {step === 'hello' ? (
        <>
          {place === 'panel' && question}
          <FirstMove onMoved={onNew}>{place === 'sheet' && question}</FirstMove>
          <Ways>
            <Button variant="primary" minH="11" px="2" whiteSpace="normal" lineHeight="tight" onClick={onNew}>
              {t('welcome.new')}
            </Button>
            <Button minH="11" px="2" whiteSpace="normal" lineHeight="tight" onClick={() => setStep('opening')}>
              {t('welcome.knows')}
            </Button>
          </Ways>
          <CardRow justifyContent="space-between">
            <Segmented
              size="small"
              className={touchSize}
              label={t('welcome.language')}
              value={lang}
              options={LANGUAGES}
              onChange={(next) => setSettings({ lang: next })}
            />
            <TextLink onClick={onMore}>{t('welcome.more')}</TextLink>
          </CardRow>
        </>
      ) : (
        <>
          <CardRow>
            <Button variant="icon" size="lg" flex="none" onClick={() => setStep('hello')} aria-label={t('welcome.back')} title={t('welcome.back')}>
              <Icon name="back" />
            </Button>
            <CardLine as="h2">{t('welcome.openingTitle')}</CardLine>
            {close}
          </CardRow>
          <Text tone="muted" size="sm" m="0" lineHeight="normal">
            {t('welcome.openingHelp')}
          </Text>
          <Suspense fallback={<PanelSkeleton />}>
            <OpeningChoice onPick={onKnow} />
          </Suspense>
        </>
      )}
    </CardRoot>
  )
}
