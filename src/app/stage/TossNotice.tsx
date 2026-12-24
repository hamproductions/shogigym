import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { firstOf, pawnsOf } from '@/app/shell/useToss'
import { Button } from '@/app/ui/Button'
import { Icon } from '@/app/icons'
import { Marks } from '@/app/ui/SideMark'
import { readingTime } from '@/utils/readingTime'

const Card = styled('div', {
  base: {
    position: 'absolute',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 'promote',
    display: 'flex',
    alignItems: 'center',
    gap: '3',
    w: 'max-content',
    maxW: 'calc(100% - {spacing.4})',
    p: '{spacing.1.5} {spacing.1.5} {spacing.1.5} {spacing.4}',
    borderRadius: 'xl',
    bg: 'overlay',
    color: 'fg.default',
    fontSize: 'sm',
    fontWeight: 'bold',
    boxShadow: 'inset 0 0 0 1px {colors.border}, {shadows.md}',
  },
  variants: { place: { toss: { bottom: '24%' }, result: { top: '30%', _compact: { top: '46%' } } } },
})

export function TossNotice({ faces, landed, watching, onEnd }: { faces: boolean[]; landed: boolean; watching: boolean; onEnd: () => void }) {
  const { t } = useTranslation()
  useEffect(() => {
    const opened = performance.now()
    const end = (event: Event) => {
      if (event.timeStamp > opened && !('repeat' in event && event.repeat)) onEnd()
    }
    window.addEventListener('pointerdown', end, true)
    window.addEventListener('keydown', end, true)
    return () => {
      window.removeEventListener('pointerdown', end, true)
      window.removeEventListener('keydown', end, true)
    }
  }, [onEnd])
  const words = landed
    ? t(watching ? 'watch.furigomaResult' : 'toss.yours', { pawns: pawnsOf(faces), tokins: 5 - pawnsOf(faces), side: t(`common.${firstOf(faces)}`) })
    : t('toss.throwing')
  return (
    <Card place="toss">
      <span role="status">
        <Marks>{words}</Marks>
      </span>
      <Button onClick={onEnd}>{t('toss.skip')}</Button>
    </Card>
  )
}

export function TossResult({ text, onClose }: { text: string; onClose: () => void }) {
  const { t } = useTranslation()
  useEffect(() => {
    const timer = window.setTimeout(onClose, readingTime(text))
    return () => window.clearTimeout(timer)
  }, [text]) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <Card place="result" role="status">
      <Marks>{text}</Marks>
      <Button size="sm" variant="ghost" onClick={onClose} aria-label={t('robust.close')}>
        <Icon name="close" size={16} />
      </Button>
    </Card>
  )
}
