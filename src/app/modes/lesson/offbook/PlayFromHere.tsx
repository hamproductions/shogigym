import { useTranslation } from 'react-i18next'
import { useSession } from '@/app/hooks/session'
import { Button } from '@/app/ui/Button'
import { useEngineSupported } from '@/utils/engine'
import { courseTitle, type Course } from '@/utils/model'
import { canPlayOn } from '../finish/endPosition'
import { useFinish } from '../finish/finishContext'
import { opponentFor } from '../finish/playOut'

export function PlayFromHere({ course, sfen, primary }: { course: Course; sfen: string; primary?: boolean }) {
  const { t } = useTranslation()
  const { userSide } = useSession()
  const { level, onPlayOut } = useFinish()
  const supported = useEngineSupported()
  if (!onPlayOut || !supported || !canPlayOn(sfen)) return null
  const title = { ja: courseTitle(course, 'ja'), en: courseTitle(course, 'en') }
  return (
    <Button
      minH="11"
      variant={primary ? 'primary' : 'secondary'}
      onClick={() => onPlayOut({ sfen, side: userSide, goal: 'open', courseId: course.id, title }, opponentFor(level))}
    >
      {t('offBook.play')}
    </Button>
  )
}
