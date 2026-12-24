import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Grid, styled } from 'styled-system/jsx'
import { knownReview } from '@/app/memory'
import { Marks } from '@/app/ui/SideMark'
import { movePicture } from '@/features/notebook/movePicture'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import { presentsOf } from '@/utils/coach/presents'
import { moveText, type Side } from '@/utils/shogi'
import type { GameReviewFlow } from '../useReview'

const SHOWN = 3

/** Pieces that stood there for nothing and were not taken, as small boards. */
export function Presents({ flow, side, except }: { flow: GameReviewFlow; side: Side; except: number }) {
  const { t } = useTranslation()
  const { game } = flow.line
  const left = useMemo(
    () =>
      presentsOf(game, side, knownReview)
        .missed.filter(({ ply }) => ply !== except)
        .slice(0, SHOWN),
    [game, side, except],
  )
  if (!left.length) return null
  return (
    <styled.details mb="3">
      <styled.summary cursor="pointer" py="2.5" fontWeight="bold">
        {t(flow.mine ? 'myGames.presents.title' : 'myGames.look.presents', { count: left.length })}
      </styled.summary>
      <Grid gridTemplateColumns="repeat(3, minmax(0, 1fr))" gap="2" mt="1">
        {left.map(({ ply, sfen, usi }) => {
          const move = moveText(sfen, usi)
          return (
            <styled.figure key={ply} m="0" fontSize="xs" lineHeight="normal">
              <MiniBoard board={movePicture(sfen, usi, side).small} label={t('myGames.presents.picture', { ply, move })} />
              <styled.figcaption mt="1">
                <Marks>{t('myGames.good.move', { ply, move })}</Marks>
              </styled.figcaption>
            </styled.figure>
          )
        })}
      </Grid>
    </styled.details>
  )
}
