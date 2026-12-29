import { Button } from '@/app/ui/Button'
import { Marks, SideMark } from '@/app/ui/SideMark'
import { FilePicker } from '@/app/ui/FilePicker'
import { Rail } from '@/app/rail/Rail'
import { SettingsDialog } from '@/app/dialogs/SettingsDialog'
import { Palette } from '@/app/dialogs/Palette'
import { ConfirmDialog } from '@/app/dialogs/ConfirmDialog'
import { FloatingPanel, SidePanel } from '@/app/panels/SidePanels'
import { MoveNavigation } from '@/app/panels/NavFooter'
import { MoveRows } from '@/app/panels/MovesPane'
import { EvalGraph } from '@/app/panels/EvalGraph'
import { EngineResultPane } from '@/app/panels/EnginePane'
import {
  CountsHeading,
  CountsSection,
  HeaderButton,
  MoveButton,
  MoveCell,
  PanelContent,
  PanelHeader,
  PinnedGraph,
  TabLabel,
  floatingTabs,
  panelTabs,
} from '@/app/panels/panels.styles'
import { squareName } from '@/utils/notation'
import { AppShell } from '@/app/layout.styles'
import { Tabs } from '@/app/ui/Tabs'
import { Text } from '@/components/ui'
import { Wrap, styled } from 'styled-system/jsx'
import { Icon } from '@/app/icons'
import { Segmented } from '@/app/ui/Segmented'
import { keyOf } from './TaikyokuBoard'
import { MovementGuide } from './MovementGuide'
import { cellAt } from './notation'
import { PLY_LIMIT, type Strength } from './useTaikyoku'
import { useTaikyokuView } from './useTaikyokuView'
import { TaikyokuStage } from './TaikyokuStage'

const Pane = styled('div', { base: { display: 'flex', flexDirection: 'column', gap: '3' } })

const ButtonRow = styled('div', { base: { display: 'flex', flexWrap: 'wrap', gap: '2' } })

