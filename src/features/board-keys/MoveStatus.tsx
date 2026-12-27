import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useSettings } from '@/appearance/settings'
import { useSession } from '@/app/hooks/session'
import { moveText, positionOf, sideColor } from '@/utils/shogi'
import { styled } from 'styled-system/jsx'
import { BOARD_KEYS } from './BoardKeys'
import { readMove } from './readAloud'
import { speakable, spokenMove } from './words'

/** Says each move on the board once, for screen readers and, when it is switched on, aloud. */
export function MoveStatus({ instruction: told, question }: { instruction: string; question?: string }) {
  const { t, i18n } = useTranslation()
  const { readMoves } = useSettings()
  const { mode, course, game, cursor, preview, trial, prevSfen, lastMove, position, gameOver, userSide } = useSession()
  const ply = (preview ? preview.base + preview.step : cursor) + (trial?.moves.length ?? 0)
  const place = `${mode}|${game.start}|${course?.id ?? ''}`
  const trying = !!trial
  const instruction = told || question || ''
  const seen = useRef({ place, ply, lastMove, instruction: mode === 'drill' ? '' : instruction, trying })
  const [text, setText] = useState('')

  useEffect(() => {
    const before = seen.current
    seen.current = { place, ply, lastMove, instruction, trying }
    const same = before.place === place && before.trying === trying
    const moved = same && (before.ply !== ply || before.lastMove !== lastMove)
    const heard = !!told || document.activeElement?.id === BOARD_KEYS
    const tail = !heard || (same && before.instruction === instruction) ? '' : speakable(instruction, i18n.language)
    if (!moved) {
      if (!same || before.instruction !== instruction) setText(tail)
      return
    }
    if (ply < before.ply || !lastMove || !prevSfen) return setText([t(ply ? 'access.back' : 'access.start', { ply }), tail].filter(Boolean).join(' '))
    const spoken = spokenMove(prevSfen, lastMove)
    const color = positionOf(prevSfen).color
    const sides = mode === 'analyze' || mode === 'view'
    const who = sides ? (color === sideColor('sente') ? 'sente' : 'gote') : color === sideColor(userSide) ? 'you' : 'they'
    const check = gameOver && position.checked ? 'mate' : position.checked ? 'check' : ''
    setText([t(`access.moved.${who}`, { move: spoken }), check && t(`access.${check}`), check !== 'mate' && tail].filter(Boolean).join(' '))
    if (readMoves && ply === before.ply + 1) readMove({ written: moveText(prevSfen, lastMove), spoken, check: check === 'check' ? t('access.checkWord') : '' })
  }, [place, ply, trying, lastMove, prevSfen, told, instruction, mode, userSide, position, gameOver, readMoves, t, i18n.language])

  return (
    <styled.span srOnly role="status">
      {text}
    </styled.span>
  )
}
