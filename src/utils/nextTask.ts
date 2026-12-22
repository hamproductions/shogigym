const channel = typeof MessageChannel === 'undefined' ? null : new MessageChannel()
const waiting: (() => void)[] = []
if (channel) channel.port1.onmessage = () => waiting.shift()?.()

export const nextTask = () =>
  new Promise<void>((resolve) => {
    if (!channel) return void setTimeout(resolve, 0)
    waiting.push(resolve)
    channel.port2.postMessage(null)
  })
