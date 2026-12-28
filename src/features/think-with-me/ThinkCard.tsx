import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Flex, styled } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { Icon } from '@/app/icons'
import { useSession } from '@/app/hooks/session'
import { useLatest } from '@/app/hooks/useLatest'
import type { ClockFace } from '@/app/modes/spar/useGameClock'
import { Clock } from '@/app/panels/panels.styles'
import type { ThinkingRun } from './useThinking'

export function ThinkCard({ run, clock }: { run: ThinkingRun; clock?: ClockFace }) {
  const { t } = useTranslation()
  const close = useLatest(run.close)
  const { promotion } = useSession()
  useEffect(() => {
    const handle = (event: KeyboardEvent) => {
      if (event.target instanceof Element && event.target.closest('[role="dialog"]')) return
      if (event.key === 'Escape' && promotion) return
      if (event.metaKey || event.ctrlKey || event.altKey) return
      if (event.key === 'Escape') close.current()
      else if (!['arrowleft', 'arrowright', 'home', 'end', ' ', 'p', 'h', 'c'].includes(event.key.toLowerCase())) return
      event.stopPropagation()
    }
    document.addEventListener('keydown', handle)
    return () => document.removeEventListener('keydown', handle)
  }, [close, promotion])
  return (
    <Flex
      as="section"
      align="center"
      flexWrap="wrap"
      justify="flex-end"
      gap="2"
      alignSelf="center"
      w="calc(100% - {spacing.4})"
      maxW="38rem"
      flex="none"
      my="2"
      p="{spacing.2} {spacing.2.5}"
      borderRadius="lg"
      bg="overlay"
      boxShadow="inset 0 0 0 1px {colors.border}"
      aria-label={t('think.title')}
    >
      <styled.div flex="1 1 10rem" minW="0" fontSize="md" lineHeight="snug" wordBreak="auto-phrase">
        {clock && (
          <Clock display="inline-block" mb="1" state={clock.low ? 'low' : 'on'} role="timer">
            {clock.text}
          </Clock>
        )}
        <styled.strong display="block">{run.words}</styled.strong>
      </styled.div>
      {run.asking && (
        <Button variant="primary" flex="none" minH="11" onClick={run.nothing}>
          {t('think.none')}
        </Button>
      )}
      <Button variant="icon" flex="none" minW="11" minH="11" onClick={run.close} aria-label={t('think.close')} title={t('think.close')}>
        <Icon name="close" size={18} />
      </Button>
    </Flex>
  )
}

const Start = styled(Button, {
  variants: {
    place: {
      panel: { minH: '11', mb: '3' },
      board: {
        position: 'absolute',
        right: '1.5',
        bottom: '0',
        zIndex: 'hud',
        h: '36px',
        minH: '36px',
        px: '2.5',
        bg: 'overlay',
        fontSize: 'xs',
        _before: { content: '""', position: 'absolute', inset: '-2px 0 -6px' },
        '@container board (max-width: 20.5rem)': { w: '44px', h: '44px', px: '0', '& > span': { srOnly: true } },
        '.app-board-wrap[data-seated] &': { top: '11', bottom: 'auto' },
      },
    },
  },
})

export function ThinkButton({ run, place = 'panel' }: { run: ThinkingRun; place?: 'panel' | 'board' }) {
  const { t } = useTranslation()
  if (!run.canStart) return null
  return (
    <Start
      variant="ghost"
      place={place}
      data-think-start={place}
      onClick={(event) => run.start(place, event.detail === 0)}
      aria-label={t('think.start')}
      title={t('think.start')}
    >
      <Icon name="think" size={18} />
      <span>{t('think.start')}</span>
    </Start>
  )
}
