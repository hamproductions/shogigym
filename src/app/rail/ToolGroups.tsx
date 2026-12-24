import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { ToolButton } from './ToolButton'
import type { ToolGroup } from './useRailTools'

const Group = styled('div', {
  base: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5',
    '&:not(:first-child)': { mt: '1', pt: '1', borderTop: '1px solid {colors.border}' },
  },
})

const NAMES = { games: 'shell.menuGames', view: 'shell.menuView', other: 'shell.menuOther' } as const

export function ToolGroups({ groups }: { groups: ToolGroup[] }) {
  const { t } = useTranslation()
  return groups.map(({ id, tools }) => (
    <Group key={id} role="group" aria-label={id === 'first' ? undefined : t(NAMES[id])}>
      {id !== 'first' && (
        <styled.span p="{spacing.1.5} {spacing.3} {spacing.0.5}" color="fg.muted" fontSize="2xs" fontWeight="bold" aria-hidden="true">
          {t(NAMES[id])}
        </styled.span>
      )}
      {tools.map((tool) => (
        <ToolButton key={tool.id} tool={tool} kind="menu" />
      ))}
    </Group>
  ))
}
