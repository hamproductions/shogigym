import { Fragment, useMemo, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Icon } from '@/app/icons'
import { Button } from '@/app/ui/Button'
import { FlipMarks } from '@/app/ui/SideMark'
import type { Text } from '@/data/strategies'
import { applyUsi, moveText } from '@/utils/shogi'
import { MiniBoard } from './MiniBoard'
import {
  Again,
  Arm,
  ArmHead,
  Arms,
  BoardWrap,
  Caption,
  Chain,
  Chart,
  Chip,
  Detail,
  Drop,
  Flat,
  FlatHead,
  Followed,
  ForkBar,
  ForkWrap,
  Joint,
  JointArrow,
} from './flow.styles'
import { KindMark, NodeBox, NodeButton, Onward, Rail, Slot, Words } from './flow.styles'
import { HiddenText } from './sheets.styles'
import type { FlowLink, FlowNode, SheetBoard } from './types'

export type Follow = (link: FlowLink) => (() => void) | undefined

type Props = {
  start: string
  nodes: FlowNode[]
  openId?: string | null
  onOpen?: (id: string) => void
  /** Shown under the open node, or under its whole row when the node sits in a row. */
  detail?: ReactNode
  follow?: Follow
  /** Nodes that have their colour: the learner recognised them. */
  known?: string[]
}

type Limb = { label?: Text; tree?: Tree; again?: FlowNode }
type Tree = { node: FlowNode; limbs: Limb[] }

const COLS = { 2: 'two', 3: 'three', 4: 'four' } as const
const TRUNK = 8
const NONE: string[] = []
const SIDE_MARKS = /[☗☖▲△]/

function told(sfen: string, usis: string[], turn: 'b' | 'w') {
  const facing = (position: string) => position.replace(/ [bw] /, ` ${turn} `)
  let at = facing(sfen)
  return usis
    .map((usi) => {
      const text = moveText(at, usi)
      at = facing(applyUsi(at, usi) ?? at)
      return text
    })
    .join('、')
}

function boardMoves({ sfen, arrows = [], theirs = [], answer, flip }: SheetBoard) {
  return { yours: told(sfen, [...new Set(answer ? [...arrows, answer] : arrows)], flip ? 'w' : 'b'), theirs: told(sfen, theirs, flip ? 'b' : 'w') }
}

export function MovePicture({ board }: { board: SheetBoard }) {
  const { t } = useTranslation()
  const moves = boardMoves(board)
  const parts = [moves.theirs && t('flow.theirMove', { moves: moves.theirs }), moves.yours && t('flow.yourMove', { moves: moves.yours })].filter(Boolean)
  return <MiniBoard board={board} label={parts.length ? parts.join(' ') : t('flow.picture')} />
}

function grow(start: string, nodes: FlowNode[]): Tree | null {
  const byId = new Map(nodes.map((node) => [node.id, node]))
  const drawn = new Set<string>()
  const build = (node: FlowNode): Tree => {
    drawn.add(node.id)
    return {
      node,
      limbs: node.next.flatMap(({ label, to }): Limb[] => {
        const target = byId.get(to)
        if (!target) return []
        return drawn.has(to) ? [{ label, again: target }] : [{ label, tree: build(target) }]
      }),
    }
  }
  const root = byId.get(start)
  return root ? build(root) : null
}

function rowOf(tree: Tree): Tree[] | null {
  const row = [tree]
  while (row.at(-1)!.limbs.length === 1 && row.at(-1)!.limbs[0].tree) row.push(row.at(-1)!.limbs[0].tree!)
  return row.at(-1)!.limbs.length === 0 && (row.length === 2 || row.length === 3) ? row : null
}

const ends = (tree?: Tree): boolean => !tree || tree.limbs.length === 0 || (tree.limbs.length === 1 && ends(tree.limbs[0].tree))

