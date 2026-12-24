import type { Entry } from './script'

export function anchorText(ja: boolean, anchor: NonNullable<Entry['anchor']>, ply: number) {
  if (anchor === 'branch') return ja ? `${ply}手目に戻りました。ここから、別の手を見ます。` : `Back after move ${ply}. Now look at another move.`
  if (!ply) return ja ? 'この章の最初の局面に戻りました。' : 'Back at the start of this chapter.'
  return ja ? `レッスンの続きに戻りました（${ply}手目）。` : `Back to the lesson, after move ${ply}.`
}
