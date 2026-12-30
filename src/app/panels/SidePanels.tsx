import { useRef, useState, type ReactNode, type PointerEvent as ReactPointerEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import type { Layout } from '@/app/hooks/useLayout'
import { useSettings } from '@/appearance/settings'
import { TABS, isGameMode, type Mode, type Tab } from '@/app/types'
import { useSession } from '@/app/hooks/session'
import { setupOf } from '@/utils/book'
import { ownSwipes } from '@/utils/ownSwipes'
import { cachedReview, useReviewVersion } from '@/app/memory'
import { Button } from '@/app/ui/Button'
import { Tabs } from '@/app/ui/Tabs'
import { useTabPanel } from '@/app/ui/useTabPanel'
import { LearnTabs } from '@/app/modes/lesson/LearnTabs'
import { useLearnView } from '@/app/modes/lesson/learnView'
import { Icon } from '@/app/icons'
import { TurnNote } from '@/app/modes/spar/TurnNote'
import { StudyButtons } from '@/app/shell/StudyTools'
import { NavFooter } from './NavFooter'
import { PanelBody, type PanelModel } from './PanelBody'
import { HeaderButton, PanelHeader, TabLabel, floatingTabs, panelTabs } from './panels.styles'

type SidePanelsProps = {
  games?: ReactNode
  head?: ReactNode
  lessonHelp?: ReactNode
  notice?: ReactNode
  dock?: ReactNode
  layout: Layout
  tab: Tab
  setTab: (tab: Tab) => void
  sheetOpen: boolean
  model: PanelModel
  canAutoplay: boolean
  picking: boolean
  quiet?: boolean
}

const PanelAside = styled('aside', {
  base: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    minHeight: '0',
    containerType: 'inline-size',
    background:
      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.42 0 0 0 0 0.35 0 0 0 0 0.25 0 0 0 0.07 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\"), {colors.panel}",
    color: 'fg.default',
    borderLeft: '1px solid {colors.border}',
    '.app-shell[data-room] > &': {
      m: '2',
      ml: '0',
      border: '0',
      borderRadius: 'xl',
      overflow: 'hidden',
      boxShadow: 'inset 0 0 0 1px {colors.border}, {shadows.md}',
    },
    '.app-shell[data-library] > &': { w: '100%', maxW: '48rem', justifySelf: 'center', borderInline: '1px solid {colors.border}' },
    '.app-shell[data-panel-hidden] > &': { display: 'none' },
    '.app-shell[data-zoned] > &': {
      position: 'fixed',
      zIndex: 'floatingPanel',
      m: '0',
      border: '0',
      borderRadius: 'lg',
      overflow: 'hidden',
      boxShadow: 'inset 0 0 0 1px {colors.border}, {shadows.md}',
    },
    '.app-shell[data-fs] > &': { display: 'none' },
    '.app-shell[data-arriving] > &': { visibility: 'hidden' },
    _compact: {
      '.app-shell[data-room] > &': { m: '0' },
      '.app-shell[data-library][data-drawer-open]:not([data-fs]) > &': { maxW: 'none', border: '0', borderRadius: '0', boxShadow: 'none' },
      '.app-shell[data-study] > &': { maxH: '46dvh' },
      '.app-shell[data-study="drill"] > &': { h: 'calc(14.5rem + env(safe-area-inset-bottom))' },
      '.app-shell[data-study="tsume"] > &': { h: 'calc(14.5rem + env(safe-area-inset-bottom))' },
      '.app-shell[data-study="tesuji"] > &': { h: 'calc(16.5rem + env(safe-area-inset-bottom))' },
      '.app-shell[data-study="lesson"] > &': { h: 'calc(18rem + env(safe-area-inset-bottom))' },
      gridRow: '2',
      borderLeft: '0',
      borderTop: '1px solid {colors.border}',
      '.app-shell[data-drawer-open][data-panel-side]:not([data-fs]) > &': {
        gridColumn: '2',
        gridRow: '2',
        minWidth: '0',
        borderRadius: '{radii.lg} 0 0 {radii.lg}',
        borderLeft: '1px solid {colors.border}',
      },
      '.app-shell[data-drawer-open]:not([data-fs]) > &': {
        display: 'flex',
        minH: '0',
        borderRadius: '{radii.xl} {radii.xl} 0 0',
        overflow: 'hidden',
        boxShadow: 'sheet',
      },
    },
  },
})

