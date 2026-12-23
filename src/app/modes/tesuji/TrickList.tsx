import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { useSettings } from '@/appearance/settings'
import { Icon } from '@/app/icons'
import { allTricks, itemsOf, type Trick } from './firstTricks'
import { trickFilter } from './pick'
import { tactics } from './progress'

const Folded = styled('details', { base: { mt: '5', pt: '3', borderTop: '1px solid {colors.border}' } })

const Heading = styled('summary', {
  base: {
    display: 'flex',
    alignItems: 'center',
    minH: '11',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: 'sm',
    _focusVisible: { outline: '2px solid {colors.accent}' },
  },
})

const Row = styled('button', {
  base: {
    display: 'grid',
    gridTemplateColumns: '24px 1fr auto',
    alignItems: 'center',
    gap: '2',
    w: '100%',
    minH: '11',
    px: '2',
    borderRadius: 'md',
    textAlign: 'left',
    fontSize: 'sm',
    _hover: { bg: 'surface.2' },
    _focusVisible: { outline: '2px solid {colors.accent}', outlineOffset: '-2px' },
    '&[aria-current]': { bg: 'surface.2', boxShadow: 'inset 3px 0 0 {colors.accent}', fontWeight: 'bold' },
  },
})

const Badge = styled('span', {
  base: { display: 'grid', placeItems: 'center', w: '6', h: '6', borderRadius: '50%', fontSize: 'xs', fontVariantNumeric: 'tabular-nums' },
  variants: { owned: { true: { bg: 'success.soft', color: 'success' }, false: { boxShadow: 'inset 0 0 0 1px {colors.border}', color: 'fg.muted' } } },
})

export function TrickList({ current, open, onOpen }: { current?: Trick; open: boolean; onOpen: (filter: string) => void }) {
  const { t } = useTranslation()
  const { lang } = useSettings()
  const tricks = allTricks()
  if (!tricks.length) return null
  const { owned, clean } = tactics()
  return (
    <Folded open={open}>
      <Heading>{t('tactics.list.title', { owned: tricks.filter((trick) => owned.includes(trick.id)).length, total: tricks.length })}</Heading>
      <styled.ol listStyle="none" m="0" p="0">
        {tricks.map((trick, i) => {
          const items = itemsOf(trick)
          const mine = owned.includes(trick.id)
          const solved = items.filter((item) => clean.includes(item.id)).length
          return (
            <li key={trick.id}>
              <Row type="button" aria-current={trick === current ? 'step' : undefined} onClick={() => onOpen(trickFilter(trick.id))}>
                <Badge owned={mine} aria-hidden="true">
                  {mine ? <Icon name="check" size={14} /> : i + 1}
                </Badge>
                <span>{trick.name[lang]}</span>
                <styled.span color={mine ? 'success' : 'fg.muted'} fontSize="xs" fontWeight="regular" fontVariantNumeric="tabular-nums">
                  {mine ? t('tactics.list.owned') : t('tactics.list.progress', { solved, total: items.length })}
                </styled.span>
              </Row>
            </li>
          )
        })}
      </styled.ol>
    </Folded>
  )
}
