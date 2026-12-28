import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { css } from 'styled-system/css'
import { Box } from 'styled-system/jsx'
import { EngineSettings } from '@/app/EngineSettings'
import type { Level } from '@/app/types'
import { Dialog, DialogHeader } from '@/app/ui/Dialog'
import { Tabs } from '@/app/ui/Tabs'
import { useTabPanel } from '@/app/ui/useTabPanel'
import { AboutTab } from './settings/AboutTab'
import { BoardTab } from './settings/BoardTab'
import { GeneralTab } from './settings/GeneralTab'
import { PieceTab } from './settings/PieceTab'

export type SettingsTab = 'general' | 'board' | 'pieces' | 'play' | 'about'

export function SettingsDialog({
  onClose,
  level,
  onLevel,
  availableTabs,
  start = 'general',
  customFace = false,
}: {
  onClose: () => void
  level?: Level
  onLevel?: (l: Level) => void
  availableTabs?: SettingsTab[]
  start?: SettingsTab
  customFace?: boolean
}) {
  const { t } = useTranslation()
  const [tab, setTab] = useState(start)
  const panel = useTabPanel(tab)
  const tabs: { id: SettingsTab; label: string }[] = [
    { id: 'general', label: t('settings.general') },
    { id: 'board', label: t('settings.board') },
    { id: 'pieces', label: t('settings.pieces') },
    { id: 'play', label: t('settings.playAi') },
    { id: 'about', label: t('settings.about') },
  ]
  return (
    <Dialog
      label={t('settings.settings')}
      className="app-settings"
      display="flex"
      flexDirection="column"
      w="min(720px, 100%)"
      maxH="min(620px, 100%)"
      p="0"
      overflow="hidden"
      _tight={{ maxH: '100%' }}
      css={{
        '&:has([data-finish-options])': { w: 'min(1080px, 100%)' },
        '& .app-tabs [role=tablist]': { flex: '1 1 auto', flexWrap: 'wrap', minW: '0' },
        '@media (max-width: 369px)': {
          '& .app-tabs': { px: '1' },
          '& .app-tabs [role=tablist]': { gap: '0.5' },
          '& .app-tabs [role=tab]': { px: '1.5' },
        },
      }}
      positionerClassName={css({ alignItems: 'flex-start', pt: 'max({spacing.4}, 8vh)', _tight: { pt: 'max({spacing.3}, env(safe-area-inset-top))' } })}
      onBackdrop={onClose}
    >
      <DialogHeader
        title={t('settings.settings')}
        closeLabel={t('settings.closeSettings')}
        closeTitle={t('settings.closeEsc')}
        pt="3"
        pr="3"
        pb="1"
        pl="5"
        onClose={onClose}
      />
      <Tabs
        label={t('settings.settings')}
        panelId={panel.id}
        items={availableTabs ? tabs.filter(({ id }) => availableTabs.includes(id)) : tabs}
        value={tab}
        onChange={setTab}
        flex="none"
        px="4"
      />
      <Box key={tab} {...panel} flex="1" minH="0" overflowY="auto" pt="2" px="5" pb="5">
        {tab === 'general' && <GeneralTab level={level} onLevel={onLevel} voice={!customFace} />}
        {tab === 'board' && <BoardTab />}
        {tab === 'pieces' && <PieceTab customFace={customFace} />}
        {tab === 'play' && <EngineSettings />}
        {tab === 'about' && <AboutTab />}
      </Box>
    </Dialog>
  )
}
