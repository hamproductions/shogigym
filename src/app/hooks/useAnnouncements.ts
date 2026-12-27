import { useCallback, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Color, reverseColor, type ImmutablePosition } from 'tsshogi'
import { formationName, formationOf, QUIET_NAMES } from '@/utils/formation'
import { formationTagsAt, formationOpeningAt, useFormationRules } from '@/utils/formationTags'
import { checkScene } from '@/rendering/checkWay'
import { hasLegalMove, PIECE_CHAR, positionOf } from '@/utils/shogi'
import { say } from '@/utils/voice'
import { isRoom } from '@/appearance/rooms'
import { useSettings } from '@/appearance/settings'
import type { Tesuji } from '@/app/tesuji'
import { provenTesuji } from '@/utils/coach/ideas'
import { DRIES, staysOf, warmInk } from '@/app/stage/brushInk'
import { nameCheck } from '@/rendering/namedCheck'
import type { BoardSession } from './useBoardSession'
import { tellingName } from './tellingName'
import { useLatest } from './useLatest'
import { useTransient } from './useTransient'

// `seal` is a fixed two-kanji stamp so it fits the seal box, whatever language the UI is in.
export type Announcement = { side: Color; name: string; kind: string; seal: string; key: number; at: number; check?: boolean }

export const plyOf = ({ preview, cursor, trial }: BoardSession) => (preview ? preview.base + preview.step : cursor) + (trial?.moves.length ?? 0)

function checkCall(position: ImmutablePosition, name: string, at: number): Announcement {
  const givers = checkScene(position)?.lines ?? []
  const giver = givers[0] && position.board.at(givers[0].from)
  const seal = name !== '王手' ? '王手' : givers.length > 1 ? '両' : giver ? PIECE_CHAR[giver.type] : '王'
  return { side: reverseColor(position.color), name, kind: '', seal, key: Date.now(), at, check: true }
}

const drawnFlat = () => !!document.querySelector('.app-board-scene [data-board-host] svg')

const WEAK = new Set(['壁銀', '壁金', '裸玉', '玉飛接近', '双玉接近', '端玉', '中段玉', '桂頭の玉', '歩切れ', '高跳びの桂', '退場の金'])

