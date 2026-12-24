import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, Grid, styled } from 'styled-system/jsx'
import type { PlanBranch } from '@/utils/plans'
import { MiniBoard } from './MiniBoard'
import { branchBoards } from './planFlow'
import { useText } from './useSheets'
import type { SheetBoard } from './types'

function Half({ board, label, tone, children }: { board: SheetBoard; label: string; tone: 'danger' | 'success'; children: ReactNode }) {
  return (
    <styled.figure display="flex" flexDirection="column" gap="1.5" minW="0" m="0">
      <Box aria-hidden="true">
        <MiniBoard board={board} label="" />
      </Box>
      <styled.figcaption fontSize="sm" lineHeight="snug">
        <styled.strong display="block" color={tone} fontSize="xs">
          {label}
        </styled.strong>
        {children}
      </styled.figcaption>
    </styled.figure>
  )
}

export function BranchPair({ branch }: { branch: PlanBranch }) {
  const { t } = useTranslation()
  const words = useText()
  const { sign, answer } = branchBoards(branch)
  return (
    <Grid gridTemplateColumns={sign ? 'repeat(2, minmax(0, 1fr))' : 'minmax(0, 260px)'} gap="3" mt="2">
      {sign && (
        <Half board={sign} label={t('flow.youSee')} tone="danger">
          {words(branch.see)}
        </Half>
      )}
      <Half board={answer} label={t('flow.youDo')} tone="success">
        {words(branch.answer)}
      </Half>
    </Grid>
  )
}
