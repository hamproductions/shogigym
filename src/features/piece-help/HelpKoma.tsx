import { SvgPath, SvgText } from '@/app/ui/Svg'
import type { HelpCode } from '@/appearance/pieceHelp'
import { PIECE_CHAR } from '@/utils/shogi'
import { HELP_TYPES } from './names'

export function HelpKoma({ code, lines, size = 40 }: { code: HelpCode; lines: boolean; size?: number }) {
  return (
    <svg viewBox="0 0 48 54" width={size} height={Math.round((size * 50) / 44)} aria-hidden>
      <SvgPath d="M24 2 39 9 45 52H3L9 9Z" fill="koma.light" stroke="koma.dark" strokeWidth="1.5" strokeLinejoin="round" />
      <SvgText x={24} y={lines ? 26 : 39} textAnchor="middle" fontFamily="mincho" fontWeight="heavy" fill="koma.ink" style={{ fontSize: lines ? 18 : 25 }}>
        {PIECE_CHAR[HELP_TYPES[code][0]]}
      </SvgText>
      {lines && <image href={`${import.meta.env.BASE_URL}pieces/prepared/guides/${code}.lines.png?v=16`} x={10} y={29} width={28} height={20} />}
    </svg>
  )
}
