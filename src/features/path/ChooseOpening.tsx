import { useTranslation } from 'react-i18next'
import { Grid } from 'styled-system/jsx'
import { OpeningChoice } from '@/app/modes/welcome/OpeningChoice'
import { PickerIntro, PickerTitle } from '@/app/modes/lesson/lesson.styles'

export function ChooseOpening({ onPick }: { onPick: (main: string) => void }) {
  const { t } = useTranslation()
  return (
    <>
      <PickerTitle>{t('path.choose.title')}</PickerTitle>
      <PickerIntro data-spaced>{t('path.choose.help')}</PickerIntro>
      <Grid gap="2.5" mt="3">
        <OpeningChoice onPick={onPick} />
      </Grid>
    </>
  )
}
