import { useTranslation } from 'react-i18next'
import { Box, styled } from 'styled-system/jsx'
import { Marks } from '@/app/ui/SideMark'
import type { Text } from '@/data/strategies'

export function RememberLine({ line }: { line: Text }) {
  const { t, i18n } = useTranslation()
  return (
    <Box my="3" p="3" borderRadius="lg" bg="warning.soft">
      <styled.span display="block" color="highlight" fontSize="xs" fontWeight="bold">
        {t('finish.line')}
      </styled.span>
      <styled.strong display="block" mt="1.5" fontFamily="mincho" fontWeight="heavy" fontSize="xl" lineHeight="snug">
        <Marks>{i18n.language === 'ja' ? line.ja : line.en}</Marks>
      </styled.strong>
    </Box>
  )
}
