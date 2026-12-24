import { SvgPath, SvgText } from './Svg'

export function KomaFace({ mark, size = 44 }: { mark: string; size?: number }) {
  const letters = [...mark]
  return (
    <svg viewBox="0 0 48 54" width={size} height={Math.round((size * 50) / 44)} aria-hidden>
      <SvgPath d="M24 2 39 9 45 52H3L9 9Z" fill="koma.light" stroke="koma.dark" strokeWidth="1.5" strokeLinejoin="round" />
      {letters.map((letter, i) => (
        <SvgText
          key={i}
          x={24}
          y={letters.length > 1 ? 26 + i * 18 : 39}
          textAnchor="middle"
          fontFamily="mincho"
          fontWeight="heavy"
          fill="koma.ink"
          style={{ fontSize: letters.length > 1 ? 18 : 25 }}
        >
          {letter}
        </SvgText>
      ))}
    </svg>
  )
}
