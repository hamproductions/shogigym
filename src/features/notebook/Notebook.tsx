import { useTranslation } from 'react-i18next'
import { Grid, styled } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import { usePlanBoard } from '@/app/modes/lesson/usePlanBoard'
import { PanelSkeleton } from '@/app/panels/PanelSkeleton'
import { Button } from '@/app/ui/Button'
import { Disclosure } from '@/app/ui/Disclosure'
import { CastleShelf } from '@/features/castles/CastleShelf'
import { builtCastles } from '@/features/castles/stars'
import { useReadPieces } from '@/features/read-pieces/progress'
import { ReadShelf } from '@/features/read-pieces/ReadOffer'
import { Trophies } from '@/features/small-games/Trophies'
import { useTrophies } from '@/features/small-games/useTrophies'
import { Album } from './Album'
import { EmptyNotebook } from './EmptyNotebook'
import { GameCards } from './GameCards'
import { LearnedCard } from './LearnedCard'
import { MistakeCard } from './MistakeCard'
import { OffBookNotes } from './OffBookNotes'
import { Part } from './Part'
import type { Picture } from './picture'
import { Recall } from './Recall'
import { useNotebook } from './useNotebook'
import { useShown } from './useShown'
import { WeekMates } from './WeekMates'
import { WeekSummary } from './WeekSummary'
import { YourSheets } from './YourSheets'

type Props = {
  onOpenSheet: (id: string) => void
  onOpenCourse?: (courseId: string) => void
  onOpenMate?: (id: string) => void
  onReviewMistake?: (id: string) => void
  onReviewAll?: () => void
}

function OnBoard({ picture }: { picture: Picture }) {
  usePlanBoard(picture, picture.theirs, picture.yours)
  return null
}

export function Notebook({ onOpenSheet, onOpenCourse, onOpenMate, onReviewMistake, onReviewAll }: Props) {
  const { t } = useTranslation()
  const { mode } = useSession()
  const { ready, pending, empty, learned, sheetIds, pinned, groups, week } = useNotebook()
  const activeDays = week.practised
  const board = useShown()
  const trophies = useTrophies()
  const lit = useReadPieces().read.length > 0 && mode === 'lesson'
  const built = mode === 'lesson' ? builtCastles() : []
  return (
    <styled.section ref={board.root} aria-label={t('notebook.title')}>
      {board.bigBoard && board.shown && <OnBoard picture={board.shown.picture} />}
      {empty && !trophies.length && !built.length && !lit ? (
        <EmptyNotebook ready={ready} onOpenCourse={onOpenCourse} />
      ) : (
        <Grid gap="2">
          {pending && <PanelSkeleton />}
          {mode !== 'spar' && learned.length > 0 && <Recall entries={learned} board={board} />}
          <Part title={t('notebook.learned')} entries={learned}>
            {(entry) => <LearnedCard key={entry.id} entry={entry} board={board} onOpenCourse={onOpenCourse} />}
          </Part>
          <OffBookNotes board={board} onOpenCourse={onOpenCourse} />
          {sheetIds.length > 0 && <YourSheets ids={sheetIds} pinned={pinned} onOpen={onOpenSheet} />}
          <Album board={board} onAgain={onReviewMistake} />
          <GameCards board={board} onReview={onReviewMistake} />
          <Part
            title={t('notebook.mistakes')}
            entries={groups}
            action={
              onReviewAll && (
                <Button variant="primary" minH="11" onClick={onReviewAll}>
                  {t('notebook.reviewAll')}
                </Button>
              )
            }
          >
            {(group) => <MistakeCard key={group.id} group={group} board={board} onReview={onReviewMistake} />}
          </Part>
          <Trophies trophies={trophies} board={board} />
          <CastleShelf title={t('castles.yours')} castles={built} />
          {mode === 'lesson' && <ReadShelf />}
          {week.mates.length > 0 && <WeekMates ids={week.mates} onOpen={onOpenMate} />}
          {activeDays > 0 && (
            <Disclosure title={t('notebook.week')} value={`${activeDays} / ${week.days.length}`}>
              <WeekSummary week={week} />
            </Disclosure>
          )}
        </Grid>
      )}
    </styled.section>
  )
}
