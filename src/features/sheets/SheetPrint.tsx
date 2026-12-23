import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal, flushSync } from 'react-dom'
import { SheetBlocks } from './SheetBlocks'
import { Paper, Remember, SheetTitle } from './sheets.styles'
import { useText } from './useSheets'
import type { Sheet } from './types'

const PAGE_RATIO = 262 / 186

export function SheetPrint({ sheet }: { sheet: Sheet }) {
  const words = useText()
  const [printing, setPrinting] = useState(false)
  const paper = useRef<HTMLElement>(null)
  useEffect(() => {
    const show = () => flushSync(() => setPrinting(true))
    const hide = () => setPrinting(false)
    window.addEventListener('beforeprint', show)
    window.addEventListener('afterprint', hide)
    return () => {
      window.removeEventListener('beforeprint', show)
      window.removeEventListener('afterprint', hide)
    }
  }, [])
  useLayoutEffect(() => {
    const page = paper.current
    if (!printing || !page) return
    const { width, height } = page.getBoundingClientRect()
    page.style.zoom = String(Math.min(1, (width * PAGE_RATIO) / height))
  }, [printing])
  if (!printing) return null
  return createPortal(
    <Paper ref={paper} className="light" aria-hidden="true">
      <SheetTitle>{words(sheet.title)}</SheetTitle>
      <Remember>{words(sheet.remember)}</Remember>
      <SheetBlocks blocks={sheet.blocks} />
    </Paper>,
    document.body,
  )
}
