import { styled } from 'styled-system/jsx'
import { WindowGuard } from '@/app/ui/WindowGuard'
import { lazyWindow } from '@/app/ui/lazyWindow'
import type { WelcomeProps } from './WelcomeCard'

const WelcomeCard = lazyWindow(() => import('./WelcomeCard').then((m) => ({ default: m.WelcomeCard })))

const CardSpace = styled('div', { base: { flex: 'none', minH: '160px', m: '{spacing.3} {spacing.3} {spacing.1}' } })

export function Welcome(props: WelcomeProps) {
  return (
    <WindowGuard fallback={props.place === 'panel' ? <CardSpace /> : null} onClose={props.onClose}>
      <WelcomeCard {...props} />
    </WindowGuard>
  )
}
