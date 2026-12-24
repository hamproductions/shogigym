import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Color, type ImmutablePosition } from 'tsshogi'
import { formationName, formationOf } from '@/utils/formation'
import { useFormationRules } from '@/utils/formationTags'
import type { ClockFace } from '@/app/modes/spar/useGameClock'
import { Pill } from '@/app/ui/Pill'
import { useSession } from '@/app/hooks/session'
import { cx } from '@/app/ui/cx'
import { KomaFace } from '@/app/ui/KomaFace'
import { SideMark } from '@/app/ui/SideMark'
import { styled } from 'styled-system/jsx'
import { Clock, Muted, PlateBox, PlateSide } from './panels.styles'

const PlatePill = styled(Pill, {
  base: {
    minW: '0',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    fontSize: 'sm',
    _compact: { display: 'block', fontSize: 'xs', '&[data-second]': { display: 'none' } },
    _short: { display: 'none' },
  },
})

export function Plate({
  board: position,
  side: color,
  who,
  token,
  opening,
  className,
  placement,
  clock,
  thinking,
  plain,
  brief,
  children,
}: {
  board: ImmutablePosition
  side: Color
  who: string | null
  token?: string
  opening?: string
  className: string
  placement: 'scene' | 'caption'
  clock?: ClockFace
  thinking?: boolean
  plain?: boolean
  brief?: boolean
  children?: ReactNode
}) {
  const { t, i18n } = useTranslation()
  const { sfens, game, cursor, flipped } = useSession()
  useFormationRules()
  const { strategy, castle } = formationOf(position, color, { sfens, moves: game.moves, cursor })
  const strategyName = opening ?? (strategy && formationName(strategy, i18n.language))
  const castleName = castle && formationName(castle, i18n.language)
  const spar = thinking !== undefined
  const crowded = brief && !!clock
  const labelled = !plain && !crowded
  return (
    <PlateBox className={cx('app-plate', className)} placement={placement} data-brief={brief || undefined}>
      {clock && (
        <Clock state={clock.out ? 'out' : clock.low ? 'low' : clock.active || thinking ? 'on' : 'idle'} role="timer">
          {clock.out ? t('plate.outOfTime') : clock.text}
        </Clock>
      )}
      <PlateSide>
        <SideMark side={color === Color.BLACK ? 'sente' : 'gote'} flipped={flipped} /> {color === Color.BLACK ? t('plate.sente') : t('plate.gote')}
      </PlateSide>
      {token && <KomaFace mark={token} size={20} />}
      {who && (
        <Muted
          as="span"
          minW={spar ? '0' : undefined}
          overflow={spar ? 'hidden' : undefined}
          textOverflow={spar ? 'ellipsis' : undefined}
          whiteSpace={spar ? 'nowrap' : undefined}
        >
          {who}
        </Muted>
      )}
      {!crowded && children}
      {thinking && (
        <Muted as="span" flex="none" whiteSpace="nowrap">
          {t('plate.thinking')}
        </Muted>
      )}
      {labelled && strategyName && <PlatePill title={`${t('plate.strategyFromWhereTheRook')} (${strategy})`}>{strategyName}</PlatePill>}
      {labelled && castleName && (
        <PlatePill data-second={strategyName ? '' : undefined} title={`${t('plate.castleFromWhereTheKing')} (${castle})`}>
          {castleName}
        </PlatePill>
      )}
    </PlateBox>
  )
}
