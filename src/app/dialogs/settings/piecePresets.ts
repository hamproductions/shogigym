import type { TFunction } from 'i18next'
import { DEFAULT_LOOK } from '@/appearance/defaultLook'
import type { PieceAppearance, PieceFont } from '@/appearance/settings'
import type { PieceSet } from '@/appearance/pieceSets'

type PiecePreset = { key: string; label: string; patch: PieceAppearance & { pieceSet: PieceSet; pieceFont: PieceFont } }

const { boardStyle: _wood, ...DEFAULT_PIECES } = DEFAULT_LOOK

export const piecePresets = (t: TFunction): PiecePreset[] => [
  { key: 'beginner', label: t('menus.presetMoves'), patch: { ...DEFAULT_PIECES, pieceGuide: 'lines' } },
  {
    key: 'classic',
    label: t('settings.presetClassic'),
    patch: {
      pieceSet: 'letters',
      pieceFont: 'mincho',
      pieceStyle: 'two',
      pieceGuide: 'none',
      pieceMaterial: 'satsuma',
      pieceColor: 'natural',
      pieceGrain: 'masame',
      pieceFinish: 'hori',
    },
  },
  {
    key: 'elegant',
    label: t('settings.presetElegant'),
    patch: {
      pieceSet: 'ryoko_1kanji',
      pieceFont: 'kaisho',
      pieceStyle: 'one',
      pieceGuide: 'none',
      pieceMaterial: 'mikura',
      pieceColor: 'natural',
      pieceGrain: 'itame',
      pieceFinish: 'moriage',
    },
  },
  {
    key: 'plastic',
    label: t('settings.presetPlastic'),
    patch: {
      pieceSet: 'sunfish_hitomoji',
      pieceFont: 'mincho',
      pieceStyle: 'one',
      pieceGuide: 'none',
      pieceMaterial: 'plastic',
      pieceColor: 'light',
      pieceGrain: 'masame',
      pieceFinish: 'oshi',
    },
  },
  {
    key: 'broadcast',
    label: t('settings.presetBroadcast'),
    patch: {
      pieceSet: 'broadcast',
      pieceFont: 'kaisho',
      pieceStyle: 'one',
      pieceGuide: 'none',
      pieceMaterial: 'plastic',
      pieceColor: 'light',
      pieceGrain: 'masame',
      pieceFinish: 'oshi',
    },
  },
]
