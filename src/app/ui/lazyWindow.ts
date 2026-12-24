import { createElement, lazy, type FunctionComponent, type ReactNode } from 'react'

const retries = new Set<() => void>()

export function lazyWindow<T extends (props: never) => ReactNode>(load: () => Promise<{ default: T }>) {
  type Props = Parameters<T>[0]
  let missing = false
  const open = () =>
    lazy(async () => {
      try {
        return { default: (await load()).default as unknown as FunctionComponent<Props> }
      } catch (error) {
        missing = true
        throw error
      }
    })
  let Content = open()
  const retry = () => {
    if (!missing) return
    missing = false
    Content = open()
  }
  retries.add(retry)
  return function LazyWindow(props: Props) {
    return createElement(Content as FunctionComponent<Props>, props)
  }
}

export const forgetFailedWindows = () => retries.forEach((retry) => retry())
