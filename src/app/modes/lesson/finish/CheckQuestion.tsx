import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, styled } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import type { Text } from '@/data/strategies'

export function CheckQuestion({ question, answer }: { question: Text; answer: Text }) {
  const { t, i18n } = useTranslation()
  const [shown, setShown] = useState(false)
  const read = (text: Text) => (i18n.language === 'ja' ? text.ja : text.en)
  return (
    <Box my="3" p="3" borderRadius="lg" bg="warning.soft">
      <styled.span color="highlight" fontSize="xs" fontWeight="bold">
        {t('finish.check.title')}
      </styled.span>
      <styled.p m="{spacing.1.5} 0 {spacing.2.5}" lineHeight="normal">
        <Marks>{read(question)}</Marks>
      </styled.p>
      <div aria-live="polite">
        {shown && (
          <styled.p m="0" fontWeight="bold" lineHeight="normal">
            <Marks>{read(answer)}</Marks>
          </styled.p>
        )}
      </div>
      {!shown && (
        <Button minH="11" onClick={() => setShown(true)}>
          {t('finish.check.show')}
        </Button>
      )}
    </Box>
  )
}
