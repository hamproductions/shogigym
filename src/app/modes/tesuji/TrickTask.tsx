import { useTranslation } from 'react-i18next'
import { Flex, styled } from 'styled-system/jsx'
import { useSettings } from '@/appearance/settings'
import { Card } from '@/app/ui/Card'
import { Marks } from '@/app/ui/SideMark'
import { Muted, Note, Result, TaskText } from '@/app/panels/panels.styles'
import { moveText } from '@/utils/shogi'
import type { Place } from './pick'
import { pieceHint } from './pieceHint'
import { TrickPicture } from './TrickPicture'
import type { TesujiState } from './useTesuji'

const Dot = styled('span', {
  base: {
    w: '2',
    h: '2',
    borderRadius: '50%',
    bg: 'border.strong',
    '&[data-done]': { bg: 'success' },
    '&[data-here]': { outline: '2px solid {colors.accent}', outlineOffset: '2px' },
  },
})

function Where({ drill, place }: { drill: TesujiState; place: Place }) {
  const { t } = useTranslation()
  const { lang } = useSettings()
  const { trick, step, at, total, again } = place
  const name = trick.name[lang]
  const text = again
    ? t('tactics.again', { name })
    : step === 'picture'
      ? t('tactics.newTrick', { name })
      : t(step === 'tiny' ? 'tactics.place' : 'tactics.placeFull', { name, at, total })
  return (
    <Flex align="center" justify="space-between" gap="3" wrap="wrap" _narrow={{ order: '-3' }}>
      <styled.span fontSize="sm" fontWeight="bold" color="fg.muted">
        {text}
      </styled.span>
      {step !== 'picture' && !again && (
        <Flex gap="2" pr="1" aria-hidden="true">
          {Array.from({ length: total }, (_, i) => (
            <Dot key={i} data-here={i + 1 === at || undefined} data-done={i + 1 < at || (i + 1 === at && drill.status === 'right') || undefined} />
          ))}
        </Flex>
      )}
    </Flex>
  )
}

function Outcome({ drill, place }: { drill: TesujiState; place: Place }) {
  const { t } = useTranslation()
  const { lang } = useSettings()
  const { item, status, earned, missed } = drill
  const { trick, step, again } = place
  const right = status === 'right'
  return (
    <Card tone={right ? 'good' : null} mt="3">
      <strong>
        {right ? '✓ ' : ''}
        <Marks>{moveText(item.sfen, item.answer)}</Marks>
      </strong>
      <p>{item.gain?.[lang]}</p>
      {!right && <p>{trick.idea[lang]}</p>}
      {earned && <strong>{t('tactics.earned', { name: trick.name[lang] })}</strong>}
      {missed && !again && step !== 'picture' && <Muted mb="0">{t('tactics.comesAgain')}</Muted>}
    </Card>
  )
}

export function TrickTask({ drill, place }: { drill: TesujiState; place: Place }) {
  const { t } = useTranslation()
  const { lang } = useSettings()
  const { status, wrong, spoiler, hint, guided, item } = drill
  const { trick } = place
  const picture = place.step === 'picture'
  const task = !picture ? trick[guided ? 'ask' : 'short'][lang] : status === 'picture' ? t('tactics.copy', { name: trick.name[lang] }) : trick.name[lang]
  return (
    <>
      <Where drill={drill} place={place} />
      <TaskText css={{ '* + &': { mt: '2' } }}>{task}</TaskText>
      {picture && (
        <Card mt="3">
          <TrickPicture trick={trick} />
          <styled.p mb="0">{trick.idea[lang]}</styled.p>
        </Card>
      )}
      <div aria-live="polite">
        {wrong && (status === 'asking' || status === 'picture') && (
          <Result tone="wrong" mt="3">
            <Marks>
              {picture
                ? t('tactics.followArrow')
                : [t('tesuji.isNotItLookAgain', { move: moveText(item.sfen, wrong) }), spoiler].filter(Boolean).join(lang === 'ja' ? '' : ' ')}
            </Marks>
          </Result>
        )}
        {status === 'asking' && hint > 0 && (
          <Note mt="3" mb="0">
            <Marks>{hint > 1 ? pieceHint(item.sfen, item.answer, t) : trick.idea[lang]}</Marks>
          </Note>
        )}
        {(status === 'right' || status === 'shown') && <Outcome drill={drill} place={place} />}
      </div>
      {!picture && guided && (
        <styled.details mt="3">
          <styled.summary display="flex" alignItems="center" minH="11" cursor="pointer" color="fg.muted" fontSize="sm">
            {t('tactics.seePicture')}
          </styled.summary>
          <TrickPicture trick={trick} />
          <Muted>{trick.idea[lang]}</Muted>
        </styled.details>
      )}
    </>
  )
}
