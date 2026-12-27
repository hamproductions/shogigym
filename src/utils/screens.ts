export const LESSON_SHEET = 42
export const SHEET_KEY = 'joseki-practice:sheet:v1'
export const SHORT_SCREEN = '(max-height: 520px) and (orientation: landscape) and (min-width: 400px)'
export const NARROW_SCREEN = '(max-width: 820px) and (min-height: 521px), (max-width: 820px) and (orientation: portrait), (max-width: 399px)'
export const PHONE_SCREEN = `${NARROW_SCREEN}, (max-width: 1024px) and (orientation: portrait)`
export const TOUCH_SCREEN = `${NARROW_SCREEN}, (pointer: coarse)`
export const FLAT_SCREEN = `${NARROW_SCREEN}, (pointer: coarse) and (max-width: 1024px)`

export function loadSheetHeight() {
  try {
    const height = Number(localStorage.getItem(SHEET_KEY))
    return height >= 22 && height <= 78 ? height : null
  } catch {
    return null
  }
}
