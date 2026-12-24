import { useEffect, useState, type PointerEvent } from 'react'
import { useTranslation } from 'react-i18next'
import type { PieceType, Square } from 'tsshogi'
import { Icon } from '@/app/icons'
import { Button } from '@/app/ui/Button'
import { SvgPath } from '@/app/ui/Svg'
import { Marks } from '@/app/ui/SideMark'
import { PIECE_CHAR, type Side } from '@/utils/shogi'
import { CameraControls } from './CameraControls'
import { CameraIntro } from './CameraIntro'
import { Cell, Choices, DebugText, Dot, Handle, Header, Overlay, Panel, Rectified, Row, SideChip, Status, Title, Video, Viewport } from './camera.styles'
import type { Point } from './geometry'
import { PhoneCode } from './PhoneCode'
import { readPlace, writePlace, type Place } from './place'
import { announce } from './speech'
import { beginCamera, cameraBegun } from './store'
import { useCamera } from './useCamera'
import { cellPolygon, gridLines } from './vision'
import { debugText, spokenParts, spokenText, statusText } from './words'

type CameraPanelProps = {
  live: string
  line: string[]
  moves: string[]
  userSide: Side
  opponent: boolean
  reply?: string
  land: () => void
  onLive: (live: boolean) => void
  canMove: boolean
  busy: boolean
  over: boolean
  commit: (usi: string) => void
  undo: () => void
  fresh: () => void
  promote: (from: Square, to: Square) => void
  onClose: () => void
  docked?: boolean
}

const clamp = (value: number, max: number) => Math.min(Math.max(0, max), Math.max(0, value))

const path = (points: Point[]) => points.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join('') + 'Z'

