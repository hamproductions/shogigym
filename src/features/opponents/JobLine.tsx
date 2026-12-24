import { useTranslation } from 'react-i18next'
import { Square } from 'tsshogi'
import { Flex, styled } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import { STAR_PATH, Stars } from '@/app/modes/lesson/finish/Stars'
import { SvgPath } from '@/app/ui/Svg'
import { squareName } from '@/utils/notation'
import type { Side } from '@/utils/shogi'
import { guardedSquare, type JobId } from './jobs'
import type { RivalGame } from './useRivalGame'

export function useJobText() {
  const { t } = useTranslation()
  return (job: JobId, side?: Side) =>
    t(`opponents.job.${job}`, { square: side ? squareName(Square.newByUSI(guardedSquare(side))!) : t('opponents.bishopHead') })
}

export function Job({ job, side, done, still }: { job: JobId; side?: Side; done: boolean; still?: boolean }) {
  const { t } = useTranslation()
  const text = useJobText()
  return (
    <Flex align="center" gap="2" color={done ? 'fg.default' : 'fg.muted'} fontSize="sm" lineHeight="tight" textAlign="left">
      <Stars count={Number(done)} total={1} size="sm" still={still} label={t(done ? 'opponents.goalDone' : 'opponents.goal')} />
      <styled.span minW="0" textWrap="balance">
        {text(job, side)}
      </styled.span>
    </Flex>
  )
}

export function JobStar({ game: { job, done, starred } }: { game: RivalGame }) {
  const { t } = useTranslation()
  const { userSide } = useSession()
  const text = useJobText()
  if (!job) return null
  const won = done || starred
  const label = `${t(won ? 'opponents.goalDone' : 'opponents.goal')}: ${text(job, userSide)}`
  return (
    <styled.svg viewBox="0 0 24 24" flex="none" w="4" h="4" role="img" aria-label={label}>
      <title>{label}</title>
      <SvgPath d={STAR_PATH} fill={won ? 'highlight' : 'none'} stroke={won ? 'highlight' : 'fg.muted'} strokeWidth="2" strokeLinejoin="round" />
    </styled.svg>
  )
}

export function JobLine({ game: { job, done, starred } }: { game: RivalGame }) {
  const { userSide } = useSession()
  return job && <Job job={job} side={userSide} done={done || starred} still={!done} />
}
