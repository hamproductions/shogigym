import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import {
  PIECE_COLORS,
  PIECE_GRAINS,
  PIECE_MATERIALS,
  pieceFinishOptions,
  setSettings,
  swatchTone,
  useSettings,
  type PieceColor,
  type PieceGrain,
  type PieceMaterial,
} from '@/appearance/settings'
import { PreviewImage } from '../previews.styles'
import { OptionGroup } from './OptionGroup'
import { pieceCard } from './pieceCard'

const ColorSwatch = styled('span', { base: { w: '100%', h: '100%', borderRadius: 'sm' } })

export function MaterialOptions({ compact }: { compact: boolean }) {
  const { t } = useTranslation()
  const st = useSettings()
  return (
    <>
      <OptionGroup
        compact={compact}
        label={t('settings.color')}
        options={Object.entries(PIECE_COLORS).map(([key, spec]) => ({
          key,
          label: spec.label,
          preview: <ColorSwatch style={{ background: `rgb(${swatchTone(st.pieceMaterial, key as PieceColor).join(',')})` }} />,
        }))}
        value={st.pieceColor}
        onChange={(key) => setSettings({ pieceColor: key as typeof st.pieceColor })}
      />
      <OptionGroup
        compact={compact}
        label={t('settings.material')}
        options={Object.entries(PIECE_MATERIALS).map(([key, spec]) => ({
          key,
          label: spec.label,
          preview: (
            <ColorSwatch
              style={{
                background:
                  key === 'glass'
                    ? `linear-gradient(135deg, rgba(${spec.tone.join(',')},0.35), rgba(255,255,255,0.85) 48%, rgba(${spec.tone.join(',')},0.2) 52%, rgba(${spec.tone.join(',')},0.5))`
                    : `rgb(${swatchTone(key as PieceMaterial, 'natural').join(',')})`,
                boxShadow: key === 'glass' ? 'inset 0 0 0 1px rgba(255,255,255,0.7)' : undefined,
              }}
            />
          ),
        }))}
        value={st.pieceMaterial}
        onChange={(key) => {
          const pieceMaterial = key as PieceMaterial
          setSettings({ pieceMaterial, pieceFinish: pieceFinishOptions(pieceMaterial).includes(st.pieceFinish) ? st.pieceFinish : 'oshi' })
        }}
      />
      {!['plastic', 'glass', 'frostedGlass'].includes(st.pieceMaterial) && (
        <OptionGroup
          compact={compact}
          label={t('settings.grain')}
          options={Object.entries(PIECE_GRAINS).map(([key, spec]) => ({
            key,
            label: spec.label,
            preview: <PreviewImage cover src={pieceCard('grain', key)} alt="" loading="lazy" />,
          }))}
          value={st.pieceGrain}
          onChange={(key) => setSettings({ pieceGrain: key as PieceGrain })}
        />
      )}
    </>
  )
}
