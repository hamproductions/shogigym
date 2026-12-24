import * as THREE from 'three'

function halved({ array, itemSize }: THREE.BufferAttribute | THREE.InterleavedBufferAttribute) {
  const out = new Uint16Array(array.length)
  const seen = new Float32Array(itemSize).fill(NaN)
  const kept = new Uint16Array(itemSize)
  for (let i = 0; i < array.length; i++) {
    const k = i % itemSize
    if (array[i] !== seen[k]) {
      seen[k] = array[i]
      kept[k] = THREE.DataUtils.toHalfFloat(array[i])
    }
    out[i] = kept[k]
  }
  return new THREE.Float16BufferAttribute(out, itemSize)
}

function compact(geometry: THREE.BufferGeometry) {
  const normal = geometry.getAttribute('normal')
  const small = new Int8Array(normal.count * 4)
  for (let i = 0; i < normal.count; i++) {
    small[i * 4] = Math.round(normal.getX(i) * 127)
    small[i * 4 + 1] = Math.round(normal.getY(i) * 127)
    small[i * 4 + 2] = Math.round(normal.getZ(i) * 127)
  }
  geometry.setAttribute('normal', new THREE.BufferAttribute(small, 4, true))
  for (const name of ['aTint', 'aMat']) geometry.setAttribute(name, halved(geometry.getAttribute(name)))
}

export function compactWhenShown(meshes: THREE.Mesh[]) {
  for (const mesh of meshes) {
    if (mesh.parent) compact(mesh.geometry)
    else mesh.addEventListener('added', () => compact(mesh.geometry))
  }
}
