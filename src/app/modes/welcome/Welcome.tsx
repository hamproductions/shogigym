import { Suspense, lazy } from 'react'
import { styled } from 'styled-system/jsx'
import type { WelcomeProps } from './WelcomeCard'

const WelcomeCard = lazy(() => import('./WelcomeCard').then((m) => ({ default: m.WelcomeCard })))

const CardSpace = styled('div', { base: { flex: 'none', minH: '160px', m: '{spacing.3} {spacing.3} {spacing.1}' } })

export function Welcome(props: WelcomeProps) {
  return (
    <Suspense fallback={props.place === 'panel' ? <CardSpace /> : null}>
      <WelcomeCard {...props} />
    </Suspense>
  )
}
