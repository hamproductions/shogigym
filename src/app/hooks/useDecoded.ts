import { useEffect, useState } from 'react'

const decoded = new Map<string, HTMLImageElement>()

function decode(source: string) {
  const image = new Image()
  image.src = source
  return image.decode().then(
    () => void decoded.set(source, image),
    (error: unknown) => {
      console.warn('image not decoded', source, error)
      decoded.set(source, image)
    },
  )
}

export function useDecoded(sources: string[]) {
  const waiting = sources.filter((source) => !source.startsWith('data:') && !decoded.has(source))
  const key = waiting.join('|')
  const [, redraw] = useState(0)
  useEffect(() => {
    if (!key) return
    let live = true
    void Promise.all(key.split('|').map(decode)).then(() => live && redraw((n) => n + 1))
    return () => {
      live = false
    }
  }, [key])
  return !waiting.length
}
