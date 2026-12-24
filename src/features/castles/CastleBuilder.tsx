import { useTranslation } from 'react-i18next'
import { Flex, Grid } from 'styled-system/jsx'
import { closeCastle } from '@/app/modes/lesson/learnView'
import { BackLink } from '@/app/panels/panels.styles'
import { SheetTitle } from '@/features/sheets/sheets.styles'
import { useText } from '@/features/sheets/useSheets'
import { CASTLES, castleById, type Castle } from './castles'
import { CastleDone } from './CastleDone'
import { CastleShelf } from './CastleShelf'
import { CastleTask } from './CastleTask'
import { RoundPicker } from './RoundPicker'
import { castleStars } from './stars'
import { useCastleBuild } from './useCastleBuild'

function Builder({ castle }: { castle: Castle }) {
  const { t } = useTranslation()
  const words = useText()
  const name = words(castle.name)
  const build = useCastleBuild(castle, name)
  return (
    <>
      <Flex align="center" gap="3">
        <BackLink minH="11" onClick={closeCastle}>
          ‹ {t('castles.back')}
        </BackLink>
        <SheetTitle m="0">{name}</SheetTitle>
      </Flex>
      <Grid gap="2.5">
        <RoundPicker round={build.round} won={castleStars(castle)} finished={build.done} onPick={build.start} />
        {build.done ? <CastleDone castle={castle} build={build} /> : <CastleTask castle={castle} name={name} build={build} />}
      </Grid>
      <CastleShelf title={t('castles.others')} castles={CASTLES.filter((other) => other !== castle)} />
    </>
  )
}

export function CastleBuilder({ id }: { id: string }) {
  const castle = castleById(id)
  return castle ? <Builder key={castle.id} castle={castle} /> : null
}
