import type { TFunction } from 'i18next'
import { useTranslation } from 'react-i18next'
import { allPlain, guided } from '@/appearance/pieceHelp'
import { PIECE_FACE_PAIRS, PIECE_TYPEFACES, pieceFamily, pieceSetForFace } from '@/appearance/pieceDesigns'
import { PIECE_SETS, type PieceSet } from '@/appearance/pieceSets'
import {
  chosenSettings,
  PIECE_FONTS,
  setSettings,
  useChosenSettings,
  useSettings,
  type PieceAppearance,
  type PieceFont,
  type PieceGuide,
} from '@/appearance/settings'
import { Text } from '@/components/ui'
import { FinishOptions } from './FinishOptions'
import { GlyphSample, PreparedGlyph } from './GlyphSample'
import { HelpPieces } from './HelpPieces'
import { MaterialOptions } from './MaterialOptions'
import { OptionGroup } from './OptionGroup'
import { PiecePreview } from './PiecePreview'
import { piecePresets } from './piecePresets'

const FONTS = Object.keys(PIECE_FONTS) as PieceFont[]
const GUIDES = ['lines', 'dots', 'movement'] as const
const GUIDE_LABELS = { lines: 'settings.guideLines', dots: 'settings.guideDots', movement: 'settings.guideMarks' } as const

const FACE_LABELS: Partial<Record<PieceSet, string>> = {
  kaishoa_one: 'settings.kaishoA',
  '1kanji_3d': 'settings.lishogiKanji',
  simple_kanji: 'settings.simpleKanji',
  hitomoji: 'settings.hitomoji',
  pixel: 'settings.pixel',
}
const FACE_NAMES: Partial<Record<PieceSet, string>> = { sunfish_hitomoji: 'Sunfish', kanji_brown: 'Ka-hu', shogi_bnw: 'Shogi' }

const faceLabel = (t: TFunction, set: PieceSet) => FACE_NAMES[set] ?? (FACE_LABELS[set] ? t(FACE_LABELS[set]) : PIECE_SETS[set].label)

function chooseLook(patch: PieceAppearance) {
  const before = chosenSettings()
  const lines = patch.pieceGuide !== 'none'
  if (!patch.pieceGuide || lines === guided(before)) return setSettings(patch)
  setSettings({ ...patch, moveHelp: before.moveHelp === 'never' ? 'never' : 'on', plainPieces: lines && allPlain(before) ? '' : before.plainPieces })
}

function useFaces() {
  const st = useChosenSettings()
  const family = pieceFamily(st.pieceSet)
  const lettering = family === 'letters'
  const pair = PIECE_FACE_PAIRS[family]
  const twoOnly = family === 'orangain'
  const faces = twoOnly ? 'two' : pair ? (pair[1] === st.pieceSet ? 'two' : 'one') : lettering ? st.pieceStyle : 'one'
  return { family, lettering, paired: !!pair, twoOnly, faces } as const
}

function PresetOptions() {
  const { t } = useTranslation()
  const st = useChosenSettings()
  const presets = piecePresets(t)
  return (
    <OptionGroup
      kind="preset"
      label={t('settings.preset')}
      options={presets.map(({ key, label, patch }) => ({
        key,
        label,
        preview: (
          <GlyphSample
            set={patch.pieceSet}
            face={patch.pieceFont}
            style={patch.pieceGuide === 'none' ? patch.pieceStyle : 'one'}
            guide={patch.pieceGuide}
            code="KI"
          />
        ),
      }))}
      value={
        presets.find(
          ({ patch }) => (patch.pieceGuide === 'none' || guided(st)) && Object.entries(patch).every(([key, value]) => st[key as keyof typeof st] === value),
        )?.key ?? ''
      }
      onChange={(key) => chooseLook(presets.find((preset) => preset.key === key)!.patch)}
    />
  )
}

