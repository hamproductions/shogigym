import { localStorageCollection } from '@/personal-sync/browser'
import type { Collection, RuleFor } from '@/personal-sync/types'
import { mergeDays, mergeReviews, mergeHistory, mergeLosses, bestWin, earlier, newest, byDate, mergeNotes } from './merging'
import { withPreferences } from './preferences'

const every = 10 * 60_000
const key = (name: string) => `joseki-practice:${name}:${name === 'srs' ? 'v2' : 'v1'}`
const list: RuleFor = (path) => (path.length === 0 ? 'set' : undefined)
const high: RuleFor = (path) => (path.length === 1 ? 'max' : undefined)
const fields =
  (...names: string[]): RuleFor =>
  (path) =>
    path.length === 1 && names.includes(path[0]) ? 'set' : undefined
const regular: RuleFor = () => undefined

function records(live: boolean, entries: Record<string, [string, RuleFor]>): Collection {
  const rules: Record<string, RuleFor> = {}
  const titles: Record<string, string> = {}
  for (const [name, [title, rule]] of Object.entries(entries)) {
    const id = key(name)
    rules[id] = rule
    titles[id] = title
  }
  return localStorageCollection({
    live,
    every,
    mark: live ? 'shogigym:live' : 'shogigym:progress',
    includes: (id) => Object.hasOwn(rules, id),
    rules,
    titles,
  })
}

const live = records(true, {
  srs: ['Review cards', (path) => (path.length === 1 ? mergeReviews : undefined)],
  daily: ['Daily practice', (path) => (path.length === 0 ? mergeDays : undefined)],
  'my-sheet': ['My study sheet', regular],
  'game-cards': ['Cards from my games', (path) => (path.length === 1 && path[0] === 'cards' ? newest(60) : undefined)],
  'good-moves': ['Good moves', (path) => (path.length === 1 && path[0] === 'moves' ? newest(50) : undefined)],
  'chapter-stars': ['Chapter stars', high],
  'piece-help': ['Piece movement practice', (path) => (path[0] === 'asked' && path.length === 2 ? 'max' : fields('clean', 'solved')(path))],
  'read-pieces': ['Reading piece names', (path) => (path[0] === 'rounds' ? 'max' : fields('read')(path))],
  'is-it-mate': ['Is it mate?', fields('seen')],
  sheets: ['Study sheet progress', (path) => (path.length === 2 && ['seen', 'known'].includes(path[0]) ? 'max' : fields('pinned')(path))],
})

const progress = records(false, {
  games: ['Saved games', (path) => (path.length === 0 ? byDate : undefined)],
  'my-names': ['My player names', list],
  'games-merged': ['Duplicate game cleanup', list],
  tsume: ['Checkmate puzzle progress', fields('solved', 'failed', 'found')],
  'tsume-history': ['Checkmate puzzle history', (path) => (path.length === 0 ? mergeHistory : undefined)],
  tesuji: ['Tactical puzzles', fields('solved', 'failed')],
  tactics: ['Tactics practice rounds', (path) => (path[0] === 'bestRound' ? 'max' : fields('clean', 'seen', 'owned')(path))],
  ladder: ['Learning milestones', (path) => (path.length === 1 ? earlier : undefined)],
  mistakes: ['Mistakes from my games', regular],
  'finished-chapters': ['Completed chapters', list],
  'notebook-seen': ['Notebook entries read', high],
  hints: ['Tips already seen', list],
  opened: ['Recently opened courses', list],
  'lesson-tasks': ['Lesson exercises', high],
  'quiz-replies': ['Replies seen in opening quizzes', (path) => (path.length === 2 ? 'max' : undefined)],
  'off-book-notes': ['Notes on other moves', (path) => (path.length === 0 ? mergeNotes : undefined)],
  opponents: [
    'Opponent results',
    (path) => {
      if (path.length !== 2) return
      if (path[0] === 'beaten') return bestWin
      if (path[0] === 'stars') return earlier
      if (path[0] === 'losses') return mergeLosses
    },
  ],
  level: ['Playing level', regular],
  'opening-chosen': ['Opening choice', regular],
  settings: ['Shared settings', regular],
})

export const collections = { live, progress: withPreferences(progress, key('settings')) }
