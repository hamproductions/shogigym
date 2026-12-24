import { Box } from 'styled-system/jsx'
import type { Trouble } from '@/app/hooks/useEngineTrouble'
import { Button } from '@/app/ui/Button'
import { Card } from '@/app/ui/Card'

export function TroubleCard({ trouble: { text, action, run } }: { trouble: Trouble }) {
  return (
    <Box flex="none" px="3" py="2">
      <Card role="status" display="flex" flexDirection="row" alignItems="center" gap="3" mt="0" py="2">
        <Box flex="1" minW="0" lineHeight="snug">
          {text}
        </Box>
        {run && (
          <Button variant="primary" flex="none" minH="11" onClick={run}>
            {action}
          </Button>
        )}
      </Card>
    </Box>
  )
}
