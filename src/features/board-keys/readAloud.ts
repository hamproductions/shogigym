import { getSettings } from '@/appearance/settings'
import { moveParts, moveReading } from '@/features/camera/speech'
import { sayParts } from '@/utils/voice'

const LANGS = { ja: 'ja-JP', en: 'en-US' } as const

export const canSpeak = () => typeof speechSynthesis !== 'undefined'

function browserVoice(lang: 'ja' | 'en') {
  const voices = speechSynthesis.getVoices().filter((voice) => voice.lang.startsWith(lang))
  return voices.find((voice) => voice.localService) ?? null
}

function speak(text: string, lang: 'ja' | 'en') {
  const { sound, volume } = getSettings()
  if (!sound || !canSpeak() || document.hidden || !text) return
  speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = LANGS[lang]
  utterance.voice = browserVoice(lang)
  utterance.volume = Math.min(1, volume * 1.5)
  speechSynthesis.speak(utterance)
}

/** `written` is the move as the app writes it, with its side mark; `spoken` is the same move in words. */
export function readMove({ written, spoken, check }: { written: string; spoken: string; check: string }) {
  const { lang, voice } = getSettings()
  if (lang === 'en') return speak(check ? `${spoken}, ${check}` : spoken, 'en')
  const reading = moveReading(written.slice(1)) + (check ? '、おうて' : '')
  if (!voice) return speak(reading, 'ja')
  void sayParts([...moveParts(written), ...(check ? ['王手'] : [])]).then((played) => {
    if (!played) speak(reading, 'ja')
  })
}
