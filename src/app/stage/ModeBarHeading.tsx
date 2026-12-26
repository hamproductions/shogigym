import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { spellMarks } from '@/utils/notation'
import { useGlide } from '@/app/hooks/useGlide'
import { FlipMarks, SideMark } from '@/app/ui/SideMark'
import type { TurnWords } from '@/app/modes/spar/outcome'

export function ModeBarHeading({
  seal,
  title,
  instruction,
  note,
  ply,
  lastMove,
  turn,
  turnWords,
  aim,
  flipped,
  busy,
  wideMove,
  turnCompactOnly,
  taskBelow,
  tabsBeside,
  whole,
}: {
  seal: ReactNode
  title: string
  instruction: string
  note?: ReactNode
  ply: string
  lastMove?: string
  turn: 'sente' | 'gote' | null
  turnWords?: TurnWords | null
  aim?: boolean
  flipped?: boolean
  busy?: boolean
  wideMove?: boolean
  turnCompactOnly?: boolean
  taskBelow?: boolean
  tabsBeside?: boolean
  whole?: boolean
}) {
  const { t, i18n } = useTranslation()
  const [before, after] = t('app.toMove', { side: '\u0001' }).split('\u0001')
  return (
    <styled.div
      className="app-modebar-heading"
      data-task-below={taskBelow || undefined}
      data-tabs={tabsBeside ? (lastMove ? 'move' : 'title') : undefined}
      display="contents"
      css={{ '[data-in-panel] > &': { w: '100%', minW: '0', display: 'flex', alignItems: 'center', gap: '2.5' } }}
      _compact={{
        order: '-1',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        m: 'var(--stage-gutter) var(--stage-gutter) 0',
        minH: '3.5rem',
        py: '4px',
        px: '8px',
        borderRadius: 'xl',
        bg: 'overlay',
        boxShadow: 'inset 0 0 0 1px {colors.border}',
        '[data-sheet-up] &': { display: 'none' },
        '&[data-task-below]': { display: 'none' },
        '&[data-tabs]': { pr: 'calc(min(52%, 240px) + {spacing.4})' },
      }}
    >
      <styled.span
        flex="none"
        display="grid"
        placeItems="center"
        minW="48px"
        h="48px"
        p="0 {spacing.2}"
        borderRadius="md"
        bg="var(--mode, {colors.accent})"
        color="mode.ink"
        fontFamily="mincho"
        fontWeight="heavy"
        fontSize="lg"
        letterSpacing="seal"
        _compact={{ minW: '40px', h: '40px', p: '0 8px', fontSize: '17px' }}
        _short={{ display: 'none' }}
        css={{ '[data-in-panel] &': { minW: '36px', h: '36px', fontSize: 'md' } }}
      >
        {seal}
      </styled.span>
      <styled.span
        flex="1"
        minW="0"
        display="flex"
        flexDirection="column"
        _compact={{ flex: '1 1 0', '[data-tabs=move] > &': { position: 'absolute', w: '1px', h: '1px', overflow: 'hidden', clipPath: 'inset(50%)' } }}
      >
        <styled.h1
          m="0"
          overflow="hidden"
          textOverflow="ellipsis"
          whiteSpace="nowrap"
          fontFamily="mincho"
          fontWeight="heavy"
          fontSize="lg"
          lineHeight="snug"
          _compact={{
            display: 'block',
            fontSize: 'min({fontSizes.sm}, max(13px, 3.9vw))',
            '&[data-aim]': {
              display: '-webkit-box',
              fontSize: 'min({fontSizes.xs}, max(12px, 3.6vw))',
              lineHeight: 'tight',
              whiteSpace: 'normal',
              lineClamp: '2',
            },
          }}
          _short={{ fontSize: 'md' }}
          css={{ '[data-in-panel] &': { fontSize: 'md', whiteSpace: 'normal', lineClamp: '2' } }}
          data-aim={aim || undefined}
        >
          <FlipMarks flipped={flipped}>{title}</FlipMarks>
        </styled.h1>
        {turnWords && (
          <styled.b
            display="none"
            minW="120px"
            fontSize="min({fontSizes.sm}, max(13px, 6vw))"
            lineHeight="snug"
            color={turnWords.bright ? 'highlight' : 'fg.muted'}
            wordBreak="keep-all"
            textWrap="balance"
            _compact={{ display: 'block', '[data-tabs] &': { minW: '90px', wordBreak: 'normal' } }}
          >
            {turnWords.text}
          </styled.b>
        )}
        <styled.span
          overflow="hidden"
          textOverflow="ellipsis"
          whiteSpace="nowrap"
          color="fg.muted"
          fontSize="sm"
          _compact={{ display: 'none' }}
          _short={{ display: 'none' }}
          css={{
            '&[data-told]': {
              '[data-in-panel] &': { whiteSpace: 'normal', lineHeight: 'snug', lineClamp: '2', minH: 'calc(2em * {lineHeights.snug})', _short: { minH: '0' } },
            },
            '&[data-told][data-whole]': { '[data-in-panel] &': { lineClamp: '5' } },
          }}
          data-told={(!note && !!instruction) || undefined}
          data-whole={whole || undefined}
          aria-busy={busy}
        >
          {note ?? <FlipMarks flipped={flipped}>{instruction}</FlipMarks>}
        </styled.span>
      </styled.span>
      <styled.span
        className="app-lastmove"
        flex="none"
        w={wideMove ? 'max-content' : '9em'}
        maxW={wideMove ? '50%' : undefined}
        display="flex"
        flexDirection="column"
        alignItems="flex-end"
        lineHeight="tight"
        _compact={{
          gap: '0',
          w: wideMove ? 'max-content' : 'min(8em, max(128px, 30vw))',
          ml: 'auto',
          '[data-tabs=move] > &': { ml: '0', alignItems: 'flex-start' },
          '[data-tabs=title] > &': { visibility: 'hidden', w: '0', ml: '0', overflow: 'hidden', whiteSpace: 'nowrap' },
        }}
        css={{ '[data-in-panel] &': { w: 'auto', maxW: '45%', '&[data-spare]': { display: 'none' } } }}
        data-spare={(whole && taskBelow) || undefined}
      >
        <styled.span
          color="fg.muted"
          fontSize="2xs"
          visibility={lastMove || !turnCompactOnly ? undefined : 'hidden'}
          _compact={{ display: 'block', fontSize: 'min({fontSizes.2xs}, max(11px, 3.6vw))' }}
          _short={{ display: 'none' }}
        >
          {ply}
        </styled.span>
        <styled.strong
          maxW="100%"
          overflow={wideMove ? 'visible' : 'hidden'}
          textOverflow={wideMove ? 'clip' : 'ellipsis'}
          whiteSpace={wideMove ? 'normal' : 'nowrap'}
          textAlign={wideMove ? 'right' : undefined}
          overflowWrap={wideMove ? 'anywhere' : undefined}
          fontFamily="mincho"
          fontWeight="heavy"
          fontSize="xl"
          color="highlight"
          _compact={{ fontSize: 'min({fontSizes.md}, max(15px, 5vw))' }}
          _short={{ fontSize: 'md' }}
          title={lastMove && spellMarks(lastMove, i18n.language)}
        >
          {lastMove ? <FlipMarks flipped={flipped}>{lastMove}</FlipMarks> : '\u00a0'}
        </styled.strong>
        <styled.span
          color="fg.muted"
          fontSize="xs"
          visibility={turnCompactOnly ? 'hidden' : undefined}
          _compact={{ display: 'block', visibility: turnWords ? 'hidden' : 'visible' }}
          _short={{ display: 'none' }}
        >
          {turn && (
            <>
              {before}
              <SideMark side={turn} flipped={flipped} />
              {after}
            </>
          )}
        </styled.span>
      </styled.span>
    </styled.div>
  )
}

