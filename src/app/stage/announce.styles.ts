import { cva } from 'styled-system/css'
import { styled } from 'styled-system/jsx'

const SOAKS = 'app-ink-soak var(--dries) var(--stays) ease-in both'
const PULLED = 'cubic-bezier(0.6, 0.05, 0.3, 1)'

export const announce = cva({
  base: {
    '--sumi': '#17110d',
    '--washi': '#fbf1de',
    '--pull': '260ms',
    '--slope-more': '0deg',
    position: 'absolute',
    zIndex: 'announce',
    pointerEvents: 'none',
    isolation: 'isolate',
    mask: 'var(--soak) center / 300% 300% no-repeat',
    transform: 'rotate(var(--slope-more))',
    animation: SOAKS,
    '&[data-ended]': { animation: `${SOAKS}, app-ink-end 140ms ease-out both` },
    _motionReduce: { '&[data-ended]': { visibility: 'hidden' } },
  },
  variants: {
    tone: {
      yours: { '--accent': '#d8432b' },
      theirs: { '--accent': '#3d74c6' },
    },
    stroke: {
      pull: {},
      hit: { '--pull': '170ms', '--slope-more': '-3deg' },
    },
  },
})

const swept = {
  position: 'absolute',
  inset: '0',
  mask: 'var(--front) 0% 0 / 250% 100% no-repeat',
} as const

export const Pull = styled('div', { base: { ...swept, animation: `app-ink-pull var(--pull) ${PULLED} both` } })

export const Ink = styled('div', {
  base: { position: 'absolute', inset: '0', bg: 'var(--sumi)', mask: 'var(--ink) center / 100% 100% no-repeat' },
})

export const Thread = styled('div', {
  base: {
    position: 'absolute',
    left: '7%',
    right: '1%',
    top: '80%',
    h: '14%',
    bg: 'var(--accent)',
    transform: 'rotate(var(--slope))',
    transformOrigin: 'left',
    mask: 'var(--thread) center / 100% 100% no-repeat',
  },
})

export const Letters = styled('div', {
  base: {
    ...swept,
    display: 'flex',
    alignItems: 'center',
    gap: 'calc(var(--seal) * 0.32)',
    h: 'calc(var(--middle) * 2)',
    pl: '10.5%',
    color: 'var(--washi)',
    whiteSpace: 'nowrap',
    transform: 'rotate(var(--slope))',
    transformOrigin: '20% 50%',
    animation: `app-ink-pull var(--pull) calc(var(--pull) * 0.3) ${PULLED} both`,
  },
})

export const glyph = cva({
  base: {
    fontSize: 'var(--letter)',
    lineHeight: '1',
    textShadow: '0 0 0.1em var(--sumi), 0 0 0.22em var(--sumi)',
  },
  variants: {
    hand: {
      brush: {
        fontFamily: "'Yuji Boku', 'Yuji Syuku', {fonts.mincho}",
        fontWeight: '400',
        letterSpacing: '-0.02em',
        WebkitTextStroke: '0.022em var(--washi)',
      },
      print: { fontFamily: "'Ink Print', {fonts.mincho}", fontWeight: 'heavy', letterSpacing: '0' },
    },
  },
})

export const Seal = styled('span', {
  base: {
    flex: 'none',
    display: 'grid',
    placeItems: 'center',
    minW: 'var(--seal)',
    p: 'calc(var(--seal) * 0.14) calc(var(--seal) * 0.1)',
    borderRadius: 'calc(var(--seal) * 0.12)',
    color: 'var(--washi)',
    bg: '#c0341f',
    fontFamily: "'Yuji Boku', 'Yuji Syuku', {fonts.mincho}",
    fontSize: 'calc(var(--seal) * 0.72)',
    lineHeight: '1.02',
    writingMode: 'vertical-rl',
    WebkitTextStroke: '0.02em var(--washi)',
    transform: 'rotate(5deg)',
    animation: 'app-ink-seal 130ms calc(var(--pull) * 1.35) ease-out both',
  },
})
