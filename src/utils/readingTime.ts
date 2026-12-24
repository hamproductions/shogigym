const HIRAGANA = /[ぁ-ん]/

export const readingTime = (text: string) => Math.max(2200, text.length * (HIRAGANA.test(text) ? 110 : 55))
