import { useEffect } from 'react'

export async function clientLoader() {
  return null
}

export function HydrateFallback() {
  return null
}

export default function LookRoute() {
  useEffect(() => {
    if (import.meta.env.DEV) void import('@/dev/LookBuild').then(({ buildLook }) => Object.assign(window, { buildLook }))
  }, [])
  return null
}
