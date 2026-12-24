import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { styled, Wrap } from 'styled-system/jsx'
import { FIRST_PIECES } from '@/app/modes/drill/pieces'
import { closeReading } from '@/app/modes/lesson/learnView'
import { Button } from '@/app/ui/Button'
import { Card } from '@/app/ui/Card'
import { useReadPieces } from './progress'

export function ReadDone({ onAgain }: { onAgain: () => void }) {
  const { t } = useTranslation()
  const { read } = useReadPieces()
  const card = useRef<HTMLDivElement>(null)
  const all = read.length === FIRST_PIECES.length
  const again = (
    <Button key="again" variant={all ? 'secondary' : 'primary'} minH="12" onClick={onAgain}>
      {t(all ? 'readPieces.again' : 'readPieces.rest')}
    </Button>
  )
  const back = (
    <Button key="back" variant={all ? 'primary' : 'secondary'} minH="12" onClick={closeReading}>
      {t('readPieces.finish')}
    </Button>
  )
  useEffect(() => card.current?.focus({ preventScroll: true }), [])
  return (
    <Card tone="good" mt="0" _narrow={{ mt: '0' }}>
      <styled.div ref={card} tabIndex={-1} outline="none" role="status">
        <styled.strong display="block" fontFamily="mincho" fontWeight="heavy" fontSize="xl" lineHeight="snug">
          {all ? t('readPieces.all') : t('readPieces.count', { count: read.length })}
        </styled.strong>
        <styled.p m="{spacing.2} 0 {spacing.4}" lineHeight="normal">
          {t(all ? 'readPieces.allNote' : 'readPieces.restNote')}
        </styled.p>
      </styled.div>
      <Wrap gap="2">{all ? [back, again] : [again, back]}</Wrap>
    </Card>
  )
}
