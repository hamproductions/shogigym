import { useMemo } from 'react'
import { Color } from 'tsshogi'
import { Flex } from 'styled-system/jsx'
import { KomaFace } from '@/app/ui/KomaFace'
import { HAND_ORDER, PIECE_CHAR, positionOf } from '@/utils/shogi'

export function HandPieces({ sfen, size = 18 }: { sfen: string; size?: number }) {
  const held = useMemo(() => {
    const hand = positionOf(sfen).hand(Color.BLACK)
    return HAND_ORDER.flatMap((type) => Array.from({ length: hand.count(type) }, () => PIECE_CHAR[type]))
  }, [sfen])
  if (!held.length) return null
  return (
    <Flex justify="center" gap="0.5" mt="1" aria-hidden>
      {held.map((mark, i) => (
        <KomaFace key={i} mark={mark} size={size} />
      ))}
    </Flex>
  )
}
