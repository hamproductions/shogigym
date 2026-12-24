import { styled } from 'styled-system/jsx'
import type { Side } from '@/utils/shogi'
import { SvgPath } from './Svg'

export function SideKoma({ side, flipped, size = 15 }: { side: Side; flipped?: boolean; size?: number }) {
  const sente = side === 'sente'
  return (
    <styled.svg
      flex="none"
      viewBox="0 0 48 54"
      width={size}
      height={Math.round((size * 54) / 48)}
      transform={sente === !!flipped ? 'rotate(180deg)' : undefined}
      aria-hidden
    >
      <SvgPath d="M24 4 38 10 44 50H4L10 10Z" fill={sente ? 'ink' : 'gofun'} stroke={sente ? 'gofun' : 'ink'} strokeWidth="4" strokeLinejoin="round" />
    </styled.svg>
  )
}
