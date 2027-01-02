import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { dictionaries, type Messages } from '../i18n'
import { isLang, LANG_STORAGE_KEY, type Lang } from '../i18n/types'

interface LanguageContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  t: Messages
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  t: dictionaries.en,
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Always initialize as English so SSR prerender and first hydration match.
  const [lang, setLangState] = useState<Lang>('en')

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY)
      if (isLang(saved)) {
        setLangState(saved)
      }
    } catch {
      // Ignore storage failures
    }
  }, [])

  useEffect(() => {
    if (typeof document === 'undefined') return
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    if (typeof window === 'undefined') return
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next)
    } catch {
      // Ignore storage quota errors
    }
  }, [])

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      t: dictionaries[lang],
    }),
    [lang, setLang]
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  return useContext(LanguageContext)
}
