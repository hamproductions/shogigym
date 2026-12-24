import { useTranslation } from 'react-i18next'
import { Flex, Grid, styled } from 'styled-system/jsx'
import { Icon } from '@/app/icons'
import type { Week } from './week'

const Day = styled('li', { base: { display: 'grid', justifyItems: 'center', gap: '1', color: 'fg.muted', fontSize: 'xs' } })

const Dot = styled('span', {
  base: { display: 'grid', placeItems: 'center', w: '32px', h: '32px', borderRadius: 'full', border: '1px solid {colors.border.strong}' },
  variants: { practised: { true: { bg: 'success.fill', borderColor: 'success.fill', color: 'onFill' }, false: {} } },
})

const Figure = styled('strong', { base: { fontFamily: 'mincho', fontSize: '2xl', lineHeight: 'tight', fontVariantNumeric: 'tabular-nums' } })

export function WeekSummary({ week }: { week: Week }) {
  const { t, i18n } = useTranslation()
  const short = new Intl.DateTimeFormat(i18n.language, { weekday: 'short' })
  const long = new Intl.DateTimeFormat(i18n.language, { weekday: 'long' })
  const { kind, ...numbers } = week.progress
  const figures = [
    { key: 'daysPractised', value: week.practised },
    { key: 'matesSolved', value: week.mates.length },
    { key: 'tacticsPractised', value: week.tactics },
    { key: 'chaptersFinished', value: week.chapters },
  ].filter(({ value }) => value > 0)
  return (
    <Grid layerStyle="card" gap="4" mt="2" p="4">
      <styled.ul display="grid" gridTemplateColumns="repeat(7, 1fr)" m="0" p="0" listStyle="none">
        {week.days.map(({ date, practised }) => (
          <Day key={date.getTime()} aria-label={t(practised ? 'notebook.dayPractised' : 'notebook.dayOff', { day: long.format(date) })}>
            <Dot practised={practised}>{practised && <Icon name="check" size={18} />}</Dot>
            <span aria-hidden="true">{short.format(date)}</span>
          </Day>
        ))}
      </styled.ul>
      <Flex gap="5" rowGap="3" flexWrap="wrap">
        {figures.map(({ key, value }) => (
          <Grid key={key} gap="0">
            <Figure>{value}</Figure>
            <styled.span color="fg.muted" fontSize="xs">
              {t(`notebook.${key}`, { count: value })}
            </styled.span>
          </Grid>
        ))}
      </Flex>
      <styled.p m="0" fontSize="sm" lineHeight="normal">
        {t(`notebook.progress.${kind}`, numbers)}
      </styled.p>
    </Grid>
  )
}
