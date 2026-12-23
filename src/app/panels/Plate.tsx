import { useTranslation } from 'react-i18next'
import { Color, type ImmutablePosition } from 'tsshogi'
import { formationName, formationOf } from '@/utils/formation'
import { useFormationRules } from '@/utils/formationTags'
import type { ClockFace } from '@/app/modes/spar/useGameClock'
import { Pill } from '@/app/ui/Pill'
import { useSession } from '@/app/hooks/session'
import { cx } from '@/app/ui/cx'
import { SideMark } from '@/app/ui/SideMark'
import { styled } from 'styled-system/jsx'
import { Clock, Muted, PlateBox, PlateSide } from './panels.styles'

const PlatePill = styled(Pill, { base: { fontSize: 'sm', _compact: { fontSize: 'xs' }, _short: { display: 'none' } } })

export function Plate({
  board: position,
  side: color,
  who,
  className,
  placement,
  clock,
  thinking,
  plain,
}: {
  board: ImmutablePosition
  side: Color
  who: string | null
  className: string
  placement: 'scene' | 'caption'
  clock?: ClockFace
  thinking?: boolean
  plain?: boolean
}) {
  const { t, i18n } = useTranslation()
  const { sfens, game, cursor, flipped } = useSession()
  useFormationRules()
  const { strategy, castle } = formationOf(position, color, { sfens, moves: game.moves, cursor })
  const spar = thinking !== undefined
  return (
    <PlateBox className={cx('app-plate', className)} placement={placement}>
      {clock && (
        <Clock state={clock.out ? 'out' : clock.low ? 'low' : clock.active || thinking ? 'on' : 'idle'} role="timer">
          {clock.out ? t('plate.outOfTime') : clock.text}
        </Clock>
      )}
      <PlateSide>
        <SideMark side={color === Color.BLACK ? 'sente' : 'gote'} flipped={flipped} /> {color === Color.BLACK ? t('plate.sente') : t('plate.gote')}
      </PlateSide>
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
      {thinking && (
        <Muted as="span" flex="none" whiteSpace="nowrap">
          {t('plate.thinking')}
        </Muted>
      )}
      {!plain && strategy && <PlatePill title={`${t('plate.strategyFromWhereTheRook')} (${strategy})`}>{formationName(strategy, i18n.language)}</PlatePill>}
      {!plain && castle && <PlatePill title={`${t('plate.castleFromWhereTheKing')} (${castle})`}>{formationName(castle, i18n.language)}</PlatePill>}
    </PlateBox>
  )
}
