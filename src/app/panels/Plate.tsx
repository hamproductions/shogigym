import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Color, type ImmutablePosition } from 'tsshogi'
import { isRoom } from '@/appearance/rooms'
import { useSettings } from '@/appearance/settings'
import { formationName, formationOf } from '@/utils/formation'
import { useFormationRules } from '@/utils/formationTags'
import type { ClockFace } from '@/app/modes/spar/useGameClock'
import { Pill } from '@/app/ui/Pill'
import { useSession } from '@/app/hooks/session'
import { cx } from '@/app/ui/cx'
import { KomaFace } from '@/app/ui/KomaFace'
import { SideKoma } from '@/app/ui/SideKoma'
import { styled } from 'styled-system/jsx'
import { Clock, Muted, PlateBox, PlateName, PlateSide } from './panels.styles'

const PlatePill = styled(Pill, {
  base: {
    minW: '0',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    fontSize: 'sm',
    _compact: { display: 'block', fontSize: 'xs', '&[data-second]': { display: 'none' }, '.app-board-wrap[data-seated] &': { display: 'none' } },
    '@container board (max-width: 23rem)': { '.app-plate[data-brief] &': { srOnly: true } },
    '@container board (max-width: 17rem)': { srOnly: true },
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
  const { mode, sfens, game, cursor, flipped, gameOver } = useSession()
  const inRoom = isRoom(useSettings().environment)
  useFormationRules()
  const { strategy, castle } = formationOf(position, color, { sfens, moves: game.moves, cursor })
  const strategyName = opening ?? (strategy && formationName(strategy, i18n.language))
  const castleName = castle && formationName(castle, i18n.language)
  const crowded = brief && !!clock
  const labelled = !plain && !crowded
  const side = color === Color.BLACK ? 'sente' : 'gote'
  const onTurn = position.color === color && !gameOver
  return (
    <PlateBox
      className={cx('app-plate', inRoom && 'dark', className)}
      placement={placement}
      data-brief={brief || undefined}
      data-timed={!!clock || undefined}
      data-turn={onTurn || undefined}
    >
      {clock && (
        <Clock state={clock.out ? 'out' : clock.low ? 'low' : clock.active || thinking ? 'on' : 'idle'} role="timer">
          {clock.out ? t('plate.outOfTime') : clock.text}
        </Clock>
      )}
      <SideKoma side={side} flipped={flipped} />
      {token && <KomaFace mark={token} size={18} />}
      {who && <PlateName data-keep-name={mode === 'drill' || mode === 'lesson' || (mode === 'spar' && !clock && !token) || undefined}>{who}</PlateName>}
      <PlateSide data-alone={!who || undefined}>{t(`plate.${side}`)}</PlateSide>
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
