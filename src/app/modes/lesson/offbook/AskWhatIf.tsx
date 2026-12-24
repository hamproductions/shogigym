import { useTranslation } from 'react-i18next'
import { useSession } from '@/app/hooks/session'
import { Muted } from '@/app/panels/panels.styles'
import { useEngineSupported } from '@/utils/engine'
import { engineReady } from '@/utils/shogi'

export function AskWhatIf() {
  const { t } = useTranslation()
  const { liveSfen, cursor } = useSession()
  const supported = useEngineSupported()
  if (cursor > 1 || !supported || !engineReady(liveSfen)) return null
  return <Muted m="{spacing.2} 0 0">{t('offBook.ask')}</Muted>
}
