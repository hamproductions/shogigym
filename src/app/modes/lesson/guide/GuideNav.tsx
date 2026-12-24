import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { useSession } from '@/app/hooks/session'
import { BackLink } from '@/app/panels/panels.styles'
import { Button } from '@/app/ui/Button'
import { FlipMarks } from '@/app/ui/SideMark'
import { Grid, styled } from 'styled-system/jsx'

type Props = {
  hint: string
  label: string
  /** The way into another line is a quiet link, not the main button. */
  aside: boolean
  /** `none` at the end of a beginner chapter, where the finish card leads on. */
  weight: 'primary' | 'secondary' | 'none'
  atStart: boolean
  onBack: () => void
  onNext: () => void
  children?: ReactNode
}

export function GuideNav({ hint, label, aside, weight, atStart, onBack, onNext, children }: Props) {
  const { i18n } = useTranslation()
  const { flipped } = useSession()
  const ja = i18n.language === 'ja'
  return (
    <Grid
      position={weight === 'none' ? 'static' : 'sticky'}
      bottom="0"
      zIndex="hud"
      gap="1.5"
      py="2"
      bg="panel"
      borderTop="1px solid {colors.border}"
      _compact={{ bottom: '-6' }}
    >
      {hint && (
        <styled.p minHeight="1.5em" m="0" overflow="hidden" color="fg.muted" fontSize="xs" role="status">
          <FlipMarks flipped={flipped}>{hint}</FlipMarks>
        </styled.p>
      )}
      <styled.nav display="grid" gridTemplateColumns="1fr 2fr" gap="2" mt="2" aria-label={ja ? '手順の移動' : 'Moves'}>
        <Button minH="11" disabled={atStart} onClick={onBack} aria-keyshortcuts="ArrowLeft">
          ‹ {ja ? '戻る' : 'Back'}
        </Button>
        {aside ? (
          <BackLink minH="11" onClick={onNext} aria-keyshortcuts="ArrowRight">
            {label}
          </BackLink>
        ) : (
          weight !== 'none' && (
            <Button minH="11" variant={weight} onClick={onNext} aria-keyshortcuts="ArrowRight">
              <FlipMarks flipped={flipped}>{label}</FlipMarks>
            </Button>
          )
        )}
        {children}
      </styled.nav>
    </Grid>
  )
}
