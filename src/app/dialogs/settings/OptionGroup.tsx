import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Text } from '@/components/ui'
import { OptionButton, OptionGrid, OptionPreview } from '../previews.styles'

export function OptionGroup({
  label,
  options,
  value,
  onChange,
  kind: chosen,
}: {
  label: string
  options: { key: string; label: string; preview?: ReactNode }[]
  value: string
  onChange: (key: string) => void
  kind?: 'finish' | 'room'
}) {
  const { t } = useTranslation()
  const byLabel = label === t('settings.typeface') ? 'typeface' : label === t('settings.type') || label === t('settings.guideStyle') ? 'type' : 'plain'
  const kind = chosen ?? byLabel
  return (
    <section role="group" aria-label={label}>
      <Text tone="muted" size="sm" mt="3" mx="0" mb="2">
        {label}
      </Text>
      <OptionGrid kind={kind}>
        {options.map((option) => (
          <OptionButton type="button" key={option.key} kind={kind} aria-pressed={value === option.key} onClick={() => onChange(option.key)}>
            {option.preview && <OptionPreview kind={kind}>{option.preview}</OptionPreview>}
            <span>{option.label}</span>
          </OptionButton>
        ))}
      </OptionGrid>
    </section>
  )
}
