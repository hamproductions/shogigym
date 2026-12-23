import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { InitialPositionSFEN } from 'tsshogi'
import { Box, styled, Wrap } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import { Button } from '@/app/ui/Button'
import { Card } from '@/app/ui/Card'
import { Marks } from '@/app/ui/SideMark'
import { useEngineSupported } from '@/utils/engine'
import { courseTitle } from '@/utils/model'
import { lineToRemember } from './beginner'
import { CheckQuestion } from './CheckQuestion'
import type { FinishCardProps } from './FinishCard'
import { useFinish } from './finishContext'
import { FinishHeader } from './FinishHeader'
import { EASIEST } from './playOut'
import { SmallGameCard } from './SmallGameCard'
import { smallGameAfter, smallGameRecord } from './smallGames'
import { useFinishNote } from './useFinishNote'

const NO_SQUARES: string[] = []

export function BeginnerFinish({ course, lesson, actions, unitEnd, check, className, children }: FinishCardProps) {
  const { t, i18n } = useTranslation()
  const { game, cursor } = useSession()
  const { onPlayOut } = useFinish()
  const supported = useEngineSupported()
  const moves = useMemo(() => game.moves.slice(0, cursor), [game.moves, cursor])
  const line = lineToRemember(course, moves)
  useFinishNote(course, lesson, line, NO_SQUARES)
  const offered = unitEnd && supported && !!onPlayOut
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
    <Card tone="good" className={className}>
      <FinishHeader course={course} lesson={lesson} moves={moves} />
      {line && (
        <Box my="3" p="3" borderRadius="lg" bg="warning.soft">
          <styled.span display="block" color="highlight" fontSize="xs" fontWeight="bold">
            {t('finish.line')}
          </styled.span>
          <styled.strong display="block" mt="1.5" fontFamily="mincho" fontWeight="heavy" fontSize="xl" lineHeight="snug">
            <Marks>{i18n.language === 'ja' ? line.ja : line.en}</Marks>
          </styled.strong>
        </Box>
      )}
      {fresh && gameCard}
      {main && (
        <Button variant="primary" size="lg" w="100%" minH="12" mt="2" onClick={main.run}>
          {main.label}
        </Button>
      )}
      {others.length > 0 && (
        <Wrap gap="2" mt="3">
          {others.map(({ label, run }) => (
            <Button key={label} minH="11" onClick={run}>
              {label}
            </Button>
          ))}
        </Wrap>
      )}
      {!fresh && gameCard}
      {check && <CheckQuestion key={course.id} {...check} />}
      {children}
    </Card>
  )
}
