import { useTranslation } from 'react-i18next'
import { Flex, styled, Wrap } from 'styled-system/jsx'
import { BackLink, Muted, NarrowColumn, Note, Result, TaskText } from '@/app/panels/panels.styles'
import { Button } from '@/app/ui/Button'
import { Card } from '@/app/ui/Card'
import { Marks } from '@/app/ui/SideMark'
import { moveText } from '@/utils/shogi'
import { RecallResult } from './RecallResult'
import { CardWords } from './SheetBlocks'
import { useText } from './useSheets'
import type { RecallState, SheetRecaller } from './useSheetRecall'

function Verdict({ state }: { state: RecallState }) {
  const { t } = useTranslation()
  const { card } = state.queue[state.at]
  const { sfen, answer } = card.board
  const wrong = state.status === 'wrong'
  return (
    <>
      <Result tone={wrong ? 'wrong' : 'right'} mt="3">
        <Marks>
          {wrong
            ? [state.wrong && t('sheets.wrong', { move: moveText(sfen, state.wrong) }), t('sheets.answerIs', { move: moveText(sfen, answer) })]
                .filter(Boolean)
                .join(' ')
            : `✓ ${t(state.status === 'fixed' ? 'sheets.fixed' : 'sheets.right')}: ${moveText(sfen, state.played ?? answer)}`}
        </Marks>
      </Result>
      <Card tone={wrong ? null : 'good'} mt="3">
        <CardWords title={card.title} text={card.text} />
        {(wrong || state.status === 'fixed') && (
          <Muted mt="2" mb="0">
            {t('sheets.comesAgain')}
          </Muted>
        )}
      </Card>
    </>
  )
}

export function SheetRecall({ recall, onBack }: { recall: SheetRecaller; onBack: (id: string) => void }) {
  const { t } = useTranslation()
  const words = useText()
  const { state, current } = recall
  if (!state || !current) return null
  const back = () => onBack(state.sheet.id)
  if (state.status === 'finished') return <RecallResult state={state} onRestart={recall.restart} onBack={back} />
  const asking = state.status === 'asking'
  const last = state.at === state.queue.length - 1
  return (
    <NarrowColumn>
      <Flex align="center" justify="space-between" gap="2">
        <BackLink minH="11" onClick={back}>
          ‹ {t('sheets.backToSheet')}
        </BackLink>
        <styled.span color="fg.muted" fontSize="sm" fontVariantNumeric="tabular-nums">
          {state.at < state.total ? t('sheets.progress', { at: state.at + 1, total: state.total }) : t('sheets.again')}
        </styled.span>
      </Flex>
      <TaskText>
        <Marks>{recall.instruction()}</Marks>
      </TaskText>
      <div aria-live="polite">
        {asking && state.hint && (
          <Note mt="3" mb="0">
            {t('sheets.hintName', { title: words(current.card.title) })}
          </Note>
        )}
        {!asking && <Verdict state={state} />}
      </div>
      <Wrap gap="2" align="center" mt="3" _narrow={{ order: '-1' }}>
        {asking ? (
          <>
            {!state.hint && (
              <Button minH="11" onClick={recall.hint}>
                {t('sheets.hint')}
              </Button>
            )}
            <Button minH="11" onClick={recall.reveal}>
              {t('sheets.showAnswer')}
            </Button>
          </>
        ) : (
          <Button variant="primary" minH="11" onClick={recall.next}>
            {t(last ? 'sheets.toResult' : 'sheets.next')}
          </Button>
        )}
      </Wrap>
    </NarrowColumn>
  )
}
