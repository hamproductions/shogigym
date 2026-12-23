import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Side } from '@/utils/shogi'
import { TIME_CONTROLS, defaultSparCoach, setSettings, useSettings, type SparCoach, type SparGame, type TimeControl } from '@/appearance/settings'
import { styled, Wrap } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { Dialog } from '@/app/ui/Dialog'
import { SegmentedField } from '@/app/ui/Segmented'
import { EngineModels } from '@/app/EngineModels'
import { OPPONENTS, beatenOpponents, currentOpponent, opponentAt, rememberOpponent } from '@/data/opponents'
import { OpponentDetail } from './newGame/OpponentDetail'
import { OpponentGrid } from './newGame/OpponentGrid'
import { StrategySelect } from './newGame/StrategySelect'

const CLOCK_ORDER: TimeControl[] = ['none', '10s', '3m', '5m5s', '10m', '10m30s', '30m60s']

export type PickSide = Side | 'random'

export function NewGameDialog({
  side,
  preset,
  onClose,
  onStart,
  onHelp,
}: {
  side: Side
  preset?: Partial<SparGame>
  onClose: () => void
  onStart: (side: Side, isRandom?: boolean) => void
  onHelp?: (unit: string) => void
}) {
  const { t, i18n } = useTranslation()
  const st = useSettings()
  const [pick, setPick] = useState<PickSide>(side)
  const [beaten] = useState(beatenOpponents)
  const [draft, setDraft] = useState(() => {
    const strength = preset?.opponent ?? st.opponent
    const rival = opponentAt(strength)
    const chosenBefore = !!currentOpponent(strength) || st.aiStrategy !== 'random'
    return {
      rival: rival.id,
      enginePlaying: st.enginePlaying ?? st.engine,
      timeControl: preset?.timeControl ?? st.timeControl,
      aiStrategy: preset?.aiStrategy ?? (chosenBefore ? st.aiStrategy : rival.aiStrategy),
      sparCoach: preset?.coach ?? st.sparCoach,
    }
  })
  const rival = OPPONENTS.find((opponent) => opponent.id === draft.rival)!
  const start = () => {
    const { enginePlaying, timeControl, aiStrategy, sparCoach } = draft
    rememberOpponent(rival.id)
    setSettings({ opponent: rival.strength, timeControl, aiStrategy, sparCoach, enginePlaying: enginePlaying === st.engine ? null : enginePlaying })
    onStart(pick === 'random' ? side : pick, pick === 'random')
  }
  return (
    <Dialog label={t('newGame.title')} w="min(560px, 100%)" p={{ base: '4', md: '5' }} onBackdrop={onClose}>
      <styled.h2 m="{spacing.0} {spacing.0} {spacing.2}">{t('opponents.choose')}</styled.h2>
      <OpponentGrid
        value={rival.id}
        beaten={beaten}
        onChange={({ id, aiStrategy }) => setDraft((d) => ({ ...d, rival: id, aiStrategy: preset?.aiStrategy ?? aiStrategy }))}
      />
      <OpponentDetail opponent={rival} aiStrategy={draft.aiStrategy} win={beaten[rival.id]} onHelp={onHelp} />
      <Wrap gap="2" align="center" justify="flex-end" mt="3">
        <Button minH="11" onClick={onClose}>
          {t('app.cancel')}
        </Button>
        <Button minH="11" variant="primary" onClick={start}>
          {t('opponents.play', { name: i18n.language === 'ja' ? rival.name.ja : rival.name.en })}
        </Button>
      </Wrap>
      <styled.details mt="2">
        <styled.summary py="3" cursor="pointer" fontSize="sm" fontWeight="bold">
          {t('opponents.more')}
        </styled.summary>
        <SegmentedField
          alignTop
          label={t('newGame.side')}
          value={pick}
          options={[
            { v: 'sente', t: t('app.playSente') },
            { v: 'gote', t: t('app.playGote') },
            { v: 'random', t: t('opponents.random') },
          ]}
          onChange={(v) => setPick(v as PickSide)}
        />
        <SegmentedField<TimeControl>
          alignTop
          label={t('newGame.clock')}
          value={draft.timeControl}
          options={CLOCK_ORDER.map((k) => ({ v: k, t: TIME_CONTROLS[k].label, title: TIME_CONTROLS[k].hint }))}
          onChange={(k) => setDraft((d) => ({ ...d, timeControl: k }))}
        />
        <SegmentedField<SparCoach>
          alignTop
          label={t('newGame.coach')}
          value={draft.sparCoach ?? defaultSparCoach(draft.timeControl)}
          options={[
            { v: 'live', t: t('newGame.coachLive') },
            { v: 'after', t: t('newGame.coachAfter') },
          ]}
          onChange={(k) => setDraft((d) => ({ ...d, sparCoach: k }))}
        />
        <StrategySelect side={pick} value={draft.aiStrategy} onChange={(aiStrategy) => setDraft((d) => ({ ...d, aiStrategy }))} />
        <EngineModels purpose="playing" value={draft.enginePlaying} onChange={(enginePlaying) => setDraft((d) => ({ ...d, enginePlaying }))} />
      </styled.details>
    </Dialog>
  )
}
