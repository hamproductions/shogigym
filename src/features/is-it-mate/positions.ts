export type Check = { id: string; sfen: string }

let checks: Check[] = []
let loading: Promise<Check[]> | null = null

export function loadChecks() {
  if (!loading) {
    loading = import('@/data/is-it-mate.json').then((module) => (checks = module.default))
    loading.catch(() => (loading = null))
  }
  return loading
}

export const allChecks = () => checks

export const checkById = (id: string) => checks.find((check) => check.id === id)
