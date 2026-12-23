import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, Flex, styled } from 'styled-system/jsx'
import { Icon } from '@/app/icons'
import { Button } from '@/app/ui/Button'
import type { Text } from '@/data/strategies'
import { FlowChart } from '@/features/sheets/FlowChart'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import { THEIRS, YOURS } from '@/features/sheets/flow.styles'
import { branchOfNode, nodeOfBranch, planFlow, planShape, type PlanShape } from '@/features/sheets/planFlow'
import type { Plan, PlanBranch } from '@/utils/plans'
import { usePlanBoard } from './usePlanBoard'

type Say = (value: Text) => string
type Mistake = Plan['mistakes'][number] & { instead?: Text }

const Heading = styled('h3', { base: { m: '{spacing.6} 0 {spacing.2}', fontFamily: 'mincho', fontWeight: 'heavy', fontSize: 'lg', lineHeight: 'tight' } })

const Label = styled('span', { base: { display: 'block', mb: '0.5', fontSize: 'xs', fontWeight: 'bold' } })

const Note = styled('p', { base: { m: '0', color: 'fg.muted', fontSize: 'xs', lineHeight: 'normal' } })

const Pictures = styled('ol', {
  base: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '2', m: '0 0 {spacing.2}', p: '0', listStyle: 'none' },
})

const Picture = styled('li', { base: { layerStyle: 'card', display: 'flex', flexDirection: 'column', gap: '1.5', minW: '0', p: '2' } })

const Count = styled('span', {
  base: {
    display: 'inline-grid',
    placeItems: 'center',
    flex: 'none',
    minW: '20px',
    h: '20px',
    px: '1',
    borderRadius: 'full',
    bg: 'surface.3',
    fontSize: 'xs',
    fontWeight: 'bold',
    lineHeight: '1',
  },
})

const Line = styled('span', { base: { display: 'flex', alignItems: 'flex-start', gap: '1.5', fontSize: 'sm', fontWeight: 'medium', lineHeight: 'snug' } })

const Pair = styled('li', {
  base: { layerStyle: 'card', '--tone': '{colors.danger}', display: 'grid', gap: '1.5', mt: '2', p: '{spacing.2.5} {spacing.3}', lineHeight: 'normal' },
})

const Sign = styled('span', {
  base: { display: 'grid', placeItems: 'center', flex: 'none', w: '20px', h: '20px', mt: '1px', borderRadius: 'full' },
  variants: { tone: { dont: { bg: 'danger.soft', color: 'danger' }, do: { bg: 'success.soft', color: 'success' } } },
})

function Point({ tone, label, children }: { tone: 'danger' | 'success' | 'highlight'; label: string; children: ReactNode }) {
  return (
    <Box mt="3" pl="3" borderLeft="3px solid" borderLeftColor={tone}>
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
      <Point tone="success" label={t('plan.answer')}>
        {text(branch.answer)}
      </Point>
      <Point tone="highlight" label={t('plan.why')}>
        {text(branch.why)}
      </Point>
    </>
  )
}

function Opened({ branch, text, onPractise }: { branch: PlanBranch; text: Say; onPractise: () => void }) {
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
      <styled.details mt="2" fontSize="sm">
        <styled.summary minH="11" alignContent="center" color="fg.muted" cursor="pointer">
          {t('plan.coming')}
        </styled.summary>
        <styled.p m="0" lineHeight="normal">
          {text(branch.coming)}
        </styled.p>
      </styled.details>
      <Button variant="primary" minH="11" mt="3" onClick={onPractise}>
        {t('plan.practise')}
      </Button>
    </Box>
  )
}

