import { Icon } from '@/app/icons'
import { RailButton, RailLabel } from './rail.styles'
import type { RailTool } from './useRailTools'

export function ToolButton({ tool, kind }: { tool: RailTool; kind?: 'bar' | 'menu' }) {
  return (
    <RailButton
      kind={kind}
      className="app-rail-btn"
      data-tool={tool.id}
      data-on={tool.on || undefined}
      onClick={tool.run}
      disabled={tool.disabled}
      title={tool.title ?? tool.label}
      aria-label={tool.label}
      aria-pressed={tool.pressed}
    >
      <Icon name={tool.icon} size={22} />
      <RailLabel kind={kind} className={tool.labelClass}>
        {tool.label}
      </RailLabel>
    </RailButton>
  )
}
