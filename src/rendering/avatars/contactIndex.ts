import * as THREE from 'three'

type Disc = { now: THREE.Vector3 }
type Node<T> = { box: THREE.Box3 } & ({ discs: T[] } | { left: Node<T>; right: Node<T> })

export function contactIndex<T extends Disc>(discs: T[]) {
  let root: Node<T> | null = null
  const found: T[] = []
  const span = new THREE.Vector3()

  const build = (items: T[]): Node<T> => {
    const box = new THREE.Box3()
    for (const disc of items) box.expandByPoint(disc.now)
    if (items.length <= 8) return { box, discs: items }
    box.getSize(span)
    const axis = span.x > span.y && span.x > span.z ? 'x' : span.y > span.z ? 'y' : 'z'
    items.sort((a, b) => a.now[axis] - b.now[axis])
    const middle = items.length >> 1
    return { box, left: build(items.slice(0, middle)), right: build(items.slice(middle)) }
  }

  const refit = (node: Node<T>) => {
    node.box.makeEmpty()
    if ('discs' in node) for (const disc of node.discs) node.box.expandByPoint(disc.now)
    else {
      refit(node.left)
      refit(node.right)
      node.box.copy(node.left.box).union(node.right.box)
    }
  }

  const refresh = () => {
    if (!root) root = build(discs.slice())
    else refit(root)
  }

  const near = (at: THREE.Vector3, radius: number) => {
    found.length = 0
    const visit = (node: Node<T>) => {
      if (node.box.distanceToPoint(at) > radius) return
      if ('discs' in node) found.push(...node.discs)
      else {
        visit(node.left)
        visit(node.right)
      }
    }
    if (root) visit(root)
    return found
  }

  return { refresh, near }
}
