import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { parseMoves } from 'tsshogi'
import { mainStrategies } from '@/data/strategies'
import { COURSES, courseTitle, type Course } from '@/utils/model'
import { moveText, positionOf } from '@/utils/shogi'
import { setupOf } from '@/utils/book'
import { openPieceViewer } from '@/utils/events'
import { getSettings } from '@/appearance/settings'
import { chooseOpening } from '@/features/path/openingChoice'
import { MODES, type Mode } from '@/app/types'
import { loadSheetIndex } from '@/features/sheets/useSheets'
import type { SheetEntry } from '@/features/sheets/types'
import { sheetCommands, toolCommands, type ToolActions } from './toolCommands'

export type Command = { id: string; label: string; hint?: string; words?: string; run: () => void }

const ALIASES: Record<string, string> = {
  mino: '美濃',
  takamino: '高美濃',
  ginkan: '銀冠',
  anaguma: '穴熊',
  millennium: 'ミレニアム',
  yagura: '矢倉',
  funagakoi: '舟囲い',
  shikenbisha: '四間飛車',
  sankenbisha: '三間飛車',
  nakabisha: '中飛車',
  mukaibisha: '向かい飛車',
  ibisha: '居飛車',
  furibisha: '振り飛車',
  aifuri: '相振',
  kyusen: '急戦',
  bogin: '棒銀',
  fujii: '藤井',
  tateishi: '立石',
  ishida: '石田',
  sabaki: 'さばき',
  kuzushi: '崩',
  hidari: '左美濃',
  static: '居飛車',
  ranging: '振り飛車',
  castle: '囲',
}

type CommandActions = {
  sfen: string
  setMode: (m: Mode) => void
  flip: () => void
  tilt: () => void
  openCourse: (c: Course) => void
  play: (usi: string) => void
  newGame: () => void
  open: boolean
  tools: ToolActions
}

const SHOWN = 20

function useSheetEntries(open: boolean) {
  const [sheets, setSheets] = useState<SheetEntry[]>([])
  useEffect(() => {
    if (open) loadSheetIndex().then(setSheets, (error) => console.warn('cheat sheets not listed', error))
  }, [open])
  return sheets
}

function setupName(course: Course, ja: boolean) {
  const setup = setupOf(course, getSettings().mainStrategy)
  return ja ? setup?.ja : setup?.name
}

const words = ({ label, hint = '', words = '' }: Command) => `${label} ${hint} ${words}`.normalize('NFKC').toLowerCase()

export function useCommands({ sfen, setMode, flip, tilt, openCourse, play, newGame, open, tools }: CommandActions) {
  const { t, i18n } = useTranslation()
  const sheets = useSheetEntries(open)
  const ja = i18n.language === 'ja'
  const navigate = useNavigate()
  return useCallback(
    (query: string): Command[] => {
      const q = query.trim().normalize('NFKC').toLowerCase()
      const out: Command[] = []
      if (q) {
        const position = positionOf(sfen)
        const direct = position.createMoveByUSI(query.trim())
        const [parsed] = direct && position.isValidMove(direct) ? [[direct]] : parseMoves(position, query.trim())
        const move = parsed?.[0]
        if (move && position.isValidMove(move))
          out.push({ id: `play-${move.usi}`, label: t('palette.play', { move: moveText(sfen, move.usi) }), run: () => play(move.usi) })
      }
      const [guide, ...others] = toolCommands(t, tools)
      const base: Command[] = [
        guide,
        ...MODES.map((m) => ({
          id: `mode-${m.id}`,
          label: t('palette.modeCommand', { name: t(`modes.${m.id}.name`) }),
          hint: t(`modes.${m.id}.hint`),
          run: () => setMode(m.id),
        })),
        ...others,
        ...sheetCommands(t, sheets, ja, tools.sheet),
        { id: 'flip', label: t('palette.flipTheBoard'), hint: 'F', run: flip },
        { id: 'viewer', label: t('palette.pieceViewerDebug'), run: openPieceViewer },
        { id: 'taikyoku', label: t('palette.taikyoku'), hint: '大局将棋', run: () => void navigate('/taikyoku') },
        { id: 'tilt', label: t('palette.tiltTheBoard'), hint: 'T', run: tilt },
        { id: 'new', label: t('palette.newGameFromTheStart'), run: newGame },
        ...mainStrategies().map((s) => ({
          id: `main-${s.id}`,
          label: `${t('strategy.switchMain')}: ${ja ? s.ja : s.en}`,
          words: `${s.ja} ${s.en}`,
          run: () => (chooseOpening(s.id), setMode('lesson')),
        })),
        ...COURSES.map((c) => ({
          id: `course-${c.id}`,
          label: courseTitle(c, getSettings().lang),
          hint: setupName(c, ja),
          words: `${c.title} ${c.titleEn ?? ''}`,
          run: () => openCourse(c),
        })),
      ]
      const terms = [
        q,
        ...Object.entries(ALIASES)
          .filter(([en]) => q.length >= 3 && en.startsWith(q))
          .map(([, ja]) => ja),
      ]
      return [...out, ...base.filter((c) => !q || terms.some((term) => words(c).includes(term)))].slice(0, SHOWN)
    },
    [sfen, setMode, flip, tilt, openCourse, play, newGame, tools, sheets, navigate, t, ja],
  )
}
