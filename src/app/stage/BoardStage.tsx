import { Suspense, lazy, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { EvalBar, EvalSlot } from './EvalBar'
import { Color, InitialPositionSFEN, Square } from 'tsshogi'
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
import { PlateRow } from '@/app/panels/panels.styles'
import { isBeginnerUnit } from '@/app/modes/lesson/finish/beginner'
import { TakenSlots } from '@/features/small-games/TakenTally'
import { hasOwnRules } from '@/app/modes/lesson/finish/smallGames'
import { JobLine, JobStar } from '@/features/opponents/JobLine'
import { openingName } from '@/features/opponents/openingName'
import { useRivalGame, useRivalRecord } from '@/features/opponents/useRivalGame'
import { opponentName } from '@/data/opponents'
import { isDefaultLook } from '@/appearance/defaultLook'
import { isRoom } from '@/appearance/rooms'
import { boardFailed, coordinatesVisible, showRoom, useSettings } from '@/appearance/settings'
import { noBoardLeft } from '@/appearance/boardFallback'
import { isGameMode } from '@/app/types'
import { AnnounceBadge } from './AnnounceBadge'
import { PromotionPicker, TsumePlate } from './BoardOverlays'
import { warmInk } from './brushInk'
import { CoachSpace, HintPlace, PhoneTask, type Task } from './PhoneTask'
import { useBootLook } from '@/boot/useBootLook'
import { BoardFlat } from '@/rendering/BoardFlat'
import { BoardLoading } from '@/rendering/BoardLoading'
import type { Frame } from '@/rendering/board3d/stage'
import { guideKey } from '@/appearance/pieceHelp'
import { useHydrated } from '@/utils/hydrated'
import { readingTime } from '@/utils/readingTime'
import { whenSettled } from '@/utils/settled'
import { TossNotice, TossResult } from './TossNotice'
import { CameraButtons } from './CameraButtons'
import { RoomStill } from './RoomStill'
import type { Toss, useTossEnd } from '@/app/shell/useToss'
import { SourceIllustration } from '@/app/modes/lesson/SourceIllustration'
import { Guard } from '@/app/ui/Guard'
import { WindowProblem } from '@/app/ui/WindowGuard'
import { usePromotionFaces } from '@/app/hooks/useBakedPieces'
import { cx } from '@/app/ui/cx'
import { css } from 'styled-system/css'
import { styled } from 'styled-system/jsx'
import { BoardBox, BoardCorner, BoardScene, BoardWrap, peek } from './stage.styles'
import { loadBoard3D, preloadBoard, showsStandIn, solid, useEnginePreload, usePieceAssetsKey } from './boardAssets'
import { BoardKeys, KeyCaption } from '@/features/board-keys/BoardKeys'
import { useBoardKeys } from '@/features/board-keys/useBoardKeys'

import type { StandZones } from '@/rendering/board3d/types'
import { Marks } from '@/app/ui/SideMark'

const Board2D = lazy(() => import('@/rendering/Board2D').then((m) => ({ default: m.Board2D })))
const Board3D = lazy(() => loadBoard3D().then((m) => ({ default: m.Board3D })))

const afterHint = css({ '[data-hint] ~ &': { display: 'none' } })

type BoardStageProps = {
  quiet: boolean
  keysBelow: boolean
  hideCoordinates?: boolean
  toss: Toss | null
  tossEnd: ReturnType<typeof useTossEnd>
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
  quiet,
  keysBelow,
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
  toss,
  tossEnd,
  onMoveLanded,
}: BoardStageProps) {
  const { t } = useTranslation()
  useState(preloadBoard)
  useEffect(() => whenSettled(warmInk), [])
  useEffect(showRoom, [])
  const settings = useSettings()
  const { key: assetsKey } = usePieceAssetsKey()
  const hydrated = useHydrated()
  const [boardReady, setBoardReady] = useState(false)
  const placeRoom = useRef<((frame: Frame) => void) | null>(null)
  const [flatReady, setFlatReady] = useState(false)
  const threeD = solid(settings.environment)
  const tilted = view.angle === 'tilted'
  const seated = view.angle === 'seat'
  const wide = isRoom(settings.environment)
  const sideRoom = settings.environment === 'battlefield' ? 4.2 : 0
  const furigoma = toss?.faces ?? undefined
  const [boardWhole, setBoardWhole] = useState(false)
  const [stillShown, setStillShown] = useState(false)
  const room = isRoom(settings.environment) ? settings.environment : null
  const [stillMissing, setStillMissing] = useState(false)
  const readyPieces = showsStandIn(settings)
  const [standInShown, setStandInShown] = useState(false)
  useEnginePreload(boardReady || flatReady || standInShown || stillShown, boardReady || flatReady)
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
    study,
    preview,
  } = useSession()
  const firstPosition = sfen === InitialPositionSFEN.STANDARD
  const still = !!room && arrived && !boardWhole && !tilted && !stillMissing && !(seated && (flipped || !settings.characters))
  const standIn = still && !boardReady && !seated && !furigoma && readyPieces
  const startPicture = seated && firstPosition && isDefaultLook(settings)
  const { faces: promotionFaces } = usePromotionFaces(boardReady || !!promotion, assetsReady)
  const picking = mode === 'lesson' && !course
  const lessonPiece = mode === 'lesson' && selection?.from instanceof Square ? selection.from : null
  const hintAbove = lessonPiece && !seated && (flipped ? lessonPiece.rank < 5 : lessonPiece.rank > 5)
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
  const mated = gameOver && !preview && game.moves.length > 0
  const user = sideColor(userSide)
  const other = user === Color.BLACK ? Color.WHITE : Color.BLACK
  const winner =
    mode === 'spar'
      ? spar.outcome && { won: user, lost: other, drawn: 'drawn' as const }[spar.outcome]
      : mode === 'view'
        ? watch.winner
          ? sideColor(watch.winner)
          : mated
            ? sideColor(toMove === 'sente' ? 'gote' : 'sente')
            : watch.result
              ? 'drawn'
              : null
        : null
  const cues = useMemo(
    () =>
      avatarCues({
        playing,
        formal: mode === 'spar' || (mode === 'view' && watch.started),
        live: atEnd && !gameOver,
        winner,
        resigned: spar.resigned,
        checked: position.checked,
        userColor: user,
        toMove: sideColor(toMove),
        gameKey: `${mode}|${game.start}|${course?.id ?? ''}`,
        lastMove,
        ply: game.moves.length,
        stamp,
      }),
    [
      playing,
      mode,
      atEnd,
      gameOver,
      winner,
      watch.started,
      spar.resigned,
      position.checked,
      user,
      toMove,
      game.moves.length,
      game.start,
      course?.id,
      lastMove,
      stamp,
    ],
  )
  const movable = userTurn && !gameOver ? position.color : null
  const premove = mode === 'spar' && !userTurn && !gameOver && !spar.halted ? sideColor(userSide) : null
  const keys = useBoardKeys({ targets: input.targets, onSquare: input.onSquare, onHand: input.onHand, color: input.canMove ? position.color : premove })
  const noCaptures = useMemo(() => sfens.every((entry) => entry.split(' ')[2] === '-'), [sfens])
  const emptyStands = noCaptures && !hasDrillCard && sfen.split(' ')[2] === '-'
  useBootLook(
    arrived && (boardReady || flatReady || standInShown || stillShown),
    firstPosition && !flipped,
    flipped,
    settings.environment === 'flat' ? emptyStands : undefined,
  )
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
        plain={
          decor.nameless ||
          (mode === 'lesson' && !!course && isBeginnerUnit(course)) ||
          (mode === 'spar' && !!spar.small) ||
          (mode === 'analyze' && hasOwnRules(game.start))
        }
      >
        {rivalGame && side === userSide && <JobStar game={rivalGame} />}
        {isGameMode(mode) && spar.take && (
          <TakenSlots
            name={who(side) ?? t(side === 'sente' ? 'common.sente' : 'common.gote')}
            marks={spar.taken[side === 'sente' ? 'yours' : 'theirs']}
            goal={spar.take}
            size={18}
          />
        )}
      </Plate>
    )
  }
  const named = (place: 'top' | 'bottom') =>
    !quiet &&
    (!study.simple || mode === 'spar') &&
    !picking &&
    (mode === 'tsume' ? tsume && <TsumePlate place={place} flipped={flipped} userSide={userSide} /> : plate(place))
  const sparEnded = mode === 'spar' && (spar.resigned || !!spar.aiEnded || !!spar.flagged || !!spar.repeated)
  const atResult = ((gameOver && game.moves.length > 0 && isGameMode(mode)) || sparEnded) && atEnd && !preview
  return (
    <BoardWrap className="app-board-wrap" data-eval={evalRate !== null || evalSlot || undefined} data-seated={seated || undefined}>
      <BoardScene className="app-board-scene" data-decision={quiet ? (atResult ? 'result' : 'think') : undefined}>
        {evalRate !== null ? <EvalBar rate={evalRate} flipped={flipped} /> : evalSlot && <EvalSlot />}
        {!assetsKey.startsWith('error:') && (!hydrated || (threeD && !boardReady && !standIn && !stillShown)) && <BoardLoading />}
        <BoardBox>
          {hydrated && still && (
            <RoomStill
              key={`${room}|${seated}`}
              ref={placeRoom}
              live={boardReady}
              room={room}
              seated={seated}
              position={position}
              flipped={flipped}
              start={startPicture}
              pieces={seated && !startPicture && !boardReady && readyPieces}
              onSquare={seated ? input.onSquare : undefined}
              onShown={setStillShown}
              onMissing={() => setStillMissing(true)}
            />
          )}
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
                    onFurigoma={tossEnd.land}
                    onMoveLanded={onMoveLanded}
                    onReady={setBoardReady}
                    onWhole={setBoardWhole}
                    still={still && stillShown}
                    onStillFrame={(frame) => placeRoom.current?.(frame)}
                    onFailed={boardFailed}
                    tilted={tilted}
                    seated={seated}
                    forgiving={mode !== 'lesson' && mode !== 'drill'}
                    wide={wide}
                    snapKey={`${mode}|${game.start}|${course?.id ?? ''}|${tsume?.problem.id ?? ''}`}
                    behind={standIn}
                    onZones={standIn ? undefined : onZones}
                    onLook={view.setMoved}
                    sideRoom={sideRoom}
                    cues={cues}
                  />
                )
              )}
            </Suspense>
          </Guard>
          {hydrated && standIn && <BoardFlat {...board} standIn tilted={false} onZones={onZones} onMoveLanded={onMoveLanded} onReady={setStandInShown} />}
          {!furigoma && <BoardKeys keys={keys} note={quiet ? null : decor.note} />}
        </BoardBox>
        <BoardCorner data-caption={(!keysBelow && keys.low) || undefined}>
          {!keysBelow && <KeyCaption keys={keys} />}
          {!quiet && !study.simple && <CameraButtons view={view} />}
        </BoardCorner>
        {seated ? (
          <PlateRow className="app-plate-row">
            {named('top')}
            {named('bottom')}
          </PlateRow>
        ) : (
          named('top')
        )}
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
          css={{
            '.app-board-wrap[data-eval] &': { left: 'calc(var(--eval-bar-width) + {spacing.2})' },
            '.app-board-wrap[data-seated] &': { top: '20', bottom: 'auto', _compact: { top: '10' } },
            '@container board (max-width: 20rem)': {
              '&:has(> [data-hint-above]):not(:has(> [data-hint]))': { top: '2', justifyContent: 'space-between' },
            },
          }}
        >
          {!quiet && hints}
          {!quiet && decor.note && dismissedNote !== decor.note && !(decor.movementTip && (study.simple || study.expanded)) && (
            <div className={cx(peek({ placement: 'caption', lessonPiece: !!lessonPiece }), afterHint)} data-hint-above={hintAbove || undefined}>
              <Marks>{decor.note}</Marks>
            </div>
          )}
          {!seated && named('bottom')}
        </styled.div>
        {corner}
      </BoardScene>
      {keysBelow && <KeyCaption keys={keys} inline />}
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
      {furigoma && toss && <TossNotice faces={furigoma} landed={toss.landed} watching={mode === 'view'} onEnd={tossEnd.finish} />}
      {!quiet && mode === 'spar' && spar.furigomaBanner && !furigoma && <TossResult text={spar.furigomaBanner} onClose={spar.clearFurigomaBanner} />}
      {banners}
      <HintPlace className="app-hint-place">{stripHint}</HintPlace>
      {!quiet && mode === 'spar' && spar.assist && !task && <CoachSpace>{rivalGame && <JobLine game={rivalGame} />}</CoachSpace>}
      {!quiet && !study.simple && task && <PhoneTask task={task} />}
      {atResult && spar.endHidden !== sfen && <GameOverBanner spar={spar} flatView={view.flatView} />}
      {!atResult && announce && <AnnounceBadge key={announce.key} announce={announce} />}

      {promotion && (
        <PromotionPicker position={position} flipped={flipped} options={promotion} faces={promotionFaces} onPick={commit} onCancel={input.cancelPromotion} />
      )}
    </BoardWrap>
  )
}
