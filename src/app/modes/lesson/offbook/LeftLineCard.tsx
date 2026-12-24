import { useTranslation } from 'react-i18next'
import { Wrap } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import { Button } from '@/app/ui/Button'
import { Card } from '@/app/ui/Card'
import type { Course } from '@/utils/model'
import type { Lesson } from '../useLesson'
import { PlayFromHere } from './PlayFromHere'

export function LeftLineCard({ course, lesson, className }: { course: Course; lesson: Lesson; className?: string }) {
  const { t } = useTranslation()
  const { liveSfen } = useSession()
  return (
    <Card className={className}>
      <strong>{t('offBook.left')}</strong>
      <p>{t('offBook.leftText')}</p>
      <Wrap gap="2" align="center">
        <PlayFromHere course={course} sfen={liveSfen} primary />
        <Button minH="11" onClick={lesson.backToLine}>
          {t('lesson.backToTheLessonLine')}
        </Button>
        <Button minH="11" variant="ghost" onClick={lesson.explore}>
          {t('lesson.exploreItInAnalyze')}
        </Button>
      </Wrap>
    </Card>
  )
}
