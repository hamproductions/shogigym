import { useHydrated } from '@/utils/hydrated'
import { useTranslation } from 'react-i18next'
import type { View } from '@/app/hooks/useView'
import type { Angle } from '@/rendering/board3d/pose'
import type { IconName } from '@/app/icons'
import { setSettings, useSettings } from '@/appearance/settings'
import { spellMarks } from '@/utils/notation'

export type RailTool = {
  id: string
  icon: IconName
  label: string
  title?: string
  on?: boolean
  pressed?: boolean
  disabled?: boolean
  labelClass?: string
  run: () => void
}

export const ANGLE_ICONS: Record<Angle, IconName> = { seat: 'seat', tilted: 'tilt', above: 'above' }

export type ToolGroup = { id: 'first' | 'games' | 'view' | 'other'; tools: RailTool[] }

type ToolActions = {
  compact: boolean
  view: View
  settingsOpen: boolean
  onSettings: () => void
  onRoom?: () => void
  onPalette: () => void
  snapshotName: string
  onFlipTable: () => void
  onSaveImage: (name: string) => void
  onInstall?: () => void
  onReport?: () => void
  onTrends?: () => void
  camera?: { on: boolean; toggle: () => void }
  onGuide?: () => void
}

export function useRailTools({
  compact,
  view,
  settingsOpen,
  onSettings,
  onRoom,
  onPalette,
  snapshotName,
  onFlipTable,
  onSaveImage,
  onInstall,
  onReport,
  onTrends,
  camera,
  onGuide,
}: ToolActions) {
  const { t, i18n } = useTranslation()
  const hydrated = useHydrated()
  const settingsNow = useSettings()
  const ja = settingsNow.lang === 'ja'
  const { angle, turnable, nextAngle, flatView, showControl, setShowControl, setHideUi, fullscreen, toggleFullscreen } = view
  const viewTools: RailTool[] = [
    ...(turnable
      ? [
          {
            id: 'tilt',
            icon: ANGLE_ICONS[angle],
            label: t(`shell.view.${angle}`),
            title: t('shell.view.next'),
            on: angle !== 'above',
            run: nextAngle,
          } satisfies RailTool,
        ]
      : []),
  ]
  const cameraTool: RailTool[] = camera
    ? [{ id: 'camera', icon: 'camera', label: t('rail.camera'), title: t('rail.cameraTitle'), on: camera.on, pressed: camera.on, run: camera.toggle }]
    : []
  const boardTools: RailTool[] = [{ id: 'image', icon: 'image', label: t('rail.exportImage'), run: () => onSaveImage(snapshotName) }]
  const screenTools: RailTool[] = [
    { id: 'hide', icon: 'panel', label: t('app.hideUiShort'), title: `${t('app.hideUi')} (H)`, run: () => setHideUi(true) },
    ...(!hydrated || document.fullscreenEnabled
      ? [
          {
            id: 'fullscreen',
            icon: fullscreen ? 'exitFullscreen' : 'fullscreen',
            label: t('app.fullScreen2'),
            title: fullscreen ? t('app.exitFullScreenEsc') : t('app.fullScreen'),
            on: fullscreen,
            pressed: fullscreen,
            run: toggleFullscreen,
          } satisfies RailTool,
        ]
      : []),
  ]
  const settings: RailTool = {
    id: 'settings',
    icon: 'gear',
    label: t('rail.settings'),
    title: t('app.settingsSoundPiecesBoardAi'),
    on: settingsOpen,
    labelClass: ja ? 'app-ja' : 'app-en',
    run: onSettings,
  }
  const room: RailTool | null = onRoom ? { id: 'room', icon: 'room', label: t('shell.room'), title: t('shell.roomHint'), run: onRoom } : null
  const audible = settingsNow.sound && settingsNow.volume > 0
  const sound: RailTool = {
    id: 'sound',
    icon: audible ? 'sound' : 'mute',
    label: t(audible ? 'rail.mute' : 'rail.unmute'),
    pressed: audible,
    run: () => setSettings(audible ? { sound: false } : { sound: true, volume: settingsNow.volume || 0.6 }),
  }
  const review: RailTool[] = [
    ...(onReport ? [{ id: 'report', icon: 'report', label: t('report.rail'), title: t('report.railTitle'), run: onReport } satisfies RailTool] : []),
    ...(onTrends ? [{ id: 'trends', icon: 'trends', label: t('insights.rail'), title: t('insights.railTitle'), run: onTrends } satisfies RailTool] : []),
  ]
  const controlMap: RailTool[] = [
    {
      id: 'control',
      icon: 'control',
      label: t('shell.control'),
      title: spellMarks(t('app.controlMapWhoControlsEach'), i18n.language),
      on: showControl,
      pressed: showControl,
      run: () => setShowControl((v) => !v),
    },
  ]
  const guide: RailTool[] = onGuide ? [{ id: 'guide', icon: 'study', label: t('welcome.guideTitle'), run: onGuide }] : []
  const other: RailTool[] = [
    ...(compact ? [] : guide),
    ...cameraTool,
    {
      id: 'palette',
      icon: 'command',
      label: t(compact ? 'shell.search' : 'rail.commands'),
      title: t(compact ? 'shell.search' : 'app.searchLinesAndCommandsK'),
      run: onPalette,
    },
    ...(!flatView ? [{ id: 'tableflip', icon: 'tableflip', label: t('rail.tableFlip'), run: onFlipTable } satisfies RailTool] : []),
    ...(onInstall ? [{ id: 'install', icon: 'install', label: t('rail.install'), run: onInstall } satisfies RailTool] : []),
  ]
  const groups: ToolGroup[] = [
    { id: 'first', tools: compact ? [settings, ...(room ? [room] : []), sound, ...guide] : [] },
    { id: 'games', tools: [...review, ...boardTools] },
    { id: 'view', tools: [...controlMap, ...viewTools, ...screenTools] },
    { id: 'other', tools: other },
  ]
  return { settings, room, groups }
}
