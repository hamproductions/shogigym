import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { Kbd } from '@/components/ui'
import type { Keys } from './useBoardKeys'
import { speakable } from './words'

export const BOARD_KEYS = 'board-keys'

export const focusBoard = () => document.getElementById(BOARD_KEYS)?.focus()

/** One control for the whole board. It lies over the picture and lets the pointer through. */
export function BoardKeys({ keys, note }: { keys: Keys; note: string | null }) {
  const { t, i18n } = useTranslation()
  return (
    <>
      <styled.div
        ref={keys.control}
        id={BOARD_KEYS}
        data-board-pad
        role="application"
        tabIndex={0}
        aria-label={t('access.keys')}
        aria-describedby="board-keys-help"
        position="absolute"
        inset="0"
        pointerEvents="none"
        borderRadius="lg"
        _focusVisible={{ outline: '3px solid {colors.focus}', outlineOffset: '-3px' }}
        onFocus={keys.onFocus}
        onBlur={keys.onBlur}
        onKeyDown={keys.onKeyDown}
      />
      <span id="board-keys-help" hidden>
        {t('access.help')}
      </span>
      <styled.span srOnly role="status">
        {keys.words.said}
      </styled.span>
      <styled.span srOnly role="status">
        {note && speakable(note, i18n.language)}
      </styled.span>
    </>
  )
}

export function KeyCaption({ keys, inline = false }: { keys: Keys; inline?: boolean }) {
  const { t } = useTranslation()
  const { seen, action } = keys.words
  if (!keys.pointer) return null
  return (
    <styled.div
      aria-hidden="true"
      position={inline ? 'static' : 'absolute'}
      alignSelf={inline ? 'center' : undefined}
      flexShrink="0"
      top={keys.low ? '2' : 'auto'}
      bottom={keys.low ? 'auto' : '2'}
      right="2"
      zIndex="hud"
      pointerEvents="none"
      display="flex"
      flexWrap="wrap"
      alignItems="center"
      gap="{spacing.1} {spacing.3}"
      maxW="calc(100% - {spacing.4})"
      p="{spacing.1.5} {spacing.3}"
      borderRadius="md"
      bg="overlay"
      color="fg.default"
      fontSize="sm"
      boxShadow="inset 0 0 0 1px {colors.border}, {shadows.md}"
    >
      <b>{seen}</b>
      {action && (
        <span>
          <Kbd>Enter</Kbd> {action}
        </span>
      )}
      {keys.hand && (
        <span>
          <Kbd>H</Kbd> {t('access.hand')}
        </span>
      )}
    </styled.div>
  )
}
