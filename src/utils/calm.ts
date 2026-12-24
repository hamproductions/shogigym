let query: MediaQueryList | null = null

export const calm = () => {
  if (typeof matchMedia !== 'function') return false
  query ??= matchMedia('(prefers-reduced-motion: reduce)')
  return query.matches
}
