import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, Flex, styled } from 'styled-system/jsx'
import { Icon } from '@/app/icons'
import { Button } from '@/app/ui/Button'
import type { Text } from '@/data/strategies'
import type { Plan, PlanBranch } from '@/utils/plans'
import { usePlanBoard } from './usePlanBoard'

const Node = styled('li', {
  base: {
    position: 'relative',
    pl: '9',
    pb: '4',
    _before: { content: '""', position: 'absolute', top: '7', bottom: '0', left: '13px', w: '2px', bg: 'border.strong' },
    '&:last-child': { pb: '0', _before: { display: 'none' } },
  },
})

const Marker = styled('span', {
  base: {
    position: 'absolute',
    left: '0',
    top: '0',
    display: 'grid',
    placeItems: 'center',
    w: '28px',
    h: '28px',
    borderRadius: 'full',
    bg: 'surface.3',
    fontWeight: 'bold',
    fontSize: 'sm',
  },
})

const Heading = styled('h3', { base: { m: '0 0 {spacing.2}', minH: '28px', display: 'flex', alignItems: 'center', fontSize: 'md', fontWeight: 'bold' } })

const Sign = styled('button', {
  base: {
    display: 'flex',
    alignItems: 'center',
    gap: '2',
    w: '100%',
    minH: '11',
    p: '{spacing.2.5} {spacing.3}',
    textAlign: 'left',
    lineHeight: 'snug',
    _hover: { bg: 'card.hover' },
  },
})

const Option = styled('li', {
  base: { layerStyle: 'card', mt: '2', scrollMarginTop: '3', overflow: 'hidden', '&[data-open]': { boxShadow: 'inset 0 0 0 2px {colors.accent}' } },
})

const Label = styled('span', { base: { display: 'block', mb: '0.5', fontSize: 'xs', fontWeight: 'bold' } })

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

export function BranchPoints({ branch, text }: { branch: PlanBranch; text: (value: Text) => string }) {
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

export function GamePlan({ plan, onPractise }: { plan: Plan; onPractise: (course: string, lead?: string[]) => void }) {
  const { t, i18n } = useTranslation()
  const text = (value: Text) => (i18n.language === 'ja' ? value.ja : value.en)
  const [open, setOpen] = useState<string | null>(null)
  const branch = plan.branches.find((entry) => entry.id === open)
  const openRef = useRef<HTMLLIElement>(null)
  useEffect(() => {
    openRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })
  }, [open])
  usePlanBoard(branch ?? plan.build, branch?.theirs, branch?.yours)
  return (
    <styled.section mt="4" aria-label={t('plan.title')}>
      <styled.p m="0" fontFamily="mincho" fontWeight="heavy" fontSize="lg" lineHeight="normal">
        {text(plan.goal)}
      </styled.p>
      <Box my="4" p="3" borderRadius="lg" bg="warning.soft">
        <Label color="highlight">{t('plan.insight')}</Label>
        <styled.p m="0" lineHeight="normal">
          {text(plan.insight)}
        </styled.p>
      </Box>
      <styled.ol m="0" p="0" listStyle="none">
        <Node>
          <Marker aria-hidden="true">1</Marker>
          <Heading>{t('plan.build')}</Heading>
          <styled.ol m="0" pl="5" lineHeight="normal">
            {plan.build.steps.map((step) => (
              <styled.li key={step.ja} mb="1">
                {text(step)}
              </styled.li>
            ))}
          </styled.ol>
          {branch && (
            <Button size="sm" mt="2" onClick={() => setOpen(null)}>
              {t('plan.showShape')}
            </Button>
          )}
        </Node>
        <Node>
          <Marker aria-hidden="true">2</Marker>
          <Heading>{t('plan.see')}</Heading>
          <styled.ul m="0" p="0" listStyle="none">
            {plan.branches.map((entry) => {
              const shown = entry.id === open
              return (
                <Option key={entry.id} ref={shown ? openRef : undefined} data-open={shown || undefined}>
                  <Sign aria-expanded={shown} onClick={() => setOpen(shown ? null : entry.id)}>
                    <Box flex="1" minW="0">
                      <styled.strong display="block">{text(entry.see)}</styled.strong>
                      <styled.span color="fg.muted" fontSize="sm">
                        {text(entry.name)}
                      </styled.span>
                    </Box>
                    <styled.span transform={shown ? 'rotate(180deg)' : undefined} transition="transform {durations.fast}">
                      <Icon name="chevronDown" size={18} />
                    </styled.span>
                  </Sign>
                  {shown && (
                    <Box p="{spacing.0} {spacing.3} {spacing.3}">
                      <BranchPoints branch={entry} text={text} />
                      <Flex align="center" justify="space-between" gap="3" mt="3" flexWrap="wrap">
                        <styled.span color="fg.muted" fontSize="xs">
                          {t(entry.theirs.length ? 'plan.arrows' : 'plan.yourArrows')}
                        </styled.span>
                        <Button size="sm" variant="primary" onClick={() => onPractise(entry.practise, entry.lead)}>
                          {t('plan.practise')}
                        </Button>
                      </Flex>
                    </Box>
                  )}
                </Option>
              )
            })}
          </styled.ul>
        </Node>
        <Node>
          <Marker aria-hidden="true">3</Marker>
          <Heading>{t('plan.mistakes')}</Heading>
          <styled.ul m="0" p="0" listStyle="none">
            {plan.mistakes.map((mistake) => (
              <styled.li key={mistake.do.ja} mb="2" lineHeight="normal">
                <strong>{text(mistake.do)}</strong>
                <styled.span display="block" color="fg.muted" fontSize="sm">
                  {text(mistake.because)}
                </styled.span>
              </styled.li>
            ))}
          </styled.ul>
        </Node>
      </styled.ol>
    </styled.section>
  )
}
