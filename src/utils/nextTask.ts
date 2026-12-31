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

export async function nextTask() {
  await nextTurn()
  await pressFirst()
}
