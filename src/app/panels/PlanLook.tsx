import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, styled } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { Card } from '@/app/ui/Card'
import { STRATEGY_PAGES } from '@/data/curriculum'
import { BranchPair } from '@/features/sheets/BranchPair'
import { FlowChart } from '@/features/sheets/FlowChart'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import { ShapePicture } from '@/features/sheets/ShapePicture'
import { SheetStatus } from '@/features/sheets/SheetStatus'
import { branchBoards, branchOfNode, nodeOfBranch, planFlow } from '@/features/sheets/planFlow'
import { BlockTitle, SheetTitle } from '@/features/sheets/sheets.styles'
import { hasSheet, useText } from '@/features/sheets/useSheets'
import type { Plan, PlanBranch } from '@/utils/plans'
import { Muted } from './panels.styles'
import { useLivePlan } from './useLivePlan'

function Closer({ branch }: { branch: PlanBranch }) {
  const { t } = useTranslation()
  const words = useText()
  return (
    <Box p="3" borderRadius="lg" bg="surface.2">
      <Box maxW="340px" mx="auto">
        <MiniBoard board={branchBoards(branch).answer} label={t('learn.bigger')} />
      </Box>
      <styled.p m="{spacing.2} 0 0" fontSize="sm" lineHeight="normal">
        {words(branch.why)}
      </styled.p>
    </Box>
  )
}

function OtherShapes({ plan }: { plan: Plan }) {
  const { t } = useTranslation()
  const [open, setOpen] = useState<string | null>(null)
  const branch = plan.branches.find(({ id }) => id === open)
  const see = t('flow.choose')
  const flow = useMemo(() => planFlow(plan, { shape: { ja: see, en: see }, see: { ja: see, en: see } }, false), [plan, see])
  return (
    <FlowChart
      start={flow.start}
      nodes={flow.nodes}
      openId={branch ? nodeOfBranch(branch.id) : null}
      onOpen={(id) => {
        const next = branchOfNode(id)
        setOpen(next && next !== open ? next : null)
      }}
      detail={branch && <Closer branch={branch} />}
    />
  )
}

export function PlanLook({ onSheet }: { onSheet: (id: string) => void }) {
  const { t } = useTranslation()
  const words = useText()
  const { page, plan, failed, retry, branch: seen, quiet } = useLivePlan()
  const branch = seen ?? quiet
  const others = useMemo(() => plan && { ...plan, branches: plan.branches.filter((entry) => entry !== branch) }, [plan, branch])
  const name = STRATEGY_PAGES.find(({ id }) => id === page)?.name
  const pocket = `pocket-${page}`
  if (!plan || !others) return <SheetStatus failed={failed} onRetry={retry} failure={t('mine.chartFailed')} />
  return (
    <section aria-label={t('flow.plan')}>
      {name && <SheetTitle>{words(name)}</SheetTitle>}
      {branch ? (
        <Card tone="good" mt="2">
          <styled.strong fontSize="sm">{seen ? `${t('flow.fitsNow')}: ${words(seen.name)}` : t('flow.noAttack')}</styled.strong>
          <BranchPair branch={branch} />
          <styled.p m="{spacing.2} 0 0" color="fg.muted" fontSize="sm" lineHeight="normal">
            {words(branch.why)}
          </styled.p>
        </Card>
      ) : (
        <Muted mt="1">{t('flow.noneYet')}</Muted>
      )}
      {hasSheet(pocket) && (
        <Button minH="11" mt="3" onClick={() => onSheet(pocket)}>
          {t('flow.pocket')}
        </Button>
      )}
      <BlockTitle>{t(branch ? 'flow.others' : 'flow.plan')}</BlockTitle>
      <OtherShapes plan={others} />
      <BlockTitle>{t('flow.shape')}</BlockTitle>
      <Box maxW="280px">
        <ShapePicture plan={plan} />
      </Box>
    </section>
  )
}
