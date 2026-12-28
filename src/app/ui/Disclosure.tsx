import type { ReactNode } from 'react'
import { styled } from 'styled-system/jsx'
import { Icon } from '@/app/icons'

type Props = {
  title: string
  value?: ReactNode
  picture?: ReactNode
  open?: boolean
  children: ReactNode
}

export function Disclosure({ title, value, picture, open, children }: Props) {
  return (
    <styled.details open={open} borderTop="1px solid {colors.border}" css={{ '&[open] > summary > svg': { transform: 'rotate(180deg)' } }}>
      <styled.summary
        display="flex"
        alignItems="center"
        minH="11"
        gap="3"
        py="2"
        cursor="pointer"
        fontSize="sm"
        lineHeight="normal"
        _focusVisible={{ outline: '2px solid {colors.accent}', outlineOffset: '-2px' }}
        css={{ '&::-webkit-details-marker': { display: 'none' } }}
      >
        {picture}
        <styled.span flex="1" fontWeight="bold">
          {title}
        </styled.span>
        <styled.span maxW="50%" color="fg.muted" fontVariantNumeric="tabular-nums" textAlign="right">
          {value}
        </styled.span>
        <Icon name="chevronDown" size={16} />
      </styled.summary>
      {children}
    </styled.details>
  )
}
