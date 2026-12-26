import { useSyncExternalStore } from 'react'
import { Outlet } from 'react-router'
import { Application } from '@/personal/DeferredApplication'
import { useRouteParams } from '@/app/hooks/useRouteParams'
import { BootLook } from '@/boot/BootLook'

// Set while a first visit is about to reload into an isolated page; starting the app twice would double the loading work.
const subscribe = (start: () => void) => {
  let live = true
  void window.__isolating?.then(() => {
    window.__isolating = undefined
    if (live) start()
  })
  return () => {
    live = false
  }
}
const clientSnapshot = () => !window.__isolating
const serverSnapshot = () => false

export default function ApplicationLayout() {
  const params = useRouteParams()
  const ready = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot)
  return (
    <>
      <BootLook />
      {ready && <Application routeMode={params.mode} routeMain={params.main} />}
      <Outlet />
    </>
  )
}
