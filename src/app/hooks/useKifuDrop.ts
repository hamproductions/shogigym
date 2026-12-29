import { useEffect } from 'react'
import { decodeKifuFile, isBareRecord } from '@/utils/kifu'
import { useLatest } from './useLatest'

const RECORD = /手合割|手数-|指し手|^\s*(position|startpos|sfen)\b|^V\d|^PI|^[+-]\d{4}[A-Z]{2}|[▲△☗☖][1-9１-９同]|^\s*\d+\s+[1-9１-９同]|"moves"/m

/** Drop a kifu file or paste its text anywhere on the page to load it. `onText` returns an error message or null. */
export function useKifuDrop(onText: (text: string) => string | null, onError: (message: string) => void) {
  const latest = useLatest({ onText, onError })
  useEffect(() => {
    const hasFiles = (e: DragEvent) => !!e.dataTransfer?.types.includes('Files')
    const over = (e: DragEvent) => {
      if (hasFiles(e)) e.preventDefault()
    }
    const drop = async (e: DragEvent) => {
      const file = e.dataTransfer?.files?.[0]
      if (!file) return
      e.preventDefault()
      const error = latest.current.onText(decodeKifuFile(await file.arrayBuffer()))
      if (error) latest.current.onError(error)
    }
    const paste = (e: ClipboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest('input, textarea, [contenteditable]')) return
      const text = e.clipboardData?.getData('text') ?? ''
      if (!RECORD.test(text) && !isBareRecord(text)) return
      e.preventDefault()
      const error = latest.current.onText(text)
      if (error) latest.current.onError(error)
    }
    window.addEventListener('paste', paste)
    window.addEventListener('dragover', over)
    window.addEventListener('drop', drop)
    return () => {
      window.removeEventListener('paste', paste)
      window.removeEventListener('dragover', over)
      window.removeEventListener('drop', drop)
    }
  }, [latest])
}
