import { useTranslation } from 'react-i18next'
import { Box, styled } from 'styled-system/jsx'
import { moveText, positionOf } from '@/utils/shogi'
import { sideMark } from '@/utils/notation'
import { useSettings } from '@/appearance/settings'
import { tesujiByName, tesujiLabel, tesujiLook } from '@/app/tesuji'
import { Card } from '@/app/ui/Card'
import { Muted, Note, Result, TaskText } from '@/app/panels/panels.styles'
import { Marks } from '@/app/ui/SideMark'
import { gainText } from './marks'
import { pieceHint } from './pieceHint'
import { isDone, type TesujiState } from './state'
import { colouredText, missText, otherText } from './words'

export function DrillTask({ drill }: { drill: TesujiState }) {
  const { t } = useTranslation()
  const { lang } = useSettings()
  const { sfen, answer, from, note, tesuji } = drill.item
  const kind = tesujiByName(tesuji!)
  const look = tesujiLook(kind, sfen, answer)[lang]
  const mixed = drill.filter === 'all' || drill.filter === 'mine'
  const named = drill.guided || !mixed || drill.hint > 0 || drill.status !== 'asking'
  const miss = missText(drill, { t, lang })
  const gain = isDone(drill) && !drill.played ? gainText(drill.item, lang, t) : ''
  return (
    <>
      <TaskText css={{ '* + &': { mt: '3' } }}>
        <Marks>{t('tesuji.toMoveFindThe', { side: sideMark(positionOf(sfen).color) })}</Marks>
        {named ? <strong>{tesujiLabel(mixed ? tesuji! : drill.filter, lang)}</strong> : t('tesuji.tesuji')}
        {t('tesuji.findTheEnd')}
      </TaskText>
      {drill.status === 'asking' && drill.guided && (
        <Note mt="3" mb="0">
          {t('tactics.lookFor', { look })}
        </Note>
      )}
      {miss && (
        <Result tone={drill.fine ? 'right' : 'wrong'} mt="3">
          <Marks>{miss}</Marks>
        </Result>
      )}
      {drill.status === 'asking' && drill.hint > 0 && (
        <Note as="div" mt="3">
          {drill.guided && drill.hint === 1 && <p>{colouredText(drill.item, t)}</p>}
          {!drill.guided && (
            <p>
              <Marks>{t('tesuji.hintIdea', { tesuji: tesujiLabel(kind.ja, lang), look })}</Marks>
            </p>
          )}
          {drill.hint > 1 && (
            <p>
              <Marks>{pieceHint(sfen, answer, t)}</Marks>
            </p>
          )}
        </Note>
      )}
      {drill.status !== 'asking' && (
        <Card tone={drill.status === 'right' ? 'good' : null} mt="3">
          <strong>
            {drill.status === 'right' ? '✓ ' : ''}
            <Marks>{drill.played ? otherText(drill, { t, lang }) : `${moveText(sfen, answer)}: ${tesujiLabel(kind.ja, lang)}`}</Marks>
          </strong>
          {gain && <p>{gain}</p>}
          <p>
            <Marks>{kind.explain[lang]}</Marks>
          </p>
          <Box my="3" p="3" borderRadius="lg" bg="warning.soft">
            <styled.span display="block" color="highlight" fontSize="xs" fontWeight="bold">
              {t('tesuji.look')}
            </styled.span>
            {look}
          </Box>
          {note && (
            <Note>
              <Marks>{note[lang]}</Marks>
            </Note>
          )}
          {from && <Muted>{t('tesuji.from', { from: from[lang] })}</Muted>}
        </Card>
      )}
    </>
  )
}
