import { useTranslation } from 'react-i18next'
import { Button } from '@/app/ui/Button'
import { topicSetup } from '@/utils/coach/topics'

export function LessonButton({ id, onLesson }: { id: string | null | undefined; onLesson: (topicId: string) => void }) {
  const { t, i18n } = useTranslation()
  const topic = id && topicSetup(id)
  if (!topic) return null
  return (
    <Button minH="11" onClick={() => onLesson(id)}>
      {t('report.lesson', { title: i18n.language === 'ja' ? topic.ja : topic.name })}
    </Button>
  )
}
