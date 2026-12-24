import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'

const PHONE = ['apple', 'android'] as const
const ALL = [...PHONE, 'computer'] as const

export function InstallHelp({ compact }: { compact: boolean }) {
  const { t } = useTranslation()
  return (
    <styled.ul display="grid" gap="3" m="{spacing.0} {spacing.0} {spacing.4}" p="0" listStyle="none" lineHeight="normal">
      {(compact ? PHONE : ALL).map((device) => (
        <li key={device}>{t(`menus.install.${device}`)}</li>
      ))}
    </styled.ul>
  )
}
