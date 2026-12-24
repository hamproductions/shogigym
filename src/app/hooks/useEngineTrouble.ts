import { useTranslation } from 'react-i18next'
import { restartEngine, useEngineStatus, useEngineSupported } from '@/utils/engine'
import { reloadBringsAi, reloadForAi } from '@/utils/isolation'
import { useWaited } from './useWaited'

export type Trouble = { text: string; action?: string; run?: () => void }

const TAKES_OVER_WITHIN = 6000
const SLOW = 4000

export function useEngineTrouble(): Trouble | null {
  const { t } = useTranslation()
  const supported = useEngineSupported()
  const { error } = useEngineStatus()
  const reload = !supported && reloadBringsAi()
  const late = useWaited(TAKES_OVER_WITHIN, reload)
  if (reload) return late ? { text: t('robust.engine.notReady'), action: t('robust.reload'), run: reloadForAi } : null
  if (!supported) return { text: t('robust.engine.unsupported') }
  if (!error) return null
  const missing = t('engine.noEvalFile')
  return { text: error === missing ? missing : t('robust.engine.failed'), action: t('tsume.tryAgain'), run: restartEngine }
}

type Need = { needed: boolean; waiting: boolean; easier?: () => void }

export function useAiTrouble({ needed, waiting, easier }: Need): Trouble | null {
  const { t } = useTranslation()
  const supported = useEngineSupported()
  const { loading } = useEngineStatus()
  const trouble = useEngineTrouble()
  const slow = useWaited(SLOW, needed && waiting && loading)
  if (!needed) return null
  if (trouble && !trouble.run && !supported && easier) return { text: t('robust.engine.strongOpponent'), action: t('robust.engine.easier'), run: easier }
  return trouble ?? (slow ? { text: t('robust.engine.slow') } : null)
}
