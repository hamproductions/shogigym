import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Flex, Grid, styled } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { Marks } from '@/app/ui/SideMark'
import type { Text } from '@/data/strategies'
import { MiniBoard } from '@/features/sheets/MiniBoard'
import { titleOf, type Learned } from './entries'
import { Heading, Hint, PictureFrame, Topic } from './notebook.styles'
import { longestUnseen, markSeen } from './seen'
import { useNote } from './useNote'
import type { Board } from './useShown'

const ID = 'recall'

export function Recall({ entries, board }: { entries: Learned[]; board: Board }) {
  const { t, i18n } = useTranslation()
  const [picked, setPicked] = useState(() => longestUnseen(entries)?.id)
  const [revealed, setRevealed] = useState(false)
  const entry = entries.find(({ id }) => id === picked) ?? entries[0]
  const note = useNote(entry, true)
  const text = (value: Text) => (i18n.language === 'ja' ? value.ja : value.en)
  const title = text(titleOf(entry))
  const onBoard = board.shown?.id === ID
  const next = () => {
    const following = longestUnseen(entries, entry.id)
    setPicked(following?.id)
    setRevealed(false)
    if (onBoard) board.close()
  }
  return (
    <styled.section aria-label={t('notebook.recall')} data-recall={onBoard || undefined}>
      <Heading>{t('notebook.recall')}</Heading>
      <Grid layerStyle="card" gap="2" mt="2" p="3">
        <Topic>
          <Marks>{title}</Marks>
        </Topic>
        <styled.button
          display="grid"
          justifyItems="center"
          alignItems="center"
          minH="11"
          gap="2"
          w="100%"
          borderRadius="md"
          aria-pressed={onBoard}
          disabled={!note}
          onClick={() => note && board.toggle(ID, note.picture)}
        >
          {(!onBoard || !board.bigBoard) && (
            <PictureFrame blank={!note} maxW={onBoard ? '340px' : '220px'}>
              {note && <MiniBoard board={onBoard ? note.picture.whole : note.picture.small} label={t('notebook.pictureOf', { title })} />}
            </PictureFrame>
          )}
          <Hint>{t(board.bigBoard ? (onBoard ? 'notebook.closeBoard' : 'notebook.showOnBoard') : onBoard ? 'notebook.makeSmaller' : 'notebook.enlarge')}</Hint>
        </styled.button>
        <styled.p m="0" fontFamily="mincho" fontWeight="heavy" lineHeight="normal">
          <Marks>{note?.question ? text(note.question) : t('notebook.recallPrompt')}</Marks>
        </styled.p>
        <div aria-live="polite">
          {revealed && note && (
            <styled.ul display="grid" gap="2" m="0" p="{spacing.3} {spacing.3} {spacing.3} {spacing.7}" borderRadius="md" bg="success.soft" fontSize="sm">
              {note.lines.map((line) => (
                <li key={line.ja}>
                  <Marks>{text(line)}</Marks>
                </li>
              ))}
            </styled.ul>
          )}
        </div>
        <Flex gap="2" flexWrap="wrap">
          {!revealed && (
            <Button
              variant="primary"
              minH="11"
              disabled={!note}
              onClick={() => {
                markSeen(entry.id)
                setRevealed(true)
              }}
            >
              {t('notebook.showAnswer')}
            </Button>
          )}
          {revealed && entries.length > 1 && (
            <Button variant="primary" minH="11" onClick={next}>
              {t('notebook.another')}
            </Button>
          )}
        </Flex>
      </Grid>
    </styled.section>
  )
}