export function FloatingPanel({ zone, header, children }: { zone: NonNullable<Layout['zones']>['under']; header: ReactNode; children: ReactNode }) {
  return (
    <PanelAside className="app-panel app-panel-left" style={{ ...zone }}>
      {header}
      {children}
    </PanelAside>
  )
}

function LeftPanel({
  zone,
  tab,
  setTab,
  model,
  labelClass,
}: {
  zone: NonNullable<Layout['zones']>['under']
  tab: Tab
  setTab: (tab: Tab) => void
  model: PanelModel
  labelClass: string
}) {
  const { t } = useTranslation()
  const [selected, setSelected] = useState<Tab>('moves')
  const active = tab === 'moves' ? tab : selected
  const panel = useTabPanel(active)
  return (
    <FloatingPanel
      zone={zone}
      header={
        <Tabs
          panelId={panel.id}
          className={floatingTabs}
          items={(['moves'] as Tab[]).map((id) => ({ id, label: <TabLabel className={labelClass}>{t(`tabs.${id}`)}</TabLabel> }))}
          value={active}
          onChange={(id) => {
            setSelected(id)
            if (tab === 'moves') setTab('coach')
          }}
        />
      }
    >
      <PanelBody panel={panel} tab={active} model={model} overlays={false} />
    </FloatingPanel>
  )
}

const coachOnly = (mode: Mode, picking: boolean, spoilerFree: boolean) =>
  mode === 'tsume' || picking || ((mode === 'drill' || mode === 'tesuji') && spoilerFree)

