import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { InitialPositionSFEN } from 'tsshogi'
import { useSession } from '@/app/hooks/session'
import { finishedChapters } from '@/data/curriculum'
import { Button } from '@/app/ui/Button'
import { Card } from '@/app/ui/Card'
import { useEngineSupported } from '@/utils/engine'
import { canPlayAgainst } from '@/utils/opponentMove'
import { courseTitle } from '@/utils/model'
import { lineToRemember } from './beginner'
import { CheckQuestion } from './CheckQuestion'
import type { FinishCardProps } from './FinishCard'
import { DoneSeal } from './DoneSeal'
import { useFinish } from './finishContext'
import { FinishHeader } from './FinishHeader'
import { OtherActions } from './OtherActions'
import { EASIEST } from './playOut'
import { RememberLine } from './RememberLine'
import { SmallGameCard } from './SmallGameCard'
import { smallGameAfter, smallGameRecord } from './smallGames'
import { useFinishNote } from './useFinishNote'

const NO_SQUARES: string[] = []

export function BeginnerFinish({ course, lesson, actions, unitEnd, check, className, children }: FinishCardProps) {
  const { t } = useTranslation()
  const { game, cursor } = useSession()
  const { onPlayOut } = useFinish()
  const supported = useEngineSupported()
  const moves = useMemo(() => game.moves.slice(0, cursor), [game.moves, cursor])
  const line = lineToRemember(course, moves)
  useFinishNote(course, lesson, line, NO_SQUARES)
  const offered = unitEnd && canPlayAgainst(EASIEST, supported) && !!onPlayOut
  const smallGame = offered ? smallGameAfter(course) : undefined
  const play = (sfen: string) =>
    onPlayOut?.(
      {
        sfen,
        side: 'sente',
        goal: sfen === InitialPositionSFEN.STANDARD ? 'first' : 'small',
        courseId: course.id,
        title: { ja: courseTitle(course, 'ja'), en: courseTitle(course, 'en') },
      },
      EASIEST,
    )
  const record = smallGame && smallGameRecord(smallGame)
  const fresh = !!record && !record.played
  const [main, ...rest] = fresh ? [undefined, ...actions] : actions
  const others = [
    ...rest.flatMap((action) => action ?? []),
    ...(offered && !smallGame ? [{ label: t('finish.first.easy'), run: () => play(InitialPositionSFEN.STANDARD) }] : []),
  ]
  const gameCard = smallGame && record && <SmallGameCard smallGame={smallGame} {...record} onPlay={() => play(smallGame.picture.sfen)} />
  return (
    <Card tone="good" className={className} position="relative">
      {(!lesson.jumped || finishedChapters().has(course.id)) && <DoneSeal on="card" />}
      <FinishHeader course={course} lesson={lesson} moves={moves} />
      {line && <RememberLine line={line} />}
      {fresh && gameCard}
      {main && (
        <Button variant="primary" size="lg" w="100%" minH="12" mt="2" onClick={main.run}>
          {main.label}
        </Button>
      )}
      <OtherActions actions={others} />
      {!fresh && gameCard}
      {check && <CheckQuestion key={course.id} {...check} />}
      {children}
    </Card>
  )
}
