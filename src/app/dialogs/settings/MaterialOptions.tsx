import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import {
  PIECE_COLORS,
  PIECE_GRAINS,
  PIECE_MATERIALS,
  pieceFinishOptions,
  setSettings,
  useSettings,
  type PieceAppearance,
  type PieceGrain,
  type PieceMaterial,
} from '@/appearance/settings'
import { pieceSurface } from '@/rendering/board3d/textures'
import { PreviewCanvas } from '../previews.styles'
import { OptionGroup } from './OptionGroup'

const ColorSwatch = styled('span', { base: { w: '100%', h: '100%', borderRadius: 'sm' } })

function SurfaceSample({ piece }: { piece: PieceAppearance }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    ref.current?.getContext('2d')?.drawImage(pieceSurface(42, piece), 0, 0)
  }, [piece])
  return <PreviewCanvas ref={ref} htmlWidth={256} htmlHeight={256} />
}

export function MaterialOptions() {
  const { t } = useTranslation()
  const st = useSettings()
  return (
    <>
      <OptionGroup
        label={t('settings.color')}
        options={Object.entries(PIECE_COLORS).map(([key, spec]) => ({
          key,
          label: spec.label,
          preview: <ColorSwatch style={{ background: `rgb(${(spec.tone ?? PIECE_MATERIALS[st.pieceMaterial].tone).join(',')})` }} />,
        }))}
        value={st.pieceColor}
        onChange={(key) => setSettings({ pieceColor: key as typeof st.pieceColor })}
      />
      <OptionGroup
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
                    : `rgb(${spec.tone.join(',')})`,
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
          label={t('settings.grain')}
          options={Object.entries(PIECE_GRAINS).map(([key, spec]) => ({
            key,
            label: spec.label,
            preview: <SurfaceSample piece={{ pieceSet: 'letters', pieceMaterial: st.pieceMaterial, pieceColor: 'natural', pieceGrain: key as PieceGrain }} />,
          }))}
          value={st.pieceGrain}
          onChange={(key) => setSettings({ pieceGrain: key as PieceGrain })}
        />
      )}
    </>
  )
}