export function useAnnouncements(session: BoardSession, quiet = false) {
  const { sfen, prevSfen, preview, mode, cursor, plyBase, game, sfens, position, visualMoving } = session
  const ply = plyOf(session)
  const { t, i18n } = useTranslation()
  const { showTesuji, environment, readMoves, power } = useSettings()
  const three = isRoom(environment) || environment === 'battlefield'
  const [announce, setAnnounce] = useTransient<Announcement>(7000)
  const shown = useRef<Announcement | null>(null)
  const waiting = useRef(0)
  const now = useLatest({ ply, sfen, checked: position.checked })
  const [tesujiNote, setTesujiNote] = useTransient<Tesuji & { at: number }>(6000)
  const announced = useRef<{ start: string; seen: Set<string> }>({ start: '', seen: new Set() })
  const lastCursor = useRef(0)
  const lastSfen = useRef('')
  const unnamed = useRef<number | null>(null)
  const rules = useFormationRules()
  useEffect(() => {
    window.addEventListener('pointerdown', warmInk, { once: true })
    return () => window.removeEventListener('pointerdown', warmInk)
  }, [])
  const tell = useCallback(
    (next: Announcement, spoken?: string) => {
      const appear = () => {
        shown.current = { ...next, key: Date.now() }
        setAnnounce(shown.current)
        if (spoken) say(spoken)
      }
      window.clearTimeout(waiting.current)
      if (next.seal === '王手' && !next.check) nameCheck(now.current.sfen)
      const before = shown.current
      const left = before && before.at < next.at && !now.current.checked ? before.key + staysOf(before.name) + DRIES - Date.now() : 0
      if (left <= 0) return appear()
      waiting.current = window.setTimeout(() => now.current.ply >= next.at && appear(), left)
    },
    [now, setAnnounce],
  )
  useEffect(() => () => window.clearTimeout(waiting.current), [])
  useEffect(() => {
    if (visualMoving) return
    const stepped = !!prevSfen && lastSfen.current === prevSfen
    lastSfen.current = sfen
    if (stepped) nameCheck('')
    const calledIn3D = !drawnFlat() && (isRoom(environment) || (environment === 'battlefield' && power))
    if (stepped && !calledIn3D && position.checked && hasLegalMove(position)) tell(checkCall(position, t('app.check'), ply))
  }, [sfen, prevSfen, ply, position, visualMoving, environment, power, t, tell])
  useEffect(() => {
    if (visualMoving) return
    const stepped = cursor === lastCursor.current + 1
    lastCursor.current = cursor
    const fresh = stepped || unnamed.current === cursor
    unnamed.current = fresh && !rules ? cursor : null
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
    const tactics = showTesuji && !quiet && fresh && hasLegalMove(position)
    const tesuji = tactics && sfens[cursor - 1] ? provenTesuji(sfens[cursor - 1], game.moves[cursor - 1]) : null
    if (stepped && position.checked) {
      if (!hasLegalMove(position)) !three && say('ありがとうございました', true)
      else if (!readMoves) say('王手', true)
    }
    const mover = positionOf(sfens[cursor - 1]).color
    if (tesuji && stepped) {
      tell({
        side: mover,
        name: i18n.language === 'ja' ? tesuji.ja : tesuji.en,
        kind: t('app.tesuji'),
        seal: position.checked ? '王手' : '手筋',
        key: 0,
        at: cursor,
      })
      setTesujiNote({ ...tesuji, at: cursor })
    }
    const tags = formationTagsAt(sfens, game.moves, cursor, game.detectionPreset)
    if (tactics && !tesuji) {
      const technique = tags[mover === Color.BLACK ? 0 : 1].findLast((tag) => tag.kind === 'technique' && tag.ply === cursor)
      const name = technique && !WEAK.has(technique.name) && formationName(technique.name, i18n.language)
      if (name) tell({ side: mover, name, kind: t('app.tesuji'), seal: position.checked ? '王手' : '手筋', key: 0, at: cursor })
    }
    if (!fresh || quiet || (mode === 'drill' && plyBase > 0) || !formationOpeningAt(sfens, game.moves, cursor, game.detectionPreset)) return
    const { seen } = announced.current
    if (tesuji && !seen.has(`${mover}|${tesuji.ja}`)) {
      if (rules) seen.add(`${mover}|${tesuji.ja}`)
      return
    }
    const earned = [mover, reverseColor(mover)].map((side) => ({
      side,
      tags: tags[side === Color.BLACK ? 0 : 1].filter(
        ({ ply, kind, name }) =>
          ply === cursor && kind !== 'technique' && !QUIET_NAMES.includes(name) && !seen.has(`${side}|${name}`) && formationName(name, i18n.language),
      ),
    }))
    for (const { side, tags } of earned) for (const { name } of tags) seen.add(`${side}|${name}`)
    const first = earned.find(({ tags }) => tags.length)
    const tag = first && tellingName(first.tags)
    if (!tag) return
    tell(
      {
        side: first.side,
        name: formationName(tag.name, i18n.language)!,
        kind: t(tag.kind === 'strategy' ? 'app.strategy' : 'app.castle'),
        seal: position.checked ? '王手' : tag.kind === 'strategy' ? '戦法' : '囲い',
        key: 0,
        at: cursor,
      },
      tag.name,
    )
  }, [
    sfen,
    preview,
    mode,
    cursor,
    plyBase,
    game.start,
    game.moves,
    game.detectionPreset,
    sfens,
    position,
    t,
    i18n.language,
    tell,
    setTesujiNote,
    showTesuji,
    readMoves,
    three,
    quiet,
    visualMoving,
    rules,
  ])
  const onMoveLanded = (landedSfen: string) => {
    if (landedSfen === sfen && !preview && mode !== 'tsume' && cursor > 0 && position.checked && !hasLegalMove(position)) say('ありがとうございました', true)
  }
  return {
    announce: quiet && !announce?.check ? null : announce,
    onMoveLanded,
    tesujiNote: !quiet && showTesuji && tesujiNote && tesujiNote.at === cursor ? tesujiNote : null,
  }
}
