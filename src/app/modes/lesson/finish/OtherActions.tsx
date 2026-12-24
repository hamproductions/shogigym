import { styled, Wrap } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import type { FinishAction } from './FinishCard'

export const ActionHint = styled('p', { base: { m: '{spacing.2} 0 0', color: 'fg.muted', fontSize: 'sm', lineHeight: 'normal' } })

export function OtherActions({ actions }: { actions: FinishAction[] }) {
  if (!actions.length) return null
  return (
    <>
      <Wrap gap="2" mt="3">
        {actions.map(({ label, run }) => (
          <Button key={label} minH="11" onClick={run}>
            {label}
          </Button>
        ))}
      </Wrap>
      {actions.map(
        ({ label, hint }) =>
          hint && (
            <ActionHint key={label}>
              {label}: {hint}
            </ActionHint>
          ),
      )}
    </>
  )
}
