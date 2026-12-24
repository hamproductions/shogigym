import { createInstance, type BackendModule, type ResourceKey } from 'i18next'
import { initReactI18next } from 'react-i18next'
import type { Lang } from '@/appearance/settings'
import jaText from '@/locales/ja.json'
import jaIdeas from '@/locales/ideas.ja.json'

type Part = Record<'ja' | 'en', Record<string, unknown>>

const parts = Object.values(import.meta.glob<Part>('../locales/parts/*.json', { eager: true, import: 'default' }))
type Groups = Record<string, unknown>

function merged(...texts: Groups[]) {
  const all: Groups = {}
  for (const text of texts)
    for (const [name, group] of Object.entries(text)) all[name] = typeof group === 'object' ? { ...(all[name] as object), ...group } : group
  return all
}

const partsIn = (lang: keyof Part) => parts.map((part) => part[lang])

const ja = merged(jaText, jaIdeas, ...partsIn('ja')) as Record<string, ResourceKey>

export const SETTINGS_KEY = 'joseki-practice:settings:v1'

export function navigatorLang(): Lang {
  try {
    return navigator.language.toLowerCase().startsWith('ja') ? 'ja' : 'en'
  } catch {
    return 'en'
  }
}

function savedLang(): Lang | undefined {
  try {
    const { lang } = JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? '{}')
    return lang === 'en' || lang === 'ja' ? lang : undefined
  } catch {
    return undefined
  }
}

export const clientLang = (): Lang => savedLang() ?? navigatorLang()

let english: Promise<ResourceKey> | null = null
const loadEnglish = () => {
  if (!english) {
    english = Promise.all([import('@/locales/en.json'), import('@/locales/ideas.en.json')]).then(
      ([text, ideas]) => merged(text.default, ideas.default, ...partsIn('en')) as Record<string, ResourceKey>,
    )
    english.catch(() => (english = null))
  }
  return english
}

if (typeof window !== 'undefined' && clientLang() === 'en') void loadEnglish().catch(() => undefined)

const locales: BackendModule = {
  type: 'backend',
  init: () => undefined,
  read: (language, _namespace, callback) => {
    if (language !== 'en') return callback(null, ja)
    loadEnglish().then(
      (resources) => callback(null, resources),
      (error: Error) => callback(error, null),
    )
  },
}

const i18n = createInstance()

void i18n
  .use(locales)
  .use(initReactI18next)
  .init({
    resources: { ja: { translation: ja } },
    partialBundledLanguages: true,
    lng: 'ja',
    fallbackLng: 'ja',
    interpolation: { escapeValue: false },
    initAsync: false,
  })

export default i18n
