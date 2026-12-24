import { useState, type ReactNode } from 'react'
import { styled } from 'styled-system/jsx'

export function Folded({ label, children }: { label: string; children: () => ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <styled.details data-spaced mt="3" onToggle={(event) => setOpen(event.currentTarget.open)}>
      <styled.summary minH="11" alignContent="center" cursor="pointer" color="fg.muted" fontSize="sm" fontWeight="medium">
        {label}
      </styled.summary>
      {open && children()}
    </styled.details>
  )
}