function LiveCamera({ onClose, docked = false, onLive, ...deps }: CameraPanelProps) {
  const { t } = useTranslation()
  const [place, setPlace] = useState(readPlace)
  const debugging = import.meta.env.DEV && !!place.debug
  const camera = useCamera({ open: true, ...deps, debug: debugging })
  const { status, calibration, video, preview, debug } = camera
  const streaming = !['starting', 'phone', 'ended', 'error', 'calibrate', 'searching'].includes(status.kind)
  useEffect(() => {
    onLive(streaming)
  }, [streaming, onLive])
  useEffect(() => () => onLive(false), [onLive])
  const [draft, setDraft] = useState<Point[] | null>(null)
  const [drag, setDrag] = useState<number | null>(null)
  const [grab, setGrab] = useState<{ dx: number; dy: number } | null>(null)
  const collapsed = !!place.collapsed
  const failed = status.kind === 'error'
  const [spoken, setSpoken] = useState({ key: '', at: 0 })
  useEffect(() => {
    if (place.mute) return
    const parts = spokenParts(status, deps.live)
    if (!parts.length) return
    const key = status.kind === 'watching' ? `ready:${status.ply}` : parts.join('|')
    const now = Date.now()
    if (key === spoken.key && (status.kind === 'watching' || now - spoken.at < 10000)) return
    const say = () => {
      announce(parts, spokenText(status))
      setSpoken({ key, at: Date.now() })
    }
    const timer = setTimeout(say, status.kind === 'unknown' || status.kind === 'mismatch' ? 1500 : 600)
    return () => clearTimeout(timer)
  }, [status, place.mute, spoken])
  const savePlace = (next: Place) => {
    setPlace(next)
    writePlace(next)
  }
  const onHeaderDown = (event: PointerEvent<HTMLElement>) => {
    if (docked || (event.target as HTMLElement).closest('button')) return
    const box = event.currentTarget.parentElement!.getBoundingClientRect()
    event.currentTarget.setPointerCapture(event.pointerId)
    setGrab({ dx: event.clientX - box.left, dy: event.clientY - box.top })
  }
  const onHeaderMove = (event: PointerEvent<HTMLElement>) => {
    if (!grab) return
    const box = event.currentTarget.parentElement!.getBoundingClientRect()
    setPlace((p) => ({ ...p, x: clamp(event.clientX - grab.dx, window.innerWidth - box.width), y: clamp(event.clientY - grab.dy, window.innerHeight - 48) }))
  }
  const onHeaderUp = () => {
    if (!grab) return
    setGrab(null)
    writePlace(place)
  }
  const corners = draft ?? calibration?.corners ?? []
  const complete = corners.length === 4
  const aspect = camera.size ? camera.size.height / camera.size.width : 9 / 16

  const pointAt = (event: PointerEvent<SVGSVGElement>): Point => {
    const box = event.currentTarget.getBoundingClientRect()
    return {
      x: Math.min(1.15, Math.max(-0.15, (event.clientX - box.left) / box.width)),
      y: Math.min(1.15, Math.max(-0.15, (event.clientY - box.top) / box.height)),
    }
  }
  const onDown = (event: PointerEvent<SVGSVGElement>) => {
    const p = pointAt(event)
    if (!complete) return camera.setCorners([...corners, p])
    const nearest = corners.reduce(
      (best, c, i) => (Math.hypot(c.x - p.x, (c.y - p.y) * aspect) < Math.hypot(corners[best].x - p.x, (corners[best].y - p.y) * aspect) ? i : best),
      0,
    )
    if (Math.hypot(corners[nearest].x - p.x, (corners[nearest].y - p.y) * aspect) > 0.08) return
    event.currentTarget.setPointerCapture(event.pointerId)
    setDrag(nearest)
    setDraft(corners)
  }
  const onMove = (event: PointerEvent<SVGSVGElement>) => {
    if (drag === null || !draft) return
    const p = pointAt(event)
    setDraft(draft.map((c, i) => (i === drag ? p : c)))
  }
  const onUp = () => {
    if (drag === null || !draft) return
    camera.setCorners(draft)
    setDrag(null)
    setDraft(null)
  }

  const highlighted = 'cells' in status ? status.cells : status.kind === 'drop' ? [status.to.index] : []
  const warn = status.kind === 'error' || status.kind === 'unknown' || status.kind === 'ahead'
  const live = calibration && complete && !draft ? calibration : null

  const grid = complete
    ? gridLines(corners)
        .map(([a, b]) => `M${a.x} ${a.y}L${b.x} ${b.y}`)
        .join('')
    : ''
  const cells = live ? highlighted.map((cell) => ({ cell, d: path(cellPolygon(live, cell)) })) : []
  const tone = warn ? 'warn' : undefined
  const dots =
    debugging && debug && live
      ? debug.occupied.flatMap((on, cell) => {
          const was = debug.baseline?.[cell]
          if (!on && !was) return []
          const poly = cellPolygon(live, cell)
          const x = poly.reduce((sum, p) => sum + p.x / 4, 0)
          const y = poly.reduce((sum, p) => sum + p.y / 4, 0)
          return [{ cell, x, y, state: on && was !== 0 ? 'same' : on ? 'added' : 'removed' }]
        })
      : []
  const sides = live
    ? (['sente', 'gote'] as const).map((side) => {
        const [a, b] = side === 'sente' ? [cellPolygon(live, 72)[3], cellPolygon(live, 80)[2]] : [cellPolygon(live, 0)[0], cellPolygon(live, 8)[1]]
        return { side, x: Math.min(0.92, Math.max(0.08, (a.x + b.x) / 2)), y: Math.min(0.92, Math.max(0.08, (a.y + b.y) / 2)) }
      })
    : []

  return (
    <Panel
      className="app-camera"
      aria-label={t('camera.title')}
      data-docked={docked || undefined}
      data-moved={(!docked && place.x !== undefined) || undefined}
      style={!docked && place.x !== undefined ? { left: place.x, top: place.y } : undefined}
    >
      <Header data-docked={docked || undefined} onPointerDown={onHeaderDown} onPointerMove={onHeaderMove} onPointerUp={onHeaderUp} onPointerCancel={onHeaderUp}>
        <Title>
          <Icon name="camera" size={18} />
          {t('camera.title')}
        </Title>
        <Button
          variant="icon"
          size="sm"
          _phone={{ minW: '11' }}
          onClick={() => savePlace({ ...place, collapsed: !collapsed })}
          aria-label={t(collapsed ? 'camera.expand' : 'camera.collapse')}
          aria-expanded={!collapsed}
        >
          <Icon name="chevronDown" size={18} />
        </Button>
        <Button variant="icon" size="sm" _phone={{ minW: '11' }} onClick={onClose} aria-label={t('camera.close')}>
          <Icon name="close" size={18} />
        </Button>
      </Header>
      <Viewport
        data-docked={docked || undefined}
        data-collapsed={collapsed || failed || undefined}
        style={{
          ['--camera-aspect' as string]: `${camera.size?.width ?? 16} / ${camera.size?.height ?? 9}`,
          ['--camera-ratio' as string]: camera.size ? camera.size.width / camera.size.height : 16 / 9,
        }}
      >
        <Video ref={video} playsInline muted />
        <Overlay viewBox="0 0 1 1" preserveAspectRatio="none" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
          {grid && <SvgPath d={grid} stroke="accent" strokeWidth="1.5" fill="none" vectorEffect="non-scaling-stroke" opacity="0.8" />}
          {cells.map(({ cell, d }) => (
            <Cell key={cell} d={d} data-tone={tone} />
          ))}
          {dots.map(({ cell, x, y, state }) => (
            <Dot key={cell} cx={x} cy={y} rx={0.007 * aspect} ry={0.007} data-state={state} vectorEffect="non-scaling-stroke" />
          ))}
          {corners.map((c, i) => (
            <Handle key={i} cx={c.x} cy={c.y} rx={0.018 * aspect} ry={0.018} fill="accent" stroke="onFill" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          ))}
        </Overlay>
        {sides.map(({ side, x, y }) => (
          <SideChip key={side} style={{ left: `${x * 100}%`, top: `${y * 100}%` }}>
            <Marks>{t(side === 'sente' ? 'camera.senteSide' : 'camera.goteSide')}</Marks>
          </SideChip>
        ))}
        {status.kind === 'phone' && <PhoneCode />}
        {status.kind === 'drop' && (
          <Choices>
            {status.types.map((type: PieceType) => (
              <Button key={type} size="sm" _phone={{ minW: '11' }} variant="primary" onClick={() => camera.chooseDrop(type)}>
                {PIECE_CHAR[type]}
              </Button>
            ))}
          </Choices>
        )}
      </Viewport>
      <Row>
        <Rectified
          ref={preview}
          data-collapsed={collapsed || failed || undefined}
          data-idle={!calibration || calibration.corners.length < 4 || undefined}
          aria-hidden="true"
        />
        <Status role="status" data-tone={tone} data-collapsed={collapsed || undefined}>
          <Marks>{statusText(status, t, corners.length, deps.live)}</Marks>
        </Status>
      </Row>
      {debugging && debug && <DebugText>{debugText(debug)}</DebugText>}
      {!collapsed && <CameraControls camera={camera} place={place} onPlace={savePlace} onUndo={deps.undo} />}
    </Panel>
  )
}

export function CameraPanel(props: CameraPanelProps) {
  const [begun, setBegun] = useState(cameraBegun)
  if (begun) return <LiveCamera {...props} />
  return (
    <CameraIntro
      docked={props.docked}
      onClose={props.onClose}
      onBegin={(source) => {
        beginCamera(source)
        setBegun(true)
      }}
    />
  )
}
