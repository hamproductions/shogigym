import { Suspense, lazy } from 'react'
import { useNavigate } from 'react-router'
import { ShellBase } from '@/app/layout.styles'
import { metaTags, pageMeta } from './meta'
import type { Route } from './+types/viewer'

const PieceViewer = lazy(() => import('@/features/piece-viewer/PieceViewer').then((m) => ({ default: m.PieceViewer })))

export function meta({ location }: Route.MetaArgs) {
  const { title, description } = pageMeta('viewer', undefined)
  return metaTags(title, description, location.pathname)
}

export async function clientLoader() {
  return null
}

export function HydrateFallback() {
  return null
}

export default function ViewerRoute() {
  const navigate = useNavigate()
  return (
    <ShellBase className="app-shell">
      <Suspense fallback={null}>
        <PieceViewer page onClose={() => navigate('/')} />
      </Suspense>
    </ShellBase>
  )
}
