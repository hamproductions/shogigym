import { useTranslation } from 'react-i18next'
import { Square, type Color } from 'tsshogi'
import { useSession } from '@/app/hooks/session'
import { pieceWord } from '@/utils/coach/names'
import { squareName } from '@/utils/notation'
import { spokenSquare, whatStands, whereItGoes } from './words'
import type { Told } from './useBoardKeys'

type At = { pointer: Square | null; told: Told; targets: Square[]; color: Color | null; bound: boolean }

export function useKeyWords({ pointer, told, targets, color, bound }: At) {
  const { t } = useTranslation()
  const { mode, course, position, selection, trial, userSide } = useSession()
  const own = mode === 'analyze' || mode === 'view' || (mode === 'lesson' && !course) ? null : userSide
  if (!pointer) return { seen: '', said: '', action: '' }

  const stands = [whatStands(t, position, pointer, own), trial?.describe?.(pointer)].filter(Boolean).join(t('access.and'))
  const picked = selection && (selection.from instanceof Square ? position.board.at(selection.from)?.type : selection.from)
  const piece = picked ? pieceWord(picked) : ''
  const heldHere = selection?.from instanceof Square && selection.from.equals(pointer)
  const reached = !!selection && targets.some((square) => square.equals(pointer))

  const words = (goes: string, here: string) => {
    if (told === 'hand') return selection && !(selection.from instanceof Square) ? `${t('access.fromHand', { piece })}${goes}` : t('access.handEmpty')
    if (told === 'letGo') return t('access.letGo')
    if (heldHere) return `${t('access.pickedUp', { piece })}${goes}`
    return reached ? `${here}${t('access.and')}${t('access.canGo')}` : here
  }
  const enter = () => {
    if (trial?.takes?.(pointer) === false) return ''
    if (bound) return heldHere ? '' : 'choose'
    if (heldHere) return 'letGo'
    if (reached) return 'put'
    return position.board.at(pointer)?.color === color ? 'pick' : ''
  }
  const action = enter()
  return {
    seen: words('', t('access.square', { square: squareName(pointer), stands })),
    said: told === 'done' ? '' : words(` ${whereItGoes(t, targets, spokenSquare)}`, t('access.square', { square: spokenSquare(pointer), stands })),
    action: action && t(`access.enter.${action}`),
  }
}
