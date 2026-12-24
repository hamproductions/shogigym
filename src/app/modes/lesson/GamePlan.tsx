import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, Flex, Wrap, styled } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { finishedChapters } from '@/data/curriculum'
import type { Text } from '@/data/strategies'
import { FlowChart } from '@/features/sheets/FlowChart'
import { THEIRS, YOURS } from '@/features/sheets/flow.styles'
import { branchOfNode, nodeOfBranch, planFlow } from '@/features/sheets/planFlow'
import { lookHeat } from '@/features/sheets/useSheetBoard'
import { askedBranches, branchKnown } from '@/features/which-one/rounds'
import type { Plan, PlanBranch } from '@/utils/plans'
import { useChartGame } from './strategy/useChartGame'
import { usePlanBoard } from './usePlanBoard'

type Say = (value: Text) => string
type Practise = (course: string, lead?: string[]) => void

const Label = styled('span', { base: { display: 'block', mb: '0.5', fontSize: 'xs', fontWeight: 'bold' } })

const Note = styled('p', { base: { m: '0', color: 'fg.muted', fontSize: 'xs', lineHeight: 'normal' } })

const SOFT = { danger: 'danger.soft', success: 'success.soft', highlight: 'warning.soft' } as const

function Point({ tone, label, children }: { tone: 'danger' | 'success' | 'highlight'; label: string; children: ReactNode }) {
  return (
    <Box mt="3" p="{spacing.2} {spacing.3}" borderRadius="md" bg={SOFT[tone]}>
      <Label color={tone}>{label}</Label>
      <styled.p m="0" lineHeight="normal">
        {children}
      </styled.p>
    </Box>
  )
}

export function BranchPoints({ branch, text }: { branch: PlanBranch; text: Say }) {
  const { t } = useTranslation()
  return (
    <>
      <Point tone="danger" label={t('plan.coming')}>
        {text(branch.coming)}
      </Point>
      <Point tone="highlight" label={t('plan.why')}>
        {text(branch.why)}
      </Point>
    </>
  )
}

function BranchWays({ branch, onPractise }: { branch: PlanBranch; onPractise: Practise }) {
  const { t } = useTranslation()
  const game = useChartGame()
  const { learn, rival, name, side, practise, lead } = branch
  const learnFirst = !!learn && !finishedChapters().has(learn)
  return (
    <Wrap gap="2" mt="3">
      {learnFirst && (
        <Button variant="primary" minH="11" onClick={() => onPractise(learn)}>
          {t('mine.learnFirst')}
        </Button>
      )}
      <Button variant={learnFirst ? 'ghost' : 'primary'} minH="11" onClick={() => onPractise(practise, lead)}>
        {t('plan.practise')}
      </Button>
      {rival && game && (
        <Button variant="ghost" minH="11" onClick={() => game({ title: name, side, rival })}>
          {t('mine.playAgainst')}
        </Button>
      )}
    </Wrap>
  )
}

function Opened({ branch, text, onPractise }: { branch: PlanBranch; text: Say; onPractise: Practise }) {
  const { t } = useTranslation()
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const calm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
    ref.current?.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' })
  }, [branch.id])
  return (
    <Box ref={ref} p="{spacing.1} {spacing.3} {spacing.3}" borderRadius="lg" bg="surface.2" scrollMarginBlock="3">
      <Point tone="highlight" label={t('plan.why')}>
        {text(branch.why)}
      </Point>
      <BranchWays branch={branch} onPractise={onPractise} />
      <styled.details mt="2" fontSize="sm">
        <styled.summary minH="11" alignContent="center" color="fg.muted" cursor="pointer">
          {t('plan.coming')}
        </styled.summary>
        <styled.p m="0" lineHeight="normal">
          {text(branch.coming)}
        </styled.p>
      </styled.details>
    </Box>
  )
}

function Stroke({ ink, dashed, children }: { ink: string; dashed?: boolean; children: ReactNode }) {
  return (
    <styled.span display="inline-flex" alignItems="center" gap="1.5">
      <svg width="30" height="10" viewBox="0 0 30 10" aria-hidden="true">
        <path d="M1 5H21" stroke={ink} strokeWidth="3" strokeDasharray={dashed ? '5 3' : undefined} />
        <path d="M29 5l-9-4.5v9z" fill={ink} />
      </svg>
      {children}
    </styled.span>
  )
}

export function GamePlan({ plan, onPractise }: { plan: Plan; onPractise: Practise }) {
  const { t, i18n } = useTranslation()
  const text: Say = (value) => (i18n.language === 'ja' ? value.ja : value.en)
  const [open, setOpen] = useState<string | null>(null)
  const branch = plan.branches.find((entry) => entry.id === open)
  const rings = useMemo(() => (branch && Array.isArray(branch.look) ? lookHeat(branch.look, branch) : undefined), [branch])
  usePlanBoard(branch ?? plan.build, branch?.theirs, branch?.yours, rings)
  const shapeWord = t('flow.shape')
  const seeWord = t('plan.see')
  const flow = useMemo(() => planFlow(plan, { shape: { ja: shapeWord, en: shapeWord }, see: { ja: seeWord, en: seeWord } }), [plan, shapeWord, seeWord])
  const asked = askedBranches(plan)
  const known = asked.filter(({ id }) => branchKnown(plan.id, id))
  return (
    <styled.section mt="4" aria-label={t('plan.title')}>
      <Box p="{spacing.3} {spacing.4}" borderRadius="lg" bg="warning.soft">
        <Label color="highlight">{t('plan.insight')}</Label>
        <styled.p m="0" fontFamily="mincho" fontWeight="heavy" fontSize="xl" lineHeight="snug">
          {text(plan.insight)}
        </styled.p>
      </Box>
      <Flex gap="{spacing.1} {spacing.4}" flexWrap="wrap" mt="4" mb="1" color="fg.muted" fontSize="xs">
        <Stroke ink={THEIRS} dashed>
          {t('flow.legendTheirs')}
        </Stroke>
        <Stroke ink={YOURS}>{t('flow.legendYours')}</Stroke>
        {known.length > 0 && (
          <styled.span color="success" fontWeight="bold">
            {t('which.count', { known: known.length, total: asked.length })}
          </styled.span>
        )}
      </Flex>
      <Note mb="3">{t('flow.tap')}</Note>
      <FlowChart
        start={flow.start}
        nodes={flow.nodes}
        openId={branch ? nodeOfBranch(branch.id) : null}
        known={known.map(({ id }) => nodeOfBranch(id))}
        onOpen={(id) => {
          const next = branchOfNode(id)
          setOpen(next && next !== open ? next : null)
        }}
        detail={branch && <Opened branch={branch} text={text} onPractise={onPractise} />}
      />
    </styled.section>
  )
}