function TypefaceOptions() {
  const { t } = useTranslation()
  const st = useChosenSettings()
  const { family, faces } = useFaces()
  const change = (pieceSet: PieceSet) => {
    const pieceStyle = pieceSet === 'orangain' ? 'two' : pieceSet === 'letters' || PIECE_FACE_PAIRS[pieceSet] ? faces : 'one'
    chooseLook({ pieceSet: pieceSetForFace(pieceSet, pieceStyle), pieceStyle, ...(pieceSet === 'orangain' && { pieceGuide: 'none' }) })
  }
  return (
    <OptionGroup
      compact
      label={t('settings.typeface')}
      options={PIECE_TYPEFACES.map((key) => ({ key, label: faceLabel(t, key), preview: <GlyphSample set={key} face={st.pieceFont} /> }))}
      value={family}
      onChange={(key) => change(key as PieceSet)}
    />
  )
}

function FontOptions({ compact }: { compact: boolean }) {
  const { t } = useTranslation()
  const st = useChosenSettings()
  return (
    <OptionGroup
      compact={compact}
      label={t('settings.font')}
      options={FONTS.map((key) => ({ key, label: PIECE_FONTS[key].label, preview: <GlyphSample set="letters" face={key} /> }))}
      value={st.pieceFont}
      onChange={(key) => setSettings({ pieceFont: key as PieceFont })}
    />
  )
}

function TypeOptions() {
  const { t } = useTranslation()
  const st = useChosenSettings()
  const { family, lettering, paired, twoOnly, faces } = useFaces()
  const guide = st.pieceGuide === 'none' ? 'lines' : st.pieceGuide
  const change = (key: string) => {
    const pieceStyle = key === 'two' || (key === 'guide' && lettering && st.pieceStyle === 'two') ? 'two' : 'one'
    chooseLook({ pieceStyle, pieceGuide: key === 'guide' ? guide : 'none', pieceSet: pieceSetForFace(family, pieceStyle) })
  }
  return (
    <>
      <OptionGroup
        compact
        label={t('settings.type')}
        options={(twoOnly ? ['two'] : ['one', ...(lettering || paired ? ['two'] : []), 'guide']).map((key) => ({
          key,
          label: key === 'guide' ? t('settings.oneCharacterGuide') : t(key === 'one' ? 'settings.oneCharacter' : 'settings.twoCharacters'),
          preview: (
            <GlyphSample
              set={paired ? pieceSetForFace(family, key === 'two' ? 'two' : 'one') : st.pieceSet}
              face={st.pieceFont}
              style={key === 'two' ? 'two' : 'one'}
              guide={key === 'guide' ? guide : 'none'}
              code={key === 'guide' ? 'KI' : 'FU'}
            />
          ),
        }))}
        value={st.pieceGuide === 'none' ? faces : guided(st) ? 'guide' : 'one'}
        onChange={change}
      />
      {guided(st) && (
        <OptionGroup
          compact
          label={t('settings.guideStyle')}
          options={GUIDES.map((key) => ({
            key,
            label: t(GUIDE_LABELS[key]),
            preview: <PreparedGlyph data-prepared src={`${import.meta.env.BASE_URL}pieces/prepared/guides/KI.${key}.png?v=16`} alt="" />,
          }))}
          value={st.pieceGuide}
          onChange={(key) => setSettings({ pieceGuide: key as PieceGuide })}
        />
      )}
    </>
  )
}

export function PieceTab({ customFace }: { customFace: boolean }) {
  const { t } = useTranslation()
  const st = useSettings()
  const { lettering } = useFaces()
  const fixed = !customFace && (st.environment === 'diagram' || st.environment === 'battlefield')
  if (fixed)
    return (
      <Text my="4" lineHeight="normal">
        {t(st.environment === 'diagram' ? 'menus.fixedDiagram' : 'menus.fixedFigures')}
      </Text>
    )
  return (
    <>
      {!customFace && (
        <>
          <PiecePreview />
          <PresetOptions />
          {st.pieceGuide !== 'none' && <HelpPieces />}
          <TypefaceOptions />
        </>
      )}
      {(lettering || customFace) && <FontOptions compact={!customFace} />}
      {!customFace && <TypeOptions />}
      <MaterialOptions compact={!customFace} />
      <FinishOptions compact={!customFace} />
      {!customFace && PIECE_SETS[st.pieceSet].credit && (
        <Text tone="muted" size="2xs" mt="0" mb="2">
          {PIECE_SETS[st.pieceSet].credit}
        </Text>
      )}
    </>
  )
}