export function TaikyokuPage({ onBack }: { onBack: () => void }) {
  const model = useTaikyokuView()
  const {
    confirm,
    closeConfirm,
    t,
    lang,
    assist,
    board,
    setSelected,
    setInspected,
    view,
    setView,
    setSetup,
    setBoardError,
    layout,
    panelOpen,
    setPanelOpen,
    setTab,
    rightTab,
    hud,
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
    setChoice,
    pieceName,
    onEvent,
    timeline,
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
    reset,
    engineMove,
    analysis,
    evaluations,
    restoring,
    importState,
    saveState,
    humanTurn,
    jitto,
    commit,
    focusPos,
    focusCell,
    info,
    promoted,
    coverage,
    optionLabel,
    royals,
    navigate,
    cp,
    plies,
    formatEntry,
    moveLabel,
  } = model
  const movesPane = (
    <>
      {assist && timeline.length > 0 && (
        <PinnedGraph>
          <EvalGraph values={evaluations} labels={[]} ply={cursor} onJump={navigate} />
        </PinnedGraph>
      )}
      <PanelContent className="app-panel-body">
        <Wrap gap="2" align="center">
          <Button size="sm" onClick={saveState} disabled={!game || restoring} title={t('games.saveGame')}>
            {t('games.saveGame')}
          </Button>
          <FilePicker
            size="sm"
            accept=".json,application/json"
            disabled={!game || restoring || thinking}
            onFile={async (file) => {
              setPlaying(false)
              try {
                const valid = await importState(JSON.parse(await file.text()))
                setStateError(valid ? '' : t('taikyoku.state.invalid'))
                if (valid) {
                  onEvent()
                  setStorageReady(true)
                }
              } catch {
                setStateError(t('taikyoku.state.invalid'))
              }
            }}
          >
            {t('games.loadAGame')}
          </FilePicker>
        </Wrap>
        {stateError && (
          <Text role="alert" tone="muted" size="sm" my="1em">
            {stateError}
          </Text>
        )}
        {restoring && (
          <Text role="status" tone="muted" size="sm" my="1em">
            {t('taikyoku.state.loading')}
          </Text>
        )}
        {timeline.length ? (
          <MoveRows
            count={timeline.length}
            title={t('taikyoku.history')}
            cell={(index) => (
              <MoveCell key={index}>
                <MoveButton onClick={() => navigate(index + 1)} aria-current={cursor === index + 1 ? 'step' : undefined}>
                  <styled.span display="inline-block" whiteSpace="normal" overflowWrap="anywhere">
                    <Marks>{moveLabel(index)}</Marks>
                  </styled.span>
                </MoveButton>
              </MoveCell>
            )}
          />
        ) : (
          <Text tone="muted" size="sm" my="1em">
            {t('moves.noMovesYetPlayOn')}
          </Text>
        )}
      </PanelContent>
    </>
  )

  return (
    <AppShell
      className="app-shell"
      data-zoned={layout.zoned || undefined}
      data-panel-hidden={!panelOpen || undefined}
      data-drawer-open={(layout.compact && layout.drawer) || undefined}
      data-sheet-set={!!layout.sheetH || undefined}
      data-fs={hud.hideUi || undefined}
      style={{ ['--panel-w' as string]: `${layout.panelWidth}px`, ['--sheet-h' as string]: layout.sheetH ?? undefined }}
    >
      <Rail
        mode={auto ? 'view' : 'spar'}
        onMode={onBack}
        navigation={false}
        onBack={onBack}
        backLabel={t('taikyoku.back')}
        compact={layout.compact}
        view={hud}
        settingsOpen={showSettings}
        onSettings={() => setShowSettings(true)}
        onPalette={() => setShowPalette(true)}
        snapshotName="taikyoku"
        tools={[
          {
            id: 'view',
            icon: 'tilt',
            label: view === '3d' ? '3D' : '2D',
            run: () => {
              setSetup(null)
              setBoardError('')
              setView(view === '3d' ? 'map' : '3d')
            },
          },
          { id: 'fit', icon: 'orbit', label: t('taikyoku.zoom.fit'), run: () => board.current?.fit() },
          { id: 'mine', icon: 'spar', label: t('taikyoku.zoom.mine'), run: () => board.current?.focus({ file: 18, rank: 6 }, 22) },
          { id: 'last', icon: 'orbit', label: t('taikyoku.zoom.last'), disabled: !game?.last, run: () => game?.last && board.current?.focus(game.last.to, 44) },
        ]}
      />
      <TaikyokuStage model={model} />
      {layout.twoPanels && layout.zones && (
        <FloatingPanel
          zone={layout.zones.under}
          header={
            <Tabs
              className={floatingTabs}
              value="moves"
              onChange={() => setTab('moves')}
              items={[{ id: 'moves', label: <TabLabel className={lang === 'ja' ? 'app-ja' : 'app-en'}>{t('tabs.moves')}</TabLabel> }]}
            />
          }
        >
          {movesPane}
        </FloatingPanel>
      )}
      <SidePanel
        layout={layout}
        sheetOpen={layout.sheetOpen ?? true}
        header={
          <PanelHeader>
            <Tabs
              className={panelTabs}
              flex="1"
              minW="0"
              value={rightTab}
              onChange={setTab}
              items={[
                { id: 'coach', label: <TabLabel className={lang === 'ja' ? 'app-ja' : 'app-en'}>{t('tabs.coach')}</TabLabel> },
                { id: 'engine', label: <TabLabel className={lang === 'ja' ? 'app-ja' : 'app-en'}>{t('tabs.engine')}</TabLabel> },
                ...(!layout.twoPanels ? [{ id: 'moves' as const, label: t('tabs.moves') }] : []),
              ]}
            />
            {!layout.compact && (!layout.panelSide || layout.floatingAvailable) && (
              <HeaderButton
                variant="icon"
                className="app-panel-dock"
                onClick={layout.togglePanelSide}
                title={t(layout.panelSide ? 'app.floatPanel' : 'app.dockPanelSide')}
                aria-label={t(layout.panelSide ? 'app.floatPanel' : 'app.dockPanelSide')}
              >
                <Icon name={layout.panelSide ? 'floating' : 'panel'} />
              </HeaderButton>
            )}
            {!layout.compact && (
              <HeaderButton
                variant="icon"
                alignSelf="center"
                onClick={() => setPanelOpen(false)}
                title={t('app.closeThePanelP')}
                aria-label={t('app.closeThePanel')}
              >
                <Icon name="close" />
              </HeaderButton>
            )}
          </PanelHeader>
        }
        footer={
          <MoveNavigation
            first={() => navigate(0)}
            back={() => navigate(cursor - 1)}
            forward={() => navigate(cursor + 1)}
            last={() => navigate(timeline.length)}
            canBack={!!cursor && !thinking}
            canForward={cursor < timeline.length && !thinking}
            running={playing}
            canPlay={playing || cursor < timeline.length}
            toggle={() => setPlaying(!playing)}
            playTitle={t(playing ? 'app.pauseSpace' : 'app.playTheLineForwardSpace')}
          />
        }
      >
        {!layout.twoPanels && rightTab === 'moves' && movesPane}
        <PanelContent as={Pane} className="app-panel-body" hidden={rightTab === 'moves'}>
          <Pane hidden={rightTab !== 'coach'}>
            {game && (
              <CountsSection as="div" display="grid" gap="2">
                <b>{t('taikyoku.victory.title')}</b>
                <Text tone="muted" size="sm">
                  {t('taikyoku.victory.rule')}
                </Text>
                <styled.div display="flex" justifyContent="space-between" gap="2">
                  <span>
                    <SideMark side="sente" /> {t('taikyoku.sente')}: <b>{game.snap.royals.b}</b>
                  </span>
                  <span>
                    <SideMark side="gote" /> {t('taikyoku.gote')}: <b>{game.snap.royals.w}</b>
                  </span>
                </styled.div>
                <ButtonRow>
                  {royals.map(({ cell, pos }) => (
                    <Button
                      key={keyOf(pos)}
                      onClick={() => {
                        setSelected(null)
                        setChoice(null)
                        setInspected(pos)
                        board.current?.focus(pos, 44)
                      }}
                    >
                      <SideMark side={cell.side === 'b' ? 'sente' : 'gote'} /> {pieceName(cell.key)} · {squareName(pos)}
                    </Button>
                  ))}
                </ButtonRow>
              </CountsSection>
            )}
          </Pane>
          <Pane hidden={rightTab !== 'coach'}>
            <div>
              {info && focusCell ? (
                <>
                  <div>
                    <b>{lang === 'ja' ? info.k || info.n : info.n}</b>
                    <Text as="div" tone="muted" size="sm">
                      {lang === 'ja' ? info.n : info.k} · {squareName(focusPos!)} · {t(focusCell.side === 'b' ? 'taikyoku.sente' : 'taikyoku.gote')}
                    </Text>
                    <Text as="div" tone="muted" size="sm">
                      {promoted ? t('taikyoku.promotesTo', { piece: lang === 'ja' ? promoted.k || promoted.n : promoted.n }) : t('taikyoku.noPromotion')}
                      {info.r ? ` · ${t('taikyoku.royal')}` : ''}
                    </Text>
                  </div>
                </>
              ) : (
                <Text as="span" tone="muted" size="sm">
                  {t('taikyoku.hint')}
                </Text>
              )}
              {jitto && (
                <Button onClick={() => commit(jitto)} title={t('taikyoku.jittoHint')}>
                  {t('taikyoku.jitto')}
                </Button>
              )}
            </div>
            {focusPos && (
              <CountsSection>
                <CountsHeading>
                  {squareName(focusPos)} · {t('rail.control')}
                </CountsHeading>
                {(['b', 'w'] as const).map((side) => (
                  <div key={side}>
                    <strong>
                      {t(side === 'b' ? 'taikyoku.sente' : 'taikyoku.gote')} · {coverage?.[side].length ?? 0}
                    </strong>
                    <ButtonRow>
                      {coverage?.[side].map((pos) => {
                        const cell = cellAt(game!.snap.grid, pos)
                        return (
                          <Button
                            key={keyOf(pos)}
                            size="sm"
                            onClick={() => {
                              setSelected(null)
                              setChoice(null)
                              setRoute(null)
                              setInspected(pos)
                              board.current?.focus(pos, 44)
                            }}
                          >
                            {cell ? pieceName(cell.key) : ''} · {squareName(pos)}
                          </Button>
                        )
                      })}
                    </ButtonRow>
                  </div>
                ))}
              </CountsSection>
            )}
            {focusCell && (
              <CountsSection>
                <CountsHeading>{t('taikyoku.movement')}</CountsHeading>
                <MovementGuide cell={focusCell!} lang={lang} />
                {route && (
                  <Text role="status" aria-live="polite" tone="muted" size="sm" my="1em">
                    {pieceName(focusCell!.key)} · {squareName(route.from)} → {route.mid ? `${squareName(route.mid)} → ` : ''}
                    {squareName(route.to)} · {optionLabel(route)}
                  </Text>
                )}
              </CountsSection>
            )}
          </Pane>
          <Pane hidden={rightTab !== 'engine'}>
            <Wrap gap="2" align="center">
              <Button size="sm" onClick={engineMove} disabled={!game || thinking || auto || !!winner || plies >= PLY_LIMIT || !game?.legal.length || !!error}>
                <Icon name="engine" /> <span>{t('taikyoku.engineMove')}</span>
              </Button>
              <Button size="sm" on={auto} onClick={() => setAuto(!auto)} disabled={!!winner || !game || plies >= PLY_LIMIT || !game?.legal.length || !!error}>
                <Icon name={auto ? 'pause' : 'play'} /> <span>{auto ? t('taikyoku.auto.stop') : t('taikyoku.auto.start')}</span>
              </Button>
            </Wrap>
            <styled.div display="flex" alignItems="center" justifyContent="space-between" gap="3" fontSize="sm">
              <span>{t('taikyoku.strength.label')}</span>
              <Segmented<Strength>
                value={strength}
                onChange={setStrength}
                label={t('taikyoku.strength.label')}
                options={[
                  { v: 'nap', t: t('taikyoku.strength.nap') },
                  { v: 'normal', t: t('taikyoku.strength.normal') },
                  { v: 'deep', t: t('taikyoku.strength.deep') },
                ]}
              />
            </styled.div>

            {score && (
              <Text tone="muted" size="sm" my="1em">
                {t('taikyoku.eval', { cp: `${cp > 0 ? '+' : ''}${cp}`, depth: score.depth })}
              </Text>
            )}
            {assist && analysis && game && (
              <EngineResultPane
                analysis={{
                  bestmove: analysis.bestmove.text,
                  candidates: [
                    {
                      multipv: 1,
                      move: analysis.bestmove.text,
                      pv: analysis.pv.map((move) => move.text),
                      score: { cp: game.snap.turn === 'b' ? analysis.score.cp : -analysis.score.cp },
                      depth: analysis.score.depth,
                    },
                  ],
                }}
                toMove={game.snap.turn === 'b' ? 'sente' : 'gote'}
                showBest={showBest}
                setShowBest={setShowBest}
                canPlay={humanTurn}
                onPlay={() => commit(analysis.bestmove)}
                name={
                  <Text tone="muted" size="sm" my="1em">
                    TaikyokuShogi-Stockfish
                  </Text>
                }
                formatMove={() =>
                  formatEntry({ move: analysis.bestmove, piece: cellAt(game.snap.grid, analysis.bestmove.from)!, side: game.snap.turn }, game.last ?? undefined)
                }
                formatPv={() =>
                  (analysis.entries ?? []).map((entry, index) => formatEntry(entry, analysis.entries?.[index - 1]?.move ?? game.last ?? undefined)).join(' → ')
                }
              />
            )}
          </Pane>
        </PanelContent>
      </SidePanel>
      {showSettings && <SettingsDialog onClose={() => setShowSettings(false)} availableTabs={['general', 'pieces', 'about']} customFace />}
      {confirm && <ConfirmDialog confirm={confirm} onClose={closeConfirm} />}
      {showPalette && (
        <Palette
          onClose={() => setShowPalette(false)}
          commands={(query) =>
            [
              { id: 'new', label: t('taikyoku.new'), run: reset },
              { id: 'back', label: t('taikyoku.back'), run: onBack },
              { id: 'engine', label: t('taikyoku.engineMove'), run: engineMove },
              { id: 'settings', label: t('rail.settings'), run: () => setShowSettings(true) },
              { id: 'fit', label: t('taikyoku.zoom.fit'), run: () => board.current?.fit() },
              ...(humanTurn
                ? game!.legal.map((move) => ({
                    id: move.text,
                    label: `${pieceName(cellAt(game!.snap.grid, move.from)!.key)} ${squareName(move.from)} → ${squareName(move.to)}`,
                    hint: move.text,
                    run: () => commit(move),
                  }))
                : []),
            ]
              .filter((command) => `${command.label} ${'hint' in command ? command.hint : ''}`.toLowerCase().includes(query.trim().toLowerCase()))
              .slice(0, 12)
          }
        />
      )}
    </AppShell>
  )
}
