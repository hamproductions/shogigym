import { useState } from 'react'
import { styled } from 'styled-system/jsx'
import { encode } from 'uqr'
import { SvgPath } from '@/app/ui/Svg'
import { deskId, phoneUrl } from './phone'

const QrBox = styled('div', {
  base: {
    position: 'absolute',
    inset: '0',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '2',
    p: '3',
    bg: 'panel',
  },
})

const QrUrl = styled('code', { base: { fontSize: '2xs', color: 'fg.muted', wordBreak: 'break-all', textAlign: 'center', userSelect: 'all' } })

export function PhoneCode() {
  const [url] = useState(() => phoneUrl(deskId()))
  const { data } = encode(url, { border: 1 })
  const d = data.flatMap((row, y) => row.flatMap((on, x) => (on ? [`M${x} ${y}h1v1h-1z`] : []))).join('')
  return (
    <QrBox>
      <styled.svg viewBox={`0 0 ${data.length} ${data.length}`} width="min(180px, 60%)" height="auto" bg="white" shapeRendering="crispEdges" aria-label={url}>
        <SvgPath d={d} fill="black" />
      </styled.svg>
      <QrUrl>{phoneUrl()}</QrUrl>
    </QrBox>
  )
}
