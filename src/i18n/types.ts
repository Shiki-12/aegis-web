export type Lang = 'en' | 'id'

export const LANG_STORAGE_KEY = 'aegis_web_lang'

export function isLang(value: unknown): value is Lang {
  return value === 'en' || value === 'id'
}
