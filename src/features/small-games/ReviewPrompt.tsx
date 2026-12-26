import { useTranslation } from 'react-i18next'
import { Flex, styled } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { SquareText } from '@/app/modes/lesson/SquareText'
import type { SmallReview } from './useSmallReview'

type Prompt = NonNullable<NonNullable<SmallReview>['prompt']>

export function ReviewPrompt({ prompt }: { prompt: Prompt }) {
  const { text, action, run, done, leave, success } = prompt
  return (
    <Flex
      alignItems="center"
      gap="2"
      p="2"
      bg="overlay"
      borderTop="1px solid {colors.border}"
      fontSize="sm"
      lineHeight="snug"
      flexWrap="wrap"
      _compact={{ order: '4', flex: 'none', mx: '8px', my: '4px', borderRadius: 'lg', boxShadow: 'sm', px: '8px', py: '4px', gap: '6px' }}
    >
      <styled.span flex="1 1 9rem" minW="0" overflowWrap="anywhere" color={success ? 'success' : 'fg.default'}>
        <SquareText text={text} />
      </styled.span>
      {!success && (
        <Button minH="44px" size="sm" onClick={run}>
          {action}
        </Button>
      )}
      <Button minH="44px" minW="44px" variant={success ? 'primary' : 'ghost'} size="sm" onClick={leave} title={done} aria-label={done}>
        {success ? done : '×'}
      </Button>
    </Flex>
  )
}

export function GoalHelp({ race }: { race: boolean }) {
  const { t } = useTranslation()
  return (
    <styled.details mb="2">
      <styled.summary minH="11" alignContent="center" cursor="pointer" fontWeight="bold">
        {t('smallGames.review.help')}
      </styled.summary>
      <styled.p m="0 0 {spacing.3}" lineHeight="normal">
        {t(race ? 'smallGames.review.tips.race' : 'smallGames.review.tips.take')}
      </styled.p>
    </styled.details>
  )
}
