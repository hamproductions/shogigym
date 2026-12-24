import { useTranslation } from 'react-i18next'
import { Grid } from 'styled-system/jsx'
import { isFinished, nextChapter } from '@/app/path'
import type { LessonMode, Level } from '@/app/types'
import { SMALL_GAMES, knowsSmallGame } from '@/app/modes/lesson/finish/smallGames'
import { PickerIntro, PickerTitle, StageNumber } from '@/app/modes/lesson/lesson.styles'
import { SubHeading } from '@/app/panels/panels.styles'
import { Button } from '@/app/ui/Button'
import { CastleShelf } from '@/features/castles/CastleShelf'
import { SmallGameTile } from '@/features/small-games/SmallGameTile'
import { STAGES, pathUnits, strategyPage, type Stage } from '@/data/curriculum'
import type { Course } from '@/utils/model'
import { PageCard, SetupCard } from './EntryCards'
import { GameCard } from './GameCard'
import { opponentById, rivalGame, smallPathGame } from './games'
import { LadderCard } from './LadderCard'
import { Folded } from './Folded'
import { UnitList } from './UnitList'
import { StarsToWin } from './StarsToWin'
import type { Library } from './useLibrary'
import { usePathGame } from './usePathGame'

type StageViewProps = {
  library: Library
  stage: Stage
  level: Level
  onOpen: (course: Course, mode: LessonMode) => void
  onSetup: (id: string) => void
  onPage: (id: string) => void
  onStage: (id: string) => void
  onLadder: (pieces: number) => void
}

export function StageView({ library, stage, level, onOpen, onSetup, onPage, onStage, onLadder }: StageViewProps) {
  const { t } = useTranslation()
  const { ja, text, all, finished, entriesOf } = library
  const playOf = usePathGame()
  const main = entriesOf(pathUnits(stage))
  const curious = entriesOf(stage.curious ?? [])
  const now = nextChapter(level)?.setup.id
  const techniques = stage.id === 'tesuji' ? all.filter(({ setup }) => setup.technique) : []
  const pages = stage.strategies?.flatMap((id) => strategyPage(id) ?? []) ?? []
  const following = STAGES[STAGES.indexOf(stage) + 1]
  const unlocked = SMALL_GAMES.filter((game) => stage.units.includes(game.after) && knowsSmallGame(game, finished)).flatMap((game) => {
    const play = playOf(smallPathGame(game))
    return play ? [{ game, play }] : []
  })
  const early = !isFinished(pathUnits(stage), finished) && !(stage.id === 'rules' && level === 'rules')
  const list = (entries: typeof main) => <UnitList library={library} entries={entries} now={now} onOpen={onSetup} />
  return (
    <>
      <PickerTitle>
        <StageNumber>{STAGES.indexOf(stage) + 1}</StageNumber>
        {text(stage.name)}
      </PickerTitle>
      <PickerIntro data-spaced>{text(stage.goal)}</PickerIntro>
      {list(main)}
      <StarsToWin library={library} entries={[...main, ...curious]} onOpen={onOpen} />
      {stage.id === 'castles' && <CastleShelf title={t('castles.title')} intro={t('castles.intro')} />}
      {pages.length > 0 && (
        <SubHeading data-spaced>{stage.units.length ? (ja ? '戦法のページ' : 'Strategy pages') : ja ? '戦法を選ぶ' : 'Choose a strategy'}</SubHeading>
      )}
      {pages.map((page) => (
        <PageCard key={page.id} library={library} page={page} onOpen={onPage} />
      ))}
      {techniques.length > 0 && <SubHeading data-spaced>{ja ? '盤上で練習する' : 'Practice on the board'}</SubHeading>}
      {techniques.map((entry) => (
        <SetupCard key={entry.setup.id} library={library} entry={entry} onOpen={onSetup} />
      ))}
      {unlocked.length > 0 && (
        <>
          <SubHeading data-spaced>{t('path.smallGames')}</SubHeading>
          <Grid gridTemplateColumns="repeat(auto-fill, minmax(104px, 1fr))" gap="2" mt="2">
            {unlocked.map(({ game, play }) => (
              <SmallGameTile key={game.id} smallGame={game} onPlay={play} />
            ))}
          </Grid>
        </>
      )}
      <SubHeading data-spaced>{t('path.rival')}</SubHeading>
      <Grid gap="2" mt="2">
        {stage.rivals.map((id) => {
          const game = rivalGame(opponentById(id))
          return <GameCard key={id} game={game} main={false} note={early ? t('path.early') : undefined} onPlay={playOf(game)} />
        })}
        {stage.id === 'rules' && <LadderCard onOpen={onLadder} />}
      </Grid>
      {curious.length > 0 && <Folded label={`${t('path.curious')} (${curious.length})`}>{() => list(curious)}</Folded>}
      {following && (
        <Button w="100%" minH="11" mt="4" onClick={() => onStage(following.id)}>
          {ja ? `次の段階：${following.name.ja}` : `Next stage: ${following.name.en}`}
        </Button>
      )}
    </>
  )
}
