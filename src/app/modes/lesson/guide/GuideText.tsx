import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { styled } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { SquareText } from '../SquareText'

const SHORT = { ja: 80, en: 190 }

function split(text: string, limit: number) {
  if (text.length <= limit * 1.3) return [text, '']
  const sentences = text.match(/[^。.!?！？]+(?:[。！？]|[.!?](?=\s|$)|[.!?])+[」）)"”]*\s*|.+$/g) ?? [text]
  let head = sentences[0]
  for (const sentence of sentences.slice(1)) {
    if (head.length + sentence.length > limit) break
    head += sentence
  }
  return [head, text.slice(head.length)]
}

export function GuideText({ text, context, brief }: { text: string; context: string; brief: boolean }) {
  const { t, i18n } = useTranslation()
  const [whole, setWhole] = useState(false)
  const [head, rest] = brief ? split(text, SHORT[i18n.language === 'ja' ? 'ja' : 'en']) : [text, '']
  return (
    <>
      <styled.p m="0" fontSize="md" lineHeight="1.8">
        <SquareText text={whole ? text : head} context={context} />
      </styled.p>
      {rest && (
        <Button variant="ghost" minH="11" justifySelf="start" aria-expanded={whole} onClick={() => setWhole((shown) => !shown)}>
          {t(whole ? 'guide.less' : 'guide.more')}
        </Button>
      )}
    </>
  )
}
