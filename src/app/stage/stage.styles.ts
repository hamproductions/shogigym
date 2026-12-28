import { cva } from 'styled-system/css'
import { styled } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'

export const Stage = styled('main', {
  base: {
    '--stage-gutter': '{spacing.2}',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    minW: '0',
    minH: '0',
    background: 'radial-gradient(ellipse 65% 75% at 50% 48%, {colors.stage.glow}, transparent 70%)',
    '.app-shell[data-room] > &': { background: 'none' },
    '&:has([data-decision])': { justifyContent: 'safe center', overflowY: 'auto' },
    '.app-shell[data-arriving] > &': { visibility: 'hidden' },
    '.app-shell[data-arriving=switching] > &': { '& [data-board-host]': { visibility: 'visible', opacity: '0.45', pointerEvents: 'none' } },
    _compact: {
      gridRow: '1',
      '&[data-small-review], &[data-game-card], &[data-playing]': { overflowY: 'auto' },
      '&[data-position-card]': { '--review-band': 'max(44px, 2.5rem)' },
      '--stage-gutter': '{spacing.1.5}',
      '.app-shell[data-drawer-open][data-panel-side]:not([data-fs]) > &': { gridColumn: '1', gridRow: '2' },
    },
    _short: { '--stage-gutter': '{spacing.1}' },
  },
})

export const StageTools = styled('div', {
  base: {
    position: 'absolute',
    top: '2',
    right: '2',
    zIndex: 'hud',
    w: '244px',
    borderRadius: 'lg',
    bg: 'surface.1',
    boxShadow: 'inset 0 0 0 1px {colors.border}',
    overflow: 'hidden',
    '.app-shell[data-fs] &': { display: 'none' },
  },
})

export const FsExit = styled('button', {
  base: {
    display: 'none',
    '.app-shell[data-fs] &': {
      position: 'fixed',
      top: 'max(14px, env(safe-area-inset-top))',
      left: 'max(14px, env(safe-area-inset-left))',
      zIndex: 'promote',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '2',
      h: 'control.lg',
      p: '0 {spacing.4} 0 {spacing.3}',
      borderRadius: 'full',
      bg: 'overlay',
      color: 'fg.default',
      fontSize: 'sm',
      fontWeight: 'bold',
      boxShadow: 'inset 0 0 0 1px {colors.border}, {shadows.md}',
      _hover: { bg: 'panel' },
    },
  },
})

export const BoardWrap = styled('div', {
  base: {
    '--eval-bar-width': '22px',
    position: 'relative',
    flex: '1',
    display: 'flex',
    minH: '0',
    p: 'var(--stage-gutter)',
    '.app-shell:not([data-fs]) .app-stage:has(> .app-modebar, > .app-stage-tools) &': { pr: '260px', _compact: { pr: '0' } },
    '.app-shell[data-fs] &': { p: '0' },
    '&:has([data-decision=think])': { minH: 'min(68vw, 180px)', maxH: '139vw' },
    _compact: {
      '--eval-bar-width': '20px',
      '--camera-space': 'calc(40px + {spacing.5})',
      '&:has(.app-camera-buttons > button:nth-child(2))': { '--camera-space': 'calc(80px + {spacing.6})' },
      '&:has(.app-camera-buttons > button:nth-child(3))': { '--camera-space': 'calc(120px + {spacing.7})' },
      flexDirection: 'column',
      p: '0',
      '.app-stage[data-small-review] &, .app-stage[data-game-card] &, .app-stage[data-playing] &': { flex: '1 0 auto' },
      '.app-shell[data-drawer-open] &': { p: '0' },
    },
    _short: { '--eval-bar-width': '18px', p: '{spacing.1} var(--stage-gutter)' },
  },
})

