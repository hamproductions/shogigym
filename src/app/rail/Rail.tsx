import { useCallback, useState } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'
import type { View } from '@/app/hooks/useView'
import { Icon } from '@/app/icons'
import { SECTIONS, modeFor, rememberSection, sectionOf, type Section } from '@/app/nav'
import { loadProblems } from '@/app/practice'
import { loadTesujiDrills } from '@/app/tesujiDrills'
import type { Mode } from '@/app/types'
import { Dialog, DialogHeader } from '@/app/ui/Dialog'
import { useSettings } from '@/appearance/settings'
import { flipTable, saveBoardImage } from '@/utils/events'
import { styled } from 'styled-system/jsx'
import { RailMenu } from './RailMenu'
import { RailSeal, type RailTraining } from './RailSeal'
import { SoundButton } from './SoundButton'
import { RailButton, RailLabel, RailNav, RailSlot } from './rail.styles'
import { InstallHelp } from './InstallHelp'
import { useInstallApp } from './useInstallApp'
import { ToolButton } from './ToolButton'
import { ToolGroups } from './ToolGroups'
import { useRailTools, type RailTool, type ToolGroup } from './useRailTools'

const PHONE_TOOLS = 2

const prefetchSection = ({ id }: Section) =>
  id === 'practice' && void Promise.all([loadProblems(), loadTesujiDrills()]).catch((error) => console.warn('practice not loaded', error))

type RailProps = {
  mode: Mode
  training?: RailTraining
  onMode: (mode: Mode) => void
  compact: boolean
  view: View
  settingsOpen: boolean
  onSettings: () => void
  onRoom?: () => void
  onPalette: () => void
  onReport?: () => void
  onTrends?: () => void
  camera?: { on: boolean; toggle: () => void }
  onGuide?: () => void
  snapshotName: string
  tools?: RailTool[]
  navigation?: boolean
  onBack?: () => void
  backLabel?: string
}

export function Rail({
  mode,
  training,
  onMode,
  compact,
  view,
  settingsOpen,
  onSettings,
  onRoom,
  onPalette,
  onReport,
  onTrends,
  camera,
  onGuide,
  snapshotName,
  tools,
  navigation = true,
  onBack,
  backLabel,
}: RailProps) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const ja = useSettings().lang === 'ja'
  const installation = useInstallApp()
  const [menuAt, setMenuAt] = useState<HTMLElement | null>(null)
  const closeMenu = useCallback(() => setMenuAt(null), [])
  const defaults = useRailTools({
    compact,
    view,
    settingsOpen,
    onSettings,
    onRoom,
    onPalette,
    snapshotName,
    onFlipTable: flipTable,
    onSaveImage: saveBoardImage,
    onInstall: installation.installed ? undefined : installation.install,
    onReport,
    onTrends,
    camera,
    onGuide,
  })
  const own = tools ?? []
  const inline = compact ? own.slice(0, PHONE_TOOLS) : own
  const { settings, room, groups } = defaults
  const extras: RailTool[] = navigation
    ? [
        { id: 'watch', icon: 'orbit', label: t('nav.watch'), title: t('modes.view.hint'), on: mode === 'view', run: () => onMode('view') },
        { id: 'taikyoku', icon: 'spar', label: t('palette.taikyoku'), run: () => void navigate('/taikyoku') },
      ]
    : []
  const added: Partial<Record<ToolGroup['id'], RailTool[]>> = { first: own.slice(inline.length), other: extras }
  const menu = groups.map((group) => ({ ...group, tools: [...group.tools, ...(added[group.id] ?? [])] })).filter((group) => group.tools.length > 0)
  const current = sectionOf(mode)
  const open = (section: Section) => {
    const next = section.id === current.id ? mode : modeFor(section)
    rememberSection(next)
    onMode(next)
  }
  return (
    <RailNav className="app-rail" aria-label={t('access.menu')}>
      <RailSeal training={training} />
      {onBack && (
        <RailButton className="app-rail-btn" onClick={onBack} title={backLabel} aria-label={backLabel}>
          <Icon name="back" size={22} />
          <RailLabel>{backLabel}</RailLabel>
        </RailButton>
      )}
      {navigation &&
        SECTIONS.map((section) => (
          <RailButton
            key={section.id}
            className="app-rail-btn"
            data-on={(!training?.on && current.id === section.id) || undefined}
            onPointerEnter={() => prefetchSection(section)}
            onFocus={() => prefetchSection(section)}
            onClick={() => open(section)}
            aria-current={current.id === section.id ? 'page' : undefined}
            aria-label={t(`nav.${section.id}`)}
            title={t(`nav.hint.${section.id}`)}
          >
            <Icon name={section.icon} size={22} />
            <RailLabel className={ja ? 'app-ja' : 'app-en'}>{t(`nav.${section.id}`)}</RailLabel>
          </RailButton>
        ))}
      {inline.map((tool) => (
        <ToolButton key={tool.id} tool={tool} />
      ))}
      <styled.div flex="1" _compact={{ display: 'none' }} />
      <RailSlot data-rail-slot="more">
        <RailButton
          className="app-rail-btn"
          data-on={!!menuAt || undefined}
          onPointerDown={(event) => event.stopPropagation()}
          onClick={(event) => {
            event.stopPropagation()
            const anchor = event.currentTarget
            setMenuAt((at) => (at ? null : anchor))
          }}
          aria-expanded={!!menuAt}
          aria-haspopup="true"
          aria-label={t('rail.more')}
          title={t('rail.more')}
        >
          <Icon name="more" size={22} />
          <RailLabel>{t('rail.more')}</RailLabel>
        </RailButton>
      </RailSlot>
      {!compact && room && <ToolButton tool={room} />}
      {!compact && <SoundButton compact={false} />}
      {!compact && <ToolButton tool={settings} />}
      {menuAt && (
        <RailMenu anchor={menuAt} above={compact} close={closeMenu}>
          <ToolGroups groups={menu} />
        </RailMenu>
      )}
      {installation.help &&
        createPortal(
          <Dialog label={t('rail.install')} onBackdrop={installation.closeHelp}>
            <DialogHeader title={t('rail.install')} closeLabel={t('robust.close')} onClose={installation.closeHelp} />
            <InstallHelp compact={compact} />
          </Dialog>,
          document.querySelector('.app-shell') ?? document.body,
        )}
    </RailNav>
  )
}
