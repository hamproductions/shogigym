import { useTranslation } from 'react-i18next'
import { Flex, Grid, styled } from 'styled-system/jsx'
import { Icon } from '@/app/icons'
import { Button } from '@/app/ui/Button'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import { branchBoards } from '@/features/sheets/planFlow'
import { useText } from '@/features/sheets/useSheets'
import type { PlanBranch } from '@/utils/plans'
import type { BranchQuiz } from './useBranchCard'

const Choice = styled('button', {
  base: {
    layerStyle: 'card',
    display: 'flex',
    flexDirection: 'column',
    gap: '1',
    minW: '0',
    minH: '11',
    p: '1.5',
    color: 'inherit',
    font: 'inherit',
    fontSize: 'xs',
    fontWeight: 'bold',
    lineHeight: 'tight',
    textAlign: 'center',
    _hover: { bg: 'card.hover' },
    _disabled: { opacity: '0.45' },
    '&[data-right]': { boxShadow: 'inset 0 0 0 2px {colors.success}' },
  },
})

const CAMP = { sente: [9, 1, 1, 5], gote: [9, 5, 1, 9] } as const

function pictureOf(branch: PlanBranch) {
  const { sfen, side } = branch
  return branchBoards(branch).sign ?? { sfen, flip: side === 'gote', crop: [...CAMP[side]] as [number, number, number, number] }
}

const TALL = 1.2
const SQUARE = 1.1

/** Every picture takes the same room, so the board above never moves. */
function Picture({ branch, label }: { branch: PlanBranch; label: string }) {
  const board = pictureOf(branch)
  const [left, top, right, bottom] = board.crop ?? [9, 1, 1, 9]
  const shape = (Math.abs(left - right) + 1) / ((Math.abs(top - bottom) + 1) * SQUARE)
  return (
    <Grid w="100%" aspectRatio={1 / TALL} placeItems="center">
      <styled.span display="block" style={{ width: `${Math.min(1, TALL * shape) * 100}%` }}>
        <MiniBoard board={board} label={label} />
      </styled.span>
    </Grid>
  )
}

export type BranchAnswersProps = { quiz: BranchQuiz; nextLabel: string; onNext: () => void; place?: string }

function Pictures({ quiz }: { quiz: BranchQuiz }) {
  const say = useText()
  const { card, phase, wrong } = quiz
  if (!card) return null
  return (
    <Grid
      gridTemplateColumns={`repeat(${card.choices.length}, minmax(0, 1fr))`}
      gap="2"
      gridArea="1/1"
      visibility={phase === 'running' || phase === 'done' ? 'hidden' : undefined}
    >
      {card.choices.map((branch) => (
        <Choice
          key={branch.id}
          type="button"
          disabled={wrong.includes(branch.id)}
          data-right={(phase !== 'naming' && branch === card.branch) || undefined}
          onClick={() => quiz.name(branch.id)}
        >
          <Picture branch={branch} label={say(branch.see)} />
          <styled.span flex="1" minH="7" alignContent="center">
            {say(branch.name)}
          </styled.span>
        </Choice>
      ))}
    </Grid>
  )
}

function Buttons({ quiz, nextLabel, onNext }: BranchAnswersProps) {
  const { t } = useTranslation()
  if (quiz.phase === 'done')
    return (
      <Button variant="primary" flex="1" minH="12" onClick={onNext}>
        {nextLabel}
      </Button>
    )
  const [label, run] = quiz.skip
    ? (['which.skip', quiz.skip] as const)
    : quiz.replay
      ? (['which.replay', quiz.replay] as const)
      : (['which.show', quiz.show] as const)
  return run ? (
    <Button flex="1" minH="11" onClick={run}>
      {t(label)}
    </Button>
  ) : null
}

/** One line, the pictures of the chart, one button. The height never changes. */
export function BranchAnswers(props: BranchAnswersProps) {
  const { quiz, place } = props
  return (
    <Grid gap="2" w="100%">
      <Flex align="center" gap="2" minH="14" role="status">
        {quiz.phase === 'done' && (
          <styled.span flex="none" color="success">
            <Icon name="check" size={22} />
          </styled.span>
        )}
        <styled.div flex="1" minW="0">
          <styled.strong display="block" fontFamily="mincho" fontWeight="heavy" fontSize="lg" lineHeight="snug" wordBreak="auto-phrase">
            {quiz.text}
          </styled.strong>
        </styled.div>
        {place && (
          <styled.span alignSelf="flex-start" color="fg.muted" fontSize="xs" fontVariantNumeric="tabular-nums" whiteSpace="nowrap">
            {place}
          </styled.span>
        )}
      </Flex>
      <Grid>
        <Pictures quiz={quiz} />
        {quiz.why && (
          <styled.p gridArea="1/1" m="0" p="3" borderRadius="md" bg="success.soft" lineHeight="normal">
            {quiz.why}
          </styled.p>
        )}
      </Grid>
      <Flex gap="2" minH="12">
        <Buttons {...props} />
      </Flex>
    </Grid>
  )
}

const Strip = styled('div', {
  base: { w: '100%', p: '{spacing.2} {spacing.2.5}', borderRadius: 'lg', bg: 'overlay', boxShadow: 'inset 0 0 0 1px {colors.border}' },
})

/** On the phone the pictures lie under the board. */
export const BranchStrip = (props: BranchAnswersProps) => (
  <Strip>
    <BranchAnswers {...props} />
  </Strip>
)
