import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Box } from 'styled-system/jsx'
import type { Level } from '@/app/types'
import { useSettings } from '@/appearance/settings'
import { mainStrategies } from '@/data/strategies'
import { chooseOpening } from '@/features/path/openingChoice'
import { Dialog, DialogHeader } from '@/app/ui/Dialog'
import { Segmented } from '@/app/ui/Segmented'
import { Select } from '@/app/ui/Select'
import { Text } from '@/components/ui'
import { touchSize } from '@/app/modes/welcome/card.styles'
import { WelcomeChoice, WelcomeChoices, WelcomeHint, WelcomeLabel } from './welcome.styles'

function Choice({ primary, title, hint, onClick }: { primary?: boolean; title: ReactNode; hint: ReactNode; onClick: () => void }) {
  return (
    <WelcomeChoice primary={primary} onClick={onClick}>
      <strong>{title}</strong>
      <WelcomeHint primary={primary}>{hint}</WelcomeHint>
    </WelcomeChoice>
  )
}

type WelcomeProps = {
  level: Level
  onPreviewLevel: (level: Level) => void
  onTrain: () => void
  onLearnRules: () => void
  onLearnBasics: () => void
  onPlayAi: () => void
  onTsume: () => void
  onLookAround: () => void
  onClose?: () => void
}

export function WelcomeDialog({ level, onPreviewLevel, onTrain, onLearnRules, onLearnBasics, onPlayAi, onTsume, onLookAround, onClose }: WelcomeProps) {
  const { t } = useTranslation()
  const { mainStrategy, lang } = useSettings()
  const close = onClose ?? onLookAround
  return (
    <Dialog label={t('welcome.guideTitle')} w="min(480px, 100%)" onBackdrop={close}>
      <DialogHeader title={t('welcome.guideTitle')} closeLabel={t('welcome.close')} onClose={close} />
      <Box mb="3">
        <WelcomeLabel aria-hidden="true">{t('welcome.level')}</WelcomeLabel>
        <Segmented
          className={touchSize}
          label={t('welcome.level')}
          value={level}
          options={[
            { v: 'new', t: t('welcome.levelNew') },
            { v: 'rules', t: t('welcome.levelRules') },
          ]}
          onChange={onPreviewLevel}
        />
      </Box>
      {level === 'rules' && (
        <Box mb="3">
          <WelcomeLabel aria-hidden="true">{t('welcome.yourOpening')}</WelcomeLabel>
          <Select
            className={touchSize}
            label={t('welcome.yourOpening')}
            value={mainStrategy}
            options={mainStrategies().map((strategy) => ({ value: strategy.id, label: lang === 'ja' ? strategy.ja : strategy.en }))}
            onChange={chooseOpening}
          />
        </Box>
      )}
      <WelcomeChoices>
        <Choice primary title={t('welcome.train')} hint={t('welcome.trainHelp')} onClick={onTrain} />
        <Choice title={t('welcome.rules')} hint={t('welcome.rulesHelp')} onClick={onLearnRules} />
        <Choice title={t('welcome.strategy')} hint={t('welcome.strategyHelp')} onClick={onLearnBasics} />
        <Choice title={t('welcome.playAi')} hint={t('welcome.playAiHelp')} onClick={onPlayAi} />
        <Choice title={t('welcome.mate')} hint={t('welcome.mateHelp')} onClick={onTsume} />
        <Choice title={t('welcome.look')} hint={t('welcome.lookHelp')} onClick={onLookAround} />
      </WelcomeChoices>
      <Text tone="muted" size="sm" m="0" lineHeight="normal">
        {t('welcome.settingsNote')}
      </Text>
    </Dialog>
  )
}