export const BoardScene = styled('div', {
  base: {
    position: 'relative',
    display: 'flex',
    flex: '1',
    minW: '0',
    minH: '0',
    overflow: 'hidden',
    borderRadius: 'lg',
    boxShadow: '0 0 0 1px {colors.border}',
    '[data-previewing] &': {
      _after: { content: '""', position: 'absolute', inset: '0', border: '2px solid {colors.accent}', borderRadius: 'xl', pointerEvents: 'none' },
    },
    '.app-shell[data-room] &': { overflow: 'visible', boxShadow: 'none', _after: { position: 'fixed', zIndex: '-1', borderRadius: '0' } },
    _compact: {
      '--band': 'var(--review-band, 2.25rem)',
      containerName: 'board',
      containerType: 'inline-size',
      py: 'var(--band)',
      '&[data-decision]': { py: '0' },
      '.app-stage[data-small-review] &': { contain: 'size', '--band': '2.5rem', minH: 'calc(min(72vw, 254px) + 2 * var(--band))' },
      '.app-stage[data-game-card] &, .app-stage[data-playing] &': { contain: 'size', minH: 'calc(min(88vw, 320px) + 2 * var(--band))' },
      '.app-stage[data-playing] &': { '--band': 'max(44px, 2.5rem)' },
      borderRadius: '0',
      boxShadow: 'none',
      '.app-shell[data-drawer-open] &': { py: '0', '&:has([role=timer])': { pt: 'var(--band)' } },
    },
  },
})

export const BoardCorner = styled('div', {
  base: {
    display: 'contents',
    '&[data-caption]:has(.app-camera-buttons)': {
      position: 'absolute',
      top: 'max({spacing.2}, env(safe-area-inset-top))',
      right: 'max({spacing.2}, env(safe-area-inset-right))',
      maxW: 'calc(100% - {spacing.4})',
      zIndex: 'hud',
      display: 'flex',
      flexWrap: 'wrap-reverse',
      justifyContent: 'flex-end',
      alignItems: 'flex-start',
      gap: '2',
      pointerEvents: 'none',
      '& > [aria-hidden]': { position: 'static', maxW: '100%' },
      '& > .app-camera-buttons': { position: 'static', pointerEvents: 'auto', flexShrink: '0' },
    },
  },
})

export const BoardBox = styled('div', { base: { position: 'relative', display: 'flex', flex: '1', minW: '0', minH: '0' } })

export const peek = cva({
  base: {
    zIndex: 'hud',
    p: '{spacing.1.5} {spacing.3}',
    borderRadius: 'md',
    bg: 'overlay',
    color: 'fg.default',
    fontSize: 'sm',
    boxShadow: 'md',
    pointerEvents: 'none',
    _compact: { maxH: '4.5em', overflowY: 'auto', fontSize: 'xs' },
  },
  variants: {
    lessonPiece: {
      true: { _compact: { maxH: 'none', overflowY: 'visible', p: '4px 8px', lineHeight: 'snug' } },
    },
    placement: {
      caption: { position: 'static', maxW: '100%', whiteSpace: 'normal' },
      hint: {
        display: 'none',
        position: 'absolute',
        left: '50%',
        bottom: '54px',
        transform: 'translateX(-50%)',
        whiteSpace: 'nowrap',
        _compact: { display: 'block', top: '1', right: '120px', bottom: 'auto', left: '2', transform: 'none', whiteSpace: 'normal' },
      },
    },
  },
})

const mistakeBanner = {
  bg: 'var(--banner)',
  color: 'gofun',
  boxShadow: 'md',
}

export const BannerAction = styled(Button, { base: { flex: 'none' } })

