import { useTranslation } from 'react-i18next'

export function useShortDate() {
  const { i18n } = useTranslation()
  return (day: string) =>
    new Date(`${day}T12:00`).toLocaleDateString(i18n.language === 'ja' ? 'ja-JP' : 'en-GB', {
      month: i18n.language === 'ja' ? 'numeric' : 'short',
      day: 'numeric',
    })
}
