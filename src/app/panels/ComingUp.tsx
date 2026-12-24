import { useTranslation } from 'react-i18next'
import { Box, Flex, styled } from 'styled-system/jsx'
import { BranchPoints } from '@/app/modes/lesson/GamePlan'
import type { Text } from '@/data/strategies'
import { BranchPair } from '@/features/sheets/BranchPair'
import { ShapePicture } from '@/features/sheets/ShapePicture'
import type { Plan } from '@/utils/plans'
import { useLivePlan } from './useLivePlan'

type Say = (value: Text) => string

function Signs({ plan, text }: { plan: Plan; text: Say }) {
  const signs = plan.branches.filter((entry) => entry.detect.length || entry.sign)
  return (
    <styled.ul m="0" pl="5" fontSize="sm" lineHeight="normal">
      {signs.map((entry) => (
        <li key={entry.id}>{text(entry.see)}</li>
      ))}
    </styled.ul>
  )
}

function Start({ plan, text }: { plan: Plan; text: Say }) {
  const { t } = useTranslation()
  return (
    <>
      <Flex gap="3" align="flex-start" mt="2">
        <Box flex="none" w="132px">
          <ShapePicture plan={plan} />
        </Box>
        <styled.p flex="1" minW="0" m="0" lineHeight="normal">
          {text(plan.goal)}
        </styled.p>
      </Flex>
      <styled.p m="{spacing.3} 0 {spacing.1}" color="fg.muted" fontSize="xs" fontWeight="bold">
        {t('plan.watchFor')}
      </styled.p>
      <Signs plan={plan} text={text} />
    </>
  )
}

export function ComingUp() {
  const { t, i18n } = useTranslation()
  const { plan, branch, quiet, opening } = useLivePlan()
  if (!plan || !opening) return null
  const text: Say = (value) => (i18n.language === 'ja' ? value.ja : value.en)
  const shown = branch ?? quiet
  return (
    <styled.details layerStyle="card" mb="4" p="3" open>
      <styled.summary minH="11" alignContent="center" cursor="pointer" fontWeight="bold">
        {branch ? t('plan.comingNamed', { name: text(branch.name) }) : t(quiet ? 'flow.noAttack' : 'plan.yours')}
      </styled.summary>
      {shown ? (
        <>
          <BranchPair branch={shown} />
          <BranchPoints branch={shown} text={text} />
        </>
      ) : (
        <Start plan={plan} text={text} />
      )}
      {quiet && (
        <styled.details mt="3" fontSize="sm">
          <styled.summary minH="11" alignContent="center" cursor="pointer" color="fg.muted">
            {t('plan.watchFor')}
          </styled.summary>
          <Signs plan={plan} text={text} />
        </styled.details>
      )}
    </styled.details>
  )
}
