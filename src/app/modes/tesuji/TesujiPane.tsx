import { useTranslation } from 'react-i18next'
import { Box, styled, Wrap } from 'styled-system/jsx'
import { moveText, positionOf } from '@/utils/shogi'
import { sideMark, squareName } from '@/utils/notation'
import { Square } from 'tsshogi'
import type { TFunction } from 'i18next'
import { PIECE_INFO } from '@/app/pieces'
import { ORIGIN_KEY, returnToGame, stored } from '@/app/modes/lesson/reading'
import { useSettings } from '@/appearance/settings'
import { tesujiByName, tesujiLabel, tesujiLook } from '@/app/tesuji'
import { inTesujiFilter, tesujiDrills, tesujiStats } from '@/app/tesujiDrills'
import type { TesujiState, TesujiTrainer } from './useTesuji'
import { Button } from '@/app/ui/Button'
import { Card } from '@/app/ui/Card'
import { BackLink, Muted, NarrowColumn, Note, Result, TaskText } from '@/app/panels/panels.styles'
import { Marks } from '@/app/ui/SideMark'

function pieceHint(sfen: string, usi: string, t: TFunction) {
  const move = positionOf(sfen).createMoveByUSI(usi)
  if (!move) return ''
  const piece = PIECE_INFO[move.pieceType].ja.slice(0, 1)
  return usi[1] === '*' ? t('review.hintDrop', { piece }) : t('review.hintPiece', { piece, square: squareName(Square.newByUSI(usi.slice(0, 2))!) })
}

export function TesujiPane({ trainer, drill, replaying, onBack }: { trainer: TesujiTrainer; drill: TesujiState; replaying: boolean; onBack: () => void }) {
  const { t } = useTranslation()
  const lang = useSettings().lang
  const stats = tesujiStats()
  const solvedIds = new Set(stats.solved)
  const pool = tesujiDrills().filter((d) => inTesujiFilter(d, drill.filter))
  const { sfen, answer, from, note } = drill.item
  const kind = tesujiByName(drill.item.tesuji)
  const look = tesujiLook(kind, sfen, answer)[lang]
  const side = sideMark(positionOf(sfen).color)
  return (
    <NarrowColumn>
      {stored(ORIGIN_KEY) && <BackLink onClick={returnToGame}>‹ {t('review.backToGame')}</BackLink>}
      <TaskText css={{ '* + &': { mt: '3' } }}>
        <Marks>{t('tesuji.toMoveFindThe', { side })}</Marks>
        {drill.filter !== 'all' || drill.hint > 0 || drill.status !== 'asking' ? (
          <strong>{tesujiLabel(drill.filter === 'all' ? drill.item.tesuji : drill.filter, lang)}</strong>
        ) : (
          t('tesuji.tesuji')
        )}
        {t('tesuji.findTheEnd')}
      </TaskText>
      {drill.status === 'asking' && drill.wrong && (
        <Result tone="wrong" mt="3">
          <Marks>
            {drill.hint > 0
              ? t('tesuji.isNotItLookAgain', { move: moveText(sfen, drill.wrong) })
              : t('tesuji.isNotItLookAgain2', { move: moveText(sfen, drill.wrong) })}
          </Marks>
        </Result>
      )}
      {drill.status === 'asking' && drill.hint > 0 && (
        <Note as="div" mt="3">
          <p>
            <Marks>{t('tesuji.hintIdea', { tesuji: tesujiLabel(kind.ja, lang), look })}</Marks>
          </p>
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
          <Muted>{t('tesuji.from', { from: from[lang] })}</Muted>
        </Card>
      )}
      {replaying ? (
        <Wrap gap="2" align="center" mt="3" _narrow={{ order: '-1' }}>
          <Button variant="primary" onClick={onBack}>
            {t('app.goBackAndTryAgain')}
          </Button>
        </Wrap>
      ) : (
        <Wrap gap="2" align="center" mt="3" _narrow={{ order: '-1' }}>
          {drill.status === 'asking' && drill.hint < 2 && <Button onClick={trainer.hint}>{drill.hint === 0 ? t('tesuji.hint') : t('review.moreHint')}</Button>}
          {drill.status === 'asking' && <Button onClick={trainer.reveal}>{t('tesuji.showAnswer')}</Button>}
        </Wrap>
      )}
      <Muted mt="3">{t('tesuji.solvedFirstTryOf', { value: pool.filter((d) => solvedIds.has(d.id)).length, poolCount: pool.length })}</Muted>
    </NarrowColumn>
  )
}
