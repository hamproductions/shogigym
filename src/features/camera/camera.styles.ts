import { styled } from 'styled-system/jsx'
import { SvgPath } from '@/app/ui/Svg'

export const Panel = styled('section', {
  base: {
    position: 'fixed',
    right: '4',
    top: 'calc(16px + env(safe-area-inset-top, 0px))',
    zIndex: 'sticky',
    width: 'min(360px, calc(100vw - 32px))',
    display: 'flex',
    flexDirection: 'column',
    gap: '2',
    p: '3',
    borderRadius: 'xl',
    bg: 'panel',
    boxShadow: 'inset 0 0 0 1px {colors.border}, {shadows.lg}',
    fontSize: 'sm',
    color: 'fg.default',
    '&[data-moved]': { right: 'auto' },
    '&[data-docked]': {
      position: 'static',
      width: 'auto',
      flexShrink: '0',
      borderRadius: '0',
      boxShadow: 'none',
      borderBottom: '1px solid {colors.border}',
    },
  },
})

export const Header = styled('header', {
  base: {
    display: 'flex',
    alignItems: 'center',
    gap: '2',
    cursor: 'grab',
    touchAction: 'none',
    userSelect: 'none',
    '&:active': { cursor: 'grabbing' },
    '&[data-docked]': { cursor: 'default' },
  },
})

export const Title = styled('h2', { base: { flex: '1', m: '0', fontSize: 'md', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '2' } })

export const Viewport = styled('div', {
  base: {
    position: 'relative',
    borderRadius: 'md',
    overflow: 'hidden',
    bg: 'black',
    touchAction: 'none',
    userSelect: 'none',
    aspectRatio: 'var(--camera-aspect, 16 / 9)',
    width: 'min(100%, calc(45dvh * var(--camera-ratio, 1.78)))',
    '&[data-docked]': { width: 'min(100%, calc(30dvh * var(--camera-ratio, 1.78)))' },
    mx: 'auto',
    '&[data-collapsed]': { display: 'none' },
  },
})

export const Video = styled('video', { base: { display: 'block', width: '100%', height: '100%', objectFit: 'fill' } })

export const SideChip = styled('span', {
  base: {
    position: 'absolute',
    transform: 'translate(-50%, -50%)',
    px: '1.5',
    py: '0.5',
    borderRadius: 'sm',
    bg: 'overlay',
    color: 'fg.default',
    fontSize: '2xs',
    fontWeight: 'bold',
    pointerEvents: 'none',
    whiteSpace: 'nowrap',
  },
})

export const Choices = styled('div', {
  base: { position: 'absolute', insetInline: '2', bottom: '2', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2' },
})

export const Overlay = styled('svg', { base: { position: 'absolute', inset: '0', width: '100%', height: '100%', cursor: 'crosshair' } })

export const Row = styled('div', { base: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '2', minH: '9' } })

export const Status = styled('p', {
  base: {
    flex: '1',
    m: '0',
    h: '72px',
    overflow: 'hidden',
    lineHeight: 'snug',
    color: 'fg.default',
    display: 'flex',
    alignItems: 'center',
    '&[data-tone=warn]': { color: 'danger' },
    '&[data-collapsed]': { h: 'auto' },
  },
})

export const Rectified = styled('canvas', {
  base: {
    width: '72px',
    height: '72px',
    flexShrink: '0',
    borderRadius: 'sm',
    imageRendering: 'pixelated',
    boxShadow: 'inset 0 0 0 1px {colors.border}',
    '&[data-idle]': { visibility: 'hidden' },
    '&[data-collapsed]': { display: 'none' },
  },
})

export const Handle = styled('ellipse', {}, { forwardProps: ['cx', 'cy', 'rx', 'ry'] as string[] })

export const Dot = styled(
  'ellipse',
  {
    base: {
      fill: 'white',
      stroke: 'black',
      strokeWidth: '1',
      '&[data-state=added]': { fill: 'success' },
      '&[data-state=removed]': { fill: 'none', stroke: 'danger', strokeWidth: '2' },
    },
  },
  { forwardProps: ['cx', 'cy', 'rx', 'ry'] as string[] },
)

export const DebugText = styled('pre', {
  base: { m: '0', p: '2', borderRadius: 'sm', bg: 'black', color: 'white', fontSize: '2xs', lineHeight: '1.4', whiteSpace: 'pre-wrap', fontFamily: 'mono' },
})

export const Cell = styled(SvgPath, { base: { fill: 'accent', opacity: '0.45', '&[data-tone=warn]': { fill: 'danger' } } })
