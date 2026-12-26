import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import type { StoredGame } from '@/app/games'
import { BackLink, NarrowColumn } from '@/app/panels/panels.styles'
import { dueMates, earlyMistakes, reviewCounts } from '@/app/practice'
import { Button } from '@/app/ui/Button'
import { PIECE_SHEET } from './pieces'
import { ReviewCard } from './ReviewCard'
import { ReviewDone } from './ReviewDone'
import { ReviewEmpty } from './ReviewEmpty'
import type { Drill } from './useDrill'
import { YourGames } from './YourGames'

export type NextStep = { label: string; run: () => void }

type ReviewPaneProps = {
  trainer: Drill
  mistakePreview: boolean
  nextStep?: NextStep
  onOpenGame: (g: StoredGame) => void
  onReturn?: () => void
  onSheet?: (id: string) => void
  onMates?: () => void
  onLesson: () => void
}

export function ReviewPane({ trainer, mistakePreview, nextStep, onOpenGame, onReturn, onSheet, onMates, onLesson }: ReviewPaneProps) {
  const { t } = useTranslation()
  const { drill, item, origin } = trainer
  const mates = dueMates()
  const counts = useMemo(() => reviewCounts(), [drill?.queue, drill?.index, drill?.items])
  const chart = drill?.queue === 'chart'
  const back =
    drill?.queue === 'pieces' && onSheet
      ? { label: t('cards.backToSheet'), run: () => onSheet(PIECE_SHEET) }
      : chart && onReturn
        ? { label: t('which.back'), run: onReturn }
        : undefined
  return (
    <NarrowColumn>
      {origin && onReturn && (
        <BackLink minH="11" onClick={onReturn}>
          ‹ {t(chart ? 'which.back' : origin === 'lesson' ? 'myGames.backToNotebook' : 'review.backToGame')}
        </BackLink>
      )}
      {drill && item ? (
        <ReviewCard trainer={trainer} drill={drill} item={item} mistakePreview={mistakePreview} onSheet={onSheet} />
      ) : (
        <>
          {drill && drill.items.length > 0 && <ReviewDone trainer={trainer} drill={drill} counts={counts} nextStep={nextStep} back={back} />}
          {!nextStep && drill?.queue !== 'pieces' && !(chart && drill.items.length > 0) && (
            <>
              {onMates && mates > 0 && (
                <Button variant={drill?.items.length && counts.due ? 'secondary' : 'primary'} minH="11" mt="3" onClick={onMates}>
                  {t('mates.due', { count: mates })}
                </Button>
              )}
              <ReviewEmpty
                queue={drill?.queue}
                done={!!drill?.items.length}
                mates={onMates ? mates : 0}
                counts={counts}
                onQueue={trainer.start}
                onEarly={() => trainer.practice(earlyMistakes(), origin)}
                onLesson={onLesson}
              />
              <YourGames onOpen={onOpenGame} />
            </>
          )}
        </>
      )}
    </NarrowColumn>
  )
}
