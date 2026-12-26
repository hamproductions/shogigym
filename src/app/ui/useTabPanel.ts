import { useId } from 'react'

export const tabTriggerId = (id: string, value: string) => `${id}-tab-${value}`

export function useTabPanel(value: string) {
  const id = useId()
  return { id, role: 'tabpanel', tabIndex: 0, 'aria-labelledby': tabTriggerId(id, value) } as const
}
