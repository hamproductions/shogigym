import type { FlowNode } from '../../src/features/sheets/types'
import type { Report } from './sheet-board'

const KINDS = ['start', 'question', 'do', 'stop']

export function checkFlow(start: string, nodes: FlowNode[], where: string, report: Report) {
  const byId = new Map(nodes.map((node) => [node.id, node]))
  const place = (id: string) => `${where}.nodes[${nodes.findIndex((node) => node.id === id)}]`
  if (byId.size !== nodes.length) report.error(`${where}.nodes`, 'two nodes share an id')
  if (!byId.has(start)) return report.error(`${where}.start`, `no node "${start}"`)
  for (const node of nodes) {
    if (!KINDS.includes(node.kind)) report.error(`${place(node.id)}.kind`, `"${node.kind}" is not one of ${KINDS.join(', ')}`)
    if (!Array.isArray(node.next)) return report.error(`${place(node.id)}.next`, 'must be a list, [] at the end')
    for (const { to } of node.next) if (!byId.has(to)) return report.error(`${place(node.id)}.next`, `no node "${to}"`)
    if (!node.next.length && node.kind !== 'do' && node.kind !== 'stop')
      report.error(`${place(node.id)}.next`, `the path ends in a ${node.kind}; end it in a do or stop node`)
    if (node.kind === 'question' && node.next.length < 2) report.error(`${place(node.id)}.next`, 'a question needs at least two answers')
    if (node.kind === 'stop' && node.next.length) report.error(`${place(node.id)}.next`, 'a stop node leads nowhere')
    if (node.next.length > 1 && node.next.some(({ label }) => !label)) report.error(`${place(node.id)}.next`, 'every branch needs a label')
  }
  const done = new Set<string>()
  const walk = (id: string, path: string[]) => {
    if (path.includes(id)) return report.error(`${place(id)}.next`, `the path runs in a circle: ${[...path.slice(path.indexOf(id)), id].join(' > ')}`)
    if (done.has(id)) return
    byId.get(id)!.next.forEach(({ to }) => walk(to, [...path, id]))
    done.add(id)
  }
  walk(start, [])
  for (const { id } of nodes) if (!done.has(id)) report.error(place(id), `"${id}" cannot be reached from "${start}"`)
}
