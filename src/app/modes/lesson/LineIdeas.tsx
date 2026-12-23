import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, Flex, styled } from 'styled-system/jsx'
import { Icon } from '@/app/icons'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import type { Text } from '@/data/strategies'

const Heading = styled('span', { base: { color: 'highlight', fontSize: 'xs', fontWeight: 'bold' } })

type LineIdeasProps = { ideas: Text[]; kept?: string; onKeep: (idea: Text) => void }

export function LineIdeas({ ideas, kept, onKeep }: LineIdeasProps) {
  const { t, i18n } = useTranslation()
  const [index, setIndex] = useState(() =>
    Math.max(
      0,
      ideas.findIndex((idea) => idea.ja === kept),
    ),
  )
  const idea = ideas[index % ideas.length]
  const chosen = kept === idea.ja
  return (
    <Box my="3" p="3" borderRadius="lg" bg="warning.soft">
      <Flex justify="space-between" gap="2">
        <Heading>{t('finish.idea.title')}</Heading>
        {ideas.length > 1 && <Heading fontVariantNumeric="tabular-nums">{`${(index % ideas.length) + 1} / ${ideas.length}`}</Heading>}
      </Flex>
      <styled.p m="{spacing.1.5} 0 {spacing.2.5}" lineHeight="normal" aria-live="polite">
        <Marks>{i18n.language === 'ja' ? idea.ja : idea.en}</Marks>
      </styled.p>
      <Flex gap="2" flexWrap="wrap">
        <Button minH="11" on={chosen} onClick={() => onKeep(idea)}>
          {chosen && <Icon name="check" size={16} />}
          {t(chosen ? 'finish.idea.kept' : 'finish.idea.keep')}
        </Button>
        {ideas.length > 1 && (
          <Button minH="11" variant="ghost" onClick={() => setIndex(index + 1)}>
            {t('finish.idea.another')}
          </Button>
        )}
      </Flex>
    </Box>
  )
}
