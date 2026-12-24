import type { TFunction } from 'i18next'
import { getSettings, setSettings } from '@/appearance/settings'
import { runsInstalled } from '@/app/rail/useInstallApp'
import type { SheetEntry } from '@/features/sheets/types'
import { INSTALL_EVENT } from '@/utils/events'
import type { SettingsTab } from './SettingsDialog'
import type { Command } from './commands'

export type ToolActions = {
  settings: (tab?: SettingsTab) => void
  guide: () => void
  control: () => void
  report?: () => void
  trends: () => void
  camera: () => void
  shelf: (tab: 'sheets' | 'notebook') => void
  sheet: (id: string) => void
}

function settingCommands(t: TFunction, open: ToolActions['settings']): Command[] {
  const hint = t('menus.search.setting')
  const { sound } = getSettings()
  return [
    { id: 'settings', label: t('settings.settings'), words: 'せってい 設定 settings options preferences help', run: () => open() },
    {
      id: 'sound',
      label: t(sound ? 'rail.mute' : 'rail.unmute'),
      hint,
      words: '音 おと 効果音 音量 ミュート sound volume mute noise',
      run: () => setSettings({ sound: !sound }),
    },
    { id: 'voice', label: t('settings.voice'), hint, words: '声 音声 読み上げ voice speak', run: () => open('general') },
    { id: 'language', label: t('menus.search.language'), hint, words: 'げんご 英語 english japanese にほんご', run: () => open('general') },
    { id: 'theme', label: t('menus.search.theme'), hint, words: 'テーマ ダーク 外観 theme dark light appearance', run: () => open('general') },
    { id: 'pieces', label: t('menus.search.pieces'), hint, words: 'こま 文字 書体 ガイド pieces letters font guide moves', run: () => open('pieces') },
    { id: 'board', label: t('menus.search.board'), hint, words: 'ばん 背景 座標 平面 立体 board room 2d 3d coordinates wood', run: () => open('board') },
    { id: 'engine', label: t('settings.playAi'), hint, words: 'エンジン 解析 engine ai analysis', run: () => open('play') },
  ]
}

export function toolCommands(t: TFunction, actions: ToolActions): Command[] {
  return [
    { id: 'guide', label: t('welcome.guideTitle'), words: 'はじめて 初めて 初心者 ヘルプ beginner start help tutorial new', run: actions.guide },
    ...settingCommands(t, actions.settings),
    { id: 'sheets', label: t('learn.sheets'), words: 'はやみひょう 一覧 cheat sheet overview', run: () => actions.shelf('sheets') },
    { id: 'notebook', label: t('learn.notebook'), words: 'ノート 手帳 メモ notebook notes', run: () => actions.shelf('notebook') },
    { id: 'control', label: t('shell.control'), words: '利き ききマップ control map attack', run: actions.control },
    ...(actions.report
      ? [{ id: 'report', label: t('report.rail'), hint: t('report.railTitle'), words: '反省 振り返り report review', run: actions.report }]
      : []),
    { id: 'trends', label: t('insights.rail'), hint: t('insights.railTitle'), words: '成績 統計 傾向 stats progress trends', run: actions.trends },
    { id: 'camera', label: t('rail.camera'), hint: t('rail.cameraTitle'), words: '本物の盤 real board camera', run: actions.camera },
    ...(runsInstalled()
      ? []
      : [
          {
            id: 'install',
            label: t('rail.install'),
            words: 'インストール ホーム画面 オフライン install home screen offline app',
            run: () => window.dispatchEvent(new Event(INSTALL_EVENT)),
          },
        ]),
  ]
}

export const sheetCommands = (t: TFunction, sheets: SheetEntry[], ja: boolean, open: ToolActions['sheet']): Command[] =>
  sheets.map(({ id, title, remember }) => ({
    id: `sheet-${id}`,
    label: ja ? title.ja : title.en,
    hint: t('menus.search.sheet'),
    words: `${title.ja} ${title.en} ${remember.ja} ${remember.en}`,
    run: () => open(id),
  }))
