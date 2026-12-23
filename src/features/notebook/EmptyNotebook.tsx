import { useTranslation } from 'react-i18next'
import { InitialPositionSFEN } from 'tsshogi'
import { Grid, styled } from 'styled-system/jsx'
import { nextChapter } from '@/app/path'
import { Button } from '@/app/ui/Button'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import type { SheetBoard } from '@/features/sheets/types'
import { PictureFrame } from './notebook.styles'

const FIRST_MOVE: SheetBoard = { sfen: InitialPositionSFEN.STANDARD, crop: [9, 5, 5, 9], arrows: ['7g7f'] }

export function EmptyNotebook({ ready, onOpenCourse }: { ready: boolean; onOpenCourse?: (courseId: string) => void }) {
  const { t } = useTranslation()
  const first = ready ? nextChapter('new')?.course : undefined
  return (
    <Grid layerStyle="card" justifyItems="center" gap="4" mt="3" p="5" textAlign="center">
      <PictureFrame maxW="220px">
        <MiniBoard board={FIRST_MOVE} label={t('notebook.emptyPicture')} />
      </PictureFrame>
      <styled.p m="0" maxW="32ch" fontFamily="mincho" fontWeight="heavy" lineHeight="normal">
        {t('notebook.empty')}
      </styled.p>
      {onOpenCourse && (
        <Button variant="primary" size="lg" disabled={!first} onClick={() => first && onOpenCourse(first.id)}>
          {t('notebook.firstLesson')}
        </Button>
      )}
    </Grid>
  )
}