/**
 * A decision chart read from top to bottom. Answers that end hang from one trunk line, one step in; the answer that
 * leads to the next question runs on down the trunk, so a chain of questions keeps its full width. Answers that all
 * end stand side by side when there is room. A fork inside an answer is listed without a second step in.
 * The order in the page is the order of the chart, so the keyboard follows it.
 */
export function FlowChart({ start, nodes, openId = null, onOpen, detail, follow, known = NONE }: Props) {
  const { t, i18n } = useTranslation()
  const say = (text: Text) => (i18n.language === 'ja' ? text.ja : text.en)
  const tree = useMemo(() => grow(start, nodes), [start, nodes])

  const pictureBox = (node: FlowNode, lay: 'solo' | 'pair' | 'exit', open: boolean) => {
    const words = say(node.text)
    const inner = (
      <>
        {node.board && (
          <BoardWrap lay={lay}>
            <MovePicture board={node.board} />
          </BoardWrap>
        )}
        <Caption kind={node.kind}>
          {node.kind !== 'start' && (
            <KindMark kind={node.kind} aria-hidden="true">
              {node.kind === 'question' ? '？' : <Icon name={node.kind === 'do' ? 'check' : 'close'} size={13} />}
            </KindMark>
          )}
          {SIDE_MARKS.test(words) ? <FlipMarks flipped={node.board?.flip}>{words}</FlipMarks> : <Words>{words}</Words>}
        </Caption>
      </>
    )
    return onOpen ? (
      <NodeButton
        type="button"
        kind={node.kind}
        lay={lay}
        data-open={open || undefined}
        aria-expanded={detail === undefined ? undefined : open}
        aria-pressed={detail === undefined ? open : undefined}
        onClick={() => onOpen(node.id)}
      >
        {inner}
      </NodeButton>
    ) : (
      <NodeBox kind={node.kind} lay={lay} data-open={open || undefined}>
        {inner}
      </NodeBox>
    )
  }

  const box = (node: FlowNode, lay: 'solo' | 'pair' | 'exit', open: boolean) => {
    const go = node.link && follow?.(node.link)
    if (!go) return pictureBox(node, lay, open)
    return (
      <Followed>
        {pictureBox(node, lay, open)}
        <Button size="sm" minH="11" justifySelf="start" onClick={go}>
          {t(node.link!.kind === 'sheet' ? 'flow.openSheet' : 'flow.practise')} ›
        </Button>
      </Followed>
    )
  }

  const joint = (label?: Text) => (
    <Joint>
      {label && <Chip>{say(label)}</Chip>}
      <JointArrow viewBox="0 0 22 12" aria-hidden="true">
        <path d="M1 6H14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M21 6l-7.5-4.5v9z" fill="currentColor" />
      </JointArrow>
    </Joint>
  )

  const limbKey = (limb: Limb) => limb.tree?.node.id ?? `again-${limb.again!.id}`
  const beyond = (limb: Limb) => (limb.tree ? draw(limb.tree, true, true) : again(limb.again!))

  const fork = (limbs: Limb[]) => {
    const onward = limbs.findLast((limb) => !ends(limb.tree))
    const arms = limbs.filter((limb) => limb !== onward)
    const count = arms.length
    const mid = count * 50
    return (
      <>
        <ForkWrap cols={onward ? 'many' : (COLS[count as keyof typeof COLS] ?? 'many')}>
          <ForkBar viewBox={`0 0 ${count * 100} 14`} preserveAspectRatio="none" aria-hidden="true">
            <path
              d={`M${mid} 0V7M50 7H${count * 100 - 50}${arms.map((_, i) => `M${i * 100 + 50} 7V14`).join('')}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
          </ForkBar>
          <Arms style={{ ['--flow-cols' as string]: count }}>
            {arms.map((limb, i) => {
              const at = limb.label ? 22 : 30
              return (
                <Arm key={limbKey(limb)}>
                  <Rail aria-hidden="true">
                    {(onward || i < count - 1) && <line x1={TRUNK} y1="0" x2={TRUNK} y2="100%" stroke="currentColor" strokeWidth="1.5" />}
                    <path d={`M${TRUNK} 0V${at - 6}Q${TRUNK} ${at} ${TRUNK + 6} ${at}H15`} fill="none" stroke="currentColor" strokeWidth="1.5" />
                    <path d={`M21 ${at}l-7-4v8z`} fill="currentColor" />
                  </Rail>
                  {limb.label && (
                    <ArmHead>
                      <Chip data-known={(limb.tree && known.includes(limb.tree.node.id)) || undefined}>
                        {limb.tree && known.includes(limb.tree.node.id) && <Icon name="check" size={12} />}
                        {say(limb.label)}
                        {limb.tree && known.includes(limb.tree.node.id) && <HiddenText>{t('which.known')}</HiddenText>}
                      </Chip>
                    </ArmHead>
                  )}
                  <Drop viewBox="0 0 14 16" aria-hidden="true">
                    <path d="M7 0V9" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M7 16l-4.5-7.5h9z" fill="currentColor" />
                  </Drop>
                  <Slot>{beyond(limb)}</Slot>
                </Arm>
              )
            })}
            {onward && (
              <Onward>
                <Rail aria-hidden="true">
                  <line x1={TRUNK} y1="0" x2={TRUNK} y2="100%" stroke="currentColor" strokeWidth="1.5" />
                  <svg y="100%" overflow="visible">
                    <path d={`M${TRUNK} 0l-4.5-7.5h9z`} fill="currentColor" />
                  </svg>
                </Rail>
                {onward.label && <Chip>{say(onward.label)}</Chip>}
              </Onward>
            )}
          </Arms>
        </ForkWrap>
        {onward && draw(onward.tree!, false)}
      </>
    )
  }

  const flat = (limbs: Limb[]) => (
    <Flat>
      {limbs.map((limb) => (
        <li key={limbKey(limb)}>
          <FlatHead>
            {limb.label && <Chip>{say(limb.label)}</Chip>}
            <JointArrow viewBox="0 0 22 12" aria-hidden="true">
              <path d="M1 6H14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M21 6l-7.5-4.5v9z" fill="currentColor" />
            </JointArrow>
          </FlatHead>
          {beyond(limb)}
        </li>
      ))}
    </Flat>
  )

  const again = (node: FlowNode) => (
    <Again>
      <Icon name="undo" size={14} />
      <span>{t('flow.backTo', { name: say(node.text) })}</span>
    </Again>
  )

  const draw = (tree: Tree, deep: boolean, exit = false): ReactNode => {
    const row = deep ? rowOf(tree) : null
    if (row) {
      const open = row.some((entry) => entry.node.id === openId)
      return (
        <>
          <Chain data-known={known.includes(tree.node.id) || undefined} steps={row.length === 2 ? 'two' : 'three'}>
            {row.map((entry, i) => (
              <Fragment key={entry.node.id}>
                {i > 0 && joint(row[i - 1].limbs[0].label)}
                {box(entry.node, 'pair', open)}
              </Fragment>
            ))}
          </Chain>
          {open && detail !== undefined && <Detail>{detail}</Detail>}
        </>
      )
    }
    const open = tree.node.id === openId
    const [only] = tree.limbs
    return (
      <>
        {box(tree.node, exit && !tree.limbs.length ? 'exit' : 'solo', open)}
        {open && detail !== undefined && <Detail>{detail}</Detail>}
        {tree.limbs.length === 1 && (
          <>
            {joint(only.label)}
            {only.tree ? draw(only.tree, deep) : again(only.again!)}
          </>
        )}
        {tree.limbs.length > 1 && (deep ? flat(tree.limbs) : fork(tree.limbs))}
      </>
    )
  }

  return <Chart>{tree && draw(tree, false)}</Chart>
}
