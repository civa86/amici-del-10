import { createI18n, type DefineLocaleMessage } from 'vue-i18n'

export const DEFAULT_LOCALE = 'en'

const modules = import.meta.glob<DefineLocaleMessage>('./locales/*.json', { eager: true, import: 'default' })

const messages: Record<string, DefineLocaleMessage> = Object.fromEntries(
  Object.entries(modules).map(([path, content]) => [path.replace(/^.*\/(.+)\.json$/, '$1'), content])
)

const LOCALES_ORDER: Array<string> = ['it', 'en', 'fr', 'es', 'de']

const localeRank = (locale: string): number => {
  const index = LOCALES_ORDER.indexOf(locale)
  return index === -1 ? LOCALES_ORDER.length : index
}

export const availableLocales: Array<string> = Object.keys(messages).sort((a, b) => localeRank(a) - localeRank(b))

export const isAvailableLocale = (locale?: string | null): boolean =>
  Boolean(locale && availableLocales.includes(locale))

export const getBrowserLocale = (): string | undefined => {
  const languages = navigator.languages?.length ? navigator.languages : [navigator.language]
  for (const language of languages) {
    const normalized = language.toLowerCase()
    if (isAvailableLocale(normalized)) return normalized
    const base = normalized.split('-')[0]
    if (isAvailableLocale(base)) return base
  }
  return undefined
}

export const i18n = createI18n({
  legacy: false,
  locale: DEFAULT_LOCALE,
  fallbackLocale: DEFAULT_LOCALE,
  messages
})
