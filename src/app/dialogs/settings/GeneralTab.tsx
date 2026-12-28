import { lazy, Suspense } from 'react'
import { useTranslation } from 'react-i18next'
import { setSettings, playSound, useSettings, type Lang } from '@/appearance/settings'
import { isRoom } from '@/appearance/rooms'
import type { Level } from '@/app/types'
import { Disclosure } from '@/app/ui/Disclosure'
import { SegmentedField, SettingRow } from '@/app/ui/Segmented'
import { Text } from '@/components/ui'
import * as Slider from '@/components/ui/slider'
import type { Theme } from '@/utils/theme'
import { canSpeak, readMove } from '@/features/board-keys/readAloud'
import { say } from '@/utils/voice'
import { OpeningRow } from './OpeningRow'

type GeneralTabProps = { level?: Level; onLevel?: (level: Level) => void; voice: boolean }

const AccountStatus = lazy(() =>
  import('@/personal/AccountStatus').catch(() => ({
    default: ({ lang }: { lang: Lang }) => <Text role="status">{lang === 'ja' ? '同期を利用できません。' : 'Sync is unavailable.'}</Text>,
  })),
)
const SAMPLE_MOVE = { written: '☖３四歩', spoken: 'pawn to 3 4', check: '' }

export function GeneralTab({ level, onLevel, voice }: GeneralTabProps) {
  const { t } = useTranslation()
  const st = useSettings()
  return (
    <>
      <SegmentedField<Lang>
        label={t('settings.language')}
        value={st.lang}
        options={[
          { v: 'en', t: 'English' },
          { v: 'ja', t: '日本語' },
        ]}
        onChange={(v) => setSettings({ lang: v })}
      />
      <SegmentedField<Theme>
        label={t('settings.appearance')}
        value={st.theme}
        options={[
          { v: 'system', t: t('settings.themeSystem') },
          { v: 'light', t: t('settings.themeLight') },
          { v: 'dark', t: t('settings.themeDark') },
        ]}
        onChange={(v) => setSettings({ theme: v })}
      />
      {level && onLevel && (
        <SegmentedField<Level>
          label={t('settings.shogiKnowledge')}
          value={level}
          options={[
            { v: 'rules', t: t('settings.iKnowTheRules') },
            { v: 'new', t: t('settings.newToShogi') },
          ]}
          onChange={onLevel}
        />
      )}
      {level && <OpeningRow level={level} />}
      <SegmentedField
        label={t('settings.soundEffects')}
        value={st.sound}
        options={[
          { v: true, t: t('settings.on') },
          { v: false, t: t('settings.off') },
        ]}
        onChange={(v) => setSettings({ sound: v })}
      />
      <SoundSettings voice={voice} />
      <Suspense fallback={null}>
        <AccountStatus lang={st.lang} />
      </Suspense>
    </>
  )
}

function SoundSettings({ voice }: { voice: boolean }) {
  const { t } = useTranslation()
  const st = useSettings()
  const moves = st.lang === 'ja' || canSpeak()
  const room = isRoom(st.environment)
  const title = voice || moves ? t(room ? 'settings.roomAndVoice' : 'settings.volumeAndVoice') : t(room ? 'settings.volumeAndRoom' : 'settings.volume')
  const value = st.sound && st.volume > 0 ? `${Math.round(st.volume * 100)}%` : t('rail.muted')
  return (
    <Disclosure title={title} value={value}>
      <SettingRow label={t('settings.volume')}>
        <Slider.Root
          w="min(220px, 100%)"
          justifySelf="end"
          _phone={{ w: '100%', justifySelf: 'stretch' }}
          min={0}
          max={1}
          step={0.05}
          disabled={!st.sound}
          value={[st.volume]}
          getAriaValueText={({ value }) => `${Math.round(value * 100)}%`}
          onValueChange={({ value }) => setSettings({ volume: value[0] })}
          onValueChangeEnd={() => playSound('move')}
        >
          <Slider.Label srOnly>{t('settings.volume')}</Slider.Label>
          <Slider.Control>
            <Slider.Track>
              <Slider.Range />
            </Slider.Track>
            <Slider.Thumbs />
          </Slider.Control>
        </Slider.Root>
      </SettingRow>
      {room && (
        <SegmentedField
          label={t('settings.roomSound')}
          disabled={!st.sound}
          value={st.roomSound}
          options={[
            { v: true, t: t('settings.on') },
            { v: false, t: t('settings.off') },
          ]}
          onChange={(v) => setSettings({ roomSound: v })}
        />
      )}
      {voice && (
        <>
          <SegmentedField
            label={t('settings.voice')}
            disabled={!st.sound}
            value={st.voice}
            options={[
              { v: true, t: t('settings.on') },
              { v: false, t: t('settings.off') },
            ]}
            onChange={(v) => {
              setSettings({ voice: v })
              if (v) say('四間飛車', true)
            }}
          />
          {st.voice && (
            <Text tone="muted" size="2xs" mt="0" mb="2">
              {t('settings.voiceCredit')}
            </Text>
          )}
        </>
      )}
      {moves && (
        <>
          <SegmentedField
            label={t('access.readMoves')}
            disabled={!st.sound}
            value={st.readMoves}
            options={[
              { v: true, t: t('settings.on') },
              { v: false, t: t('settings.off') },
            ]}
            onChange={(v) => {
              setSettings({ readMoves: v })
              if (v) readMove(SAMPLE_MOVE)
            }}
          />
          <Text tone="muted" size="2xs" mt="0" mb="2">
            {t(st.sound ? 'access.readMovesHint' : 'access.readMovesMuted')}
          </Text>
        </>
      )}
    </Disclosure>
  )
}
