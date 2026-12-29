import { Button } from '@/app/ui/Button'
import { SideMark } from '@/app/ui/SideMark'
import { Clock, PlateBox, PlateSide } from '@/app/panels/panels.styles'
import { EvalBar } from '@/app/stage/EvalBar'
import { EvalChip, ModeBarHeading } from '@/app/stage/ModeBarHeading'
import {
  BarButton,
  ControlIcon,
  ControlLabel,
  Controls,
  Evaluation,
  HelpToggle,
  MiniNav,
  MiniNavButton,
  MiniWideLabel,
  ModeBarHeader,
  TakeBack,
  Tools,
  barIcon,
} from '@/app/stage/mode-bar.styles'
import { BoardScene, BoardWrap, FsExit, Stage } from '@/app/stage/stage.styles'
import { Text } from '@/components/ui'
import { styled } from 'styled-system/jsx'
import { Icon } from '@/app/icons'
import { cx } from '@/app/ui/cx'
import { GameOverHeadline, GameOverPanel } from '@/app/modes/spar/game-over.styles'
import { setSettings } from '@/appearance/settings'
import { TaikyokuBoard } from './TaikyokuBoard'
import { TaikyokuBoard3D } from './TaikyokuBoard3D'
import type { TaikyokuView } from './useTaikyokuView'

const Loading = styled('div', { base: { position: 'absolute', inset: '0', display: 'grid', placeItems: 'center', color: 'fg.muted' } })

