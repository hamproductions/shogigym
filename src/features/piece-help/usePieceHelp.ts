import { useEffect, useSyncExternalStore } from 'react'
import { teachesPieces } from '@/app/modes/drill/pieces'
import { guided, plainCodes, withPlain } from '@/appearance/pieceHelp'
import { setSettings, useSettings, type Settings } from '@/appearance/settings'
import { finishedChapters } from '@/data/curriculum'
import { askedAbout, piecesToAsk, progress, subscribeProgress } from './progress'

type Place = { courseId?: string; resting: boolean }

const showsGuides = ({ environment }: Settings) => environment !== 'battlefield' && environment !== 'diagram'

const begun = () => [...finishedChapters()].some(teachesPieces)

export function usePieceHelp({ courseId, resting }: Place) {
  const settings = useSettings()
  const kept = useSyncExternalStore(subscribeProgress, progress, progress)
  const learning = !!courseId && teachesPieces(courseId) && settings.moveHelp === 'new' && showsGuides(settings)
  const lines = guided(settings)
  useEffect(() => {
    if (!learning || lines) return
    if (begun()) setSettings({ moveHelp: 'on' })
    else setSettings({ pieceGuide: 'lines' })
  }, [learning, lines])
  const codes = resting && lines && showsGuides(settings) ? piecesToAsk(kept, settings) : []
  return {
    intro: learning && lines && !codes.length,
    codes,
    keepLines: () => setSettings({ moveHelp: 'on' }),
    noLines: () => setSettings({ pieceGuide: 'none', moveHelp: 'never' }),
    hide: () => {
      askedAbout(codes)
      setSettings({ moveHelp: 'on', plainPieces: withPlain([...plainCodes(settings), ...codes]) })
    },
    keep: () => {
      askedAbout(codes)
      setSettings({ moveHelp: 'on' })
    },
    never: () => setSettings({ moveHelp: 'never' }),
  }
}

export type PieceHelp = ReturnType<typeof usePieceHelp>
