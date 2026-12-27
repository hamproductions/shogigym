import { css } from 'styled-system/css'
import { styled } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'

export const ModeBarHeader = styled('header', {
  base: {
    position: 'relative',
    zIndex: 'hud',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: '3',
    m: '{spacing.3} var(--stage-gutter) 0',
    p: '{spacing.2} {spacing.3} {spacing.2} {spacing.2}',
    borderRadius: 'lg',
    bg: 'overlay',
    boxShadow: 'inset 0 0 0 1px {colors.border}, {shadows.sm}',
    '.app-shell[data-fs] &': { display: 'none' },
    '&[data-in-panel]': {
      flex: 'none',
      gap: '2',
      m: '0',
      p: '{spacing.2.5} {spacing.3}',
      borderRadius: '0',
      bg: 'transparent',
      borderBottom: '1px solid {colors.border}',
      boxShadow: 'none',
      justifyContent: 'flex-start',
      _short: { gap: '{spacing.1.5} {spacing.1}', p: '1.5' },
    },
    '.app-stage > &&': {
      position: 'absolute',
      top: '2',
      right: '2',
      w: '244px',
      m: '0',
      borderRadius: 'lg',
      bg: 'surface.1',
      boxShadow: 'inset 0 0 0 1px {colors.border}',
      _compact: { position: 'static', w: 'auto' },
    },
    _compact: { display: 'contents' },
    _short: {
      gap: '2',
      m: '{spacing.1} var(--stage-gutter) 0',
      p: '{spacing.1} {spacing.2} {spacing.1} {spacing.1}',
    },
  },
  variants: {
    mode: {
      spar: { '--mode': 'colors.mode.spar' },
      analyze: { '--mode': 'colors.mode.analyze' },
      study: { '--mode': 'colors.mode.study' },
      quiz: { '--mode': 'colors.mode.quiz' },
      drill: { '--mode': 'colors.mode.drill' },
      tsume: { '--mode': 'colors.mode.tsume' },
      tesuji: { '--mode': 'colors.mode.tesuji' },
      view: { '--mode': 'colors.mode.analyze' },
    },
  },
})

export const Evaluation = styled('div', {
  base: {
    display: 'contents',
    _compact: {
      order: '9',
      flex: 'none',
      display: 'flex',
      m: '0 var(--stage-gutter) {spacing.1}',
      '[data-sheet-up] > &': { m: '0' },
      '&[data-blank]': { visibility: 'hidden' },
    },
  },
})

export const Controls = styled('div', {
  base: {
    display: 'contents',
    _compact: {
      order: '10',
      flex: 'none',
      display: 'flex',
      flexWrap: 'nowrap',
      alignItems: 'center',
      gap: '1',
      maxW: '100%',
      m: '0 var(--stage-gutter) var(--stage-gutter)',
      p: '{spacing.1.5} {spacing.1.5} max({spacing.1.5}, env(safe-area-inset-bottom))',
      borderRadius: 'lg',
      bg: 'overlay',
      boxShadow: 'inset 0 0 0 1px {colors.border}',
      '.app-shell[data-covered] &': { visibility: 'hidden' },
      '@media (max-width: 360px)': { m: '0 {spacing.0.5} var(--stage-gutter)' },
      '.app-shell[data-focus] &': {
        position: 'fixed',
        left: '0',
        right: '0',
        bottom: '0',
        zIndex: 'hud',
        h: 'calc(56px + env(safe-area-inset-bottom))',
        m: '0',
        px: '2',
        borderRadius: '0',
        bg: 'surface.1',
        boxShadow: 'inset 0 1px 0 {colors.border}',
        '@media (max-width: 360px)': { '&:has(.app-seg)': { px: '4px', gap: '4px' } },
      },
      '.app-shell[data-choosing] &': { display: 'none' },
    },
  },
})

export const BarButton = styled(Button, {
  base: {
    flex: 'none',
    whiteSpace: 'nowrap',
    _compact: { w: '40px', minW: '40px', h: '40px', minH: '40px', p: '0', justifyContent: 'center', fontSize: 'xs' },
    _short: { justifyContent: 'center', minW: '38px', minH: '38px', px: '2', py: '1' },
  },
})

export const PhoneBack = styled(BarButton, { base: { display: 'none', _compact: { display: 'inline-flex' } } })

export const barIcon = css({ _compact: { w: '18px', h: '18px' } })

export const barSegments = css({
  _compact: {
    flexShrink: '0',
    flexWrap: 'nowrap',
    gap: '4px',
    '& [data-part=item]': {
      minW: '46px',
      minH: '38px',
      px: '2px',
      fontSize: 'xs',
      lineHeight: 'tight',
      whiteSpace: 'nowrap',
      justifyContent: 'center',
    },
  },
})

export const Tools = styled('div', {
  base: {
    display: 'contents',
    _compact: {
      flex: '1',
      display: 'flex',
      alignItems: 'center',
      gap: '1',
      minW: '0',
      h: '40px',
      overflowX: 'auto',
      scrollbarWidth: 'none',
      containerType: 'size',
      containerName: 'tools',
    },
  },
})

export const ControlIcon = styled('span', { base: { display: 'none', _compact: { display: 'inline-flex' }, _short: { display: 'inline-flex' } } })

export const ControlLabel = styled('span', { base: { _compact: { display: 'none' }, _short: { display: 'none' } } })

export const HelpToggle = styled(BarButton, {
  base: { _on: { bg: 'success.soft', color: 'success', boxShadow: 'none' }, _compact: { order: '5', ml: 'auto' } },
})

export const TakeBack = styled(BarButton, { base: { _compact: { order: '2' } } })

export const MiniNav = styled('div', { base: { flex: 'none', display: 'flex', gap: '1', _compact: { order: '6', gap: '0.5', ml: '0' } } })

export const MiniNavButton = styled(BarButton, { base: { minW: '34px' } })

export const PanelToggle = styled(MiniNavButton, { base: { '.app-panel &': { display: 'none' } } })

export const MiniStep = styled(MiniNavButton, {
  base: {
    _compact: { display: 'inline-flex' },
    '[data-panel-open] > &': { display: 'none', _compact: { display: 'inline-flex' } },
  },
})

export const MiniWideLabel = styled('span', { base: { display: 'none' } })

export const barSelect = css({ w: 'auto', flex: 'none', '& [data-part=trigger]': { maxW: '14em', fontSize: 'sm', _compact: { maxW: '11em', minH: '38px' } } })

export const watchSelect = css({ w: 'auto', '& [data-scope=select][data-part=trigger]': { maxW: '200px', fontSize: 'xs' } })
