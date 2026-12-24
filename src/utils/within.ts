export function within<T>(ms: number, work: Promise<T>): Promise<T | undefined> {
  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve(undefined), ms)
    work.then(resolve, (error) => {
      console.warn('went on without an answer', error)
      resolve(undefined)
    })
    void work.finally(() => clearTimeout(timer)).catch(() => undefined)
  })
}
