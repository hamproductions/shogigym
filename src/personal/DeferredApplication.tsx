import { lazy, Suspense, type ComponentProps } from 'react'

const load = () => import('@/app/Application').then(({ Application }) => ({ default: Application }))
const early = typeof window !== 'undefined' && !window.__afterAccount && !window.__isolating ? load() : undefined
void early?.catch(() => undefined)
const AfterDownload = lazy(() => early ?? load())

export function Application(props: ComponentProps<typeof AfterDownload>) {
  return (
    <Suspense fallback={null}>
      <AfterDownload {...props} />
    </Suspense>
  )
}