export function EvalChip({ rate, barShown, flipped }: { rate: number; barShown: boolean; flipped?: boolean }) {
  const { t, i18n } = useTranslation()
  const share = flipped ? 1 - rate : rate
  const fill = useGlide<HTMLSpanElement>('width', share * 100)
  return (
    <styled.span
      display="inline-flex"
      alignItems="center"
      gap="2"
      p="{spacing.1} {spacing.2.5}"
      borderRadius="md"
      bg="surface.2"
      fontSize="sm"
      whiteSpace="nowrap"
      _compact={{
        order: '3',
        flex: '1',
        h: '28px',
        p: '{spacing.1} {spacing.2}',
        '&[data-bar]': { display: 'inline-flex' },
        '[data-sheet-up] &': { h: '6px', p: '0', borderRadius: '0', '& > :not([data-meter])': { display: 'none' } },
      }}
      css={{ '&[data-bar]': { display: 'none' } }}
      data-bar={barShown || undefined}
      title={spellMarks(t('app.winChance', { value: Math.round(rate * 100), value2: 100 - Math.round(rate * 100) }), i18n.language)}
    >
      <styled.span color="fg.muted" fontSize="xs" _compact={{ display: 'inline' }}>
        {t('app.winChanceShort')}
      </styled.span>
      <styled.span
        data-meter
        position="relative"
        w="160px"
        h="14px"
        borderRadius="full"
        bg="meter.track"
        overflow="hidden"
        _compact={{ flex: '1', w: 'auto', h: '12px', '[data-sheet-up] &': { h: '6px', borderRadius: '0' } }}
      >
        <styled.span ref={fill} position="absolute" inset="0 auto 0 0" bg="meter.fill" style={{ width: `${share * 100}%` }} />
      </styled.span>
      <styled.b minW="56px" fontSize="md" fontVariantNumeric="tabular-nums" _compact={{ minW: '0' }}>
        <SideMark side={flipped ? 'gote' : 'sente'} flipped={flipped} /> {Math.round(share * 100)}%
      </styled.b>
    </styled.span>
  )
}
