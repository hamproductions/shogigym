import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { winRate } from '@/utils/analysis'
import { squareName } from '@/utils/notation'
import { useLayout } from '@/app/hooks/useLayout'
import { useView } from '@/app/hooks/useView'
import { useMovePlayback } from '@/app/hooks/useAutoplay'
import { useSettings } from '@/appearance/settings'
import type { Confirm } from '@/app/types'
import { keyOf, type BoardHandle, type TargetKind } from './TaikyokuBoard'
import { catalog, cellAt, same, type EngineMove, type Pos } from './notation'
import { PLY_LIMIT, useTaikyoku, type LogEntry, type TimelineEntry } from './useTaikyoku'

function webglSupported() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return !!gl
  } catch {
    return false
  }
}

const STATE_KEY = 'joseki-practice:taikyoku:v1'

export function useTaikyokuView() {
  const { t } = useTranslation()
  const { lang, assist } = useSettings()
  const board = useRef<BoardHandle>(null)
  const newGameButton = useRef<HTMLButtonElement>(null)
  const [confirm, setConfirm] = useState<Confirm | null>(null)
  const [selected, setSelected] = useState<Pos | null>(null)
  const [inspected, setInspected] = useState<Pos | null>(null)
  const [view, setView] = useState<'3d' | 'map'>(() => (webglSupported() ? '3d' : 'map'))
  const [setup, setSetup] = useState<{ done: number; total: number } | null>(null)
  const [boardError, setBoardError] = useState('')
  const layout = useLayout({ mode: 'taikyoku', needsPicking: false, welcome: false })
  const panelOpen = !layout.panelHidden
  const setPanelOpen = (open: boolean) => layout.setPanel({ hidden: !open })
  const [tab, setTab] = useState<'coach' | 'engine' | 'moves'>('coach')
  const rightTab = layout.twoPanels && tab === 'moves' ? 'coach' : tab
  const hud = useView()
  const { showControl, setShowControl } = hud
  const [showSettings, setShowSettings] = useState(false)
  const [showPalette, setShowPalette] = useState(false)
  const [playing, setPlaying] = useState(false)
  const restoreStarted = useRef(false)
  const [storageReady, setStorageReady] = useState(false)
  const [stateError, setStateError] = useState('')
  const [showBest, setShowBest] = useState(true)
  const [route, setRoute] = useState<EngineMove | null>(null)
  const [choice, setChoice] = useState<{ to: Pos; options: EngineMove[] } | null>(null)

  const pieceName = useCallback(
    (key: string) => {
      const info = catalog[key]
      return info ? (lang === 'ja' ? info.k || key : info.n) : key
    },
    [lang],
  )

  const onEvent = useCallback((entry?: Omit<LogEntry, 'text'>) => {
    if (!entry || entry.ply === 0) {
      setSelected(null)
      setInspected(null)
      setRoute(null)
    }
    setChoice(null)
  }, [])

  const {
    timeline,
    timelineEntries,
    cursor,
    seek,
    game,
    thinking,
    score,
    auto,
    setAuto,
    strength,
    setStrength,
    winner,
    error,
    play,
    undo,
    reset: resetGame,
    engineMove,
    analysis,
    evaluations,
    restoring,
    exportState,
    importState,
  } = useTaikyoku(onEvent, assist)
  const closeConfirm = () => {
    setConfirm(null)
    requestAnimationFrame(() => newGameButton.current?.focus())
  }
  const reset = () => {
    if (!game || restoring) return
    setPlaying(false)
    if (timeline.length && !winner) setConfirm({ text: t('newGame.endCurrent'), run: resetGame })
    else resetGame()
  }
  const trackedGame = useRef(game)
  useEffect(() => {
    if (!game || trackedGame.current === game) return
    trackedGame.current = game
    const follow = (pos: Pos | null) => {
      if (!pos) return null
      const destination = game.previous && game.last && same(pos, game.last.from) ? game.last.to : pos
      const before = game.previous ? cellAt(game.previous.grid, pos) : null
      const after = cellAt(game.snap.grid, destination)
      return after && (!before || before.side === after.side) ? destination : null
    }
    setSelected(follow)
    setInspected((pos) => {
      if (pos && game.previous && !cellAt(game.previous.grid, pos)) return pos
      return follow(pos)
    })
    setRoute((current) => (current && game.last && same(current.from, game.last.from) ? null : current))
  }, [game])

  /** The stored game as this tab last read or wrote it. */
  const storedText = useRef<string | null>(null)
  const storedElsewhere = useCallback(() => {
    const text = localStorage.getItem(STATE_KEY)
    return text !== storedText.current ? text : null
  }, [])
  useEffect(() => {
    if (!game || restoreStarted.current) return
    restoreStarted.current = true
    let saved: unknown
    try {
      const text = localStorage.getItem(STATE_KEY)
      storedText.current = text
      if (text) saved = JSON.parse(text)
    } catch {
      setStateError(t('taikyoku.state.invalid'))
    }
    if (!saved) return setStorageReady(true)
    void importState(saved).then((valid) => {
      if (!valid) setStateError(t('taikyoku.state.invalid'))
      setStorageReady(valid)
    })
  }, [game, importState, t])

  useEffect(() => {
    if (!storageReady || !game || restoring || thinking) return
    try {
      if (storedElsewhere()) return
      const text = JSON.stringify(exportState())
      localStorage.setItem(STATE_KEY, text)
      storedText.current = text
    } catch {
      setStateError(t('games.couldNotSaveBrowserStorage'))
    }
  }, [storageReady, game, restoring, thinking, storedElsewhere, exportState, t])

  // The tab in front takes over what another one stored. Until then this one stores nothing, or its old moves would replace the new ones.
  useEffect(() => {
    if (!storageReady || restoring || thinking) return
    const catchUp = () => {
      if (document.hidden) return
      try {
        const text = storedElsewhere()
        if (!text) return
        storedText.current = text
        void importState(JSON.parse(text))
      } catch {
        setStateError(t('taikyoku.state.invalid'))
      }
    }
    catchUp()
    document.addEventListener('visibilitychange', catchUp)
    window.addEventListener('focus', catchUp)
    return () => {
      document.removeEventListener('visibilitychange', catchUp)
      window.removeEventListener('focus', catchUp)
    }
  }, [storageReady, restoring, thinking, storedElsewhere, importState, t])

  const saveState = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(exportState(), null, 2)], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `taikyoku-${new Date().toISOString().replaceAll(':', '-')}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  const humanTurn = !!game && !error && game.moves.length < PLY_LIMIT && !winner && !auto && !thinking && game.snap.turn === 'b'
  const playableFocus = selected ?? inspected

  // legal moves of the selected piece, grouped by the square the player taps
  const byTarget = useMemo(() => {
    const map = new Map<string, EngineMove[]>()
    if (!game || !playableFocus || !humanTurn) return map
    for (const m of game.legal) {
      if (!same(m.from, playableFocus)) continue
      const stays = same(m.from, m.to)
      if (stays && !(m.mid && cellAt(game.snap.grid, m.mid))) continue // jitto: the pass button
      const at = stays && m.mid ? m.mid : m.to
      const key = keyOf(at)
      map.set(key, [...(map.get(key) ?? []), m])
    }
    return map
  }, [game, playableFocus, humanTurn])

  const jitto = useMemo(
    () =>
      game && playableFocus && humanTurn
        ? game.legal.find((m) => same(m.from, playableFocus) && same(m.to, playableFocus) && !(m.mid && cellAt(game.snap.grid, m.mid)))
        : undefined,
    [game, playableFocus, humanTurn],
  )

  const targets = useMemo(() => {
    const map = new Map<string, TargetKind>()
    if (!game) return map
    byTarget.forEach((_, key) => {
      const [file, rank] = key.split(',').map(Number)
      map.set(key, cellAt(game.snap.grid, { file, rank }) ? 'capture' : 'step')
    })
    const focus = selected ?? inspected
    const cell = focus ? cellAt(game.snap.grid, focus) : null
    if (focus && cell && !selected) {
      for (const move of game.sideMoves[cell.side]) {
        if (!same(move.from, focus)) continue
        const target = same(move.from, move.to) ? move.mid : move.to
        if (target) map.set(keyOf(target), cellAt(game.snap.grid, target) ? 'capture' : 'step')
      }
    }
    if (route && focus && same(route.from, focus)) {
      if (route.mid) map.set(keyOf(route.mid), 'via')
      if (!same(route.from, route.to)) map.set(keyOf(route.to), cellAt(game.snap.grid, route.to) ? 'capture' : 'step')
    }
    choice?.options.forEach((m) => {
      if (m.mid && !same(m.mid, choice.to)) map.set(keyOf(m.mid), 'via')
    })
    return map
  }, [game, byTarget, choice, selected, inspected, route])

  const commit = useCallback(
    (move: EngineMove) => {
      setSelected(null)
      setInspected(move.from)
      setChoice(null)
      if (timeline[cursor] === move.text) return seek(cursor + 1, true)
      const later = timeline.length - cursor
      if (!later) return play(move)
      setConfirm({
        text: t('taikyoku.playFromHere.ask', { count: later }),
        run: () => play(move),
        yes: t('taikyoku.playFromHere.yes'),
        no: t('taikyoku.playFromHere.no'),
      })
    },
    [play, seek, timeline, cursor, t],
  )

  const onCell = useCallback(
    (pos: Pos) => {
      if (!game) return
      const focus = selected ?? inspected
      if (focus && same(pos, focus)) {
        setSelected(null)
        setInspected(null)
        setChoice(null)
        setRoute(null)
        return
      }
      const piece = cellAt(game.snap.grid, pos)
      if (humanTurn) {
        const options = byTarget.get(keyOf(pos))
        if (options?.length === 1) return commit(options[0])
        if (options) return setChoice({ to: pos, options })
      }
      if (inspected && !same(pos, inspected)) {
        const from = cellAt(game.snap.grid, inspected)
        const preview = from && game.sideMoves[from.side].find((move) => same(move.from, inspected) && same(move.to, pos))
        if (preview) return setRoute(preview)
      }
      setChoice(null)
      setRoute(null)
      setTab('coach')
      setPanelOpen(true)
      if (piece?.side === 'b') {
        setSelected(pos)
        setInspected(null)
        return
      }
      setSelected(null)
      setInspected(pos)
    },
    [game, humanTurn, selected, inspected, byTarget, commit],
  )

  const focusPos = selected ?? inspected
  const focusCell = game && focusPos ? cellAt(game.snap.grid, focusPos) : null
  const info = focusCell ? catalog[focusCell.key] : null
  const promoted = info?.p ? catalog[info.p] : null
  const coverage = game && focusPos ? game.control.get(keyOf(focusPos)) : null
  const peekTargets = useMemo(() => {
    if (!game || !focusPos || !focusCell) return []
    return [...game.control].flatMap(([key, cell]) => {
      if (!cell[focusCell.side].some((from) => same(from, focusPos))) return []
      const [file, rank] = key.split(',').map(Number)
      return [{ file, rank }]
    })
  }, [game, focusPos, focusCell])
  const arrows = useMemo(() => {
    if (route && focusPos && same(route.from, focusPos)) return [{ move: route, color: '#c8442f' }]
    if (inspected && !focusCell) {
      return (['b', 'w'] as const).flatMap((side) =>
        (coverage?.[side] ?? []).map((from) => ({
          move: { from, to: inspected, mid: null, promote: false, text: '' },
          color: side === 'b' ? '#1f7ae0' : '#d2402a',
        })),
      )
    }
    return assist && showBest && !winner && analysis ? [{ move: analysis.bestmove, color: '#c8442f', label: t('app.best') }] : []
  }, [route, focusPos, inspected, focusCell, coverage, assist, showBest, winner, analysis, t])

  const optionLabel = (m: EngineMove) => {
    const base = same(m.from, m.to) ? t('taikyoku.opt.igui') : m.mid ? t('taikyoku.opt.via', { square: squareName(m.mid) }) : t('taikyoku.opt.move')
    return m.promote ? `${base} · ${t('taikyoku.opt.promote')}` : base
  }

  const status = (() => {
    if (error) return t('taikyoku.status.error')
    if (!game) return t('taikyoku.status.loading')
    if (winner) return t('taikyoku.status.won', { who: t(winner === 'b' ? 'taikyoku.sente' : 'taikyoku.gote') })
    if (game.moves.length >= PLY_LIMIT) return t('taikyoku.status.limit')
    if (!game.legal.length) return t('taikyoku.status.noLegal')
    if (thinking) return t('taikyoku.status.thinking')
    if (auto) return t('taikyoku.status.auto')
    return t(game.snap.turn === 'b' ? 'taikyoku.status.yourMove' : 'taikyoku.status.paused')
  })()

  const royals = useMemo(() => {
    if (!game) return []
    return game.snap.grid.flatMap((row, rank) =>
      row.flatMap((cell, file) => (cell && catalog[cell.key]?.r ? [{ cell, pos: { file: file + 1, rank: rank + 1 } }] : [])),
    )
  }, [game])

  const navigate = (index: number) => {
    if (restoring) return
    setPlaying(false)
    setSelected(null)
    setInspected(null)
    setChoice(null)
    seek(index)
  }
  const playbackStep = useCallback(() => seek(cursor + 1, true), [seek, cursor])
  const stopPlayback = useCallback(() => setPlaying(false), [])
  useMovePlayback(playing, !thinking, cursor < timeline.length, playbackStep, stopPlayback, cursor)
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (confirm) {
        if (event.key === 'Escape') {
          event.preventDefault()
          closeConfirm()
        }
        return
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setShowPalette((open) => !open)
        return
      }
      if (showPalette || showSettings || (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable]'))) return
      if (event.key === ' ') {
        event.preventDefault()
        if (playing || cursor < timeline.length) setPlaying(!playing)
      } else if (event.key === 'ArrowLeft') navigate(cursor - 1)
      else if (event.key === 'ArrowRight') navigate(cursor + 1)
      else if (event.key === 'Home') navigate(0)
      else if (event.key === 'End') navigate(timeline.length)
      else if (event.key === 'p') layout.togglePanel()
      else if (event.key === 'c' && !event.metaKey && !event.ctrlKey) setShowControl(!showControl)
      else if (event.key === 'Escape') {
        setSelected(null)
        setInspected(null)
        setChoice(null)
        setPlaying(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })
  const cp = score?.cp ?? 0
  const evalRate = winner ? (winner === 'b' ? 1 : 0) : winRate(cp)
  const evalBar = assist && !hud.hideUi
  const plies = game?.moves.length ?? 0
  const formatEntry = (entry: TimelineEntry, previous?: EngineMove, compact = false) => {
    const { move, piece, side } = entry
    const destination = previous && same(previous.to, move.to) ? '同' : squareName(move.to)
    const via = move.mid ? ` (${squareName(move.from)} → ${squareName(move.mid)} → ${squareName(move.to)})` : ` (${squareName(move.from)})`
    return `${side === 'b' ? '☗' : '☖'}${destination}${catalog[piece.key]?.k || piece.key}${move.promote ? '成' : ''}${compact ? '' : via}`
  }
  const moveLabel = (index: number) => (timelineEntries[index] ? formatEntry(timelineEntries[index], timelineEntries[index - 1]?.move) : '')

  return {
    newGameButton,
    confirm,
    closeConfirm,
    t,
    lang,
    assist,
    board,
    selected,
    setSelected,
    inspected,
    setInspected,
    view,
    setView,
    setup,
    setSetup,
    boardError,
    setBoardError,
    layout,
    panelOpen,
    setPanelOpen,
    setTab,
    rightTab,
    hud,
    showControl,
    showSettings,
    setShowSettings,
    showPalette,
    setShowPalette,
    playing,
    setPlaying,
    setStorageReady,
    stateError,
    setStateError,
    showBest,
    setShowBest,
    route,
    setRoute,
    choice,
    setChoice,
    pieceName,
    onEvent,
    timeline,
    timelineEntries,
    cursor,
    game,
    thinking,
    score,
    auto,
    setAuto,
    strength,
    setStrength,
    winner,
    error,
    undo,
    reset,
    engineMove,
    analysis,
    evaluations,
    restoring,
    importState,
    saveState,
    humanTurn,
    jitto,
    targets,
    commit,
    onCell,
    focusPos,
    focusCell,
    info,
    promoted,
    coverage,
    peekTargets,
    arrows,
    optionLabel,
    status,
    royals,
    navigate,
    cp,
    evalRate,
    evalBar,
    plies,
    formatEntry,
    moveLabel,
  }
}

export type TaikyokuView = ReturnType<typeof useTaikyokuView>
