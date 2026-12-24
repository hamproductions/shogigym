import { styled } from 'styled-system/jsx'

/** The line that opens a folded part; the small arrow turns when it is open. */
export const FoldLine = styled('summary', {
  base: {
    display: 'flex',
    alignItems: 'center',
    gap: '2',
    minH: '11',
    cursor: 'pointer',
    fontSize: 'sm',
    _focusVisible: { outline: '2px solid {colors.accent}' },
    _before: { content: '"›"', fontSize: 'lg', lineHeight: '1', color: 'fg.muted' },
    'details[open] > &': { _before: { transform: 'rotate(90deg)' } },
  },
})
