import { styled } from 'styled-system/jsx'
import { SvgCircle, SvgText } from '@/app/ui/Svg'
import type { Skill } from '@/utils/insights'

const radarLine = { fill: 'none', stroke: 'border', strokeWidth: '1' }
const RadarRing = styled('polygon', { base: radarLine })
const RadarSpoke = styled('line', { base: radarLine })
const AXES: Skill['key'][] = ['opening', 'middle', 'endgame', 'convert', 'tenacity', 'punish', 'steady']

export function Radar({ skills, label }: { skills: Skill[]; label: (key: Skill['key']) => string }) {
  const size = 260
  const c = size / 2
  const r = 88
  const point = (i: number, v: number) => {
    const a = (Math.PI * 2 * i) / AXES.length - Math.PI / 2
    return [c + Math.cos(a) * r * (v / 100), c + Math.sin(a) * r * (v / 100)]
  }
  const values = AXES.map((key) => skills.find((s) => s.key === key)?.value ?? 0)
  const shape = values.map((v, i) => point(i, v).join(',')).join(' ')
  return (
    <styled.svg
      w="100%"
      maxW="340px"
      overflow="visible"
      _phone={{ justifySelf: 'center', maxW: '260px' }}
      viewBox={`-80 -4 ${size + 160} ${size + 8}`}
      role="img"
      aria-label={label('opening')}
    >
      {[25, 50, 75, 100].map((ring) => (
        <RadarRing key={ring} points={AXES.map((_, i) => point(i, ring).join(',')).join(' ')} />
      ))}
      {AXES.map((_, i) => {
        const [x, y] = point(i, 100)
        return <RadarSpoke key={i} x1={c} y1={c} x2={x} y2={y} />
      })}
      <styled.polygon fill="color-mix(in srgb, {colors.accent} 28%, transparent)" stroke="accent" strokeWidth="2" strokeLinejoin="round" points={shape} />
      {values.map((v, i) => {
        const [x, y] = point(i, v)
        const known = skills.find((s) => s.key === AXES[i])?.value !== null
        return (
          <SvgCircle
            key={i}
            fill="fg.muted"
            opacity="0.6"
            css={{ '&[data-known]': { fill: 'accent', opacity: '1' } }}
            data-known={known || undefined}
            cx={x}
            cy={y}
            r={3.5}
          />
        )
      })}
      {AXES.map((key, i) => {
        const [x, y] = point(i, 122)
        return (
          <SvgText
            key={key}
            fill="fg.default"
            fontSize="13px"
            x={x}
            y={y}
            textAnchor={x < c - 4 ? 'end' : x > c + 4 ? 'start' : 'middle'}
            dominantBaseline="middle"
          >
            {label(key)}
          </SvgText>
        )
      })}
    </styled.svg>
  )
}

export function Trend({ points }: { points: (number | null)[] }) {
  const known = points.map((v, i) => (v === null ? null : { v, i })).filter((p): p is { v: number; i: number } => p !== null)
  if (known.length < 2) return null
  const w = 300
  const h = 56
  const x = (i: number) => (i / Math.max(points.length - 1, 1)) * (w - 8) + 4
  const lo = Math.max(0, Math.min(...known.map((p) => p.v)) - 5)
  const hi = Math.min(100, Math.max(...known.map((p) => p.v)) + 5)
  const y = (v: number) => h - 4 - ((v - lo) / Math.max(hi - lo, 1)) * (h - 8)
  return (
    <styled.svg w="100%" h="56px" overflow="visible" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" role="img">
      <styled.polyline
        fill="none"
        stroke="accent"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
        points={known.map((p) => `${x(p.i)},${y(p.v)}`).join(' ')}
      />
      {known.map((p) => (
        <SvgCircle key={p.i} fill="accent" cx={x(p.i)} cy={y(p.v)} r={2.8} />
      ))}
    </styled.svg>
  )
}
