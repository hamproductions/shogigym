import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import type { GameChoice } from '@/app/games'
import { cachedReview, useReviewVersion } from '@/app/memory'
import { Button } from '@/app/ui/Button'
import { Dialog, DialogHeader } from '@/app/ui/Dialog'
import { Marks } from '@/app/ui/SideMark'
import { Text } from '@/components/ui'
import type { FixRoute } from '@/utils/coach/topics'
import { buildReport, type GameLike } from '@/utils/learning'
import type { Mistake } from '@/utils/mistakes'
import type { Side } from '@/utils/shogi'
import { ReportSection } from './report.styles'
import { ReportBody, ReportText } from './report/ReportBody'
import { useRatings, type Progress } from './report/useRatings'

const MIN_MOVES = 4
const SIDES = ['sente', 'gote'] as const

function useReport(game: GameLike, side: Side) {
  const version = useReviewVersion()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => buildReport(game, side, cachedReview), [game, side, version])
}

type GameReportProps = {
  game: GameLike
  userSide: Side
  rate: boolean
  ended: boolean
  onShow: (ply: number) => void
  onRoute: (route: FixRoute) => void
  onPractice: (items: Mistake[]) => void
  onLesson: (topicId: string) => void
  onExpand?: () => void
  /** Background rating owned by the app; when set the report only displays it. */
  progress?: Progress | null
  /** Trends choice for this game; when given the side picker also opts the game in or out. */
  choice?: GameChoice | null
  onChoose?: (choice: GameChoice) => void
}

export function GameReport({ game, userSide, rate, ended, progress: external, choice, onChoose, onExpand, ...actions }: GameReportProps) {
  const { t } = useTranslation()
  const [side, setSide] = useState<Side>(userSide)
  const own = useRatings(game, side, rate && external === undefined)
  const report = useReport(game, side)
  if (report.total < MIN_MOVES) return <ReportText tone="muted">{t('report.tooShort')}</ReportText>
  return (
    <ReportSection aria-labelledby="game-report-title">
      <styled.div display="flex" flexWrap="wrap" alignItems="center" justifyContent="space-between" gap="2">
        <styled.h3
          id="game-report-title"
          m="0"
          whiteSpace="nowrap"
          fontFamily="mincho"
          fontSize="lg"
          fontWeight="heavy"
          letterSpacing="seal"
          textTransform="uppercase"
          color="fg.muted"
        >
          {t('report.title')}
        </styled.h3>
        <styled.div display="flex" alignItems="center" flexWrap="nowrap" gap="1" m="0" role="group" aria-label={t('report.sideLabel')}>
          {SIDES.map((s) => (
            <Button
              key={s}
              size="sm"
              minH="11"
              minW="11"
              on={choice !== 'study' && side === s}
              onClick={() => {
                setSide(s)
                onChoose?.(s)
              }}
              aria-label={t(`report.${s}`)}
              title={onChoose ? t('insights.pickSide') : undefined}
            >
              <Marks>{s === 'sente' ? '☗' : '☖'}</Marks>
            </Button>
          ))}
          {onChoose && (
            <Button size="sm" minH="11" minW="11" on={choice === 'study'} onClick={() => onChoose('study')} title={t('insights.studyTitle')}>
              {t('insights.role.study')}
            </Button>
          )}
          {onExpand && (
            <Button size="sm" variant="icon" minH="11" minW="11" onClick={onExpand} aria-label={t('report.expand')} title={t('report.expand')}>
              ⤢
            </Button>
          )}
        </styled.div>
      </styled.div>
      <ReportBody
        report={report}
        progress={external === undefined ? own : external}
        waiting={t(rate ? 'report.noRated' : ended ? 'coachReport.notYet' : 'report.afterGame')}
        {...actions}
      />
    </ReportSection>
  )
}

type ReportProps = { game: GameLike; userSide: Side; onShow: (ply: number) => void; onRoute: (route: FixRoute) => void; onClose: () => void }

export function ReportDialog({ game, userSide, onShow, onRoute, onClose }: ReportProps) {
  const { t } = useTranslation()
  const [side, setSide] = useState<Side>(userSide)
  const progress = useRatings(game, side)
  const report = useReport(game, side)
  return (
    <Dialog label={t('report.title')} w="min(600px, 100%)" display="flex" flexDirection="column" gap="4" onBackdrop={onClose}>
      <DialogHeader title={t('report.title')} closeLabel={t('viewer.close')} mb="-2" onClose={onClose} />
      <styled.div display="flex" alignItems="center" gap="2">
        <Text as="span" tone="muted" size="sm">
          {t('report.sideLabel')}
        </Text>
        {SIDES.map((s) => (
          <Button key={s} size="sm" minH="11" on={side === s} onClick={() => setSide(s)}>
            <Marks>{t(`report.${s}`)}</Marks>
          </Button>
        ))}
      </styled.div>
      {report.total < MIN_MOVES ? (
        <ReportText>{t('report.tooShort')}</ReportText>
      ) : (
        <ReportBody
          report={report}
          progress={progress}
          waiting={t('report.noRated')}
          onShow={(ply) => {
            onClose()
            onShow(ply)
          }}
          onRoute={(route) => {
            onClose()
            onRoute(route)
          }}
        />
      )}
      <ReportText tone="muted" size="sm">
        {t('report.privacy')}
      </ReportText>
    </Dialog>
  )
}
