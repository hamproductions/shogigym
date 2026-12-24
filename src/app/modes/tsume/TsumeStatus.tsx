import { useTranslation } from 'react-i18next'
import { Flex, styled } from 'styled-system/jsx'
import { Icon } from '@/app/icons'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import { applyUsi, moveText, pvText } from '@/utils/shogi'
import { isDone, type TsumeState } from './state'
import { TsumeClock } from './TsumeClock'
import type { Tsume } from './useTsume'

const Status = styled('div', {
  base: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) auto',
    alignItems: 'center',
    gap: '3',
    mt: '2',
    p: '{spacing.3} {spacing.3.5}',
    borderRadius: 'md',
    bg: 'surface.2',
  },
  variants: {
    tone: {
      idle: {},
      right: { bg: 'success.soft', color: 'success' },
      wrong: { bg: 'danger.soft', color: 'danger' },
    },
  },
})

const Small = styled('span', { base: { display: 'block', mt: '1', color: 'fg.muted', fontSize: 'sm' } })

function movesInWords({ problem, status, reply, before }: TsumeState, moves: string[]) {
  if (status === 'solved') return pvText(problem.sfen, moves, moves.length)
  if (status === 'shown') return pvText(problem.sfen, problem.pv, problem.mate)
  if (status !== 'wrong' || !reply || !before) return ''
  const checked = moves.slice(0, before.ply + 1).reduce<string | null>((sfen, usi) => sfen && applyUsi(sfen, usi), problem.sfen)
  return checked ? moveText(checked, reply) : ''
}

function Clock({ trainer, tsume }: { trainer: Tsume; tsume: TsumeState }) {
  const { t } = useTranslation()
  const label = t(trainer.paused ? 'tsume.resume' : 'tsume.pause')
  return (
    <Flex direction="column" align="center" alignSelf="end">
      <styled.span color="fg.muted" fontSize="sm" fontVariantNumeric="tabular-nums" role="timer" aria-live="off" aria-label={t('tsume.elapsed')}>
        <TsumeClock tsume={tsume} />
      </styled.span>
      {!isDone(tsume) && (
        <Button size="sm" variant="icon" minW="11" minH="11" title={label} aria-label={label} on={trainer.paused} onClick={trainer.togglePause}>
          <Icon name={trainer.paused ? 'play' : 'pause'} size={16} />
        </Button>
      )}
    </Flex>
  )
}

export function TsumeStatus({ trainer, tsume, moves }: { trainer: Tsume; tsume: TsumeState; moves: string[] }) {
  const { t } = useTranslation()
  const { status, problem } = tsume
  const line = movesInWords(tsume, moves)
  return (
    <Status tone={status === 'solved' ? 'right' : status === 'wrong' ? 'wrong' : 'idle'}>
      <div role="status">
        <styled.strong display="block" fontFamily="mincho" fontSize="lg" lineHeight="snug">
          {trainer.text}
        </styled.strong>
        {trainer.paused && <Small>{t('tsume.pausedNote')}</Small>}
        {line && (
          <Small>
            <Marks>{line}</Marks>
          </Small>
        )}
      </div>
      {!problem.group && <Clock trainer={trainer} tsume={tsume} />}
    </Status>
  )
}
