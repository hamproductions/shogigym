import { useTranslation } from 'react-i18next'
import { Box, styled, Wrap } from 'styled-system/jsx'
import { moveText, positionOf } from '@/utils/shogi'
import { sideMark } from '@/utils/notation'
import { ORIGIN_KEY, returnToGame, stored } from '@/app/modes/lesson/reading'
import { useSettings } from '@/appearance/settings'
import { tesujiByName, tesujiLabel, tesujiLook } from '@/app/tesuji'
import { inTesujiFilter, tesujiDrills, tesujiStats } from '@/app/tesujiDrills'
import { Button } from '@/app/ui/Button'
import { Card } from '@/app/ui/Card'
import { BackLink, Muted, NarrowColumn, Note, Result, TaskText } from '@/app/panels/panels.styles'
import { Marks } from '@/app/ui/SideMark'
import { gainText } from './marks'
import { pieceHint } from './pieceHint'
import type { TesujiState, TesujiTrainer } from './useTesuji'
import { TrickList } from './TrickList'
import { TrickTask } from './TrickTask'

function DrillTask({ drill }: { drill: TesujiState }) {
  const { t } = useTranslation()
  const { lang } = useSettings()
  const { sfen, answer, from, note, tesuji } = drill.item
  const kind = tesujiByName(tesuji!)
  const look = tesujiLook(kind, sfen, answer)[lang]
  const named = drill.guided || drill.filter !== 'all' || drill.hint > 0 || drill.status !== 'asking'
  const gain = gainText(drill.item, lang, t)
  return (
    <>
      <TaskText css={{ '* + &': { mt: '3' } }}>
        <Marks>{t('tesuji.toMoveFindThe', { side: sideMark(positionOf(sfen).color) })}</Marks>
        {named ? <strong>{tesujiLabel(drill.filter === 'all' || drill.filter === 'mine' ? tesuji! : drill.filter, lang)}</strong> : t('tesuji.tesuji')}
        {t('tesuji.findTheEnd')}
      </TaskText>
      {drill.status === 'asking' && drill.guided && (
        <Note mt="3" mb="0">
          {t('tactics.lookFor', { look })}
        </Note>
      )}
      {drill.status === 'asking' && drill.wrong && (
        <Result tone="wrong" mt="3">
          <Marks>{t(drill.hint > 0 ? 'tesuji.isNotItLookAgain' : 'tesuji.isNotItLookAgain2', { move: moveText(sfen, drill.wrong) })}</Marks>
        </Result>
      )}
      {drill.status === 'asking' && drill.hint > 0 && (
        <Note as="div" mt="3">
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
            <Marks>{`${moveText(sfen, answer)}: ${tesujiLabel(kind.ja, lang)}`}</Marks>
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

function Score({ filter }: { filter: string }) {
  const { t } = useTranslation()
  const solved = new Set(tesujiStats().solved)
  const pool = tesujiDrills().filter((drill) => inTesujiFilter(drill, filter))
  if (!pool.length) return null
  return <Muted mt="3">{t('tesuji.solvedFirstTryOf', { value: pool.filter((drill) => solved.has(drill.id)).length, poolCount: pool.length })}</Muted>
}

export function TesujiPane({ trainer, drill, replaying, onBack }: { trainer: TesujiTrainer; drill: TesujiState; replaying: boolean; onBack: () => void }) {
  const { t } = useTranslation()
  const { place, status, hint } = drill
  const onPath = !!place && !!place.total
  return (
    <NarrowColumn>
      {stored(ORIGIN_KEY) && <BackLink onClick={returnToGame}>‹ {t('review.backToGame')}</BackLink>}
      {place ? <TrickTask drill={drill} place={place} /> : <DrillTask drill={drill} />}
      <Wrap gap="2" align="center" mt="3" _narrow={{ order: '-1' }}>
        {replaying ? (
          <Button variant="primary" minH="11" onClick={onBack}>
            {t('app.goBackAndTryAgain')}
          </Button>
        ) : status === 'asking' ? (
          <>
            {hint < 2 && (
              <Button minH="11" onClick={trainer.hint}>
                {t(hint === 0 ? 'tesuji.hint' : 'review.moreHint')}
              </Button>
            )}
            <Button minH="11" onClick={trainer.reveal}>
              {t('tesuji.showAnswer')}
            </Button>
          </>
        ) : (
          onPath && (
            <Button variant="primary" minH="11" onClick={trainer.next}>
              {t(drill.earned ? 'tactics.nextTrick' : place.step === 'picture' ? 'tactics.yourTurn' : 'tesuji.next')}
            </Button>
          )
        )}
        {drill.earned && (
          <Button minH="11" onClick={() => trainer.start('mine')}>
            {t('tactics.mixMine')}
          </Button>
        )}
      </Wrap>
      {!onPath && drill.filter !== 'mine' && <Score filter={drill.filter} />}
      <TrickList key={onPath ? 'path' : 'mix'} current={place?.trick} open={onPath && place.step === 'picture'} onOpen={trainer.start} />
    </NarrowColumn>
  )
}