function Shape({ shape, steps, label }: { shape: PlanShape; steps: string[]; label: string }) {
  const { t } = useTranslation()
  if (shape.pictures.length)
    return (
      <Pictures>
        {shape.pictures.map((picture, i) => {
          const lines = picture.steps.length ? picture.steps.map((step) => steps[step]) : [t(`flow.stage.${picture.stage}`)]
          return (
            <Picture key={picture.board.sfen}>
              <MiniBoard board={picture.board} label={lines.join(' ')} />
              <Line>
                <Count aria-hidden="true">{i + 1}</Count>
                <styled.span display="grid" gap="1">
                  {lines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </styled.span>
              </Line>
            </Picture>
          )
        })}
      </Pictures>
    )
  return (
    <Flex gap="3" align="flex-start" flexWrap="wrap" mb="2">
      <Box flex="1 1 180px" maxW="280px">
        <MiniBoard board={shape.whole} label={label} numbers={shape.numbered.map(({ squares }) => squares)} />
      </Box>
      <styled.ol flex="1 1 140px" display="grid" gap="1.5" m="0" p="0" listStyle="none">
        {shape.numbered.map(({ stage }, i) => (
          <li key={stage}>
            <Line>
              <Count aria-hidden="true">{i + 1}</Count>
              {t(`flow.stage.${stage}`)}
            </Line>
          </li>
        ))}
      </styled.ol>
    </Flex>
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

export function GamePlan({ plan, onPractise }: { plan: Plan; onPractise: (course: string, lead?: string[]) => void }) {
  const { t, i18n } = useTranslation()
  const text: Say = (value) => (i18n.language === 'ja' ? value.ja : value.en)
  const [open, setOpen] = useState<string | null>(null)
  const branch = plan.branches.find((entry) => entry.id === open)
  usePlanBoard(branch ?? plan.build, branch?.theirs, branch?.yours)
  const shape = useMemo(() => planShape(plan), [plan])
  const shapeWord = t('flow.shape')
  const seeWord = t('plan.see')
  const flow = useMemo(() => planFlow(plan, { shape: { ja: shapeWord, en: shapeWord }, see: { ja: seeWord, en: seeWord } }), [plan, shapeWord, seeWord])
  const mistakes: Mistake[] = plan.mistakes
  return (
    <styled.section mt="4" aria-label={t('plan.title')}>
      <styled.p m="0" lineHeight="normal">
        {text(plan.goal)}
      </styled.p>
      <Box mt="3" p="{spacing.3} {spacing.4}" borderRadius="lg" bg="warning.soft">
        <Label color="highlight">{t('plan.insight')}</Label>
        <styled.p m="0" fontFamily="mincho" fontWeight="heavy" fontSize="xl" lineHeight="snug">
          {text(plan.insight)}
        </styled.p>
      </Box>

      <Heading>{t('plan.build')}</Heading>
      <Shape shape={shape} steps={plan.build.steps.map(text)} label={shapeWord} />
      {shape.loose.length > 0 && (
        <styled.ul m="{spacing.2} 0 0" pl="5" fontSize="sm" lineHeight="normal">
          {shape.loose.map((step) => (
            <styled.li key={step} mb="1">
              {text(plan.build.steps[step])}
            </styled.li>
          ))}
        </styled.ul>
      )}
      {branch && (
        <Button size="sm" mt="2" onClick={() => setOpen(null)}>
          {t('plan.showShape')}
        </Button>
      )}

      <Heading>{t('plan.title')}</Heading>
      <Flex gap="{spacing.1} {spacing.4}" flexWrap="wrap" mb="1" color="fg.muted" fontSize="xs">
        <Stroke ink={THEIRS} dashed>
          {t('flow.legendTheirs')}
        </Stroke>
        <Stroke ink={YOURS}>{t('flow.legendYours')}</Stroke>
      </Flex>
      <Note mb="3">{t('flow.tap')}</Note>
      <FlowChart
        start={flow.start}
        nodes={flow.nodes}
        openId={branch ? nodeOfBranch(branch.id) : null}
        onOpen={(id) => {
          const next = branchOfNode(id)
          setOpen(next && next !== open ? next : null)
        }}
        detail={branch && <Opened branch={branch} text={text} onPractise={() => onPractise(branch.practise, branch.lead)} />}
      />

      <Heading>{t('plan.mistakes')}</Heading>
      <styled.ul m="0" p="0" listStyle="none">
        {mistakes.map((mistake) => (
          <Pair key={mistake.do.ja}>
            <Line>
              <Sign tone="dont" role="img" aria-label={t('flow.dont')}>
                <Icon name="close" size={13} />
              </Sign>
              <strong>{text(mistake.do)}</strong>
            </Line>
            {mistake.instead && (
              <Line>
                <Sign tone="do" role="img" aria-label={t('flow.instead')}>
                  <Icon name="check" size={13} />
                </Sign>
                <strong>{text(mistake.instead)}</strong>
              </Line>
            )}
            <styled.span pl="26px" color="fg.muted" fontSize="sm">
              {text(mistake.because)}
            </styled.span>
          </Pair>
        ))}
      </styled.ul>
    </styled.section>
  )
}
