import { useTranslation } from 'react-i18next'
import { Box, Flex, styled, Wrap } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import { SquareText } from '@/app/modes/lesson/SquareText'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import { LABELS } from '@/utils/analysis'
import { bookAtPly, lessonText } from '@/utils/book'
import { ideaText } from '@/utils/coach/ideas'
import { insightText, type Insight } from '@/utils/coach/insight'
import { isWeak } from '@/utils/mistake'
import { LabelBadge } from './panels.styles'

const Label = styled('span', { base: { display: 'block', mb: '0.5', fontSize: 'xs', fontWeight: 'bold' } })

const Point = styled('div', {
  base: { mt: '3', pl: '3', borderLeft: '3px solid', fontSize: 'sm', lineHeight: 'normal' },
  variants: {
    tone: {
      quiet: { borderLeftColor: 'border.strong', '& > span:first-child': { color: 'fg.muted' } },
      danger: { borderLeftColor: 'danger', '& > span:first-child': { color: 'danger' } },
      success: { borderLeftColor: 'success', '& > span:first-child': { color: 'success' } },
    },
  },
})

const Rating = styled('span', {
  base: { ml: 'auto', flex: 'none', fontSize: 'sm', color: 'light-dark(color-mix(in srgb, var(--label) 55%, #000), var(--label))' },
})

type MoveCardProps = { insight: Insight; fresh: boolean; explain: boolean; who?: string; onTakeBack?: () => void }

export function MoveCard({ insight, fresh, explain, who, onTakeBack }: MoveCardProps) {
  const { t, i18n } = useTranslation()
  const { sfens, game, setPreview, setPlaying } = useSession()
  const { ply, yours, move, review, idea, next, problem, better } = insight
  const text = idea && ideaText(idea)
  const context = insightText(insight)
  const book = bookAtPly(sfens, game.moves, ply)
  const note =
    book &&
    (book.branch.kind === 'deviation' && book.branch.punishNote
      ? book.branch.punishNote
      : lessonText(book.branch.note, book.branch.noteEn, i18n.language, book.course))
  const label = review && LABELS[review.label]
  const repeated = !!next?.danger && ['attack', 'attackFree'].includes(idea?.kind ?? '') && idea!.values.square === next.idea.values.square
  const showLine = () => {
    if (!better) return
    setPreview({ base: ply - 1, moves: better.line.slice(0, 5), step: 0, title: t('ideas.coach.better') })
    setPlaying(true)
  }
  return (
    <styled.article layerStyle="card" mb="3" p="{spacing.3} {spacing.4}" opacity={fresh ? undefined : '0.92'}>
      <Flex align="center" gap="2" mb="1.5" minH="7">
        <styled.span color="fg.muted" fontSize="sm" fontWeight="bold">
          {who}
        </styled.span>
        <styled.strong fontFamily="mincho" fontWeight="heavy" fontSize="lg">
          <Marks>{move}</Marks>
        </styled.strong>
        {label && (
          <Rating style={{ ['--label' as string]: label.color }}>
            <Flex align="center" gap="1.5">
              {label.text}
              <LabelBadge w="22px" h="22px" fontSize="xs">
                {label.symbol}
              </LabelBadge>
            </Flex>
          </Rating>
        )}
      </Flex>
      {text && !(problem && yours) && (
        <>
          <styled.strong display="block" fontSize={fresh ? 'md' : 'sm'}>
            {text.name}
          </styled.strong>
          {!repeated && (
            <styled.p m="0" fontSize={fresh ? undefined : 'sm'} lineHeight="normal">
              <SquareText text={text.text} context={context} />
            </styled.p>
          )}
          {explain && !note && (
            <styled.p m="{spacing.1.5} 0 0" color="fg.muted" fontSize="sm" lineHeight="normal">
              {text.why}
            </styled.p>
          )}
        </>
      )}
      {note && (
        <styled.p m="{spacing.1.5} 0 0" fontFamily="mincho" lineHeight="mincho">
          <Marks>{note}</Marks>
        </styled.p>
      )}
      {problem && yours && (
        <Point tone="danger" mt="0">
          <Label>{t('ideas.coach.problem')}</Label>
          <Marks>{problem}</Marks>
        </Point>
      )}
      {better && yours && (
        <Point tone="success">
          <Label>{t('ideas.coach.better')}</Label>
          <strong>
            <Marks>{better.move}</Marks>
          </strong>{' '}
          {better.idea && ideaText(better.idea).text}
          <Wrap gap="2" mt="2">
            <Button size="sm" onClick={showLine}>
              {t('ideas.coach.showLine')}
            </Button>
            {onTakeBack && (
              <Button size="sm" variant="primary" onClick={onTakeBack}>
                {t('ideas.coach.takeBack')}
              </Button>
            )}
          </Wrap>
        </Point>
      )}
      {!yours && review && isWeak(review.label) && (
        <Point tone="success">
          <strong>{t('ideas.coach.slip')}</strong>
        </Point>
      )}
      {next && (
        <Point tone={next.danger && !yours ? 'danger' : 'quiet'}>
          <Label>{t(`ideas.coach.${next.danger ? 'threat' : 'next'}${yours ? 'Yours' : ''}`)}</Label>
          <strong>
            <Marks>{next.move}</Marks>
          </strong>{' '}
          <SquareText text={ideaText(next.idea).text} context={context} />
        </Point>
      )}
      {!text && !note && <Box color="fg.muted">{t('ideas.coach.thinking')}</Box>}
    </styled.article>
  )
}
