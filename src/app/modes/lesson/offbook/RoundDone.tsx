import { useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { styled, Wrap } from 'styled-system/jsx'
import { logPractice, noteIdea } from '@/app/daily'
import { useSession } from '@/app/hooks/session'
import { trackOf } from '@/app/path'
import { Button } from '@/app/ui/Button'
import { Card } from '@/app/ui/Card'
import { Marks } from '@/app/ui/SideMark'
import type { Text } from '@/data/strategies'
import { lessonText, strip } from '@/utils/book'
import { courseTitle, type Course } from '@/utils/model'
import { applyUsi, moveText } from '@/utils/shogi'
import { DoneSeal } from '../finish/DoneSeal'
import { ringOnce } from '../finish/finishSound'
import { gainOf } from '../finish/gain'
import { GainPicture } from '../finish/GainPicture'
import type { Lesson } from '../useLesson'
import { keepNote } from './notes'
import { PlayFromHere } from './PlayFromHere'
import type { RoundView } from './round'
import { startRound } from './startRound'

const bilingual = (course: Course, ja?: string, en?: string): Text | undefined => (ja ? { ja, en: lessonText(ja, en, 'en', course) ?? ja } : undefined)

export function RoundDone({ course, lesson, round, className }: { course: Course; lesson: Lesson; round: RoundView; className?: string }) {
  const { t, i18n } = useTranslation()
  const { game, cursor, liveSfen, userSide } = useSession()
  const { node, reply, path, answer, end, back } = round.left!
  const asked = applyUsi(node.sfen, reply.usi) ?? node.sfen
  const moves = useMemo(() => game.moves.slice(0, cursor), [game.moves, cursor])
  const gain = useMemo(() => gainOf(game.start, moves, userSide), [game.start, moves, userSide])
  const text = bilingual(course, answer?.note, answer?.noteEn)
  const last = back ? undefined : bilingual(course, end?.comment, end?.commentEn)
  const { missed, shown } = lesson.attempts()
  const key = `${path.length}:${strip(asked)}`
  const alone = !missed.includes(key) && !shown.includes(key)
  const say = (value: Text) => (i18n.language === 'ja' ? value.ja : value.en)
  useEffect(() => {
    if (!answer || !text) return
    const title = { ja: courseTitle(course, 'ja'), en: courseTitle(course, 'en') }
    keepNote({ course: course.id, title, sfen: node.sfen, reply: reply.usi, answer: answer.usi, side: userSide, text })
    noteIdea({ course: course.id, title, text, sfen: liveSfen, side: userSide, squares: back ? [] : gain.squares }, false)
    logPractice(trackOf(course), course.id)
    ringOnce(`${course.id}:round:${path.join()}`)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course.id, path.join()])
  return (
    <Card tone="good" className={className} position="relative">
      <DoneSeal on="card" />
      <styled.strong display="block" fontFamily="mincho" fontWeight="heavy" fontSize="xl" lineHeight="snug">
        {t(alone ? 'offBook.round.found' : 'offBook.round.learned')}
      </styled.strong>
      {answer && (
        <styled.p m="{spacing.2} 0 0" fontWeight="bold">
          <Marks>{t('offBook.round.pair', { reply: moveText(node.sfen, reply.usi), answer: moveText(asked, answer.usi) })}</Marks>
        </styled.p>
      )}
      {!back && <GainPicture sfen={liveSfen} side={userSide} gain={gain} />}
      {text && (
        <styled.p my="3" p="3" borderRadius="lg" bg="warning.soft" lineHeight="normal">
          <Marks>{say(text)}</Marks>
        </styled.p>
      )}
      {(back || last) && (
        <styled.p m="{spacing.2} 0" lineHeight="normal">
          <Marks>{back ? t('offBook.round.back') : say(last!)}</Marks>
        </styled.p>
      )}
      <styled.p m="{spacing.2} 0" color="fg.muted" fontSize="sm">
        {t('offBook.round.kept')}
      </styled.p>
      <Button variant="primary" size="lg" w="100%" minH="12" onClick={() => void startRound(lesson, course, path)}>
        {t('offBook.round.another')}
      </Button>
      <Wrap gap="2" mt="3">
        <PlayFromHere course={course} sfen={liveSfen} />
        <Button minH="11" onClick={() => void lesson.open(course, 'quiz')}>
          {t('offBook.round.quiz')}
        </Button>
        <Button minH="11" onClick={lesson.leave}>
          {t('lesson.otherLessons')}
        </Button>
      </Wrap>
    </Card>
  )
}
