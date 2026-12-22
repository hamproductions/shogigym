import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import type { Watch } from '@/app/modes/view/useWatch'
import { STRENGTH, useSettings, type AiStrength } from '@/appearance/settings'
import { Select } from '@/app/ui/Select'
import { FAMILIES, STRATEGIES } from '@/data/strategies'
import { hasStrategyCourses } from '@/utils/book'
import { watchSelect } from './mode-bar.styles'

export function WatchOptions({ watch }: { watch: Watch }) {
  const { t } = useTranslation()
  const ja = useSettings().lang === 'ja'
  return (
    <>
      {watch.bots.map((strength, index) => (
        <styled.div
          key={index}
          display="flex"
          alignItems="center"
          gap="1"
          color="fg.muted"
          fontSize="xs"
          css={{ '& + &': { mt: '3' } }}
          role="group"
          aria-label={watch.name(index)}
        >
          <span>
            {watch.name(index)}
            {watch.side(index) && ` · ${t(`common.${watch.side(index)}`)}`}
          </span>
          <Select
            className={watchSelect}
            portal={false}
            label={t('watch.difficulty', { bot: watch.name(index) })}
            value={strength}
            options={(Object.entries(STRENGTH) as [AiStrength, (typeof STRENGTH)[AiStrength]][]).map(([id, level]) => ({ value: id, label: level.label }))}
            onChange={(value) => watch.setBot(index, value as AiStrength)}
          />
          <Select
            className={watchSelect}
            portal={false}
            label={t('watch.strategy', { bot: watch.name(index) })}
            value={watch.strategies[index]}
            options={[
              { value: 'random', label: t('app.randomStrategy') },
              { value: '', label: t('app.noStrategy') },
            ]}
            groups={Object.entries(FAMILIES).flatMap(([family, label]) => {
              const choices = STRATEGIES.filter(
                (strategy) => strategy.family === family && (hasStrategyCourses(strategy.id, 'sente') || hasStrategyCourses(strategy.id, 'gote')),
              )
              return choices.length
                ? [{ label: ja ? label.ja : label.en, options: choices.map((strategy) => ({ value: strategy.id, label: ja ? strategy.ja : strategy.en })) }]
                : []
            })}
            onChange={(value) => watch.setStrategy(index, value)}
          />
        </styled.div>
      ))}
    </>
  )
}
