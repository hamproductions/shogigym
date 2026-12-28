import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, Flex, Wrap, styled } from 'styled-system/jsx'
import { Icon } from '@/app/icons'
import { Button } from '@/app/ui/Button'
import { FlipMarks } from '@/app/ui/SideMark'
import { finishedChapters } from '@/data/curriculum'
import type { Text } from '@/data/strategies'
import { MovePicture } from '@/features/sheets/FlowChart'
import { THEIRS, YOURS } from '@/features/sheets/flow.styles'
import { branchBoards } from '@/features/sheets/planFlow'
import { lookHeat } from '@/features/sheets/useSheetBoard'
import { askedBranches, branchKnown } from '@/features/which-one/rounds'
import type { Plan, PlanBranch } from '@/utils/plans'
import { useChartGame } from './strategy/useChartGame'
import { usePlanBoard } from './usePlanBoard'

type Say = (value: Text) => string
type Practise = (course: string, lead?: string[]) => void

const Label = styled('span', { base: { display: 'block', mb: '0.5', fontSize: 'xs', fontWeight: 'bold' } })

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
  const { sign, answer } = useMemo(() => branchBoards(branch), [branch])
  return (
    <Box pb="3">
      <styled.p m="0 0 {spacing.2}" fontWeight="bold" lineHeight="snug">
        <FlipMarks flipped={branch.side === 'gote'}>{text(branch.answer)}</FlipMarks>
      </styled.p>
      <Flex gap="{spacing.1} {spacing.4}" flexWrap="wrap" mb="2" color="fg.muted" fontSize="xs">
        <Stroke ink={THEIRS} dashed>
          {t('flow.legendTheirs')}
        </Stroke>
        <Stroke ink={YOURS}>{t('flow.legendYours')}</Stroke>
      </Flex>
      <Flex align="center" gap="2" maxW="30rem">
        {sign && (
          <>
            <Box flex="1" minW="0">
              <MovePicture board={sign} />
            </Box>
            <styled.span color="fg.muted" aria-hidden="true">
              →
            </styled.span>
          </>
        )}
        <Box flex="1" minW="0" maxW={sign ? undefined : '15rem'}>
          <MovePicture board={answer} />
        </Box>
      </Flex>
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
  const selected = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    selected.current?.scrollIntoView({ block: 'start' })
  }, [open])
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
      <styled.h3 m="{spacing.4} 0 {spacing.1}" fontSize="md" fontWeight="bold">
        {t('plan.see')}
      </styled.h3>
      {known.length > 0 && <Label color="success">{t('which.count', { known: known.length, total: asked.length })}</Label>}
      {plan.branches.map((item) => {
        const active = item === branch
        return (
          <Box key={item.id} borderBottom="1px solid {colors.border}">
            <styled.button
              type="button"
              ref={active ? selected : undefined}
              display="flex"
              w="100%"
              minH="11"
              gap="2"
              alignItems="center"
              textAlign="left"
              py="2.5"
              cursor="pointer"
              aria-expanded={active}
              onClick={() => setOpen(active ? null : item.id)}
            >
              <styled.span flex="1" minW="0">
                <Label color="fg.muted">
                  {text(item.name)}
                  {known.some(({ id }) => id === item.id) && (
                    <styled.span ml="2" color="success">
                      ✓ {t('which.known')}
                    </styled.span>
                  )}
                </Label>
                <FlipMarks flipped={item.side === 'gote'}>{text(item.see)}</FlipMarks>
              </styled.span>
              <styled.span display="flex" transform={active ? 'rotate(180deg)' : 'none'}>
                <Icon name="chevronDown" size={18} />
              </styled.span>
            </styled.button>
            {active && <Opened branch={item} text={text} onPractise={onPractise} />}
          </Box>
        )
      })}
    </styled.section>
  )
}
