import { useTranslation } from 'react-i18next'
import { Grid } from 'styled-system/jsx'
import type { Training } from '@/app/modes/today/useTraining'
import { nextChapter } from '@/app/path'
import { SubHeading } from '@/app/panels/panels.styles'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import { courseTitle } from '@/utils/model'
import { GameCard } from './GameCard'
import type { PathGame } from './games'
import { chapterNameOf } from './names'

export function DayEnd({ training, game, onPlay, onClose }: { training: Training; game?: PathGame; onPlay: () => void; onClose: () => void }) {
  const { t, i18n } = useTranslation()
  const ja = i18n.language === 'ja'
  const chapter = nextChapter(training.level)
  return (
    <Grid gap="2">
      {game && (
        <>
          <SubHeading m="0">{t('path.day.game')}</SubHeading>
          <GameCard
            game={game}
            onPlay={() => {
              onClose()
              onPlay()
            }}
          />
        </>
      )}
      {training.onePuzzle && (
        <Button
          minH="11"
          onClick={() => {
            onClose()
            training.onePuzzle?.()
          }}
        >
          {t('path.day.puzzle')}
        </Button>
      )}
      {chapter && (
        <Button
          minH="11"
          h="auto"
          py="2"
          whiteSpace="normal"
          onClick={() => {
            onClose()
            training.oneMore()
          }}
        >
          <Marks>{t('path.day.more', { title: chapterNameOf(courseTitle(chapter.course, i18n.language), ja ? chapter.setup.ja : chapter.setup.name) })}</Marks>
        </Button>
      )}
    </Grid>
  )
}
