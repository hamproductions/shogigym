import { startTransition, StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { HydratedRouter } from 'react-router/dom'
import { checkOnArrival } from './personal/visit'

async function start() {
  if (window.__afterAccount) {
    const leaving = await import('./personal/open')
      .then(async ({ account, direct }) => {
        const leaving = await account.open()
        if (!leaving && (!direct || direct.isConnected())) checkOnArrival(account.sync)
        return leaving
      })
      .catch(() => false)
    if (leaving) return
    window.__afterAccount()
    window.__startBoard?.()
  }
  startTransition(() => {
    hydrateRoot(
      document,
      <StrictMode>
        <HydratedRouter />
      </StrictMode>,
    )
  })
}

void start()
