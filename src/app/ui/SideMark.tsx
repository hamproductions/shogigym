import { styled } from 'styled-system/jsx'
import type { Side } from '@/utils/shogi'
import { sideMark } from '@/utils/notation'
import { useFlipped } from '@/app/hooks/session'

export function SideMark({ side, flipped }: { side: Side; flipped?: boolean }) {
  return (
    <styled.span display="inline-block" transform={(side === 'gote') !== !!flipped ? 'rotate(180deg)' : undefined} aria-hidden>
      {sideMark(side)}
    </styled.span>
  )
}

const MARKED_MOVE = /([☗☖▲△](?:(?:[1-9１-９][一二三四五六七八九]|同)[\p{Script=Han}と]*)?)/u

export function FlipMarks({ children, flipped, muted }: { children: string; flipped?: boolean; muted?: boolean }) {
  return (
    <styled.span minW="0" overflowWrap="anywhere">
      {children.split(MARKED_MOVE).map((part, i) => {
        if (i % 2 === 0) return part
        const gote = part[0] === '☖' || part[0] === '△'
        return (
          <span key={i} lang="ja">
            <styled.span
              display="inline-block"
              transform={gote !== !!flipped ? 'rotate(180deg)' : undefined}
              fontFamily={muted ? 'mincho' : undefined}
              fontSize={muted ? 'sm' : undefined}
              color={muted ? 'fg.muted' : undefined}
            >
              {sideMark(gote ? 'gote' : 'sente')}
            </styled.span>
            {part.slice(1)}
          </span>
        )
      })}
    </styled.span>
  )
}

/** FlipMarks that follows the board session's orientation. */
export function Marks({ children, muted }: { children: string; muted?: boolean }) {
  return (
    <FlipMarks flipped={useFlipped()} muted={muted}>
      {children}
    </FlipMarks>
  )
}
