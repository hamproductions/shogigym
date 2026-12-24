import type { Settings } from './settings'

type Look = Pick<Settings, 'pieceGuide' | 'plainPieces' | 'pieceStyle' | 'pieceSet'>
type Lines = Pick<Look, 'pieceGuide' | 'plainPieces'>

export const HELP_CODES = ['FU', 'KY', 'KE', 'GI', 'KI', 'KA', 'HI', 'OU', 'TO', 'UM', 'RY'] as const
export type HelpCode = (typeof HELP_CODES)[number]

const SAME: Record<string, HelpCode> = { GY: 'OU', NY: 'TO', NK: 'TO', NG: 'TO' }

export const helpCode = (code: string) => SAME[code] ?? (code as HelpCode)

export const plainCodes = ({ plainPieces }: Pick<Look, 'plainPieces'>) => HELP_CODES.filter((code) => plainPieces.split(' ').includes(code))

export const withPlain = (codes: HelpCode[]) => HELP_CODES.filter((code) => codes.includes(code)).join(' ')

export const allPlain = (look: Pick<Look, 'plainPieces'>) => plainCodes(look).length === HELP_CODES.length

export const guided = (look: Lines) => look.pieceGuide !== 'none' && !allPlain(look)

export const showsMoves = (look: Lines, code: string) => look.pieceGuide !== 'none' && !plainCodes(look).includes(helpCode(code))

export const guideKey = (look: Lines) => (look.pieceGuide === 'none' ? 'none' : `${look.pieceGuide}/${look.plainPieces}`)

export function pieceLook(look: Look, code: string): Pick<Look, 'pieceGuide' | 'pieceStyle'> {
  const oneCharacter = look.pieceGuide !== 'none' && (look.pieceSet === 'letters' || look.pieceSet === 'broadcast')
  return { pieceGuide: showsMoves(look, code) ? look.pieceGuide : 'none', pieceStyle: oneCharacter ? 'one' : look.pieceStyle }
}
