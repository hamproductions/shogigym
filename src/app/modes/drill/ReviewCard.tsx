import { useTranslation } from 'react-i18next'
import { Square } from 'tsshogi'
import type { TFunction } from 'i18next'
import { Flex, styled, Wrap } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import { SquareText } from '@/app/modes/lesson/SquareText'
import { readsNotation } from '@/app/modes/lesson/guide/notation'
import { ShownMistake } from '@/app/modes/lesson/guide/ShownMistake'
import { BoardPad } from '@/app/modes/lesson/tasks/BoardPad'
import { Muted, Note, Result, TaskText } from '@/app/panels/panels.styles'
import { expectedMoves, type ReviewItem } from '@/app/practice'
import { Button } from '@/app/ui/Button'
import { Card } from '@/app/ui/Card'
import { Marks } from '@/app/ui/SideMark'
import { reasonIn } from '@/features/notebook/mistakeGroups'
import { chapterNameOf } from '@/features/path/names'
import { CheckAnswers } from '@/features/is-it-mate/CheckAnswers'
import { BranchAnswers } from '@/features/which-one/BranchAnswers'
import { CardWords } from '@/features/sheets/SheetBlocks'
import { lessonText, setupOf } from '@/utils/book'
import { courseTitle } from '@/utils/model'
import { sfenAfter, squareName } from '@/utils/notation'
import { moveText, PIECE_CHAR, positionOf } from '@/utils/shogi'
import { exchangeInGame, lostDrop } from './gameAnswer'
import { askedAgain, cardNumber, isFirstGameCue, pieceNumber, type DrillState } from './state'
import type { TapCard } from './useTapCard'
import type { Drill } from './useDrill'

function pieceHint(sfen: string, usi: string, t: TFunction) {
  const move = positionOf(sfen).createMoveByUSI(usi)
  if (!move) return ''
  const piece = PIECE_CHAR[move.pieceType]
  return usi[1] === '*' ? t('review.hintDrop', { piece }) : t('review.hintPiece', { piece, square: squareName(Square.newByUSI(usi.slice(0, 2))!) })
}

const Dot = styled('i', { base: { w: '3', h: '3', borderRadius: 'full', border: '1.5px solid {colors.success}', '&[data-found]': { bg: 'success' } } })

function Found({ taps }: { taps: TapCard }) {
  const { t } = useTranslation()
  if (taps.total < 2) return null
  return (
    <Flex align="center" gap="2" mt="3" fontSize="sm" fontVariantNumeric="tabular-nums">
      <Flex gap="1" flexWrap="wrap" aria-hidden="true">
        {Array.from({ length: taps.total }, (_, i) => (
          <Dot key={i} data-found={i < taps.found || undefined} />
        ))}
      </Flex>
      <styled.b whiteSpace="nowrap">{t('tasks.found', { found: taps.found, total: taps.total })}</styled.b>
    </Flex>
  )
}

function Source({ drill, item }: { drill: DrillState; item: ReviewItem }) {
  const { t, i18n } = useTranslation()
  const { study } = useSession()
  if (study.simple) return null
  const ja = i18n.language === 'ja'
  const course = 'course' in item && item.course
  const setup = course && setupOf(course)
  const unit = setup && setup.path ? (ja ? setup.ja : setup.name) : ''
  const title = item.kind === 'sheet' ? (ja ? item.sheet.title.ja : item.sheet.title.en) : course && chapterNameOf(courseTitle(course, i18n.language), unit)
  const piece = pieceNumber(drill)
  const last = (item.kind === 'position' || item.kind === 'win') && item.moves.length && readsNotation(item.course) ? item : undefined
  return (
    <Muted mt="0">
      {drill.again ? t('cards.onceMore') : t('review.cardOf', cardNumber(drill))}
      {piece && !drill.again && t('cards.pieceOf', piece)}
      {title ? t('cards.source', { title }) : ''}
      {last && <Marks>{t('review.after', { move: moveText(sfenAfter(last.course.root.sfen, last.moves.slice(0, -1)), last.moves.at(-1)!) })}</Marks>}
    </Muted>
  )
}

const lessonNoteOf = (item: ReviewItem, lang: string) => {
  if (item.kind !== 'position' && item.kind !== 'win') return undefined
  const taught = item.node.branches.find((branch) => branch.usi === expectedMoves(item)[0])
  return lessonText(taught?.note, taught?.noteEn, lang, item.course)
}

function OwnMistake({ item, drill, mistakePreview }: { item: Extract<ReviewItem, { kind: 'mistake' }>; drill: DrillState; mistakePreview: boolean }) {
  const { t, i18n } = useTranslation()
  if (!drill.result)
    return drill.hint ? (
      <Note mt="3">
        <Marks>{pieceHint(item.mistake.sfen, item.mistake.best, t)}</Marks>
      </Note>
    ) : null
  if (mistakePreview) return null
  const { capture } = item
  const reason =
    capture && capture.kind !== 'recapture'
      ? exchangeInGame(capture, t)
      : (lostDrop(item.mistake.sfen, item.mistake.played) ?? reasonIn(item.mistake, i18n.language))
  if (!reason) return null
  return (
    <Note
      as="details"
      mt="3"
      py="0"
      _open={{ pb: '2.5' }}
      onToggle={(event) => {
        if (event.currentTarget.hasAttribute('open')) event.currentTarget.scrollIntoView({ block: 'nearest' })
      }}
    >
      <styled.summary cursor="pointer" minH="11" alignContent="center">
        {t('cards.game.earlier')}
      </styled.summary>
      <Marks>{reason}</Marks>
    </Note>
  )
}

