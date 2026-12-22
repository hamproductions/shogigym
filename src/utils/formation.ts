import { Color, type ImmutablePosition } from 'tsshogi'
import ENGLISH from '@/data/formation-names-en.json'
import { currentFormation, finalizeFormationTags, formationTagsAt, type DetectionPreset, type DetectionResult } from './formationTags'

export const QUIET_NAMES = ['居玉', '居飛車']

type FormationHistory = { sfens: string[]; moves: string[]; cursor: number; detectionPreset?: DetectionPreset }

export function formationOf(position: ImmutablePosition, color: Color, history?: FormationHistory) {
  const tags = history ? formationTagsAt(history.sfens, history.moves, history.cursor, history.detectionPreset)[color === Color.BLACK ? 0 : 1] : undefined
  return currentFormation(position, color, tags, history?.cursor)
}

export function formationMoveTags(sfens: string[], moves: string[], preset?: DetectionPreset, result?: DetectionResult) {
  const annotations = formationTagsAt(sfens, moves, moves.length, preset).map((tags) => tags.filter((tag) => tag.annotation !== false))
  if (result) {
    const final = finalizeFormationTags(sfens, moves, { ...preset, ...result })
    final.forEach((tags, side) => {
      for (const tag of tags) {
        if (tag.annotation !== false && !annotations[side].some((existing) => existing.name === tag.name && existing.ply === tag.ply))
          annotations[side].push(tag)
      }
    })
  }
  return annotations
}

const NAMES = ENGLISH as Record<string, string>

export function familiarName(name: string, lang: string): string | null {
  if (lang === 'ja') return name
  const [known] = Object.keys(NAMES)
    .filter((part) => name.includes(part))
    .sort((a, b) => b.length - a.length)
  return known ? NAMES[known] : null
}

export const formationName = (name: string, lang: string) => (lang === 'ja' ? name : (NAMES[name] ?? name))
