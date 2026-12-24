import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'
import { Color, Square } from 'tsshogi'
import { useSession } from '@/app/hooks/session'
import { plyOf, type Announcement } from '@/app/hooks/useAnnouncements'
import { useLatest } from '@/app/hooks/useLatest'
import { checkScene } from '@/rendering/checkWay'
import { calm } from '@/utils/calm'
import { styled } from 'styled-system/jsx'
import { announce as announceStyle, glyph, Ink, Letters, Pull, Seal, Thread } from './announce.styles'
import { DRIES, inkReady, inkSize, isJapanese, masks, staysOf, strokeOf } from './brushInk'
import { boardHost, boardOnScreen, liesOver, quietSpot, type Project } from './quietSpot'

const HANDS = [
  { rise: 0, turn: -1.5 },
  { rise: 0.03, turn: 0.8 },
  { rise: -0.03, turn: -0.6 },
  { rise: 0.02, turn: 1.4 },
  { rise: -0.01, turn: -1 },
]
const STALE = 2000
const YOUNG = 1300

type Place = ReturnType<typeof inkSize> &
  Pick<ReturnType<typeof quietSpot>, 'unit' | 'on' | 'rect'> & { from: ReturnType<Project> | null; left: number; top: number; since: number; round: number }

export function AnnounceBadge({ announce }: { announce: Announcement }) {
  const { t } = useTranslation()
  const session = useSession()
  const { position, flipped, lastMove, userSide, mode, game, course } = session
  const ply = plyOf(session)
  const root = useRef<HTMLDivElement>(null)
  const [place, setPlace] = useState<Place | null>(null)
  const [ended, setEnded] = useState(false)
  const { ink, slope, middle } = strokeOf(announce)
  const stays = staysOf(announce.name)
  const stage = `${mode}|${game.start}|${course?.id ?? ''}`
  const live = useRef(true)
  const now = useLatest({ position, flipped, lastMove })

  const look = () => {
    const wrap = root.current?.parentElement
    const host = wrap && boardHost(wrap)
    const at = host && boardOnScreen(host, now.current.flipped)
    if (!wrap || !at) return null
    const { position, lastMove } = now.current
    const scene = checkScene(position)
    const moved = lastMove ? Square.newByUSI(lastMove.slice(2, 4)) : null
    const kept = [...(moved ? [moved] : []), ...(scene ? [scene.king, ...scene.lines.flatMap(({ from, steps }) => [from, ...steps])] : [])]
    return { at, kept, position, box: wrap.getBoundingClientRect() }
  }
  const settle = () => {
    const view = look()
    if (!view) return
    const size = inkSize(announce)
    const { unit, on, rect } = quietSpot({ ...view, size })
    setPlace((before) => ({
      ...size,
      unit,
      on,
      rect,
      from: on && view.at(on.x, on.z),
      left: rect.x - rect.w / 2 - view.box.left,
      top: rect.y - rect.h / 2 - view.box.top,
      since: performance.now(),
      round: (before?.round ?? 0) + 1,
    }))
  }
  const finish = () => {
    live.current = false
    setEnded(true)
  }

  useEffect(() => {
    live.current = Date.now() - announce.key < STALE
    void inkReady(announce).then((drawn) => {
      if (live.current && drawn) settle()
    })
    const shownAt = performance.now()
    const end = (touch: PointerEvent | KeyboardEvent) => {
      if (touch.timeStamp > shownAt && !('repeat' in touch && touch.repeat)) finish()
    }
    window.addEventListener('pointerdown', end)
    window.addEventListener('keydown', end)
    return () => {
      live.current = false
      window.removeEventListener('pointerdown', end)
      window.removeEventListener('keydown', end)
    }
  }, [])

  const begun = useRef({ stage, ply })
  useEffect(() => {
    const { stage: first, ply: before } = begun.current
    begun.current.ply = ply
    if (stage !== first || ply < announce.at) return finish()
    if (ply === before || !place || ended) return
    const view = look()
    if (position.checked) return finish()
    if (!view || !liesOver(place.rect, view.kept, view.at)) return
    if (performance.now() - place.since < YOUNG) settle()
    else finish()
  }, [stage, ply, position])

  useEffect(() => {
    const view = place?.on && look()
    if (!place?.on || !place.from || !view) return
    const { on, from } = place
    const across = () => Math.abs(view.at(on.x + 0.5, on.z).x - view.at(on.x - 0.5, on.z).x)
    const first = across()
    let frame = requestAnimationFrame(function follow() {
      const { x, y, hidden } = view.at(on.x, on.z)
      if (root.current && !hidden) {
        root.current.style.translate = `${Math.round(x - from.x)}px ${Math.round(y - from.y)}px`
        root.current.style.scale = (across() / first).toFixed(2)
      }
      frame = requestAnimationFrame(follow)
    })
    const stop = setTimeout(() => cancelAnimationFrame(frame), stays + DRIES)
    return () => {
      clearTimeout(stop)
      cancelAnimationFrame(frame)
    }
  }, [place, stays])

  useEffect(() => {
    if (!place || !calm()) return
    const fade = root.current?.animate([{ opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 1, offset: 0.88 }, { opacity: 0 }], {
      duration: stays + DRIES,
      fill: 'both',
    })
    return () => fade?.cancel()
  }, [place, stays])

  const japanese = isJapanese(announce.name)
  const yours = (announce.side === Color.BLACK) === (userSide === 'sente')
  const px = (squares: number) => `${squares * (place?.unit ?? 0)}px`
  const vars: Record<string, string> = {
    '--ink': `url(${ink})`,
    '--front': masks.front,
    '--soak': masks.soak,
    '--thread': masks.thread,
    '--slope': `${slope}deg`,
    '--middle': `${middle * 100}%`,
    '--stays': `${stays}ms`,
    '--dries': `${DRIES}ms`,
    ...(place
      ? {
          left: `${place.left}px`,
          top: `${place.top}px`,
          width: px(place.width),
          height: px(place.height),
          '--letter': px(place.letter),
          '--seal': px(place.seal),
        }
      : { display: 'none' }),
  }
  return (
    <>
      <div
        key={place?.round ?? 0}
        ref={root}
        className={announceStyle({ tone: yours ? 'yours' : 'theirs', stroke: announce.check ? 'hit' : 'pull' })}
        data-ended={ended || undefined}
        style={vars as CSSProperties}
      >
        <Pull>
          <Thread />
          <Ink />
        </Pull>
        <Letters aria-hidden="true">
          <styled.span display="flex" alignItems="center" className={glyph({ hand: japanese ? 'brush' : 'print' })}>
            {japanese
              ? [...announce.name].map((sign, i) => (
                  <styled.span
                    key={i}
                    display="inline-block"
                    style={{
                      fontSize: /[\u3040-\u30ff]/.test(sign) ? '0.88em' : i === 0 ? '1.08em' : undefined,
                      transform: `translateY(${HANDS[i % HANDS.length].rise}em) rotate(${HANDS[i % HANDS.length].turn}deg)`,
                    }}
                  >
                    {sign}
                  </styled.span>
                ))
              : announce.name}
          </styled.span>
          <Seal>{announce.seal}</Seal>
        </Letters>
      </div>
      {!announce.check && (
        <styled.span srOnly role="status">
          {[announce.name, announce.kind, t(announce.side === Color.BLACK ? 'app.sente' : 'app.gote')].join(' ')}
        </styled.span>
      )}
    </>
  )
}
