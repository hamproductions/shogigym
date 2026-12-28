import { useEffect, useState } from 'react'
import { Color, PieceType, promotedPieceType } from 'tsshogi'
import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { guideKey } from '@/appearance/pieceHelp'
import { loadPieceSet } from '@/appearance/pieceSets'
import { loadPieceFont, useSettings } from '@/appearance/settings'
import { bakePreviews } from '@/rendering/board3d/bake'
import { faceText } from '@/rendering/koma'

const FlipFace = styled('img', {
  base: { position: 'absolute', inset: '-18%', w: '136%', h: '136%', maxW: 'none', objectFit: 'contain', backfaceVisibility: 'hidden' },
})

const SAMPLE_TYPES = [PieceType.KING, PieceType.ROOK, PieceType.BISHOP, PieceType.GOLD, PieceType.SILVER, PieceType.PAWN, PieceType.KNIGHT, PieceType.LANCE]
type PreviewFace = PieceType | 'GY'
const setPreviewCache = new Map<string, Map<PreviewFace, string>>()

export function PiecePreview() {
  const { t } = useTranslation()
  const st = useSettings()
  const [images, setImages] = useState<Map<PreviewFace, string>>(new Map())
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string>()
  const key = `appearance-v17|${st.pieceSet}|${st.pieceFont}|${st.pieceStyle}|${guideKey(st)}|${st.pieceMaterial}|${st.pieceColor}|${st.pieceGrain}|${st.pieceFinish}`
  useEffect(() => {
    const cached = setPreviewCache.get(key)
    setError(undefined)
    if (cached) {
      setImages(cached)
      setLoading(false)
      return
    }
    const controller = new AbortController()
    const types = [...new Set(SAMPLE_TYPES.flatMap((type) => [type, promotedPieceType(type)]))]
    setLoading(true)
    void Promise.all([loadPieceSet(st.pieceSet, st.pieceGuide), loadPieceFont(st.pieceFont)])
      .then(() =>
        bakePreviews(
          [
            { key: 'set', ...st },
            { key: 'king-back', ...st, color: Color.WHITE, types: [PieceType.KING] },
          ],
          controller.signal,
          types,
        ),
      )
      .then((previews) => {
        if (!controller.signal.aborted) {
          const images = new Map<PreviewFace, string>(types.map((type, i) => [type, previews.get('set')![i]]))
          images.set('GY', previews.get('king-back')![0])
          setPreviewCache.set(key, images)
          if (setPreviewCache.size > 8) setPreviewCache.delete(setPreviewCache.keys().next().value!)
          setImages(images)
          setLoading(false)
        }
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          setError(String(error))
          setLoading(false)
        }
      })
    return () => controller.abort()
  }, [key, st.pieceSet, st.pieceFont, st.pieceStyle, st.pieceGuide, st.pieceMaterial, st.pieceColor, st.pieceGrain, st.pieceFinish])
  const [flipped, setFlipped] = useState<PieceType[]>([])
  const flip = (type: PieceType, on: boolean) =>
    setFlipped((prev) => (on ? (prev.includes(type) ? prev : [...prev, type]) : prev.filter((item) => item !== type)))
  return (
    <styled.div
      position="sticky"
      top="calc(-1 * {spacing.2})"
      zIndex="2"
      display="grid"
      gridTemplateColumns="repeat(8, minmax(0, 1fr))"
      gridTemplateRows="auto"
      alignItems="center"
      gap="1"
      p="2"
      bg="panel"
      borderBottom="1px solid {colors.border}"
      css={{ '&:has(> span:only-child)': { minH: '110px', placeItems: 'center' } }}
      aria-label={t('settings.pieceSetPreview')}
      aria-busy={loading}
    >
      {images.size > 0 &&
        SAMPLE_TYPES.map((type) => {
          const promoted: PreviewFace = type === PieceType.KING ? 'GY' : promotedPieceType(type)
          const canFlip = promoted !== type
          const on = flipped.includes(type)
          return (
            <styled.button
              key={type}
              type="button"
              flex="1 0 76px"
              w="100%"
              maxW="110px"
              h="auto"
              minW="0"
              aspectRatio="0.85"
              border="0"
              p="0"
              bg="transparent"
              perspective="500px"
              cursor="pointer"
              _disabled={{ opacity: '1', cursor: 'default' }}
              disabled={!canFlip}
              aria-label={faceText(type, Color.BLACK, st.pieceStyle)}
              aria-pressed={canFlip ? on : undefined}
              onPointerEnter={({ pointerType }) => canFlip && pointerType === 'mouse' && flip(type, true)}
              onPointerLeave={({ pointerType }) => pointerType === 'mouse' && flip(type, false)}
              onFocus={({ currentTarget }) => canFlip && currentTarget.matches(':focus-visible') && flip(type, true)}
              onBlur={() => flip(type, false)}
              onClick={() => flip(type, !on)}
            >
              <styled.span
                position="relative"
                display="block"
                w="100%"
                h="100%"
                transformStyle="preserve-3d"
                transition="transform 0.35s ease"
                css={{ '&[data-on]': { transform: 'rotateX(180deg)' } }}
                data-on={on || undefined}
              >
                {images.has(type) && <FlipFace src={images.get(type)} alt="" />}
                {canFlip && images.has(promoted) && <FlipFace data-back transform="rotateX(180deg)" src={images.get(promoted)} alt="" />}
              </styled.span>
            </styled.button>
          )
        })}
      {(loading || error) && (
        <styled.span gridColumn="1 / -1" fontSize="xs" color="fg.muted" css={{ '&:only-child': { p: '3' } }} role="status">
          {error ?? t('settings.renderingPreview')}
        </styled.span>
      )}
    </styled.div>
  )
}