export function TaikyokuStage({ model }: { model: TaikyokuView }) {
  const {
    t,
    newGameButton,
    lang,
    assist,
    board,
    selected,
    inspected,
    view,
    setup,
    setSetup,
    boardError,
    setBoardError,
    layout,
    panelOpen,
    hud,
    showControl,
    choice,
    setChoice,
    timelineEntries,
    game,
    thinking,
    auto,
    winner,
    error,
    undo,
    reset,
    restoring,
    targets,
    commit,
    onCell,
    peekTargets,
    arrows,
    optionLabel,
    status,
    evalRate,
    evalBar,
    plies,
    formatEntry,
  } = model
  return (
    <Stage className="app-stage">
      <ModeBarHeader
        className="app-modebar"
        data-in-panel={!layout.compact || undefined}
        mode={auto ? 'view' : 'spar'}
        data-sheet-up={(layout.compact && layout.drawer) || undefined}
      >
        <ModeBarHeading
          seal={lang === 'ja' ? auto ? '観戦' : '対局' : <Icon name={auto ? 'flow' : 'spar'} />}
          title={lang === 'ja' ? '大局将棋' : 'Taikyoku shogi'}
          instruction={status}
          busy={thinking || restoring || !game}
          ply={t('taikyoku.ply', { n: plies })}
          lastMove={plies && timelineEntries[plies - 1] ? formatEntry(timelineEntries[plies - 1], timelineEntries[plies - 2]?.move, true) : undefined}
          turn={game?.snap.turn === 'w' ? 'gote' : 'sente'}
          wideMove
        />
        {assist && (
          <Evaluation>
            <EvalChip rate={evalRate} barShown={evalBar} />
          </Evaluation>
        )}
        <Controls>
          {' '}
          <Tools>
            <HelpToggle
              size="sm"
              variant="ghost"
              onClick={() => setSettings({ assist: !assist })}
              title={assist ? t('app.helpIsOnEvalBar') : t('app.noHelpClickToShow')}
              aria-pressed={assist}
              aria-label={assist ? t('app.coachOn') : t('app.coachOff')}
            >
              <ControlIcon>
                <Icon name="coach" className={barIcon} />
              </ControlIcon>
              <ControlLabel>{assist ? t('app.coachOn') : t('app.coachOff')}</ControlLabel>
            </HelpToggle>
            <BarButton ref={newGameButton} size="sm" variant="primary" onClick={reset} disabled={!game || restoring} aria-label={t('taikyoku.new')}>
              <Icon name="newGame" className={barIcon} /> <ControlLabel>{t('taikyoku.new')}</ControlLabel>
            </BarButton>
            {plies > 0 && (
              <TakeBack size="sm" onClick={undo} disabled={auto} aria-label={t('taikyoku.undo')}>
                <Icon name="undo" className={barIcon} /> <ControlLabel>{t('taikyoku.undo')}</ControlLabel>
              </TakeBack>
            )}
          </Tools>
          <MiniNav data-panel-open={panelOpen || undefined}>
            <MiniNavButton
              size="sm"
              onClick={layout.togglePanel}
              title={t(panelOpen ? 'app.hideThePanel' : 'app.showThePanel')}
              aria-label={t(panelOpen ? 'app.hideThePanel' : 'app.showThePanel')}
            >
              <Icon name="panel" size={16} className={barIcon} />
              <MiniWideLabel>{t(panelOpen ? 'app.hidePanel' : 'app.panel')}</MiniWideLabel>
            </MiniNavButton>
          </MiniNav>
        </Controls>
      </ModeBarHeader>

      <BoardWrap className="app-board-wrap" data-eval={evalBar || undefined}>
        {evalBar && <EvalBar rate={evalRate} flipped={false} />}
        <BoardScene as="section" className="app-board-scene" bg="surface.0" aria-label={t('taikyoku.board')}>
          {game && view === '3d' && (
            <TaikyokuBoard3D
              ref={board}
              snap={game.snap}
              selected={selected}
              inspected={inspected}
              arrows={arrows}
              peekTargets={peekTargets}
              targets={targets}
              captures={game.captures}
              onZones={layout.setZones}
              sideRoom={0}
              control={game.control}
              showControl={showControl}
              animate={game.animate}
              last={game.last}
              onCell={onCell}
              onProgress={(done, total) => setSetup(done >= total ? null : { done, total })}
            />
          )}
          {game && view === 'map' && (
            <TaikyokuBoard
              ref={board}
              snap={game.snap}
              selected={selected}
              inspected={inspected}
              arrows={arrows}
              peekTargets={peekTargets}
              targets={targets}
              control={game.control}
              showControl={showControl}
              animate={game.animate}
              last={game.last}
              lang={lang === 'ja' ? 'ja' : 'en'}
              onCell={onCell}
              onProgress={(done, total) => setSetup(done >= total ? null : { done, total })}
              onError={setBoardError}
            />
          )}
          {game &&
            (['w', 'b'] as const).map((side) => (
              <PlateBox key={side} className={cx('app-plate', side === 'w' ? 'top' : 'bottom')} placement="scene">
                <Clock state={game.snap.turn === side ? 'on' : 'idle'}>
                  <SideMark side={side === 'b' ? 'sente' : 'gote'} /> {game.snap.counts[side]}
                </Clock>
                <PlateSide>{t(side === 'b' ? 'taikyoku.sente' : 'taikyoku.gote')}</PlateSide>
                <Text as="span" tone="muted" size="sm">
                  {t('taikyoku.royal')} × {game.snap.royals[side]}
                </Text>
              </PlateBox>
            ))}
          {winner && (
            <GameOverPanel role="status">
              <GameOverHeadline>{status}</GameOverHeadline>
              <Button onClick={reset}>{t('taikyoku.new')}</Button>
            </GameOverPanel>
          )}
          {view === '3d' && (
            <styled.div
              position="absolute"
              right="2"
              bottom="2"
              maxW="50%"
              p="{spacing.1} {spacing.2}"
              borderRadius="md"
              bg="overlay"
              fontSize="xs"
              pointerEvents="none"
              css={{ '.app-shell[data-fs] &': { display: 'none' } }}
            >
              {t('taikyoku.camera')}
            </styled.div>
          )}
          {setup && (
            <styled.div
              position="absolute"
              left="50%"
              top="3"
              transform="translateX(-50%)"
              p="{spacing.1} {spacing.3}"
              border="1px solid {colors.border.strong}"
              borderRadius="full"
              bg="overlay"
              fontSize="xs"
              fontVariantNumeric="tabular-nums"
              whiteSpace="nowrap"
              pointerEvents="none"
              role="status"
            >
              {t('taikyoku.setup', { done: setup.done, total: setup.total })}
            </styled.div>
          )}
          {!game && !error && <Loading>{t('taikyoku.status.loading')}</Loading>}
          {boardError && <Loading role="alert">{boardError}</Loading>}
          {choice && (
            <styled.div
              position="absolute"
              left="50%"
              bottom="4"
              transform="translateX(-50%)"
              display="flex"
              flexWrap="wrap"
              alignItems="center"
              justifyContent="center"
              gap="2"
              maxW="calc(100% - {spacing.6})"
              p="{spacing.2} {spacing.3}"
              border="1px solid {colors.border.strong}"
              borderRadius="lg"
              bg="overlay"
              boxShadow="0 6px 24px rgb(0 0 0 / 0.25)"
              fontSize="sm"
              role="group"
              aria-label={t('taikyoku.opt.title')}
            >
              <span>{t('taikyoku.opt.title')}</span>
              {choice.options.map((m) => (
                <Button key={m.text} onClick={() => commit(m)}>
                  {optionLabel(m)}
                </Button>
              ))}
              <Button variant="ghost" onClick={() => setChoice(null)}>
                {t('taikyoku.opt.cancel')}
              </Button>
            </styled.div>
          )}
        </BoardScene>
      </BoardWrap>
      <FsExit className="app-fs-exit" onClick={() => hud.setHideUi(false)}>
        <Icon name="panel" /> {t('taikyoku.hud')}
      </FsExit>
    </Stage>
  )
}
