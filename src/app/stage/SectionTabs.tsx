import { useTranslation } from 'react-i18next'
import { useSession } from '@/app/hooks/session'
import { sectionOf } from '@/app/nav'
import type { Mode } from '@/app/types'
import { Segmented } from '@/app/ui/Segmented'
import { styled } from 'styled-system/jsx'

const Row = styled('div', {
  base: {
    flex: '1 0 100%',
    '& [data-part=item]': {
      flex: '1',
      justifyContent: 'center',
      minH: '36px',
      fontSize: 'sm',
      _compact: { minH: '40px' },
      _short: { flex: '1 0 auto', px: '1', fontSize: 'xs', whiteSpace: 'nowrap' },
    },
    '& [data-part=root]': { w: '100%' },
    _compact: {
      order: '-2',
      flex: 'none',
      m: 'var(--stage-gutter) var(--stage-gutter) 0',
      '&[data-in-heading]': {
        position: 'absolute',
        zIndex: 'hud',
        top: 'calc(var(--stage-gutter) + {spacing.2})',
        right: 'calc(var(--stage-gutter) + {spacing.2})',
        w: '52%',
        maxW: '240px',
        m: '0',
      },
      '&[data-in-heading] [data-part=item]': { minW: '0', px: 'min({spacing.2}, 8px)', fontSize: 'min({fontSizes.sm}, max(13px, 3.9vw))' },
      '[data-sheet-up] > &': { display: 'none' },
      '.app-stage[data-game-card] &': {
        '& [data-part=root]': { flexWrap: 'wrap' },
        '& [data-part=item]': { flex: '1 1 auto', minW: 'max-content', whiteSpace: 'nowrap' },
      },
    },
  },
})

export function SectionTabs({ onMode }: { onMode: (mode: Mode) => void }) {
  const { t } = useTranslation()
  const { mode, game } = useSession()
  const section = sectionOf(mode)
  if (section.modes.length < 2 || (mode === 'spar' && game.moves.length > 0)) return null
  return (
    <Row data-in-heading={mode === 'spar' || mode === 'view' || undefined}>
      <Segmented<Mode>
        size="small"
        label={t(`nav.${section.id}`)}
        value={mode}
        options={section.modes.map((id) => ({ v: id, t: t(id === 'spar' ? 'nav.vsAi' : id === 'view' ? 'nav.watch' : `modes.${id}.name`) }))}
        onChange={onMode}
      />
    </Row>
  )
}
