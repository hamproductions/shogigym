import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Color } from 'tsshogi'
import { formationName, formationOf, QUIET_NAMES } from '@/utils/formation'
import { formationTagsAt, formationOpeningAt } from '@/utils/formationTags'
import { hasLegalMove, positionOf } from '@/utils/shogi'
import { say } from '@/utils/voice'
import { isRoom } from '@/appearance/rooms'
import { useSettings } from '@/appearance/settings'
import type { Tesuji } from '@/app/tesuji'
import { provenTesuji } from '@/utils/coach/ideas'
import type { BoardSession } from './useBoardSession'
import { useTransient } from './useTransient'

// `seal` is a fixed two-kanji stamp so it fits the seal box, whatever language the UI is in.
export type Announcement = { side: Color; name: string; kind: string; seal: string; key: number; at: number; tesuji?: boolean }

const WEAK = new Set(['壁銀', '壁金', '裸玉', '玉飛接近', '双玉接近', '端玉', '中段玉', '桂頭の玉', '歩切れ', '高跳びの桂', '退場の金'])

export function useAnnouncements({ sfen, preview, mode, cursor, game, sfens, position, visualMoving }: BoardSession, quiet = false) {
  const { t, i18n } = useTranslation()
  const { showTesuji, environment, readMoves } = useSettings()
  const three = isRoom(environment) || environment === 'battlefield'
  const [announce, setAnnounce] = useTransient<Announcement>(1800)
  const [tesujiNote, setTesujiNote] = useTransient<Tesuji & { at: number }>(6000)
  const announced = useRef<{ start: string; seen: Set<string> }>({ start: '', seen: new Set() })
  const lastCursor = useRef(0)
  useEffect(() => {
    if (visualMoving) return
    const stepped = cursor === lastCursor.current + 1
    lastCursor.current = cursor
    if (announced.current.start !== game.start || cursor === 0) {
      const startPosition = positionOf(game.start)
      const seen = new Set<string>()
      for (const color of [Color.BLACK, Color.WHITE]) {
        const f = formationOf(startPosition, color)
        for (const name of [f.strategy, f.castle]) if (name) seen.add(`${color}|${name}`)
      }
      announced.current = { start: game.start, seen }
    }
    if (preview || mode === 'tsume' || cursor === 0) return
    const tactics = showTesuji && !quiet && stepped && hasLegalMove(position)
    const tesuji = tactics && sfens[cursor - 1] ? provenTesuji(sfens[cursor - 1], game.moves[cursor - 1]) : null
    if (stepped && position.checked) {
      if (!hasLegalMove(position)) !three && say('ありがとうございました', true)
      else if (!readMoves) say('王手', true)
    }
    if (tesuji) {
      setAnnounce({
        side: positionOf(sfens[cursor - 1]).color,
        name: i18n.language === 'ja' ? tesuji.ja : tesuji.en,
        kind: t('app.tesuji'),
        seal: '手筋',
        key: Date.now(),
        at: cursor,
        tesuji: true,
      })
      setTesujiNote({ ...tesuji, at: cursor })
    }
    const tags = formationTagsAt(sfens, game.moves, cursor, game.detectionPreset)
    if (tactics && !tesuji) {
      const side = positionOf(sfens[cursor - 1]).color
      const technique = tags[side === Color.BLACK ? 0 : 1].findLast((tag) => tag.kind === 'technique' && tag.ply === cursor)
      const name = technique && !WEAK.has(technique.name) && formationName(technique.name, i18n.language)
      if (name) {
        setAnnounce({
          side,
          name,
          kind: t('app.tesuji'),
          seal: '手筋',
          key: Date.now(),
          at: cursor,
          tesuji: true,
        })
      }
    }
    if (!formationOpeningAt(sfens, game.moves, cursor, game.detectionPreset)) return
    for (const color of [Color.BLACK, Color.WHITE]) {
      for (const tag of tags[color === Color.BLACK ? 0 : 1].filter((tag) => tag.ply === cursor && tag.kind !== 'technique')) {
        const name = tag.name
        const shown = formationName(name, i18n.language)
        const kind = t(tag.kind === 'strategy' ? 'app.strategy' : 'app.castle')
        if (!shown || QUIET_NAMES.includes(name)) continue
        const id = `${color}|${name}`
        if (announced.current.seen.has(id)) continue
        announced.current.seen.add(id)
        if (!stepped || quiet) continue
        say(name)
        setAnnounce({
          side: color,
          name: shown,
          kind,
          seal: tag.kind === 'strategy' ? '戦法' : '囲い',
          key: Date.now(),
          at: cursor,
        })
        return
      }
    }
  }, [
    sfen,
    preview,
    mode,
    cursor,
    game.start,
    game.moves,
    game.detectionPreset,
    sfens,
    position,
    t,
    i18n.language,
    setAnnounce,
    setTesujiNote,
    showTesuji,
    readMoves,
    three,
    quiet,
    visualMoving,
  ])
  const onMoveLanded = (landedSfen: string) => {
    if (landedSfen === sfen && !preview && mode !== 'tsume' && cursor > 0 && position.checked && !hasLegalMove(position)) say('ありがとうございました', true)
  }
  return { announce, onMoveLanded, tesujiNote: showTesuji && tesujiNote && tesujiNote.at === cursor ? tesujiNote : null }
}
