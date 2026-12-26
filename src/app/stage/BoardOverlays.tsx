import { useTranslation } from 'react-i18next'
import { useLayoutEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react'
import { promotedPieceType, type ImmutablePosition, type Move } from 'tsshogi'
import { isRoom } from '@/appearance/rooms'
import { useSettings } from '@/appearance/settings'
import type { PromotionAtlas } from '@/rendering/sprites'
import { cx } from '@/app/ui/cx'
import { PlateBox, PlateName, PlateSide } from '@/app/panels/panels.styles'
import { styled } from 'styled-system/jsx'
import { promotionSpot } from './promotionSpot'
import { boardHost } from './quietSpot'
import { promoteChoice } from './stage.styles'
import { SideKoma } from '@/app/ui/SideKoma'

const NEXT: Record<string, 'nextElementSibling' | 'previousElementSibling'> = { ArrowRight: 'nextElementSibling', ArrowLeft: 'previousElementSibling' }

function stepThrough(event: KeyboardEvent) {
  const way = NEXT[event.key]
  if (!way) return
  event.stopPropagation()
  const next = document.activeElement?.[way]
  if (next instanceof HTMLElement) next.focus()
}

export function PromotionPicker({
  position,
  flipped,
  options,
  faces,
  onPick,
  onCancel,
}: {
  position: ImmutablePosition
  flipped: boolean
  options: Move[]
  faces: PromotionAtlas | null
  onPick: (usi: string) => void
  onCancel: () => void
}) {
  const { t } = useTranslation()
  const pressed = useRef(false)
  const card = useRef<HTMLDivElement>(null)
  const [spot, setSpot] = useState<{ left: number; top: number } | null>(null)
  useLayoutEffect(() => {
    const place = () => {
      const wrap = card.current?.parentElement
      const scene = wrap?.querySelector('.app-board-scene')
      const host = wrap && boardHost(wrap)
      if (!card.current || !wrap || !scene || !host) return
      const outer = wrap.getBoundingClientRect()
      const inner = scene.getBoundingClientRect()
      const found = promotionSpot(host, inner, { w: card.current.offsetWidth, h: card.current.offsetHeight }, position, options[0], flipped)
      setSpot(found && { left: found.left + inner.left - outer.left, top: found.top + inner.top - outer.top })
    }
    place()
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [position, options, flipped])
  const choose = (event: MouseEvent, action: () => void) => {
    const fresh = event.detail === 0 || pressed.current
    pressed.current = false
    if (fresh) action()
  }
  return (
    <styled.div
      ref={card}
      position="absolute"
      top="50%"
      left="50%"
      zIndex="promote"
      touchAction="manipulation"
      onPointerDownCapture={() => {
        pressed.current = true
      }}
      transform="translate(-50%, -50%)"
      style={spot ? { ...spot, transform: 'none' } : undefined}
      display="flex"
      w="max-content"
      maxW="calc(100% - 16px)"
      maxH="calc(100% - 16px)"
      overflowY="auto"
      _compact={{
        p: '8px',
        gap: '6px',
        flexWrap: 'wrap',
        '& > button': { flex: '1 1 max(82px, 4.15rem)', minW: '44px', p: '6px 4px', whiteSpace: 'normal', overflowWrap: 'anywhere' },
        '& > button:last-child': { justifyContent: 'center', alignContent: 'center', flexDirection: 'row', flexWrap: 'wrap', gap: '4px' },
      }}
      gap="2.5"
      p="3"
      borderRadius="lg"
      bg="overlay"
      boxShadow="inset 0 0 0 1px {colors.border}, {shadows.lg}"
      role="dialog"
      aria-label={t('app.promote')}
      data-promotion
      data-board-pad
      onKeyDown={stepThrough}
    >
      {options.map((m) => (
        <button key={m.usi} className={promoteChoice({ kind: m.promote ? 'yes' : 'no' })} onClick={(event) => choose(event, () => onPick(m.usi))}>
          <styled.span
            w="72px"
            h="72px"
            display="grid"
            placeItems="center"
            backgroundRepeat="no-repeat"
            fontSize="48px"
            fontWeight="bold"
            fontFamily="'Shippori Mincho B1', serif"
            lineHeight="1"
            style={
              faces
                ? {
                    backgroundImage: `url(${faces.image})`,
                    backgroundSize: `${faces.columns * 100}% ${faces.rows * 100}%`,
                    backgroundPosition: `${((faces.types.indexOf(m.promote ? promotedPieceType(m.pieceType) : m.pieceType) % faces.columns) / (faces.columns - 1)) * 100}% ${(Math.floor(faces.types.indexOf(m.promote ? promotedPieceType(m.pieceType) : m.pieceType) / faces.columns) / (faces.rows - 1)) * 100}%`,
                  }
                : undefined
            }
            aria-hidden="true"
          />
          <span>{m.promote ? t('app.promote2') : t('app.donTPromote')}</span>
        </button>
      ))}
      <button className={promoteChoice({ kind: 'cancel' })} onClick={(event) => choose(event, onCancel)} title={t('app.cancelThisMoveEsc')}>
        <styled.span display="grid" placeItems="center" h="56px" fontSize="30px" fontWeight="regular" opacity="0.8">
          ×
        </styled.span>
        <span>{t('app.cancel')}</span>
      </button>
    </styled.div>
  )
}

export function TsumePlate({ place: position, flipped, userSide }: { place: 'top' | 'bottom'; flipped: boolean; userSide: 'sente' | 'gote' }) {
  const { t } = useTranslation()
  const inRoom = isRoom(useSettings().environment)
  const side = (position === 'top') === flipped ? 'sente' : 'gote'
  return (
    <PlateBox as="span" className={cx('app-plate', inRoom && 'dark', position)} placement={position === 'top' ? 'scene' : 'caption'}>
      <SideKoma side={side} flipped={flipped} />
      <PlateName>{side === userSide ? t('app.youAttack') : t('app.defends')}</PlateName>
      <PlateSide>{t(`plate.${side}`)}</PlateSide>
    </PlateBox>
  )
}
