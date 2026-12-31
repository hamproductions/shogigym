import { pressFirst } from './pressFirst'

const channel = typeof MessageChannel === 'undefined' ? null : new MessageChannel()
const waiting: (() => void)[] = []
if (channel) channel.port1.onmessage = () => waiting.shift()?.()

export const nextTurn = () =>
  new Promise<void>((resolve) => {
    if (!channel) return void setTimeout(resolve, 0)
    waiting.push(resolve)
    channel.port2.postMessage(null)
  })

export async function nextBackgroundTurn() {
  const scheduler = 'scheduler' in globalThis ? globalThis.scheduler : null
  if (typeof scheduler === 'object' && scheduler !== null && 'postTask' in scheduler && typeof scheduler.postTask === 'function')
    await scheduler.postTask(() => {}, { priority: 'background' })
  else await nextTurn()
}

export async function nextTask() {
  await nextBackgroundTurn()
  await pressFirst()
}
