import { useEffect } from 'react'
import { Color, PieceType } from 'tsshogi'
import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { pieceGlyphUrl, type PieceSet } from '@/appearance/pieceSets'
import { loadPieceFont, PIECE_FONTS, type PieceFont } from '@/appearance/settings'
import { faceText } from '@/rendering/koma'
import { GlyphFace, GuideMarks } from '../previews.styles'

export const PreparedGlyph = styled('img', {
  base: {
    w: 'var(--prepared-size, 82px)',
    h: 'var(--prepared-size, 82px)',
    maxW: 'var(--prepared-max, none)',
    aspectRatio: '1',
    objectFit: 'contain',
  },
})

export function GlyphSample({
  set,
  face: font,
  style = 'one',
  code = 'FU',
  guide = 'none',
}: {
  set: PieceSet
  face: PieceFont
  style?: 'one' | 'two'
  code?: 'FU' | 'KI'
  guide?: 'none' | 'movement' | 'dots' | 'lines'
}) {
  const { t } = useTranslation()
  useEffect(() => {
    if (set === 'letters' || set === 'broadcast') void loadPieceFont(font)
  }, [set, font])
  const type = code === 'KI' ? PieceType.GOLD : PieceType.PAWN
  if (guide === 'lines' || guide === 'dots') {
    const spec = PIECE_FONTS[font]
    return (
      <svg data-guide-sample width={82} height={82} viewBox="0 0 256 256" aria-label={t('settings.oneCharacterGuide')}>
        {set !== 'letters' && set !== 'broadcast' ? (
          <image href={pieceGlyphUrl(set, code)} x={0} y={0} width={256} height={118} preserveAspectRatio="xMidYMid meet" />
        ) : (
          <text x={128} y={60} dominantBaseline="central" textAnchor="middle" fill="#0e0804" fontFamily={spec.family} fontWeight={spec.weight} fontSize={100}>
            {faceText(type, Color.BLACK, 'one')}
          </text>
        )}
        <image
          href={`${import.meta.env.BASE_URL}pieces/prepared/guides/${code}.${guide}.png?v=16`}
          x={0}
          y={138}
          width={256}
          height={118}
          preserveAspectRatio="xMidYMid meet"
        />
      </svg>
    )
  }
  const marks = guide === 'movement'
  if (set !== 'letters' && set !== 'broadcast' && guide === 'none')
    return <PreparedGlyph data-prepared src={pieceGlyphUrl(set, code)} alt={faceText(type, Color.BLACK, style)} />
  if (set !== 'letters' && set !== 'broadcast')
    return (
      <GlyphFace marks={marks} data-glyph-sample>
        <styled.img
          position={marks ? 'relative' : undefined}
          zIndex={marks ? '1' : undefined}
          w={marks ? '82px' : undefined}
          h={marks ? '82px' : undefined}
          aspectRatio={marks ? '1' : undefined}
          objectFit={marks ? 'contain' : undefined}
          data-prepared
          src={pieceGlyphUrl(set, code)}
          alt={faceText(type, Color.BLACK, style)}
        />
        {guide !== 'none' && <GuideMarks src={`${import.meta.env.BASE_URL}pieces/prepared/guides/${code}.${guide}.png?v=16`} alt="" />}
      </GlyphFace>
    )
  const spec = PIECE_FONTS[font]
  return (
    <GlyphFace marks={marks} data-glyph-sample style={{ fontFamily: spec.family, fontWeight: spec.weight, fontSize: style === 'two' ? 32 : undefined }}>
      <styled.span position={marks ? 'relative' : undefined} zIndex={marks ? '1' : undefined}>
        {faceText(type, Color.BLACK, style)}
      </styled.span>
      {guide !== 'none' && <GuideMarks src={`${import.meta.env.BASE_URL}pieces/prepared/guides/${code}.${guide}.png?v=16`} alt="" />}
    </GlyphFace>
  )
}
