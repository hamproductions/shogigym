import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import type { HelpCode } from '@/appearance/pieceHelp'
import { HelpKoma } from './HelpKoma'
import { helpNames } from './names'
import type { PieceHelp } from './usePieceHelp'

const Card = styled('div', {
  base: {
    display: 'flex',
    alignItems: 'center',
    gap: '2',
    maxW: '440px',
    p: '2',
    borderRadius: 'lg',
    bg: 'overlay',
    color: 'fg.default',
    fontSize: 'sm',
    lineHeight: 'snug',
    boxShadow: 'inset 0 0 0 1px {colors.border.strong}, {shadows.md}',
    pointerEvents: 'auto',
  },
})

const Never = styled('button', {
  base: {
    position: 'relative',
    display: 'block',
    py: '1',
    color: 'fg.muted',
    fontSize: 'xs',
    textAlign: 'left',
    textDecoration: 'underline',
    _after: { content: '""', position: 'absolute', insetInline: '0', insetBlock: '-10px' },
  },
})

const FEW = 3

type HelpCardProps = { code: HelpCode; lines: boolean; text: string; never: { label: string; run: () => void }; children: ReactNode }

function HelpCard({ code, lines, text, never, children }: HelpCardProps) {
  return (
    <Card role="status">
      <styled.span flex="none">
        <HelpKoma code={code} lines={lines} size={36} />
      </styled.span>
      <styled.div flex="1" minW="0">
        {text}
        <Never type="button" onClick={never.run}>
          {never.label}
        </Never>
      </styled.div>
      {children}
    </Card>
  )
}

export function PieceHelpCard({ help }: { help: PieceHelp }) {
  const { t } = useTranslation()
  if (help.intro)
    return (
      <HelpCard code="GI" lines text={t('menus.introLines')} never={{ label: t('menus.introNever'), run: help.noLines }}>
        <Button variant="primary" minH="11" flex="none" onClick={help.keepLines}>
          {t('menus.introKeep')}
        </Button>
      </HelpCard>
    )
  return (
    <HelpCard
      code={help.codes[0]}
      lines={false}
      text={t(help.codes.length > FEW ? 'menus.hideMany' : 'menus.hideAsk', { count: help.codes.length, names: helpNames(help.codes) })}
      never={{ label: t('menus.hideNever'), run: help.never }}
    >
      <Button variant="primary" minH="11" flex="none" onClick={help.hide}>
        {t('menus.hideYes')}
      </Button>
      <Button minH="11" flex="none" onClick={help.keep}>
        {t('menus.hideNotYet')}
      </Button>
    </HelpCard>
  )
}
