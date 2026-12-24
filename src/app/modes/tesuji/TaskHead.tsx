import { useTranslation } from 'react-i18next'
import { Flex, styled } from 'styled-system/jsx'
import { useSettings } from '@/appearance/settings'
import { allSwaps } from './firstTricks'
import { tactics } from './progress'
import type { TesujiState } from './state'
import { placeText } from './words'

const Dot = styled('span', {
  base: {
    w: '2',
    h: '2',
    borderRadius: '50%',
    bg: 'border.strong',
    '&[data-done]': { bg: 'success' },
    '&[data-here]': { outline: '2px solid {colors.accent}', outlineOffset: '2px' },
  },
})

const MOST_DOTS = 6

/** The boards of this row that are solved. A trick played again starts with an empty row. */
function solvedRow({ place, swap, status, guided }: TesujiState) {
  const { at, total } = swap ?? place!
  const { clean } = tactics()
  const row = place ? (place.step === 'picture' ? [] : place.trick[place.step]) : allSwaps().slice(0, total)
  return row.map(({ id }, i) => (i + 1 === at && status === 'right') || (guided || swap ? clean.includes(id) : i + 1 < at))
}

/** Where the learner is: the name of the exercise and one dot per position. */
export function TaskHead({ drill }: { drill: TesujiState }) {
  const { t } = useTranslation()
  const { lang } = useSettings()
  const { at, total, again } = drill.swap ?? drill.place ?? { at: 0, total: 0, again: false }
  const dots = !again && total <= MOST_DOTS && at > 0
  return (
    <Flex align="center" justify="space-between" gap="3" wrap="wrap" _narrow={{ order: '-3' }}>
      <styled.span fontSize="sm" fontWeight="bold" color="fg.muted">
        {placeText(drill, { t, lang })}
      </styled.span>
      {dots && (
        <Flex gap="2" pr="1" aria-hidden="true">
          {solvedRow(drill).map((solved, i) => (
            <Dot key={i} data-here={i + 1 === at || undefined} data-done={solved || undefined} />
          ))}
        </Flex>
      )}
    </Flex>
  )
}
