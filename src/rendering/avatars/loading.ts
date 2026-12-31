import { VRMLoaderPlugin } from '@pixiv/three-vrm'
import type { GLTFParser } from 'three/examples/jsm/loaders/GLTFLoader.js'
import type { BufferGeometry } from 'three'
import { nextTask } from '@/utils/nextTask'

export function stagedVrm(parser: GLTFParser) {
  const geometries = parser.loadGeometries.bind(parser)
  parser.loadGeometries = async (primitives) => {
    const built: BufferGeometry[] = []
    for (const primitive of primitives) {
      await nextTask()
      built.push(...(await geometries([primitive])))
    }
    return built
  }
  const plugin = new VRMLoaderPlugin(parser)
  const mesh = plugin.loadMesh.bind(plugin)
  let pending = Promise.resolve()
  plugin.loadMesh = (index) => {
    const result = pending.then(async () => {
      await nextTask()
      return mesh(index)
    })
    pending = result.then(
      () => {},
      () => {},
    )
    return result
  }
  const stages = [
    plugin.metaPlugin,
    plugin.humanoidPlugin,
    plugin.expressionPlugin,
    plugin.lookAtPlugin,
    plugin.firstPersonPlugin,
    plugin.springBonePlugin,
    plugin.nodeConstraintPlugin,
    plugin.mtoonMaterialPlugin,
  ]
  for (const stage of stages) {
    const after = stage.afterRoot.bind(stage)
    stage.afterRoot = async (result) => {
      await nextTask()
      await after(result)
    }
  }
  return plugin
}
