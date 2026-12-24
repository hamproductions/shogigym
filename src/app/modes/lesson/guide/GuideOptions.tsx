import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Grid, styled } from 'styled-system/jsx'

export function GuideOptions({ children }: { children: ReactNode }) {
  const { t } = useTranslation()
  return (
    <styled.details color="fg.muted" fontSize="sm">
      <styled.summary cursor="pointer" minH="11" alignContent="center">
        {t('guide.options')}
      </styled.summary>
      <Grid gap="2">{children}</Grid>
    </styled.details>
  )
}
