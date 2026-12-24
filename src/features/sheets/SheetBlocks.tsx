import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Color, PieceType, promotedPieceType } from 'tsshogi'
import { Box, styled } from 'styled-system/jsx'
import { useBakedPieces } from '@/app/hooks/useBakedPieces'
import { hasMateStar } from '@/app/modes/tsume/mateStars'
import { PIECE_INFO } from '@/app/pieces'
import { Marks } from '@/app/ui/SideMark'
import { Koma, U } from '@/rendering/flatBoard'
import { FlowChart, type Follow } from './FlowChart'
import { CoverPicture } from './CoverPicture'
import {
  BlockTitle,
  CardText,
  CardTitle,
  HiddenText,
  LadderBar,
  LadderRow,
  LadderTrack,
  PictureButton,
  PictureCard,
  PictureGrid,
  ToneMark,
} from './sheets.styles'
import { useText } from './useSheets'
import type { SheetBlock, SheetBoard, SheetCard } from './types'

type Showing = { shown?: SheetBoard; onShow?: (board: SheetBoard) => void; follow?: Follow }

const PIECES: Record<string, PieceType> = {
  P: PieceType.PAWN,
  L: PieceType.LANCE,
  N: PieceType.KNIGHT,
  S: PieceType.SILVER,
  G: PieceType.GOLD,
  B: PieceType.BISHOP,
  R: PieceType.ROOK,
  K: PieceType.KING,
}
const pieceOf = (name: string) => (name[0] === '+' ? promotedPieceType(PIECES[name[1]]) : PIECES[name])

export function CardWords({ title, text, tone }: Pick<SheetCard, 'title' | 'text' | 'tone'>) {
  const { t } = useTranslation()
  const words = useText()
  return (
    <>
      <CardTitle>
        {tone && (
          <ToneMark tone={tone}>
            <span aria-hidden="true">{tone === 'good' ? '○' : '✕'}</span>
            <HiddenText>{t(tone === 'good' ? 'sheets.good' : 'sheets.bad')}</HiddenText>
          </ToneMark>
        )}
        <Marks>{words(title)}</Marks>
      </CardTitle>
      {text && (
        <CardText>
          <Marks>{words(text)}</Marks>
        </CardText>
      )}
    </>
  )
}

function Picture({ card, shown, onShow }: { card: SheetCard } & Showing) {
  const { board } = card
  const content = (
    <>
      {board && (
        <Box aria-hidden="true" w="100%">
          <CoverPicture board={board} label="" star={hasMateStar(board) ? 'still' : undefined} />
        </Box>
      )}
      <CardWords {...card} />
    </>
  )
  if (!board || !onShow) return <PictureCard>{content}</PictureCard>
  return (
    <PictureButton aria-pressed={shown === board} onClick={() => onShow(board)}>
      {content}
    </PictureButton>
  )
}

function Ladder({ items }: Extract<SheetBlock, { kind: 'ladder' }>) {
  const { i18n } = useTranslation()
  const words = useText()
  const { baked } = useBakedPieces()
  const top = Math.max(...items.map(({ value }) => value))
  return (
    <PictureGrid layout="list">
      {items.map(({ piece, value, text }) => {
        const type = pieceOf(piece)
        return (
          <LadderRow key={piece}>
            <styled.svg w="36px" h="36px" viewBox={`${-U / 2} ${-U / 2} ${U} ${U}`} aria-hidden="true">
              {baked && <Koma baked={baked} type={type} color={Color.BLACK} up />}
            </styled.svg>
            <strong>{PIECE_INFO[type][i18n.language === 'ja' ? 'ja' : 'en']}</strong>
            <LadderTrack>
              <LadderBar style={{ width: `${(value / top) * 100}%` }} />
            </LadderTrack>
            <styled.strong textAlign="right" fontVariantNumeric="tabular-nums">
              {value}
            </styled.strong>
            {text && <CardText gridColumn="2 / -1">{words(text)}</CardText>}
          </LadderRow>
        )
      })}
    </PictureGrid>
  )
}

function Flow({ start, nodes, shown, onShow, follow }: Extract<SheetBlock, { kind: 'flow' }> & Showing) {
  const [open, setOpen] = useState<string | null>(null)
  if (!onShow) return <FlowChart start={start} nodes={nodes} />
  const board = nodes.find(({ id }) => id === open)?.board
  return (
    <FlowChart
      start={start}
      nodes={nodes}
      follow={follow}
      openId={board && board !== shown ? null : open}
      onOpen={(id) => {
        const next = nodes.find((node) => node.id === id)?.board
        setOpen(id)
        if (next) onShow(next)
      }}
    />
  )
}

function Block({ block, shown, onShow, follow }: { block: SheetBlock } & Showing) {
  if (block.kind === 'ladder') return <Ladder {...block} />
  if (block.kind === 'flow') return <Flow {...block} shown={shown} onShow={onShow} follow={follow} />
  if (block.kind === 'cards')
    return (
      <PictureGrid layout={onShow ? 'screen' : 'paper'}>
        {block.cards.map((card, i) => (
          <li key={i}>
            <Picture card={card} shown={shown} onShow={onShow} />
          </li>
        ))}
      </PictureGrid>
    )
  return (
    <PictureGrid layout={onShow ? 'list' : 'pairs'}>
      {block.pairs.map(({ good, bad }, i) => (
        <li key={i}>
          <PictureGrid layout="pair">
            <li>
              <Picture card={{ tone: 'good', ...good }} shown={shown} onShow={onShow} />
            </li>
            <li>
              <Picture card={{ tone: 'bad', ...bad }} shown={shown} onShow={onShow} />
            </li>
          </PictureGrid>
        </li>
      ))}
    </PictureGrid>
  )
}

export function SheetBlocks({ blocks, ...showing }: { blocks: SheetBlock[] } & Showing) {
  const words = useText()
  return (
    <>
      {blocks.map((block, i) => (
        <Box key={i} mt="4">
          {block.title && <BlockTitle>{words(block.title)}</BlockTitle>}
          <Block block={block} {...showing} />
        </Box>
      ))}
    </>
  )
}
