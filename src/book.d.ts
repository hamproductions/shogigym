declare module 'virtual:lesson-intros' {
  import type { LessonEntry } from '@/utils/catalog'
  const intros: Record<string, Pick<LessonEntry, 'intro' | 'references'>>
  export default intros
}

declare module 'virtual:opening-book' {
  import type { BookNode } from '@/utils/model'
  export const marks: string[]
  export const shards: (() => Promise<[string, BookNode, boolean][]>)[]
}
