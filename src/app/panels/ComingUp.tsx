import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { useSettings } from '@/appearance/settings'
import { useSession } from '@/app/hooks/session'
import { BranchPoints } from '@/app/modes/lesson/GamePlan'
import type { Text } from '@/data/strategies'
import { formationTagsAt, useFormationRules } from '@/utils/formationTags'
import { branchFor, planFor, usePlan } from '@/utils/plans'

const OPENING_PLIES = 60

export function ComingUp() {
  const { t, i18n } = useTranslation()
  const { sfens, game, cursor, userSide } = useSession()
  const { mainStrategy } = useSettings()
  useFormationRules()
  const tags = formationTagsAt(sfens, game.moves, cursor, game.detectionPreset)
  const [mine, theirs] = userSide === 'sente' ? tags : [tags[1], tags[0]]
  const played = useMemo(() => sfens.slice(0, cursor + 1), [sfens, cursor])
  const page = useMemo(() => planFor(mine, played, userSide, mainStrategy), [mine, played, userSide, mainStrategy])
  const plan = usePlan(page)
  const branch = useMemo(
    () => (plan && cursor <= OPENING_PLIES ? branchFor(plan, theirs, played, userSide) : undefined),
    [plan, theirs, played, cursor, userSide],
  )
  if (!plan || cursor > OPENING_PLIES) return null
  const text = (value: Text) => (i18n.language === 'ja' ? value.ja : value.en)
  return (
    <styled.details layerStyle="card" mb="4" p="3" open>
      <styled.summary cursor="pointer" fontWeight="bold">
        {branch ? t('plan.comingNamed', { name: text(branch.name) }) : t('plan.yours')}
      </styled.summary>
      {branch ? (
        <BranchPoints branch={branch} text={text} />
      ) : (
        <>
          <styled.p m="{spacing.2} 0 0" lineHeight="normal">
            {text(plan.goal)}
          </styled.p>
          <styled.p m="{spacing.3} 0 {spacing.1}" color="fg.muted" fontSize="xs" fontWeight="bold">
            {t('plan.watchFor')}
          </styled.p>
          <styled.ul m="0" pl="5" fontSize="sm" lineHeight="normal">
            {plan.branches
              .filter((entry) => entry.detect.length || entry.sign)
              .map((entry) => (
                <li key={entry.id}>{text(entry.see)}</li>
              ))}
          </styled.ul>
        </>
      )}
    </styled.details>
  )
}
