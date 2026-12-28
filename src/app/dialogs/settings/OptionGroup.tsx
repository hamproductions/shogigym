import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Disclosure } from '@/app/ui/Disclosure'
import { Text } from '@/components/ui'
import { OptionButton, OptionGrid, OptionPreview } from '../previews.styles'

export function OptionGroup({
  label,
  options,
  value,
  onChange,
  kind: chosen,
  compact,
  fallback,
  children,
}: {
  label: string
  options: { key: string; label: string; preview?: ReactNode }[]
  value: string
  onChange: (key: string) => void
  kind?: 'finish' | 'room' | 'preset'
  compact?: boolean
  fallback?: string
  children?: ReactNode
}) {
  const { t } = useTranslation()
  const byLabel = label === t('settings.typeface') ? 'typeface' : label === t('settings.type') || label === t('settings.guideStyle') ? 'type' : 'plain'
  const kind = chosen ?? byLabel
  const choices = (
    <section role="group" aria-label={label}>
      {!compact && (
        <Text tone="muted" size="sm" mt="3" mx="0" mb="2">
          {label}
        </Text>
      )}
      <OptionGrid kind={kind}>
        {options.map((option) => (
          <OptionButton type="button" key={option.key} kind={kind} aria-pressed={value === option.key} onClick={() => onChange(option.key)}>
            {option.preview && <OptionPreview kind={kind}>{option.preview}</OptionPreview>}
            <span>{option.label}</span>
          </OptionButton>
        ))}
      </OptionGrid>
      {children}
    </section>
  )
  if (!compact) return choices
  return (
    <Disclosure title={label} value={options.find((option) => option.key === value)?.label ?? fallback}>
      {choices}
    </Disclosure>
  )
}
