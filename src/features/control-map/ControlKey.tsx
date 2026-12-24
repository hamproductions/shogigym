import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Square } from 'tsshogi'
import { styled } from 'styled-system/jsx'
import { useSession } from '@/app/hooks/session'
import { Icon } from '@/app/icons'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import { sideMark, squareName } from '@/utils/notation'
import { otherSide, type Side } from '@/utils/shogi'
import { countSquare } from './verdict'

const Box = styled('div', {
  base: {
    display: 'flex',
    alignItems: 'center',
    gap: '2',
    maxW: '100%',
    py: '1',
    pl: '3',
    pr: '1',
    borderRadius: 'md',
    bg: 'overlay',
    color: 'fg.default',
    fontSize: 'sm',
    lineHeight: 'snug',
    boxShadow: 'inset 0 0 0 1px {colors.border.strong}, {shadows.md}',
    pointerEvents: 'auto',
  },
})

const Words = styled('div', { base: { flex: '1', minW: '0', display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: '3', rowGap: '0.5' } })

const Swatch = styled('i', {
  base: { display: 'inline-block', w: '3', h: '3', mr: '1.5', borderRadius: 'xs', verticalAlign: '-1px' },
  variants: { tone: { sente: { bg: '#1f7ae0' }, gote: { bg: '#d2402a' }, same: { bg: '#9a5ad0' } } },
})

function Part({ tone, children }: { tone: 'sente' | 'gote' | 'same'; children: ReactNode }) {
  return (
    <styled.span whiteSpace="nowrap">
      <Swatch tone={tone} />
      {children}
    </styled.span>
  )
}

export function ControlKey({ sidesKnown, onClose }: { sidesKnown: boolean; onClose: () => void }) {
  const { t } = useTranslation()
  const { sfen, peekFrom, selection, userSide, trial } = useSession()
  const you: Side = sidesKnown ? userSide : 'sente'
  const square = peekFrom ?? (selection?.from instanceof Square ? selection.from : null)
  const count = square && countSquare(sfen, square, you)
  const names = sidesKnown
    ? { you: t(count ? 'menus.you' : 'menus.youMore'), they: t(count ? 'menus.they' : 'menus.theyMore') }
    : { you: sideMark('sente'), they: sideMark('gote') }
  return (
    <Box role="status">
      <Words>
        {square && <b>{squareName(square)}</b>}
        <Part tone={you}>
          <Marks>{names.you}</Marks> {count?.you}
        </Part>
        <Part tone={otherSide(you)}>
          <Marks>{names.they}</Marks> {count?.they}
        </Part>
        {!count && <Part tone="same">{t('menus.same')}</Part>}
        {(count ? sidesKnown : !trial) && <span>{t(count ? `menus.verdict.${count.verdict}` : 'menus.tapSquare')}</span>}
      </Words>
      <Button variant="icon" size="sm" minW="44px" minH="44px" flex="none" onClick={onClose} aria-label={t('menus.controlOff')} title={t('menus.controlOff')}>
        <Icon name="close" size={16} />
      </Button>
    </Box>
  )
}
