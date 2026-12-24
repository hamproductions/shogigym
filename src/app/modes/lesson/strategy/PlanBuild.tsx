import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, Flex, styled } from 'styled-system/jsx'
import { Icon } from '@/app/icons'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import { planShape, type PlanShape } from '@/features/sheets/planFlow'
import { useText } from '@/features/sheets/useSheets'
import type { Plan } from '@/utils/plans'
import { usePlanBoard } from '../usePlanBoard'

const Heading = styled('h3', { base: { m: '{spacing.6} 0 {spacing.2}', fontFamily: 'mincho', fontWeight: 'heavy', fontSize: 'lg', lineHeight: 'tight' } })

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

/** The finished shape step by step, and what usually goes wrong with it. */
export function PlanBuild({ plan }: { plan: Plan }) {
  const { t } = useTranslation()
  const text = useText()
  usePlanBoard(plan.build)
  const shape = useMemo(() => planShape(plan), [plan])
  return (
    <styled.section mt="4" aria-label={t('plan.build')}>
      <Shape shape={shape} steps={plan.build.steps.map(text)} label={t('flow.shape')} />
      {shape.loose.length > 0 && (
        <styled.ul m="{spacing.2} 0 0" pl="5" fontSize="sm" lineHeight="normal">
          {shape.loose.map((step) => (
            <styled.li key={step} mb="1">
              {text(plan.build.steps[step])}
            </styled.li>
          ))}
        </styled.ul>
      )}

      <Heading>{t('plan.mistakes')}</Heading>
      <styled.ul m="0" p="0" listStyle="none">
        {plan.mistakes.map((mistake) => (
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
