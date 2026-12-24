import { useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Color, PieceType } from 'tsshogi'
import { styled, Wrap } from 'styled-system/jsx'
import { useLatest } from '@/app/hooks/useLatest'
import { firstOf, pawnsOf } from '@/app/shell/useToss'
import { playSound, useSettings } from '@/appearance/settings'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import { Dialog, DialogHeader } from '@/app/ui/Dialog'
import { useBakedPieces } from '@/app/hooks/useBakedPieces'
import { spriteKey } from '@/rendering/sprites'

const LIES = 1000

export function Furigoma({ faces, onLand, onDone, spectator = false }: { faces: boolean[]; onLand: () => void; onDone: () => void; spectator?: boolean }) {
  const { t } = useTranslation()
  const settings = useSettings()
  const host = useRef<HTMLDivElement>(null)
  const done = useLatest(onDone)
  const landed = useLatest(onLand)
  const completed = useRef(false)
  const complete = useCallback(() => {
    if (completed.current) return
    completed.current = true
    done.current()
  }, [done])
  const [result, setResult] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const ja = settings.lang === 'ja'
  const sprites = useBakedPieces(true, 'furigoma')
  useEffect(() => {
    const cancel = (event: KeyboardEvent) => {
      if (event.repeat) return
      event.stopImmediatePropagation()
      complete()
    }
    window.addEventListener('keydown', cancel, true)
    return () => window.removeEventListener('keydown', cancel, true)
  }, [complete])
  useEffect(() => {
    if (sprites.loading || !sprites.baked) return
    let live = true
    playSound('clatter')
    let frame = 0
    const finish = () => {
      if (completed.current) return
      const pawns = pawnsOf(faces)
      setResult(t(spectator ? 'watch.furigomaResult' : 'toss.yours', { pawns, tokins: 5 - pawns, side: t(`common.${firstOf(faces)}`) }))
      landed.current()
    }
    if (host.current && sprites.baked) {
      const items = faces.map((face, i) => {
        const image = document.createElement('img')
        image.alt = face ? (ja ? '歩' : 'Pawn') : ja ? 'と金' : 'Tokin'
        Object.assign(image.style, {
          position: 'absolute',
          width: '22%',
          height: '34%',
          objectFit: 'contain',
          left: '50%',
          top: '58%',
          transformOrigin: 'center',
        })
        host.current!.append(image)
        return {
          image,
          z: (i % 2 ? 0.13 : -0.12) + (Math.random() - 0.5) * 0.1,
          yaw: Math.random() * 360,
          x: (i - 2) * 0.035,
          y: 0.85 + Math.random() * 0.1,
          vx: (i - 2) * 0.18,
          vy: 0.6 + Math.random() * 0.4,
          angle: Math.random() * Math.PI,
          spin: 12 + Math.random() * 6,
          target: face ? 0 : Math.PI,
          contacts: 0,
          settled: false,
        }
      })
      setLoading(false)
      const began = performance.now()
      let previous = began
      const render = (now: number) => {
        if (!live || completed.current || !host.current) return
        const dt = Math.min(0.03, (now - previous) / 1000)
        previous = now
        items.forEach((item) => {
          if (now - began > LIES) Object.assign(item, { y: 0, angle: item.target, settled: true })
          if (!item.settled) {
            item.vy -= 3 * dt
            item.y += item.vy * dt
            item.x += item.vx * dt
            item.angle += item.spin * dt
            if (item.y < 0) {
              item.y = 0
              item.vy *= -0.32
              item.vx *= 0.8
              item.spin *= 0.65
              if (!item.contacts) playSound('move')
              item.contacts++
              if (item.contacts > 2 && item.vy < 0.1) {
                item.vy = 0
                item.angle = item.target + (item.angle - item.target) * Math.exp(-dt * 18)
                if (Math.abs(item.angle - item.target) < 0.015 && Math.abs(item.vx) < 0.01) {
                  item.angle = item.target
                  item.settled = true
                }
              }
            }
            if (Math.abs(item.x) > 0.4) {
              item.x = Math.sign(item.x) * 0.4
              item.vx *= -0.35
            }
          }
          const pawn = Math.cos(item.angle) >= 0
          item.image.src = sprites.baked!.pieces.get(spriteKey(pawn ? PieceType.PAWN : PieceType.PROM_PAWN, Color.BLACK))!
          item.image.style.transform = `translate(calc(-50% + ${item.x * host.current!.clientWidth}px), calc(-50% - ${(item.y * 0.55 - item.z) * host.current!.clientHeight}px)) scaleY(${Math.max(0.06, Math.abs(Math.cos(item.angle)))}) rotate(${item.y > 0 ? item.angle * 15 : item.yaw}deg)`
        })
        for (let i = 0; i < items.length; i++)
          for (let j = i + 1; j < items.length; j++) {
            const a = items[i]
            const b = items[j]
            if (a.y > 0.1 || b.y > 0.1) continue
            const distance = b.x - a.x
            if (Math.abs(distance) >= 0.145) continue
            const separation = (0.145 - Math.abs(distance)) / 2
            const direction = distance >= 0 ? 1 : -1
            a.x -= direction * separation
            b.x += direction * separation
          }
        if (items.some((item) => !item.settled)) frame = requestAnimationFrame(render)
        else finish()
      }
      frame = requestAnimationFrame(render)
      return () => {
        live = false
        cancelAnimationFrame(frame)
        items.forEach(({ image }) => image.remove())
      }
    }
  }, [settings.pieceFont, settings.pieceSet, ja, sprites.baked, sprites.loading, spectator, t, faces])
  return (
    <div
      onClick={(event) => {
        if ((event.target as HTMLElement).closest('button')) return
        complete()
      }}
    >
      <Dialog label={ja ? '振り駒' : 'Furigoma'} className="app-furigoma" onBackdrop={complete}>
        <DialogHeader title={ja ? '振り駒' : 'Furigoma'} closeLabel={ja ? '振り駒をスキップして開始' : 'Skip furigoma and start'} onClose={complete} />
        <div
          ref={host}
          style={{
            position: 'relative',
            width: '100%',
            height: 'min(36vh, 280px)',
            overflow: 'hidden',
            borderRadius: 12,
            background: `url(${sprites.baked?.board ?? ''}) center / cover`,
            margin: '16px 0',
          }}
        />
        <styled.p mt="0" mx="0" mb="4" role="status">
          <Marks>
            {sprites.error
              ? ja
                ? '振り駒を読み込めませんでした'
                : 'Could not load furigoma'
              : (result ?? (loading ? (ja ? '振り駒を読み込んでいます…' : 'Loading furigoma…') : ja ? '歩を投げています…' : 'Tossing five pawns…'))}
          </Marks>
        </styled.p>
        <Wrap gap="2" align="center" justify="flex-end" mt="4">
          <Button
            variant="primary"
            onClick={(event) => {
              event.stopPropagation()
              complete()
            }}
          >
            {t('toss.skip')}
          </Button>
        </Wrap>
      </Dialog>
    </div>
  )
}