export const banner = cva({
  base: {
    position: 'absolute',
    top: '42px',
    left: '50%',
    zIndex: 'hud',
    transform: 'translateX(-50%)',
    display: 'flex',
    alignItems: 'center',
    gap: '3',
    w: 'max-content',
    maxW: 'calc(100% - 24px)',
    p: '{spacing.1.5} {spacing.2} {spacing.1.5} {spacing.1.5}',
    borderRadius: 'lg',
    bg: 'overlay',
    color: 'fg.default',
    fontSize: 'sm',
    boxShadow: 'inset 0 0 0 1px {colors.border}, {shadows.md}',
    _narrow: {
      order: '-1',
      left: 'var(--stage-gutter)',
      right: 'var(--stage-gutter)',
      transform: 'none',
      flex: 'none',
      alignSelf: 'stretch',
      gap: '2',
      w: 'auto',
      maxW: 'none',
      m: '0',
      p: '{spacing.1} {spacing.1.5}',
      fontSize: '2xs',
      whiteSpace: 'nowrap',
      overflowX: 'auto',
      '.app-stage[data-game-card] &': {
        position: 'static',
        flexWrap: 'wrap',
        justifyContent: 'space-evenly',
        gap: '1',
        mx: 'var(--stage-gutter)',
        '& button': { flex: '1 1 auto', minH: '36px', px: '1.5' },
      },
    },
    _compact: {
      top: 'calc(var(--stage-gutter) + 3px)',
      '.app-stage[data-position-card] &': {
        position: 'absolute',
        top: '0',
        left: 'var(--stage-gutter)',
        right: 'var(--camera-space)',
        containerName: 'replay',
        containerType: 'inline-size',
        mx: '0',
        py: '0',
        w: 'auto',
        maxW: 'none',
        h: 'var(--review-band)',
        transform: 'none',
        flexWrap: 'nowrap',
        gap: '1',
        overflowX: 'auto',
        '& > span': { flex: '1 0 auto', whiteSpace: 'nowrap' },
        '& > button': { flex: '0 0 auto', minW: '44px', minH: '44px', px: '1.5' },
      },
      '.app-shell[data-focus] &': { position: 'fixed', top: 'auto', bottom: 'calc(62px + env(safe-area-inset-bottom))' },
    },
    '.app-panel &, .app-stage-tools &': {
      position: 'static',
      transform: 'none',
      flexWrap: 'wrap',
      gap: '2',
      w: 'auto',
      maxW: 'none',
      p: '{spacing.2.5} {spacing.3}',
      borderRadius: '0',
      borderTop: '1px solid {colors.border}',
      boxShadow: 'none',
    },
  },
  variants: {
    tone: {
      plain: {},
      branch: {},
      mistake: { '--banner': 'colors.danger.strong', ...mistakeBanner },
      ok: { '--banner': 'colors.success.strong', ...mistakeBanner },
    },
  },
  defaultVariants: { tone: 'plain' },
})

export const bannerSeal = cva({
  base: {
    flex: 'none',
    p: '{spacing.0.5} {spacing.2}',
    borderRadius: 'sm',
    bg: 'accent',
    color: 'accent.contrast',
    fontFamily: 'mincho',
    fontWeight: 'heavy',
    letterSpacing: '0.1em',
    '&:lang(en)': { letterSpacing: 'normal' },
  },
  variants: {
    tone: {
      plain: {},
      branch: { bg: 'info.fill' },
      mistake: { bg: 'gofun', color: 'var(--banner)' },
    },
  },
  defaultVariants: { tone: 'plain' },
})

export const bannerText = cva({
  base: { flex: '1 1 auto', minW: '0', _narrow: { overflow: 'hidden', textOverflow: 'ellipsis' } },
  variants: {
    fit: {
      wrap: {},
      tip: { whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
      hide: { _narrow: { display: 'none' } },
      short: { display: 'none', _compact: { display: 'inline', whiteSpace: 'nowrap', fontWeight: 'bold' } },
    },
  },
  defaultVariants: { fit: 'wrap' },
})

export const evalBarNumber = cva({
  base: {
    position: 'absolute',
    left: '0',
    right: '0',
    fontSize: '11px',
    fontWeight: 'bold',
    lineHeight: '1.15',
    textAlign: 'center',
    fontVariantNumeric: 'tabular-nums',
    _short: { fontSize: '10px' },
  },
  variants: {
    place: {
      bottom: { bottom: '6px', color: '#2a241e' },
      top: { top: '6px', color: '#f1eadb' },
    },
  },
})

export const promoteChoice = cva({
  base: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1.5',
    minW: '84px',
    p: '{spacing.2.5} {spacing.3} {spacing.2}',
    borderRadius: 'md',
    bg: 'surface.2',
    color: 'fg.default',
    fontSize: 'sm',
    fontWeight: 'bold',
    whiteSpace: 'nowrap',
    _hover: { bg: 'surface.3' },
  },
  variants: {
    kind: {
      yes: { boxShadow: 'inset 0 0 0 2px {colors.accent}' },
      no: {},
      cancel: { bg: 'transparent', boxShadow: 'inset 0 0 0 1px {colors.border.strong}', _hover: { bg: 'transparent' } },
    },
  },
})
