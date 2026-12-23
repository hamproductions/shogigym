import type { Matrix4 } from 'three'

export function createRecorder() {
  const states = new WeakMap<object, number[]>()
  const ids = new WeakMap<object, number>()
  let nextId = 0
  let state: number[] = []
  let at = 0
  let differs = false
  const put = (value: number) => {
    if (state[at] !== value) {
      state[at] = value
      differs = true
    }
    at++
  }
  return {
    put,
    putAll: (values: ArrayLike<number>) => {
      for (let i = 0; i < values.length; i++) put(values[i])
    },
    putMatrix: ({ elements }: Matrix4) => {
      for (let i = 0; i < 16; i++) put(Math.fround(elements[i]))
    },
    idOf: (value: object | null | undefined) => {
      if (!value) return -1
      let id = ids.get(value)
      if (id === undefined) ids.set(value, (id = nextId++))
      return id
    },
    begin: (key: object) => {
      let saved = states.get(key)
      if (!saved) states.set(key, (saved = []))
      state = saved
      at = 0
      differs = false
    },
    end: () => {
      if (state.length !== at) {
        state.length = at
        differs = true
      }
      return differs
    },
  }
}
