import { useTranslation } from 'react-i18next'
import { Box, Flex, styled, type BoxProps } from 'styled-system/jsx'
import { Icon } from '@/app/icons'
import { HiddenText } from '@/features/sheets/sheets.styles'
import { useText } from '@/features/sheets/useSheets'
import type { Plan } from '@/utils/plans'
import { askedBranches, branchKnown } from './rounds'

const Part = styled('li', {
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '1',
    px: '2.5',
    py: '1',
    borderRadius: 'full',
    border: '1.5px dashed {colors.border.strong}',
    color: 'fg.muted',
    fontSize: 'xs',
    fontWeight: 'bold',
    '&[data-known]': { border: '1.5px solid {colors.success}', bg: 'success.soft', color: 'success' },
  },
})

/** How much of a chart has its colour already. */
export function ChartColours({ plan, ...place }: { plan: Plan } & BoxProps) {
  const { t } = useTranslation()
  const say = useText()
  const branches = askedBranches(plan).map((branch) => ({ ...branch, known: branchKnown(plan.id, branch.id) }))
  return (
    <Box {...place}>
      <Flex justify="space-between" gap="2" mb="2" fontSize="sm" fontWeight="bold">
        <span>{t('which.colours')}</span>
        <styled.span fontVariantNumeric="tabular-nums">
          {branches.filter(({ known }) => known).length} / {branches.length}
        </styled.span>
      </Flex>
      <styled.ul display="flex" flexWrap="wrap" gap="1.5" m="0" p="0" listStyle="none">
        {branches.map(({ id, name, known }) => (
          <Part key={id} data-known={known || undefined}>
            {known && <Icon name="check" size={12} />}
            {say(name)}
            {known && <HiddenText>{t('which.known')}</HiddenText>}
          </Part>
        ))}
      </styled.ul>
    </Box>
  )
}
