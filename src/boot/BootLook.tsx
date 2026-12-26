import { css } from 'styled-system/css'
import bootScript from 'virtual:boot-look'
import { BOOT_ID } from './record'

const column = { position: 'fixed', top: '0', bottom: '0', bg: 'surface.1' } as const

const classes = {
  rail: css({ ...column, left: '0', borderRight: '1px solid {colors.border}' }),
  panel: css({ ...column, right: '0', borderLeft: '1px solid {colors.border}' }),
  nav: css({ position: 'fixed', left: '0', right: '0', bottom: '0', bg: 'surface.1', borderTop: '1px solid {colors.border}' }),
}

const draw = `(() => { const __BOOT_CLASSES__ = ${JSON.stringify(classes)}; ${bootScript} })()`

const script = `(() => { const start = () => { ${draw} }; if (window.__afterAccount) window.__startBoard = start; else start() })()`

export function BootLook() {
  return (
    <>
      <div id={BOOT_ID} aria-hidden="true" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: '' }} />
      <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: script }} />
    </>
  )
}
