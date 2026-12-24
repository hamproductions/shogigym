import { styled } from 'styled-system/jsx'
import type { TurnWords } from './outcome'

const Words = styled('b', {
  base: {
    display: 'flex',
    flex: 'none',
    alignItems: 'center',
    alignSelf: 'stretch',
    pl: '1',
    pr: '3',
    pb: '0.5',
    borderBottom: '1px solid {colors.border}',
    fontSize: 'sm',
    whiteSpace: 'nowrap',
    color: 'fg.muted',
    '&[data-bright]': { color: 'highlight' },
  },
})

export function TurnNote({ words }: { words: TurnWords | null }) {
  return words && <Words data-bright={words.bright || undefined}>{words.text}</Words>
}
