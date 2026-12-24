import { Color, type ImmutablePosition } from 'tsshogi'
import ENGLISH from '@/data/formation-names-en.json'
import { currentFormation, finalizeFormationTags, formationTagsAt, type DetectionPreset, type DetectionResult } from './formationTags'

export const QUIET_NAMES = ['居玉', '居飛車']

type FormationHistory = { sfens: string[]; moves: string[]; cursor: number; detectionPreset?: DetectionPreset }

export function formationOf(position: ImmutablePosition, color: Color, history?: FormationHistory) {
  const tags = history ? formationTagsAt(history.sfens, history.moves, history.cursor, history.detectionPreset)[color === Color.BLACK ? 0 : 1] : undefined
  const found = currentFormation(position, color, tags, history?.cursor)
  return found.strategy === '右玉' ? { ...found, strategy: null } : found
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

const REPEATS_THE_MOVE = /^(初手▲|2手目△)/

export const wideSquares = (name: string) => name.replace(/[1-9](?=[一二三四五六七八九筋])/g, (digit) => String.fromCharCode(digit.charCodeAt(0) + 0xfee0))

/** The name to show, or null when there is none a learner could read. */
export const formationName = (name: string, lang: string): string | null =>
  REPEATS_THE_MOVE.test(name) ? null : lang === 'ja' ? wideSquares(name) : (NAMES[name] ?? null)

export function familiarName(name: string, lang: string): string | null {
  if (lang === 'ja' || NAMES[name]) return formationName(name, lang)
  const [known] = Object.keys(NAMES)
    .filter((part) => name.includes(part))
    .sort((a, b) => b.length - a.length)
  return known ? NAMES[known] : null
}
