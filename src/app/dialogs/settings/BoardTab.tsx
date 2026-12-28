import { useTranslation } from 'react-i18next'
import { solidBoardFailed } from '@/appearance/boardFallback'
import { BOARD_STYLES } from '@/appearance/boardStyles'
import { isRoom, ROOMS, type Room } from '@/appearance/rooms'
import { setSettings, useSettings, type BoardStyle, type Environment } from '@/appearance/settings'
import { Disclosure } from '@/app/ui/Disclosure'
import { SegmentedField } from '@/app/ui/Segmented'
import { Text } from '@/components/ui'
import { PreviewImage } from '../previews.styles'
import { OptionGroup } from './OptionGroup'

const BOARD_STYLE_KEYS = Object.keys(BOARD_STYLES) as BoardStyle[]
const PLAIN_BOARDS = BOARD_STYLE_KEYS.filter((key) => key.startsWith('sunfish-'))

const asset = (group: string, key: string) => `${import.meta.env.BASE_URL}previews/${group}/${key}.webp`

function BoardOptions() {
  const { t } = useTranslation()
  const st = useSettings()
  if (st.environment === 'diagram')
    return (
      <Text tone="muted" size="sm" my="3">
        {t('menus.fixedBoard')}
      </Text>
    )
  return (
    <OptionGroup
      compact
      fallback={st.environment === 'broadcast' ? t('settings.broadcastDefault') : undefined}
      label={t('settings.boardWood')}
      options={(st.environment === 'broadcast' ? PLAIN_BOARDS : BOARD_STYLE_KEYS).map((key) => ({
        key,
        label: BOARD_STYLES[key].label,
        preview: <PreviewImage src={asset('boards', key)} alt="" />,
      }))}
      value={st.boardStyle}
      onChange={(key) => setSettings({ boardStyle: key as BoardStyle })}
    />
  )
}

export function BoardTab() {
  const { t } = useTranslation()
  const st = useSettings()
  return (
    <>
      <OptionGroup
        kind="room"
        label={t('settings.room')}
        options={ROOMS.map((room) => ({
          key: room,
          label: t(`settings.${room}`),
          preview: <PreviewImage cover src={asset('rooms', room)} alt="" loading="lazy" />,
        }))}
        value={st.environment}
        onChange={(room) => setSettings({ environment: room as Room })}
      />
      <SegmentedField<Environment>
        label={t('settings.noRoom')}
        value={st.environment}
        options={[
          { v: 'battlefield', t: st.lang === 'ja' ? '合戦場' : 'Battlefield' },
          { v: 'flat', t: t('settings.2d') },
          { v: 'diagram', t: t('settings.diagram') },
          { v: 'broadcast', t: t('settings.broadcast') },
        ]}
        onChange={(v) => setSettings({ environment: v })}
      />
      {solidBoardFailed() && (
        <Text tone="muted" size="2xs" mt="0" mb="2" role="status">
          {t('robust.flatInstead')}
        </Text>
      )}
      <Disclosure title={t('settings.boardDetails')}>
        <SegmentedField
          label={t('settings.boardCoordinates')}
          value={st.coordinateMode}
          options={[
            { v: 'auto', t: t('settings.coordinatesAuto') },
            { v: 'show', t: t('settings.showWiderMargin') },
            { v: 'hide', t: t('settings.hide') },
          ]}
          onChange={(v) => setSettings({ coordinateMode: v })}
        />
        <SegmentedField
          label={t('settings.showTesuji')}
          value={st.showTesuji}
          options={[
            { v: true, t: t('settings.on') },
            { v: false, t: t('settings.off') },
          ]}
          onChange={(v) => setSettings({ showTesuji: v })}
        />
        <Text tone="muted" size="2xs" mt="0" mb="2">
          {t('settings.showTesujiHint')}
        </Text>
      </Disclosure>
      <BoardOptions />
      {isRoom(st.environment) && (
        <SegmentedField
          label={t('settings.characters')}
          value={st.characters}
          options={[
            { v: true, t: t('settings.on') },
            { v: false, t: t('settings.off') },
          ]}
          onChange={(v) => setSettings({ characters: v })}
        />
      )}
      {isRoom(st.environment) && st.characters && (
        <Text tone="muted" size="2xs" mt="0" mb="2">
          {t('settings.charactersCredit')}
        </Text>
      )}
      {st.environment !== 'flat' && st.environment !== 'diagram' && st.environment !== 'broadcast' && (
        <SegmentedField
          label={t('settings.powerMode')}
          value={st.power}
          options={[
            { v: true, t: t('settings.on') },
            { v: false, t: t('settings.off') },
          ]}
          onChange={(v) => setSettings({ power: v })}
        />
      )}
      {st.environment !== 'flat' && st.environment !== 'diagram' && st.environment !== 'broadcast' && st.power && (
        <Text tone="muted" size="2xs" mt="0" mb="2">
          {t('settings.powerModeHint')}
        </Text>
      )}
    </>
  )
}
