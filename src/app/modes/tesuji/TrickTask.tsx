import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { useSettings } from '@/appearance/settings'
import { Card } from '@/app/ui/Card'
import { Marks } from '@/app/ui/SideMark'
import { Muted, Note, Result, TaskText } from '@/app/panels/panels.styles'
import { moveText } from '@/utils/shogi'
import { FoldLine } from './fold.styles'
import type { Place } from './pick'
import { isDone, type TesujiState } from './state'
import { TaskHead } from './TaskHead'
import { TrickPicture } from './TrickPicture'
import { earnedText, hintText, missText, questionText } from './words'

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
        <Marks>{`${moveText(item.sfen, item.answer)}${again ? `: ${trick.name[lang]}` : ''}`}</Marks>
      </strong>
      <p>
        <Marks>{item.gain?.[lang] ?? ''}</Marks>
      </p>
      {!right && step === 'tiny' && <p>{trick.idea[lang]}</p>}
      {earned && <strong>{earnedText(drill, { t, lang })}</strong>}
      {missed && !again && step !== 'picture' && <Muted mb="0">{t('tactics.comesAgain')}</Muted>}
    </Card>
  )
}

export function TrickTask({ drill, place }: { drill: TesujiState; place: Place }) {
  const { t } = useTranslation()
  const { lang } = useSettings()
  const { status, wrong, hint, guided, targets, found } = drill
  const { trick } = place
  const say = { t, lang }
  const picture = place.step === 'picture'
  const miss = picture ? status === 'picture' && wrong && t('tactics.followArrow') : missText(drill, say)
  const left = status === 'aiming' && found.length > 0 ? targets.length - found.length : 0
  return (
    <>
      <TaskHead drill={drill} />
      <TaskText css={{ '* + &': { mt: '2' } }}>{questionText(drill, say)}</TaskText>
      {picture && (
        <Card mt="3">
          <TrickPicture trick={trick} />
          <styled.p mb="0">{trick.idea[lang]}</styled.p>
        </Card>
      )}
      <div aria-live="polite">
        {left > 0 && !miss && (
          <Note mt="3" mb="0">
            {t('tactics.aim.left', { count: left })}
          </Note>
        )}
        {status === 'asking' && targets.length > 0 && !miss && !hint && (
          <Note mt="3" mb="0">
            {t('tactics.aim.now')}
          </Note>
        )}
        {miss && (
          <Result tone="wrong" mt="3">
            <Marks>{miss}</Marks>
          </Result>
        )}
        {status === 'asking' && hint > 0 && (
          <Note mt="3" mb="0">
            <Marks>{hintText(drill, say)}</Marks>
          </Note>
        )}
        {isDone(drill) && <Outcome drill={drill} place={place} />}
      </div>
      {!picture && guided && (
        <styled.details mt="3">
          <FoldLine color="fg.muted">{t('tactics.seePicture')}</FoldLine>
          <TrickPicture trick={trick} />
          <Muted>{trick.idea[lang]}</Muted>
        </styled.details>
      )}
    </>
  )
}
