import { useMemo } from 'react'
import { useSettings } from '@/appearance/settings'
import { useSession } from '@/app/hooks/session'
import { formationTagsAt, useFormationRules } from '@/utils/formationTags'
import { branchFor, planFor, quietFor, usePlanState } from '@/utils/plans'

const OPENING_PLIES = 60
const SETTLED_PLIES = 10

export function useLivePlan() {
  const { sfens, game, cursor, userSide } = useSession()
  const { mainStrategy } = useSettings()
  useFormationRules()
  const tags = formationTagsAt(sfens, game.moves, cursor, game.detectionPreset)
  const [mine, theirs] = userSide === 'sente' ? tags : [tags[1], tags[0]]
  const played = useMemo(() => sfens.slice(0, cursor + 1), [sfens, cursor])
  const page = useMemo(() => planFor(mine, played, userSide, mainStrategy), [mine, played, userSide, mainStrategy])
  const { plan, failed, retry } = usePlanState(page)
  const opening = cursor <= OPENING_PLIES
  const branch = useMemo(() => (plan && opening ? branchFor(plan, theirs, played, userSide) : undefined), [plan, theirs, played, opening, userSide])
  const settled = opening && !branch && cursor >= SETTLED_PLIES
  const quiet = useMemo(() => (plan && settled ? quietFor(plan, played.at(-1)!, userSide) : undefined), [plan, settled, played, userSide])
  return { page, plan, failed, retry, branch, quiet, opening }
}
