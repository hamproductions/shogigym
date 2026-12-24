import { useTranslation } from 'react-i18next'
import { Box, Flex, Grid, styled } from 'styled-system/jsx'
import { KomaFace } from '@/app/ui/KomaFace'
import type { Taken } from './outcome'

type SlotsProps = { name: string; marks: string[]; goal: number; size?: number }

export function TakenSlots({ name, marks, goal, size = 26 }: SlotsProps) {
  const { t } = useTranslation()
  return (
    <Flex as="span" role="img" aria-label={t('smallGames.take.tally', { name, count: marks.length, goal })} flex="none" gap="1">
      {Array.from({ length: goal }, (_, i) =>
        marks[i] ? (
          <KomaFace key={i} mark={marks[i]} size={size} />
        ) : (
          <Box
            key={i}
            as="span"
            display="block"
            borderWidth="1.5px"
            borderStyle="dashed"
            borderColor="fg.subtle"
            borderRadius="sm"
            style={{ width: size, height: size * 1.13 }}
          />
        ),
      )}
    </Flex>
  )
}

export function TakenTally({ taken, goal }: { taken: Taken; goal: number }) {
  const { t } = useTranslation()
  const sides = [
    { name: t('app.you'), marks: taken.yours },
    { name: t('app.opponent'), marks: taken.theirs },
  ]
  return (
    <Grid gridTemplateColumns="max-content 1fr" alignItems="center" columnGap="3" rowGap="1.5" mt="3">
      {sides.map(({ name, marks }) => (
        <Box key={name} display="contents">
          <styled.span fontSize="sm">{name}</styled.span>
          <TakenSlots name={name} marks={marks} goal={goal} />
        </Box>
      ))}
    </Grid>
  )
}
