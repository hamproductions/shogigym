import type { ReactNode } from 'react'
import type { JsxStyleProps } from 'styled-system/types'
import { Tabs as ParkTabs } from '@/components/ui'
import { cx } from './cx'
import { tabTriggerId } from './useTabPanel'

type TabsProps<T> = Omit<JsxStyleProps, 'css'> & {
  items: { id: T; label: ReactNode }[]
  value: T
  onChange: (id: T) => void
  panelId?: string
  label?: string
  className?: string
  children?: ReactNode
}

export function Tabs<T extends string>({ items, value, onChange, panelId, label, className, children, ...styles }: TabsProps<T>) {
  return (
    <ParkTabs.Root
      className={cx('app-tabs', className)}
      css={{
        '@container (max-width: 300px)': { flexWrap: 'wrap' },
        '.app-settings &, .app-panel-body &': { _phone: { '& [data-part=trigger]': { minH: '11' } } },
      }}
      {...styles}
      ids={panelId ? { content: () => panelId, trigger: (tab) => tabTriggerId(panelId, tab) } : undefined}
      value={value}
      onValueChange={(details) => onChange(details.value as T)}
    >
      <ParkTabs.List aria-label={label} css={{ '@container (max-width: 300px)': { flexWrap: 'wrap' } }}>
        {items.map((item) => (
          <ParkTabs.Trigger key={item.id} value={item.id}>
            {item.label}
          </ParkTabs.Trigger>
        ))}
      </ParkTabs.List>
      {children}
    </ParkTabs.Root>
  )
}
