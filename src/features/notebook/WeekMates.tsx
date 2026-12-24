import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { loadProblems, problemById } from '@/app/practice'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import type { SheetBoard } from '@/features/sheets/types'
import { mateBoard } from './mateBoard'
import { Hint, Item, PictureFrame, Tap, Words } from './notebook.styles'
import { Part } from './Part'

type Props = { ids: string[]; onOpen?: (id: string) => void }

function MateTile({ id, board, mate, name, onOpen }: { id: string; board: SheetBoard; mate: number; name?: string; onOpen?: (id: string) => void }) {
  const { t } = useTranslation()
  return (
    <Item>
      <Tap layout="stack" h="100%" disabled={!onOpen} onClick={() => onOpen?.(id)}>
        <PictureFrame>
          <MiniBoard board={board} label={t('mates.picture', { mate })} />
        </PictureFrame>
        <Words>
          <styled.strong fontSize="sm">{name ?? t('tsume.mateIn', { n: mate })}</styled.strong>
          {onOpen && <Hint>{t('mates.again')}</Hint>}
        </Words>
      </Tap>
    </Item>
  )
}

export function WeekMates({ ids, onOpen }: Props) {
  const { t } = useTranslation()
  const [ready, setReady] = useState(false)
  useEffect(() => {
    loadProblems().then(
      () => setReady(true),
      (error) => console.warn('tsume problems not loaded', error),
    )
  }, [])
  const mates = ready ? ids.flatMap((id) => problemById(id) ?? []) : []
  return (
    <Part title={t('mates.week')} entries={mates} tiles first={4}>
      {(problem) => (
        <MateTile
          key={problem.id}
          id={problem.id}
          mate={problem.mate}
          name={problem.group && t(`mates.name.${problem.group}`)}
          board={mateBoard(problem)}
          onOpen={onOpen}
        />
      )}
    </Part>
  )
}
