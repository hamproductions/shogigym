import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useSession } from '@/app/hooks/session'
import { Card } from '@/app/ui/Card'
import { Marks } from '@/app/ui/SideMark'
import type { ShownMistake as Shown } from '@/utils/mistake'
import type { Course, JosekiNode } from '@/utils/model'
import { moveText } from '@/utils/shogi'
import { styled } from 'styled-system/jsx'
import { MistakeActions } from '../MistakeActions'
import { triedLine } from '../tasks/feedback'
import { readsNotation } from './notation'

const Told = styled('p', { base: { m: '{spacing.2} 0 0', lineHeight: 'normal', '&[data-ahead]': { visibility: 'hidden' } } })

type Props = { course: Course; node: JosekiNode | undefined; mistake: Shown; className?: string; onBack: () => void }

/** A tried move that goes wrong, told inside the calm lesson page: what happened on the board, and the way back. */
export function ShownMistake({ course, node, mistake, className, onBack }: Props) {
  const { t, i18n } = useTranslation()
  const { liveSfen, preview, playing } = useSession()
  const card = useRef<HTMLDivElement>(null)
  const tried = triedLine(node, mistake.usi, i18n.language, course)
  const reasons = (mistake.verdict?.reasons ?? []).filter((reason) => !reason.includes(moveText(liveSfen, mistake.expected)))
  const texts = mistake.note ? [mistake.note] : tried.length ? tried : reasons.length ? reasons : [t('lesson.theOpponentGetsTheBetter')]
  useEffect(() => {
    const frame = requestAnimationFrame(() => card.current?.scrollIntoView({ block: 'nearest' }))
    return () => cancelAnimationFrame(frame)
  }, [mistake])
  return (
    <Card ref={card} className={className} tone="bad" mt="0" _narrow={{ mt: '0' }}>
      <div role="status">
        <styled.strong display="block" fontFamily="mincho" fontWeight="heavy" fontSize="lg" lineHeight="snug">
          <Marks>{readsNotation(course) ? t('lesson.notThatOne', { move: moveText(liveSfen, mistake.usi) }) : t('guide.notThatMove')}</Marks>
        </styled.strong>
        {texts.map(
          (text, i) =>
            text && (
              <Told key={i} data-ahead={(texts === tried && playing && !!preview && preview.step <= i) || undefined}>
                <Marks>{text}</Marks>
              </Told>
            ),
        )}
      </div>
      <MistakeActions onBack={onBack} />
    </Card>
  )
}
