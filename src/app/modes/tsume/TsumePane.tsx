import { useTranslation } from 'react-i18next'
import { Flex, styled, Wrap } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import { hintsLeft } from './hints'
import { MateList } from './MateList'
import { isDone } from './state'
import { TsumeStatus } from './TsumeStatus'
import type { Tsume, TsumeState } from './useTsume'
import { seconds } from './seconds'
import { Button } from '@/app/ui/Button'
import { Checkbox } from '@/components/ui'
import { MateRoundButton } from '@/features/is-it-mate/MateRoundOffer'
import { AddToSheet } from '@/features/my-sheet/AddToSheet'
import { mateCard } from '@/features/my-sheet/newCards'

const Tile = styled('button', {
  base: {
    w: '7',
    h: '7',
    borderRadius: 'sm',
    fontSize: 'sm',
    fontWeight: 'bold',
    color: 'white',
    cursor: 'pointer',
    _focusVisible: { outline: '2px solid {colors.accent}', outlineOffset: '1px' },
  },
  variants: { result: { solved: { bg: 'success' }, failed: { bg: 'danger' }, shown: { bg: 'border.strong', color: 'fg.default' } } },
})

const MARK = { solved: '✓', failed: '✗', shown: '–' } as const

export function TsumePane({ trainer, tsume }: { trainer: Tsume; tsume: TsumeState; banner: boolean; onBack: () => void }) {
  const { t } = useTranslation()
  const { game, study } = useSession()
  const { status, problem } = tsume
  return (
    <div>
      <TsumeStatus trainer={trainer} tsume={tsume} moves={game.moves} />
      <Wrap gap="2" align="center" mt="3">
        {(status === 'wrong' || status === 'shown') && (
          <Button variant="primary" minH="11" onClick={status === 'wrong' ? trainer.tryAgain : trainer.retry} title="R">
            {t('tsume.tryAgain')}
          </Button>
        )}
        {!isDone(tsume) && hintsLeft(tsume) && (
          <Button minH="11" onClick={trainer.hint} title="I">
            {t('tsume.hint')}
          </Button>
        )}
        {!isDone(tsume) && (
          <Button minH="11" onClick={trainer.reveal} title="S">
            {t('tsume.showSolution')}
          </Button>
        )}
        {status === 'solved' && <AddToSheet key={problem.id} card={mateCard(problem)} />}
      </Wrap>
      {!study.simple && <PuzzleMenu trainer={trainer} tsume={tsume} />}
    </div>
  )
}

function PuzzleMenu({ trainer, tsume }: { trainer: Tsume; tsume: TsumeState }) {
  const { t } = useTranslation()
  const recent = trainer.history.slice(0, 24).reverse()
  const label = { solved: t('tsume.resultSolved'), failed: t('tsume.resultFailed'), shown: t('tsume.resultShown') }
  return (
    <>
      <MateRoundButton />
      <MateList key={tsume.problem.group} current={tsume.problem.group} onOpen={trainer.openGroup} />
      {recent.length > 0 && (
        <Flex gap="1" wrap="wrap" mt="4" aria-label={t('tsume.history')}>
          {recent.map((attempt) => (
            <Tile
              key={`${attempt.id}-${attempt.at}`}
              result={attempt.result}
              title={`${t('tsume.mateIn', { n: attempt.mate })} · ${label[attempt.result]} · ${seconds(attempt.ms)}`}
              aria-label={`${t('tsume.mateIn', { n: attempt.mate })} ${label[attempt.result]} ${seconds(attempt.ms)}`}
              onClick={() => trainer.open(attempt.id)}
            >
              {MARK[attempt.result]}
            </Tile>
          ))}
        </Flex>
      )}
      <Checkbox.Root
        size="sm"
        display="flex"
        alignItems="center"
        gap="2"
        mt="4"
        color="fg.muted"
        fontSize="sm"
        cursor="pointer"
        title="K"
        checked={trainer.showEscape}
        onCheckedChange={trainer.toggleEscape}
      >
        <Checkbox.HiddenInput />
        <Checkbox.Control>
          <Checkbox.Indicator />
        </Checkbox.Control>
        <Checkbox.Label fontWeight="regular" fontSize="sm" lineHeight="inherit">
          {t('mates.exits')}
        </Checkbox.Label>
      </Checkbox.Root>
    </>
  )
}
