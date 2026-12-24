import { useEffect, useState } from 'react'
import { PieceType } from 'tsshogi'
import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { guideKey } from '@/appearance/pieceHelp'
import { loadPieceSet } from '@/appearance/pieceSets'
import { loadPieceFont, PIECE_FINISHES, pieceFinishOptions, selectedPieceFinish, setSettings, useSettings, type PieceFinish } from '@/appearance/settings'
import { Text } from '@/components/ui'
import { bakePreviews } from '@/rendering/board3d/bake'
import { finishProfile } from '@/rendering/board3d/relief'
import { OptionGroup } from './OptionGroup'

function FinishSection({ finish }: { finish: PieceFinish }) {
  const { t } = useTranslation()
  const spec = PIECE_FINISHES[finish]
  const surface = 25
  const profile = Array.from({ length: 41 }, (_, i) => {
    const x = 40 + i
    const distance = 1 - Math.abs(i - 20) / 20
    const height =
      finish === 'oshi'
        ? 5
        : finish === 'kaki'
          ? 10
          : finish === 'moriage'
            ? 16
            : finish === 'fukabori'
              ? -20
              : finish === 'hori' || finish === 'molded'
                ? -14
                : 0
    return `${x},${surface - finishProfile(finish, distance) * height}`
  }).join(' ')
  const filled = finish === 'horiume' || finish === 'moriage'
  return (
    <styled.svg flex="none" w="100%" h="50px" viewBox="0 0 120 60" role="img" aria-label={t('settings.finishCrossSection', { finish: spec.label })}>
      <rect width="120" height="60" fill="#f7f1df" />
      <path d="M4 25H116V56H4Z" fill="#ebc574" />
      {filled && <path d="M40 25H80L60 44Z" fill="#15110d" />}
      {finish === 'insatsu' || finish === 'horiume' ? (
        <path d="M40 25H80" stroke="#15110d" strokeWidth={finish === 'insatsu' ? 1 : 2} />
      ) : spec.relief < 0 ? (
        <>
          <polygon points={`40,25 ${profile} 80,25`} fill="#f7f1df" />
          <polyline points={profile} fill="none" stroke="#080604" strokeWidth="2" />
        </>
      ) : (
        <polygon points={`40,25 ${profile} 80,25`} fill="#15110d" />
      )}
    </styled.svg>
  )
}

const finishPreviewCache = new Map<string, Map<string, string[]>>()

export function FinishOptions() {
  const { t } = useTranslation()
  const st = useSettings()
  const key = `finish-coating-v9|${pieceFinishOptions(st.pieceMaterial).join()}|${st.pieceSet}|${st.pieceFont}|${st.pieceStyle}|${guideKey(st)}|${st.pieceMaterial}|${st.pieceColor}|${st.pieceGrain}`
  const [ready, setReady] = useState<{ key: string; images: Map<string, string[]> }>()
  const [error, setError] = useState<string>()
  const images = finishPreviewCache.get(key) ?? (ready?.key === key ? ready.images : undefined)
  useEffect(() => {
    setError(undefined)
    if (finishPreviewCache.has(key)) return
    const controller = new AbortController()
    const appearance = {
      pieceSet: st.pieceSet,
      pieceFont: st.pieceFont,
      pieceStyle: st.pieceStyle,
      pieceGuide: st.pieceGuide,
      plainPieces: st.plainPieces,
      pieceMaterial: st.pieceMaterial,
      pieceColor: st.pieceColor,
      pieceGrain: st.pieceGrain,
    }
    void Promise.all([loadPieceSet(st.pieceSet, st.pieceGuide), loadPieceFont(st.pieceFont)])
      .then(() =>
        bakePreviews(
          pieceFinishOptions(st.pieceMaterial).map((pieceFinish) => ({ key: `finish:${pieceFinish}`, ...appearance, pieceFinish })),
          controller.signal,
          [PieceType.KING],
        ),
      )
      .then((images) => {
        if (!controller.signal.aborted) {
          finishPreviewCache.set(key, images)
          if (finishPreviewCache.size > 8) finishPreviewCache.delete(finishPreviewCache.keys().next().value!)
          setReady({ key, images })
        }
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) setError(String(error))
      })
    return () => controller.abort()
  }, [key, st.pieceSet, st.pieceFont, st.pieceStyle, st.pieceGuide, st.plainPieces, st.pieceMaterial, st.pieceColor, st.pieceGrain])
  if (!images)
    return (
      <section data-finish-options aria-busy={!error}>
        <Text tone="muted" size="sm" my="1em">
          {t('settings.finish')}
        </Text>
        <Text tone="muted" size="sm" my="1em" role="status">
          {error ?? t('settings.renderingFinishPreviews')}
        </Text>
      </section>
    )
  return (
    <div data-finish-options>
      <OptionGroup
        finish
        label={t('settings.finish')}
        options={pieceFinishOptions(st.pieceMaterial).map((key) => ({
          key,
          label: PIECE_FINISHES[key].label,
          preview: (
            <>
              <styled.span display="grid" placeItems="center" w="100%" h="140px" overflow="hidden">
                {images ? (
                  <styled.img w="100%" h="140px" objectFit="cover" src={images.get(`finish:${key}`)?.[0]} alt="" />
                ) : (
                  <span role="status">{error ?? t('settings.renderingPreview')}</span>
                )}
              </styled.span>
              <FinishSection finish={key} />
              <styled.span fontSize="xs" color="fg.muted">
                {PIECE_FINISHES[key].coating === 'lacquer' ? t('settings.lacquer') : t('settings.paint')}
              </styled.span>
            </>
          ),
        }))}
        value={selectedPieceFinish()}
        onChange={(key) => setSettings({ pieceFinish: key as typeof st.pieceFinish })}
      />
    </div>
  )
}