type ReviewCardProps = { trainer: Drill; drill: DrillState; item: ReviewItem; mistakePreview: boolean; onSheet?: (id: string) => void }

function Answer({ trainer, drill, item, mistakePreview, onSheet }: ReviewCardProps) {
  const { t, i18n } = useTranslation()
  const missed = drill.result === 'wrong'
  const guided = item.kind === 'position' && !readsNotation(item.course)
  const done = item.kind === 'tap' && (i18n.language === 'ja' ? item.task.done.ja : item.task.done.en)
  return (
    <>
      <Result tone={missed && !drill.fixed && item.kind !== 'tap' ? 'wrong' : 'right'} mt="3">
        {trainer.gameText ? <SquareText text={trainer.verdict} /> : <Marks>{trainer.verdict}</Marks>}
        {missed &&
          item.kind !== 'tap' &&
          !drill.fixed &&
          !guided &&
          !trainer.gameText &&
          (mistakePreview ? t('review.theBoardIsShowingWhat') : t('review.itIsMarkedWithA'))}
        {missed &&
          !(trainer.personal && (drill.fixed || mistakePreview)) &&
          !drill.retry &&
          item.kind !== 'tap' &&
          !(item.kind === 'mistake' && item.mistake.trick) &&
          t(askedAgain(drill) ? 'cards.roundRetry' : 'review.thisCardComesBackIn')}
      </Result>
      {trainer.alternative && (
        <Note mt="3">
          <Marks>{trainer.alternative}</Marks>
        </Note>
      )}
      {trainer.explanation && (
        <Note mt="3">
          <SquareText text={trainer.explanation} />
        </Note>
      )}
      {done && (
        <Note mt="3">
          <Marks>{done}</Marks>
        </Note>
      )}
      {item.kind === 'sheet' && (
        <Card mt="3">
          <CardWords title={item.card.title} text={item.card.text} />
          {onSheet && (
            <Button mt="3" minH="11" onClick={() => onSheet(item.sheet.id)}>
              {t('sheets.openSheet')}
            </Button>
          )}
        </Card>
      )}
    </>
  )
}

function Buttons({ trainer, drill }: Pick<ReviewCardProps, 'trainer' | 'drill'>) {
  const { t } = useTranslation()
  if (drill.result)
    return (
      <>
        <Button minH="11" variant="primary" onClick={trainer.next}>
          {trainer.nextLabel}
        </Button>
        <Button minH="11" onClick={trainer.retry}>
          {t('review.tryItAgain')}
        </Button>
      </>
    )
  return (
    <>
      {trainer.help && (
        <Button minH="11" onClick={trainer.help.run}>
          {trainer.help.action}
        </Button>
      )}
      <Button minH="11" variant="ghost" disabled={drill.checking} onClick={trainer.next}>
        {t('cards.later')}
      </Button>
    </>
  )
}

export function ReviewCard(props: ReviewCardProps) {
  const { t, i18n } = useTranslation()
  const { trainer, drill, item } = props
  const { taps, question } = trainer
  const learning = drill.queue === 'new' && !drill.result
  const cue = isFirstGameCue(drill.aside)
  const task = item.kind === 'win' && !drill.aside ? `${t('cards.welcomeBack')} ${question}` : question
  const note = learning && lessonNoteOf(item, i18n.language)
  if (trainer.correction) return <ShownMistake {...trainer.correction} />
  if (item.kind === 'check')
    return (
      <>
        <Source drill={drill} item={item} />
        <CheckAnswers card={trainer.check} nextLabel={trainer.nextLabel} onNext={trainer.next} />
      </>
    )
  if (item.kind === 'branch')
    return (
      <>
        <Source drill={drill} item={item} />
        <BranchAnswers quiz={trainer.which} nextLabel={trainer.nextLabel} onNext={trainer.next} />
      </>
    )
  return (
    <>
      <Source drill={drill} item={item} />
      {!drill.result && (
        <TaskText mt="3">
          <SquareText text={learning || cue ? trainer.instruction() : task} />
        </TaskText>
      )}
      {!drill.result && drill.aside && !cue && (
        <Result tone={drill.aside === 'fine' ? 'right' : 'none'} bg={drill.aside === 'fine' ? undefined : 'surface.2'} mt="3">
          {t(`cards.aside.${drill.aside}`)}
        </Result>
      )}
      {trainer.selected && <Muted mt="3">{t('cards.selected')}</Muted>}
      {!drill.result && drill.checking && <Muted mt="3">{t('app.checkingThatMove')}</Muted>}
      {item.kind === 'tap' && !drill.result && (
        <>
          <Found taps={taps} />
          {taps.miss && (
            <Result tone="wrong" mt="3">
              {taps.miss}
            </Result>
          )}
          <BoardPad />
        </>
      )}
      {note && (
        <Note mt="3">
          <Marks>{note}</Marks>
        </Note>
      )}
      {drill.result && <Answer {...props} />}
      {item.kind === 'mistake' && !item.mistake.trick && <OwnMistake item={item} drill={drill} mistakePreview={props.mistakePreview} />}
      <Wrap gap="2" align="center" mt="3" _narrow={{ order: '-1' }}>
        <Buttons trainer={trainer} drill={drill} />
      </Wrap>
    </>
  )
}
