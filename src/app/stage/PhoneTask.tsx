import { styled } from 'styled-system/jsx'
import { SquareText } from '@/app/modes/lesson/SquareText'
import { Marks } from '@/app/ui/SideMark'
import { Icon } from '@/app/icons'

const STRIP_HEIGHT = 'calc(2em * {lineHeights.tight} + 2 * {spacing.2.5})'
const STRIP_MARGIN = '{spacing.1.5} {spacing.2} {spacing.0.5}'

export type Task = {
  text: string
  action?: string
  run?: () => void
  quiet?: boolean
  linked?: boolean
  alternative?: string
  explanation?: string
  shortAction?: 'think' | 'next' | 'report'
}

export const HintPlace = styled('div', {
  base: {
    display: 'none',
    _compact: {
      order: '4',
      flex: 'none',
      display: 'grid',
      alignItems: 'center',
      justifyItems: 'center',
      minH: STRIP_HEIGHT,
      m: STRIP_MARGIN,
      fontSize: 'sm',
      _empty: { display: 'none' },
    },
    '.app-shell[data-fs] &, .app-shell[data-drawer-open] &': { display: 'none' },
    '.app-shell[data-covered] &': { visibility: 'hidden' },
  },
})

export const CoachSpace = styled('div', {
  base: {
    display: 'none',
    fontSize: 'sm',
    _compact: {
      order: '4',
      flex: 'none',
      display: 'block',
      h: STRIP_HEIGHT,
      m: STRIP_MARGIN,
      '.app-shell[data-room] &': {
        display: 'flex',
        alignItems: 'center',
        alignSelf: 'flex-start',
        px: '3',
        borderRadius: 'lg',
        bg: 'overlay',
        boxShadow: 'inset 0 0 0 1px {colors.border}',
        _empty: { bg: 'transparent', boxShadow: 'none' },
      },
    },
    '.app-shell[data-fs] &, .app-shell[data-drawer-open] &, .app-hint-place:not(:empty) ~ &': { display: 'none' },
  },
})

const Strip = styled('div', {
  base: {
    display: 'none',
    '.app-shell[data-fs] &, .app-hint-place:not(:empty) ~ &': { display: 'none' },
    '.app-shell[data-covered] &': { visibility: 'hidden' },
    _compact: {
      order: '4',
      flex: 'none',
      display: 'flex',
      alignItems: 'center',
      gap: '2.5',
      h: STRIP_HEIGHT,
      m: STRIP_MARGIN,
      p: '{spacing.2.5} {spacing.3}',
      borderRadius: 'lg',
      bg: 'overlay',
      color: 'fg.default',
      fontSize: 'sm',
      lineHeight: 'tight',
      textAlign: 'left',
      boxShadow: 'inset 0 0 0 1px {colors.border}',
      '&[data-coaching]': {
        flexWrap: 'wrap',
        rowGap: '1',
        h: 'auto',
        minH: STRIP_HEIGHT,
        py: '1',
        '& > span': { minW: 'min(100%, 11em)', maxH: 'none', overflow: 'visible', overflowWrap: 'anywhere' },
        '& > b': { ml: 'auto' },
      },
      '.app-stage[data-game-card] &': {
        flexWrap: 'wrap',
        h: 'auto',
        minH: STRIP_HEIGHT,
        py: '1',
        columnGap: '2',
        rowGap: '1',
        '& > span': { minW: 'min(100%, 10rem)', maxH: 'none', overflow: 'visible', overflowWrap: 'anywhere', lineHeight: 'normal' },
        '& > button': { alignSelf: 'center', my: '0', ml: 'auto', minH: '44px', pl: '0' },
      },
      '.app-stage[data-position-card] &': {
        h: 'calc(3em * {lineHeights.normal} + 2 * {spacing.1})',
        flexWrap: 'nowrap',
        containerName: 'review',
        containerType: 'inline-size',
        '& > span': { minW: '0', maxH: '100%', overflowY: 'auto' },
      },
    },
  },
})

const Label = styled('b', {
  base: { flex: 'none', p: '{spacing.1.5} {spacing.2.5}', borderRadius: 'md', fontSize: 'xs' },
  variants: { quiet: { true: { bg: 'surface.3', color: 'fg.default' }, false: { bg: 'accent', color: 'accent.contrast' } } },
})

const HelpButton = styled('button', {
  base: {
    alignSelf: 'stretch',
    flex: 'none',
    display: 'grid',
    placeItems: 'center',
    minW: '11',
    my: '-2.5',
    mr: '-3',
    pl: '1',
    pr: '3',
    lineHeight: 'tight',
    '@container review (max-width: 17rem)': {
      '&[data-short]': { minW: '44px', mr: '0', px: '0', '& b': { display: 'none' }, '& > span': { display: 'grid' } },
    },
  },
})

/** The one line under the board on a phone. A quiet task is only read: its help is a button of its own, so that a tap on the words gives nothing away. */
export function PhoneTask({ task: { text, action, run, quiet = false, linked, alternative, explanation, shortAction } }: { task: Task }) {
  const words = (
    <styled.span
      key={explanation}
      tabIndex={shortAction || explanation ? 0 : undefined}
      flex="1"
      minW="0"
      maxH="calc(2em * {lineHeights.tight})"
      overflowY="auto"
    >
      {linked ? <SquareText text={text} /> : <Marks>{text}</Marks>}
      {explanation && (
        <>
          {text && ' '}
          <SquareText text={explanation} />
        </>
      )}
      {alternative && <Marks>{` ${alternative}`}</Marks>}
    </styled.span>
  )
  if (!quiet && run)
    return (
      <Strip as="button" className="app-phone-task" onClick={run} data-coaching={linked || undefined}>
        {words}
        {action && <Label quiet={false}>{action} ›</Label>}
      </Strip>
    )
  return (
    <Strip className="app-phone-task" data-coaching={(linked && !quiet) || undefined}>
      {words}
      {action && run && (
        <HelpButton type="button" onClick={run} aria-label={shortAction && action} title={shortAction && action} data-short={shortAction}>
          <Label quiet>{action} ›</Label>
          {shortAction && (
            <styled.span display="none" placeItems="center" w="44px" h="44px" borderRadius="md" bg="surface.3">
              <Icon name={shortAction} size={20} />
            </styled.span>
          )}
        </HelpButton>
      )}
    </Strip>
  )
}
