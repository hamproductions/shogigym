import { NARROW_SCREEN, PHONE_SCREEN, SHORT_SCREEN } from '../utils/screens'

export const conditions = {
  extend: {
    light: ':root &, .light &',
    invalid: '&:is(:user-invalid, [data-invalid], [aria-invalid=true])',
    hover: '&:not(:disabled):hover',
    active: '&:not(:disabled):active',
    checked: '&:is(:checked, [data-checked], [data-state=checked], [aria-checked=true], [data-state=indeterminate])',
    on: '&:is([data-state=on], [aria-pressed=true])',
    pinned: '&:is([data-pinned])',
    compact: `@media ${PHONE_SCREEN}`,
    narrow: `@media ${NARROW_SCREEN}`,
    tight: '@media (max-width: 820px), (max-height: 660px)',
    short: `@media ${SHORT_SCREEN}`,
    phone: '@media (max-width: 560px)',
    coarse: '@media (pointer: coarse)',
  },
} as const
