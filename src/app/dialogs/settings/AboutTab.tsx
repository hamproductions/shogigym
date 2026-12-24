import { useTranslation } from 'react-i18next'
import { styled, Wrap } from 'styled-system/jsx'
import { Text } from '@/components/ui'
import { VERSION } from '@/utils/version'

export function AboutTab() {
  const { t } = useTranslation()
  return (
    <section>
      <styled.h3 display="flex" flexWrap="wrap" alignItems="baseline" gap="2">
        Shogi Gym 将棋ジム{' '}
        <Text as="span" tone="muted" fontSize="0.85em">
          v{VERSION}
        </Text>
      </styled.h3>
      <Text tone="muted" size="sm" my="1em">
        {t('settings.aboutDescription')}
      </Text>
      <Wrap gap="3" align="center">
        <a href="https://github.com/hamproductions/shogigym" target="_blank" rel="noreferrer">
          {t('settings.repository')}
        </a>
        <a href="https://github.com/hamproductions/shogigym/blob/main/CHANGELOG.md" target="_blank" rel="noreferrer">
          {t('settings.changelog')}
        </a>
        <a href="https://github.com/hamproductions/shogigym#sources-and-licenses" target="_blank" rel="noreferrer">
          {t('settings.credits')}
        </a>
      </Wrap>
    </section>
  )
}
