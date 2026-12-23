import { useTranslation } from 'react-i18next'
import { Grid, styled } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import { usePlanBoard } from '@/app/modes/lesson/usePlanBoard'
import { PanelSkeleton } from '@/app/panels/PanelSkeleton'
import { Button } from '@/app/ui/Button'
import { EmptyNotebook } from './EmptyNotebook'
import { LearnedCard } from './LearnedCard'
import { MistakeCard } from './MistakeCard'
import { Heading } from './notebook.styles'
import { Part } from './Part'
import type { Picture } from './picture'
import { Recall } from './Recall'
import { useNotebook } from './useNotebook'
import { useShown } from './useShown'
import { WeekSummary } from './WeekSummary'
import { YourSheets } from './YourSheets'

type Props = {
  onOpenSheet: (id: string) => void
  onOpenCourse?: (courseId: string) => void
  onReviewMistake?: (id: string) => void
  onReviewAll?: () => void
}

function OnBoard({ picture }: { picture: Picture }) {
  usePlanBoard(picture, picture.theirs, picture.yours)
  return null
}

export function Notebook({ onOpenSheet, onOpenCourse, onReviewMistake, onReviewAll }: Props) {
  const { t } = useTranslation()
  const { mode } = useSession()
  const { ready, pending, empty, learned, sheetIds, pinned, groups, week } = useNotebook()
  const board = useShown()
  return (
    <styled.section aria-label={t('notebook.title')}>
      <styled.h2 m="0" fontFamily="mincho" fontWeight="heavy" fontSize="xl" lineHeight="tight">
        {t('notebook.title')}
      </styled.h2>
      {board.bigBoard && board.shown && <OnBoard picture={board.shown.picture} />}
      {empty ? (
        <EmptyNotebook ready={ready} onOpenCourse={onOpenCourse} />
      ) : (
        <Grid gap="6" mt="4">
          {pending && <PanelSkeleton />}
          {mode !== 'spar' && learned.length > 0 && <Recall entries={learned} board={board} />}
          <Part title={t('notebook.learned')} entries={learned}>
            {(entry) => <LearnedCard key={entry.id} entry={entry} board={board} onOpenCourse={onOpenCourse} />}
          </Part>
          {sheetIds.length > 0 && <YourSheets ids={sheetIds} pinned={pinned} onOpen={onOpenSheet} />}
          <Part
            title={t('notebook.mistakes')}
            entries={groups}
            action={
              onReviewAll && (
                <Button variant="primary" onClick={onReviewAll}>
                  {t('notebook.reviewAll')}
                </Button>
              )
            }
          >
            {(group) => <MistakeCard key={group.id} group={group} board={board} onReview={onReviewMistake} />}
          </Part>
          {week.practised > 0 && (
            <styled.section aria-label={t('notebook.week')}>
              <Heading>{t('notebook.week')}</Heading>
              <WeekSummary week={week} />
            </styled.section>
          )}
        </Grid>
      )}
    </styled.section>
  )
}
