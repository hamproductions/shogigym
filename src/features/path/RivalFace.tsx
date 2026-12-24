import { Circle, styled } from 'styled-system/jsx'
import { Icon } from '@/app/icons'
import { KomaFace } from '@/app/ui/KomaFace'
import type { StationRival } from './stations'

export function RivalFace({ rival: { opponent, win }, size = 30 }: { rival: StationRival; size?: number }) {
  return (
    <styled.span position="relative" display="block" flex="none">
      <KomaFace mark={opponent.mark} size={size} />
      {win && (
        <Circle size="4" position="absolute" right="-1" bottom="-1" bg="success.fill" color="onFill">
          <Icon name="check" size={12} />
        </Circle>
      )}
    </styled.span>
  )
}