export function SidePanels({ games, head, lessonHelp, notice, dock, layout, tab, setTab, sheetOpen, model, canAutoplay, picking, quiet }: SidePanelsProps) {
  const { t } = useTranslation()
  const { mode, game, course, preview, study } = useSession()
  const ownRules = mode === 'spar' && model.spar.ownRules
  const reportable = isGameMode(mode) && game.moves.length > 0 && !ownRules
  const engineless = ownRules || (mode === 'analyze' && model.analyze.ownRules) || !!course?.noEngine
  const ja = useSettings().lang === 'ja'
  const { compact, zones, twoPanels, setPanel } = layout
  const rightTab =
    coachOnly(mode, picking, model.spoilerFree) || (tab === 'engine' && engineless) || (twoPanels && tab === 'moves') || (tab === 'report' && !reportable)
      ? 'coach'
      : tab
  const labelClass = ja ? 'app-ja' : 'app-en'
  const learn = useLearnView()
  const library = mode === 'lesson' && picking
  const panel = useTabPanel(library ? learn.tab : rightTab)
  const guided =
    mode === 'lesson' &&
    !!course &&
    !!setupOf(course)?.path &&
    model.lesson.lessonMode === 'study' &&
    rightTab === 'coach' &&
    !model.lesson.offBook &&
    (model.mistakes.previewing ? model.lesson.guided : !preview)
  if (games)
    return (
      <SidePanel layout={layout} sheetOpen={sheetOpen} header={null}>
        {games}
      </SidePanel>
    )
  if (quiet)
    return (
      <SidePanel layout={layout} sheetOpen={sheetOpen} header={dock}>
        {null}
      </SidePanel>
    )
  return (
    <>
      {twoPanels && zones && !picking && <LeftPanel zone={zones.under} tab={tab} setTab={setTab} model={model} labelClass={labelClass} />}
      <SidePanel
        layout={layout}
        sheetOpen={sheetOpen}
        fixed={study.simple}
        header={
          <>
            {head}
            {dock}
            {study.simple && mode === 'spar' && (
              <PanelHeader pl="3" pt="3">
                <TurnNote words={model.spar.turnWords()} />
              </PanelHeader>
            )}
            {!study.simple && (
              <PanelHeader>
                {library ? (
                  <LearnTabs panelId={panel.id} value={learn.tab} labelClass={labelClass} />
                ) : (
                  <Tabs
                    panelId={panel.id}
                    className={panelTabs}
                    flex="1"
                    minW="0"
                    items={TABS.filter((id) =>
                      coachOnly(mode, picking, model.spoilerFree)
                        ? id === 'coach'
                        : !(id === 'engine' && engineless) && !(twoPanels && id === 'moves') && (id !== 'report' || reportable),
                    ).map((id) => ({
                      id,
                      label: <TabLabel className={labelClass}>{t(`tabs.${id}`)}</TabLabel>,
                    }))}
                    value={rightTab}
                    onChange={setTab}
                  />
                )}
                {compact && mode === 'spar' && <TurnNote words={model.spar.turnWords()} />}
                {!layout.browsing && !compact && (!layout.panelSide || layout.floatingAvailable) && (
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
                {!layout.browsing && !compact && (
                  <HeaderButton
                    variant="icon"
                    alignSelf="center"
                    onClick={() => setPanel({ hidden: true })}
                    title={t('app.closeThePanelP')}
                    aria-label={t('app.closeThePanel')}
                  >
                    <Icon name="close" />
                  </HeaderButton>
                )}
              </PanelHeader>
            )}
            {rightTab !== 'report' && <ReviewStatus model={model} />}
          </>
        }
        footer={
          <>
            {notice}
            {!study.simple && !picking && mode !== 'tsume' && !guided && (!compact || rightTab === 'moves') && (
              <NavFooter canAutoplay={canAutoplay} watch={model.watch} lesson={model.lesson} />
            )}
            <StudyButtons study={study} onBack={model.lesson.leave} />
          </>
        }
      >
        <PanelBody panel={panel} tab={rightTab} model={model} lessonHelp={lessonHelp} />
      </SidePanel>
    </>
  )
}

function ReviewStatus({ model }: { model: PanelModel }) {
  const { t } = useTranslation()
  const { mode, game, sfens, ai, assist } = useSession()
  useReviewVersion()
  if (mode !== 'analyze' || !game.moves.length || !ai || !assist) return null
  const done = game.moves.filter((usi, i) => cachedReview(sfens[i], usi)).length
  const complete = done === game.moves.length
  return (
    <styled.div
      display="flex"
      alignItems="center"
      justifyContent="space-between"
      gap="2"
      px="3"
      h="44px"
      flexShrink="0"
      borderBottom="1px solid {colors.border}"
    >
      <styled.span role="status" fontSize="xs" color="fg.muted" minW="0" whiteSpace="nowrap" overflow="hidden" textOverflow="ellipsis">
        {t(complete ? 'moves.reviewComplete' : model.ratingPaused ? 'moves.reviewPaused' : 'moves.reviewProgress', { done, total: game.moves.length })}
      </styled.span>
      {!complete && (
        <Button size="sm" onClick={model.onToggleRating}>
          {t(model.ratingPaused ? 'moves.resumeReview' : 'moves.pauseReview')}
        </Button>
      )}
    </styled.div>
  )
}

export function SidePanel({
  layout,
  sheetOpen,
  header,
  children,
  footer,
  fixed = false,
}: {
  layout: Layout
  sheetOpen: boolean
  header: ReactNode
  children: ReactNode
  footer?: ReactNode
  fixed?: boolean
}) {
  const { t } = useTranslation()
  const { compact, zoned, panelPrefsHidden, panelWidth, setPanel } = layout
  const resizeStart = useRef({ x: 0, width: panelWidth })
  const sheetGesture = useRef<{ pointerId: number; startY: number; moved: boolean } | null>(null)
  const suppressSheetClick = useRef(false)
  const floatingZone = layout.floatingZones?.over
  const floatingWidth = floatingZone?.width ?? Math.min(panelWidth, layout.viewport.w - 120)
  const floatingTop = floatingZone?.top ?? 110
  const floatingRect = {
    left: floatingZone ? floatingZone.left + floatingZone.width - floatingWidth : layout.viewport.w - floatingWidth - 12,
    top: floatingTop,
    width: floatingWidth,
    height: Math.min(floatingZone?.height ?? layout.viewport.h - floatingTop - 12, layout.viewport.h - floatingTop - 12),
  }
  const startResize = (e: ReactPointerEvent) => {
    e.preventDefault()
    resizeStart.current = { x: e.clientX, width: e.currentTarget.closest('aside')?.getBoundingClientRect().width ?? panelWidth }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const resize = (e: ReactPointerEvent) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
    const max = compact ? window.innerWidth * 0.7 : 560
    const min = compact ? Math.min(180, max) : 320
    setPanel({ width: Math.min(max, Math.max(min, resizeStart.current.width + resizeStart.current.x - e.clientX)) })
  }
  const startHandleSwipe = (e: ReactPointerEvent) => {
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    sheetGesture.current = { pointerId: e.pointerId, startY: e.clientY, moved: false }
    suppressSheetClick.current = false
  }
  const moveHandleSwipe = (e: ReactPointerEvent) => {
    const gesture = sheetGesture.current
    if (!gesture || gesture.pointerId !== e.pointerId || !e.currentTarget.hasPointerCapture(e.pointerId)) return
    if (!gesture.moved && Math.abs(e.clientY - gesture.startY) < 6) return
    gesture.moved = true
    layout.resizeSheet(e.clientY)
  }
  const finishHandleSwipe = (e: ReactPointerEvent, cancelled = false) => {
    const gesture = sheetGesture.current
    if (!gesture || gesture.pointerId !== e.pointerId) return
    if (gesture.moved) layout.persistSheet()
    sheetGesture.current = null
    suppressSheetClick.current = !cancelled && gesture.moved
  }
  return (
    <PanelAside
      className="app-panel"
      aria-label={t('app.panel')}
      hidden={(zoned && panelPrefsHidden) || undefined}
      style={zoned && !panelPrefsHidden ? floatingRect : undefined}
      onClickCapture={(event) => {
        const target = event.target instanceof Element ? event.target.closest('summary')?.parentElement : null
        if (compact && !layout.panelSide && target instanceof HTMLDetailsElement && !target.open && target.hasAttribute('data-engine-settings'))
          layout.setSheetOpen(true)
      }}
    >
      {!fixed && !layout.browsing && layout.panelSide && (
        <styled.div
          className="app-panel-resize"
          position="absolute"
          top="0"
          bottom="0"
          left="-4px"
          zIndex="banner"
          w="8px"
          cursor="col-resize"
          transition="background {durations.fast}"
          touchAction="none"
          ref={ownSwipes}
          bgImage="linear-gradient({colors.border.strong}, {colors.border.strong})"
          bgPosition="center"
          bgSize="3px 40px"
          bgRepeat="no-repeat"
          _hover={{ background: 'accent.soft' }}
          _active={{ background: 'accent.soft' }}
          _compact={{ display: 'none', '.app-shell[data-panel-side] &': { display: 'block', left: '0', w: '12px' } }}
          css={{ '.app-shell[data-zoned] > .app-panel &': { left: '0', w: '12px' } }}
          role="separator"
          aria-label={t('app.dragToResizeThePanel')}
          aria-orientation="vertical"
          title={t('app.dragToResizeThePanel')}
          onPointerDown={startResize}
          onPointerMove={resize}
        />
      )}
      {!fixed && !layout.browsing && (
        <styled.button
          ref={ownSwipes}
          display="none"
          _compact={{
            display: 'block',
            flex: 'none',
            h: '24px',
            p: '0',
            touchAction: 'none',
            cursor: 'row-resize',
            bgImage: 'linear-gradient({colors.border.strong}, {colors.border.strong})',
            bgPosition: 'center',
            bgSize: '40px 3px',
            bgRepeat: 'no-repeat',
          }}
          onClick={(e) => {
            if (suppressSheetClick.current && e.detail > 0) {
              suppressSheetClick.current = false
              return
            }
            layout.setSheetOpen(!sheetOpen)
          }}
          onPointerDown={startHandleSwipe}
          onPointerMove={moveHandleSwipe}
          onPointerUp={finishHandleSwipe}
          onPointerCancel={(e) => finishHandleSwipe(e, true)}
          onLostPointerCapture={(e) => finishHandleSwipe(e, true)}
          aria-label={sheetOpen ? t('app.collapsePanel') : t('app.expandPanel')}
        />
      )}
      {header}
      {children}
      {footer}
    </PanelAside>
  )
}
