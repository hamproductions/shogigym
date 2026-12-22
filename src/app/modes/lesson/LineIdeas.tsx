import { useTranslation } from 'react-i18next'
import { Box, styled } from 'styled-system/jsx'
import { Marks } from '@/app/ui/SideMark'
import type { Text } from '@/data/strategies'

export function LineIdeas({ ideas }: { ideas: Text[] }) {
  const { t, i18n } = useTranslation()
  return (
    <Box my="3" p="3" borderRadius="lg" bg="warning.soft">
      <styled.span display="block" color="highlight" fontSize="xs" fontWeight="bold">
        {t('lesson.ideasToKeep')}
      </styled.span>
      <styled.ul m="0" pl="5" lineHeight="normal">
        {ideas.map((idea) => (
          <styled.li key={idea.ja} mt="2">
            <Marks>{i18n.language === 'ja' ? idea.ja : idea.en}</Marks>
          </styled.li>
        ))}
      </styled.ul>
    </Box>
  )
}
