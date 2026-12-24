import { openEngine } from '../lessons/engine.mjs'

export async function searcher(parseInfo, model) {
  const { post, send } = await openEngine({ model })
  return async (sfen, multipv, movetime) => {
    const lines = new Map()
    let bestmove = ''
    post(`setoption name MultiPV value ${multipv}`)
    post(`position sfen ${sfen}`)
    await send(`go movetime ${movetime}`, 'bestmove', (line) => {
      const info = parseInfo(line)
      if (info) lines.set(info.multipv, info)
      if (line.startsWith('bestmove')) bestmove = line.split(' ')[1]
    })
    return { bestmove, candidates: [...lines.values()].sort((a, b) => a.multipv - b.multipv) }
  }
}
