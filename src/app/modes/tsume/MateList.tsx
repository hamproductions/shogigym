import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { Stars } from '@/app/modes/lesson/finish/Stars'
import { isFinished, isMixed, MATE_GROUPS } from './firstMates'
import { foundMates } from './problems'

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
    gridTemplateColumns: '1fr auto 24px',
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

export function MateList({ current, onOpen }: { current?: string; onOpen: (group: string) => void }) {
  const { t } = useTranslation()
  const found = foundMates()
  const finished = MATE_GROUPS.filter((group) => isFinished(group, found))
  return (
    <Folded open={!!current}>
      <Heading>{t('mates.list', { done: finished.length, total: MATE_GROUPS.length })}</Heading>
      <styled.ol listStyle="none" m="0" p="0">
        {MATE_GROUPS.map((group) => {
          const count = group.puzzles.filter(({ id }) => found.has(id)).length
          return (
            <li key={group.id}>
              <Row type="button" aria-current={group.id === current ? 'step' : undefined} onClick={() => onOpen(group.id)}>
                <span>{t(`mates.name.${group.id}`)}</span>
                <styled.span color="fg.muted" fontSize="xs" fontWeight="regular" fontVariantNumeric="tabular-nums">
                  {t('mates.count', { count, total: group.puzzles.length })}
                </styled.span>
                {finished.includes(group) && !isMixed(group.id) ? (
                  <Stars count={1} total={1} size="sm" still label={t('sheets.star')} />
                ) : (
                  <styled.span color="success" fontWeight="bold" textAlign="center">
                    {finished.includes(group) && '✓'}
                  </styled.span>
                )}
              </Row>
            </li>
          )
        })}
      </styled.ol>
    </Folded>
  )
}
