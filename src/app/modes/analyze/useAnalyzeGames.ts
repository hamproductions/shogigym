import { useMemo, useReducer, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { exportGame, parseGame } from '@/utils/kifu'
import { UnreadableGame } from '@/utils/unreadableGame'
import type { BoardSession } from '@/app/hooks/useBoardSession'
import type { Load, Snapshot } from '@/app/hooks/useModeSwitch'
import { savedAtLabel, sideMark } from '@/utils/notation'
import { deleteGame, gameRole, loadGames, setGameRole, storedGame, storeGame, updateGame, type GameChoice, type GameResult, type StoredGame } from '@/app/games'
import { STRENGTH, type AiStrength } from '@/appearance/settings'
import { addPath, allLines, countMoves, emptyTree, mainLine, withStored, type Tree } from '@/app/tree'
import { hasOwnRules, smallGameAt } from '@/app/modes/lesson/finish/smallGames'
import { positionCorrectionIssue } from '@/utils/positionCorrection'
import { isGameMode, type Confirm, type Tab } from '@/app/types'
import { colorSide, otherSide, positionOf, type Side } from '@/utils/shogi'
import type { Mistake } from '@/utils/mistakes'
import { storeCorrected } from './correctedGame'
import { isKept, keepAnalysis } from './keptGame'
import { keepLive } from './liveGame'
import { mySide, rememberMe } from './players'
import { finishedGame, whoseGame } from './whoseGame'

export type GameNotes = { title: string; comments: string[]; ending?: string; moves: string }

const IMPORTED = 'Imported game'

const notesOf = ({ notes, moves }: StoredGame): GameNotes | null => (notes ? { ...notes, moves: moves.join(' ') } : null)

export function useAnalyzeGames(
  session: BoardSession,
  {
    load,
    setTab,
    setConfirm,
    analysisSnapshot,
    onSaveError,
    onOpen,
  }: {
    load: Load
    setTab: (tab: Tab) => void
    setConfirm: (confirm: Confirm) => void
    analysisSnapshot: () => Snapshot | undefined
    onSaveError: () => void
    onOpen: () => void
  },
) {
  const { t, i18n } = useTranslation()
  const { mode, game, tree, userSide, course } = session
  const small = hasOwnRules(game.start) ? smallGameAt(game.start) : undefined
  const lang = i18n.language === 'ja' ? 'ja' : 'en'
  const [gameNotes, setGameNotes] = useState<GameNotes | null>(null)
  const [gameTitle, setGameTitle] = useState('')
  const [players, setPlayers] = useState<StoredGame['players']>()
  const [slotId, setSlotId] = useState<string | null>(null)
  const [opened, setOpened] = useState<Tree>()
  const [sideKnown, setSideKnown] = useState(true)
  const [changes, noteChange] = useReducer((count: number) => count + 1, 0)

  const line = useMemo(() => (tree.children.length ? mainLine(tree) : game.moves), [tree, game.moves])
  const findStored = () => loadGames().find(({ id }) => id === slotId) ?? storedGame(game.start, line)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const stored = useMemo(findStored, [slotId, game.start, line, sideKnown, userSide, changes])
  const whose = whoseGame(stored, userSide)
  const reviewed = useMemo(() => finishedGame(stored, game), [stored, game])
  const titled = (title: string) => `${title} · ${savedAtLabel(new Date())}`

  const importGame = (text: string): string | null => {
    const parsed = parseGame(text)
    if (parsed instanceof UnreadableGame) return t(`myGames.unreadable.${parsed.problem}`, { ply: parsed.at })
    if (!preserveAnalysis()) return t('games.couldNotSaveBrowserStorage')
    const saved = storedGame(parsed.startSfen, parsed.moves)
    const known = saved?.role === 'mine' || saved?.vsAi ? saved.userSide : mySide(parsed.players)
    const side = known ?? saved?.userSide ?? 'sente'
    const names = [parsed.players?.sente, parsed.players?.gote]
    const title = names.some(Boolean) ? `☗${names[0] ?? '?'} ☖${names[1] ?? '?'}` : parsed.title && parsed.title !== IMPORTED ? parsed.title : t('app.analysis')
    const id = saved?.id ?? crypto.randomUUID()
    const lines = [parsed.moves, ...(parsed.variations ?? [])].reduce((joined, line) => addPath(joined, line), emptyTree())
    const tree = withStored(lines, saved?.tree)
    const variations = countMoves(tree) > parsed.moves.length ? tree : undefined
    load(parsed.startSfen, side, 'analyze', null)
    session.setGame({ start: parsed.startSfen, moves: parsed.moves, detectionPreset: parsed.detectionPreset, detectionResult: parsed.detectionResult })
    if (variations) session.setTree(variations)
    session.setCursor(0)
    setOpened(variations)
    const notes = { title: parsed.title, comments: parsed.comments ?? [], ending: parsed.ending }
    setGameNotes({ ...notes, moves: parsed.moves.join(' ') })
    setGameTitle(title)
    setPlayers(parsed.players)
    setSideKnown(!!known)
    setTab(parsed.moves.length ? 'report' : 'moves')
    if (parsed.moves.length) {
      const stored = storeGame({
        ...saved,
        id,
        title: saved?.title ?? titled(title),
        savedAt: saved?.savedAt ?? Date.now(),
        start: parsed.startSfen,
        moves: parsed.moves,
        tree: variations,
        detectionPreset: parsed.detectionPreset,
        detectionResult: parsed.detectionResult,
        userSide: side,
        players: parsed.players,
        notes: parsed.comments || parsed.ending || parsed.title !== IMPORTED ? notes : saved?.notes,
        role: known ? (saved?.role ?? 'mine') : undefined,
      })
      if (stored) setSlotId(id)
      else onSaveError()
    }
    onOpen()
    return null
  }

  const seeFrom = (side: Side) => {
    session.setUserSide(side)
    session.setFlipped(side === 'gote')
  }

  /** Says whose game it is. The side of a game against the AI is known and stays. */
  const chooseSide = (choice: GameChoice) => {
    const now = findStored()
    const side = choice === 'study' || now?.vsAi ? userSide : choice
    if (side !== userSide) seeFrom(side)
    if (choice !== 'study') rememberMe(players?.[side], players?.[otherSide(side)])
    setSideKnown(true)
    if (now) setGameRole(now.id, choice === 'study' ? 'study' : 'mine', side)
    noteChange()
  }

  const switchSide = () => {
    const side = otherSide(userSide)
    if (stored?.vsAi || stored?.role === 'study') seeFrom(side)
    else chooseSide(side)
  }

  const exportKif = (level: AiStrength) => {
    const lines = isGameMode(mode) && tree.children.length ? allLines(tree) : [game.moves]
    const ai = `Shogi Gym AI (${STRENGTH[level].label})`
    const played = mode === 'spar' ? Date.now() : stored?.vsAi ? stored.savedAt : undefined
    const names =
      mode === 'spar'
        ? userSide === 'sente'
          ? { sente: t('app.you'), gote: ai }
          : { sente: ai, gote: t('app.you') }
        : course
          ? { title: course.title }
          : { ...(mode === 'analyze' && players), ...(gameNotes?.title && gameNotes.title !== IMPORTED && { title: gameNotes.title }) }
    return exportGame(game.start, lines, names, played)
  }

  const saveSlot = (choice?: GameChoice) => {
    const role = choice && (choice === 'study' ? ('study' as const) : ('mine' as const))
    const side = choice && choice !== 'study' ? choice : userSide
    noteChange()
    const now = findStored()
    if (now) {
      const own = gameRole(now) === 'mine'
      setOpened(tree)
      return updateGame(now.id, {
        tree: tree.children.length ? withStored(tree, now.tree, opened) : now.tree,
        ...(own ? {} : { moves: line, userSide: side }),
        ...(role ? { role } : {}),
      })
    }
    const id = String(Date.now())
    const ok = storeGame({
      id,
      title: mode === 'spar' ? t('app.vsAiAs', { side: sideMark(userSide), when: savedAtLabel(new Date()) }) : titled(gameTitle || t('app.analysis')),
      savedAt: Date.now(),
      start: game.start,
      detectionPreset: game.detectionPreset,
      detectionResult: game.detectionResult,
      moves: line,
      tree: tree.children.length ? tree : undefined,
      userSide: side,
      players,
      role,
    })
    if (ok) {
      setSlotId(id)
      setOpened(tree)
    }
    return ok
  }

  const preserveAnalysis = () => {
    const open = mode === 'analyze' ? { game, tree, userSide, opened } : analysisSnapshot()
    const ok = !open || isKept(open) || keepAnalysis(open, titled(gameTitle || t('app.analysis')), players)
    if (!ok) onSaveError()
    return ok
  }

  const openSlot = (g: StoredGame) => {
    if (!preserveAnalysis()) return
    const study = g.role === 'study'
    load(g.start, g.userSide, 'analyze', null)
    session.setGame({ start: g.start, moves: g.moves, detectionPreset: g.detectionPreset, detectionResult: g.detectionResult })
    if (g.tree) session.setTree(g.tree)
    session.setCursor(0)
    setOpened(g.tree)
    setGameNotes(notesOf(g))
    setGameTitle(g.title)
    setPlayers(g.players)
    setSlotId(g.id)
    setSideKnown(study || gameRole(g) === 'mine')
    setTab(g.moves.length && !study ? 'report' : 'moves')
    onOpen()
  }

  /** Puts back what the stored game knows about the game that has just returned to the board. */
  const reopen = ({ game: back, tree: lines, gameId, opened: before }: Pick<Snapshot, 'game' | 'tree' | 'gameId' | 'opened'>) => {
    if (!back.moves.length) return
    setOpened(before)
    const now = loadGames().find(({ id }) => id === gameId) ?? storedGame(back.start, lines?.children.length ? mainLine(lines) : back.moves)
    if (now) {
      setSlotId(now.id)
      setGameNotes(notesOf(now))
      setGameTitle(now.title)
      setPlayers(now.players)
      setSideKnown(!!now.vsAi || !!now.role)
    }
    setTab('report')
  }

  const saveLive = (known: string | undefined, result: GameResult | undefined, justPlayed: boolean) => {
    const deleted = !!result && !justPlayed && !loadGames().some(({ id }) => id === known)
    if (game.moves.length < 2 || deleted) return known
    const title = t('app.vsAiAs', { side: sideMark(userSide), when: savedAtLabel(new Date()) })
    const { id, ok } = keepLive({ game, tree, userSide }, known, title, result)
    if (!ok) onSaveError()
    return id
  }

  const deleteSlot = (g: StoredGame) =>
    setConfirm({
      text: t('app.deleteThisCannotBeUndone', { title: g.title }),
      run: () => (deleteGame(g.id), g.id === slotId && setSlotId(null)),
      yes: t('app.delete'),
      no: t('app.keepIt'),
    })

  const positionLines = tree.children.length ? allLines(tree) : [game.moves]
  const positionError = (start: string, keepMoves: boolean) => {
    const issue = positionCorrectionIssue(start, keepMoves ? positionLines : [])
    return issue === 'invalid' ? t('positionEditor.invalid') : issue === null ? null : t('positionEditor.illegalMove', { count: issue })
  }

  const applyPosition = (start: string, keepMoves: boolean): string | null => {
    const error = positionError(start, keepMoves)
    if (error) return error
    const now = findStored()
    const original = {
      title: now?.title || gameTitle || t('app.analysis'),
      start: game.start,
      moves: line,
      tree: tree.children.length ? tree : undefined,
      userSide,
      players,
      role: 'study' as const,
    }
    const corrected = storeCorrected(now, original, {
      title: `${original.title} · ${t('positionEditor.corrected')}`,
      start,
      moves: keepMoves ? line : [],
      tree: keepMoves ? original.tree : undefined,
    })
    if (!corrected) return t('games.couldNotSaveBrowserStorage')
    load(start, userSide, 'analyze', null)
    session.setGame({ start, moves: corrected.moves })
    if (corrected.tree) session.setTree(corrected.tree)
    session.setCursor(0)
    setGameTitle(corrected.title)
    setSlotId(corrected.id)
    if (!keepMoves) setGameNotes(null)
    setTab('moves')
    onOpen()
    return null
  }

  return {
    gameNotes,
    gameTitle,
    positionDraft: { start: game.start, current: session.sfen, lines: positionLines, hasMoves: positionLines.some((line) => line.length > 0) },
    applyPosition,
    slotId: stored?.id ?? null,
    ...whose,
    reviewed,
    ownRules: !!small,
    playedAt: stored?.savedAt,
    /** The learner's own finished game, not a line tried out on the board. */
    own: !!stored && gameRole(stored) === 'mine' && stored.userSide === userSide && stored.moves.join(' ') === game.moves.join(' '),
    importGame,
    exportKif,
    saveSlot,
    preserveAnalysis,
    openSlot,
    deleteSlot,
    saveLive,
    players,
    sideKnown,
    /** Only what the learner played goes into the notebook. */
    owns: (items: Mistake[]) => whose.mine && items.every(({ sfen }) => colorSide(positionOf(sfen).color) === userSide),
    chooseSide,
    switchSide,
    reopen,
    openReview: (title: string) => {
      setSideKnown(true)
      setPlayers(undefined)
      setGameNotes(null)
      setGameTitle(title)
    },
    opened,
    forgetSlot: () => {
      setSlotId(null)
      setOpened(undefined)
    },
    title: small?.name[lang] ?? t('app.analyzeMoveBothSidesFreely'),
    instruction: () => small?.about[lang] ?? t('app.tryAnythingTheAiTab'),
  }
}

export type AnalyzeGames = ReturnType<typeof useAnalyzeGames>
