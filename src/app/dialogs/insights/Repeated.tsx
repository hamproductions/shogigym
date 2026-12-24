import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { token } from 'styled-system/tokens'
import { LabelBadge } from '@/app/panels/panels.styles'
import { Button } from '@/app/ui/Button'
import { MistakeDetail } from '@/app/ui/MistakeDetail'
import { Text } from '@/components/ui'
import type { Insights } from '@/utils/insights'
import { ReportList, ReportListBody, ReportListItem } from '../report.styles'
import { Subheading } from './insights.styles'
import { usePieceName } from './Suggestions'

const PIECES = 3

export function Repeated({ insights, onPractice }: { insights: Insights; onPractice: () => void }) {
  const { t } = useTranslation()
  const pieceName = usePieceName()
  const { recurring, pieces } = insights
  return (
    <>
      {recurring.length === 0 ? (
        <Text tone="muted" size="sm" my="1em">
          {t('insights.recurringEmpty')}
        </Text>
      ) : (
        <>
          <Button variant="primary" minH="11" mb="3" onClick={onPractice}>
            {t('insights.practice', { count: recurring.length })}
          </Button>
          <ReportList>
            {recurring.map(({ sfen, count, games, best, tag, example }) => (
              <ReportListItem key={sfen}>
                <LabelBadge style={{ ['--label' as string]: token.var('colors.accent') }}>{count}×</LabelBadge>
                <ReportListBody>
                  <strong>{t('insights.recurringItem', { count, games })}</strong>
                  <MistakeDetail
                    showPlayed
                    sfen={sfen}
                    played={example.usi}
                    best={best}
                    tag={tag}
                    loss={example.review.loss}
                    reason={example.review.reasons[0]}
                  />
                </ReportListBody>
              </ReportListItem>
            ))}
          </ReportList>
        </>
      )}
      {pieces.length > 0 && (
        <>
          <Subheading>{t('insights.pieces')}</Subheading>
          <styled.ul m="0" pl="5" fontSize="sm">
            {pieces.slice(0, PIECES).map(({ piece, mistakes, moves, rate }) => (
              <li key={piece}>{t('insights.pieceItem', { piece: pieceName(piece), mistakes, moves, percent: rate })}</li>
            ))}
          </styled.ul>
        </>
      )}
    </>
  )
}
