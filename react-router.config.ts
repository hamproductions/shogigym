import type { Config } from '@react-router/dev/config'
import { basePath } from './scripts/build-target.ts'
import { mainStrategies } from './src/data/matchups.ts'
import { MODE_SLUGS, NOT_FOUND_PATH } from './src/routes/paths.ts'

// PRERENDER=full renders every route; min renders only '/'. Previews default to min, production to full.
const prerender = process.env.PRERENDER ?? (process.env.PREVIEW ? 'min' : 'full')

export default {
  appDirectory: 'src',
  ssr: false,
  basename: basePath,
  prerender:
    prerender === 'full'
      ? ['/', NOT_FOUND_PATH, '/taikyoku', '/viewer', '/camera-send', ...MODE_SLUGS.map((m) => `/${m}`), ...mainStrategies().map((s) => `/openings/${s.id}`)]
      : ['/', NOT_FOUND_PATH, '/camera-send'],
} satisfies Config
