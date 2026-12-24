import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Wrap, styled } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import { Card } from '@/app/ui/Card'
import { Marks } from '@/app/ui/SideMark'
import { ideaOf, ideaText } from '@/utils/coach/ideas'
import type { Course } from '@/utils/model'
import { applyUsi, colorSide, moveText, positionOf } from '@/utils/shogi'
import { PlayFromHere } from './PlayFromHere'

export function WhatIfCard({ course, className }: { course: Course; className?: string }) {
  const { t, i18n } = useTranslation()
  const { preview, sfens, userSide } = useSession()
  const [theirs, answer] = preview?.moves ?? []
  const before = preview && sfens[preview.base]
  const asked = before && theirs && colorSide(positionOf(before).color) !== userSide ? applyUsi(before, theirs) : null
  const idea = useMemo(
    () => (asked && answer ? ideaOf(asked, answer, { approved: true, previous: theirs }) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [asked, answer, theirs, i18n.language],
  )
  return (
    <Card className={className}>
      <strong>
        <Marks>{asked ? t('offBook.ifThey', { move: moveText(before!, theirs) }) : (preview?.title ?? '')}</Marks>
      </strong>
      {asked && answer && (
        <>
          <styled.p m="{spacing.2} 0 0" color="success" fontFamily="mincho" fontWeight="heavy" fontSize="xl" lineHeight="snug">
            <Marks>{t('offBook.answer', { move: moveText(asked, answer) })}</Marks>
          </styled.p>
          {idea && (
            <styled.p m="{spacing.1} 0 0" lineHeight="normal" role="status">
              <Marks>{ideaText(idea).text}</Marks>
            </styled.p>
          )}
        </>
      )}
      {asked && (
        <Wrap gap="2" mt="3">
          <PlayFromHere course={course} sfen={asked} primary />
        </Wrap>
      )}
    </Card>
  )
}
