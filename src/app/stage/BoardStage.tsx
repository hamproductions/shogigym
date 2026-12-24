import { Suspense, lazy, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { EvalBar, EvalSlot } from './EvalBar'
import { Color, InitialPositionSFEN } from 'tsshogi'
import type { Side } from '@/utils/shogi'
import { avatarCues } from '@/rendering/avatars'
import { useSession } from '@/app/hooks/session'
import type { useBoardDecor } from '@/app/hooks/useBoardDecor'
import type { useBoardInput } from '@/app/hooks/useBoardInput'
import type { Announcement } from '@/app/hooks/useAnnouncements'
import type { View } from '@/app/hooks/useView'
import { GameOverBanner } from '@/app/modes/spar/GameOverBanner'
import type { Spar } from '@/app/modes/spar/useSpar'
import type { Watch } from '@/app/modes/view/useWatch'
import type { TsumeState } from '@/app/modes/tsume/useTsume'
import { Plate } from '@/app/panels/Plate'
import { isBeginnerUnit } from '@/app/modes/lesson/finish/beginner'
import { TakenSlots } from '@/features/small-games/TakenTally'
import { JobLine, JobStar } from '@/features/opponents/JobLine'
import { openingName } from '@/features/opponents/openingName'
import { useRivalGame, useRivalRecord } from '@/features/opponents/useRivalGame'
import { opponentName } from '@/data/opponents'
import { boardFailed, coordinatesVisible, useSettings } from '@/appearance/settings'
import { noBoardLeft } from '@/appearance/boardFallback'
import { isGameMode } from '@/app/types'
import { AnnounceBadge, PromotionPicker, TsumePlate } from './BoardOverlays'
import { CoachSpace, HintPlace, PhoneTask, type Task } from './PhoneTask'
import { useBootLook } from '@/boot/useBootLook'
import { BoardFlat } from '@/rendering/BoardFlat'
import { BoardLoading } from '@/rendering/BoardLoading'
import { guideKey } from '@/appearance/pieceHelp'
import { useHydrated } from '@/utils/hydrated'
import { readingTime } from '@/utils/readingTime'
import { SourceIllustration } from '@/app/modes/lesson/SourceIllustration'
import { Button } from '@/app/ui/Button'
import { Guard } from '@/app/ui/Guard'
import { WindowProblem } from '@/app/ui/WindowGuard'
import { usePromotionFaces } from '@/app/hooks/useBakedPieces'
import { cx } from '@/app/ui/cx'
import { css } from 'styled-system/css'
import { styled } from 'styled-system/jsx'
import { BoardBox, BoardScene, BoardWrap, peek } from './stage.styles'
import { loadBoard3D, preloadBoard, showsStandIn, solid, useEnginePreload, usePieceAssetsKey } from './boardAssets'
import { BoardKeys, KeyCaption } from '@/features/board-keys/BoardKeys'
import { useBoardKeys } from '@/features/board-keys/useBoardKeys'

import type { StandZones } from '@/rendering/board3d/types'
import { Marks } from '@/app/ui/SideMark'

const Board2D = lazy(() => import('@/rendering/Board2D').then((m) => ({ default: m.Board2D })))
const Board3D = lazy(() => loadBoard3D().then((m) => ({ default: m.Board3D })))

const afterHint = css({ '[data-hint] ~ &': { display: 'none' } })

type BoardStageProps = {
  hideCoordinates?: boolean
  furigoma?: boolean
  onFurigoma?: (faces: boolean[]) => void
  onMoveLanded: (sfen: string) => void
  evalRate: number | null
  evalSlot?: boolean
  view: View
  decor: ReturnType<typeof useBoardDecor>
  input: ReturnType<typeof useBoardInput>
  commit: (usi: string) => void
  banners: ReactNode
  hints?: ReactNode
  stripHint?: ReactNode
  stuck?: boolean
  corner?: ReactNode
  spar: Spar
  watch: Watch
  tsume: TsumeState | null
  hasDrillCard: boolean
  arrived: boolean
  phoneTask: Task | null
  announce: Announcement | null
  onZones: (zones: StandZones | null) => void
}

export function BoardStage({
  view,
  hideCoordinates = false,
  decor,
  input,
  commit,
  banners,
  hints,
  stripHint,
  stuck,
  corner,
  spar,
  watch,
  tsume,
  hasDrillCard,
  arrived,
  phoneTask,
  announce,
  onZones,
  evalRate,
  evalSlot,
  furigoma,
  onFurigoma,
  onMoveLanded,
}: BoardStageProps) {
  const { t } = useTranslation()
  useState(preloadBoard)
  const settings = useSettings()
  const { key: assetsKey } = usePieceAssetsKey()
  const hydrated = useHydrated()
  const [boardReady, setBoardReady] = useState(false)
  const [flatReady, setFlatReady] = useState(false)
  const threeD = solid(settings.environment)
  const tilted = (view.tilted || settings.environment === 'battlefield') && !view.flatView
  const standIn = threeD && !boardReady && !tilted && !furigoma && showsStandIn(settings)
  const [standInShown, setStandInShown] = useState(false)
  useEnginePreload(boardReady || flatReady || standInShown, boardReady || flatReady)
  const assetsReady = assetsKey === `${settings.pieceFont}|${settings.pieceSet}|${settings.pieceGuide}|${settings.boardStyle}`
  const {
    mode,
    course,
    game,
    position,
    sfens,
    flipped,
    userSide,
    lastMove,
    selection,
    promotion,
    gameOver,
    sfen,
    atEnd,
    userTurn,
    toMove,
    sourceMarks,
    cursor,
    preview,
  } = useSession()
  useBootLook(arrived && (boardReady || flatReady || standInShown), sfen === InitialPositionSFEN.STANDARD && !flipped)
  const { faces: promotionFaces } = usePromotionFaces(boardReady || !!promotion, assetsReady)
  const picking = mode === 'lesson' && !course
  const playing = mode === 'spar' || mode === 'view' || (mode === 'lesson' && !!course)
  const sideColor = (side: Side) => (side === 'sente' ? Color.BLACK : Color.WHITE)
  const stamp = decor.stamp
  const [dismissedNote, setDismissedNote] = useState<string | null>(null)
  useEffect(() => {
    setDismissedNote(null)
    if (!decor.note) return
    const timer = window.setTimeout(() => setDismissedNote(decor.note), readingTime(decor.note))
    return () => window.clearTimeout(timer)
  }, [decor.note, sfen])
  const cues = useMemo(
    () =>
      avatarCues({
        playing,
        aiTurn: atEnd && !userTurn && !gameOver && !spar.resigned && !spar.aiEnded,
        resigned: spar.resigned,
        userColor: sideColor(userSide),
        toMove: sideColor(toMove),
        fresh: game.moves.length === 0,
        gameKey: `${mode}|${game.start}|${course?.id ?? ''}`,
        lastMove,
        ply: game.moves.length,
        stamp,
      }),
    [playing, atEnd, userTurn, gameOver, spar.resigned, spar.aiEnded, userSide, toMove, game.moves.length, game.start, mode, course?.id, lastMove, stamp],
  )
  const movable = userTurn && !gameOver ? position.color : null
  const premove = mode === 'spar' && !userTurn && !gameOver && !spar.halted ? sideColor(userSide) : null
  const keys = useBoardKeys({ targets: input.targets, onSquare: input.onSquare, onHand: input.onHand, color: input.canMove ? position.color : premove })
  const emptyStands = useMemo(() => sfens.every((entry) => entry.split(' ')[2] === '-'), [sfens])
  const board = {
    emptyStands,
    coordinates: coordinatesVisible(settings, hideCoordinates) || !!keys.pointer,
    pointer: keys.pointer,
    position,
    flipped,
    lastMove,
    selected: selection?.from ?? null,
    selectedColor: selection?.color,
    targets: input.targets,
    arrows: decor.arrows,
    heat: decor.heat,
    castles: decor.castles,
    peek: decor.peekTargets,
    peekFrom: decor.peekFrom,
    stamp: decor.stamp,
    checkSquare: decor.checkSquare,
    onSquare: input.onSquare,
    onHand: input.onHand,
    onDrop: input.onDrop,
    movable,
    premove,
  }
  const who = (side: Side) =>
    mode === 'view'
      ? watch.bot(side)
      : mode === 'analyze' || picking || (mode === 'drill' && !hasDrillCard)
        ? null
        : side === userSide
          ? t('app.you')
          : mode === 'spar'
            ? opponentName(spar.config.opponent, spar.rival)
            : t('app.opponent')
  const rivalGame = useRivalGame(spar)
  useRivalRecord(rivalGame, spar.outcome)
  const showsJob = !!rivalGame?.job && !gameOver && (rivalGame.fresh || (!!phoneTask?.quiet && !game.moves.length))
  const task = showsJob ? null : phoneTask
  const plate = (place: 'top' | 'bottom') => {
    const side: Side = (place === 'top') === flipped ? 'sente' : 'gote'
    return (
      <Plate
        className={place}
        placement={place === 'top' ? 'scene' : 'caption'}
        clock={spar.clockFace(side)}
        board={position}
        side={side === 'sente' ? Color.BLACK : Color.WHITE}
        who={who(side)}
        token={mode === 'spar' && side !== userSide ? spar.rival?.mark : undefined}
        opening={mode === 'spar' && side !== userSide && game.start === InitialPositionSFEN.STANDARD ? openingName(spar.config.aiStrategy) : undefined}
        thinking={mode === 'spar' ? side !== userSide && spar.aiThinking && !stuck : undefined}
        brief={place === 'bottom' && !!corner}
        plain={decor.nameless || (mode === 'lesson' && !!course && isBeginnerUnit(course)) || (mode === 'spar' && !!spar.small)}
      >
        {rivalGame && side === userSide && <JobStar game={rivalGame} />}
        {mode === 'spar' && spar.small?.take && (
          <TakenSlots name={who(side) ?? ''} marks={spar.taken[side === userSide ? 'yours' : 'theirs']} goal={spar.small.take} size={18} />
        )}
      </Plate>
    )
  }
  const sparEnded = mode === 'spar' && (spar.resigned || !!spar.aiEnded || !!spar.flagged || !!spar.repeated)
  const showGameOver = ((gameOver && game.moves.length > 0 && isGameMode(mode)) || sparEnded) && atEnd && !preview && spar.endHidden !== sfen
  return (
    <BoardWrap className="app-board-wrap" data-eval={evalRate !== null || evalSlot || undefined}>
      {mode === 'spar' && spar.furigomaBanner && (
        <div
          className="app-furigoma-banner"
          style={{
            position: 'absolute',
            top: 12,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 100,
            background: 'rgba(20,20,25,0.92)',
            border: '1px solid var(--border-subtle, rgba(255,255,255,0.2))',
            padding: '8px 18px',
            borderRadius: 8,
            color: '#fff',
            boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            fontSize: '0.95rem',
            fontWeight: 600,
          }}
        >
          <span>
            <Marks>{spar.furigomaBanner}</Marks>
          </span>
          <Button size="sm" onClick={() => spar.clearFurigomaBanner()}>
            ✕
          </Button>
        </div>
      )}
      <BoardScene className="app-board-scene">
        {evalRate !== null ? <EvalBar rate={evalRate} flipped={flipped} /> : evalSlot && <EvalSlot />}
        {!assetsKey.startsWith('error:') && (!hydrated || (threeD && !boardReady && !standIn)) && <BoardLoading />}
        <BoardBox>
          <Guard key={settings.environment} onError={boardFailed} instead={() => noBoardLeft() && <WindowProblem />}>
            <Suspense fallback={threeD ? null : <BoardLoading />}>
              {!hydrated ? null : settings.environment !== 'diagram' &&
                settings.environment !== 'broadcast' &&
                settings.environment !== 'flat' &&
                (!assetsKey || assetsKey.startsWith('error:')) ? (
                assetsKey.startsWith('error:') && <BoardLoading error={assetsKey.slice(6)} />
              ) : settings.environment === 'diagram' || settings.environment === 'broadcast' ? (
                <Board2D style={settings.environment} {...board} tilted={false} onReady={setFlatReady} />
              ) : settings.environment === 'flat' ? (
                <BoardFlat {...board} tilted={false} onZones={onZones} onReady={setFlatReady} onFailed={boardFailed} />
              ) : (
                (standInShown || !standIn) && (
                  <Board3D
                    key={`${settings.boardStyle}|${settings.coordinateMode}|${settings.environment}`}
                    assetsReady={assetsReady}
                    appearanceKey={`${settings.pieceStyle}|${settings.pieceFinish}|${settings.pieceMaterial}|${settings.pieceColor}|${settings.pieceGrain}|${guideKey(settings)}|${assetsKey}`}
                    {...board}
                    furigoma={furigoma}
                    onFurigoma={onFurigoma}
                    onMoveLanded={onMoveLanded}
                    onReady={setBoardReady}
                    onFailed={boardFailed}
                    tilted={tilted}
                    snapKey={`${mode}|${game.start}|${course?.id ?? ''}|${tsume?.problem.id ?? ''}`}
                    behind={standIn}
                    onZones={standIn ? undefined : onZones}
                    orbit={view.orbit && !view.flatView}
                    sideRoom={settings.environment === 'battlefield' ? 4.2 : 0}
                    cues={cues}
                  />
                )
              )}
            </Suspense>
          </Guard>
          {hydrated && standIn && <BoardFlat {...board} standIn tilted={false} onZones={onZones} onMoveLanded={onMoveLanded} onReady={setStandInShown} />}
          {!furigoma && <BoardKeys keys={keys} note={decor.note} />}
        </BoardBox>
        <KeyCaption keys={keys} />
        {!picking && (mode === 'tsume' ? tsume && <TsumePlate place="top" flipped={flipped} userSide={userSide} /> : plate('top'))}
        <styled.div
          className="app-board-caption"
          position="absolute"
          left="2"
          right="2"
          bottom="2"
          zIndex="hud"
          display="flex"
          flexDirection="column"
          alignItems="flex-start"
          gap="2"
          pointerEvents="none"
          _compact={{ '.app-board-wrap[data-eval] &': { left: '2' } }}
          css={{ '.app-board-wrap[data-eval] &': { left: 'calc(var(--eval-bar-width) + {spacing.2})' } }}
        >
          {hints}
          {decor.note && dismissedNote !== decor.note && (
            <div className={cx(peek({ placement: 'caption' }), afterHint)}>
              <Marks>{decor.note}</Marks>
            </div>
          )}
          {!picking && (mode === 'tsume' ? tsume && <TsumePlate place="bottom" flipped={flipped} userSide={userSide} /> : plate('bottom'))}
        </styled.div>
        {corner}
      </BoardScene>
      {mode === 'lesson' && sourceMarks?.illustration && sourceMarks.at === sfen.split(' ')[0] && (
        <styled.div
          position="absolute"
          inset="0"
          zIndex="20"
          display="grid"
          placeItems="center"
          p="4"
          pointerEvents="none"
          css={{ '@media (max-width: 640px)': { p: '2' } }}
        >
          <styled.div
            maxW="min(100%, 760px)"
            maxH="100%"
            overflow="auto"
            p="4"
            borderRadius="lg"
            bg="color-mix(in srgb, {colors.gofun} 96%, transparent)"
            color="koma.ink"
            boxShadow="lg"
            pointerEvents="auto"
            css={{ '@media (max-width: 640px)': { p: '3' } }}
          >
            <SourceIllustration diagram={sourceMarks.illustration} />
          </styled.div>
        </styled.div>
      )}
      {banners}
      <HintPlace className="app-hint-place">{stripHint}</HintPlace>
      {mode === 'spar' && spar.assist && !task && <CoachSpace>{rivalGame && <JobLine game={rivalGame} />}</CoachSpace>}
      {task && <PhoneTask task={task} />}
      {showGameOver && <GameOverBanner spar={spar} flatView={view.flatView} />}
      {announce && !(mode === 'spar' && announce.at !== cursor) && <AnnounceBadge key={announce.key} announce={announce} />}

      {promotion && <PromotionPicker options={promotion} faces={promotionFaces} onPick={commit} onCancel={input.cancelPromotion} />}
    </BoardWrap>
  )
}
